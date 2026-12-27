"""Run a Depth Anything 3 model supplied by a native ComfyUI loader node.

``Load Depth Anything 3`` and ``Load Diffusion Model`` both return the same
ModelPatcher, so either can be connected.

Small/Base predict camera poses and so drive Scan as well as single images.
Mono/Metric only predict depth: single images work with an assumed FOV, Scan
is refused by the native node.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any

import numpy as np
import torch

from ..errors import ReconCancelledError, ReconRequestInvalidError
from ..multiview.coordinates import normalize_multiview_evidence
from ..multiview.types import MultiViewEvidence, ViewCameraEvidence
from ..settings import ReconstructionSettings
from ..types import GeometryEvidence, ReconstructionSource
from .base import CancelToken, ProgressSink, load_source_image, run_native_node

#: Longest side the model runs at, per quality preset.
QUALITY_RESOLUTION_MAP: dict[str, int] = {"fast": 350, "balanced": 504, "high": 756}
_RESIZE_METHOD = "upper_bound_resize"
#: Focal length / width used when the model predicts no intrinsics; the same
#: fallback the native DA3 mesh node uses.
_DEFAULT_FOCAL_RATIO = 0.7


def _diffusion_model(model: Any) -> Any:
    return getattr(getattr(model, "model", None), "diffusion_model", None)


def is_da3_model(model: Any) -> bool:
    from comfy.ldm.depth_anything_3.model import DepthAnything3Net

    return isinstance(_diffusion_model(model), DepthAnything3Net)


def _fit_to_model_grid(images: torch.Tensor, resolution: int) -> torch.Tensor:
    """Resize to the exact size the model runs at.

    The native node upsamples depth to the input size but leaves the predicted
    intrinsics in model pixels. Feeding it an image already on the model grid
    keeps depth, intrinsics and image in one pixel grid.
    """
    import comfy.utils
    from comfy.ldm.depth_anything_3.preprocess import compute_target_size

    height, width = compute_target_size(images.shape[1], images.shape[2], resolution, _RESIZE_METHOD)
    if (height, width) == tuple(images.shape[1:3]):
        return images
    resized = comfy.utils.common_upscale(images.movedim(-1, 1), width, height, "lanczos", "disabled")
    return resized.movedim(1, -1).clamp(0.0, 1.0)


def _unproject(depth: torch.Tensor, intrinsics: torch.Tensor) -> torch.Tensor:
    """``[V, H, W]`` depth -> ``[V, H, W, 3]`` OpenCV camera-space points."""
    height, width = depth.shape[1:]
    v, u = torch.meshgrid(
        torch.arange(height, dtype=torch.float32), torch.arange(width, dtype=torch.float32), indexing="ij"
    )
    pixels = torch.stack([u, v, torch.ones_like(u)], dim=-1)
    rays = torch.einsum("vij,hwj->vhwi", torch.linalg.inv(intrinsics), pixels)
    return rays * depth.unsqueeze(-1)


def _stack_samples(samples: list[Any]) -> torch.Tensor:
    frames = []
    for sample in samples:
        frame = np.asarray(sample.image)[..., :3]
        frame = frame.astype(np.float32) / 255.0 if frame.dtype == np.uint8 else frame.astype(np.float32)
        frames.append(torch.from_numpy(frame))
    return torch.stack(frames)


class DepthAnything3Provider:
    provider_id: str = "depth_anything_3"

    def __init__(self, model: Any) -> None:
        self._model = model

    @property
    def _predicts_poses(self) -> bool:
        return _diffusion_model(self._model).head_type == "dualdpt"

    def _infer(self, images: torch.Tensor, settings: ReconstructionSettings, mode: dict[str, Any]) -> dict[str, Any]:
        from comfy_extras.nodes_depth_anything_3 import DA3Inference

        resolution = QUALITY_RESOLUTION_MAP.get(settings.quality, 504)
        return run_native_node(
            DA3Inference,
            self._model,
            _fit_to_model_grid(images, resolution),
            resolution,
            _RESIZE_METHOD,
            mode,
            label="Depth Anything 3",
        )[0]

    def reconstruct(
        self,
        source: ReconstructionSource,
        settings: ReconstructionSettings,
        *,
        progress: ProgressSink | None = None,
        cancel: CancelToken | None = None,
        resolved_path: Path | None = None,
    ) -> GeometryEvidence:
        """Execute Depth Anything 3 on a single image."""
        if cancel and cancel.is_cancelled():
            raise ReconCancelledError("Reconstruction cancelled before start")
        image = load_source_image(source, resolved_path)
        if progress:
            progress("INFER_GEOMETRY", 0.25, "Running geometry estimation")

        warnings: list[str] = []
        if self._predicts_poses:
            # The learned camera decoder needs two views; the ray head recovers
            # the lens from one.
            geometry = self._infer(
                image, settings, {"mode": "multiview", "ref_view_strategy": "first", "pose_method": "ray_pose"}
            )
            intrinsics = geometry["intrinsics"][0]
        else:
            geometry = self._infer(image, settings, {"mode": "mono"})
            height, width = geometry["depth"].shape[1:]
            focal = _DEFAULT_FOCAL_RATIO * width
            intrinsics = torch.tensor(
                [[[focal, 0.0, (width - 1) / 2.0], [0.0, focal, (height - 1) / 2.0], [0.0, 0.0, 1.0]]]
            )
            warnings.append(
                "This Depth Anything 3 variant predicts no lens; a FOV of about 71 degrees was assumed. "
                "Use Small, Base or MoGe to recover it."
            )
        if cancel and cancel.is_cancelled():
            raise ReconCancelledError("Reconstruction cancelled after inference")

        depth = geometry["depth"]
        mask = depth > 0
        if "sky" in geometry:
            mask = mask & (geometry["sky"] < 0.5)
        points = _unproject(depth, intrinsics)
        return GeometryEvidence(
            points=torch.where(mask[..., None], points, torch.full_like(points, float("inf"))),
            depth=torch.where(mask, depth, torch.full_like(depth, float("inf"))),
            intrinsics=intrinsics,
            mask=mask,
            normals=None,
            image=geometry["image"],
            coordinate_system="opencv_x_right_y_down_z_forward",
            provider_version="native-core",
            scale_mode="relative",
            warnings=warnings,
            source_size=(int(image.shape[2]), int(image.shape[1])),
        )

    def reconstruct_views(
        self,
        samples: list[Any],
        settings: ReconstructionSettings,
        *,
        cancel: CancelToken | None = None,
    ) -> MultiViewEvidence:
        """Run every view together and return evidence in OmniCam coordinates."""
        if not self._predicts_poses:
            raise ReconRequestInvalidError(
                "Scan needs camera poses: load the Small or Base variant of Depth Anything 3."
            )
        if len({np.asarray(sample.image).shape[:2] for sample in samples}) > 1:
            raise ReconRequestInvalidError("Scan needs every view at the same resolution.")
        if cancel and cancel.is_cancelled():
            raise ReconCancelledError("Reconstruction cancelled before start")

        geometry = self._infer(
            _stack_samples(samples),
            settings,
            {"mode": "multiview", "ref_view_strategy": "saddle_balanced", "pose_method": "cam_dec"},
        )
        depth = geometry["depth"]
        intrinsics = geometry["intrinsics"][0]
        extrinsics = geometry["extrinsics"][0].numpy()
        height, width = depth.shape[1:]

        points = _unproject(depth, intrinsics).numpy()
        for i, world_to_camera in enumerate(extrinsics):
            rotation, translation = world_to_camera[:3, :3], world_to_camera[:3, 3]
            points[i] = (points[i] - translation) @ rotation

        return normalize_multiview_evidence(
            MultiViewEvidence(
                images=geometry["image"].numpy(),
                depth=depth.numpy(),
                depth_confidence=geometry["confidence"].numpy() if "confidence" in geometry else None,
                points_world=points,
                point_confidence=None,
                cameras=[
                    ViewCameraEvidence(
                        view_index=i,
                        width=int(width),
                        height=int(height),
                        extrinsic_camera_from_world=extrinsics[i],
                        intrinsics=intrinsics[i].numpy(),
                        source_frame=getattr(sample, "source_frame", None),
                    )
                    for i, sample in enumerate(samples)
                ],
                provider_id=self.provider_id,
                provider_version="native-core",
            )
        )
