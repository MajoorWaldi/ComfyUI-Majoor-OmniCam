from __future__ import annotations

from ..comfy_compat import IO, UI
from ..core.director_compile import compile_director_motion_scene, parse_director_state
from ..core.importers import import_load3d_camera
from ..core.motion_scene import MotionScene
from ..core.scene_edit import is_pending_scene_edit
from ..core.validation import RENDER_MODES, VIEW_MODES
from .base import OMNICAM_MOTION_SCENE, resolve_video
from .media import as_image_batch, as_video, media_input


class MajoorOmniCamDirector(IO.ComfyNode):
    @classmethod
    def define_schema(cls):
        return IO.Schema(
            node_id="MajoorOmniCamDirector",
            display_name="OmniCam Director",
            category="Majoor/OmniCam",
            description=(
                "Interactive motion-scene authoring node. The frontend stores cameras, scene objects, "
                "motion tracks and an optional model-control playblast."
            ),
            search_aliases=["camera director", "camera path", "omni reference camera", "playblast"],
            is_experimental=True,
            # The Agent panel runs the graph up to this node to plan a change.
            is_output_node=True,
            inputs=[
                IO.String.Input(
                    "state_json", default="{}", multiline=True, advanced=True,
                    tooltip="Serialized OMNICAM_EDITOR_STATE v1, compiled to MotionScene. Live agents should discover /majoor/omnicam/agent/v1/contract and use validated Director transactions instead of replacing this JSON.",
                ),
                IO.String.Input("recording_path", default="", multiline=False, advanced=True),
                IO.String.Input("card_asset", default="", multiline=False, advanced=True),
                IO.Int.Input("width", default=1280, min=64, max=4096, step=8),
                IO.Int.Input("height", default=720, min=64, max=4096, step=8),
                IO.Int.Input("fps", default=24, min=1, max=120, step=1),
                IO.Float.Input("duration_seconds", default=5.0, min=0.25, max=120.0, step=0.25),
                IO.Combo.Input(
                    "render_mode",
                    options=list(VIEW_MODES),
                    tooltip="How the viewport is drawn. It never changes the recorded video.",
                ),
                # Both optional: API prompts saved before these existed keep running.
                IO.String.Input(
                    "agent_request",
                    default="",
                    optional=True,
                    advanced=True,
                    socketless=True,
                    tooltip="Set by the Agent panel for its own runs. Leave empty.",
                ),
                IO.String.Input(
                    "scene_edit",
                    default="",
                    optional=True,
                    advanced=True,
                    socketless=True,
                    tooltip=(
                        "For an AI agent: write a scene change here as JSON and the Director applies it as one undo "
                        'step, then replaces it with the outcome ({"status": "applied"|"rejected", ...}). '
                        'Start with {"query": "scene.context"} to read the scene, the ready-made sets and the models. '
                        'Then {"operations": [{"type": "asset.place_set", "setId": "set.street", "id": "street"}, '
                        '{"type": "asset.instantiate_by_id", "assetId": "omnicam.vehicle.taxi_01", "id": "taxi", '
                        '"point": [2, 0, 4], "rotation": [0, 90, 0]}, {"type": "camera.transform", "position": [0, 2, 9], '
                        '"target": [0, 1, 0]}, {"type": "camera.path.apply_preset", "presetType": "dolly_in", '
                        '"startFrame": 0, "endFrame": 119, "target": [0, 1, 0], "params": {"distance": 3}}]}. '
                        "Units are metres, y is up."
                    ),
                ),
                media_input("image", optional=True, lazy=True, tooltip="Reference stills, or a clip sampled for them."),
                media_input("video", optional=True, lazy=True, tooltip="A proxy clip, or an IMAGE batch read at the node fps."),
                IO.Audio.Input("audio", optional=True, lazy=True),
                IO.Custom("*").Input("scene_3d", optional=True, lazy=True),
                IO.Custom("LOAD3D_CAMERA").Input(
                    "camera_info",
                    optional=True,
                    lazy=True,
                    tooltip="Optional Load3D camera metadata imported into the canonical Director camera track. Ignored when solved_scene is connected.",
                ),
                OMNICAM_MOTION_SCENE.Input(
                    "solved_scene",
                    optional=True,
                    lazy=True,
                    tooltip=(
                        "A solved scene from OmniCam Extractor. Only its playblast camera is "
                        "imported: motion layers, objects and cuts on the upstream scene are not "
                        "merged. The Director imports each new extractor fingerprint once and then "
                        "leaves your edits alone; disconnect the cable to freeze what you imported."
                    ),
                ),
                IO.Clip.Input(
                    "clip",
                    optional=True,
                    lazy=True,
                    tooltip=(
                        "Language model for the Agent tab: a Load CLIP node with a model that can "
                        "generate text, such as Gemma or Qwen. Loaded only when you press Preview there."
                    ),
                ),
            ],
            outputs=[
                OMNICAM_MOTION_SCENE.Output(display_name="motion_scene"),
                IO.Video.Output(display_name="playblast_video"),
                IO.Audio.Output(display_name="audio"),
            ],
        )

    @classmethod
    def check_lazy_status(cls, agent_request="", clip=None, **kwargs):
        """An Agent run needs only the language model; every other run, all but it."""
        if agent_request:
            return ["clip"] if clip is None else []
        media = ("image", "video", "audio", "scene_3d", "camera_info", "solved_scene")
        return [name for name in media if name in kwargs and kwargs[name] is None]

    @classmethod
    def validate_inputs(cls, render_mode="solid") -> bool | str:
        # Naming the input here lets a workflow saved with an older value run.
        if render_mode is None or render_mode in RENDER_MODES:
            return True
        return f"Unknown render_mode {render_mode!r}"

    @classmethod
    def execute(
        cls,
        state_json: str,
        recording_path: str,
        card_asset: str,
        width: int,
        height: int,
        fps: int,
        duration_seconds: float,
        render_mode: str,
        agent_request: str = "",
        scene_edit: str = "",
        image=None,
        video=None,
        audio=None,
        scene_3d=None,
        camera_info=None,
        solved_scene=None,
        clip=None,
    ) -> IO.NodeOutput:
        if agent_request:
            from ..agent.planner import plan_with_clip

            # Queued by the Agent panel as a partial run: nothing downstream reads the outputs.
            return IO.NodeOutput(None, None, None, ui={"omnicam_agent_plan": [plan_with_clip(agent_request, clip)]})

        if is_pending_scene_edit(scene_edit):
            raise ValueError(
                "An agent's scene change is still waiting in the Director. Keep this workflow open in ComfyUI "
                "for a second so the Director can apply it, then run again."
            )

        # Both media sockets take either type: a clip connected to `image` is
        # sampled for stills, and stills connected to `video` become a proxy
        # read at this node's own frame rate.
        image = as_image_batch(image, max_frames=32)
        video = as_video(video, fps=float(fps))
        raw_state = parse_director_state(state_json)

        upstream_track = None
        if isinstance(camera_info, dict):
            upstream_track = import_load3d_camera(
                camera_info,
                width=width,
                height=height,
                fps=fps,
                duration_frames=max(1, round(float(duration_seconds) * fps)),
            ).to_dict()
        # Deliberately only the camera. The socket is named solved_scene rather
        # than motion_scene because that is all it imports: a full MotionScene
        # merge -- layers, objects, cuts, other cameras -- is a feature, not a
        # cable, and calling it motion_scene promised one.
        if isinstance(solved_scene, dict):
            upstream_scene = MotionScene.from_dict(solved_scene)
            upstream_camera = next(
                (camera for camera in upstream_scene.cameras if camera.id == upstream_scene.playblast_camera_id),
                None,
            )
            if upstream_camera is None:
                raise ValueError(f"solved_scene has no camera '{upstream_scene.playblast_camera_id}' to import")
            upstream_track = upstream_camera.track.to_dict()

        # A connected Extractor is authoritative once per solve, never on every
        # queue: compile_director_motion_scene() compares fingerprints so local
        # edits survive a cable that is still plugged in.
        validated_scene, active_recording_path = compile_director_motion_scene(
            raw_state,
            width=width,
            height=height,
            fps=fps,
            duration_seconds=duration_seconds,
            render_mode=render_mode,
            card_asset=card_asset,
            recording_path=recording_path,
            upstream_track=upstream_track,
        )
        playblast_video = resolve_video(active_recording_path) or video
        ui = UI.PreviewImage(image, cls=cls) if image is not None else None
        return IO.NodeOutput(validated_scene.to_dict(), playblast_video, audio, ui=ui)
