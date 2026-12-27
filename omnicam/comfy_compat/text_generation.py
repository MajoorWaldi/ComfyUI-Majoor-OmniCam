"""What newer ComfyUI cores add to ``CLIP.generate``: a reusable state and a token stream.

Both are optional. Cores without them regenerate from the whole prompt and
report nothing until the end, which only costs time.
"""

from __future__ import annotations

import contextlib
import inspect
from collections.abc import Callable
from typing import Any


def new_model_state(clip: Any) -> Any | None:
    """A generation state ComfyUI frees when the node ends, or None on older cores."""
    if "state" not in inspect.signature(clip.generate).parameters:
        return None
    try:
        from comfy.model_management import register_ephemeral_model
        from comfy.model_state import ModelState
    except ImportError:
        return None
    state = ModelState()
    register_ephemeral_model(state)
    return state


def stream_tokens(callback: Callable[[list[int]], None]) -> contextlib.AbstractContextManager[None]:
    """Call ``callback`` with the growing token list while a CLIP generates."""
    try:
        from comfy.text_encoders.token_stream import stream_generated_tokens
    except ImportError:
        return contextlib.nullcontext()
    return stream_generated_tokens(callback)
