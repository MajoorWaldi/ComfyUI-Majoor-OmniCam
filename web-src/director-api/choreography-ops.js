// object.perform and camera.follow: checks on their input, and their handlers.

import { UI_DIRTY } from "../director/ui-dirty.js";
import { sanitizeMotion } from "../assets/character/motion-state.js";
import { FOLLOW_SIDES, followKeys } from "../director/choreography/follow.js";
import { ACTIONS, MOVES, perform } from "../director/choreography/perform.js";
import { DirectorApiError } from "./errors.js";

export const MAX_PERFORM_STEPS = 24;
/** Faster than this, a performance squeezed into the timeline looks sped up. */
const NOTICEABLE_PACE = 1.35;

const finite = (value) => typeof value === "number" && Number.isFinite(value);
const isPlace = (value) => (typeof value === "string" && value.length > 0)
  || (Array.isArray(value) && [2, 3].includes(value.length) && value.every(finite));

function checkRange(operation, index) {
  for (const field of ["startFrame", "endFrame"]) {
    if (operation[field] !== undefined && !(Number.isInteger(operation[field]) && operation[field] >= 0)) {
      throw new DirectorApiError("BAD_FRAME", `${field} must be a non-negative integer frame`, index);
    }
  }
}

function checkObjectId(operation, index) {
  if (typeof operation.objectId !== "string" || !operation.objectId) {
    throw new DirectorApiError("BAD_ID", "objectId must be a non-empty string", index);
  }
}

export function validatePerform(operation, index) {
  checkObjectId(operation, index);
  checkRange(operation, index);
  const { steps } = operation;
  if (!Array.isArray(steps) || !steps.length || steps.length > MAX_PERFORM_STEPS) {
    throw new DirectorApiError("BAD_VALUE", `object.perform needs 1 to ${MAX_PERFORM_STEPS} steps`, index);
  }
  for (const [n, step] of steps.entries()) {
    const bad = (message) => { throw new DirectorApiError("BAD_STEP", `steps[${n}]: ${message}`, index); };
    if (!ACTIONS.includes(step?.action)) bad(`"action" must be one of: ${ACTIONS.join(", ")}`);
    if (MOVES.includes(step.action) && !isPlace(step.to)) bad(`${step.action} needs "to": [x, 0, z] or an object id`);
    if (step.action === "drive" && step.to !== undefined && !isPlace(step.to)) bad('drive takes "to": [x, 0, z] or an object id');
    if (step.action === "throw" && typeof step.at !== "string") bad('throw needs "at": the id of the target');
    if (step.action === "enter" && typeof step.vehicle !== "string") bad('enter needs "vehicle": its id');
    for (const field of ["speed", "seconds"]) {
      if (step[field] !== undefined && !(finite(step[field]) && step[field] > 0)) bad(`${field} must be a positive number`);
    }
  }
}

export function validateFollow(operation, index) {
  checkObjectId(operation, index);
  checkRange(operation, index);
  if (operation.side !== undefined && !FOLLOW_SIDES.includes(operation.side)) {
    throw new DirectorApiError("BAD_VALUE", `side must be one of: ${FOLLOW_SIDES.join(", ")}`, index);
  }
  if (operation.distance !== undefined && !(finite(operation.distance) && operation.distance > 0)) {
    throw new DirectorApiError("BAD_VALUE", "distance must be a positive number", index);
  }
  if (operation.height !== undefined && !finite(operation.height)) {
    throw new DirectorApiError("BAD_VALUE", "height must be a finite number", index);
  }
}

/** Refusals of the choreography, as the Director API's own errors. */
function reported(work) {
  try {
    return work();
  } catch (error) {
    if (!error.code) throw error;
    throw new DirectorApiError(error.code, error.message);
  }
}

export function applyPerform(state, operation) {
  const result = reported(() => perform(state, operation));
  for (const object of state.objects) {
    if (object.character?.motion) object.character.motion = sanitizeMotion(object.character.motion);
  }
  const warning = result.extended
    ? `the timeline is now ${state.duration_frames} frames long, so that the action keeps a natural pace`
    : result.pace > NOTICEABLE_PACE && `the action was sped up ${result.pace.toFixed(1)} times to fit before frame ${result.endFrame}`;
  return {
    dirtyMask: UI_DIRTY.viewport | UI_DIRTY.previews | UI_DIRTY.outliner | UI_DIRTY.timeline | UI_DIRTY.inspector | UI_DIRTY.status,
    outcome: { objectId: operation.objectId, endFrame: result.endFrame, objects: result.objects },
    ...(warning ? { warning } : {}),
  };
}

export function applyFollow(state, operation, track) {
  const subject = state.objects.find((object) => object.id === operation.objectId);
  if (!subject) throw new DirectorApiError("UNKNOWN_OBJECT", `${operation.objectId} does not exist`);
  const last = (state.duration_frames || 1) - 1;
  const { startFrame = 0 } = operation;
  const endFrame = Math.min(last, operation.endFrame ?? last);
  if (startFrame >= endFrame) throw new DirectorApiError("BAD_RANGE", `camera.follow needs startFrame before endFrame (last frame: ${last})`);

  const keys = reported(() => followKeys(state, track, subject, { ...operation, startFrame, endFrame }));
  const others = (track.keyframes || []).filter((key) => key.frame < startFrame || key.frame > endFrame);
  track.keyframes = [...others, ...keys].sort((a, b) => a.frame - b.frame);
  if (startFrame === 0) track.camera = { ...keys[0].camera };
  // The keys carry the aim; a live look-at would override it.
  track.target_object_id = null;
  track.aim_bone = null;
  if (track.id === state.active_camera_id) Object.assign(state, { keyframes: track.keyframes, target_object_id: null, aim_bone: null });
  return { dirtyMask: UI_DIRTY.viewport | UI_DIRTY.previews | UI_DIRTY.timeline | UI_DIRTY.inspector };
}
