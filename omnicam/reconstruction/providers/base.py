"""Provider interface protocols."""

from __future__ import annotations

import logging
from collections.abc import Callable
from pathlib import Path
from typing import Any, Protocol, runtime_checkable

import numpy as np
import torch
from PIL import Image, ImageOps

from ..errors import (
    ReconGpuOomError,
    ReconInferenceFailedError,
    ReconSourceInvalidError,
)
from ..settings import ReconstructionSettings
from ..types import GeometryEvidence, ReconstructionSource

logger = logging.getLogger(__name__)

ProgressSink = Callable[[str, float, str], None]


@runtime_checkable
class CancelToken(Protocol):
    """Cooperative cancellation token."""

    def is_cancelled(self) -> bool: ...


@runtime_checkable
class ReconstructionProvider(Protocol):
    """Protocol for single-image geometry providers.

    A provider that also handles Scan exposes ``reconstruct_views``.
    """

    @property
    def provider_id(self) -> str: ...

    def reconstruct(
        self,
        source: ReconstructionSource,
        settings: ReconstructionSettings,
        *,
        progress: ProgressSink | None = None,
        cancel: CancelToken | None = None,
    ) -> GeometryEvidence: ...


def load_source_image(source: ReconstructionSource, resolved_path: Path | None = None) -> torch.Tensor:
    """The managed source still as a ``[1, H, W, 3]`` float tensor in [0, 1]."""
    if resolved_path is None:
        from ..source import ReconstructionSourceResolutionError, resolve_reconstruction_source

        try:
            resolved_path = resolve_reconstruction_source(source)
        except ReconstructionSourceResolutionError as err:
            raise ReconSourceInvalidError(str(err)) from err
    with Image.open(resolved_path) as img:
        rgb = ImageOps.exif_transpose(img).convert("RGB")
        return torch.from_numpy(np.array(rgb).astype(np.float32) / 255.0).unsqueeze(0)


def run_native_node(node: Any, *args: Any, label: str, **kwargs: Any) -> tuple[Any, ...]:
    """Run a native V3 node and return its outputs, with stable error codes."""
    try:
        return node.execute(*args, **kwargs).args
    except (torch.OutOfMemoryError, RuntimeError, ValueError) as err:
        if isinstance(err, torch.OutOfMemoryError) or "out of memory" in str(err).lower():
            raise ReconGpuOomError(f"Out of memory during {label} inference. Try 'fast' quality.") from err
        logger.exception("%s inference failed", label)
        raise ReconInferenceFailedError(f"{label} inference failed: {err}") from err
