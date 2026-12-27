"""Tests for the built-in Agent planner HTTP routes (design spec sections
30-31): POST /plan and POST /apply-plan.
"""

from __future__ import annotations

import json
from unittest.mock import Mock

import pytest

# aiohttp ships with ComfyUI but is not a declared dev dependency of this
# repo -- skip this module in a bare unit-test environment that never
# installed it (see tests/agent/test_routes.py's identical guard).
pytest.importorskip("aiohttp")
from aiohttp.streams import StreamReader
from aiohttp.test_utils import make_mocked_request

from omnicam.agent import planner_routes
from omnicam.agent.broker import BROKER
from omnicam.agent.plan_requests import PLAN_REQUESTS
from omnicam.agent.plan_store import PLAN_STORE


@pytest.fixture(autouse=True)
def _reset_state(monkeypatch):
    BROKER._sessions.clear()
    BROKER._pending.clear()
    PLAN_STORE._plans.clear()
    PLAN_REQUESTS._requests.clear()
    monkeypatch.setattr(planner_routes, "_request_user_id", lambda request: "user_a")
    yield
    BROKER._sessions.clear()
    BROKER._pending.clear()
    PLAN_STORE._plans.clear()
    PLAN_REQUESTS._requests.clear()


def _register_session(client_id="client_1", owner_id="user_a"):
    return BROKER.register(
        client_id=client_id, node_id="42", label="Director 42", director_api=1,
        revision=0, operations=(), queries=(), owner_id=owner_id,
    )


def _json_request(method, path, body):
    payload = json.dumps(body).encode("utf-8")
    stream = StreamReader(Mock(), limit=2**20, loop=None)
    stream.feed_data(payload)
    stream.feed_eof()
    return make_mocked_request(method, path, payload=stream)


def _plan_body(session):
    return {
        "session_id": session.session_id,
        "instruction": "lower the camera",
    }


@pytest.mark.asyncio
async def test_plan_route_rejects_an_unknown_session():
    request = _json_request("POST", "/majoor/omnicam/agent/v1/plan", {
        "session_id": "does-not-exist", "instruction": "x",
    })
    response = await planner_routes.create_plan(request)
    assert response.status == 404
    assert json.loads(response.body)["error"]["code"] == "UNKNOWN_SESSION"


@pytest.mark.asyncio
async def test_plan_route_rejects_a_session_owned_by_another_user():
    # The request user is monkeypatched to "user_a" -- a session registered
    # for a different ComfyUI user must be reported exactly like an unknown
    # session, never a distinguishable "forbidden" (design spec section 13's
    # owner scoping, extended from plans to the session itself).
    session = _register_session(owner_id="someone_else")
    response = await planner_routes.create_plan(_json_request("POST", "/majoor/omnicam/agent/v1/plan", _plan_body(session)))
    assert response.status == 404
    assert json.loads(response.body)["error"]["code"] == "UNKNOWN_SESSION"


@pytest.mark.asyncio
async def test_plan_route_records_the_instruction_for_the_queued_run():
    session = _register_session()
    body = {**_plan_body(session), "max_planner_steps": 99, "max_output_tokens": "lots"}
    response = await planner_routes.create_plan(_json_request("POST", "/majoor/omnicam/agent/v1/plan", body))
    payload = json.loads(response.body)
    assert set(payload) == {"ok", "request_id"}

    request = PLAN_REQUESTS.take(payload["request_id"])
    assert (request.session_id, request.owner_id) == (session.session_id, "user_a")
    assert request.instruction == "lower the camera"
    assert (request.max_planner_steps, request.max_output_tokens) == (12, 4096)


@pytest.mark.asyncio
async def test_apply_plan_requires_the_plan_id():
    response = await planner_routes.apply_plan(_json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {}))
    assert response.status == 400


@pytest.mark.asyncio
async def test_apply_plan_rejects_an_unknown_plan():
    response = await planner_routes.apply_plan(
        _json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {"plan_id": "plan_nope"})
    )
    assert response.status == 404
    assert json.loads(response.body)["error"]["code"] == "UNKNOWN_PLAN"


@pytest.mark.asyncio
async def test_apply_plan_rejects_a_plan_owned_by_another_user():
    session = _register_session()
    plan = PLAN_STORE.create(
        owner_id="someone_else", session_id=session.session_id, base_revision=1,
        transaction={"id": "tx", "version": 1, "description": "x", "operations": [], "validateOnly": True},
        preview={"changes": []},
    )
    response = await planner_routes.apply_plan(
        _json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {"plan_id": plan.plan_id})
    )
    assert response.status == 404
    assert json.loads(response.body)["error"]["code"] == "UNKNOWN_PLAN"


@pytest.mark.asyncio
async def test_apply_plan_dispatches_once_with_validate_only_false_and_consumes_the_plan(monkeypatch):
    dispatched = []

    async def fake_dispatch(session_id, kind, payload):
        dispatched.append(payload)
        return {"ok": True, "revision": 10, "applied": 1}

    monkeypatch.setattr(BROKER, "dispatch", fake_dispatch)

    session = _register_session()
    plan = PLAN_STORE.create(
        owner_id="user_a", session_id=session.session_id, base_revision=9,
        transaction={"id": "tx_1", "version": 1, "description": "x", "baseRevision": 9,
                     "operations": [{"type": "camera.transform", "cameraId": "camera_1"}], "validateOnly": True},
        preview={"changes": []},
    )

    response = await planner_routes.apply_plan(
        _json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {"plan_id": plan.plan_id})
    )
    body = json.loads(response.body)
    assert body["ok"] is True
    assert body["revision"] == 10
    assert len(dispatched) == 1
    assert dispatched[0]["validateOnly"] is False
    assert PLAN_STORE.get(plan.plan_id) is None  # consumed


@pytest.mark.asyncio
async def test_apply_plan_rejects_a_truncated_plan(monkeypatch):
    # Preview -> Apply is a mandatory safety invariant (design spec Task 7):
    # the panel disables Apply on a truncated preview, but that is only a UI
    # convenience -- a direct call to this route must be refused too.
    dispatched = []

    async def fake_dispatch(session_id, kind, payload):
        dispatched.append(payload)
        return {"ok": True, "revision": 10, "applied": 1}

    monkeypatch.setattr(BROKER, "dispatch", fake_dispatch)

    session = _register_session()
    plan = PLAN_STORE.create(
        owner_id="user_a", session_id=session.session_id, base_revision=9,
        transaction={"id": "tx_1", "version": 1, "description": "x", "baseRevision": 9,
                     "operations": [], "validateOnly": True},
        preview={"changes": [], "truncated": True},
    )

    response = await planner_routes.apply_plan(
        _json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {"plan_id": plan.plan_id})
    )
    assert response.status == 422
    assert json.loads(response.body)["error"]["code"] == "PLAN_DIFF_TRUNCATED"
    assert dispatched == []
    assert PLAN_STORE.get(plan.plan_id) is not None  # never consumed


@pytest.mark.asyncio
async def test_apply_plan_reports_stale_plan_on_revision_mismatch(monkeypatch):
    async def fake_dispatch(session_id, kind, payload):
        return {"ok": False, "error": {"code": "STALE_REVISION", "message": "changed"}}

    monkeypatch.setattr(BROKER, "dispatch", fake_dispatch)

    session = _register_session()
    plan = PLAN_STORE.create(
        owner_id="user_a", session_id=session.session_id, base_revision=9,
        transaction={"id": "tx_1", "version": 1, "description": "x", "baseRevision": 9,
                     "operations": [], "validateOnly": True},
        preview={"changes": []},
    )

    response = await planner_routes.apply_plan(
        _json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {"plan_id": plan.plan_id})
    )
    assert response.status == 409
    assert json.loads(response.body)["error"]["code"] == "STALE_PLAN"
    assert PLAN_STORE.get(plan.plan_id) is None  # a stale plan is not retryable


@pytest.mark.asyncio
async def test_apply_plan_never_leaks_an_unexpected_exception(monkeypatch):
    async def explode(session_id, kind, payload):
        raise RuntimeError("C:/private/path")

    monkeypatch.setattr(BROKER, "dispatch", explode)
    session = _register_session()
    plan = PLAN_STORE.create(
        owner_id="user_a", session_id=session.session_id, base_revision=0, transaction={}, preview={},
    )
    response = await planner_routes.apply_plan(
        _json_request("POST", "/majoor/omnicam/agent/v1/apply-plan", {"plan_id": plan.plan_id})
    )
    assert response.status == 502
    assert "private" not in response.body.decode()
    assert json.loads(response.body)["error"]["code"] == "APPLY_FAILED"
