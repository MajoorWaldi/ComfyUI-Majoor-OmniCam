"""Tests for running a wired-in MoGe model through the native node."""

from __future__ import annotations

import sys
import types

import pytest
import torch
from PIL import Image

from omnicam.reconstruction.errors import ReconInferenceFailedError
from omnicam.reconstruction.providers.comfy_moge import ComfyMoGeProvider
from omnicam.reconstruction.settings import ReconstructionSettings
from omnicam.reconstruction.types import ReconstructionSource

SOURCE = ReconstructionSource(kind="annotated_input", value="photo.png")


@pytest.fixture
def photo(tmp_path):
    path = tmp_path / "photo.png"
    Image.new("RGB", (16, 12), (120, 90, 60)).save(path)
    return path


def _model(version="v2"):
    return types.SimpleNamespace(version=version)


def _install_node(monkeypatch, execute):
    module = types.ModuleType("comfy_extras.nodes_moge")
    module.MoGeInference = types.SimpleNamespace(execute=execute)
    monkeypatch.setitem(sys.modules, "comfy_extras", types.ModuleType("comfy_extras"))
    monkeypatch.setitem(sys.modules, "comfy_extras.nodes_moge", module)


def _geometry(image):
    h, w = image.shape[1:3]
    return types.SimpleNamespace(args=({
        "points": torch.zeros((1, h, w, 3)),
        "intrinsics": torch.eye(3).unsqueeze(0),
        "mask": torch.ones((1, h, w), dtype=torch.bool),
        "image": image,
    },))


@pytest.mark.parametrize(("quality", "level", "steps"), [("fast", 5, 0), ("balanced", 7, 3), ("high", 9, 6)])
def test_the_wired_model_runs_at_the_selected_quality(photo, monkeypatch, quality, level, steps):
    seen = {}

    def execute(moge_model, image, resolution_level, fov_x_degrees, batch_size, force_projection, apply_mask,
                refine_steps):
        seen.update(model=moge_model, level=resolution_level, fov=fov_x_degrees, steps=refine_steps)
        return _geometry(image)

    _install_node(monkeypatch, execute)
    model = _model()
    evidence = ComfyMoGeProvider(model).reconstruct(
        SOURCE, ReconstructionSettings(quality=quality), resolved_path=photo
    )

    assert seen == {"model": model, "level": level, "fov": 0.0, "steps": steps}
    assert evidence.points.shape == (1, 12, 16, 3)
    assert evidence.normalized_intrinsics is True
    assert evidence.scale_mode == "metric_prediction"


def test_a_core_without_refine_steps_still_runs(photo, monkeypatch):
    def execute(moge_model, image, resolution_level, fov_x_degrees, batch_size, force_projection, apply_mask):
        return _geometry(image)

    _install_node(monkeypatch, execute)
    evidence = ComfyMoGeProvider(_model("v1")).reconstruct(SOURCE, ReconstructionSettings(), resolved_path=photo)
    assert evidence.points.shape == (1, 12, 16, 3)
    assert evidence.scale_mode == "relative"


def test_a_node_failure_becomes_a_stable_error(photo, monkeypatch):
    def execute(*_args, **_kwargs):
        raise RuntimeError("bad weights")

    _install_node(monkeypatch, execute)
    with pytest.raises(ReconInferenceFailedError, match="MoGe"):
        ComfyMoGeProvider(_model()).reconstruct(SOURCE, ReconstructionSettings(), resolved_path=photo)
