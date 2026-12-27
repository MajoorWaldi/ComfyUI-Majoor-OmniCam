"""Concrete profile roster, imported only by compilation entry points."""

from .generic_video import EXTERNAL_REFERENCE_VIDEO_PROFILE
from .h3 import H3_API_PROFILE, H3_NATIVE_PROFILE
from .h3_scene_coverage import H3_SCENE_COVERAGE_PROFILE
from .ltx_motion import LTX_MOTION_PROFILE
from .reference_video import HAPPYWAN_PROFILE, LTX_LAYOUT_PROFILE, MAGI2_PROFILE, MUSE_PROFILE, WAN3_PROFILE
from .registry import ProfileRegistry
from .seedance25 import SEEDANCE25_REFERENCE_PROFILE
from .wan_camera import WAN_CAMERA_PROFILE
from .wan_move import WAN_MOVE_PROFILE
from .wan_track import WAN_TRACK_PROFILE
from .wanvideo_ati import WANVIDEO_ATI_PROFILE

PROFILE_REGISTRY = ProfileRegistry(
    [
        EXTERNAL_REFERENCE_VIDEO_PROFILE,
        WAN_CAMERA_PROFILE,
        WAN_MOVE_PROFILE,
        WAN_TRACK_PROFILE,
        WANVIDEO_ATI_PROFILE,
        H3_NATIVE_PROFILE,
        H3_SCENE_COVERAGE_PROFILE,
        H3_API_PROFILE,
        LTX_MOTION_PROFILE,
        SEEDANCE25_REFERENCE_PROFILE,
        HAPPYWAN_PROFILE,
        WAN3_PROFILE,
        MAGI2_PROFILE,
        MUSE_PROFILE,
        LTX_LAYOUT_PROFILE,
    ]
)

__all__ = ["PROFILE_REGISTRY"]
