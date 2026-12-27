"""The textual rule for a path that comes from a workflow or a request."""

from __future__ import annotations

from pathlib import PureWindowsPath


def is_plain_relative(path: str) -> bool:
    """False for an absolute path, a drive, a network share or a ``..`` segment.

    Check this before resolving: on Windows, resolving ``//host/share`` already
    contacts the host. ``PureWindowsPath`` splits on both separators, so the
    answer does not depend on the platform.
    """
    parts = PureWindowsPath(path)
    return not parts.anchor and ".." not in parts.parts
