"""Segmentation provider contract.

A segmentation provider turns one image plus a label list into a flat list of
``InstanceEvidence``. Model-specific code lives behind this so the pipeline and
tests only ever see the structured result.
"""

from __future__ import annotations

from typing import Any, Protocol, runtime_checkable

from ..blockout.types import InstanceEvidence
from ..providers.base import CancelToken, ProgressSink
from ..settings import ReconstructionSettings

__all__ = [
    "CancelToken",
    "InstanceEvidence",
    "ProgressSink",
    "SegmentationProvider",
]


@runtime_checkable
class SegmentationProvider(Protocol):
    provider_id: str

    def segment(
        self,
        image: Any,
        labels: list[str],
        settings: ReconstructionSettings,
        *,
        progress: ProgressSink | None = None,
        cancel: CancelToken | None = None,
    ) -> list[InstanceEvidence]: ...
