---
name: omnicam-previz
description: Plan a video shot in 3D with the OmniCam nodes, then feed the camera move, blocking or depth pass to a video model. Use when the user wants a controlled camera move, shot sizes, a blockout, a previz, or a camera taken from an existing video.
---

# OmniCam previz

Three nodes, always in this order:

- `MajoorOmniCamExtractor` (optional) solves the camera of a source video, or
  rebuilds a photo or scan as a 3D scene.
- `MajoorOmniCamDirector` is the 3D editor: camera keys, objects, characters,
  cuts. It outputs the scene and the recorded playblast.
- `MajoorOmniCamMonitor` compiles the scene for one target through its
  `profile` and outputs the prompt, reference video or tracks.

OmniCam loads no model itself. Connect native loaders to its inputs:

- Scene reconstruction: `Load MoGe Model` or `Load Depth Anything 3` into
  `geometry_model`. For objects split apart, also a SAM3 checkpoint into
  `sam3_model` and `sam3_clip`.
- The Director's own Agent tab: a text-generation CLIP into `clip`.

## Steps

1. Read the node schemas before wiring; do not guess socket or option names.
2. Connect Director to Monitor and pick the profile that matches the video
   model already in the workflow. If there is none, ask which one.
3. Build the scene through the Director's `scene_edit` widget (below), or let
   the user block it.
4. Ask the user to open the Director, check the shot and press Playblast. You
   cannot record it for them: the video is rendered in their browser.
5. Queue the workflow, read the Monitor's preflight, and fix what it reports as
   BLOCKED before generating.

## Building the scene with `scene_edit`

Set the Director's `scene_edit` widget to JSON. The Director applies it within
about a second, as one undo step, and replaces the text with the outcome. Read
the widget again before you go on. This needs the workflow open in ComfyUI.

1. Write `{"query": "scene.context"}`. The answer lists the timeline, camera,
   objects, `catalogue.sets` and `catalogue.models` (id, name, size, clips).
2. Write the change:

```json
{"description": "Man in a bar, push-in", "operations": [
  {"type": "asset.place_set", "setId": "set.bar", "id": "bar", "point": [0, 0, 0]},
  {"type": "asset.instantiate_by_id", "assetId": "omnicam.character.human_male_01",
   "id": "man", "point": [1, 0.05, 1.5], "rotation": [0, 180, 0], "clip": "Wave"},
  {"type": "camera.transform", "position": [0, 1.7, 7], "target": [0, 1, 0]},
  {"type": "camera.path.apply_preset", "presetType": "dolly_in", "startFrame": 0,
   "endFrame": 119, "target": [0, 1, 0], "params": {"distance": 3}}
]}
```

3. `"status": "applied"` comes with the new object list. `"rejected"` says why;
   nothing was changed, so correct it and write the whole change again. If your
   own text is still there, the Director is not open: ask the user to open the
   workflow. Running the workflow before the change is applied fails.

Rules:

- 1 unit is 1 metre, y is up, models stand on their point at real size. With yaw
  0 a model faces +Z, with 90 it faces +X.
- Use a set when the user names a place without listing objects, and do not add
  what it already contains. Sets open towards +Z: put the camera there.
- Use the listed ids only. A person is a `character` model with a `clip`.
- Other operations: `object.transform` (objectId, position, rotation, scale),
  `object.delete` (objectId), `object.create` (objectType: cube, sphere,
  cylinder, ground..., position, size), `character.set_motion` (objectId, motion:
  {"clip_id"}), `camera.frame_shot` (objectId, shot such as `medium_shot`),
  `camera.look_at` (objectId).
- Someone who goes somewhere, or does several things in a row, needs one
  `object.perform`; OmniCam times the steps and extends the timeline if needed:
  `{"type": "object.perform", "objectId": "man", "steps": [{"action": "run",
  "to": [-2, 0, 0]}, {"action": "throw", "at": "woman"}, {"action": "enter",
  "vehicle": "car"}, {"action": "drive", "to": [35, 0, 4]}]}`. Actions: walk, run,
  fly (birds), move (things), throw, enter, drive, exit, wait, talk, wave, sit, crouch, hit, eat.
  Animals perform too. To ride a horse, `enter` it, then `run` or `walk` to a place.
- `camera.follow` (objectId, side: `side`, `left`, `right`, `front` or `behind`)
  travels with it, also inside a vehicle. Write it after the `object.perform`,
  instead of another camera move.
- `camera.path.apply_preset` types include `orbit`, `dolly_in`, `dolly_out`,
  `truck_left`, `truck_right`, `crane_up` and `crane_down`. `endFrame` is the
  duration in frames minus 1.
- At most 50 operations per change, counting every model of a set.

## Choosing the video

The Director's Video menu sets what the playblast records. The viewport's view
does not change it. `guide_capture_style` holds the value:

- Grey layout (`clay`, default): Seedance, MiniMax H3, HappyWan, Wan 3.0,
  MAGI-2, Muse and LTX Layout to Render. They copy camera and blocking; the look
  comes from the prompt and the reference images.
- Depth (`depth_map`), Contours (`edges`), Normals (`normal_map`): control inputs
  only (ControlNet, VACE, Fun Control, LTX Union Control). Never send one as an
  appearance reference.
- Lit render (`beauty_reference`): when the model must copy the look too.
- The Monitor warns when the recorded video does not suit its profile.
- For image-to-video models with a first and a last frame, use Scene menu,
  First & Last Frames, then `Load Image`.

## Advice that improves results

- One camera move per shot. Use cuts, or separate clips, for a second move.
- Give each reference a single job: motion from the playblast, look from an
  image.
- Match duration, frame rate and aspect ratio to the video model first; the
  Monitor checks them.
- Keep labels and burn-in off in a playblast meant for a model.
- Never edit `state_json`; the Director rewrites it. `scene_edit` is the only
  widget made for scene changes.
