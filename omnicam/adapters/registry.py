"""Versioned upstream adapter contracts used by diagnostics and prequeue checks."""

from __future__ import annotations

import hashlib
import json
from typing import Any


def input_fingerprint(inputs: list[str], widgets: list[str] | None = None) -> str:
    """Return a stable fingerprint for the downstream input surface."""
    payload = {"inputs": sorted(inputs), "widgets": sorted(widgets or [])}
    encoded = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode("ascii")
    return f"sha256:{hashlib.sha256(encoded).hexdigest()}"


def _requirement(
    any_of: list[str], inputs: list[str], widgets: list[str] | None = None,
) -> dict[str, list[str]]:
    return {
        "any_of": list(any_of),
        "expected_inputs": list(inputs),
        "expected_widgets": list(widgets or []),
    }


def _contract(
    *,
    display_name: str,
    target: str,
    node_classes: list[list[str]],
    inputs: list[str],
    repository: str,
    tested_ref: str,
    tested_commit: str,
    docs: str,
    connection_recipe: str,
    widgets: list[str] | None = None,
    motion_limits: dict[str, str] | None = None,
    requirements: list[dict[str, list[str]]] | None = None,
) -> dict[str, Any]:
    stage_requirements = requirements or [
        _requirement(group, inputs, widgets) for group in node_classes
    ]
    return {
        "display_name": display_name,
        "target": target,
        "required_node_classes": node_classes,
        "expected_inputs": inputs,
        "expected_widgets": widgets or [],
        "requirements": stage_requirements,
        "input_fingerprint": input_fingerprint(inputs, widgets),
        "upstream": {"repository": repository, "tested_ref": tested_ref, "tested_commit": tested_commit},
        "tested_version": tested_ref,
        "tested_commit": tested_commit,
        "docs": docs,
        "motion_limits": motion_limits or {},
        "connection_recipe": connection_recipe,
    }


# `12d5279438bfefc058a269eae805ceab6047777f` is ComfyUI's immutable v0.34.0
# release commit. External adapter commits are pinned rather than inferred from
# their `master`.
ADAPTER_INFO = {
    "wan_camera_native": _contract(
        display_name="Wan Camera",
        target="WAN_CAMERA_EMBEDDING",
        node_classes=[["WanCameraImageToVideo"]],
        inputs=["camera_conditions"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.34.0",
        tested_commit="12d5279438bfefc058a269eae805ceab6047777f",
        docs="https://github.com/Comfy-Org/ComfyUI",
        motion_limits={"length": "4n+1"},
        connection_recipe="Connect camera_embedding to Wan Camera Image to Video.camera_conditions.",
    ),
    "wan_track_native": _contract(
        display_name="Wan Motion Tracks",
        target="WanTrackToVideo tracks STRING",
        node_classes=[["WanTrackToVideo"]],
        inputs=["tracks"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.34.0",
        tested_commit="12d5279438bfefc058a269eae805ceab6047777f",
        docs="https://github.com/Comfy-Org/ComfyUI",
        connection_recipe="Connect the OmniCam tracks STRING to WanTrackToVideo.tracks.",
    ),
    "wan_move_native": _contract(
        display_name="Wan Move Native",
        target="WanMoveTrackToVideo TRACKS",
        node_classes=[["WanMoveTrackToVideo"]],
        inputs=["tracks"],
        widgets=["width", "height", "length"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.34.0",
        tested_commit="12d5279438bfefc058a269eae805ceab6047777f",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.34.0/comfy_extras/nodes_wanmove.py",
        motion_limits={"length": "4n+1"},
        connection_recipe=(
            "Connect native_tracks to WanMoveTrackToVideo.tracks. The TRACKS type is "
            "comfy_api.latest.io.Tracks: a dict of track_path [frames, tracks, 2] and "
            "track_visibility [frames, tracks], which is exactly what this profile emits."
        ),
    ),
    "h3_api": _contract(
        display_name="MiniMax H3 - Comfy API",
        target="reference video and prompt",
        node_classes=[["MinimaxHailuo03ReferenceNode"]],
        inputs=["reference_videos"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.50.0",
        tested_commit="908b255d84823bcd8449ce149bdd1ef3706a6490",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.50.0/comfy_api_nodes/nodes_minimax.py",
        connection_recipe="Connect reference_video to model.reference_videos.video_N and final_prompt to the prompt.",
    ),
    "h3_native": _contract(
        display_name="MiniMax H3 - Native",
        target="reference frames and prompt",
        node_classes=[["MiniMaxH3ReferenceToVideo"]],
        inputs=["ref_videos"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.35.0",
        tested_commit="40c4fcdf513a4523e39d54a9d391908af8df8171",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.35.0/comfy_extras/nodes_minimax_h3.py",
        motion_limits={"length": "17n+5"},
        connection_recipe="Wire reference_frames into ref_video_1 and use the generated <Video 1> prompt.",
    ),
    "h3_scene_coverage": _contract(
        display_name="MiniMax H3 — Scene Coverage",
        target="compiled H3 prompt + H3EDIT_OPTIONS",
        node_classes=[["TextEncodeH3Edit"]],
        inputs=["compiled_prompt", "options"],
        repository="https://github.com/ethanfel/ComfyUI-MiniMax-H3-Edit",
        tested_ref="92ff5b926945e21d843fa618ba440ad2f96048e6",
        tested_commit="92ff5b926945e21d843fa618ba440ad2f96048e6",
        docs="https://github.com/ethanfel/ComfyUI-MiniMax-H3-Edit",
        motion_limits={"length": "124/243/362 at 24 fps"},
        connection_recipe=(
            "Connect final_prompt to TextEncodeH3Edit.compiled_prompt and "
            "h3edit_options to TextEncodeH3Edit.options."
        ),
    ),
    "ltx25_motion_track": _contract(
        display_name="LTX 2.5 Motion Track",
        target="LTXVDrawTracks tracks STRING",
        node_classes=[["LTXVDrawTracks"], ["LTXAddVideoICLoRAGuide", "LTXAddVideoICLoRAGuideAdvanced", "LTXVAddGuide"]],
        inputs=["tracks"],
        widgets=["width", "height"],
        requirements=[
            _requirement(["LTXVDrawTracks"], ["tracks"], ["width", "height"]),
            _requirement(
                ["LTXAddVideoICLoRAGuide", "LTXAddVideoICLoRAGuideAdvanced", "LTXVAddGuide"],
                ["image"],
            ),
        ],
        repository="https://github.com/Lightricks/ComfyUI-LTXVideo",
        tested_ref="3bf3ca62595f1764c47d01c35c8e5dfe47e1a88f",
        tested_commit="3bf3ca62595f1764c47d01c35c8e5dfe47e1a88f",
        docs="https://github.com/Lightricks/ComfyUI-LTXVideo/blob/master/example_workflows/2.5/LTX-2.5_ICLoRA_Motion_Track_Distilled.json",
        motion_limits={"length": "8n+1", "size": "multiple of 32"},
        connection_recipe=(
            "Connect tracks to LTXVDrawTracks, then its IMAGE into LTX Add Video IC-LoRA Guide; "
            "target_length drives the latent length, and target_width/height come from the "
            "resized image LTXVDrawTracks draws on."
        ),
    ),
    # No upstream pin: this profile names no specific downstream node, so
    # there is nothing to detect and nothing to verify a socket contract
    # against. `requirements=[]` is what tells `detect_capabilities` that --
    # an adapter with no requirements can never be "missing" or
    # "incompatible", so it reports "verified" unconditionally, and
    # `capability_check` recognises the empty list and reports "user managed"
    # rather than a hollow "verified: " with nothing detected.
    "external_reference_video": _contract(
        display_name="External / Generic Reference Video",
        target="any downstream node's own reference-video input",
        node_classes=[],
        inputs=[],
        repository="n/a",
        tested_ref="n/a",
        tested_commit="n/a",
        docs="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/blob/main/docs/USER_GUIDE.md",
        connection_recipe=(
            "Connect reference_video to whatever the destination model expects. "
            "OmniCam applies no model-specific contract here."
        ),
    ),
    "seedance25_reference": _contract(
        display_name="ByteDance Seedance 2.5 Reference to Video",
        target="reference video and role-first prompt",
        node_classes=[["ByteDance2ReferenceNodeV2"]],
        inputs=["reference_videos", "prompt"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.36.0",
        tested_commit="ee71d5c4993f29086b27fde1629a945ae48425bf",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.36.0/comfy_api_nodes/nodes_bytedance.py",
        motion_limits={
            "min_reference_video_seconds": "1.8",
            "max_total_reference_video_seconds": "30.1",
            "output_duration_seconds": "4-30",
        },
        connection_recipe=(
            "Connect reference_video to model.reference_videos.video_N (N = "
            "guide_reference_index) on ByteDance Seedance 2.5 Reference to Video, set "
            "model.task_type to 'reference', and wire final_prompt into model.prompt. "
            "Do not target the deprecated ByteDance2ReferenceNode."
        ),
    ),
    "happywan_reference": _contract(
        display_name="HappyWan Reference to Video",
        target="reference video and prompt",
        node_classes=[["HappyWanReferenceToVideoApi"]],
        inputs=["reference_videos", "prompt"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.50.0",
        tested_commit="908b255d84823bcd8449ce149bdd1ef3706a6490",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.50.0/comfy_api_nodes/nodes_wan.py",
        motion_limits={
            "reference_video_seconds": "2-45",
            "side_pixels": "240-4096",
            "output_duration_seconds": "2-45",
        },
        connection_recipe=(
            "Connect reference_video to model.reference_videos.videoN and final_prompt to model.prompt."
        ),
    ),
    "wan3_reference": _contract(
        display_name="Wan 3.0 Reference to Video",
        target="reference video and prompt",
        node_classes=[["Wan3ReferenceToVideoApi"]],
        inputs=["reference_videos", "prompt"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.50.0",
        tested_commit="908b255d84823bcd8449ce149bdd1ef3706a6490",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.50.0/comfy_api_nodes/nodes_wan.py",
        motion_limits={
            "reference_video_seconds": "up to 15",
            "reference_plus_output_seconds": "30",
        },
        connection_recipe=(
            "Connect reference_video to model.reference_videos.videoN and final_prompt to model.prompt."
        ),
    ),
    "magi2_reference": _contract(
        display_name="MAGI-2 Reference to Video",
        target="reference video and prompt",
        node_classes=[["Magi2ReferenceToVideoApi"]],
        inputs=["reference_videos", "prompt"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.50.0",
        tested_commit="908b255d84823bcd8449ce149bdd1ef3706a6490",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.50.0/comfy_api_nodes/nodes_magi.py",
        motion_limits={
            "reference_video_seconds": "2-30",
            "output_duration_seconds": "4-30",
        },
        connection_recipe=(
            "Connect reference_video to reference_videos.video_N and final_prompt to prompt."
        ),
    ),
    "muse_video": _contract(
        display_name="Meta Muse Video Edit",
        target="reference video and prompt",
        node_classes=[["MetaMuseVideoEditApi"]],
        inputs=["reference_videos", "prompt"],
        repository="https://github.com/Comfy-Org/ComfyUI",
        tested_ref="v0.50.0",
        tested_commit="908b255d84823bcd8449ce149bdd1ef3706a6490",
        docs="https://github.com/Comfy-Org/ComfyUI/blob/v0.50.0/comfy_api_nodes/nodes_meta.py",
        motion_limits={
            "reference_video_seconds": "4-30",
            "fps": "24",
            "size": "1280x720, 720x1280, 960x720, 720x960, 720x720 or 1680x720",
        },
        connection_recipe=(
            "Connect reference_video to model.reference_videos.video_N and final_prompt to model.prompt."
        ),
    ),
    "ltx25_layout_to_render": _contract(
        display_name="LTX 2.5 Layout to Render",
        target="layout video for the Layout to Render IC-LoRA",
        node_classes=[["LTXAddVideoICLoRAGuide", "LTXAddVideoICLoRAGuideAdvanced"]],
        inputs=["image"],
        repository="https://github.com/Lightricks/ComfyUI-LTXVideo",
        tested_ref="3bf3ca62595f1764c47d01c35c8e5dfe47e1a88f",
        tested_commit="3bf3ca62595f1764c47d01c35c8e5dfe47e1a88f",
        docs="https://docs.ltx.io/open-source-model/vfx-post-production/layout-to-render",
        motion_limits={"length": "8n+1", "size": "multiple of 64", "fps": "24"},
        connection_recipe=(
            "Split reference_video with Get Video Components, then connect its images to LTX Add "
            "Video IC-LoRA Guide with the Layout to Render LoRA. Give the look as a separate first "
            "frame, and describe the final picture in the prompt, not the grey layout."
        ),
    ),
    "wanvideo_ati": _contract(
        display_name="Wan 2.1 ATI - WanVideoWrapper",
        target="WanVideoATITracks tracks STRING",
        node_classes=[["WanVideoATITracks"]],
        inputs=["tracks"],
        widgets=["width", "height"],
        repository="https://github.com/kijai/ComfyUI-WanVideoWrapper",
        tested_ref="088128b224242e110d3906c6750e9a3a348a659b",
        tested_commit="088128b224242e110d3906c6750e9a3a348a659b",
        docs="https://github.com/kijai/ComfyUI-WanVideoWrapper",
        connection_recipe="Connect tracks only when the detected input contract is verified.",
    ),
}

CAPABILITY_STATES = ("missing", "detected_unverified", "verified", "incompatible")
