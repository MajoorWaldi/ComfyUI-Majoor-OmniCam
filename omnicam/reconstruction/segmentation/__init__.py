"""Semantic instance segmentation providers for the blockout pipeline."""

from __future__ import annotations

from .base import SegmentationProvider
from .taxonomy import DEFAULT_BLOCKOUT_LABELS, resolve_semantic_labels

__all__ = [
    "DEFAULT_BLOCKOUT_LABELS",
    "SegmentationProvider",
    "resolve_semantic_labels",
]
