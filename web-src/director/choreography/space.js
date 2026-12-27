// Ground-plane helpers. Yaw is in degrees: 0 faces +Z, 90 faces +X.

import { sampleObjectTransform } from "../core.js";

const RAD = Math.PI / 180;

export const flat = (from, to) => Math.hypot(to[0] - from[0], to[2] - from[2]);
export const yawTowards = (from, to) => Math.atan2(to[0] - from[0], to[2] - from[2]) / RAD;
/** The angle equivalent to `yaw` that is nearest to `reference`. */
export const nearestAngle = (yaw, reference, turn = 360) => yaw + turn * Math.round((reference - yaw) / turn);

/** A point given in the space of something standing at `origin`, turned by `yaw`. */
export function fromLocal([x, y, z], origin, yaw) {
  const s = Math.sin(yaw * RAD), c = Math.cos(yaw * RAD);
  return [origin[0] + x * c + z * s, origin[1] + y, origin[2] - x * s + z * c];
}

export function toLocal(point, origin, yaw) {
  const [x, y, z] = [point[0] - origin[0], point[1] - origin[1], point[2] - origin[2]];
  const s = Math.sin(yaw * RAD), c = Math.cos(yaw * RAD);
  return [x * c - z * s, y, x * s + z * c];
}

export function lerp(a, b, u) {
  return a.map((value, axis) => value + (b[axis] - value) * u);
}

/** Replaces an object's keys from the first given frame on; earlier ones stay. */
export function writeObjectKeys(object, keys) {
  if (!keys.length) return;
  const first = keys[0].frame;
  const held = sampleObjectTransform(object, first);
  const byFrame = new Map((object.keyframes || []).filter((key) => key.frame < first).map((key) => [key.frame, key]));
  for (const { frame, position, yaw } of keys) {
    byFrame.set(frame, {
      frame,
      transform: { position: [...position], rotation: [held.rotation[0], yaw, held.rotation[2]], size: [...held.size] },
      interpolation: "linear",
    });
  }
  object.keyframes = [...byFrame.values()].sort((a, b) => a.frame - b.frame);
}
