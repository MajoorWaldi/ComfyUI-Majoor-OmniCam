"""The bounded Agent planner loop (design spec sections 24-28).

The planner is an orchestrator, not a second scene engine: every query and
transaction it issues goes through the exact same BROKER.dispatch() path a
live Director browser answers over its existing Agent session -- there is no
separate mutation surface for the built-in Agent. A transaction proposal is
always forced through with validateOnly=true and a server-supplied
baseRevision; the model never controls either.
"""

from __future__ import annotations

import asyncio
import json
import uuid
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from ..comfy_compat.interrupt import check_interrupted
from ..comfy_compat.server import PromptServer
from .broker import BROKER
from .clip_llm import ClipConversation
from .plan_requests import PLAN_REQUESTS, PlanRequest
from .plan_store import PLAN_STORE, PendingPlan
from .planner_schema import (
    DIRECTOR_API_VERSION,
    MAX_PLANNER_CONTEXT_BYTES,
    PLANNER_OPERATIONS,
    PLANNER_QUERIES,
    PlannerProtocolError,
    build_system_prompt,
    encode_planner_observation,
    parse_action,
    render_conversation,
)
from .protocol import AGENT_PROGRESS_EVENT, AgentProtocolError


@dataclass(slots=True)
class PlannerResult:
    finished: bool
    message: str | None = None
    plan: PendingPlan | None = None


def _dispatch(session_id: str, kind: str, payload: dict[str, Any]) -> dict[str, Any]:
    """Ask the live Director from the execution thread; the broker lives on the server loop."""
    return asyncio.run_coroutine_threadsafe(
        BROKER.dispatch(session_id, kind, payload), PromptServer.instance.loop
    ).result()


def _current_revision(session_id: str) -> int:
    observation = _dispatch(session_id, "query", {"type": "health.get"})
    return int(observation.get("revision") or 0)


def run_planner(
    *,
    session_id: str,
    owner_id: str,
    instruction: str,
    complete: Callable[[list[dict]], str],
    max_planner_steps: int,
    operations: list[str],
    queries: list[str],
) -> PlannerResult:
    # The scene and the whole catalogue up front: searched one object at a time,
    # they would use up the steps before anything is built.
    scene = _dispatch(session_id, "query", {"type": "scene.context"})
    context = encode_planner_observation(scene)
    conversation: list[dict] = [
        {"role": "system", "content": build_system_prompt(operations=operations, queries=queries)},
        {"role": "user", "content": f"The scene now, and the catalogue:\n{context}\n\nInstruction: {instruction}"},
    ]
    observed_revision: int | None = scene.get("revision")

    for _step in range(max(1, max_planner_steps)):
        check_interrupted()
        if len(render_conversation(conversation).encode("utf-8")) > MAX_PLANNER_CONTEXT_BYTES:
            raise PlannerProtocolError(
                "PLANNER_CONTEXT_TOO_LARGE",
                "Planner context budget exceeded; retry with narrower scene queries.",
            )
        response = complete(conversation)

        try:
            action = parse_action(response)
        except PlannerProtocolError as error:
            conversation.append({"role": "assistant", "content": response})
            conversation.append({
                "role": "user",
                "content": f"Error: {error}. Send the same action again, corrected, as exactly one JSON object.",
            })
            continue

        if action["type"] == "query":
            query_type = action["query"].get("type")
            if query_type not in queries:
                conversation.append({"role": "assistant", "content": response})
                conversation.append({
                    "role": "user",
                    "content": json.dumps({
                        "ok": False,
                        "error": {
                            "code": "QUERY_NOT_ADVERTISED",
                            "message": (
                                f"Unsupported query for the built-in planner: {query_type!r}. "
                                "Use one of the advertised query types."
                            ),
                        },
                    }),
                })
                continue
            observation = _dispatch(session_id, "query", action["query"])
            revision = observation.get("revision")
            if isinstance(revision, int) and not isinstance(revision, bool):
                if observed_revision is not None and observed_revision != revision:
                    raise AgentProtocolError("STALE_PLAN", "Director changed during planning; generate a new preview", 409)
                observed_revision = revision
            conversation.append({"role": "assistant", "content": response})
            conversation.append({"role": "user", "content": encode_planner_observation(observation)})
            continue

        if action["type"] == "transaction":
            base_revision = observed_revision if observed_revision is not None else _current_revision(session_id)
            transaction = {
                "version": DIRECTOR_API_VERSION,
                "id": f"plan_preview_{uuid.uuid4().hex}",
                "description": action["description"],
                "baseRevision": base_revision,
                "operations": action["operations"],
                "validateOnly": True,
            }
            preview = _dispatch(session_id, "transaction", transaction)
            if not preview.get("ok"):
                if (preview.get("error") or {}).get("code") == "STALE_REVISION":
                    raise AgentProtocolError("STALE_PLAN", "Director changed during planning; generate a new preview", 409)
                conversation.append({"role": "assistant", "content": response})
                conversation.append({
                    "role": "user",
                    "content": f"{json.dumps(preview)}\nNothing was changed. Send the whole transaction again, corrected.",
                })
                continue

            plan = PLAN_STORE.create(
                owner_id=owner_id,
                session_id=session_id,
                base_revision=base_revision,
                transaction=transaction,
                preview=preview,
            )
            return PlannerResult(finished=False, plan=plan)

        # action["type"] == "finish"
        return PlannerResult(finished=True, message=action["message"])

    return PlannerResult(finished=True, message="Planner exceeded its bounded step budget without a result.")


# The tail is what the panel shows; a whole answer would be resent several times a second.
MAX_PROGRESS_CHARS = 600


def _converse(request_id: str, request: PlanRequest, clip: Any) -> Callable[[list[dict]], str]:
    """Answer planner turns with ``clip``, showing each step live in the Agent panel."""
    step = 0

    def show(text: str = "") -> None:
        session = BROKER.require_session(request.session_id)
        PromptServer.instance.send_sync(AGENT_PROGRESS_EVENT, {
            "request_id": request_id,
            "step": step,
            "steps": request.max_planner_steps,
            "text": text[-MAX_PROGRESS_CHARS:],
        }, session.client_id)

    chat = ClipConversation(clip, request.max_output_tokens, on_text=show)

    def complete(turns: list[dict]) -> str:
        nonlocal step
        step += 1
        show()
        return chat.reply(turns)

    return complete


def plan_with_clip(request_id: str, clip: Any) -> dict[str, Any]:
    """Plan one pending request and return what the Agent panel displays."""
    try:
        request = PLAN_REQUESTS.take(request_id)
        if clip is None:
            raise AgentProtocolError(
                "CLIP_REQUIRED",
                "Connect a Load CLIP node with a text-generation model to the Director's clip input.",
            )
        # The Director can have been closed while this waited in the queue.
        BROKER.require_session(request.session_id)
        result = run_planner(
            session_id=request.session_id,
            owner_id=request.owner_id,
            instruction=request.instruction,
            complete=_converse(request_id, request, clip),
            max_planner_steps=request.max_planner_steps,
            operations=list(PLANNER_OPERATIONS),
            queries=list(PLANNER_QUERIES),
        )
    except AgentProtocolError as error:
        return {"request_id": request_id, "error": {"code": error.code, "message": error.message}}
    except PlannerProtocolError as error:
        return {"request_id": request_id, "error": {"code": error.code, "message": str(error)}}

    if result.plan is None:
        return {"request_id": request_id, "finished": True, "message": result.message or ""}
    preview = result.plan.preview
    return {
        "request_id": request_id,
        "plan_id": result.plan.plan_id,
        "revision": preview.get("revision", result.plan.base_revision),
        "description": result.plan.transaction["description"],
        "changes": preview.get("changes", []),
        "warnings": preview.get("warnings", []),
        "truncated": bool(preview.get("truncated", False)),
    }
