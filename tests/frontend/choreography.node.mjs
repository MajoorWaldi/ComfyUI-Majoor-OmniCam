import test from "node:test";
import assert from "node:assert/strict";

import { defaultState, sampleCamera, sampleObjectTransform, sanitizeState } from "../../web-src/director/core.js";
import { activeClipIndex, motionBlend, motionClips } from "../../web-src/assets/character/motion-state.js";
import { compileInstance } from "../../web-src/assets/instantiate.js";
import { executeDirectorTransaction } from "../../web-src/director-api/transaction.js";
import { toLocal } from "../../web-src/director/choreography/space.js";

const RIG = { profile: "omnicam_humanoid_v1", bone_map: { root: "Hips" } };
const person = (id, point) => ({ ...compileInstance({ id: "omnicam.character.human_male_01", kind: "character", base_size: [0.6, 1.82, 0.3], rig: RIG, file: "m.glb" }, { point }), id });
const car = (id, point, yaw = 0) => ({ ...compileInstance({ id: "omnicam.vehicle.sedan_01", kind: "vehicle", base_size: [2.08, 1.42, 4.4], file: "c.glb" }, { point, rotation: [0, yaw, 0] }), id });

function makeUi(frames = 240) {
  const state = sanitizeState(defaultState());
  Object.assign(state, { duration_frames: frames, fps: 24, objects: [person("man", [-8, 0, 0]), person("rival", [4, 0, -5]), car("car", [3, 0, 3])] });
  return {
    state: sanitizeState(state), frame: 0, selectedObjectIds: new Set(),
    checkpoint() {}, serialize() {}, refreshObjects() {}, refreshKeys() {}, refreshInspector() {}, render() {}, sampleCamera: () => ({}),
  };
}

const run = (ui, ...operations) => executeDirectorTransaction(ui, { version: 1, id: `tx_${Math.random()}`, description: "act", operations });
const get = (ui, id) => ui.state.objects.find((object) => object.id === id);
const at = (ui, id, frame) => sampleObjectTransform(get(ui, id), frame);
const clipAt = (ui, id, frame) => { const { motion } = get(ui, id).character; return motionClips(motion)[activeClipIndex(motion, frame)].clip_id; };
const STORY = [
  { action: "run", to: [-1, 0, 0] }, { action: "throw", at: "rival" },
  { action: "enter", vehicle: "car" }, { action: "drive", to: [6, 0, 40] },
];

test("a character runs, throws a stone, gets in the car and is driven off", () => {
  const ui = makeUi(360);
  const result = run(ui, { type: "object.perform", objectId: "man", steps: STORY });
  assert.equal(result.ok, true, result.error?.message);
  assert.deepEqual(result.warnings, []);
  const clips = motionClips(get(ui, "man").character.motion).map((clip) => clip.clip_id);
  assert.deepEqual(clips.filter((clip, i) => clip !== clips[i - 1]), ["Run", "Throw", "Run", "Drive"]);

  const { endFrame } = result.outcomes[0];
  const man = at(ui, "man", endFrame), sedan = at(ui, "car", endFrame);
  assert.ok(Math.hypot(sedan.position[0] - 6, sedan.position[2] - 40) < 0.01);
  for (let frame = endFrame - 60; frame <= endFrame; frame += 5) {
    const seat = toLocal(at(ui, "man", frame).position, at(ui, "car", frame).position, at(ui, "car", frame).rotation[1]);
    assert.ok(Math.abs(seat[0] - 0.36) < 0.05 && Math.abs(seat[2] + 0.08) < 0.05, `frame ${frame}: ${seat}`);
  }
  assert.ok(Math.abs(man.rotation[1] - sedan.rotation[1]) < 0.01);
  assert.deepEqual(at(ui, "car", 0).position, [3, 0, 3]);
});

test("the stone leaves the hand, reaches the target, which reacts, then lies on the ground", () => {
  const ui = makeUi(360);
  run(ui, { type: "object.perform", objectId: "man", steps: STORY });
  const hit = motionClips(get(ui, "rival").character.motion).find((clip) => clip.clip_id === "Hit").start_frame;
  const impact = at(ui, "stone", hit).position;
  assert.ok(Math.hypot(impact[0] - 4, impact[2] + 5) < 0.35, String(impact));
  assert.ok(impact[1] > 1);
  assert.equal(clipAt(ui, "rival", hit - 2), "Idle");
  assert.ok(Math.abs(at(ui, "stone", 359).position[1] - 0.065) < 0.01);
  assert.ok(Math.hypot(at(ui, "stone", 0).position[0] + 8, at(ui, "stone", 0).position[2]) < 0.5);
});

test("a performance too long for the timeline extends it, unless an end frame is given", () => {
  const long = makeUi(96);
  const result = run(long, { type: "object.perform", objectId: "man", steps: STORY });
  assert.ok(long.state.duration_frames > 200);
  assert.match(result.warnings[0], /timeline is now \d+ frames/);

  const fixed = makeUi(96);
  const squeezed = run(fixed, { type: "object.perform", objectId: "man", steps: STORY, endFrame: 95 });
  assert.equal(fixed.state.duration_frames, 96);
  assert.match(squeezed.warnings[0], /sped up/);
  assert.equal(squeezed.outcomes[0].endFrame, 95);
});

test("nobody stops inside the person they run to, and a thrower keeps away", () => {
  const gap = (steps) => {
    const ui = makeUi(360);
    const { endFrame } = run(ui, { type: "object.perform", objectId: "man", steps }).outcomes[0];
    const [a, b] = [at(ui, "man", endFrame).position, at(ui, "rival", endFrame).position];
    return Math.hypot(a[0] - b[0], a[2] - b[2]);
  };
  assert.ok(gap([{ action: "run", to: [4, 0, -5] }]) >= 0.9);
  assert.ok(gap([{ action: "walk", to: "rival" }]) >= 0.9);
  assert.ok(gap([{ action: "run", to: [4, 0, -5] }, { action: "throw", at: "rival" }]) >= 3.9);
});

test("boarding from the far side goes around the car, not through it", () => {
  const ui = makeUi(360);
  run(ui, { type: "object.perform", objectId: "man", steps: [{ action: "enter", vehicle: "car" }] });
  const boarding = motionClips(get(ui, "man").character.motion).find((clip) => clip.clip_id === "Drive").start_frame - 9;
  for (let frame = 0; frame <= boarding; frame += 1) {
    const [x, , z] = toLocal(at(ui, "man", frame).position, [3, 0, 3], 0);
    assert.ok(Math.abs(x) > 1.04 || Math.abs(z) > 2.2, `frame ${frame} is inside the car: ${x}, ${z}`);
  }
});

test("any object can be moved, and a vehicle drives itself", () => {
  const ui = makeUi();
  assert.equal(run(ui, { type: "object.perform", objectId: "car", steps: [{ action: "drive" }] }).ok, true);
  assert.ok(Math.abs(at(ui, "car", 239).position[2] - 23) < 0.01);
});

test("camera.follow keeps its distance, stays on its side and backs away from the car", () => {
  const ui = makeUi(360);
  Object.assign(ui.state.cameras[0].camera, { position: [-8, 1.6, 6], target: [-8, 1, 0] });
  ui.state.cameras[0].keyframes = [{ frame: 0, camera: { ...ui.state.cameras[0].camera }, interpolation: "ease" }];
  const result = run(ui, { type: "object.perform", objectId: "man", steps: STORY }, { type: "camera.follow", objectId: "man" });
  assert.equal(result.ok, true, result.error?.message);
  const track = ui.state.cameras[0];
  const gap = (frame) => {
    const camera = sampleCamera(track, frame, ui.state.objects), man = at(ui, "man", frame).position;
    assert.ok(Math.hypot(camera.target[0] - man[0], camera.target[2] - man[2]) < 1, `frame ${frame} loses him`);
    return Math.hypot(camera.position[0] - man[0], camera.position[2] - man[2]);
  };
  const gaps = Array.from({ length: 36 }, (_, i) => gap(i * 10));
  assert.ok(Math.min(...gaps) > 3);
  assert.ok(gaps.at(-1) > gaps[0] + 1);
  assert.ok(sampleCamera(track, 0, ui.state.objects).position[2] > 3, "it starts on the side it was on");
  assert.equal(track.target_object_id, null);
});

test("camera.follow leaves keys outside its range alone", () => {
  const ui = makeUi();
  const track = ui.state.cameras[0];
  const before = track.keyframes[0].camera.position;
  run(ui, { type: "object.perform", objectId: "man", steps: [{ action: "walk", to: [10, 0, 0] }] });
  run(ui, { type: "camera.follow", objectId: "man", startFrame: 100, endFrame: 200, side: "behind", distance: 5 });
  assert.deepEqual(track.keyframes[0].camera.position, before);
  assert.ok(ui.state.cameras[0].keyframes.filter((key) => key.frame >= 100 && key.frame <= 200).length > 5);
});

test("bad steps are refused with the way to fix them", () => {
  for (const [steps, code] of [
    [[{ action: "fly", to: [0, 0, 0] }], "BAD_STEP"], [[{ action: "run" }], "BAD_STEP"], [[], "BAD_VALUE"],
    [[{ action: "drive", to: [0, 0, 9] }], "NOT_IN_VEHICLE"], [[{ action: "throw", at: "ghost" }], "UNKNOWN_OBJECT"],
  ]) assert.equal(run(makeUi(), { type: "object.perform", objectId: "man", steps }).error.code, code);
});

test("one clip blends into the next", () => {
  const motion = { clip_id: "Run", start_frame: 0, then: [{ clip_id: "Idle", start_frame: 24 }] };
  assert.equal(motionBlend(motion, 23, 24).length, 1);
  const [out, incoming] = motionBlend(motion, 25, 24);
  assert.ok(out.clip.clip_id === "Run" && incoming.weight > 0 && Math.abs(out.weight + incoming.weight - 1) < 1e-9);
  assert.deepEqual(motionBlend(motion, 40, 24).map(({ clip }) => clip.clip_id), ["Idle"]);
});
