"""The Director's ``scene_edit`` widget, applied by web-src/agent/scene-edit.js."""

from __future__ import annotations

import json


def is_pending_scene_edit(text: str) -> bool:
    """Whether the text still asks for a change the open Director has not answered.

    Running anyway would render the scene without the change, and say nothing.
    """
    if not text.strip():
        return False
    try:
        request = json.loads(text)
    except ValueError:
        return True
    return not (isinstance(request, dict) and "status" in request)
