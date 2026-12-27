"""Which playblast suits which target, and whether the recorded one does.

The Director records one of five model videos. A reference-video model reads a
grey layout as staging and camera, but copies a depth map as if it were the
look; a track or camera profile never receives the video at all. This is the one
place that knows, so the panel can say it before a paid generation does.
"""

from __future__ import annotations

from ..core.motion_scene import MotionScene
from ..monitor.result import Check
from .playblast_freshness import captured_guide_style

VIDEO_LABELS = {
    "clay": "Grey layout",
    "depth_map": "Depth",
    "edges": "Contours",
    "beauty_reference": "Lit render",
    "normal_map": "Normals",
}

#: What a playblast recorded before the five videos existed was called.
_OLD_LABELS = {"auto": "viewport shading", "motion_proxy": "Motion Proxy", "depth_rich": "Depth Rich"}

_REFERENCE = ("clay", "beauty_reference")

#: Profile id -> the videos it reads, best first. Empty: it receives no video.
SUITABLE_VIDEOS: dict[str, tuple[str, ...]] = {
    "h3_api": _REFERENCE,
    "h3_native": _REFERENCE,
    "seedance25_reference": _REFERENCE,
    "happywan_reference": _REFERENCE,
    "wan3_reference": _REFERENCE,
    "magi2_reference": _REFERENCE,
    "muse_video": _REFERENCE,
    "ltx25_layout_to_render": ("clay",),
    "wan_camera_native": (),
    "wan_move_native": (),
    "wan_track_native": (),
    "wanvideo_ati": (),
    "ltx25_motion_track": (),
    "h3_scene_coverage": (),
}

_CHECK_ID = "model_video"


def model_video_check(scene: MotionScene, profile_id: str, guide_style: str | None = None) -> Check:
    captured = captured_guide_style(scene)
    if profile_id not in SUITABLE_VIDEOS:
        recorded = VIDEO_LABELS.get(captured or "", "")
        return Check(
            id=_CHECK_ID,
            label=f"Video for the model: {recorded}" if recorded else "Video for the model: your choice",
            state="PASS",
            message=(
                "Grey layout for a reference-video model; Depth or Contours for a control input "
                "(depth or canny ControlNet, VACE, Fun Control, LTX Union Control)."
            ),
        )

    suitable = SUITABLE_VIDEOS[profile_id]
    if not suitable:
        return Check(
            id=_CHECK_ID,
            label="Video for the model: not used",
            state="PASS",
            message="This target receives the camera or the motion tracks. The playblast is only a preview here.",
        )

    best = VIDEO_LABELS[suitable[0]]
    recorded = VIDEO_LABELS.get(captured or "") or _OLD_LABELS.get(captured or "", captured)
    if captured is None:
        return Check(
            id=_CHECK_ID,
            label=f"Recommended video: {best}",
            state="PASS",
            message="Choose it in the Director's Video menu before recording the playblast.",
        )

    if captured not in suitable:
        return Check(
            id=_CHECK_ID,
            label=f"Recorded video: {recorded}",
            state="WARNING",
            message=f"{best} is recommended: choose it in the Director's Video menu, then record the playblast again.",
        )
    if guide_style not in (None, "auto", captured):
        return Check(
            id=_CHECK_ID,
            label=f"Recorded video: {recorded}",
            state="WARNING",
            message="The prompt describes another video. Set the Monitor's Video for the model back to Auto.",
        )
    return Check(id=_CHECK_ID, label=f"Video for the model: {recorded}", state="PASS")


__all__ = ["SUITABLE_VIDEOS", "VIDEO_LABELS", "model_video_check"]
