"""HappyWan, Wan 3.0, MAGI-2, Muse Video and LTX Layout to Render."""

from __future__ import annotations

import pytest

from omnicam.adapters.registry import ADAPTER_INFO
from omnicam.core.motion_scene import MotionScene
from omnicam.core.video_sampling import VideoMetadata
from omnicam.profiles import reference_video
from omnicam.profiles.base import OLD_GUIDE_STYLES, CompileRequest
from omnicam.profiles.catalog import PROFILE_REGISTRY
from omnicam.profiles.model_video import SUITABLE_VIDEOS, model_video_check

NAMED = ["happywan_reference", "wan3_reference", "magi2_reference", "muse_video"]


def _scene(recorded: str | None = None, *, fps: float = 24.0) -> MotionScene:
    return MotionScene.from_dict({
        "version": 1,
        "timeline": {"duration_seconds": 5.0, "authoring_fps": fps},
        "canvas": {"width": 1280, "height": 720},
        "cameras": [{"id": "cam", "label": "Cam", "enabled": True, "track": {
            "schema_version": 1, "fps": 24, "duration_frames": 120, "width": 1280, "height": 720,
            "render_mode": "solid",
            "keyframes": [{"frame": 0, "camera": {"position": [0, 2, 6], "target": [0, 1, 0], "fov": 45, "roll": 0}}],
            "objects": [], "metadata": {},
        }}],
        "active_camera_id": "cam", "playblast_camera_id": "cam",
        "objects": [], "motion_layers": [], "cuts": [],
        "metadata": {"playblast": {"guide_style": recorded}} if recorded else {},
    })


def _request(recorded: str | None = "clay", *, seconds: float = 5.0, **changes) -> CompileRequest:
    values = {
        "motion_scene": _scene(recorded), "playblast_video": object(), "base_prompt": "A knight crosses a bridge.",
        "target_width": 1280, "target_height": 720, "duration_seconds": seconds, "target_fps": 24.0, **changes,
    }
    return CompileRequest(**values)


@pytest.fixture
def video(monkeypatch):
    def use(*, width=1280, height=720, seconds=5.0, fps=24.0):
        metadata = VideoMetadata(width=width, height=height, frame_count=round(seconds * fps), frame_rate=fps)
        monkeypatch.setattr(reference_video, "inspect_video", lambda _video: metadata)
    use()
    return use


def _states(profile_id: str, request: CompileRequest) -> dict[str, str]:
    return {check.id: check.state for check in PROFILE_REGISTRY.require(profile_id).preflight(request)}


@pytest.mark.parametrize("profile_id", NAMED)
def test_a_grey_layout_is_named_and_its_look_disowned(profile_id, video):
    request = _request(guide_reference_index=2)
    result = PROFILE_REGISTRY.require(profile_id).compile(request)
    assert result.reference_video is request.playblast_video
    assert result.final_prompt.startswith("A knight crosses a bridge.")
    assert "@Video2 is a grey 3D layout" in result.final_prompt
    assert "Do not copy its grey materials" in result.final_prompt


def test_a_lit_render_keeps_its_look(video):
    prompt = PROFILE_REGISTRY.require("wan3_reference").compile(_request("beauty_reference")).final_prompt
    assert "grey" not in prompt
    assert "lighting and colors" in prompt


def test_ltx_layout_sends_the_prompt_alone_and_snaps_its_length(video):
    video(width=1280, height=704)
    result = PROFILE_REGISTRY.require("ltx25_layout_to_render").compile(_request())
    assert result.final_prompt == "A knight crosses a bridge."
    assert result.timeline.frame_count % 8 == 1


@pytest.mark.parametrize(("profile_id", "clip", "check", "state"), [
    ("happywan_reference", {"seconds": 1.0}, "reference_media", "BLOCKED"),
    ("happywan_reference", {"seconds": 46.0}, "reference_media", "BLOCKED"),
    ("happywan_reference", {"width": 4100}, "reference_size", "BLOCKED"),
    ("wan3_reference", {"seconds": 16.0}, "reference_media", "BLOCKED"),
    ("wan3_reference", {"seconds": 15.0}, "reference_media", "PASS"),
    ("magi2_reference", {"seconds": 31.0}, "reference_media", "WARNING"),
    ("muse_video", {"seconds": 3.0}, "reference_media", "BLOCKED"),
    ("muse_video", {"width": 1920, "height": 1080}, "reference_size", "BLOCKED"),
    ("muse_video", {"fps": 25.0}, "reference_fps", "BLOCKED"),
    ("ltx25_layout_to_render", {"width": 1280, "height": 720}, "reference_size", "WARNING"),
    ("ltx25_layout_to_render", {"fps": 30.0}, "reference_fps", "WARNING"),
])
def test_the_clip_is_held_to_the_target_node_limits(profile_id, clip, check, state, video):
    video(**clip)
    assert _states(profile_id, _request())[check] == state


def test_wan3_shares_its_seconds_between_reference_and_output(video):
    video(seconds=12.0)
    assert _states("wan3_reference", _request(seconds=18.0))["reference_media"] == "PASS"
    assert _states("wan3_reference", _request(seconds=20.0))["reference_media"] == "WARNING"


def test_an_unreadable_clip_is_reported_without_failing(monkeypatch):
    assert _states("muse_video", _request())["reference_media"] == "WARNING"


@pytest.mark.parametrize("profile_id", [*NAMED, "ltx25_layout_to_render"])
def test_a_missing_video_blocks(profile_id):
    with pytest.raises(ValueError, match="playblast video is required"):
        PROFILE_REGISTRY.require(profile_id).compile(_request(playblast_video=None))


def test_the_reference_slot_must_exist(video):
    assert _states("wan3_reference", _request(guide_reference_index=6))["guide_reference_index"] == "BLOCKED"
    assert _states("happywan_reference", _request(guide_reference_index=6))["guide_reference_index"] == "PASS"


def test_every_profile_says_which_video_it_wants():
    assert set(SUITABLE_VIDEOS) | {"external_reference_video"} == set(PROFILE_REGISTRY.ids) == set(ADAPTER_INFO)


@pytest.mark.parametrize(("profile_id", "recorded", "state"), [
    ("h3_api", None, "PASS"),
    ("h3_api", "clay", "PASS"),
    ("h3_api", "beauty_reference", "PASS"),
    ("h3_api", "depth_map", "WARNING"),
    ("h3_api", "auto", "WARNING"),
    ("seedance25_reference", "motion_proxy", "WARNING"),
    ("ltx25_layout_to_render", "beauty_reference", "WARNING"),
    ("external_reference_video", "edges", "PASS"),
    ("wan_camera_native", "depth_map", "PASS"),
])
def test_the_recorded_video_is_compared_with_the_recommended_one(profile_id, recorded, state):
    check = model_video_check(_scene(recorded), profile_id)
    assert check.state == state
    if state == "WARNING":
        assert "Grey layout" in check.message


def test_a_prompt_that_describes_another_video_is_reported():
    check = model_video_check(_scene("clay"), "h3_api", "beauty_reference")
    assert check.state == "WARNING"
    assert model_video_check(_scene("clay"), "h3_api", "auto").state == "PASS"


@pytest.mark.parametrize(("old", "new"), sorted(OLD_GUIDE_STYLES.items()))
def test_a_guide_style_saved_before_the_five_videos_still_compiles(old, new):
    assert _request(guide_style=old).guide_style == new
