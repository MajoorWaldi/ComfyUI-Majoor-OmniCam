"""Generation with the connected CLIP: what each step reads, and answers cut short."""

from __future__ import annotations

from types import SimpleNamespace

import pytest

from omnicam.agent import clip_llm
from omnicam.agent.clip_llm import ClipConversation
from omnicam.agent.planner_schema import PlannerProtocolError


class _Clip:
    """Token ids are the characters of the reply."""

    def __init__(self, *replies, continues=True):
        self.replies = list(replies)
        self.continues = continues
        self.prompts = []
        self.templates = []
        self.states = []

    def tokenize(self, text, **options):
        self.prompts.append(text)
        self.templates.append(options)
        return {}

    def generate(self, tokens, state=None, **options):
        self.states.append(state)
        if state is not None and self.continues:
            state.metadata["length"] = 1
        return list(self.replies.pop(0))

    def decode(self, ids):
        return "".join(ids)


@pytest.fixture
def model_state(monkeypatch):
    monkeypatch.setattr(clip_llm, "new_model_state", lambda clip: SimpleNamespace(metadata={}))


_FIRST = [{"role": "system", "content": "rules"}, {"role": "user", "content": "lower it"}]
_SECOND = [*_FIRST, {"role": "assistant", "content": "{}"}, {"role": "user", "content": "result"}]


def test_a_step_only_reads_what_is_new(model_state):
    clip = _Clip("{}", "{}")
    chat = ClipConversation(clip, 100)
    chat.reply(_FIRST)
    chat.reply(_SECOND)
    assert "rules" in clip.prompts[0]
    assert "lower it" in clip.prompts[0]
    assert clip.prompts[1] == "result"
    assert clip.states[0] is clip.states[1]
    assert clip.templates[1]["is_continuation"] is True


def test_a_conversation_longer_than_the_saved_state_starts_over(model_state):
    class Full(_Clip):
        def generate(self, tokens, state=None, **options):
            if state.metadata:
                raise ValueError("The saved cache holds 4096 tokens but this generation needs 5000")
            return super().generate(tokens, state=state, **options)

    clip = Full("{}", "[]")
    chat = ClipConversation(clip, 100)
    chat.reply(_FIRST)
    assert chat.reply(_SECOND) == "[]"
    assert "rules" in clip.prompts[-1] and "result" in clip.prompts[-1]
    assert clip.states[0] is not clip.states[1]


def test_a_model_that_cannot_continue_reads_everything_again(model_state):
    clip = _Clip("{}", "{}", continues=False)
    chat = ClipConversation(clip, 100)
    chat.reply(_FIRST)
    chat.reply(_SECOND)
    assert "rules" in clip.prompts[1]
    assert "result" in clip.prompts[1]
    assert clip.states[0] is not clip.states[1]


def test_an_older_core_is_never_given_a_state():
    class OldClip(_Clip):
        def generate(self, tokens, do_sample=True, max_length=256):
            return list(self.replies.pop(0))

    clip = OldClip("{}", "{}")
    chat = ClipConversation(clip, 100)
    chat.reply(_FIRST)
    assert chat.reply(_SECOND) == "{}"
    assert "rules" in clip.prompts[1]
    assert "is_continuation" not in clip.templates[1]


def test_the_reasoning_is_dropped():
    assert ClipConversation(_Clip("<think>hmm {}</think>\n {} "), 100).reply(_FIRST) == "{}"


@pytest.mark.parametrize(("text", "code"), [
    ("<think>first I would", "PLANNER_REASONING_TRUNCATED"),
    ('<think>x</think>{"action": "tra', "PLANNER_OUTPUT_TRUNCATED"),
    ('{"action": "tra', "PLANNER_OUTPUT_TRUNCATED"),
])
def test_an_answer_cut_by_the_token_limit_is_explained(text, code):
    with pytest.raises(PlannerProtocolError) as caught:
        ClipConversation(_Clip(text), len(text)).reply(_FIRST)
    assert caught.value.code == code
    assert str(len(text)) in str(caught.value)


def test_a_complete_answer_of_exactly_the_limit_is_kept():
    assert ClipConversation(_Clip("{}"), 2).reply(_FIRST) == "{}"


def test_previews_are_spaced_and_hide_half_characters(monkeypatch):
    now = iter([1.0, 1.1, 1.5])
    monkeypatch.setattr(clip_llm.time, "monotonic", lambda: next(now))
    seen = []
    preview = ClipConversation(_Clip(), 10, seen.append)._preview()
    preview(["a", "\ufffd"])
    preview(["a", "b"])
    preview(["a", "b", "c"])
    assert seen == ["a", "abc"]
