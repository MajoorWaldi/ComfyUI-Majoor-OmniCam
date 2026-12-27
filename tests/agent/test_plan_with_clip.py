"""The Agent run: a pending request planned by the CLIP connected to the Director."""

from __future__ import annotations

import asyncio
import json
import threading
from types import SimpleNamespace

import pytest

from omnicam.agent import planner as planner_module
from omnicam.agent.broker import BROKER
from omnicam.agent.plan_requests import (
    MAX_PLAN_REQUESTS,
    PLAN_REQUEST_TTL_SECONDS,
    PLAN_REQUESTS,
    PlanRequest,
    PlanRequestStore,
)
from omnicam.agent.plan_store import PLAN_STORE
from omnicam.agent.protocol import AgentProtocolError

_DISPATCH = planner_module._dispatch


class _FakeClip:
    """The three CLIP methods ComfyUI's own text generation node calls."""

    def __init__(self, *replies):
        self.replies = list(replies)
        self.prompts = []
        self.generate_options = {}

    def tokenize(self, text, **options):
        self.prompts.append(text)
        return {"tokens": options}

    def generate(self, tokens, **options):
        self.generate_options = options
        return self.replies.pop(0)

    def decode(self, ids):
        return ids


@pytest.fixture(autouse=True)
def sent(monkeypatch):
    """What reaches the browser through the websocket."""
    messages = []
    server = SimpleNamespace(send_sync=lambda event, data, client: messages.append((event, data, client)))
    monkeypatch.setattr(planner_module, "PromptServer", SimpleNamespace(instance=server))
    monkeypatch.setattr(planner_module, "_dispatch", lambda session_id, kind, payload: {"ok": True, "revision": 0})
    yield messages
    BROKER._sessions.clear()
    PLAN_STORE._plans.clear()
    PLAN_REQUESTS._requests.clear()


def _pending():
    session = BROKER.register(
        client_id="client_1", node_id="42", label="Director", director_api=1,
        revision=0, operations=(), queries=(), owner_id="user_a",
    )
    return PLAN_REQUESTS.add(PlanRequest(session.session_id, "user_a", "lower the camera", 6, 1024))


_TRANSACTION = json.dumps({
    "action": "transaction",
    "transaction": {"description": "Lower", "operations": [{"type": "camera.transform", "position": [0, 1, 2]}]},
})


def test_the_connected_clip_plans_the_request_once(monkeypatch):
    def dispatch(session_id, kind, payload):
        if kind == "query":
            return {"ok": True, "revision": 7}
        return {"ok": True, "revision": 7, "changes": [{"entity": "camera_1", "field": "position"}]}

    monkeypatch.setattr(planner_module, "_dispatch", dispatch)
    request_id = _pending()
    clip = _FakeClip(_TRANSACTION)

    plan = planner_module.plan_with_clip(request_id, clip)
    assert plan["request_id"] == request_id
    assert plan["description"] == "Lower"
    assert plan["changes"] == [{"entity": "camera_1", "field": "position"}]
    assert PLAN_STORE.get(plan["plan_id"]).owner_id == "user_a"
    assert "lower the camera" in clip.prompts[0]
    assert clip.generate_options == {"do_sample": False, "max_length": 1024}
    assert json.loads(json.dumps(plan)) == plan

    replay = planner_module.plan_with_clip(request_id, clip)
    assert replay["error"]["code"] == "UNKNOWN_PLAN_REQUEST"


def test_a_finish_message_is_returned_without_a_plan():
    clip = _FakeClip(json.dumps({"action": "finish", "message": "not possible"}))
    result = planner_module.plan_with_clip(_pending(), clip)
    assert result["finished"] is True
    assert result["message"] == "not possible"


def test_each_step_is_shown_to_the_browser_that_asked(sent):
    request_id = _pending()
    reply = json.dumps({"action": "finish", "message": "x" * 700})
    planner_module.plan_with_clip(request_id, _FakeClip("not json", reply))
    assert {(event, client) for event, _, client in sent} == {("majoor.omnicam.agent.progress", "client_1")}
    steps = [(data["step"], data["steps"], data["text"]) for _, data, _ in sent]
    assert steps == [(1, 6, ""), (1, 6, "not json"), (2, 6, ""), (2, 6, reply[-600:])]
    assert all(data["request_id"] == request_id for _, data, _ in sent)


def test_a_truncated_answer_is_reported_with_its_code():
    result = planner_module.plan_with_clip(_pending(), _FakeClip("<think>" + "hmm " * 300))
    assert result["error"]["code"] == "PLANNER_REASONING_TRUNCATED"


def test_missing_clip_and_closed_director_are_reported():
    assert planner_module.plan_with_clip(_pending(), None)["error"]["code"] == "CLIP_REQUIRED"

    request_id = _pending()
    BROKER._sessions.clear()
    assert planner_module.plan_with_clip(request_id, _FakeClip())["error"]["code"] == "UNKNOWN_SESSION"


def test_a_model_failure_reaches_comfyui():
    class Broken(_FakeClip):
        def generate(self, tokens, **options):
            raise RuntimeError("out of memory")

    with pytest.raises(RuntimeError, match="out of memory"):
        planner_module.plan_with_clip(_pending(), Broken())


def test_dispatch_crosses_from_the_execution_thread_to_the_server_loop(monkeypatch):
    loop = asyncio.new_event_loop()
    thread = threading.Thread(target=loop.run_forever)
    thread.start()
    seen = []

    async def dispatch(session_id, kind, payload):
        seen.append(threading.current_thread())
        return {"ok": True}

    monkeypatch.setattr(BROKER, "dispatch", dispatch)
    monkeypatch.setattr(planner_module, "PromptServer", SimpleNamespace(instance=SimpleNamespace(loop=loop)))
    try:
        # The node itself runs inside ComfyUI's own execution loop.
        async def node():
            return _DISPATCH("sess", "query", {})

        assert asyncio.run(node()) == {"ok": True}
        assert seen == [thread]
    finally:
        loop.call_soon_threadsafe(loop.stop)
        thread.join()
        loop.close()


def test_request_store_is_bounded_and_expires():
    store = PlanRequestStore()
    first = store.add(PlanRequest("s", "u", "x", 1, 512, created_at=0.0))
    ids = [store.add(PlanRequest("s", "u", "x", 1, 512, created_at=1.0)) for _ in range(MAX_PLAN_REQUESTS)]
    assert len(store._requests) == MAX_PLAN_REQUESTS
    with pytest.raises(AgentProtocolError):
        store.take(first)
    store.add(PlanRequest("s", "u", "x", 1, 512, created_at=2.0 + PLAN_REQUEST_TTL_SECONDS))
    with pytest.raises(AgentProtocolError):
        store.take(ids[-1])
