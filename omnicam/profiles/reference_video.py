"""Profiles whose whole contract is one reference video and a prompt.

HappyWan, Wan 3.0, MAGI-2 and Muse Video read the playblast as ``@VideoN``. LTX
Layout to Render takes it through an IC-LoRA guide. They differ in limits, not
in behaviour, so one class serves the five.
"""

from __future__ import annotations

from dataclasses import dataclass

from ..adapters.reference_video import (
    HAPPYWAN_LIMITS,
    LTX_LAYOUT_LIMITS,
    MAGI2_LIMITS,
    MUSE_LIMITS,
    WAN3_LIMITS,
    ReferenceVideoLimits,
    build_reference_video_prompt,
)
from ..core.motion_scene import MotionScene
from ..core.video_sampling import VideoMetadata, inspect_video
from ..guides.health import guide_health_checks
from ..guides.prompt_ir import PromptCompileIR, build_prompt_compile_ir
from ..monitor.result import Check, CompiledMotion, PromptCompilation, ResolvedTimeline, raise_on_blocked
from .base import CompileRequest
from .playblast_freshness import captured_guide_style, stale_playblast_check
from .shots import multi_shot_check


def _camera_check(scene: MotionScene) -> Check:
    camera = next((item for item in scene.cameras if item.id == scene.playblast_camera_id), None)
    message = ""
    if camera is None:
        message = "The MotionScene does not contain its selected playblast camera."
    elif not camera.enabled:
        message = f"The selected playblast camera {camera.id!r} is disabled."
    return Check(
        id="playblast_camera", label="Selected playblast camera",
        state="BLOCKED" if message else "PASS", message=message,
    )


def _duration_problem(metadata: VideoMetadata, limits: ReferenceVideoLimits, output: float) -> tuple[str, str]:
    seconds = metadata.frame_count / metadata.frame_rate
    if seconds < limits.min_seconds:
        return "BLOCKED", f"The video lasts {seconds:.2f}s; the minimum is {limits.min_seconds:g}s."
    # A recording may end a fraction of a frame late.
    if limits.max_seconds is not None and seconds > limits.max_seconds + 0.05:
        if limits.trims:
            return "WARNING", f"The video lasts {seconds:.2f}s; the node keeps the first {limits.max_seconds:g}s."
        return "BLOCKED", f"The video lasts {seconds:.2f}s; the maximum is {limits.max_seconds:g}s."
    if limits.shared_seconds is not None and seconds + output > limits.shared_seconds + 0.05:
        return "WARNING", (
            f"The video ({seconds:.2f}s) and the output ({output:.2f}s) share {limits.shared_seconds:g}s. "
            "Shorten one of them."
        )
    return "PASS", ""


def _size_problem(metadata: VideoMetadata, limits: ReferenceVideoLimits) -> tuple[str, str]:
    size = (metadata.width, metadata.height)
    label = f"{size[0]}x{size[1]}"
    if limits.sizes and size not in limits.sizes:
        accepted = ", ".join(f"{width}x{height}" for width, height in limits.sizes)
        return "BLOCKED", f"The video is {label}; the node only accepts {accepted}. Change the Director's size."
    if limits.side_range and not all(limits.side_range[0] <= side <= limits.side_range[1] for side in size):
        return "BLOCKED", f"The video is {label}; each side must be {limits.side_range[0]}-{limits.side_range[1]} px."
    if limits.side_multiple and any(side % limits.side_multiple for side in size):
        return "WARNING", f"The video is {label}; use a width and a height divisible by {limits.side_multiple}."
    return "PASS", ""


@dataclass(slots=True)
class ReferenceVideoProfile:
    id: str
    display_name: str
    limits: ReferenceVideoLimits
    frame_policy: str = "reference_video_seconds"
    #: False when the target has no ``@VideoN`` token: the prompt stays the user's.
    names_video: bool = True
    semantic: str = "reference_video"

    def _index(self, request: CompileRequest) -> int:
        return request.guide_reference_index or 1

    def resolve_timeline(self, request: CompileRequest) -> ResolvedTimeline:
        duration, fps = request.duration_seconds, request.target_fps
        if self.limits.output_seconds is not None:
            low, high = self.limits.output_seconds
            duration = min(max(duration, low), high)
        frames = max(1, round(duration * fps))
        if self.frame_policy == "8n_plus_1":
            frames = ((frames + 6) // 8) * 8 + 1
        return ResolvedTimeline(
            width=request.target_width,
            height=request.target_height,
            fps=fps,
            duration_seconds=duration,
            frame_count=frames,
            frame_policy=self.frame_policy,
        )

    def _media_checks(self, request: CompileRequest) -> list[Check]:
        if request.playblast_video is None:
            return []
        try:
            metadata = inspect_video(request.playblast_video)
        except Exception:  # noqa: BLE001 - an unreadable reference is reported, not raised
            return [Check(
                id="reference_media", label="Reference media", state="WARNING",
                message=f"The playblast could not be read, so {self.display_name}'s limits were not checked.",
            )]
        limits = self.limits
        checks = []
        state, message = _duration_problem(metadata, limits, self.resolve_timeline(request).duration_seconds)
        checks.append(Check(
            id="reference_media", label=f"Video duration: {metadata.frame_count / metadata.frame_rate:.2f}s",
            state=state, message=message,
        ))
        state, message = _size_problem(metadata, limits)
        checks.append(Check(
            id="reference_size", label=f"Video size: {metadata.width}x{metadata.height}", state=state, message=message,
        ))
        if limits.fps is not None:
            matches = abs(metadata.frame_rate - limits.fps) < 0.001
            checks.append(Check(
                id="reference_fps",
                label=f"Video frame rate: {metadata.frame_rate:g} fps",
                state="PASS" if matches else ("BLOCKED" if limits.fps_required else "WARNING"),
                message="" if matches else f"Set the Director to {limits.fps:g} fps and record again.",
            ))
        return checks

    def preflight(self, request: CompileRequest) -> list[Check]:
        scene = request.motion_scene
        has_video = request.playblast_video is not None
        checks = [
            _camera_check(scene),
            Check(
                id="playblast_video", label="Connected playblast media",
                state="PASS" if has_video else "BLOCKED",
                message="" if has_video else "A playblast video is required.",
            ),
            *self._media_checks(request),
        ]
        if self.names_video:
            index = self._index(request)
            in_range = index <= self.limits.max_index
            checks.append(Check(
                id="guide_reference_index", label=f"Guide reference index: {index}",
                state="PASS" if in_range else "BLOCKED",
                message="" if in_range else f"{self.display_name} accepts {self.limits.max_index} reference videos.",
            ))
        if self.limits.output_seconds is not None:
            low, high = self.limits.output_seconds
            fits = low <= request.duration_seconds <= high
            checks.append(Check(
                id="output_duration", label=f"Output duration: {request.duration_seconds:.2f}s",
                state="PASS" if fits else "WARNING",
                message="" if fits else f"{self.display_name} generates {low:g}-{high:g}s.",
            ))
        stale = stale_playblast_check(scene, display_name=self.display_name, block=True)
        if stale is not None:
            checks.append(stale)
        camera = next((item for item in scene.cameras if item.id == scene.playblast_camera_id), None)
        if camera is not None:
            checks.extend(guide_health_checks(camera.track, guide_style=captured_guide_style(scene) or "clay"))
        checks.append(multi_shot_check(scene, display_name=self.display_name, can_represent=True))
        return checks

    def compile_prompt(self, request: CompileRequest, ir: PromptCompileIR) -> PromptCompilation:
        if not self.names_video:
            return PromptCompilation(text=request.base_prompt)
        style = request.guide_style
        if style in (None, "auto"):
            style = captured_guide_style(request.motion_scene)
        fragment = build_reference_video_prompt(
            self._index(request), lit=style == "beauty_reference", multi_shot=request.motion_scene.is_multi_shot,
        )
        return PromptCompilation(text=f"{request.base_prompt}\n\n{fragment}".strip())

    def compile(self, request: CompileRequest) -> CompiledMotion:
        checks = self.preflight(request)
        raise_on_blocked(checks)
        return CompiledMotion(
            profile_id=self.id,
            semantic=self.semantic,
            timeline=self.resolve_timeline(request),
            final_prompt=self.compile_prompt(request, build_prompt_compile_ir(request)).text,
            reference_video=request.playblast_video,
            checks=tuple(checks),
        )


HAPPYWAN_PROFILE = ReferenceVideoProfile("happywan_reference", "HappyWan Reference", HAPPYWAN_LIMITS)
WAN3_PROFILE = ReferenceVideoProfile("wan3_reference", "Wan 3.0 Reference", WAN3_LIMITS)
MAGI2_PROFILE = ReferenceVideoProfile("magi2_reference", "MAGI-2 Reference", MAGI2_LIMITS)
MUSE_PROFILE = ReferenceVideoProfile("muse_video", "Meta Muse Video", MUSE_LIMITS)
LTX_LAYOUT_PROFILE = ReferenceVideoProfile(
    "ltx25_layout_to_render", "LTX 2.5 Layout to Render", LTX_LAYOUT_LIMITS,
    frame_policy="8n_plus_1", names_video=False,
)
