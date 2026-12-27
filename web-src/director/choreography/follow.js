// A camera that travels with a subject. The move is written as ordinary camera
// keys, so it can be edited, exported and rendered like any other.

import { cloneCamera, sampleCamera, sampleObjectWorldTransform } from "../core.js";
import { isAnimal, isPerson, modelExtent, stateBounds } from "../shot-framing.js";
import { mountFit } from "./animals.js";
import { flat, fromLocal, nearestAngle, toLocal, yawTowards } from "./space.js";
import { vehicleFit } from "./vehicles.js";

export const FOLLOW_SIDES = Object.freeze(["side", "left", "right", "front", "behind"]);

const KEY_EVERY = 8;
/** Closer than this, a bird's wings leave the frame. */
const NEAREST = 1.5;
const ASPECT = 16 / 9;
// Where the camera stands around the subject, as an angle from its heading.
const ANGLE = { side: 90, left: 90, right: -90, front: 0, behind: 180 };

/** Two passes of a moving average: quick changes become a camera's ease. */
function smooth(values, radius) {
  const pass = (list) => list.map((_, i) => {
    let sum = 0;
    for (let k = i - radius; k <= i + radius; k += 1) sum += list[Math.min(list.length - 1, Math.max(0, k))];
    return sum / (2 * radius + 1);
  });
  return pass(pass(values));
}

/** The vehicle or mount a person sits on at a frame, if any. */
function carrierOf(state, subject, position, frame) {
  if (!isPerson(subject)) return null;
  return state.objects.find((object) => {
    const fit = object.enabled === false ? null : object.asset_kind === "vehicle" ? vehicleFit(object) : isAnimal(object) && mountFit(object);
    if (!fit) return false;
    const { position: origin, rotation } = sampleObjectWorldTransform(state.objects, object, frame);
    const { size } = fit;
    const [x, y, z] = toLocal(position, origin, rotation[1]);
    return Math.abs(x) < size[0] / 2 && Math.abs(z) < size[2] / 2 && Math.abs(y) < size[1];
  }) || null;
}

/** Size [width, height, depth] in metres of what has to stay in frame. */
function extentOf(state, object, frame) {
  if (object.asset_kind === "vehicle") return vehicleFit(object).size;
  if (isAnimal(object)) return modelExtent(object);
  const { min, max } = stateBounds(state.objects, object, frame);
  const height = max[1] - min[1];
  return isPerson(object) ? [0.6, height, 0.6] : [max[0] - min[0], height, max[2] - min[2]];
}

/**
 * @param track the camera; its lens is kept
 * @returns camera keys from startFrame to endFrame
 */
export function followKeys(state, track, subject, { side = "side", distance, height, startFrame, endFrame }) {
  const lens = cloneCamera(track.keyframes?.length ? sampleCamera(track, startFrame, state.objects) : track.camera);
  const frames = Array.from({ length: endFrame - startFrame + 1 }, (_, i) => startFrame + i);
  const fps = state.fps || 24;
  const tan = Math.tan((lens.fov * Math.PI) / 360);
  const path = frames.map((frame) => sampleObjectWorldTransform(state.objects, subject, frame));

  if (path.every(({ position }) => Math.hypot(...position.map((v, axis) => v - path[0].position[axis])) < 0.05)) {
    throw Object.assign(new Error(`${subject.id} does not move, a clip plays on the spot: write an object.perform for it before camera.follow`), { code: "NOTHING_TO_FOLLOW" });
  }

  const headings = [];
  for (let i = 0; i < frames.length; i += 1) {
    const [a, b] = [path[Math.max(0, i - 1)].position, path[Math.min(frames.length - 1, i + 1)].position];
    // Someone who climbs in or steps out moves sideways; that is not a heading.
    const { rotation } = path[i];
    const sideways = (isPerson(subject) || isAnimal(subject)) && Math.abs(nearestAngle(yawTowards(a, b), rotation[1]) - rotation[1]) > 50;
    headings.push(flat(a, b) * (fps / 2) > 0.4 && !sideways ? yawTowards(a, b) : null);
  }
  let heading = headings.find((value) => value !== null) ?? path[0].rotation[1];
  if (side === "side") {
    // Stay on the side the camera is on already, and never cross over.
    const at = toLocal(lens.position, path[0].position, heading);
    if (at[0] < 0) heading += 180;
  }
  const turn = side === "side" ? 180 : 360;
  const angles = headings.map((value) => { if (value !== null) heading = nearestAngle(value, heading, turn); return heading; });

  const aims = [], distances = [], heights = [];
  for (const [i, frame] of frames.entries()) {
    const { position } = path[i];
    const carrier = carrierOf(state, subject, position, frame);
    const size = extentOf(state, carrier || subject, frame);
    const [near, wide] = side === "front" || side === "behind" ? [size[2], size[0]] : [size[0], size[2]];
    const room = Math.max(size[1] * 1.7, (wide * 1.35) / ASPECT) / (2 * tan) + near / 2;
    distances.push(distance ? (carrier ? Math.max(distance, room) : distance) : Math.max(NEAREST, room));
    aims.push(carrier ? 0.9 : isPerson(subject) ? size[1] * 0.6 : size[1] / 2);
    // At eye level, but never looking down on something small.
    heights.push(height ?? Math.max(size[1] * 0.85, Math.min(1.3, distances.at(-1) * 0.3)));
  }

  const soft = (values, seconds) => smooth(values, Math.max(1, Math.round(seconds * fps)));
  const [x, y, z] = [0, 1, 2].map((axis) => soft(path.map(({ position }) => position[axis]), 0.12));
  const [angle, far, aim, eye] = [soft(angles, 0.35), soft(distances, 0.35), soft(aims, 0.25), soft(heights, 0.35)];

  const keys = [];
  for (let i = 0; i < frames.length; i += 1) {
    if (i % KEY_EVERY && i !== frames.length - 1) continue;
    if (i !== frames.length - 1 && frames.length - 1 - i < KEY_EVERY / 2) continue;
    const target = [x[i], y[i] + aim[i], z[i]];
    const position = fromLocal([0, 0, far[i]], [x[i], y[i] + eye[i], z[i]], angle[i] + ANGLE[side]);
    keys.push({ frame: frames[i], camera: { ...cloneCamera(lens), position, target }, interpolation: "bezier" });
  }
  return keys;
}
