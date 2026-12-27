import json
import math
import shutil
import subprocess
from pathlib import Path

import pytest

from omnicam.core.camera_semantics import analyze_camera_view, classify_lens, classify_roll, classify_shot
from omnicam.core.track import CameraState


def test_camera_semantics_uses_front_plus_z_and_target_offset():
    camera = CameraState(position=[2.0, 1.0, 6.0], target=[2.0, 1.0, 0.0], fov=26.99146656159162)
    semantic = analyze_camera_view(camera, objects=[], width=1280, height=720, frame=0)
    assert semantic.viewpoint == "front"
    assert semantic.vertical_angle == "eye_level"
    assert math.isclose(semantic.focal_length_mm, 50.0, rel_tol=1e-6)


def test_semantic_boundaries_are_stable():
    assert classify_roll(2.9) == "level"
    assert classify_roll(3) == "subtle_dutch"
    assert classify_roll(8) == "dutch"
    assert classify_roll(25) == "extreme_dutch"
    assert classify_lens(20) == "wide"
    assert classify_lens(32) == "normal"
    assert classify_lens(60) == "short_telephoto"
    assert classify_lens(100) == "telephoto"
    assert classify_lens(180) == "long_telephoto"
    assert classify_shot(0.55) == "medium_close_up"


def test_framing_projects_subject_bounds_and_classifies_shot():
    camera = CameraState(position=[0, 0, 6], target=[0, 0, 0], fov=60)
    subject = {"id": "subject", "type": "cube", "position": [0, 0, 0], "rotation": [0, 0, 0], "size": [2, 2, 2]}
    semantic = analyze_camera_view(camera, objects=[subject], width=1000, height=1000, frame=0)
    assert semantic.framing is not None
    assert semantic.framing.coverage_y > 0.2
    assert semantic.framing.subject_id == "subject"


def test_a_square_subject_covers_a_square_image_evenly():
    subject = {"id": "sign", "type": "card", "position": [0, 0, 0], "rotation": [0, 0, 0], "size": [0.5, 0.5, 0.01]}
    framing = analyze_camera_view(CameraState([0, 0, 5], [0, 0, 0]), objects=[subject], width=1000, height=1000, frame=0).framing
    assert framing.coverage_x == pytest.approx(framing.coverage_y)
    assert framing.coverage_x > 0.1


def test_no_subject_does_not_invent_framing():
    semantic = analyze_camera_view(CameraState([0, 0, 5], [0, 0, 0]), objects=[{"id": "ground", "type": "ground"}], width=1280, height=720, frame=0)
    assert semantic.framing is None


@pytest.mark.parametrize("subject", [
    {"id": "hero", "type": "human", "position": [1, 0, 0], "rotation": [0, 0, 0], "size": [0.7, 1.8, 0.4]},
    {"id": "hero", "type": "glb", "asset_kind": "character", "position": [1, 0, 0], "rotation": [0, 0, 0], "size": [1, 1, 1]},
    {"id": "subject", "type": "cube", "position": [1, 1, 0], "rotation": [0, 0, 0], "size": [2, 2, 2]},
])
def test_the_director_and_the_prompt_name_the_same_shot_size(subject):
    """A shot framed by the Director is described under the same name in the prompt."""
    node = shutil.which("node")
    if node is None:
        pytest.skip("node is not installed")
    script = f"""
    import {{ SHOT_SIZES, frameShot, isPerson, stateBounds }} from "./web-src/director/shot-framing.js";
    const subject = {json.dumps(subject)};
    const camera = {{ position: [5, 1, 0], target: [1, 1, 0], fov: 35, camera_type: "perspective" }};
    const bounds = stateBounds([subject], subject, 0);
    console.log(JSON.stringify(Object.fromEntries(SHOT_SIZES.map((shot) =>
      [shot, frameShot(camera, bounds, shot, {{ person: isPerson(subject) }})]))));
    """
    root = Path(__file__).resolve().parents[1]
    output = subprocess.run([node, "--input-type=module", "-e", script], cwd=root, capture_output=True, text=True, check=True)
    for shot, camera in json.loads(output.stdout).items():
        pose = CameraState(position=camera["position"], target=camera["target"], fov=camera["fov"])
        framing = analyze_camera_view(pose, objects=[subject], width=1280, height=720, frame=0).framing
        assert framing.shot_type == shot
