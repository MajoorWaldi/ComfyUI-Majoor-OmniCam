from __future__ import annotations

import logging
from typing import Any

from ..capabilities import detect_capabilities
from ..comfy_compat import IO
from ..core.motion_scene import MotionScene
from ..core.validation import ValidationError
from ..guides.cinematic_text import semantic_panel
from ..guides.prompt_ir import build_prompt_compile_ir
from ..monitor.events import MONITOR_PREFLIGHT_EVENT, monitor_preflight_event_payload
from ..monitor.execution_ui import execution_ui_payload
from ..monitor.result import panel_payload, raise_on_blocked
from ..profiles.base import GUIDE_STYLE_OPTIONS, GUIDE_STYLES, OLD_GUIDE_STYLES, CompileRequest
from ..profiles.capability_gate import capability_check
from ..profiles.catalog import PROFILE_REGISTRY
from ..profiles.model_video import model_video_check
from .base import OMNICAM_MOTION_SCENE
from .media import as_video, media_input

logger = logging.getLogger(__name__)


def _publish(unique_id: Any, payload: dict[str, Any]) -> None:
    """Publish a blocked preflight without impersonating ComfyUI lifecycle events."""
    if unique_id is None:
        return
    try:
        from ..comfy_compat.server import PromptServer

        instance = getattr(PromptServer, "instance", None)
        if instance is None:
            return

        message = monitor_preflight_event_payload(unique_id, payload)
        sid = getattr(instance, "client_id", None)
        instance.send_sync(MONITOR_PREFLIGHT_EVENT, message, sid)
    except Exception as exc:  # noqa: BLE001 - the panel is diagnostics, never the gate
        logger.debug(
            "OmniCam Monitor could not publish its blocked preflight panel: %s",
            exc,
        )


class MajoorOmniCamMonitor(IO.ComfyNode):
    @classmethod
    def define_schema(cls):
        return IO.Schema(
            node_id="MajoorOmniCamMonitor",
            display_name="OmniCam Monitor",
            category="Majoor/OmniCam",
            description="Monitor, validate, preview and route an OmniCam MotionScene to supported AI-video models.",
            search_aliases=["camera monitor", "camera health", "camera preflight", "camera adapter", "camera prompt", "ati preview", "ltx guide", "wan camera"],
            is_experimental=True,
            # An output node: compiling a MotionScene to a model-native
            # artifact is a real result, and it lets a partial ComfyUI
            # execution target the Monitor to preflight a profile without
            # running the downstream generation. A plain Queue Prompt still
            # runs it once and serves the execution cache after.
            is_output_node=True,
            inputs=[
                OMNICAM_MOTION_SCENE.Input("motion_scene"),
                media_input("playblast_video", optional=True, tooltip="The playblast this scene describes, as a VIDEO or an IMAGE batch."),
                IO.String.Input("base_prompt", default="", multiline=True, optional=True),
                IO.Combo.Input(
                    "target_profile",
                    options=list(PROFILE_REGISTRY.ids),
                    default=PROFILE_REGISTRY.ids[0] if PROFILE_REGISTRY.ids else "",
                ),
                IO.Int.Input("target_width", default=832, min=64, max=4096, step=8, advanced=True),
                IO.Int.Input("target_height", default=480, min=64, max=4096, step=8, advanced=True),
                IO.Float.Input(
                    "duration_seconds", default=0.0, min=0.0, max=600.0, step=0.1, advanced=True,
                    tooltip="Length of the shot to compile. 0 inherits the duration of the connected MotionScene (the Director's authored shot).",
                ),
                IO.Float.Input(
                    "target_fps", default=0.0, min=0.0, max=120.0, step=1.0, advanced=True,
                    tooltip="Frame rate to sample trajectories at. 0 inherits the authoring fps of the connected MotionScene.",
                ),
                IO.Int.Input(
                    "guide_reference_index", default=1, min=1, max=10, advanced=True,
                    tooltip="Which <Video N> / Video N slot the OmniCam guide occupies on the target model. "
                            "MiniMax H3 accepts 1-3, Wan 3.0, MAGI-2 and Muse 1-5, Seedance 2.5 and HappyWan 1-10. An out-of-range value is "
                            "reported at preflight rather than silently clamped.",
                ),
                IO.Combo.Input(
                    "guide_style", options=list(GUIDE_STYLE_OPTIONS), default="auto", advanced=True,
                    tooltip="Which video the compiled prompt describes. 'auto' uses the one the Director "
                            "recorded; forcing a value here overrides that.",
                ),
                IO.String.Input(
                    "reference_plan_json", default="", multiline=True, optional=True, advanced=True,
                    tooltip="Advanced: a JSON array of declared references OmniCam does not own the media "
                            "for (e.g. an identity image, an action video), authored via the Reference Role "
                            "Matrix editor. Each entry declares id, media_type, slot_hint, roles and ignore. "
                            "Empty means no additional references are declared.",
                ),
            ],
            hidden=[IO.Hidden.unique_id],
            outputs=[
                IO.String.Output(display_name="final_prompt"),
                IO.Video.Output(display_name="reference_video"),
                IO.Image.Output(display_name="reference_frames"),
                IO.WanCameraEmbedding.Output(display_name="camera_embedding"),
                IO.Custom("TRACKS").Output(display_name="native_tracks"),
                IO.String.Output(display_name="tracks_json"),
                IO.Int.Output(display_name="target_width"),
                IO.Int.Output(display_name="target_height"),
                IO.Int.Output(display_name="target_length"),
                IO.Custom("H3EDIT_OPTIONS").Output(display_name="h3edit_options"),
                IO.Float.Output(display_name="target_fps"),
            ],
        )

    @classmethod
    def validate_inputs(cls, guide_style="auto") -> bool | str:
        # Naming the input here lets a workflow saved with an older value run.
        if guide_style is None or guide_style in GUIDE_STYLES or guide_style in OLD_GUIDE_STYLES:
            return True
        return f"Unknown guide_style {guide_style!r}"

    @classmethod
    def execute(
        cls, motion_scene: dict[str, Any], playblast_video=None, base_prompt: str = "",
        target_profile: str = "", target_width: int = 832, target_height: int = 480,
        duration_seconds: float = 0.0, target_fps: float = 0.0,
        guide_reference_index: int = 1, guide_style: str = "auto",
        reference_plan_json: str = "",
    ) -> IO.NodeOutput:
        try:
            scene = MotionScene.from_dict(motion_scene)
        except (TypeError, ValueError, ValidationError) as error:
            raise ValueError(f"Invalid MotionScene: {error}") from error

        # 0 on either widget means "use the shot the upstream authored". Re-typing
        # the Director's duration and fps into the Monitor was pure duplication,
        # and a silent source of drift the moment one of them was forgotten.
        if not duration_seconds or duration_seconds <= 0:
            duration_seconds = scene.timeline.duration_seconds
        if not target_fps or target_fps <= 0:
            target_fps = scene.timeline.authoring_fps

        # An IMAGE batch carries no timing of its own -- wrap it at the
        # frame rate this compile actually resolved to (the widget, or the
        # shot's authoring fps), not as_video()'s generic 24fps default, or
        # the reference VIDEO's duration silently disagrees with target_fps.
        playblast_video = as_video(playblast_video, fps=target_fps)
        profile = PROFILE_REGISTRY.require(target_profile)

        request = CompileRequest(
            motion_scene=scene,
            playblast_video=playblast_video,
            base_prompt=base_prompt or "",
            target_width=target_width,
            target_height=target_height,
            duration_seconds=duration_seconds,
            target_fps=target_fps,
            guide_reference_index=guide_reference_index or None,
            guide_style=guide_style or None,
            reference_plan_json=reference_plan_json or "",
        )
        # Detected before compiling: a downstream that cannot receive this output
        # is a preflight failure the panel has to show, not a surprise at queue
        # time. Only the selected profile's contract is binding -- a missing LTX
        # install says nothing about a Wan Camera compile.
        capabilities = detect_capabilities()
        downstream = capability_check(target_profile, capabilities)
        video = model_video_check(scene, target_profile, request.guide_style)

        # Binding, not decorative. Compiling a payload for a node that is not
        # installed, or whose socket contract no longer matches, produces a
        # workflow that fails the moment it is queued -- with an error pointing
        # at the wrong node. capability_check returns None outside a running
        # ComfyUI, so headless compiles are unaffected.
        unique_id = getattr(getattr(cls, "hidden", None), "unique_id", None)

        def stop(error_checks) -> None:
            """Show the panel, then fail. In that order."""
            _publish(unique_id, panel_payload(error_checks, capabilities, target_profile))
            raise_on_blocked(error_checks)

        if downstream is not None and downstream.state == "BLOCKED":
            # preflight() is only consulted on the failing path, so a healthy
            # compile still pays for exactly one pass.
            try:
                scene_checks = list(profile.preflight(request))
            except Exception:  # noqa: BLE001 - a panel is worth less than the real error
                scene_checks = []
            stop([*scene_checks, video, downstream])

        try:
            result = profile.compile(request)
        except ValueError:
            try:
                blocked = [*profile.preflight(request), video]
            except Exception:  # noqa: BLE001
                blocked = []
            if downstream is not None:
                blocked.append(downstream)
            _publish(unique_id, panel_payload(blocked, capabilities, target_profile))
            raise

        checks = [*result.checks, video]
        if downstream is not None:
            checks.append(downstream)
        try:
            semantics = semantic_panel(build_prompt_compile_ir(request))
        except Exception:  # noqa: BLE001 - the panel is diagnostics, never the gate
            semantics = None
        ui = panel_payload(checks, capabilities, target_profile, final_prompt=result.final_prompt, semantics=semantics)
        ordered = (
            result.final_prompt,
            result.reference_video,
            result.reference_frames,
            result.camera_embedding,
            result.native_tracks,
            result.tracks_json,
            result.timeline.width,
            result.timeline.height,
            result.timeline.frame_count,
            result.h3edit_options,
            float(result.timeline.fps),
        )
        return IO.NodeOutput(*ordered, ui=execution_ui_payload(ui))
