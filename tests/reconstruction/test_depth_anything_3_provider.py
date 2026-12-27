"""Tests for running a wired-in Depth Anything 3 model through the native node."""

from __future__ import annotations

import sys
import types

import numpy as np
import pytest
import torch
from PIL import Image

from omnicam.reconstruction.errors import ReconRequestInvalidError
from omnicam.reconstruction.multiview.types import ViewSample
from omnicam.reconstruction.providers import depth_anything_3
from omnicam.reconstruction.providers.depth_anything_3 import DepthAnything3Provider
from omnicam.reconstruction.settings import ReconstructionSettings
from omnicam.reconstruction.types import ReconstructionSource

SOURCE = ReconstructionSource(kind="annotated_input", value="photo.png")
H, W, FOCAL = 12, 16, 20.0


def _model(head_type):
    return types.SimpleNamespace(model=types.SimpleNamespace(
        diffusion_model=types.SimpleNamespace(head_type=head_type)
    ))


def _intrinsics(views):
    k = torch.tensor([[FOCAL, 0.0, W / 2], [0.0, FOCAL, H / 2], [0.0, 0.0, 1.0]])
    return k.expand(1, views, 3, 3).clone()


@pytest.fixture
def calls(monkeypatch):
    """Stand in for the native DA3Inference node: cameras strafing along X."""
    recorded = []

    def execute(model, image, resolution, resize_method, mode):
        views = image.shape[0]
        recorded.append({"mode": mode, "resolution": resolution})
        geometry = {"depth": torch.full((views, H, W), 2.0), "image": image, "type": "x"}
        if mode["mode"] == "multiview":
            extrinsics = torch.eye(4).expand(1, views, 4, 4).clone()
            extrinsics[0, :, 0, 3] = -torch.arange(views, dtype=torch.float32)
            geometry.update(intrinsics=_intrinsics(views), extrinsics=extrinsics)
        else:
            sky = torch.zeros((views, H, W))
            sky[:, 0] = 1.0
            geometry["sky"] = sky
        return types.SimpleNamespace(args=(geometry,))

    module = types.ModuleType("comfy_extras.nodes_depth_anything_3")
    module.DA3Inference = types.SimpleNamespace(execute=execute)
    monkeypatch.setitem(sys.modules, "comfy_extras", types.ModuleType("comfy_extras"))
    monkeypatch.setitem(sys.modules, "comfy_extras.nodes_depth_anything_3", module)
    monkeypatch.setattr(depth_anything_3, "_fit_to_model_grid", lambda images, resolution: images)
    return recorded


@pytest.fixture
def photo(tmp_path):
    path = tmp_path / "photo.png"
    Image.new("RGB", (W, H), (120, 90, 60)).save(path)
    return path


def _samples(n, shape=(H, W, 3)):
    return [ViewSample(i, np.zeros(shape, np.uint8), i * 10, shape[1], shape[0]) for i in range(n)]


def test_a_single_image_recovers_its_lens_from_the_ray_head(photo, calls):
    evidence = DepthAnything3Provider(_model("dualdpt")).reconstruct(
        SOURCE, ReconstructionSettings(quality="high"), resolved_path=photo
    )
    assert calls[0]["mode"]["pose_method"] == "ray_pose"
    assert calls[0]["resolution"] == 756
    assert evidence.intrinsics[0, 0, 0] == FOCAL
    # The principal point sees straight ahead at the predicted depth.
    assert evidence.points[0, H // 2, W // 2].tolist() == [0.0, 0.0, 2.0]
    assert evidence.warnings == []


def test_the_photo_size_survives_the_resize_to_the_model_grid(photo, calls, monkeypatch):
    monkeypatch.setattr(depth_anything_3, "_fit_to_model_grid", lambda images, resolution: images[:, ::2, ::2])
    evidence = DepthAnything3Provider(_model("dpt")).reconstruct(SOURCE, ReconstructionSettings(), resolved_path=photo)
    assert evidence.image.shape[1:3] == (H // 2, W // 2)
    assert evidence.source_size == (W, H)


def test_a_depth_only_variant_assumes_a_lens_and_drops_the_sky(photo, calls):
    evidence = DepthAnything3Provider(_model("dpt")).reconstruct(
        SOURCE, ReconstructionSettings(), resolved_path=photo
    )
    assert calls[0]["mode"] == {"mode": "mono"}
    assert "FOV" in evidence.warnings[0]
    assert not evidence.mask[0, 0].any()
    assert torch.isinf(evidence.points[0, 0]).all()
    assert evidence.mask[0, 1:].all()


def test_views_land_in_one_world_frame(calls):
    evidence = DepthAnything3Provider(_model("dualdpt")).reconstruct_views(
        _samples(3), ReconstructionSettings(mode="scan")
    )
    assert calls[0]["mode"]["pose_method"] == "cam_dec"
    # Camera i stands at x = i, looking straight ahead: same offset in the world.
    centres = evidence.points_world[:, H // 2, W // 2]
    assert np.allclose(np.diff(centres[:, 0]), 1.0)
    assert np.allclose(centres[:, 1], 0.0)
    assert np.allclose(centres[:, 2], -2.0)  # OmniCam looks down -Z
    assert [camera.source_frame for camera in evidence.cameras] == [0, 10, 20]


def test_scan_refuses_a_variant_without_poses(calls):
    with pytest.raises(ReconRequestInvalidError, match="Small or Base"):
        DepthAnything3Provider(_model("dpt")).reconstruct_views(_samples(2), ReconstructionSettings(mode="scan"))
    assert calls == []


def test_scan_refuses_mixed_resolutions(calls):
    samples = _samples(1) + _samples(1, shape=(8, 8, 3))
    with pytest.raises(ReconRequestInvalidError, match="same resolution"):
        DepthAnything3Provider(_model("dualdpt")).reconstruct_views(samples, ReconstructionSettings(mode="scan"))
