"""Reference-video limits and prompts of the targets that share one contract.

Every number is read from the ComfyUI node that enforces it (v0.50.0,
``nodes_wan.py``, ``nodes_magi.py``, ``nodes_meta.py``), except the LTX ones,
which come from the Layout to Render documentation.
"""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class ReferenceVideoLimits:
    min_seconds: float = 0.0
    max_seconds: float | None = None
    #: The node trims a longer clip instead of refusing it.
    trims: bool = False
    output_seconds: tuple[float, float] | None = None
    #: Reference and output share this many seconds.
    shared_seconds: float | None = None
    fps: float | None = None
    fps_required: bool = False
    sizes: tuple[tuple[int, int], ...] = ()
    side_range: tuple[int, int] | None = None
    side_multiple: int | None = None
    max_index: int = 1


HAPPYWAN_LIMITS = ReferenceVideoLimits(
    min_seconds=2.0, max_seconds=45.0, output_seconds=(2.0, 45.0), side_range=(240, 4096), max_index=10,
)
WAN3_LIMITS = ReferenceVideoLimits(
    max_seconds=15.0, output_seconds=(2.0, 30.0), shared_seconds=30.0, max_index=5,
)
MAGI2_LIMITS = ReferenceVideoLimits(
    min_seconds=2.0, max_seconds=30.0, trims=True, output_seconds=(4.0, 30.0), max_index=5,
)
MUSE_LIMITS = ReferenceVideoLimits(
    min_seconds=4.0, max_seconds=30.0, output_seconds=(4.0, 30.0), fps=24.0, fps_required=True,
    sizes=((1280, 720), (720, 1280), (960, 720), (720, 960), (720, 720), (1680, 720)), max_index=5,
)
LTX_LAYOUT_LIMITS = ReferenceVideoLimits(fps=24.0, side_multiple=64)


def build_reference_video_prompt(reference_index: int, *, lit: bool, multi_shot: bool) -> str:
    """What ``@VideoN`` is for. The look is left to the prompt unless it was recorded."""
    token = f"@Video{reference_index}"
    motion = "camera movement, framing, pacing, spatial layout, blocking and subject trajectories"
    if multi_shot:
        motion = f"cuts, {motion}"
    if lit:
        return f"Follow the {motion} of {token}, and its materials, lighting and colors."
    return (
        f"{token} is a grey 3D layout of the shot. Follow its {motion}. "
        "Do not copy its grey materials, placeholder shapes or lighting: the look comes from "
        "this prompt and the other references."
    )
