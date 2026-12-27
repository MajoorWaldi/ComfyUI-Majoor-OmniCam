"""Tests for the Extractor <-> reconstruction pipeline bridge."""

from __future__ import annotations

from types import SimpleNamespace

import pytest
import torch

from omnicam.reconstruction import node_bridge
from omnicam.reconstruction.errors import ReconstructionError
from omnicam.reconstruction.pipeline import PipelineOutput


def _stub_models(monkeypatch):
    provider = SimpleNamespace(provider_id="comfy_moge")
    monkeypatch.setattr(node_bridge, "geometry_provider_for_model", lambda model: provider)
    monkeypatch.setattr(node_bridge, "ComfySam3Provider", lambda model, clip: ("sam3", model, clip))


def _scene():
    return {"version": 1, "objects": [], "playblast_camera_id": "camera_1", "cameras": [{"id": "camera_1", "track": {"metadata": {}}}]}


def _one_pixel_image() -> torch.Tensor:
    return torch.zeros((1, 4, 4, 3), dtype=torch.float32)


def test_solver_coverage_reports_overall_confidence_not_ground_confidence(tmp_path, monkeypatch):
    """An excellent mesh over a scene with no detectable floor is not a
    confidence of 0 -- solver_coverage must read summary["confidence"], not
    fall back to a ground plane that was never found."""
    _stub_models(monkeypatch)

    fake_output = PipelineOutput(
        motion_scene=_scene(),
        summary={
            "provider": "comfy_moge",
            "triangle_count": 90_000,
            "camera_fov_x": 60.0,
            "confidence": 0.95,
            "ground_confidence": 0.0,  # no ground detected
        },
        warnings=[],
        fingerprint="fp_test",
    )
    monkeypatch.setattr(node_bridge, "run_reconstruction_pipeline", lambda **kwargs: fake_output)

    import folder_paths
    monkeypatch.setattr(folder_paths, "get_input_directory", lambda: str(tmp_path))

    _motion_scene, confidence, _report, envelope = node_bridge.execute_reconstruction(_one_pixel_image())

    assert confidence == 0.95
    assert envelope["solver_coverage"] == 0.95
    # The scene_reconstruct envelope shares the camera_track outer transport
    # contract: kind / mode / motion_scene / solver_coverage / report / source.
    assert envelope["kind"] == "omnicam_extractor_result_v2"
    assert envelope["mode"] == "scene_reconstruct"
    camera = _motion_scene["cameras"][0]
    assert camera["track"]["metadata"]["extractor_fingerprint"] == envelope["fingerprint"]
    for key in ("motion_scene", "solver_coverage", "report", "source", "fingerprint"):
        assert key in envelope
    # Reconstruction-specific detail rides in its own block.
    assert "reconstruction" in envelope


def test_solver_coverage_falls_back_to_ground_confidence_for_old_cache_entries(tmp_path, monkeypatch):
    """A cache manifest written before "confidence" was part of the summary
    must still produce a usable value, not crash or silently read None."""
    _stub_models(monkeypatch)

    fake_output = PipelineOutput(
        motion_scene=_scene(),
        summary={"provider": "comfy_moge", "ground_confidence": 0.72},  # no "confidence" key
        warnings=[],
        fingerprint="fp_old_cache",
    )
    monkeypatch.setattr(node_bridge, "run_reconstruction_pipeline", lambda **kwargs: fake_output)

    import folder_paths
    monkeypatch.setattr(folder_paths, "get_input_directory", lambda: str(tmp_path))

    _motion_scene, confidence, _report, _envelope = node_bridge.execute_reconstruction(_one_pixel_image())

    assert confidence == 0.72


def test_reconstruction_settings_from_widgets_round_trips_panel_choices():
    from omnicam.reconstruction.node_bridge import reconstruction_settings_from_widgets

    s = reconstruction_settings_from_widgets(
        recon_mode="hybrid",
        recon_quality="high",
        recon_detect_walls=True,
        recon_semantic_labels="chair, chair, Table\nsofa",
        recon_max_objects=40,
        recon_sam3_threshold=0.7,
    )
    assert s.mode == "hybrid"
    assert s.resolved_mode() == "hybrid"
    assert s.quality == "high"
    assert s.detect_walls is True
    assert s.semantic_labels == ("chair", "Table", "sofa")  # de-duped, order kept
    assert s.max_blockout_objects == 40
    assert s.sam3_threshold == 0.7


def test_reconstruction_settings_from_widgets_clamps_scan_views():
    from omnicam.reconstruction.node_bridge import reconstruction_settings_from_widgets

    s = reconstruction_settings_from_widgets(
        recon_mode="scan",
        recon_scan_max_views=8,
        recon_scan_segmentation_views=30,  # > min(8, 32) -> clamped to 8
    )
    assert s.mode == "scan"
    assert s.scan_max_views == 8
    assert s.scan_segmentation_views == 8


def test_reconstruction_settings_from_widgets_tolerates_stale_enum_values():
    from omnicam.reconstruction.node_bridge import reconstruction_settings_from_widgets

    s = reconstruction_settings_from_widgets(
        recon_mode="geometry",  # legacy alias -> stays, resolves to depth_mesh
        recon_blockout_assets="sometimes",  # unknown -> off
    )
    assert s.mode == "geometry"
    assert s.resolved_mode() == "depth_mesh"
    assert s.blockout_assets == "off"


def test_queued_execution_builds_the_same_settings_the_bridge_receives(tmp_path, monkeypatch):
    """The graph `execute(...recon_*)` path must construct exactly the
    ReconstructionSettings that reach run_reconstruction_pipeline."""
    from omnicam.reconstruction import node_bridge

    captured = {}

    def _fake_pipeline(**kwargs):
        captured.update(kwargs)
        return PipelineOutput(
            motion_scene=_scene(),
            summary={"provider": "comfy_moge", "confidence": 0.9, "resolved_mode": "depth_mesh"},
            warnings=[],
            fingerprint="fp",
        )

    _stub_models(monkeypatch)
    monkeypatch.setattr(node_bridge, "run_reconstruction_pipeline", _fake_pipeline)
    import folder_paths
    monkeypatch.setattr(folder_paths, "get_input_directory", lambda: str(tmp_path))

    want = node_bridge.reconstruction_settings_from_widgets(recon_mode="blockout", recon_max_objects=12)
    node_bridge.execute_reconstruction(
        _one_pixel_image(), settings=want, geometry_model="geo", sam3_model="model", sam3_clip="clip"
    )
    assert captured["segmentation_provider"] == ("sam3", "model", "clip")
    assert captured["settings"] is want
    assert captured["settings"].max_blockout_objects == 12


def test_execute_reconstruction_threads_progress_and_cancel_into_the_pipeline(tmp_path, monkeypatch):
    """The queued path must hand run_reconstruction_pipeline a real progress
    sink and cancel token, not just accept the arguments and drop them."""
    captured = {}

    def _fake_pipeline(**kwargs):
        captured["progress"] = kwargs.get("progress")
        captured["cancel"] = kwargs.get("cancel")
        # The pipeline reports mid-run progress through the sink.
        if kwargs.get("progress"):
            kwargs["progress"]("INFER_GEOMETRY", 0.4, "half way")
        return PipelineOutput(
            motion_scene=_scene(),
            summary={"provider": "comfy_moge", "confidence": 0.9},
            warnings=[],
            fingerprint="fp",
        )

    _stub_models(monkeypatch)
    monkeypatch.setattr(node_bridge, "run_reconstruction_pipeline", _fake_pipeline)
    import folder_paths
    monkeypatch.setattr(folder_paths, "get_input_directory", lambda: str(tmp_path))

    from omnicam.comfy_compat.interrupt import ComfyReconCancel
    from omnicam.comfy_compat.progress import ExecutionProgress

    reports = []
    progress = ExecutionProgress(setter=lambda **kw: reports.append(kw))
    cancel = ComfyReconCancel(check=lambda: None)

    node_bridge.execute_reconstruction(
        _one_pixel_image(), progress=progress, cancel=cancel,
    )

    assert callable(captured["progress"])
    assert captured["cancel"] is cancel
    # The 0.4 fraction reached ComfyUI as 40 / 100.
    assert any(kw["value"] == 40.0 and kw["max_value"] == 100.0 for kw in reports)


@pytest.mark.parametrize(("mode", "connected"), [("depth_mesh", False), ("blockout", True)])
def test_a_missing_model_connection_fails_before_anything_is_written(tmp_path, monkeypatch, mode, connected):
    import folder_paths

    monkeypatch.setattr(folder_paths, "get_input_directory", lambda: str(tmp_path))
    if connected:
        monkeypatch.setattr(node_bridge, "geometry_provider_for_model", lambda model: object())
    with pytest.raises(ReconstructionError, match="Load"):
        node_bridge.execute_reconstruction(
            _one_pixel_image(), settings=node_bridge.reconstruction_settings_from_widgets(recon_mode=mode)
        )
    assert list(tmp_path.iterdir()) == []
