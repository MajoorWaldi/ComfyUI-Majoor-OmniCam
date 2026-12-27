"""Geometry providers: thin adapters over the model wired into the Extractor.

OmniCam never loads a geometry model itself. The graph supplies one through a
native ComfyUI loader node (``Load MoGe Model``, ``Load Depth Anything 3`` or
``Load Diffusion Model``) and :func:`geometry_provider_for_model` picks the
adapter that knows how to run it.
"""

from __future__ import annotations

from typing import Any

from ..errors import ReconModelMissingError, ReconRequestInvalidError
from .base import CancelToken, ProgressSink, ReconstructionProvider


def geometry_provider_for_model(model: Any) -> ReconstructionProvider:
    """The adapter for whatever geometry model the user connected."""
    if model is None:
        raise ReconModelMissingError(
            "Scene Reconstruct needs a geometry model: connect 'Load MoGe Model' or "
            "'Load Depth Anything 3' to the Extractor's geometry_model input."
        )
    from .comfy_moge import ComfyMoGeProvider, is_moge_model
    from .depth_anything_3 import DepthAnything3Provider, is_da3_model

    if is_moge_model(model):
        return ComfyMoGeProvider(model)
    if is_da3_model(model):
        return DepthAnything3Provider(model)
    raise ReconRequestInvalidError(
        "The model connected to geometry_model is neither MoGe nor Depth Anything 3."
    )


__all__ = [
    "CancelToken",
    "ProgressSink",
    "ReconstructionProvider",
    "geometry_provider_for_model",
]
