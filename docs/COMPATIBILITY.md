# OmniCam Compatibility

This document records what OmniCam is designed and tested to connect to.

A valid socket/schema contract does not automatically mean the downstream model
has been visually certified.

All three product nodes (Director, Extractor, Monitor) ship with
`is_experimental=True`. The Monitor profile set and the Director **Motion
Tracks** authoring surface are the least settled parts and may change before a
stable release.

## ComfyUI

| Surface | Policy |
|---|---|
| Minimum Core | ComfyUI 0.31.0 — blocking |
| Previous Stable Regression | ComfyUI 0.34.0 — blocking |
| Current Stable Integration | ComfyUI 0.37.0 — blocking |
| Core Canary | ComfyUI master — non-blocking |
| Frontend minimum | `comfyui-frontend-package >= 1.48.7` — blocking live-browser gate |
| Current stable Core frontend | 1.53.6 via ComfyUI 0.37.0 requirements |
| Deterministic newer frontend gate | 1.55.2 — blocking at this audit baseline |
| Latest frontend canary | dynamically resolved latest — non-blocking |
| Nodes 2.0 | live Playwright validation |

OmniCam's `omnicam/comfy_compat/api.py` is a compatibility adapter, not a claim
that ComfyUI V3 has frozen an ABI. At this audit baseline `comfy_api.v0_0_2`
still reports `STABLE = False`; integration CI is therefore the authoritative
compatibility gate.

## Scene format — unified assets & characters

The unified asset library adds fields to a scene object — `asset_id`,
`asset_kind`, `proportions`, `tags`, `annotation`, `character` (`rig_profile` / `pose` /
`motion`) — and a `metadata.viewport_labels` preference.

| | |
|---|---|
| Old workflows | load unchanged; missing fields default to `null` / empty. |
| Object `type` | still `"glb"` for a character — the new fields are additive. |
| MotionScene schema | **no version bump** — existing `type` values and field meanings are unchanged. |
| Older OmniCam | renders the GLB and ignores `asset_kind` / `character` / `tags`. |
| Conversion | an existing GLB stays a normal model; the user opts in with the Asset Browser or a `Convert to Character` action. |
| Reconstruction | `MotionScene` objects gain factual `tags` / `asset_id` / `asset_kind`; the blockout library remains a compatibility fallback. |

The low-poly `human` primitive is unaffected and still available.

## Monitor Profiles

| Profile | Semantic | Downstream | Contract | Model Certification |
|---|---|---|---|---|
| external_reference_video | reference video | generic reference-video input | generic | pending |
| wan_camera_native | camera embedding | WanCameraImageToVideo.camera_conditions | verified by capability gate | pending |
| wan_move_native | screen tracks | Wan Move | verified by capability gate | pending |
| wan_track_native | tracks JSON | Wan Track | verified by capability gate | pending |
| wanvideo_ati | tracks JSON | WanVideoWrapper ATI | verified by capability gate | pending |
| ltx25_motion_track | screen tracks | LTX Motion Track | verified by capability gate | pending |
| h3_native | IMAGE reference + prompt | MiniMaxH3ReferenceToVideo | verified by capability gate | pending |
| h3_api | VIDEO reference + prompt | MinimaxHailuo03ReferenceNode | verified by capability gate | pending |
| happywan_reference | VIDEO reference + prompt | HappyWanReferenceToVideoApi | verified by capability gate | pending |
| wan3_reference | VIDEO reference + prompt | Wan3ReferenceToVideoApi | verified by capability gate | pending |
| magi2_reference | VIDEO reference + prompt | Magi2ReferenceToVideoApi | verified by capability gate | pending |
| muse_video | VIDEO reference + prompt | MetaMuseVideoEditApi | verified by capability gate | pending |
| ltx25_layout_to_render | layout video | LTXAddVideoICLoRAGuide | verified by capability gate | pending |

`Contract` verifies representation/socket compatibility.

`Model Certification` verifies a real generated result.

Those are separate claims. The real-model conformance procedure and its current
results live in [CONFORMANCE.md](CONFORMANCE.md).

## Extractor Backends

| Backend | State |
|---|---|
| pycolmap | optional |
| OpenCV/SIFT | optional |
| auto | pycolmap → OpenCV/SIFT |

OmniCam never installs these packages at runtime.

## Models (Scene Reconstruction and Agent)

OmniCam loads no model itself. Each one comes from a native ComfyUI loader node.

| Input | Loader node | Model folder | Used by |
|---|---|---|---|
| Extractor `geometry_model` | `Load MoGe Model` | `ComfyUI/models/geometry_estimation/` | Depth Mesh, Blockout, Hybrid |
| Extractor `geometry_model` | `Load Depth Anything 3` | `ComfyUI/models/geometry_estimation/` | every mode; **Scan needs the Small or Base variant**, the only ones that estimate cameras |
| Extractor `sam3_model` + `sam3_clip` | `Load Checkpoint` (SAM3 / SAM3.1) | `ComfyUI/models/checkpoints/` | Blockout, Hybrid, Scan |
| Director `clip` | `Load CLIP` (text-generation model) | `ComfyUI/models/text_encoders/` | Agent |

`Load Depth Anything 3` exists only in recent ComfyUI releases; the other
modes work without it. A missing connection stops the run with a message naming
the node to add. Camera tracking needs no model.

Removed: DPVO, VGGT, VGGT-Omega and SAM 3D Objects. Saved workflows that
selected them still open: DPVO becomes `auto`, the others are dropped.

## OmniCam Agent v1

See `docs/AGENT_INTEGRATION.md`. The Agent transport (`omnicam/agent/` and
`web-src/agent/`) is purely additive:

- `OMNICAM_MOTION_SCENE`, the camera track schema and all three public node
  contracts are unchanged;
- the Semantic Director API (`web-src/director-api/`) is the same one Plan 01
  wired to the interactive UI -- an Agent transaction is validated, bounded
  and undo-tracked exactly like a manual edit;
- a saved workflow with no Agent session ever registered loads and behaves
  identically to before this feature existed.

