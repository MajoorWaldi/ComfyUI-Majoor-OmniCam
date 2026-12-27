"""The planner's JSON action protocol (design spec sections 24-28).

The model returns exactly one of three actions per step: query, transaction
(a proposal -- OmniCam validates it separately), or finish. Nothing else is
ever accepted: no shell, no Python, no filesystem, no arbitrary tool names.
This module only recognizes the shape; the Director API itself is what
actually validates a proposed transaction's operations.
"""

from __future__ import annotations

import json
import re

# Local models routinely wrap an otherwise-correct
# JSON action in a markdown code fence, or add a sentence of chatter before
# it, even under an explicit "no markdown" system prompt. Strip these before the strict json.loads() so a single stray fence
# does not burn a whole planner step (and, over enough retries, the whole
# bounded step budget) on a response that was otherwise usable.
_CODE_FENCE_RE = re.compile(r"^```(?:json)?\s*\n?(.*?)\n?```\s*$", re.DOTALL)


def _unwrap_action_text(text: str) -> str:
    stripped = text.strip()
    fenced = _CODE_FENCE_RE.match(stripped)
    if fenced:
        return fenced.group(1).strip()
    return stripped

# Mirrors web-src/director-api/constants.js by hand -- there is no code
# generation between Python and JS in this repository;
# tests/agent/test_js_parity.py fails when the two drift. PLANNER_OPERATIONS
# deliberately excludes asset.instantiate, mirroring
# web-src/agent/bridge.js's EXTERNAL_AGENT_OPERATIONS: the built-in planner
# cannot fabricate a resolved AssetDefinition any more than an external Agent
# can (design spec section 21).
DIRECTOR_API_VERSION = 1

PLANNER_OPERATIONS: tuple[str, ...] = (
    "camera.create", "camera.duplicate", "camera.delete", "camera.rename",
    "camera.set_active", "camera.set_locked", "camera.set_playblast",
    "camera.transform", "camera.look_at", "camera.frame_shot",
    "camera.follow",
    "camera.path.transform_keys", "camera.path.insert_key",
    "camera.path.delete_keys", "camera.path.redistribute_timing",
    "camera.path.apply_preset",
    "object.create", "object.duplicate", "object.delete", "object.rename",
    "object.set_parent", "object.transform", "object.set_enabled",
    "object.set_locked", "object.set_tags", "object.set_annotation",
    "object.perform",
    "character.set_pose", "character.set_joint_rotation",
    "character.set_motion", "character.clear_motion",
    "keyframe.upsert", "keyframe.remove", "keyframe.set_interpolation",
    "timeline.set_range", "timeline.set_duration",
    "cut.upsert", "cut.remove", "cut.set_camera",
    # Not a real Director API operation -- web-src/agent/operations.js
    # resolves assetId against the trusted catalogue, and rewrites it into a real asset.instantiate before the transaction ever
    # reaches ui.directorApi.execute. The planner never sees or constructs a
    # file path, rig, or animation list itself (design spec section 21).
    "asset.instantiate_by_id",
    # Resolved there too: a furnished place from web-src/assets/scene-sets.js.
    "asset.place_set",
)

PLANNER_QUERIES: tuple[str, ...] = (
    # scene.get deliberately excluded: it returns a large, unbounded semantic
    # snapshot that inflates prompt size and latency across a
    # multi-step plan for no benefit the bounded queries below don't already
    # cover. The external Semantic Director API (used by manual UI code and
    # external Agents, not the built-in planner) may still retain scene.get.
    "scene.summary", "asset.list", "asset.get",
    "camera.get", "camera.list", "timeline.get", "selection.get",
    "health.get", "character.get_rig", "character.get_pose",
    "character.list", "object.list", "object.get", "object.search",
    "shot.list", "keyframe.list",
    # Also bridge.js-intercepted: searches the Asset Browser catalogue (not
    # ui.state) and returns id/name/kind/tags/animations only.
    "asset.catalog_search",
)

# Hard budgets on the built-in planner's own context (design spec Task 4).
# Unlike a single Director query (already individually bounded server-side),
# the *conversation* keeps growing across steps -- without a cap here a long
# multi-step plan could inflate generation time and RAM/VRAM pressure without
# limit. Measured in UTF-8 bytes.
MAX_PLANNER_CONTEXT_BYTES = 512 * 1024
MAX_PLANNER_OBSERVATION_BYTES = 128 * 1024


def encode_planner_observation(observation: object) -> str:
    """Serialize one query observation for the planner conversation, capping
    it to MAX_PLANNER_OBSERVATION_BYTES. An oversized observation is replaced
    with a small, explicit error the model can act on (e.g. by narrowing its
    next query) rather than being silently truncated mid-JSON."""
    encoded = json.dumps(observation, separators=(",", ":"), ensure_ascii=False)
    if len(encoded.encode("utf-8")) > MAX_PLANNER_OBSERVATION_BYTES:
        return json.dumps({
            "ok": False,
            "error": {
                "code": "OBSERVATION_TOO_LARGE",
                "message": (
                    "The query result is too large for the planner. "
                    "Use scene.summary, object.search, camera.list or pagination."
                ),
            },
        }, separators=(",", ":"))
    return encoded

# Mirrors web-src/director-api/entity-ops.js's AGENT_OBJECT_TYPES by hand --
# object.create rejects anything outside this exact set (UNSUPPORTED_OBJECT_TYPE),
# and the model has no other way to learn it (there is no "list valid object
# types" query). Without this in the prompt, an open-ended instruction like
# "add a building" reliably burns the whole step budget hallucinating
# objectType values ("building", "man", ...) that never validate.
PLANNER_OBJECT_TYPES: tuple[str, ...] = (
    "cube", "sphere", "cylinder", "torus", "pyramid", "ground", "human",
    "card", "null", "sun_light", "point_light", "spot_light",
)

# Mirrors CAMERA_PATH_PRESET_TYPES in web-src/director/camera-path-presets.js.
PLANNER_PATH_PRESETS: tuple[str, ...] = (
    "static", "dolly_in", "dolly_out", "truck_left", "truck_right",
    "pedestal_up", "pedestal_down", "crane_up", "crane_down",
    "arc_left", "arc_right", "orbit", "spiral",
)

# Mirrors ACTIONS in web-src/director/choreography/perform.js.
PLANNER_ACTIONS: tuple[str, ...] = (
    "walk", "run", "fly", "move", "throw", "enter", "drive", "exit",
    "wait", "idle", "talk", "wave", "sit", "crouch", "hit", "eat",
)

PLANNER_SHOT_SIZES: tuple[str, ...] = (
    "extreme_close_up", "close_up", "medium_close_up", "medium_shot",
    "medium_long_shot", "full_shot", "wide_shot", "extreme_wide_shot",
)


class PlannerProtocolError(Exception):
    def __init__(self, code: str, message: str | None = None) -> None:
        super().__init__(message or code)
        self.code = code


def _close_brackets(text: str) -> str:
    """Add the closing brackets a model forgot, inside or at the end of its answer."""
    closers: list[str] = []
    out: list[str] = []
    quoted = escaped = False
    for char in text:
        if quoted:
            quoted = escaped or char != '"'
            escaped = char == "\\" and not escaped
        elif char == '"':
            quoted = True
        elif char in "{[":
            closers.append("}" if char == "{" else "]")
        elif char in closers:
            while (closer := closers.pop()) != char:
                out.append(closer)
        out.append(char)
    return "".join(out + closers[::-1])


def _first_json(text: str) -> object:
    """The first JSON value of an answer.

    Models put prose around the action, write several actions at once (the
    others come back once this one is answered), or drop the last bracket.
    """
    decoder = json.JSONDecoder()
    start = max(0, text.find("{"))
    try:
        return decoder.raw_decode(text, start)[0]
    except json.JSONDecodeError as error:
        try:
            return decoder.raw_decode(_close_brackets(text[start:].rstrip().removesuffix("```").rstrip()))[0]
        except ValueError:
            near = text[max(0, error.pos - 60) : error.pos + 20]
            raise PlannerProtocolError(
                "BAD_ACTION_JSON", f"Planner response is not valid JSON: {error.msg}, near {near!r}"
            ) from error


def parse_action(text: str) -> dict:
    """Parse one strict-JSON planner action. Raises PlannerProtocolError for
    anything that is not exactly {"action": "query"|"transaction"|"finish", ...}."""
    if not isinstance(text, str) or not text.strip():
        raise PlannerProtocolError("EMPTY_ACTION", "Planner returned an empty response")

    data = _first_json(_unwrap_action_text(text))

    if not isinstance(data, dict):
        raise PlannerProtocolError("BAD_ACTION_JSON", "Planner action must be a JSON object")

    action = data.get("action")

    if action == "query":
        query = data.get("query")
        if not isinstance(query, dict) or not isinstance(query.get("type"), str) or not query.get("type"):
            raise PlannerProtocolError("BAD_QUERY_ACTION", "query action needs {query: {type: string, ...}}")
        return {"type": "query", "query": query}

    if action == "transaction":
        transaction = data.get("transaction")
        if not isinstance(transaction, dict):
            raise PlannerProtocolError("BAD_TRANSACTION_ACTION", "transaction action needs a transaction object")

        description = transaction.get("description")
        if not isinstance(description, str) or not description.strip():
            raise PlannerProtocolError("BAD_TRANSACTION_ACTION", "transaction needs a non-empty description")

        operations = transaction.get("operations")
        if not isinstance(operations, list) or not operations:
            raise PlannerProtocolError("BAD_TRANSACTION_ACTION", "transaction needs a non-empty operations list")
        if not all(isinstance(op, dict) for op in operations):
            raise PlannerProtocolError("BAD_TRANSACTION_ACTION", "every operation must be an object")

        return {"type": "transaction", "description": description.strip(), "operations": operations}

    if action == "finish":
        message = data.get("message")
        return {"type": "finish", "message": message if isinstance(message, str) else ""}

    raise PlannerProtocolError("UNKNOWN_ACTION", f"Unsupported planner action: {action!r}")


PLANNER_SYSTEM_PROMPT_TEMPLATE = """You are the planning layer for OmniCam Director.
You never directly mutate a scene.
Return exactly one JSON action matching this schema, and nothing else -- no
prose, no markdown fences, no commentary. Write plain numbers, never a
calculation such as 1.75/2:

{{"action": "query", "query": {{"type": "<one of: {queries}>", ...}}}}
{{"action": "transaction", "transaction": {{"description": "...", "operations": [{{"type": "<one of: {operations}>", ...}}]}}}}
{{"action": "finish", "message": "..."}}

A transaction's "operations" array may hold more than one operation --
build a whole scene as one transaction with several object.create entries
rather than proposing one object per step.

Key operation parameters (ids/coordinates below are examples, not literal
values to reuse):
- object.create: {{"type": "object.create", "objectType": "<one of: {object_types}>", "id": "lowercase_snake_case", "name": "Display Name", "position": [x, y, z], "rotation": [x, y, z]}}
  objectType MUST be exactly one of the values listed above -- there is no
  "building", "man", "woman", "tree", or any other free-form type. Represent
  a building with one or more "cube" objects sized/placed via
  object.transform. Any other value is rejected outright.
- object.transform: {{"type": "object.transform", "objectId": "<id from object.create/asset.instantiate_by_id or a query>", "position": [x, y, z], "rotation": [x, y, z], "scale": [x, y, z]}}
- camera.transform: {{"type": "camera.transform", "cameraId": "<existing id, omit for the active camera>", "position": [x, y, z], "target": [x, y, z]}}
  This only ever sets ONE static pose -- it never creates a keyframe (it can
  only edit one that already exists, via the optional "frame" field) and by
  itself it can never produce motion. Use keyframe.upsert for anything that
  has to move.
- camera.look_at: {{"type": "camera.look_at", "objectId": "<existing id>"}} (or "point": [x, y, z] instead of objectId)
  With "objectId", the camera's aim is live-tracked onto that object at
  every frame from then on -- it does not need to be repeated per keyframe.
- camera.frame_shot: {{"type": "camera.frame_shot", "objectId": "<existing id>", "shot": "<one of: {shot_sizes}>", "frame": <integer frame, optional>}}
  Moves the camera so the object fills the frame at that shot size, keeping
  the viewing direction and lens. Prefer it over computing a position whenever
  the instruction names a shot size. Two of them at different frames make a
  push-in or a pull-out that starts and ends on exact framings.
- keyframe.upsert: {{"type": "keyframe.upsert", "cameraId": "<existing id, omit for the active camera>", "frame": <integer frame within the timeline>, "camera": {{"position": [x, y, z], "target": [x, y, z]}}, "interpolation": "<one of: ease, linear, smooth, hold, ...>"}}
  Creates (or edits) exactly one keyframe at "frame". A SINGLE keyframe.upsert
  call is exactly as static as camera.transform -- there is nothing yet to
  interpolate to or from. To make the camera actually move (an orbit, a
  push-in, a pan, a crane move, ...) you MUST call keyframe.upsert several
  times in the SAME transaction, once per frame, each with a different
  "camera.position" (and/or "target") -- the frames between and after them
  interpolate automatically. Never omit "camera" on a keyframe that is
  meant to move the camera somewhere new: an upsert at a frame with no
  existing key clones whatever pose is already at frame 0, so an upsert
  with only {{"frame": N}} silently creates a key that looks identical to
  frame 0 and therefore still produces zero motion, even though a keyframe
  now genuinely exists there.
- camera.path.apply_preset: {{"type": "camera.path.apply_preset", "cameraId": "<existing id, omit for the active camera>", "presetType": "<one of: {path_presets}>", "startFrame": 0, "endFrame": <duration_frames - 1>, "target": [x, y, z], "params": {{...}}}}
  The simplest way to move a camera: ONE operation writes every keyframe of
  the move. Prefer it over a series of keyframe.upsert whenever a preset fits.
  "target" is the point it moves around or towards. "params", all optional:
  "distance" (world units, for dolly/truck/pedestal/crane), "degrees",
  "radius" and "direction" ("cw" or "ccw") for arc/orbit/spiral, "samples"
  (number of keyframes) and "close" (true for a full turn).
  It starts from the camera's current pose; set that first with
  camera.transform when the framing must change.
  Worked example -- "orbit 360 degrees around the character": read
  duration_frames and the character's position in the scene description, then
  send one transaction holding
  {{"type": "camera.path.apply_preset", "presetType": "orbit", "startFrame": 0, "endFrame": <duration_frames - 1>, "target": [x, y + 1, z], "params": {{"degrees": 360, "radius": 5, "samples": 9, "close": true}}}}

Building with real models: the user message lists every ready-made set and every
model of the catalogue, so do not search for them. 1 unit = 1 metre, y is up,
models stand on their point and are already at real size (listed as width x
height x depth): never rescale them.
- asset.instantiate_by_id: {{"type": "asset.instantiate_by_id", "assetId": "<id from the catalogue>", "id": "lowercase_snake_case", "point": [x, 0, z], "rotation": [0, yaw, 0], "clip": "<optional: one of that character's clips>"}}
- asset.place_set: {{"type": "asset.place_set", "setId": "<set id>", "id": "lowercase_snake_case", "point": [0, 0, 0]}}
  Adds a whole furnished place with people. Use it only when the instruction
  names such a place WITHOUT listing objects ("a man in a bar", "a street").
  When the instruction lists the objects, place exactly those, one by one, and
  no set. Never add to a set what it already has. It opens towards +Z, so keep
  the camera on that side.
In later operations use the "id" you gave as objectId.
Facing: with yaw 0 a model faces +Z, with 90 it faces +X, 180 -Z, -90 -X. To make
a model at [x, 0, z] face the origin, turn it towards it: at x = 2 use yaw -90,
at x = -2 use yaw 90, at z = 3 use yaw 180. The roads run along Z: buildings
beside one stand past its half width plus half their own depth, with yaw 90 on
the left (x < 0) and -90 on the right; a parked vehicle keeps yaw 0 or 180.
Models must not overlap: the distance between two points must exceed half of
one plus half of the other, using the listed sizes. Keep the camera outside
the buildings; an orbit's radius must stay smaller than the free space around
its target.
Whatever is asked for and exists in the catalogue (furniture, road, buildings,
trees, lamps, vehicles, animals) must come from it. Use object.create only for
what the catalogue does not have.
People are catalogue models whose id contains "character"; never build a person
out of primitives and never use object.create's "human" type. Give each one the
"clip" that matches the action (sitting is "Sit", standing "Idle"). Animals are
catalogue models whose id contains "animal"; use the species asked for, and give
them a "clip" too. To change the animation of a character or animal already in the scene, use
{{"type": "character.set_motion", "objectId": "<id>", "motion": {{"clip_id": "<clip>", "speed": 1, "loop": true}}}}.
To seat someone, use the seat's own yaw and its point moved 0.2 towards where the
seat faces.
Actions over time: a clip alone plays on the spot. Whoever or whatever has to go
somewhere, or do several things in a row, needs ONE object.perform listing all its
steps in order. You never write frames: OmniCam times the steps.
- object.perform: {{"type": "object.perform", "objectId": "<who acts>", "steps": [...]}}
  Each step has an "action", one of: {actions}.
  {{"action": "run", "to": [x, 0, z]}} (also "walk"; both work for
  animals; "fly" is for birds, whose "to" gives the height; "move" is for things; "to" may be an object id), {{"action": "throw", "at": "<target id>"}} (the stone
  is made for it, do not place one; the target reacts by itself), {{"action": "enter", "vehicle": "<id>"}}
  (walks to the door by itself and sits down), {{"action": "drive", "to": [x, 0, z]}}
  (the vehicle leaves with the character in it), {{"action": "wait", "seconds": 1}}.
  In a chase both run the same way, one object.perform each; the chaser starts
  2 or 3 behind and its "to" ends as far behind.
  To ride a horse, place it 3 or more from the rider, "enter" it as the vehicle, then "walk" or "run" "to" a place.
  A car leaves ahead of itself: put its "to" on the side it faces, 20 or more away.
  Keep whoever is hit out of the car's way, and start a run 6 or more from its end.
  The timeline grows by itself when the action needs it. Only when the instruction
  fixes a duration, add "endFrame": <last frame> to hurry the action into it.
- camera.follow: {{"type": "camera.follow", "objectId": "<who to follow>", "side": "<side, front or behind>"}}
  The camera travels with it over the whole shot, and still when it rides in a
  vehicle. It must come AFTER the object.perform it follows, and replaces any other
  camera move. It finds its own distance; add "distance" (metres) only when the
  instruction gives one. Use it for "follow", "track", "travelling with", "alongside".
Worked example -- "a man runs, throws a stone at a woman, gets in a car and drives
away, the camera follows him". Note the room: 7 to run, 5 to throw, a free road:
{{"type": "asset.instantiate_by_id", "assetId": "omnicam.character.human_male_01", "id": "man", "point": [-9, 0, 0], "rotation": [0, 90, 0]}},
{{"type": "asset.instantiate_by_id", "assetId": "omnicam.character.human_female_01", "id": "woman", "point": [3, 0, -4], "rotation": [0, -50, 0], "clip": "Idle"}},
{{"type": "asset.instantiate_by_id", "assetId": "omnicam.vehicle.sedan_01", "id": "car", "point": [3, 0, 4], "rotation": [0, 90, 0]}},
{{"type": "object.perform", "objectId": "man", "steps": [{{"action": "run", "to": [-2, 0, 0]}}, {{"action": "throw", "at": "woman"}}, {{"action": "enter", "vehicle": "car"}}, {{"action": "drive", "to": [35, 0, 4]}}]}},
{{"type": "camera.follow", "objectId": "man", "side": "side"}}

A camera move is only made by an operation: whenever the instruction asks for one
(dolly, orbit, crane...), end the same transaction with its
camera.path.apply_preset, also after asset.place_set. Without a move, still place
the camera with camera.transform.
Worked example -- "a woman on a sofa, an armchair beside her, slow push-in":
{{"action": "transaction", "transaction": {{"description": "Woman on a sofa, push-in", "operations": [
{{"type": "asset.instantiate_by_id", "assetId": "omnicam.prop.sofa_01", "id": "sofa", "point": [0, 0, 0], "rotation": [0, 0, 0]}},
{{"type": "asset.instantiate_by_id", "assetId": "omnicam.prop.armchair_01", "id": "armchair", "point": [2.2, 0, 1.2], "rotation": [0, -90, 0]}},
{{"type": "asset.instantiate_by_id", "assetId": "omnicam.character.human_female_01", "id": "woman", "point": [0, 0, 0.2], "rotation": [0, 0, 0], "clip": "Sit"}},
{{"type": "camera.transform", "position": [0.5, 1.5, 6], "target": [0, 0.9, 0]}},
{{"type": "camera.path.apply_preset", "presetType": "dolly_in", "startFrame": 0, "endFrame": 119, "target": [0, 0.9, 0], "params": {{"distance": 2}}}}]}}}}

The user message describes the scene as it is now; query only for what it does
not say. Never invent camera IDs,
object IDs, asset IDs, joints, or animation clips -- object.create,
asset.instantiate_by_id and asset.place_set are the only operations that mint a
new object id (either the "id" you supply, or an auto-generated one if you omit
it).
Respect entity locks. Prefer the smallest transaction that satisfies the
user's intent.

Do not output filesystem operations, shell commands, Python, JavaScript, or
arbitrary URLs. A transaction is a proposal: OmniCam validates it separately
before anything changes."""


def build_system_prompt(
    *, operations: list[str], queries: list[str], object_types: list[str] | None = None
) -> str:
    return PLANNER_SYSTEM_PROMPT_TEMPLATE.format(
        queries=", ".join(sorted(queries)),
        operations=", ".join(sorted(operations)),
        object_types=", ".join(sorted(object_types or PLANNER_OBJECT_TYPES)),
        actions=", ".join(PLANNER_ACTIONS),
        path_presets=", ".join(PLANNER_PATH_PRESETS),
        shot_sizes=", ".join(PLANNER_SHOT_SIZES),
    )


def render_conversation(turns: list[dict]) -> str:
    """Flatten a role-labeled conversation into one prompt string.

    A connected CLIP generates from a single prompt string, so the planner
    never depends on a model's own chat state or tool-calling support.
    """
    lines = []
    for turn in turns:
        role = turn.get("role", "user").upper()
        content = turn.get("content", "")
        lines.append(f"[{role}]\n{content}")
    return "\n\n".join(lines)
