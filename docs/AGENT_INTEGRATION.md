# OmniCam Agent integration

OmniCam is controllable by an AI agent through three complementary, separate
surfaces. None replaces another, and none adds an LLM SDK, a fourth public
node, or any Agent metadata to the MotionScene contract:

```text
A. Official Comfy MCP
   headless workflow/node/job control

B. OmniCam Agent Contract v1
   live browser Director query/transaction transport (an external Agent
   process reaching a specific, already-open Director)

C. Built-in OmniCam Agent
   connected CLIP -> bounded planner -> Agent Contract -> validateOnly -> Preview -> Apply
   (the Director's own AGENT tab, describing a shot in the browser)
```

## Headless: official Comfy MCP

```text
Agent -> official comfy-mcp -> ComfyUI workflow -> OmniCam nodes (queued)
```

An Agent that already speaks the official Comfy MCP contract discovers
`MajoorOmniCamExtractor`, `MajoorOmniCamDirector` and `MajoorOmniCamMonitor`
through the normal `/object_info` schema and drives them like any other
ComfyUI node: it submits or edits a workflow and queues it. Heavy work
(Extractor solves, Monitor compiles) stays on ComfyUI's own queue exactly as
it does for an interactive user -- this path adds nothing new to how OmniCam
executes.

OmniCam does not depend on `comfy-mcp` at runtime and does not vendor it.

## Live Director: the OmniCam Agent Contract v1

```text
Agent -> OmniCam Agent Contract v1 -> browser Director API (ui.directorApi)
```

The browser-resident Semantic Director API (`web-src/director-api/`) is the
single, versioned, bounded mutation/query surface an interactive edit already
goes through. The OmniCam Agent Contract is a thin transport that lets an
external Agent process reach that same surface on a *specific, already-open*
Director instance, without a graph submission or a queue round-trip:

- a live Director registers itself with a small in-process broker over
  ComfyUI's existing PromptServer/WebSocket connection (no second server, no
  new port);
- an external Agent process calls a handful of loopback-only HTTP routes
  (`/majoor/omnicam/agent/v1/*`) to list live sessions, and to send a bounded
  `query` or `transaction` at a chosen session;
- the broker forwards the request to the exact browser client id over the
  existing WebSocket, the Director answers with `ui.directorApi.query(...)`
  or `ui.directorApi.execute(...)` -- the same calls a button click makes --
  and the reply is relayed back to the Agent.

Every Agent edit is therefore a normal Semantic Director API transaction: it
is bounded (at most 50 operations, entity locks respected), it is one undo
step, and it goes through the same validation an interactive edit does.

### Optimistic concurrency

Every transaction and query response carries a `revision` -- a counter bumped
each time the Director serializes its state. An external Agent transaction
must always include the `baseRevision` it last observed; a mismatch is
rejected atomically with `STALE_REVISION` before any operation runs, so an
Agent can never silently commit over a scene the user (or another Agent) has
since changed. The browser's own interactive UI does not need to supply
`baseRevision` -- it is always working against the live state directly.

### Why these are separate

Generic workflow discovery/execution is deliberately left to the official
Comfy MCP; OmniCam does not reimplement it. The live Director bridge exists
because MCP's workflow model has no concept of "the Director the user
currently has open in their browser" -- that is a live editor session, not a
queued graph, and reaching into it needs its own bounded, authenticated
transport.

## Built-in: the OmniCam Agent panel

```text
User instruction (Director AGENT tab)
    -> partial ComfyUI run ending at the Director
    -> the language model connected to the Director's clip input
    -> bounded planner loop (query/transaction/finish JSON actions)
    -> the same Agent Contract v1 broker surface as an external Agent uses
    -> ui.directorApi with validateOnly=true
    -> Preview (semantic diff shown to the user)
    -> explicit Apply -> validateOnly=false
```

The built-in Agent is a **browser/ComfyUI surface**, not a remote-Agent
authentication API: its two HTTP routes
(`/majoor/omnicam/agent/v1/plan`, `/majoor/omnicam/agent/v1/apply-plan`) are
browser callbacks the Director's own panel calls for the session it already
registered (see `docs/SECURITY.md`). They are not loopback-restricted the way the *external*
Agent Contract v1 routes (`/capabilities`, `/sessions`, `/query`,
`/transaction`) are -- those remain loopback-only regardless of anything
described here.

- **The model is a node.** Connect a `Load CLIP` node holding a
  text-generation model (the kind ComfyUI's own `Generate Text` node accepts)
  to the Director's `clip` input. OmniCam contains no model client, address or
  credential. A CLIP that cannot generate text fails the run with ComfyUI's own
  error.
- **Preview is a ComfyUI job.** It queues a partial run that stops at the
  Director: only `Load CLIP` and what feeds it execute. It waits its turn
  behind a running render, and Cancel cancels that job. The model stays under
  ComfyUI's own memory management.
- **The next render recomputes the Director's downstream nodes.** An Agent run
  replaces the Director's cached result, even when the preview is cancelled.
- **Subgraphs are supported.** The run targets the Director through the
  subgraphs that contain it.
- **The answer appears while it is written,** and an answer cut off by the token
  limit is reported as such.
- **Shots are framed by name.** `camera.frame_shot` places the camera for a shot
  size (`close_up`, `medium_shot`, `full_shot`...) on an object, so the model
  does not have to compute a distance.
- **Actions are staged, not keyed.** `object.perform` takes a list of steps (run
  there, throw at someone, enter a vehicle, drive) and writes the keyframes and
  clips itself, at real speeds. It extends the timeline when the action does not
  fit; with an `endFrame` it speeds the action up instead. Both are reported.
- **The camera can travel with a subject.** `camera.follow` writes ordinary camera
  keys beside, in front of or behind a moving object. It backs away when a
  character gets in a vehicle, and replaces a live look-at. The keys are computed
  once: follow again after changing the action. It ignores walls and other
  objects between the camera and its subject.
- **What the model reads:** the instruction, the scene (timeline, camera,
  objects), the catalogue (ids, names, sizes, clips, ready-made sets) and the
  answers to its own queries, never pixels, video, 3D files or file paths.
- **It builds with the catalogue.** `asset.instantiate_by_id` places one model
  with its point, turn and animation; `asset.place_set` places a whole furnished
  place. The empty Subject Card is hidden when models take its place.
- **Tested models:** Gemma 4 (E2B, E4B, 12B), Qwen 3.5 9B and Qwen3-VL 4B. All
  of them produce a scene; the smallest place objects less carefully, so check
  the preview. What the catalogue lacks is replaced or left out.
- **Preview -> Apply is mandatory**, not a setting the planner can bypass --
  there is no way to make a built-in Agent transaction commit immediately.
- The bounded planner loop and error redaction are
  documented in full in `docs/SECURITY.md`'s "Built-in OmniCam Agent" section.

## ComfyUI's own Agent: the OmniCam skill

[agent-skill/SKILL.md](agent-skill/SKILL.md) teaches the Agent built into recent
ComfyUI versions how to wire the three nodes, build a scene and choose a guide.
Paste the file into that Agent's chat and ask it to save it as a skill. OmniCam
does not install it for you.

That Agent can only edit nodes and widgets, so the Director has a hidden
`scene_edit` widget for it. The Agent writes `{"operations": [...]}` or
`{"query": "scene.context"}`; the open Director answers in the same widget with
`"status"` `applied`, `rejected` or `context`. A change goes through the same
validation as every other Agent edit and is one undo step. There is no preview:
undo it in the Director if it is not what you wanted. A run that starts while a
change is still waiting stops with an error instead of rendering the old scene.

## Security summary

See `docs/SECURITY.md` for the full contract. In short: the routes an
external Agent process calls directly are loopback-only and require an
explicit `X-OmniCam-Agent: 1` header; the browser's own callback routes are
authenticated by an ephemeral, in-memory session token instead. Nothing here
is a claim of remote-Agent authentication -- do not expose the ComfyUI server
to an untrusted network.

## Compatibility note

`docs/AGENT_INTEGRATION.md` (this file) documents an additive transport layer
only. It does not change `OMNICAM_MOTION_SCENE`, the camera track schema, or
any of the three public node contracts -- see `docs/COMPATIBILITY.md`.
