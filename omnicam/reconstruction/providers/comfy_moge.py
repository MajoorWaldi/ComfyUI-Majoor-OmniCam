"""Run a MoGe model supplied by ComfyUI's native ``Load MoGe Model`` node."""

from __future__ import annotations

import inspect
from pathlib import Path
from typing import Any

from ..errors import ReconCancelledError
from ..settings import ReconstructionSettings
from ..types import GeometryEvidence, ReconstructionSource
from .base import CancelToken, ProgressSink, load_source_image, run_native_node

#: Resolution level mapping for the MoGeInference node
QUALITY_RESOLUTION_MAP: dict[str, int] = {"fast": 5, "balanced": 7, "high": 9}

#: Refinement steps, consumed by MoGe v3 only.
QUALITY_REFINE_STEPS_MAP: dict[str, int] = {"fast": 0, "balanced": 3, "high": 6}


def is_moge_model(model: Any) -> bool:
    from comfy.ldm.moge.model import MoGeModel

    return isinstance(model, MoGeModel)


class ComfyMoGeProvider:
    provider_id: str = "comfy_moge"

    def __init__(self, model: Any) -> None:
        self._model = model

    def reconstruct(
        self,
        source: ReconstructionSource,
        settings: ReconstructionSettings,
        *,
        progress: ProgressSink | None = None,
        cancel: CancelToken | None = None,
        resolved_path: Path | None = None,
    ) -> GeometryEvidence:
        """Execute MoGe inference on a single image."""
        from comfy_extras.nodes_moge import MoGeInference

        if cancel and cancel.is_cancelled():
            raise ReconCancelledError("Reconstruction cancelled before start")
        image = load_source_image(source, resolved_path)
        if progress:
            progress("INFER_GEOMETRY", 0.25, "Running geometry estimation")

        args = {
            "resolution_level": QUALITY_RESOLUTION_MAP.get(settings.quality, 7),
            "fov_x_degrees": 0.0,  # 0.0 = let MoGe recover the FOV
            "batch_size": 1,
            "force_projection": True,
            "apply_mask": True,
        }
        # refine_steps arrived with MoGe v3, after the oldest supported core (v0.31.0).
        if "refine_steps" in inspect.signature(MoGeInference.execute).parameters:
            args["refine_steps"] = QUALITY_REFINE_STEPS_MAP.get(settings.quality, 3)
        geometry = run_native_node(MoGeInference, self._model, image, label="MoGe", **args)[0]

        if cancel and cancel.is_cancelled():
            raise ReconCancelledError("Reconstruction cancelled after inference")
        if progress:
            progress("INFER_GEOMETRY", 0.50, "Geometry inference completed")

        return GeometryEvidence(
            points=geometry.get("points"),
            depth=geometry.get("depth"),
            intrinsics=geometry.get("intrinsics"),
            mask=geometry.get("mask"),
            normals=geometry.get("normal"),
            image=geometry.get("image", image),
            coordinate_system="opencv_x_right_y_down_z_forward",
            provider_version="native-core",
            # Only v2 and later predict a metric scale.
            scale_mode="relative" if self._model.version == "v1" else "metric_prediction",
            # MoGe returns intrinsics in normalized image coordinates
            # (x, y in [0, 1]; cx = cy = 0.5), not pixels.
            normalized_intrinsics=True,
        )
