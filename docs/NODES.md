<p align="center">
  <img src="../web/assets/omnicam-icon.png" width="72" alt="Majoor OmniCam">
</p>

# OmniCam — node guide

## Director in App Mode

Select `majoor_omnicam_director_shell` during App Builder's input step, then
open **View app** for camera and timeline interaction. The viewer keeps the
Director runtime and serialized workflow state when moving between the App
panel and graph. Its App layout reserves at least 420 pixels and can be resized
vertically; **OPEN DIRECTOR** opens the existing larger editor. App Builder
preview may make widgets inert while arranging inputs. A results video must
be selected separately in the output step. This integration requires a
ComfyUI frontend that supports custom DOM widgets in App Mode.

In **View app**, the Director restores input if its App item retains the
builder's `inert` content lock. This recovery is scoped to that App item;
builder arrangement previews and outer modal dialogs keep their input locks.

This document describes only the nodes OmniCam actually registers
(`omnicam/node_registry.py`): **three product nodes**. The unpublished
compatibility nodes, Sequencer and DCC exporters are not part of the public
registry; their history remains in git.

| Node id | Display name | Category | State |
|---|---|---|---|
| `MajoorOmniCamDirector` | OmniCam Director | `Majoor/OmniCam` | product, `is_experimental=True` |
| `MajoorOmniCamExtractor` | OmniCam Extractor | `Majoor/OmniCam` | product, `is_experimental=True` |
| `MajoorOmniCamMonitor` | OmniCam Monitor | `Majoor/OmniCam` | product, `is_experimental=True` |

All three product nodes ship with `is_experimental=True`: the node contract
(sockets, MotionScene schema, profile outputs) is not frozen yet. Inside
Director, the **Motion Tracks** authoring surface (screen paths, anchors,
projected points, motion layers) is the least settled part and is labelled
`EXPERIMENTAL` in the panel.

## Canonical flow

```text
OmniCam Extractor → OmniCam Director → OMNICAM_MOTION_SCENE → OmniCam Monitor → native model artifact
   recover              author                                  preflight / compile
```

The motion scene is the source of truth. It contains model-independent cameras,
objects, screen tracks, projected anchors and cuts. Model-specific frame grids,
prompt dialects and transport formats belong to Monitor profiles and never leak
into the Director scene.

![The full OmniCam graph with the three node panels expanded](assets/omnicam-overview.png)

A short authoring clip is in [`assets/omnicam-demo.gif`](assets/omnicam-demo.gif);
a longer walkthrough is [`assets/omnicam-preview.mp4`](assets/omnicam-preview.mp4).

## Media sockets: VIDEO or IMAGE

Every OmniCam input socket that carries footage — the Director's `image` and `video`,
the Extractor's `video`, the Monitor's `proxy_video` — is a multi-type
`VIDEO,IMAGE` socket, so a generator's `IMAGE` batch connects without an
`ImageToVideo` node in between. The conversion happens at the node boundary
(`omnicam/nodes/media.py`):

| Connected | Wanted | What OmniCam does |
|---|---|---|
| `IMAGE` | video | wraps the batch in memory, read at the node's fps (24 if it has none) |
| `VIDEO` | images | bounded sampling, never a full decode |
| `IMAGE` | a solvable source | encodes it below `temp/omnicam/extractor_runtime/` first, because a solve seeks inside its source |

### Video outputs and bounded IMAGE conversion

The Director keeps its playblast as `VIDEO`; it does not decode or duplicate
frames during authoring execution. Monitor performs bounded conversion only for
profiles that require `IMAGE` frames. Monitor exposes `reference_frames` only
for profiles such as H3 Native that consume an IMAGE batch.

---

## OmniCam Director — `MajoorOmniCamDirector`

Interactive camera-layout, motion-track, animation, timeline and playblast
environment. Execution compiles the complete editor state to a strict,
model-independent MotionScene.

The node shows a one-line status bar (scene name, fps/duration/resolution,
camera/object counts, **OPEN DIRECTOR**) above a **live mini view** of the
editor: the 3D viewport with quick views (Perspective/Top/Front/Right/Camera/
ISO) and the camera switcher, the tool rail (select, move, rotate, Draw /
Continue Camera Path, path presets, frame), a bar with Quick Camera angles,
the Look At target and camera-path display, and the transport with **Key**,
**Auto-Key** and a one-row key timeline. Keys and edits made there are the
same as in the full editor.

**OPEN DIRECTOR** moves that same editor into its own window with every
panel; closing the window puts it back in the node, nothing rebuilt or lost.
Only one Director window is open at a time.

**● REC** (beside OPEN DIRECTOR) records the playblast without opening
anything. It uses the node's live editor — bringing it back first if the node
had been retired to its card — and the card shows the frame progress (`57/120`
and a thin bar), then *Playblast ready: …* or the failure, for a few seconds.
It records at the node's **output size** (`width` × `height`, scaled by the
*Playblast resolution* choice) even when that choice is *Viewport*: the node's
viewport is a small preview, and the playblast must not inherit its size. The
recording is the same as the editor's Record button — same encoder, same
managed upload, same freshness check against the scene.

**App Mode.** In the App builder, select the Director's
`majoor_omnicam_director_shell` widget as an input: the mini view appears in
the app's control panel and works the same there (keys, angles, Look At,
OPEN DIRECTOR). In a narrow panel it keeps the Perspective/Top/Camera views
and one transport row, and the radar stays hidden until the viewport is
large enough to hold it. Tested on ComfyUI 0.39.0 / frontend 1.53.10.

**Subgraphs.** A Director inside a subgraph works as usual; its mini view
goes live when you open the subgraph, not before. The mini view itself cannot
be promoted onto the subgraph node: ComfyUI promotes a widget as a value
input, which carries no live editor, so do not promote
`majoor_omnicam_director_shell`. Promote ordinary inputs (`fps`,
`duration_seconds`, …) as needed; the scene stays in the inner node. A
Director inside a subgraph cannot be selected as an App Mode input either,
for the same reason -- keep it at the top level of an app workflow.

Each live view costs two WebGL contexts, so at most four Director nodes are
live at once. Bringing up a fifth returns the least recently used one to a
static preview card (its last playblast or viewport still) with a **LIVE
VIEW** button to bring it back; a node whose window is open or that is
recording is never retired. State, the semantic Director API and the external
Agent bridge work the same either way, and an upstream Extractor can adopt a
solve into a Director that is not live.

![OmniCam Director](assets/director-panel.png)

*Regenerate the screenshots against a running ComfyUI (real Director/Extractor/Monitor wiring, a real live preflight):*
```text
OMNICAM_LIVE_URL=http://127.0.0.1:8188 OMNICAM_LIVE_MATCH=live-docs-screens.spec.js \
  OMNICAM_LIVE_VIDEO=<a clip in ComfyUI/input> npm run test:live
```
*then copy `test-results/live-*.png` into `docs/assets/`. `npx playwright test tests/frontend/docs-screens.spec.js` regenerates the Director outliner/inspector close-ups from an isolated module mount instead, with no server required.*

**Inputs.** `width`, `height`, `fps`, `duration_seconds`, `render_mode`
(`solid`, `textured`, `wireframe`, `lit`: the viewport's view, which never
changes the recorded video), optional `image` / `video` (either media type) and `audio`, an
optional `scene_3d`, an optional upstream `solved_scene` (an OmniCam
Extractor connects here), and an optional `clip`: the language model of the
AGENT tab, from a `Load CLIP` node. `clip` is only loaded when you ask the Agent
for a preview, never during a normal render. `state_json`, `recording_path`,
`card_asset` and `agent_request` are fields the interface manages. `scene_edit`
is where ComfyUI's own Agent writes scene changes
([AGENT_INTEGRATION.md](AGENT_INTEGRATION.md)).

Live agents should discover `/majoor/omnicam/agent/v1/contract` and use the
Director's revision-checked transactions for edits. `state_json` is serialized
`OMNICAM_EDITOR_STATE` v1; replacing that string is a whole-document operation,
not a substitute for live query/Preview/Apply. See [Agent integration](AGENT_INTEGRATION.md).

`scene_3d` is a **UI interoperability bridge**, not a serialized MotionScene 3D
data contract. The backend `execute()` does not consume it; the frontend
inspects the connected upstream node and reads a mesh path from a set of
common widget names (`model_file`, `model`, `file`, `filename`, `filepath`,
`mesh`, `scene`, `3d_file`). A 3D node that names its path field differently
will not be detected. Treat this as a best-effort convenience for loading a
proxy mesh into the viewport, not a stable structured input.

**Outputs**, in schema order:

| Output | Type | Meaning |
|---|---|---|
| `motion_scene` | `OMNICAM_MOTION_SCENE` | cameras, objects, motion layers, cuts and authoring timeline |
| `playblast_video` | `VIDEO` | the recorded model-control playblast, or the connected clip |
| `audio` | `AUDIO` | associated audio |

The Director does not emit camera-only, shot-collection or decoded-frame
compatibility outputs. Cuts and all authored cameras remain inside MotionScene;
the playblast stays a single first-class conditioning artifact.

### Playblast contract

Both WebCodecs and MediaRecorder capture exactly `duration_frames` at the
authored fps and current playblast resolution. Capture mode suppresses
selection outlines, gizmos, Motion Track overlays and other editor chrome while
retaining intentional scene content such as cards and objects.

After a successful managed upload, `MotionScene.metadata.playblast` records the
encoder, MIME type, fps, frame count, exact duration, dimensions, aspect ratio,
timing drift, clean-capture flag and resolved edit cuts. Monitor also inspects
the connected ComfyUI `VIDEO` through `get_dimensions`, `get_frame_rate`,
`get_frame_count` and `get_duration`; file-backed videos provide these facts
without decoding their image tensors.

**View and video are separate.** The viewport's *View* (Solid, Textured,
Wireframe, Lit) is only how you work. The *Video* menu chooses what a playblast
records, always through the playblast camera:

| Video | Records | Use it for |
|---|---|---|
| Grey layout (default) | neutral grey volumes with soft shadows; no texture, grid, label or text | reference-video models, LTX Layout to Render |
| Depth | near is white, one range for the whole shot so it never pulses | depth ControlNet, VACE, Fun Control, LTX Union Control |
| Contours | white lines on black, drawn from the geometry | canny control inputs |
| Lit render | your materials and lights | a reference whose look must be copied too |
| Normals | surface directions | normal ControlNet |

*Model preview* shows exactly the image that will be recorded; `Esc` leaves it.
*Record depth cues*, in the View menu, adds points and a floor grid to a grey
layout or lit render whose scene is nearly empty. Depth, Contours and Normals
need WebGL: without it the recording fails instead of producing a wrong map.

Workflows saved with the former modes are converted when opened. `omni_ref`,
`card_grid`, `grid` and `point_field` become the Lit view and record a grey
layout, `graybox` becomes Solid, `beauty` keeps recording a lit render, and
`depth_rich` turns the depth cues on. An existing playblast is not marked
outdated by the conversion.

**Stills.** `Scene → Stills` always renders through the camera:

- *Storyboard Sheet* downloads one PNG with the frames of each shot, their
  timing and lens, and a top-down plan of the camera path.
- *First & Last Frames* saves two PNGs to ComfyUI's `input` folder, ready for
  `Load Image` and a first/last-frame video model.

**Interface density.** The `View → Interface` selector (Basic / Animation /
Advanced) is progressive disclosure of one layout, not three layouts. New
Director panels open in the Animation density, Perspective view, Simple
navigation profile, with the radar mini-map enabled. The full authoring overview
is in [USER_GUIDE.md](USER_GUIDE.md); keyboard and viewport controls are in
[SHORTCUTS.md](SHORTCUTS.md).

### Draw Camera Path

Use **Draw Camera Path** in the viewport tool rail to sketch a camera move. The
stroke is laid on a plane chosen from the current editor view at pointer-down:

| View | Draw plane | Stroke controls |
| --- | --- | --- |
| Top / Bottom | horizontal, at the source height | X and Z (ground track) |
| Front / Back | Z fixed | X and **height (Y)** |
| Left / Right | X fixed | height (Y) and Z |
| Perspective / Iso | the view-facing plane through the source position | free 2D on screen |

A fresh draw from the shot-camera view (or perspective/iso) drops to Top; an
axis view you already picked is kept. OmniCam distributes the resulting keys
across the active Playback Range and creates a new animated camera.

- LMB drag: draw and commit the path.
- RMB or Escape: cancel without changing the scene.
- MMB / Maya Alt navigation remains available while the tool is armed.
- The generated camera follows the path by default (3D tangent aim; top/bottom
  keep the source camera's pitch).
- Use the existing **Look At** control to track a scene object. Clearing Look At
  restores the original tangent-based Follow Path orientation.
- On commit, the resulting keys are run through the same smoothing filter as
  the Shot panel's manual **Smooth** action, so raw mouse jitter never
  survives into the committed keyframes; the stroke's start and end are
  anchors and stay exactly where drawn.

The freehand stroke itself is editor-only and is never serialized or recorded
into a playblast; only committed camera keyframes become Director state.

#### Continuing a path

**Continue Camera Path** (the arrow button beside the pencil) starts a new
stroke from the active camera's **last keyframe** and appends the sampled keys
to that same track — no new camera. The join is continuous, and the timeline's
`duration_frames` / Playback Range end are pushed out if the new segment needs
the room.

#### Selecting and multi-selecting keys

Click a keyframe's control dot to select only it. `Shift`+click a second key
to add it to the selection (click it again with `Shift` held to remove it); a
plain click on any key replaces the whole selection with just that one. The
gizmo attaches wherever the selection currently is:

- **One key** – the gizmo sits on that key and offers **Move** only (a lone
  point has no extent to rotate or scale).
- **Two or more keys** – the gizmo sits at the selection's centroid and
  offers **Move / Scale / Rotate**, exactly like the whole-path gizmo below
  but scoped to the selected keys; every other key on the path stays put.

#### Transforming the whole path

Select a camera's entire path as one transform target — from its right-click
menu (**Select whole path**), the Outliner row action, or by clicking the path
**line** (not a key) in an editor view. The transform gizmo then sits at the
path centroid:

- **Move** – offsets every keyframe position and target by the drag (spatial
  snapping applies).
- **Scale** – per-axis or uniform about the centroid: resize a move without
  redrawing it.
- **Rotate** – euler about the centroid; targets rotate with the positions so
  the move stays rigid.

With a path selected, `T` / `R` / `S` pick the gizmo mode and the arrow keys
(`PageUp` / `PageDown` for height) nudge the whole path by one grid step. A
drag is one undo step (one point, several points, or the whole path).

The single-point, multi-point, whole-path and target-editing gizmos above are
all the same real Three.js `TransformControls` handle that moves/rotates/
scales objects and cameras elsewhere in the viewport — dragging one axis, the
World/Local space toggle, and holding `Ctrl`/`Cmd` to snap all behave exactly
the same way regardless of what is currently attached.

#### Inserting and deleting keys

Double-click anywhere on a camera's path **line** to insert a new keyframe
there, sampled from the curve at that point — the path's on-screen shape does
not visibly jump when a Bézier segment gains a point this way. To remove
keys, select one or more (see above) and press `Delete` / `Backspace`, or use
**Delete key** / **Delete N keys** from the keyframe's right-click menu. Both
insert and delete are a single undo step; a camera track is never left with
zero keyframes.

#### Reshaping the curve after drawing

Every keyframe of the active camera is an editable spatial control point, drawn
as an enlarged light dot (distinct from its camera's coloured path line). Select
one and two cyan tangent handles appear:

- Drag a control dot to move the waypoint in 3D (view-facing plane), or use the
  translate gizmo for axis-locked moves.
- Drag a cyan handle knob to bend the path through that key. The move updates
  live and is stored on the keyframe's Bézier tangents — no redraw needed.
- Right-click a keyframe dot → **Handle Type**:
  - **Auto Smooth** – tangents follow the neighbouring keys automatically.
  - **Aligned** – the two handles stay opposite; lengths are independent.
  - **Free** – the incoming and outgoing handles move independently (broken).
  - **Corner** – short handles pointed straight at the neighbours: a sharp turn.

Handle edits round-trip through save and undo like any other keyframe change.

#### Position and Target editing

A single selected key can edit either its own position or the look-at point
it aims at. Right-click the key → **Path Component** → **Position** (default)
or **Target** to switch what the gizmo moves; the same submenu shows which
one is currently active. Target editing moves that key's `camera.target` only
— every other key, and that key's own position, are untouched.

If the active camera has **Look At** pointed at a scene object, its targets
are computed from that constraint on every frame and are not stored per key,
so **Target** is disabled in the submenu (with an explanation) and no gizmo
attaches to a look-at-driven target: there is nothing safe to drag, since the
constraint would recompute over it on the very next frame. Clear Look At
first to hand-key targets again.

#### Timing Weight and Redistribute Timing

Selecting a camera path key shows its usual FOV/Roll/Position/Target fields in
the **Shot** Inspector tab, plus a **Timing Weight** field (`0.1`–`10`,
default `1.0`). Timing Weight is an authoring preference, not a playback
speed — actual timing always comes from each key's `frame`.

**Redistribute Timing** reflows the active camera's own keys across their
current first/last frame: each segment's share of the range is its spatial
distance times the average of its two keys' Timing Weights, so a heavier
weight around a key slows the segments on either side of it. First and last
frame never move; the action refuses cleanly (with a status message) if the
range has fewer integer frame slots than keys. One redistribute is one undo
step, and an untouched key keeps no `timing` data in the saved workflow.

#### Camera Path Diagnostics

The Shot Inspector tab shows a compact, read-only diagnostics list under the
Timing controls whenever the active camera has 2+ keys: `⚠ Speed spike
F48–F52`, `Camera barely moves from F0 to F48`, `Sharp direction change at
F60 (142°)`, keys placed only one frame apart, an orbit that almost but does
not close, and a key passing near an object's proxy radius. Diagnostics are
purely derived from the current path (`analyzeCameraPath()` in
`web-src/director/camera-path-diagnostics.js`) and are recomputed on every
Inspector refresh — nothing here ever mutates a keyframe automatically. The
existing per-camera **Speed Heatmap** viewport overlay (color-codes each path
segment by the same derived speed) is a separate, pre-existing toggle and is
unaffected by this list.

#### Camera Path Presets

The compass button in the viewport tool rail (beside Draw/Continue Camera
Path) opens a compact **Camera Path Preset** picker — one dialog listing
every preset, not a button per preset: `Static`, `Dolly In/Out`, `Truck
Left/Right`, `Pedestal Up/Down`, `Crane Up/Down`, `Arc Left/Right`, `Orbit`,
and `Spiral`. Picking one generates an ordinary camera path across the active
camera's current Playback Range, replacing its existing keys in one undo
step. The result is plain camera keyframes — reshape it afterward with the
same point/curve/Timing Weight tools as a hand-drawn path. Presets are
model-independent: they never encode MiniMax H3, Wan, or LTX-specific
motion — that compilation stays in Monitor profiles.

### Shot Size

`Cameras → Shot Size` moves the camera along its current direction until the
subject fills the frame as an extreme close-up, close-up, medium close-up,
medium, cowboy, full, wide or extreme wide shot. The subject is the selected
object, or the scene's subject when none is selected. People are framed by body
parts (a medium shot stops at the waist), other objects by their height. The
lens is not changed.

### 3D Scene Primitives

The Director provides instant staging primitives via the Outliner quick-bar, toolbar, and viewport context menus:

- **Card (`card`)**: Flat billboard polygon oriented upright to host reference images, cards, or video textures.
- **Cube (`cube`)**: 1m³ reference bounding box for volumetric blocking.
- **Sphere (`sphere`)**: 1m diameter sphere for curved volume framing.
- **Cylinder (`cylinder`)**: 1m diameter, 2m high cylinder for vertical pillars and rotational staging.
- **Torus (`torus`)**: Toroidal ring primitive (1m radius, 0.25m tube) for circular trajectories and orientation markers.
- **Human (`human`)**: Authentic procedural **low-poly 3D human mannequin** (faceted head, neck, torso, pelvis, relaxed A-pose arms, and legs), grounded at $y = 0$ on the floor plane to provide accurate human scale cues.
- **Null (`null`)**: Empty 3D transform pivot for grouping, camera target rigging, or hierarchy anchors.
- *(Legacy `ground` objects remain fully supported and backward-compatible with older saved workflows).*

All primitives support full transform controls (Translate, Rotate, Scale), parenting hierarchies, visibility toggling, locking, wireframe overlay, and neutral/textured playblast rendering.

### Graph Editor and Keyframe Curves

The lower deck houses an animation curve editor and dope sheet for fine-grained trajectory control:

- **12 Interpolation Modes**: `Ease`, `Smooth`, `Bezier`, `Linear`, `Ease In`, `Ease Out`, `Hold`, `Sine`, `Cubic`, `Quintic`, `Expo`, and `Back`.
- **6 Bézier Tangent Modes**: `Auto`, `Clamped`, `Vector`, `Free`, `Aligned`, and `Flat`.
- **Dynamic Coordinate Scaling**: The canvas dynamically measures its container height (`clientHeight`), preserving exact curve aspect ratios and preventing vertical stretching across any panel dimension.
- **Visual Tangent Handles**: Direct manipulation of curve velocity and acceleration with draggable tangent handles in both graph editor and 3D spatial viewport curves.

### Layout Splitters and Panel Ergonomics

- **Side Panel Width (`side-resize`)**: Drag the vertical divider between viewport and inspector (200px–640px).
- **Graph Editor Height (`graph-resize`)**: Drag the horizontal divider between timeline and graph editor (140px–720px).
- **Outliner Height (`outliner-resize`)** & **Preview Width (`preview-resize`)**: Fully adjustable panels with keyboard support (`role="separator"`, arrow keys, `Home` / double-click reset) and workflow state persistence.
- **Quick-Reset (`⟲`) & Scrubbing**: Drag axis labels to scrub coordinates; click `⟲` to reset any transform channel back to default.

### Viewport HUD & Tool Rail Controls

- **Camera HUD & OSD**: Live lens focal length (`35mm`), FOV (`54.4°`), distance to subject, and a **Camera Lock toggle (`🔒`)** that prevents accidental navigation moves when framing in Camera View.
- **Coordinate Space & Snapping**: Direct 1-click **World / Local (`W`/`L`)** toggle and **Snapping (`OFF`/`GRID`)** toggle on the vertical tool rail.
- **Transform gizmo**: `T` (Select/Translate) / `R` (Rotate) / `S` (Scale) drive a real Three.js `TransformControls` handle for whatever is currently selected — an object, the active camera, its look-at target, or a camera-path key/selection/whole path (see Draw Camera Path above). Each target type only offers the modes that make sense for it: a camera cannot be scaled, and a bare look-at point or lone path key cannot rotate or scale either.
- **Quick Overlays Cluster & View Select**: Instant toggles for Grid, Gizmos, Guides, Safe Areas, Radar, and the View (`Solid`, `Textured`, `Wireframe`, `Lit`) in the viewport header corner.
- **Fullscreen Floating Transport**: Minimalist playback, timecode, and keyframe controls during fullscreen presentation mode.
- **Outliner Isolate**: Alt-click an object's eye icon to isolate it in the viewport.
- **Sensor / Gate Presets**: Film & digital camera sensor presets in the Inspector (Full Frame 35mm, Super 35, Micro 4/3, 16:9 Digital Cinema, Mobile 9:16).

### Motion Tracks

> **Experimental.** This authoring surface is labelled `EXPERIMENTAL` in the
> panel. The layer model, source kinds and the compiled `motion_layers`
> representation may still change before a stable release; camera authoring and
> the playblast are not affected.

The Camera View toolbar provides `Select`, `Track`, `Anchor`, `Project` and
`Erase`. Track draws a sparse normalized screen path over the current playback
range; Anchor creates a held screen point; Project binds a point to the selected
object or a world point. Camera Field presets add Balanced, Foreground, Subject,
Ground Parallax or Depth Layers sources.

Motion layers appear in the Outliner and as aligned timeline rows. Their keys
support linear, smooth and hold interpolation, explicit visibility and retiming
to the playback range. The authored layers serialize in `state_json` and compile
into `OMNICAM_MOTION_SCENE`. Their editor overlay is excluded from playblast
capture.

### Unified asset library and characters

The left panel carries **SCENE** and **ASSETS** tabs. The ASSETS tab is a
filtered thumbnail grid over one semantic catalog — characters, props,
environments, vehicles — merged from a writable user catalog, the read-only
blockout library and the built-in kit (`user > legacy > default`). Assets live
under `<ComfyUI input>/omnicam/library/`; the catalog is metadata only.

* **Sets** place a furnished room, a street, a park or another whole scene as one
  group, in one undo step. Catalog models are placed at their real size (1 unit =
  1 m). See [ASSET_LIBRARY.md](ASSET_LIBRARY.md).
* **Instantiate** (double-click / *Add to scene*) runs through the Semantic
  Director API (`asset.instantiate`), so it is deterministic and one undo step.
* **Characters** stay `type: "glb"` with additive `asset_kind` / `asset_id` /
  `character`. A rig maps any Mixamo / generic-GLTF rig to
  `OMNICAM_HUMANOID_V1` (22 canonical joints); the mapping is owned by the
  catalog row, never the scene object. An incomplete map = a normal model, no
  `RIGGED` badge.
* **FK Pose editor** — canonical-joint overlay, per-joint X/Y/Z rotation,
  source-independent presets, custom-pose save. **Motion clips** —
  timeline-driven mixer time, `speed [0.05, 8.0]`, loop, frame window, *Bake
  current frame to pose*. Pose editing and an active clip are mutually
  exclusive.
* **Tags** (machine semantics) and **Labels** (visible viewport annotations,
  `Off / Selected / All`) are separate from `name`. Labels are editor-only and
  stay out of the playblast unless **Burn labels / annotations into the
  playblast** (Display menu) is on.

New scene-object fields (`asset_id`, `asset_kind`, `tags`, `annotation`,
`character`) are additive: old workflows load unchanged and no MotionScene
version bump is required. Routes, limits and the Semantic API are in
[docs/ASSET_LIBRARY.md](ASSET_LIBRARY.md) and [docs/CHARACTERS.md](CHARACTERS.md).

### Upstream `solved_scene` import

The Director's optional `solved_scene` input selects the scene's playblast
camera and imports it by fingerprint
(`extractor_fingerprint`):

- no cable → the Director's local state;
- fingerprint already imported → the local state, **including your edits**;
- unknown fingerprint → the upstream camera motion, re-hosted in the Director's
  scene and render context.

Resolution, render mode, objects, constraints and scene metadata always stay
with the Director. Disconnect the cable to freeze the imported trajectory.

The input is called `solved_scene` rather than `motion_scene` because only
that one camera is imported: motion layers, objects, cuts and other cameras
on the upstream scene are not merged.

---

## OmniCam Extractor — `MajoorOmniCamExtractor`

![OmniCam Extractor](assets/extractor-panel.png)

Estimates a **relative** 6DoF camera trajectory from one continuous video shot
and wraps that internal camera solve in a canonical one-camera MotionScene.

The source viewer, timeline and 3D track viewer are mounted directly on the
node itself, on the ComfyUI canvas — no open button, no separate window.
Running TRACK / Reconstruct keeps progressing whether or not the node is
scrolled into view; the solved result is cached when it finishes. Deleting
the node does cancel a running solve.

**Inputs.**

| Input | Default | Role |
|---|---|---|
| `video` | — | one continuous shot, `VIDEO` or `IMAGE` batch; a hard cut is reported, never stitched |
| `geometry_model` | — | Scene Reconstruct only: `Load MoGe Model` or `Load Depth Anything 3` |
| `sam3_model`, `sam3_clip` | — | Blockout, Hybrid and Scan only: MODEL and CLIP of a `Load Checkpoint` holding SAM3 |
| `method` | `auto` | `auto` prefers pycolmap, then OpenCV/SIFT, taking the first installed; `pycolmap` or `opencv_sift` force one |
| `lens_mode` | `auto` | `auto`, `fov` or `focal_mm` |
| `fov_degrees` | `53.0` | vertical FOV, used when `lens_mode=fov` |
| `focal_length_mm` | `24.0` | focal length, used when `lens_mode=focal_mm` |
| `sensor_width_mm` | `36.0` | sensor width, used when `lens_mode=focal_mm` |
| `max_dimension` | `840` | solver long edge; never upscales |
| `frame_step` | `1` | sampling stride; keys keep the **source** frame numbers |
| `normalize_origin` | `True` | places frame 0 at the origin with identity orientation |
| `motion_scale` | `1.0` | sizes the relative translation for your scene; never touches rotation |
| `position_smoothing` | `0.15` | centred, so it adds no temporal lag; `0` = raw solve |
| `rotation_smoothing` | `0.10` | weighted quaternion mean after sign-continuity |
| `horizon_stabilization` | `0.0` | per-pose residual roll damping after global alignment; `0` preserves solved roll, `1` fully levels canonical roll |
| `simplify_keys` | `True` | key reduction that accounts for position **and** orientation |
| `position_tolerance` | `0.01` | allowed position error; `0` = lossless |
| `rotation_tolerance_deg` | `0.25` | allowed angular error; `0` = lossless |

**Outputs.** `motion_scene` (canonical `OMNICAM_MOTION_SCENE` with one extracted
camera), `solver_coverage` (the share of sampled frames that produced a pose — not a
physical accuracy), and `report` (human-readable: backend, keys, lens, warnings).

The solver and refinement stages still operate on the internal schema-v1
`OmniCamTrack`; only the node boundary exposes MotionScene.

**V1 limits.** No metric scale, no animated zoom, no lens distortion, no
rolling shutter, no multi-shot solve, no object or body capture.

### Matchmove panel

The node carries a matchmove panel. `▶ TRACK` **queues a partial ComfyUI
execution** ending at `MajoorOmniCamExtractor`: required upstream nodes (a
Load Video, say) run, the Extractor solves, and downstream
Director / Monitor / video generation are **not** executed. ComfyUI owns
queue admission, ordering, cancellation and high-level progress.

```text
▶ TRACK     queue a partial solve now
■ STOP      cancel the ComfyUI job (pending → dequeued, running → interrupted)
```

Display states:

```text
IDLE → QUEUED → PREPARING → TRACKING → SOLVING → FINALIZING → COMPLETED
any active state → CANCELLING → CANCELLED
any active state → FAILED
```

STOP cancels the actual ComfyUI job. A running solve is interrupted
cooperatively — the solver is asked between safe frames. A `CANCELLED` or
`FAILED` solve never produces a final track and `APPLY REFINED` stays disabled.
A busy GPU simply means the solve sits in the queue as `QUEUED`.

While it runs the panel shows two tabs:

| Tab | Shows |
|---|---|
| `VIDEO` | the managed footage the solver reads, with live solver points overlaid as it tracks |
| `TRACK 3D` | the solved trajectory, read-only: orbit / pan / zoom, Fit, Top/Front/Side |

OpenCV streams a bounded transient 3D path while it tracks. pycolmap publishes
its trajectory only once its reconstruction completes; the panel shows `SOLVING`
meanwhile.

### Sources accepted without Run

| Source | Interactive |
|---|---|
| a connected native `Load Video` | yes |
| a file chosen through `Choose Video` | yes |
| an in-memory `VIDEO` / `IMAGE` batch, before its first execution | no — the reason is shown |
| a runtime `VIDEO` after a normal Extractor execution | yes — via a managed `[temp]` copy |
| an unknown third-party `VIDEO` node, after the Extractor materialises it | yes — via a `[temp]` reference |

Third-party widget names are never guessed. The panel never silently queues the
graph. During a normal execution, a source that is not already a managed file
is encoded below `temp/omnicam/extractor_runtime/` with a UUID name; the UI
envelope carries only the annotated reference, never an absolute path.

### No-run routes

```text
POST   /majoor/omnicam/extractor/source
POST   /majoor/omnicam/extractor/frame
POST   /majoor/omnicam/extractor/refine
POST   /majoor/omnicam/upload_extractor_source
```

None of these queue a prompt, start a job, or touch the GPU. TRACK and Scene
Reconstruction Start run through ComfyUI's native partial queue instead (they
enqueue a partial execution ending at `MajoorOmniCamExtractor`).

`/extractor/refine` takes the immutable raw solve the queued Extractor emitted
plus the current cleanup settings and returns a freshly refined track --
`build_refined_track` only, so dragging a slider updates the track without
re-running TRACK. Bounded to 4 MiB; a solve too large to fit is refined by
pressing TRACK again with the settings you want.

`/extractor/source` measures a source without starting anything: the panel
needs the frame rate and count before the first solve, or its scrubber has no
range. WebSocket events
`majoor.omnicam.extractor.{job,progress,pose,quality,features,completed,failed}`
are rate-limited to ~10 Hz **per channel**. The WebSocket is transport, not
state: `GET /jobs/{id}` stays the source of truth after a disconnect.

`/extractor/frame` is a read-only, managed-source JPEG preview route. The
panel uses native browser video first; only an unsupported or undecodable
container switches to this per-frame fallback, so the source scrubber remains
usable without changing what the solver reads.

### Track timeline and inspection

The read-only timeline has four visible rows: **Solve Health**, **Camera**,
**Look At**, and **Roll**. Camera, Look At, and Roll show a diamond only when
that channel changes; FOV remains in the canonical camera data and Current
Frame details, but is not a timeline lane. Solve Health combines tracker
quality (coverage and inliers) with the motion grade: each rendered pixel uses
the worse state, shown as green, orange, red, or grey when unknown. Clicking an
anomaly jumps the shared source/video/3D frame clock to that frame.

The Current Frame diagnostics distinguish **Solve state** from **Motion grade**
and show only measured values: coverage, inliers, speed, angular speed,
acceleration, jerk, and framing loss where available. Anomalies use structured
severity (`WARN` or `ERROR`), the observed metric, a recommended compatible
refinement action, and inclusive `start_frame`/`end_frame` ranges. Adjacent
failures of one kind are shown as one review range; choosing an action applies
it across that range without mutating the raw solve.

The 3D tab has two read-only inspection modes. **SCENE** uses orbit controls to
inspect the recovered path and current frustum. **CAMERA** renders the solved
pose and FOV at the selected source frame; scene-orbit preset controls are
disabled there. When the solver reconstructs map geometry (pycolmap), the finished
job may include a bounded optional landmark cloud (at most 8,000 finite points).
Its absence never affects a completed solve.

The timeline edits nothing: the Extractor corrects through Refine, and a second
editable timeline would silently disagree with the first.

### Non-destructive refinement

The raw solve is **immutable**. Every control re-derives a track from it, with
no video decode and no solver:

```text
raw → spike actions → trim → origin → global alignment
    → scale → quaternion continuity → smoothing → key reduction → track
```

Alignment is **global**: one pitch/yaw/roll offset for the whole solve, never
per key. Spike detection uses median and MAD, so a camera that is simply moving
fast is not flagged. `RESET` returns to the raw solve exactly. The re-derive
runs through `POST /majoor/omnicam/extractor/refine` in the same session as the
solve; after a workflow reload the refined track is restored from the node's
serialized cache and a fresh TRACK re-enables live refinement.

`APPLY REFINED` writes the result into the node's serialized state and notifies
the connected Director. Changing a control afterwards marks the result
`OUTDATED` until the next apply; the Director is never overwritten while you
experiment.

### Backends

pycolmap ([colmap/pycolmap](https://github.com/colmap/pycolmap), BSD-3-Clause)
and OpenCV/SIFT are both **optional** and lazily imported: OmniCam loads
normally with neither. `auto` tries them in that order and takes the first one
installed. They are classical solvers: neither needs a model or a GPU.
OmniCam never runs `pip install` at runtime and redistributes no third-party
solver code.

pycolmap runs incremental Structure-from-Motion rather than OpenCV's
frame-to-frame visual odometry: it extracts and matches features globally,
then registers frames one at a time against a shared point cloud with bundle
adjustment. That is more expensive per frame, but it does not zero out
translation on a low-parallax or rotation-only segment the way essential-matrix
VO does -- see OpenCV/SIFT's own module docstring for that limitation. A hard
cut in the footage can come back as more than one disconnected reconstruction;
only the largest is used, and it is reported as a warning rather than silently
bridged. `pip install pycolmap` is the entire installation: it
ships prebuilt Windows wheels with no CUDA extension to compile.

### Scene Reconstruction Mode

Extractor features two operating modes:
- **Camera Track** (`extract_mode: "camera_track"`, default): recovers relative 6DoF camera motion from continuous video footage.
- **Scene Reconstruct** (`extract_mode: "scene_reconstruct"`): recovers a 3D proxy scene (mesh, hold camera, and ground/wall planes) from a single still reference image.

In Scene Reconstruct mode the panel's `Start` queues the same partial
execution as TRACK (`extract_mode: "scene_reconstruct"`), ending at the
Extractor; downstream Director / Monitor / video generation are not executed.
The reconstructed scene returns through the Extractor's result envelope and is
routed back into the panel for preview and Director adoption.
**OPEN IN DIRECTOR** immediately refreshes an already-open inline or expanded
Director editor; if its editor is closed, the adopted scene is preserved and
shown the next time it opens.

#### Result modes

Scene Reconstruct produces one of four result shapes (`recon_mode`):

- **Depth Mesh**: the visible-surface depth mesh, kept as a reference proxy.
- **Blockout**: the geometry model (depth evidence) + native ComfyUI SAM3.1 (semantic instance masks) → deterministically fitted **closed** MotionScene primitives plus a correctly oriented room shell. A 90° Director orbit no longer opens holes in the blocking objects because they are closed volumes, not a 2.5D surface.
- **Hybrid**: the Blockout primitives *and* an independently toggleable dense reference mesh.
- **Scan**: Depth Anything 3 multi-view / video scene blocking with cross-view-fused closed primitives. `recon_source_mode` chooses the camera treatment: `video_scan` compiles the sampled poses into one read-only **Scan Camera** trajectory track (keyframes at the source-frame indices); `multi_view` (an unordered image set) inserts only the anchor source camera and keeps the other poses in `scan_evidence.json`. Scan view counts follow the quality preset — Fast 12 geometry / 3 segmentation views, Balanced 24 / 6, High 48 / 10 (`custom` uses the explicit `recon_scan_max_views` / `recon_scan_segmentation_views` fields).

#### Models

The Extractor loads no model itself: connect the native ComfyUI loader nodes.
The inputs are lazy, so only what the selected mode uses is loaded, and
ComfyUI decides when to unload it.

- **`geometry_model`**: `Load MoGe Model` or `Load Depth Anything 3`, files in `ComfyUI/models/geometry_estimation/`. **Scan** needs Depth Anything 3 **Small or Base**: MoGe reads a single view, and the Mono and Metric variants do not estimate cameras.
- **`sam3_model`** and **`sam3_clip`**: both outputs of one `Load Checkpoint` node holding SAM3 / SAM3.1 (e.g. `sam3.1_multiplex_fp16.safetensors`). Required by Blockout, Hybrid and Scan, unused by Depth Mesh.
- A missing connection stops the run and names the node to add; the requested mode is never silently changed.
- **Asset library** (`recon_blockout_assets`: `off` / `proxy` / `replace`): swap each fitted box for a GLB model of the same class, scaled to the box. The built-in kit covers common classes; an installed library takes precedence (23 CC0 Kenney props with `--download`). `proxy` adds the prop beside the box; `replace` hides the box. To install that library, run `scripts/fetch_blockout_library.py` — see [BLOCKOUT_ASSET_LIBRARY.md](BLOCKOUT_ASSET_LIBRARY.md). A class with no model keeps its box; an invalid library fails with `RECON_ASSET_LIBRARY_INVALID`. `recon_asset_library_path` names a sub-folder of `input/majoor_omnicam/blockout_library/` holding your own library; paths outside it are refused.
- **Discarding results**: **✕ DISCARD** (reconstruction actions row) throws away just the current result — it deletes that reconstruction's `<fingerprint>/` cache folder so the next identical run recomputes, and leaves the camera track and every other cached reconstruction alone. The **Clear Cache** trash icon (in the mode bar, next to the Camera Track / Scene Reconstruct tabs) is the wider reset: it wipes the whole reconstruction disk cache *and* this node's cached camera track. Neither touches loaded models: ComfyUI manages those.
- **Semantic labels & phantom detections**: SAM3 is open-vocabulary and will force a match for *every* requested label — asking it for `counter` or `cabinet` on a night street scene hands back a shopfront at score ~0.7. The default label set (`recon_semantic_labels` empty) is therefore a small, scene-agnostic list of layout anchors and large occluders that read reliably indoors *and* outdoors (`person`, `car`, `truck`, `bicycle`, `motorcycle`, `chair`, `sofa`, `table`, `bed`, `door`, `window`, `television`, `plant`, `building`, `tree`). For a specific scene, set `recon_semantic_labels` explicitly (e.g. `car, person, building, window, door` for an exterior) — this is the precise lever for eliminating hallucinated props. `recon_sam3_threshold` (default `0.60`) is the coarse lever: raise it to drop low-score phantoms, lower it if real objects are being missed. In `recon_blockout_assets: proxy` / `replace`, a detection must additionally clear a higher confidence bar (`0.55`) before it is promoted from a plain grey box to a fully modelled GLB prop.

#### Reconstruction Controls & Quality Presets

| Quality Preset | Resolution | Triangle Budget | Use Case |
|---|---|---|---|
| `fast` | 360 px | 32,000 | Fast preview and coarse blocking |
| `balanced` | 512 px | 64,000 | Default setting; good surface detail |
| `high` | 720 px | 120,000 | Detailed proxy geometry and contours |

Options:
- **Ground Plane** (default on): Runs seeded deterministic RANSAC on the estimated point cloud to identify the dominant ground surface and generate a ground proxy plane.
- **Wall Planes** (default off): Identifies vertical surface planes and emits bounded proxy boxes.
- **Source Texture** (default on): Projects and bakes the input image UV texture onto the exported proxy GLB mesh.

#### Reconstruction execution & routes

Scene Reconstruct itself is queue-only: the panel writes the reconstruction
widgets and queues the same partial Extractor execution used by Camera Track.
There is no `/reconstruction/jobs` execution API.

The remaining reconstruction HTTP surface is cache-only:

```text
DELETE /majoor/omnicam/reconstruction/cache
DELETE /majoor/omnicam/reconstruction/cache/{fingerprint}
```

Progress and cancellation for an active reconstruction belong to the
queued Extractor execution. The result returns through the Extractor result
envelope and is then adopted by the reconstruction panel / Director.

#### Output & MotionScene Additive Contract

Scene reconstruction compiles into a canonical `OMNICAM_MOTION_SCENE` v1 document:
- **`MotionScene.version` is unchanged (1)**: Full backward and forward compatibility.
- Environment mesh is saved as a managed GLB asset below `ComfyUI/input/majoor_omnicam/reconstruction/<fingerprint>/environment.glb`.
- Reconstructed objects carry additive metadata under `object.reconstruction`:
  - `provider`: provider identifier (e.g. `"comfy_moge"`).
  - `provider_version`: provider version string.
  - `role`: `"environment"`, `"ground"`, or `"wall"`.
  - `source_kind`: `"image"`.
  - `confidence`: float in `[0.0, 1.0]` (computed from inlier ratio, orientation, coverage).
  - `quality_preset`: `"fast"`, `"balanced"`, or `"high"`.
  - `fingerprint`: 16-character content-addressed digest.
  - `scale_mode`: `"relative"` or `"metric"`.
  - `normals_valid`: boolean indicating geometry normal validity.
- Objects start with `locked: true` to prevent accidental editing, with confidence badges rendered in Director.
- The scene includes a source hold camera at frame 0 matching the recovered FOV.

---

## OmniCam Monitor — `MajoorOmniCamMonitor`

![OmniCam Monitor](assets/monitor-panel.png)

> **Experimental** (`is_experimental=True`). The profile set, their output
> sockets and the capability-gate wording are still moving; no profile is
> real-model certified yet (see [CONFORMANCE.md](CONFORMANCE.md)).

The model compiler, and the single exit point from OmniCam into the rest of the
graph. Monitor takes a MotionScene and its playblast, resolves the timeline the
selected profile requires, compiles the scene into that model's representation,
and reports what survived.

Unlike Director, the full panel (reference viewer, target capabilities matrix,
preflight checklist, and prompt blocks) is mounted directly on the node
itself, on the ComfyUI canvas — no open button, no separate window. A
**Compiled Prompt** card at the top of the panel always shows the exact text
`final_prompt` will carry, with a Copy button — filled in the moment a Director
is connected and kept live as it's edited (via the same `compile_prompt()`
call the real execution uses, so the preview can never diverge from the
actual output), and updated again after every execution or blocked preflight.
Removing the node disposes it. On small screens, the node content scrolls so
the target settings remain accessible.

Monitor execution UI fields follow ComfyUI V3's list transport:
`target_profile`, `capabilities` and `final_prompt` are each a one-item list.
The live HTTP preflight and blocked-preflight event retain their
document-shaped fields; clients normalize both forms. Truncated video decodes
are rejected before profile compilation can use an incomplete frame batch.

Every profile is a **conditioning compiler, not a path-execution engine**: it
turns the authored (or extracted, or preset-generated) camera path into the
signal a specific downstream model actually accepts — a reference video, a
frame batch, a camera embedding, or a prompt. No profile, including either H3
profile, guarantees the generative model will reproduce the authored 3D
trajectory exactly; how closely the result tracks the path is a property of
the downstream model itself, not of OmniCam. This holds regardless of how the
path was authored — hand-drawn, edited point-by-point, generated from a
preset, or recovered by Extractor.

The watcher follows the **sockets**, not the upstream node class: any source of
`OMNICAM_MOTION_SCENE` is accepted — Director, Extractor or a third-party node.

**Inputs.**

| Input | Default | Role |
|---|---|---|
| `motion_scene` | — | the canonical scene to compile |
| `playblast_video` | optional | the shot the scene describes, `VIDEO` or `IMAGE` batch |
| `base_prompt` | empty | user intent, kept at the head of `final_prompt` |
| `target_profile` | `external_reference_video` | one of the fifteen profiles below |
| `target_width`, `target_height` | `832`, `480` | target frame size |
| `duration_seconds`, `target_fps` | `0` (auto), `0` (auto) | length and frame rate of the shot being compiled; `0` inherits `timeline.duration_seconds` / `timeline.authoring_fps` from the connected MotionScene (the Director's authored shot) |
| `guide_reference_index` | `1` | which `<Video N>` / `Video N` slot the OmniCam guide occupies on the target model; H3 accepts 1-3, Wan 3.0, MAGI-2 and Muse 1-5, Seedance 2.5 and HappyWan 1-10, out of range is reported at preflight |
| `guide_style` | `auto` | *Video for the model* in the panel: which video the prompt describes (`auto`, `clay`, `depth_map`, `edges`, `beauty_reference`, `normal_map`). `auto` uses the one the Director recorded (`metadata.playblast.guide_style`). Former values are converted |
| `reference_plan_json` | empty | advanced: a JSON array declaring references OmniCam does not own the media for (an identity image, an action video...), authored through the Monitor panel's Reference Role Matrix editor. Each entry compiles into its own role-first prompt block; overlapping, unresolved roles across declared references (including the OmniCam guide itself) surface as a non-blocking `role_conflict` check |

**Outputs**, in schema order: `final_prompt`, `reference_video`,
`reference_frames`, `camera_embedding`, `native_tracks`, `tracks_json`,
`target_width`, `target_height`, `target_length`, `h3edit_options`, `target_fps`.

`h3edit_options` carries the `H3EDIT_OPTIONS` payload for `h3_scene_coverage`
and is `None` for every other profile. `target_fps` is the resolved profile
frame rate (`24.0` for both H3 profiles).

Only the selected profile's outputs are computed; the rest are `None`. Which one
carries the payload is decided by the profile's **semantic**, not by its model.

### The fifteen profiles, by semantic

`external_reference_video` is the only permissive one: no upstream node
requirement, no frame grid, no fps conversion, and it never blocks on a missing
or unrecognized downstream. Every other profile is strict -- it encodes one
real model's contract, and a payload that contract cannot satisfy stops the
queue rather than reaching the model broken.

Every profile emits `final_prompt` (it is always the compiler's first output);
the table below only calls it out separately where a profile's *primary*
control signal is prompt text (`reference_video`/`prompt_options`
semantics). For the `camera_embedding`/`screen_tracks` profiles, the literal
motion is already fully carried by the embedding or `tracks_json` -- their
`final_prompt` stays a short, semantic addition to `base_prompt` (what the
move accomplishes, or the artist's authored action text), never a
restatement of the coordinates the control signal already encodes.

| Profile | Semantic | Output | Downstream |
|---|---|---|---|
| `external_reference_video` | `reference_video` | `reference_video` + `final_prompt` | any destination model's own reference-video input; no contract enforced |
| `wan_camera_native` | `camera_embedding` | `camera_embedding` | `WanCameraImageToVideo.camera_conditions`; real extrinsics and intrinsics, the highest-fidelity path; length 4n+1 |
| `wan_move_native` | `screen_tracks` | `native_tracks` | `WanMoveTrackToVideo.tracks`; `comfy_api.latest.io.Tracks`, i.e. `track_path` `[frames, tracks, 2]` and `track_visibility` `[frames, tracks]` |
| `wan_track_native` | `screen_tracks` | `tracks_json` | `WanTrackToVideo.tracks`; a 121-sample source grid resampled upstream to the generation length |
| `wanvideo_ati` | `screen_tracks` | `tracks_json` | `WanVideoATITracks.tracks` (WanVideoWrapper); fixed 121 samples |
| `ltx25_motion_track` | `screen_tracks` | `tracks_json` | `LTXVDrawTracks.tracks`, then IC-LoRA Motion Track; length 8n+1 |
| `h3_native` | `reference_video` | `reference_frames` + `final_prompt` | `MiniMaxH3ReferenceToVideo.ref_videos`; resampled to 24 fps, length 17n+5 |
| `h3_scene_coverage` | `prompt_options` | `final_prompt` + `h3edit_options` | `TextEncodeH3Edit.compiled_prompt` / `.options`; no playblast required; 24 fps, length 124/243/362 |
| `h3_api` | `reference_video` | `reference_video` + `final_prompt` | `MinimaxHailuo03ReferenceNode.reference_videos.video_N` |
| `seedance25_reference` | `reference_video` | `reference_video` + `final_prompt` | `ByteDance2ReferenceNodeV2.reference_videos.video_N`; role-first prompt, `task_type=reference`; guide duration >= 1.8s, output 4-30s |
| `happywan_reference` | `reference_video` | `reference_video` + `final_prompt` | `HappyWanReferenceToVideoApi.reference_videos.videoN`; 2-45 s, sides 240-4096 px, output 2-45 s; the prompt names the video `@VideoN` |
| `wan3_reference` | `reference_video` | `reference_video` + `final_prompt` | `Wan3ReferenceToVideoApi.reference_videos.videoN`; up to 15 s, and 30 s shared by reference and output; the prompt names the video `@VideoN` |
| `magi2_reference` | `reference_video` | `reference_video` + `final_prompt` | `Magi2ReferenceToVideoApi.reference_videos.video_N`; 2 s or more, trimmed at 30 s, output 4-30 s; the prompt names the video `@VideoN` |
| `muse_video` | `reference_video` | `reference_video` + `final_prompt` | `MetaMuseVideoEditApi.reference_videos.video_N`; 4-30 s at exactly 24 fps; 1280x720, 720x1280, 960x720, 720x960, 720x720 or 1680x720; the prompt names the video `@VideoN` |
| `ltx25_layout_to_render` | `reference_video` | `reference_video` + `final_prompt` | `LTXAddVideoICLoRAGuide.image` with the Layout to Render LoRA; 24 fps, length 8n+1, sides divisible by 64; `final_prompt` is `base_prompt` alone, and the look comes from a separate first frame |

The `model_video` check names the video each profile wants (grey layout for the
reference-video ones, `clay` only for LTX Layout to Render) and warns, without
blocking, when the playblast was recorded as another type. Camera and track
profiles do not send the playblast to the model. Limits a node would refuse
(duration, size, fps) block before the queue.

`h3_native`/`h3_api`/`h3_scene_coverage` render MiniMax's documented Ref2VA
six-section prompt (`subject_definitions`/`summary`/`retention_analysis`/
`detailed_description`/`overall_soundscape`/`non_diegetic_music`, in that
order); `overall_soundscape` defers to whatever audio direction is in
`base_prompt` rather than asserting one of its own. `seedance25_reference`
additionally appends a `Motion timeline` section segmented by the shot's own
camera phases, folding in the artist's authored action text where one
exists.

`h3_scene_coverage` compiles the selected MotionScene camera directly into a
complete H3 prompt (direction, completion, parallax and mapped timing
contracts) plus `H3EDIT_OPTIONS`, without sampling a playblast. It represents
one continuous, target-centric camera orbit/arc around a fixed subject:

```text
Use h3_scene_coverage when:
- one continuous target-centric orbit/arc;
- direct camera-plan compilation is preferred.

Use h3_native when:
- general 6DoF camera;
- moving target;
- significant roll/lens animation;
- cuts;
- scene-coverage preflight blocks the path.
```

A camera that drifts off-target, cuts, or moves through more than one full
turn is `BLOCKED` at preflight with a recommendation to use `h3_native`
instead -- the profile never silently simplifies an unrepresentable move.

### Timeline resolution

Trajectories are sampled on the shot's real frame times, `[0, (n-1)/fps]`, not
across its playing duration `[0, n/fps]`. A 5-frame shot at 5 fps runs
0, 0.2, 0.4, 0.6, 0.8 s — the last frame is at 0.8 s, not 1.0 s. Sampling across
the duration instead stretches every track by one frame, and a key authored
exactly at the end of the timeline lands one frame past the final image and is
never displayed, the same as in any NLE.

Profiles that pad to a fixed grid (ATI's 121 samples) or round the length up
(LTX, H3) still sample the *source shot's* span, so every generated frame lands
exactly on a grid sample.

### Preflight

Preflight is binding. Anything `BLOCKED` stops compilation rather than colouring
a panel. Four kinds of check, deliberately separate:

1. **Scene requirements** — a playblast camera that exists and is enabled, at
   least one enabled motion layer, a connected playblast where one is needed.
2. **The multi-shot gate** — a MotionScene can describe an edit. Profiles with
   `camera_embedding` or `screen_tracks` semantics carry one camera basis and
   are `BLOCKED` on an edit that cuts to a second camera, because the output
   would be wrong from the first cut and wrong *silently*. `reference_video`
   profiles accept it: the playblast already contains the cuts frame for frame.
   Their camera prompt is replaced by a neutral one, since no single trajectory
   describes the edit and a prompt claiming otherwise contradicts the video.
3. **Track encodability** — the JSON track formats mark every supplied point
   visible and zero-pad the tail, so they cannot express "appears later" or
   "disappears and returns". A layer hidden on the first sample is dropped; one
   with a visibility gap is cut there. Monitor names the affected layers instead
   of encoding less than you authored. Nothing encodable at all is `BLOCKED`.
4. **The downstream contract** — the capability registry checks the node the
   selected profile targets. `missing` and `incompatible` are `BLOCKED`,
   `detected_unverified` is a `WARNING`, `verified` passes. Only the selected
   profile is binding: a missing LTX install never blocks a Wan Camera compile.
   Outside a running ComfyUI there are no node mappings to read, and no check is
   emitted rather than a false failure.

Capability contracts are keyed by profile id — the same nine names used by the
backend, the routes, the frontend and the tests. Each is pinned to an upstream
ref and commit in `omnicam/adapters/registry.py`, and
`tests/fixtures/upstream_contracts/` records the exact source literals the
contract depends on, verified against the installed ComfyUI by
`tests/test_upstream_contract_fixtures.py`.

## Agent control

There is no Agent node and none is planned. Agent control belongs to
Director. Its AGENT tab uses the language model connected to the `clip` input
(see `docs/AGENT_INTEGRATION.md`); an external Agent process reaches the same `ui.directorApi`
transaction/query surface an interactive edit uses, through a loopback-only
broker described in `docs/AGENT_INTEGRATION.md`. Generic workflow discovery
and execution -- including of these three nodes -- remains the official Comfy
MCP's responsibility.

## Camera interchange

Export to `.glb` / `.gltf`, `.usda` and `.chan`; import from `.gltf`, `.glb`,
`.fbx`, `.chan` and OmniCam / Blender JSON. Written files land under
`output/omnicam/exports/`. Everything is baked one sample per frame:
OmniCam's ease / smooth / bezier / hold interpolation has no equivalent in
these formats, so writing only the keys would change the received curve. glTF
also carries the canonical track in `extras.omnicam`, which makes the round trip
back into OmniCam lossless. OBJ is not offered (no camera, no time, no FOV).
FBX is read but not written — export goes through glTF or USD, which reach the
same applications.

## Capabilities and compatibility

`ADAPTER_INFO` is the single registry. Runtime states: `missing`,
`detected_unverified`, `verified`, `incompatible`. Verification inspects the
sockets the installed classes expose; class presence alone never announces a
pinned version or a verified integration.

`omnicam/comfy_compat/api.py` is the single boundary for the ComfyUI V3 API. It
resolves each symbol (`IO`, `UI`, `ComfyAPI`, `ComfyExtension`, `InputImpl`,
`VideoComponents`) from the stable numbered API (`comfy_api.v0_0_2`) first and
falls back to `comfy_api.latest` per symbol, because `latest` is an
in-development target that can rename or drop a symbol between releases and the
stable module does not expose every symbol the same way (`VideoComponents` is
reached through `Types` there). The required V3 contract is `IO.Schema`,
`IO.Video`, `IO.WanCameraEmbedding`, and Node Replacement. The declared and
tested minimum is ComfyUI `0.31.0`, whose tagged `requirements.txt` pins
`comfyui-frontend-package==1.48.7` (intermediate `1.47.x` bumps appear in that
release's changelog but not in the shipped pin); both bounds in `pyproject.toml`
agree. CI blocks on `v0.31.0` and `v0.34.0`; `master` is a non-blocking canary. A separate weekly, non-blocking contract canary checks the
current LTX-Video and WanVideoWrapper sources against the pinned adapter socket
contracts. It reports drift for review and never expands declared support.

### Compatibility deprecations

Monitor outputs are not reordered or removed in 0.1.x. A future major may
deprecate `camera_prompt`, `cinematic_prompt`, `camera_data_json`, and
`adapter_profile_json`; saved links remain stable until a versioned slot
migration exists. Scene-aware trajectory anchors (depth, mesh, tracked points)
are explicitly deferred until after 1.0; the stable core continues to project
model-agnostic synthetic anchors.

## Non-public components

- Scene motion analysis: geometry-derived projected-centre data, not real pixel
  passes.
- `omnicam/core/camera_tools.py`: an internal library the adapters call,
  exposed by no node.

### OmniCam → LTX 2.5 Motion Track

Projected 2D trajectories consumed by LTXVDrawTracks and the IC-LoRA Motion Track.
The length must satisfy the 8n+1 frame rule.

The Director Agent displays an animated activity bar while planning or applying, and a completed green bar on success. Messages use blue for activity, green for success, amber for warnings and red for errors. No percentage is estimated while waiting for the model; reduced-motion preferences are respected.

Agent completion, applied changes, warnings and failures appear through ComfyUI's native toast notifications. Playblast completion is announced once the video is uploaded and stored; recording/upload failures are announced as errors. Progress stays in the panel. Notification appearance and dismissal are managed by ComfyUI; no separate OmniCam toast overlay is added.
