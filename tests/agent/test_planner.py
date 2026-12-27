"""Tests for the planner JSON action protocol (design spec sections 24-28)."""

from __future__ import annotations

import json

import pytest

from omnicam.agent import planner as planner_module
from omnicam.agent.planner_schema import (
    MAX_PLANNER_OBSERVATION_BYTES,
    PLANNER_OBJECT_TYPES,
    PLANNER_OPERATIONS,
    PLANNER_QUERIES,
    PlannerProtocolError,
    build_system_prompt,
    encode_planner_observation,
    parse_action,
    render_conversation,
)


def test_parses_a_query_action():
    action = parse_action(json.dumps({"action": "query", "query": {"type": "scene.summary"}}))
    assert action == {"type": "query", "query": {"type": "scene.summary"}}


def test_parses_an_action_wrapped_in_a_markdown_code_fence():
    payload = json.dumps({"action": "query", "query": {"type": "scene.summary"}})
    action = parse_action(f"```json\n{payload}\n```")
    assert action == {"type": "query", "query": {"type": "scene.summary"}}


def test_parses_an_action_wrapped_in_a_bare_code_fence():
    payload = json.dumps({"action": "finish", "message": "done"})
    action = parse_action(f"```\n{payload}\n```")
    assert action == {"type": "finish", "message": "done"}


def test_parses_an_action_with_surrounding_prose():
    payload = json.dumps({"action": "finish", "message": "done"})
    action = parse_action(f"Sure, here's the action:\n\n{payload}\n\nLet me know if you need anything else.")
    assert action == {"type": "finish", "message": "done"}


def test_parses_a_transaction_action():
    payload = {
        "action": "transaction",
        "transaction": {
            "description": "Lower and move the camera closer",
            "operations": [{"type": "camera.transform", "cameraId": "camera_1", "position": [0.0, 1.2, 3.5]}],
        },
    }
    action = parse_action(json.dumps(payload))
    assert action["type"] == "transaction"
    assert action["description"] == "Lower and move the camera closer"
    assert len(action["operations"]) == 1


def test_parses_a_finish_action():
    action = parse_action(json.dumps({"action": "finish", "message": "cannot represent that safely"}))
    assert action == {"type": "finish", "message": "cannot represent that safely"}


def test_finish_without_a_message_defaults_to_empty_string():
    action = parse_action(json.dumps({"action": "finish"}))
    assert action["message"] == ""


@pytest.mark.parametrize(
    "text",
    [
        "not json at all",
        "",
        "null",
        "42",
        '["array", "not object"]',
        json.dumps({"action": "shell", "command": "rm -rf /"}),
        json.dumps({"action": "python", "code": "import os"}),
        json.dumps({}),
        json.dumps({"action": "query"}),
        json.dumps({"action": "query", "query": {}}),
        json.dumps({"action": "query", "query": "scene.summary"}),
        json.dumps({"action": "transaction"}),
        json.dumps({"action": "transaction", "transaction": {}}),
        json.dumps({"action": "transaction", "transaction": {"description": "x", "operations": []}}),
        json.dumps({"action": "transaction", "transaction": {"description": "", "operations": [{"type": "x"}]}}),
        json.dumps({"action": "transaction", "transaction": {"description": "x", "operations": ["not-an-object"]}}),
    ],
)
def test_rejects_every_malformed_or_forbidden_action(text):
    with pytest.raises(PlannerProtocolError):
        parse_action(text)


def test_system_prompt_lists_the_actual_supported_operations_and_queries():
    prompt = build_system_prompt(operations=["camera.transform", "object.delete"], queries=["scene.summary"])
    assert "camera.transform" in prompt
    assert "object.delete" in prompt
    assert "scene.summary" in prompt
    assert "Do not output filesystem operations, shell commands, Python, JavaScript" in prompt


def test_system_prompt_teaches_the_object_create_type_vocabulary():
    # Without this, "add a building" reliably hallucinates an objectType
    # (e.g. "building") that object.create always rejects.
    prompt = build_system_prompt(operations=list(PLANNER_OPERATIONS), queries=list(PLANNER_QUERIES))
    for object_type in PLANNER_OBJECT_TYPES:
        assert object_type in prompt
    assert "building" not in prompt.lower().split("there is no")[0]
    assert '"objectType"' in prompt
    assert "object.transform" in prompt
    assert "camera.look_at" in prompt


def test_system_prompt_teaches_the_catalog_character_workflow():
    # Without this, "add a man working" reliably hallucinates a primitive
    # objectType ("man"/"human" box) instead of using the real rigged
    # character catalogue and never sets up its animation.
    prompt = build_system_prompt(operations=list(PLANNER_OPERATIONS), queries=list(PLANNER_QUERIES))
    assert "asset.catalog_search" in prompt
    assert "asset.instantiate_by_id" in prompt
    assert "do not search for them" in prompt
    assert "asset.place_set" in prompt
    assert "character.set_motion" in prompt
    assert '"clip": "Sit"' in prompt


def test_system_prompt_teaches_that_camera_motion_needs_several_keyframes():
    # Without this, "orbit the camera around the character" reliably produces
    # a transaction with a single keyframe.upsert (or a bare camera.transform),
    # which is exactly as static as a single pose -- the panel reports
    # "Applied" and a keyframe genuinely exists, but nothing ever moves,
    # because there is nothing else yet to interpolate to or from.
    prompt = build_system_prompt(operations=list(PLANNER_OPERATIONS), queries=list(PLANNER_QUERIES))
    assert "keyframe.upsert" in prompt
    assert "never creates a keyframe" in prompt
    assert "SAME transaction" in prompt
    assert "never omit" in prompt.lower()
    # The worked orbit example is the concrete case the panel actually failed on.
    assert "orbit 360 degrees around the character" in prompt.lower() or "orbit 360" in prompt.lower()


def test_scene_get_is_not_advertised_to_the_built_in_planner():
    # scene.get returns a large, unbounded semantic snapshot -- the built-in
    # planner must use scene.summary/object.search/pagination instead
    # (design spec Task 4). The external Semantic Director API may still
    # retain scene.get for its own, separate JS-side query vocabulary.
    assert "scene.get" not in PLANNER_QUERIES
    assert "scene.summary" in PLANNER_QUERIES


def test_encode_planner_observation_passes_through_a_small_observation():
    encoded = encode_planner_observation({"ok": True, "revision": 3})
    assert json.loads(encoded) == {"ok": True, "revision": 3}


def test_encode_planner_observation_caps_an_oversized_observation():
    huge = {"ok": True, "items": ["x" * 1000] * 200}
    assert len(json.dumps(huge).encode("utf-8")) > MAX_PLANNER_OBSERVATION_BYTES
    encoded = encode_planner_observation(huge)
    assert len(encoded.encode("utf-8")) <= MAX_PLANNER_OBSERVATION_BYTES
    decoded = json.loads(encoded)
    assert decoded["ok"] is False
    assert decoded["error"]["code"] == "OBSERVATION_TOO_LARGE"


def test_render_conversation_flattens_role_labeled_turns():
    text = render_conversation([
        {"role": "system", "content": "sys"},
        {"role": "user", "content": "hello"},
    ])
    assert "[SYSTEM]" in text
    assert "sys" in text
    assert "[USER]" in text
    assert "hello" in text


def _transaction(operations: str) -> str:
    return '{"action": "transaction", "transaction": {"description": "x", "operations": ' + operations


@pytest.mark.parametrize("tail", ["]}", "]", "}}", ""])
def test_a_forgotten_closing_bracket_is_added(tail):
    # "}}" is what Gemma 4 wrote: the list left open, the objects around it closed.
    action = parse_action(_transaction('[{"type": "object.delete", "objectId": "a ] }"}') + tail)
    assert action["operations"] == [{"type": "object.delete", "objectId": "a ] }"}]


def test_the_first_of_several_actions_is_answered():
    first = json.dumps({"action": "query", "query": {"type": "scene.summary"}})
    second = json.dumps({"action": "query", "query": {"type": "timeline.get"}})
    assert parse_action(f"{first}\n{second}")["query"] == {"type": "scene.summary"}


def test_a_json_error_shows_where_it_is():
    with pytest.raises(PlannerProtocolError, match=r"1\.75/2"):
        parse_action(_transaction('[{"type": "object.transform", "position": [0, 1.75/2, 0]}]}}'))


# -- the bounded planner loop (design spec sections 24-28) -------------------


@pytest.fixture(autouse=True)
def director(monkeypatch):
    monkeypatch.setattr(planner_module, "_dispatch", lambda session_id, kind, payload: {"ok": True, "revision": 0})


def test_planner_gives_the_scene_and_the_catalogue_with_the_instruction(monkeypatch):
    # One search per object used up the steps before anything was built.
    context = {"objects": [{"id": "sofa"}], "catalogue": {"models": ["omnicam.prop.chair_01 | Chair"]}}
    monkeypatch.setattr(planner_module, "_dispatch", lambda session_id, kind, payload: context)
    model = _ScriptedModel([json.dumps({"action": "finish", "message": "done"})])
    planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="add a chair",
        complete=model, max_planner_steps=1, operations=[], queries=[],
    )
    assert "omnicam.prop.chair_01 | Chair" in model.calls[0]
    assert model.calls[0].endswith("Instruction: add a chair")


class _ScriptedModel:
    """Replays one canned response per call, in order."""

    def __init__(self, responses):
        self._responses = list(responses)
        self.calls = []

    def __call__(self, turns):
        self.calls.append(render_conversation(turns))
        return self._responses.pop(0)


def test_planner_finish_action_returns_the_message():
    model = _ScriptedModel([
        json.dumps({"action": "finish", "message": "cannot represent that safely"}),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="do the impossible",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is True
    assert result.message == "cannot represent that safely"
    assert result.plan is None


def test_planner_query_action_dispatches_then_continues(monkeypatch):
    dispatched = []

    def fake_dispatch(session_id, kind, payload):
        dispatched.append((session_id, kind, payload))
        return {"ok": True, "revision": 3, "type": payload.get("type")}

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        json.dumps({"action": "query", "query": {"type": "scene.summary"}}),
        json.dumps({"action": "finish", "message": "done"}),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="what's in the scene?",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is True
    assert [payload["type"] for _session, _kind, payload in dispatched] == ["scene.context", "scene.summary"]


def test_planner_transaction_action_creates_a_pending_plan(monkeypatch):
    dispatched = []

    def fake_dispatch(session_id, kind, payload):
        dispatched.append((kind, payload))
        if kind == "query" and payload.get("type") in ("scene.context", "health.get"):
            return {"ok": True, "revision": 17}
        if kind == "transaction":
            assert payload["validateOnly"] is True
            assert payload["baseRevision"] == 17
            return {"ok": True, "revision": 17, "changes": [{"entity": "camera_1", "field": "position"}]}
        raise AssertionError(f"unexpected dispatch: {kind} {payload}")

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        json.dumps({
            "action": "transaction",
            "transaction": {
                "description": "Lower the camera",
                "operations": [{"type": "camera.transform", "cameraId": "camera_1", "position": [0, 1, 2]}],
            },
        }),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="lower the camera",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is False
    assert result.plan is not None
    assert result.plan.base_revision == 17
    assert result.plan.transaction["operations"][0]["type"] == "camera.transform"
    assert result.plan.preview["changes"][0]["entity"] == "camera_1"


def test_planner_retries_after_a_rejected_preview(monkeypatch):
    calls = {"transaction": 0}

    def fake_dispatch(session_id, kind, payload):
        if kind == "query":
            return {"ok": True, "revision": 5}
        calls["transaction"] += 1
        if calls["transaction"] == 1:
            return {"ok": False, "error": {"code": "UNKNOWN_CAMERA", "message": "no such camera"}}
        return {"ok": True, "revision": 5, "changes": []}

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        json.dumps({
            "action": "transaction",
            "transaction": {"description": "x", "operations": [{"type": "camera.transform", "cameraId": "camera_404"}]},
        }),
        json.dumps({
            "action": "transaction",
            "transaction": {"description": "x", "operations": [{"type": "camera.transform", "cameraId": "camera_1"}]},
        }),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="move the camera",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is False
    assert result.plan is not None
    assert calls["transaction"] == 2


def test_planner_recovers_from_malformed_json_within_the_step_budget(monkeypatch):
    def fake_dispatch(session_id, kind, payload):
        return {"ok": True, "revision": 0}

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        "not valid json at all",
        json.dumps({"action": "finish", "message": "recovered"}),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="hi",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is True
    assert result.message == "recovered"


def test_planner_stops_after_the_bounded_step_budget(monkeypatch):
    def fake_dispatch(session_id, kind, payload):
        return {"ok": True, "revision": 0, "type": payload.get("type")}

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    # The model always asks another query and never finishes or proposes --
    # the loop must still terminate at max_planner_steps.
    infinite_queries = [json.dumps({"action": "query", "query": {"type": "scene.summary"}})] * 10
    model = _ScriptedModel(infinite_queries)

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="keep going",
        complete=model, max_planner_steps=3,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is True
    assert "step budget" in result.message
    assert len(model.calls) == 3


def test_planner_never_lets_the_model_supply_baserevision_or_validateonly(monkeypatch):
    captured = {}

    def fake_dispatch(session_id, kind, payload):
        if kind == "query":
            return {"ok": True, "revision": 42}
        captured.update(payload)
        return {"ok": True, "revision": 42, "changes": []}

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        json.dumps({
            "action": "transaction",
            "transaction": {
                "description": "x",
                # A hostile model tries to sneak these in; they must not be
                # anywhere the planner reads a revision/validateOnly from --
                # the planner builds the envelope itself.
                "baseRevision": 999999,
                "validateOnly": False,
                "operations": [{"type": "camera.transform", "cameraId": "camera_1"}],
            },
        }),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="x",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert captured["baseRevision"] == 42
    assert captured["validateOnly"] is True
    assert result.plan.base_revision == 42


def test_planner_rejects_a_query_type_it_never_advertised(monkeypatch):
    # Enforcement, not just prompt vocabulary: even if a model hallucinates
    # or is coaxed into requesting scene.get, the built-in planner must never
    # forward it to the live Director session.
    dispatched = []

    def fake_dispatch(session_id, kind, payload):
        dispatched.append((kind, payload))
        return {"ok": True, "revision": 3, "type": payload.get("type")}

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        json.dumps({"action": "query", "query": {"type": "scene.get"}}),
        json.dumps({"action": "finish", "message": "done"}),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="dump everything",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is True
    assert [payload["type"] for _kind, payload in dispatched] == ["scene.context"]  # scene.get never reached the Director session


def test_planner_feeds_back_a_bounded_observation_when_oversized(monkeypatch):
    huge = {"ok": True, "revision": 3, "items": ["x" * 1000] * 200}

    def fake_dispatch(session_id, kind, payload):
        return huge

    monkeypatch.setattr(planner_module, "_dispatch", fake_dispatch)
    model = _ScriptedModel([
        json.dumps({"action": "query", "query": {"type": "scene.summary"}}),
        json.dumps({"action": "finish", "message": "done"}),
    ])

    result = planner_module.run_planner(
        session_id="sess_1", owner_id="user_a", instruction="what's in the scene?",
        complete=model, max_planner_steps=6,
        operations=["camera.transform"], queries=["scene.summary"],
    )
    assert result.finished is True
    # The huge payload never reached the model; only the bounded error did.
    second_call_prompt = model.calls[1]
    assert "OBSERVATION_TOO_LARGE" in second_call_prompt
    assert "x" * 1000 not in second_call_prompt


def test_planner_stops_before_calling_the_model_when_context_budget_is_exceeded(monkeypatch):
    monkeypatch.setattr(planner_module, "MAX_PLANNER_CONTEXT_BYTES", 64)
    model = _ScriptedModel([json.dumps({"action": "finish", "message": "unreachable"})])

    with pytest.raises(PlannerProtocolError):
        planner_module.run_planner(
            session_id="sess_1", owner_id="user_a", instruction="do something",
            complete=model, max_planner_steps=6,
            operations=["camera.transform"], queries=["scene.summary"],
        )
    assert model.calls == []  # the model is never called over budget
