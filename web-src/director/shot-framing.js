// Frames a subject at a named shot size by moving the camera along its current
// viewing direction; lens and roll are kept. The sizes are the ones
// omnicam/core/camera_semantics.py names in compiled prompts, so framing a
// close-up here is also what the prompt calls a close-up.

import { MODEL_UNIT } from "../assets/instantiate.js";
import { add, mul, norm, sampleObjectWorldTransform, sub } from "./core.js";

// coverage: subject height / frame height. aim: height the camera looks at,
// from the subject's base (0) to its top (1). A person's sizes are cut at the
// eyes, shoulders, chest, waist and knees, so they overflow the frame.
const PERSON_SHOTS = {
  extreme_close_up: { coverage: 7, aim: 0.93 },
  close_up: { coverage: 4, aim: 0.88 },
  medium_close_up: { coverage: 2.7, aim: 0.82 },
  medium_shot: { coverage: 1.9, aim: 0.74 },
  medium_long_shot: { coverage: 1.35, aim: 0.63 },
  full_shot: { coverage: 0.85, aim: 0.5 },
  wide_shot: { coverage: 0.42, aim: 0.5 },
  extreme_wide_shot: { coverage: 0.15, aim: 0.5 },
};
const OBJECT_SHOTS = {
  extreme_close_up: { coverage: 1.1, aim: 0.5 },
  close_up: { coverage: 0.82, aim: 0.5 },
  medium_close_up: { coverage: 0.63, aim: 0.5 },
  medium_shot: { coverage: 0.46, aim: 0.5 },
  medium_long_shot: { coverage: 0.31, aim: 0.5 },
  full_shot: { coverage: 0.2, aim: 0.5 },
  wide_shot: { coverage: 0.1, aim: 0.5 },
  extreme_wide_shot: { coverage: 0.04, aim: 0.5 },
};

export const SHOT_SIZES = Object.freeze(Object.keys(PERSON_SHOTS));

const NOT_A_SUBJECT = ["ground", "null", "sun_light", "point_light", "spot_light"];

export function isPerson(object) {
  return object?.type === "human" || object?.asset_kind === "character";
}

export const isAnimal = (object) => object?.asset_kind === "animal";

/** Width, height and length in metres of a library model of known proportions. */
export function modelExtent(object) {
  const proportions = object.proportions || [1, 1, 1];
  return proportions.map((part, axis) => Math.abs(object.size?.[axis] ?? 1) * MODEL_UNIT * part);
}

/** The object to frame when none is named: the subject, else the first real object. */
export function defaultSubject(objects) {
  const usable = (objects || []).filter((object) => object.enabled !== false && !NOT_A_SUBJECT.includes(object.type));
  return usable.find((object) => object.semantic === "subject")
    || usable.find((object) => object.id === "subject")
    || usable.find(isPerson)
    || usable.find(isAnimal)
    || usable[0]
    || null;
}

/** World bounds from the scene state alone, for callers without a viewport. */
export function stateBounds(objects, object, frame) {
  const { position, rotation, size } = sampleObjectWorldTransform(objects, object, frame);
  if (isAnimal(object)) {
    const [width, tall, length] = modelExtent({ ...object, size });
    const [s, c] = [Math.sin, Math.cos].map((f) => Math.abs(f((rotation[1] * Math.PI) / 180)));
    const [x, z] = [(width * c + length * s) / 2, (width * s + length * c) / 2];
    return { min: [position[0] - x, position[1], position[2] - z], max: [position[0] + x, position[1] + tall, position[2] + z] };
  }
  // The mannequin and library characters stand on their origin, and a
  // character's size is a scale of the normalised model.
  const height = Math.abs(size[1]) * (object.asset_kind === "character" && object.type !== "human" ? MODEL_UNIT : 1);
  const base = isPerson(object) ? position[1] : position[1] - height / 2;
  const half = [Math.abs(size[0]) / 2, Math.abs(size[2]) / 2];
  return {
    min: [position[0] - half[0], base, position[2] - half[1]],
    max: [position[0] + half[0], base + height, position[2] + half[1]],
  };
}

export function frameShot(camera, bounds, shot, { person = false } = {}) {
  const { coverage, aim } = (person ? PERSON_SHOTS : OBJECT_SHOTS)[shot];
  const extent = sub(bounds.max, bounds.min);
  const height = extent[1] > 0.05 ? extent[1] : Math.max(...extent, 0.05);
  const target = [
    (bounds.min[0] + bounds.max[0]) / 2,
    bounds.min[1] + extent[1] * aim,
    (bounds.min[2] + bounds.max[2]) / 2,
  ];
  const offset = sub(camera.position, camera.target);
  const away = Math.hypot(...offset) > 1e-6 ? norm(offset) : [0, 0, 1];
  const visible = height / coverage;
  if (camera.camera_type === "orthographic") {
    // An orthographic view is 10 / zoom units tall whatever the distance.
    return { ...camera, target, position: add(target, offset), zoom: 10 / visible };
  }
  // Measured from the subject's near face, so the camera never ends up inside it.
  const depth = (Math.abs(away[0]) * extent[0] + Math.abs(away[2]) * extent[2]) / 2;
  const distance = visible / (2 * Math.tan((camera.fov * Math.PI) / 360)) + depth;
  return { ...camera, target, position: add(target, mul(away, distance)) };
}

/** Moves the active camera, and its key at the playhead, onto the shot. */
export function applyShotSize(ui, shot) {
  const track = ui.activeCameraTrack();
  const subject = ui.selectedObject?.() || defaultSubject(ui.state.objects);
  if (!subject || NOT_A_SUBJECT.includes(subject.type)) return { error: "no_subject" };
  if (track?.locked) return { error: "locked", name: track.name };
  ui.checkpoint("Frame shot size");
  const bounds = ui.webgl?.getObjectWorldBounds?.(subject.id) || stateBounds(ui.state.objects, subject, ui.frame);
  const framed = frameShot(ui.camera, bounds, shot, { person: isPerson(subject) });
  ui.beginCameraEdit();
  Object.assign(ui.camera, framed);
  aimTrackingAt(ui.state, track, subject, framed.target, ui.frame);
  ui.commitCameraEdit();
  ui.finishCameraEdit();
  ui.serialize();
  ui.refreshInspector();
  ui.updateHudCamera();
  ui.render();
  return { subject };
}

/** A camera tracking the framed object keeps tracking it, at the shot's height. */
export function aimTrackingAt(state, track, subject, target, frame) {
  if (!track || track.target_object_id !== subject.id) return;
  track.target_offset = sub(target, sampleObjectWorldTransform(state.objects, subject, frame).position);
  if (track.id === state.active_camera_id) state.target_offset = [...track.target_offset];
}
