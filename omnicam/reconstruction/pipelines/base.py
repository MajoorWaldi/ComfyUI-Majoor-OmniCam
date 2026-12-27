"""Shared pieces for the mode-specific reconstruction orchestrators."""

from __future__ import annotations

import hashlib
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from ..errors import ReconCancelledError
from ..providers.base import CancelToken, ProgressSink

__all__ = [
    "PipelineOutput",
    "hash_source_file",
    "make_progress_gate",
]


@dataclass(slots=True)
class PipelineOutput:
    motion_scene: dict[str, Any]
    summary: dict[str, Any]
    warnings: list[str]
    fingerprint: str


_HASH_CHUNK_BYTES = 1024 * 1024


def hash_source_file(path: Path) -> str:
    """First 16 hex chars of the file's SHA-256, read in bounded chunks."""
    digest = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(_HASH_CHUNK_BYTES), b""):
            digest.update(chunk)
    return digest.hexdigest()[:16]


def make_progress_gate(
    progress: ProgressSink | None,
    cancel: CancelToken | None,
):
    """A ``report`` closure that raises on user cancellation before forwarding progress."""

    def report(stage: str, pct: float, msg: str) -> None:
        if cancel and cancel.is_cancelled():
            raise ReconCancelledError("Reconstruction cancelled by user")
        if progress:
            progress(stage, float(pct), msg)

    return report
