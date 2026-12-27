"""Text generation with the CLIP connected to the Director."""

from __future__ import annotations

import time
from collections.abc import Callable
from typing import Any

from ..comfy_compat.text_generation import new_model_state, stream_tokens
from .planner_schema import PlannerProtocolError, render_conversation

# Each preview decodes every token so far, so it stays well below generation speed.
PREVIEW_SECONDS = 0.25


class ClipConversation:
    """One planning run on a CLIP.

    When ComfyUI can keep a generation state, each step only reads the turns
    added since the last answer. A model that leaves the state empty cannot
    continue, and gets the whole conversation again every time.
    """

    def __init__(self, clip: Any, max_tokens: int, on_text: Callable[[str], None] | None = None) -> None:
        self.clip = clip
        self.max_tokens = max_tokens
        self.on_text = on_text
        self.state: Any = None
        self.answered = 0

    def reply(self, turns: list[dict]) -> str:
        if self.state is not None and self.state.metadata:
            try:
                return self._generate(turns, continues=True)
            except ValueError:
                # The state keeps the size its first answer needed; a longer
                # conversation starts over in a new one.
                self.state = None
        return self._generate(turns, continues=False)

    def _generate(self, turns: list[dict], *, continues: bool) -> str:
        if continues:
            # The state already holds the answers it generated.
            prompt = "\n\n".join(turn["content"] for turn in turns[self.answered:] if turn["role"] != "assistant")
        else:
            prompt = render_conversation(turns)
            self.state = new_model_state(self.clip)
        self.answered = len(turns)

        # Greedy: the planner wants one valid JSON action, not variety.
        options: dict[str, Any] = {"do_sample": False, "max_length": self.max_tokens}
        if self.state is not None:
            options["state"] = self.state
        template = {"is_continuation": True} if continues else {}
        tokens = self.clip.tokenize(prompt, skip_template=False, min_length=1, thinking=False, **template)
        with stream_tokens(self._preview()):
            ids = self.clip.generate(tokens, **options)
        text = self.clip.decode(ids)
        if self.on_text is not None:
            self.on_text(text)
        return self._answer(text, len(ids))

    def _preview(self) -> Callable[[list[int]], None]:
        next_at = 0.0

        def preview(ids: list[int]) -> None:
            nonlocal next_at
            now = time.monotonic()
            if self.on_text is None or now < next_at:
                return
            next_at = now + PREVIEW_SECONDS
            # A character split over two tokens decodes to U+FFFD until it is whole.
            self.on_text(self.clip.decode(ids).rstrip("\ufffd"))

        return preview

    def _answer(self, text: str, length: int) -> str:
        _reasoning, closed, answer = text.rpartition("</think>")
        if length >= self.max_tokens:
            if not closed and "<think>" in text:
                raise PlannerProtocolError(
                    "PLANNER_REASONING_TRUNCATED",
                    f"The model was still reasoning after {self.max_tokens} tokens. Raise 'Max output "
                    "tokens' in the OmniCam Agent settings, or connect a model that answers directly.",
                )
            if not _ends_like_json(answer):
                raise PlannerProtocolError(
                    "PLANNER_OUTPUT_TRUNCATED",
                    f"The model's answer was cut off after {self.max_tokens} tokens. Raise 'Max output "
                    "tokens' in the OmniCam Agent settings, or ask for a smaller change.",
                )
        return answer.strip()


def _ends_like_json(text: str) -> bool:
    return text.rstrip().removesuffix("```").rstrip().endswith("}")
