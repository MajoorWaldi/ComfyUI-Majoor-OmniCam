<p align="center">
  <img src="web/assets/omnicam-icon.png" width="112" alt="Majoor OmniCam">
</p>

<h1 align="center">Majoor OmniCam</h1>

In ComfyUI App Builder, select the Director's `majoor_omnicam_director_shell`
widget as an input to expose its viewer. The App viewer uses the same scene and
timeline as the workflow editor, with a vertically resizable canvas area and
the existing **OPEN DIRECTOR** action for a larger workspace. Builder preview
can disable interaction; use **View app** to edit. Select a video output
separately to display an executed playblast in the results area.

<p align="center">
  <strong>Author camera and object motion in ComfyUI, then compile it for whichever video model you are using.</strong>
</p>

<p align="center">
  <a href="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam"><img src="https://img.shields.io/badge/GitHub-Repo-181717?logo=github" alt="GitHub repo"></a>
  <a href="https://registry.comfy.org/nodes/majoor-omnicam"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.comfy.org%2Fnodes%2Fmajoor-omnicam&query=%24.downloads&label=registry%20installs&color=0b7285" alt="Comfy Registry installs"></a>
  <a href="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/releases"><img src="https://img.shields.io/github/downloads/MajoorWaldi/ComfyUI-Majoor-OmniCam/total?label=GitHub%20downloads&style=flat" alt="GitHub release downloads"></a>
  <a href="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/stargazers"><img src="https://img.shields.io/github/stars/MajoorWaldi/ComfyUI-Majoor-OmniCam?style=flat" alt="GitHub stars"></a>
  <a href="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/issues"><img src="https://img.shields.io/github/issues/MajoorWaldi/ComfyUI-Majoor-OmniCam?style=flat" alt="GitHub issues"></a>
</p>

<p align="center">
  <a href="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/actions/workflows/test.yml"><img src="https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/actions/workflows/test.yml/badge.svg" alt="CI status"></a>
  <img src="https://img.shields.io/badge/ComfyUI-0.31%2B-blue" alt="ComfyUI 0.31 or newer">
  <img src="https://img.shields.io/badge/Python-3.10--3.13-blue" alt="Python 3.10 to 3.13">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/MajoorWaldi/ComfyUI-Majoor-OmniCam?style=flat" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Status-experimental-e0a253" alt="Experimental">
  <a href="https://ko-fi.com/majoorwaldi"><img src="https://img.shields.io/badge/Ko--fi-Buy_Me_a_White_Monster_Drink-ff5e5b?logo=ko-fi" alt="Support on Ko-fi"></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/omnicam-cover.png" width="900" alt="Majoor OmniCam — camera control for generative video: Extract, Direct, Monitor">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/omnicam-demo.gif" width="760" alt="Authoring a camera move in the OmniCam Director viewport">
</p>

<p align="center"><em><a href="https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/omnicam-preview.mp4">▶ Full walkthrough (MP4)</a></em></p>

Video models do not agree on how to be told about motion. One wants camera
extrinsics, another wants 2D trajectories, a third wants a reference video and a
prompt. OmniCam separates the two halves of that problem: you describe the motion
once, and a compiler translates it per model.

```text
Extractor ─┐
           ├─> OMNICAM_MOTION_SCENE ─> Monitor ─> camera embedding
Director ──┘        + playblast                   trajectory JSON / TRACKS
                                                  reference video + prompt
```

A **MotionScene** is the canonical model-independent authoring document:
cameras, objects, motion layers, cuts and an authoring timeline. Motion layers
and cuts use time-based scene semantics; camera and object tracks in v1 still
retain authoring-grid information (canvas size, authoring fps, duration) where
required, and compile to any model resolution or frame rate. It is what travels
between the nodes.

![The full OmniCam graph: Load Video, Extractor, Director, Monitor, Save Video](https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/omnicam-overview.png)

## Install

Requires **ComfyUI 0.31+** and **Python 3.10–3.13**. After installing, restart
ComfyUI; the nodes appear in the node menu under **Majoor › OmniCam**.

### ComfyUI Manager (recommended)

Open **Manager -> Custom Nodes Manager**, search for **Majoor OmniCam**, and click
**Install**. This pulls the published
[Comfy Registry](https://registry.comfy.org/nodes/majoor-omnicam) release with
its prebuilt frontend bundle.

For normal users, **ComfyUI Manager is strongly recommended**. Use the source
checkout path only for development or when intentionally following `main`.

### Manual - source checkout (`git clone`)

```bash
cd ComfyUI/custom_nodes
git clone https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam.git
```

Then restart ComfyUI. The generated frontend bundle (`web/omnicam.js`,
`web-chunks/`) is committed to the repository, so a plain clone is enough --
no Node.js or local build step required.

The stable CI target is ComfyUI **0.37.0**, with live coverage for both classic
and Vue nodes. The three workbenches adapt to the browser window and use ComfyUI
theme colors. French labels and parameterized status messages are included;
the locale check rejects missing translations and dynamic translation keys.

Rebuild it only if you are changing frontend source under `web-src/`:

```bash
cd ComfyUI-Majoor-OmniCam
npm ci
npm run build
```

CI fails the `frontend` job if a fresh Linux build of `web-src/` doesn't
byte-for-byte match what's committed, so a source change without a rebuild
never merges silently.

There are no mandatory Python packages beyond OmniCam's declared ComfyUI
frontend compatibility dependency. Extractor solver backends remain optional, and
models come from native ComfyUI loader nodes; see the
[User Guide](docs/USER_GUIDE.md#install).

### Nightly builds

The [`nightly` GitHub Release](https://github.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/releases/tag/nightly)
carries a packed archive of `main` as of last night's build, with its frontend
already compiled. It is unreviewed and moves every day; use it only to test an
unreleased fix, not for normal use. It is never published to the Comfy
Registry -- only a tagged version release is.

## The three nodes

> All three nodes are marked **experimental** in ComfyUI. Camera authoring and
> the playblast are stable in practice; the Monitor profile set and the Director
> Motion Tracks surface may still change before a stable release.

### OmniCam Director

The viewport opens in Perspective view with the Simple navigation profile and
mini-map enabled by default. It also supports Maya/Blender navigation profiles, selection-preserving
navigation gestures, display-scale-aware pan and normalized wheel zoom. Press
`F` to fit the entire selection in perspective or orthographic views, and
`Escape` to cancel a drag. See [controls and shortcuts](docs/SHORTCUTS.md).

![OmniCam Director](https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/director-panel.png)

The node itself carries a live mini view -- viewport, path drawing, Look At,
Quick Camera angles, Key/Auto-Key and a key timeline -- **OPEN DIRECTOR**
expands that same editor to the full window, and **● REC** records the
playblast right from the node, with its progress on the card.

A small shot-layout tool in a live 3D viewport. Animate cameras and scene
references, draw motion layers over the frame, cut between cameras, and record a
neutral proxy playblast. This is where a MotionScene is authored:

- **3D Scene Primitives**: Instant creation of **Card** (media billboard), **Cube**, **Sphere**, **Cylinder**, **Torus**, **Null**, and an authentic **procedural low-poly Human mannequin** (faceted torso, limbs in relaxed A-pose, grounded at $y=0$ for realistic human scale cues).
- **Viewport HUD & Tool Rail Ergonomics**: On-screen Camera HUD (Lens mm, FOV, target distance, Camera Lock `🔒`, roll leveler `⮑`), readable 1-click World/Local coordinate space toggle (`W`/`L`) and Snapping (`OFF`/`GRID`) on the tool rail, quick-toggle overlay cluster, and fullscreen floating transport.
- **Graph Editor & Animation Curves**: 12 easing interpolation modes (`ease`, `smooth`, `bezier`, `linear`, `ease_in`, `ease_out`, `hold`, `sine`, `cubic`, `quintic`, `expo`, `back`) and 6 Bézier tangent modes (`auto`, `clamped`, `vector`, `free`, `aligned`, `flat`) with dynamic aspect-ratio canvas scaling.
- **Dynamic Layout Splitters**: Drag-resizable Outliner list, Camera Previews column, Right Inspector / Side Panel, and Graph Editor — all persistent in saved workflows and fully keyboard-operable (`role="separator"`).
- **Interactive Camera Authoring**: Freehand **Draw Camera Path** in Top View with automatic keyframe timing, Follow Path orientation, Look At targets, and editable 3D spatial Bézier control handles. A real Three.js `TransformControls` gizmo drives every transform — objects, cameras, camera targets, single/multi-selected path keys and the whole path — with multi-select, double-click insert / `Delete` remove, Position/Target editing per key, per-key Timing Weight with Redistribute Timing, editable path Presets (Dolly, Truck, Orbit, Spiral, …), and read-only path diagnostics.
- **Guides for Video Models**: record the shot as a **grey layout** (default), **depth**, **contours** or a lit render, whatever the viewport shows, and check it first with **Model preview**; frame subjects by **Shot Size**; export a **Storyboard Sheet** or the **First & Last Frames**.
- **Inspector & Quick Controls**: Axis scrubbing, vector reset buttons (`⟲`), lens presets (`14mm`–`135mm`, including `18mm`), and Camera Health analysis.
- **Unified Asset Library & Characters**: a **SCENE / ASSETS** left panel with a filtered thumbnail grid over one semantic catalog (characters, animals, props, environments, vehicles). Double-click to instantiate. Rigged characters map any Mixamo / generic-GLTF rig to `OMNICAM_HUMANOID_V1`, with an FK **Pose editor** (canonical-joint overlay + X/Y/Z rotation + source-independent presets) and **Motion clips** (timeline-driven, speed / loop / range, *Bake current frame to pose*). Objects carry semantic **tags** and visible viewport **Labels** (`Off / Selected / All`). A built-in kit of 79 models at real size (props, buildings, nature, vehicles, 4 animated characters) works offline from the first start, and ten ready-made **Sets** (living room, office, street, park, …) add a whole place in one click. `python scripts/bootstrap_asset_library.py --preset starter --download` adds a ~30–45 GLB CC0 starter set (Kenney only). See [Asset Library](docs/ASSET_LIBRARY.md) and [Characters](docs/CHARACTERS.md).

### OmniCam Extractor

![OmniCam Extractor](https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/extractor-panel.png)

Two extraction modes:
- **Camera Track**: Recover a relative 6DoF camera track from one continuous reference shot and hand it on as a solved MotionScene. Connect it to the Director's `solved_scene` input to keep editing the recovered move, or take it straight to Monitor.
- **Scene Reconstruct**: Turn a still image or a scan into an editable 3D blocking scene, adopted directly into Director with lock controls, confidence badges, and neutral/textured playblast rendering.
  - **Depth Mesh**: visible-surface reference proxy.
  - **Blockout**: depth + native ComfyUI SAM3.1 → closed, editable MotionScene primitives + an oriented room shell (no holes on a 90° orbit).
  - **Hybrid**: blockout primitives plus an independently toggleable dense reference.
  - **Scan**: Depth Anything 3 multi-view / video scene blocking with a single camera trajectory and cross-view object fusion.
  - Models are yours to choose: connect `Load MoGe Model` or `Load Depth Anything 3`, and `Load Checkpoint` for SAM3. Scan needs Depth Anything 3 Small or Base.
  - Optional **asset library**: swap each fitted box for a GLB model of the same class, from the built-in kit or your own library. `python scripts/fetch_blockout_library.py --download` adds 23 CC0 Kenney props (~0.5 MB); see [docs/BLOCKOUT_ASSET_LIBRARY.md](docs/BLOCKOUT_ASSET_LIBRARY.md).

TRACK and Scene Reconstruct run through ComfyUI's prompt queue as a partial
execution ending at the Extractor output node. ComfyUI therefore owns queue
ordering, cancellation, caching and high-level progress, while downstream
Director / Monitor / diffusion or video-generation nodes are not executed.
Browser-side `/source` and `/frame` routes only inspect/preview managed footage;
`/refine` rebuilds a track from the immutable raw solve and does not run the
solver again. Preview uses native browser video first and falls back to a
server-decoded frame when a container will not decode in the browser.

### OmniCam Monitor

![OmniCam Monitor](https://raw.githubusercontent.com/MajoorWaldi/ComfyUI-Majoor-OmniCam/main/docs/assets/monitor-panel.png)

The model compiler. Pick a target profile; Monitor resolves the timeline,
compiles the MotionScene into that model's representation, and runs a preflight
that reports what will and will not survive the translation.

Preflight is binding, not decorative: for every named model profile, a downstream
node that is missing or whose socket contract has changed blocks the run rather
than producing a payload with nowhere to go. `external_reference_video` is the
one exception, by design -- see below.

## Profiles

| Profile | Semantic | Monitor output | Connect to |
|---|---|---|---|
| `external_reference_video` | `reference_video` | `reference_video` + `final_prompt` | any destination model's own reference-video input |
| `wan_camera_native` | `camera_embedding` | `camera_embedding` | `WanCameraImageToVideo.camera_conditions` |
| `wan_move_native` | `screen_tracks` | `native_tracks` | `WanMoveTrackToVideo.tracks` |
| `wan_track_native` | `screen_tracks` | `tracks_json` | `WanTrackToVideo.tracks` |
| `wanvideo_ati` | `screen_tracks` | `tracks_json` | `WanVideoATITracks.tracks` |
| `ltx25_motion_track` | `screen_tracks` | `tracks_json` | `LTXVDrawTracks.tracks` |
| `h3_native` | `reference_video` | `reference_frames` + `final_prompt` | `MiniMaxH3ReferenceToVideo.ref_videos` |
| `h3_scene_coverage` | `prompt_options` | `final_prompt` + `h3edit_options` | `TextEncodeH3Edit.compiled_prompt` / `.options` |
| `h3_api` | `reference_video` | `reference_video` + `final_prompt` | `MinimaxHailuo03ReferenceNode.reference_videos.video_N` |
| `seedance25_reference` | `reference_video` | `reference_video` + `final_prompt` | `ByteDance2ReferenceNodeV2.reference_videos.video_N` |
| `happywan_reference` | `reference_video` | `reference_video` + `final_prompt` | `HappyWanReferenceToVideoApi.reference_videos.videoN` |
| `wan3_reference` | `reference_video` | `reference_video` + `final_prompt` | `Wan3ReferenceToVideoApi.reference_videos.videoN` |
| `magi2_reference` | `reference_video` | `reference_video` + `final_prompt` | `Magi2ReferenceToVideoApi.reference_videos.video_N` |
| `muse_video` | `reference_video` | `reference_video` + `final_prompt` | `MetaMuseVideoEditApi.reference_videos.video_N` |
| `ltx25_layout_to_render` | `reference_video` | `reference_video` + `final_prompt` | `LTXAddVideoICLoRAGuide.image`, through `Get Video Components` |

The Monitor also names the playblast each profile wants and warns when the
recorded one is another type, or breaks the model's duration, size or fps limits.

`external_reference_video` is the Monitor default and the odd one out: it names
no upstream node, imposes no frame grid or fps conversion, and never blocks on
a missing or unrecognized downstream. Use it for a model OmniCam has no named
profile for. Every other profile is strict on purpose -- it encodes one real
model's contract, and a payload that contract cannot satisfy is a bug worth
stopping the queue for.

Switching profile never changes the MotionScene. It does change which Monitor output carries the result, so connect the output this table lists for the profile you selected.

`h3_scene_coverage` compiles the authored 6DoF camera directly into an H3
scene-coverage prompt and `H3EDIT_OPTIONS`; unlike the other H3 profiles it
needs no playblast. It is for one continuous, target-centric orbit/arc around
a fixed subject. Moving targets, cuts, or significant roll/lens animation are
blocked with a recommendation to use `h3_native` instead.

## Start here

1. Add **OmniCam Director** and compose a shot. Press `I` at each pose to key it.
2. Connect `motion_scene` and `playblast_video` to **OmniCam Monitor**.
3. Choose the profile your downstream model needs, and queue.
4. Read the preflight, then connect the output named in the table above.

To start from footage instead, put **OmniCam Extractor** in front and wire its
`motion_scene` output to the Director's `solved_scene` input. To start from a still image, use Extractor in Scene Reconstruct mode to create a 3D proxy environment and open it in Director.

Complete runnable graphs are in [`examples/workflows/`](examples/workflows):
the model starters adapt official Comfy-Org or Lightricks templates with their
motion source replaced by OmniCam. Model, LoRA and sampler choices follow
upstream; the Layout to Render starter uses a documented smaller smoke test.
Direct MiniMax starter: [`07_minimax_h3_native_global_example.json`](examples/workflows/07_minimax_h3_native_global_example.json).

**LTX-2.5:** [`09_ltx25_motion_track.json`](examples/workflows/09_ltx25_motion_track.json)
drives Lightricks' Motion Track IC-LoRA from the Director's camera and motion
layers; versions, weights and limits are in [docs/LTX.md](docs/LTX.md).

**LTX-2.5 Layout to Render:** [`10_ltx25_layout_to_render.json`](examples/workflows/10_ltx25_layout_to_render.json)
uses an OmniCam playblast plus a separate art-directed reference image through
the Monitor's generic video profile. It does not require motion layers. See
[the tested setup and bundled assets](docs/LTX.md#layout-to-render). To run it from a
script, without opening ComfyUI, use the Comfy SDK launcher in
[`examples/sdk/`](examples/sdk/README.md).

## What OmniCam will refuse to do

These are preflight results, not bugs:

- **A multi-shot edit on a single-camera profile is blocked.** One camera
  embedding, or one projection basis, cannot describe an edit that cuts to a
  second camera. Reference-video profiles accept it — the playblast carries the
  cuts — and drop the single-camera prompt in favour of a neutral one.
- **Trajectories the JSON track formats cannot carry are reported.** A layer
  hidden on the first sample cannot be expressed and is dropped; one that
  disappears and returns is cut at the gap. Monitor names the affected layers
  instead of quietly encoding less than you authored.
- **A missing or changed downstream node blocks the run**, per profile, so a
  missing LTX install never blocks a Wan Camera compile.

## Agent integration

The official **Comfy Agent** side panel builds a scene through the Director's
`scene_edit` widget; it is not yet wired to the live Director API, with its
preview. A versioned discovery contract, exact document/session targets,
idempotent transaction recovery and a local example client prepare that future
adapter. See [integration status and acceptance checks](docs/AGENT_INTEGRATION.md).

- **Generic workflow automation:** the official Comfy MCP discovers and runs
  OmniCam's three nodes like any other ComfyUI node.
- **Live Director semantic control:** the OmniCam Agent Contract v1 lets an
  external Agent process reach a specific, already-open Director instance
  through a loopback-only broker (`docs/AGENT_INTEGRATION.md`).
- **Built-in Director Agent:** connect a `Load CLIP` node with a text-generation
  model to the Director's `clip` input, describe a shot in the AGENT tab, and a
  bounded planner proposes a Preview through the same Semantic Director API, then
  explicit Apply. No API key and no outbound request; see
  [Security](docs/SECURITY.md).
- **Local-only external control in v1** — see [Security](docs/SECURITY.md).
- Agent edits use the same Semantic Director API and undo history as manual
  edits: bounded, validated, one undo step.

## Documentation

- [Node Guide](docs/NODES.md) — inputs, outputs, profiles and workflow contracts.
- [User Guide](docs/USER_GUIDE.md) — authoring, playblasts, extraction, installation.
- [In-app help](web-src/help/defs.js) — contextual help from each node.
- [Shortcuts](docs/SHORTCUTS.md) — viewport, timeline and editing controls.
- [Asset Library](docs/ASSET_LIBRARY.md) — the unified catalog, routes, Semantic API, limits.
- [Characters](docs/CHARACTERS.md) — `OMNICAM_HUMANOID_V1`, Rig Mapper, FK poses, motion clips.
- [Technical Reference](docs/TECHNICAL_REFERENCE.md) — runtime behaviour, models, validation, development.
- [Security](docs/SECURITY.md) — managed files, upload limits, request boundaries.
- [Agent Integration](docs/AGENT_INTEGRATION.md) — headless MCP vs. live Director Agent control.
- [LTX-2.5](docs/LTX.md) — version matrix, weights, length/size rules, limits and licences.
- [Comfy SDK launcher](examples/sdk/README.md) — run the LTX-2.5 Layout to Render workflow from a script.

## License

MIT. See [LICENSE](LICENSE). This covers OmniCam's code only: each model,
LoRA and third-party node an example uses keeps its own licence (for LTX-2.5,
see [docs/LTX.md](docs/LTX.md)). OmniCam redistributes no model weights.
