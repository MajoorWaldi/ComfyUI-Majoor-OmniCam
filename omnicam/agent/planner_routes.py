"""HTTP surface for the built-in OmniCam Agent planner (design spec sections
30-31).

    POST /majoor/omnicam/agent/v1/plan
    POST /majoor/omnicam/agent/v1/apply-plan

Both are browser-callback routes: the Director's own Agent panel calls them
for the session it already registered over the existing Agent bridge. /plan
only records the instruction; the planning itself runs inside the queued
Director node, with the CLIP connected to it.
"""

from __future__ import annotations

import logging

try:
    from aiohttp import web
except ImportError:  # pragma: no cover - aiohttp ships with ComfyUI
    web = None  # type: ignore[assignment]

from ..comfy_compat.server import PromptServer
from ..http_json import read_bounded_json_object
from .broker import BROKER
from .plan_requests import PLAN_REQUESTS, PlanRequest
from .plan_store import PLAN_STORE
from .protocol import AgentProtocolError, bounded_string

logger = logging.getLogger(__name__)

MAX_PLAN_JSON_BYTES = 64 * 1024
MAX_INSTRUCTION_CHARS = 4000


def _error_response(error: AgentProtocolError) -> web.Response:
    return web.json_response({"error": {"code": error.code, "message": error.message}}, status=error.status)


def _request_user_id(request: web.Request) -> str:
    return PromptServer.instance.user_manager.get_request_user_id(request)


def _clamp_int(value: object, fallback: int, minimum: int, maximum: int) -> int:
    if not isinstance(value, int) or isinstance(value, bool):
        value = fallback
    return max(minimum, min(maximum, value))


async def create_plan(request: web.Request) -> web.Response:
    try:
        body = await read_bounded_json_object(request, max_bytes=MAX_PLAN_JSON_BYTES)
        session_id = bounded_string(body.get("session_id"), "session_id", 64)
        instruction = bounded_string(body.get("instruction"), "instruction", MAX_INSTRUCTION_CHARS)

        # Fail fast, before queuing a run, if the Director session this
        # plan would target is not actually live.
        session = BROKER.require_session(session_id)

        owner_id = _request_user_id(request)
        # A session belongs to the ComfyUI user who registered it (see
        # agent_session_register()) -- another user's request must be
        # reported exactly like an unknown session, not "forbidden", so a
        # live session id cannot be probed for existence across users.
        if session.owner_id != owner_id:
            raise AgentProtocolError("UNKNOWN_SESSION", "No such OmniCam Agent session", 404)

        request_id = PLAN_REQUESTS.add(
            PlanRequest(
                session_id=session_id,
                owner_id=owner_id,
                instruction=instruction,
                max_planner_steps=_clamp_int(body.get("max_planner_steps"), 6, 1, 12),
                max_output_tokens=_clamp_int(body.get("max_output_tokens"), 4096, 512, 32768),
            )
        )
        return web.json_response({"ok": True, "request_id": request_id})
    except AgentProtocolError as error:
        return _error_response(error)


async def apply_plan(request: web.Request) -> web.Response:
    try:
        body = await read_bounded_json_object(request, max_bytes=1024)
        plan_id = bounded_string(body.get("plan_id"), "plan_id", 64)
        owner_id = _request_user_id(request)

        plan = PLAN_STORE.get(plan_id)
        # A plan owned by someone else is reported exactly like a missing one
        # -- existence must not leak across users.
        if plan is None or plan.owner_id != owner_id:
            raise AgentProtocolError("UNKNOWN_PLAN", "No such pending plan (it may have expired)", 404)

        session = BROKER.require_session(plan.session_id)
        if session.owner_id != owner_id:
            raise AgentProtocolError("UNKNOWN_PLAN", "No such pending plan (it may have expired)", 404)

        if plan.preview.get("truncated"):
            # Preview -> Apply is a mandatory safety invariant (design spec
            # Task 7): the panel already disables Apply on a truncated
            # preview, but that is a UI convenience, not the enforcement --
            # a direct call to this route must be refused server-side too.
            raise AgentProtocolError(
                "PLAN_DIFF_TRUNCATED", "Preview contains too many changes to apply safely.", 422
            )

        apply_transaction = {**plan.transaction, "validateOnly": False}
        result = await BROKER.dispatch(plan.session_id, "transaction", apply_transaction)

        PLAN_STORE.consume(plan_id)

        if not result.get("ok"):
            error = result.get("error") or {}
            if error.get("code") == "STALE_REVISION":
                raise AgentProtocolError(
                    "STALE_PLAN", "The Director changed after this preview. Generate a new preview.", 409
                )
            return web.json_response({"ok": False, "error": error})

        return web.json_response({"ok": True, "revision": result.get("revision"), "applied": result.get("applied")})
    except AgentProtocolError as error:
        return _error_response(error)
    except Exception:  # The browser gets a fixed message, the log the details
        logger.exception("OmniCam Agent could not apply a plan")
        return web.json_response(
            {"ok": False, "error": {"code": "APPLY_FAILED", "message": "The Director could not apply this preview."}},
            status=502,
        )


if web is not None:
    PromptServer.instance.routes.post("/majoor/omnicam/agent/v1/plan")(create_plan)
    PromptServer.instance.routes.post("/majoor/omnicam/agent/v1/apply-plan")(apply_plan)
