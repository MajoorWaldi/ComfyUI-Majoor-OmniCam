"""Tests for reconstruction pipeline orchestration."""

from __future__ import annotations

from pathlib import Path

import pytest
import torch
from PIL import Image

from omnicam.reconstruction.errors import (
    ReconCancelledError,
    ReconEmptyGeometryError,
    ReconRequestInvalidError,
)
from omnicam.reconstruction.pipeline import (
    PipelineOutput,
    run_reconstruction_pipeline,
)
from omnicam.reconstruction.settings import ReconstructionSettings
from omnicam.reconstruction.types import GeometryEvidence, ReconstructionSource

from .fakes import FakeCancelToken, FakeReconstructionProvider


def _setup_image(tmp_path: Path) -> tuple[ReconstructionSource, Path]:
    img_file = tmp_path / "test_input.png"
    # resolve_reconstruction_source now reads the real image header (pixel
    # decode-bomb guard), so this needs to be a real, decodable PNG.
    Image.new("RGB", (4, 4), color=(128, 64, 32)).save(img_file, format="PNG")
    source = ReconstructionSource(kind="annotated_input", value="test_input.png")
    return source, img_file


def _stub_save_glb(*args, **kwargs):
    fp = kwargs.get("filepath")
    if fp:
        Path(fp).write_bytes(b"GLBfake")


def _stub_triangulate(points, decimation=1, discontinuity_threshold=0.04, depth=None):
    verts = torch.tensor([[1.0, 1.0, 1.0], [2.0, 2.0, 2.0], [3.0, 3.0, 3.0]])
    faces = torch.tensor([[0, 1, 2]])
    uvs = torch.zeros((3, 2))
    return verts, faces, uvs


def test_pipeline_end_to_end_fake_provider(tmp_path):
    source, _ = _setup_image(tmp_path)
    settings = ReconstructionSettings(triangle_budget=10_000)
    provider = FakeReconstructionProvider(grid_size=64)

    output = run_reconstruction_pipeline(
        source=source,
        settings=settings,
        provider=provider,
        input_root=tmp_path,
        triangulate_fn=_stub_triangulate,
        save_glb_fn=_stub_save_glb,
    )

    assert isinstance(output, PipelineOutput)
    assert output.fingerprint
    assert output.motion_scene["version"] == 1
    assert output.motion_scene["active_camera_id"] == "camera_1"
    assert len(output.motion_scene["objects"]) >= 1
    assert "triangle_count" in output.summary
    assert isinstance(output.warnings, list)


def test_depth_mesh_camera_is_recentred_onto_the_detected_floor(tmp_path):
    """Regression: the depth-mesh Source Camera used to always sit at literal
    (0, 0, 0) looking down -Z, disconnected from wherever the recovered floor
    actually was. It must now be re-levelled/recentred with the mesh and
    planes, exactly like the blockout/scan pipelines already are."""
    source, _ = _setup_image(tmp_path)
    settings = ReconstructionSettings(triangle_budget=10_000)
    provider = FakeReconstructionProvider(grid_size=64)

    output = run_reconstruction_pipeline(
        source=source,
        settings=settings,
        provider=provider,
        input_root=tmp_path,
        triangulate_fn=_stub_triangulate,
        save_glb_fn=_stub_save_glb,
    )

    camera = output.motion_scene["cameras"][0]["track"]["keyframes"][0]["camera"]
    # The fake provider's floor sits one unit below the shooting camera, so a
    # confident ground detection must lift the recentred camera's Y well above
    # the raw evidence origin instead of leaving it at literal 0.
    assert camera["position"][1] > 0.5


def test_pipeline_progress_bands(tmp_path):
    source, _ = _setup_image(tmp_path)
    settings = ReconstructionSettings()
    provider = FakeReconstructionProvider(grid_size=64)

    progress_history: list[tuple[str, float, str]] = []

    def on_progress(stage: str, pct: float, msg: str):
        progress_history.append((stage, pct, msg))

    run_reconstruction_pipeline(
        source=source,
        settings=settings,
        provider=provider,
        progress=on_progress,
        input_root=tmp_path,
        triangulate_fn=_stub_triangulate,
        save_glb_fn=_stub_save_glb,
    )

    assert len(progress_history) >= 5
    # Non-decreasing progress
    pcts = [p[1] for p in progress_history]
    assert pcts == sorted(pcts)
    assert pcts[0] >= 0.0
    assert pcts[-1] <= 1.0

    stages = [p[0] for p in progress_history]
    assert "PREPARING" in stages
    assert "INFER_GEOMETRY" in stages
    assert "BUILD_MESH" in stages
    assert "FINALIZING" in stages


def test_pipeline_cancellation(tmp_path):
    source, _ = _setup_image(tmp_path)
    settings = ReconstructionSettings()
    provider = FakeReconstructionProvider(grid_size=64)

    token = FakeCancelToken()
    token.cancel()

    with pytest.raises(ReconCancelledError):
        run_reconstruction_pipeline(
            source=source,
            settings=settings,
            provider=provider,
            cancel=token,
            input_root=tmp_path,
            triangulate_fn=_stub_triangulate,
            save_glb_fn=_stub_save_glb,
        )


def test_pipeline_empty_geometry(tmp_path):
    source, _ = _setup_image(tmp_path)
    settings = ReconstructionSettings()

    class EmptyProvider(FakeReconstructionProvider):
        def reconstruct(self, *args, **kwargs):
            return GeometryEvidence(points=None)

    with pytest.raises(ReconEmptyGeometryError):
        run_reconstruction_pipeline(
            source=source,
            settings=settings,
            provider=EmptyProvider(),
            input_root=tmp_path,
            triangulate_fn=_stub_triangulate,
            save_glb_fn=_stub_save_glb,
        )


def test_two_models_never_share_a_result_folder(tmp_path):
    """Same image and settings, different predicted geometry: the second run
    must not overwrite the mesh the first scene still points at."""
    source, _ = _setup_image(tmp_path)

    def run(distance):
        return run_reconstruction_pipeline(
            source=source,
            settings=ReconstructionSettings(),
            provider=FakeReconstructionProvider(grid_size=64, distance=distance),
            input_root=tmp_path,
            triangulate_fn=_stub_triangulate,
            save_glb_fn=_stub_save_glb,
        ).fingerprint

    assert run(2.0) == run(2.0)
    assert run(2.0) != run(3.0)


def test_scan_refuses_a_single_view_model(tmp_path):
    source, _ = _setup_image(tmp_path)
    with pytest.raises(ReconRequestInvalidError, match="Depth Anything 3"):
        run_reconstruction_pipeline(
            source=source,
            settings=ReconstructionSettings(mode="scan"),
            provider=FakeReconstructionProvider(),
            input_root=tmp_path,
        )
