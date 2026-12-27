import test from "node:test";
import assert from "node:assert/strict";

import { defaultState, sampleCamera, sampleObjectTransform, sanitizeState } from "../../web-src/director/core.js";
import { activeClipIndex, motionClips } from "../../web-src/assets/character/motion-state.js";
import { compileInstance } from "../../web-src/assets/instantiate.js";
import { executeDirectorTransaction } from "../../web-src/director-api/transaction.js";
import { modelExtent, stateBounds } from "../../web-src/director/shot-framing.js";

const SIZES = {
  dog_01: [0.21, 0.76, 1.15], cat_01: [0.12, 0.47, 0.63], horse_01: [0.5, 2.13, 2.66], cow_01: [0.6, 1.47, 2.37],
  bird_01: [0.19, 0.22, 0.44], human_male_01: [0.6, 1.82, 0.3],
};
const place = (key, id, point, yaw = 0) => {
  const [kind, name] = key.split(".");
  return { ...compileInstance({ id: `omnicam.${key}`, kind, base_size: SIZES[name], file: `${name}.glb` }, { point, rotation: [0, yaw, 0] }), id };
};

function makeUi(...objects) {
  const state = sanitizeState(defaultState());
  Object.assign(state, { duration_frames: 240, fps: 24, objects });
  return {
    state: sanitizeState(state), frame: 0, selectedObjectIds: new Set(),
    checkpoint() {}, serialize() {}, refreshObjects() {}, refreshKeys() {}, refreshInspector() {}, render() {}, sampleCamera: () => ({}),
  };
}
const run = (ui, ...operations) => executeDirectorTransaction(ui, { version: 1, id: `tx_${Math.random()}`, description: "act", operations });
const act = (ui, objectId, steps, ...more) => run(ui, { type: "object.perform", objectId, steps }, ...more);
const get = (ui, id) => ui.state.objects.find((object) => object.id === id);
const at = (ui, id, frame) => sampleObjectTransform(get(ui, id), frame).position;
const clips = (ui, id) => motionClips(get(ui, id).character.motion).map((clip) => clip.clip_id);

test("an animal keeps its real size and stands on its origin", () => {
  const horse = place("animal.horse_01", "horse", [1, 0, 0], 90);
  const [width, height, length] = modelExtent(horse);
  assert.ok(Math.abs(height - 2.13) < 0.01 && Math.abs(length - 2.66) < 0.01 && width < 0.6);
  const { min, max } = stateBounds([horse], horse, 0);
  assert.ok(min[1] === 0 && Math.abs(max[0] - min[0] - length) < 0.01, "turned sideways, its length is along X");
});

test("a dog runs, sits, and the camera follows it down at its height", () => {
  const ui = makeUi(place("animal.dog_01", "dog", [0, 0, 0]));
  const result = act(ui, "dog", [{ action: "run", to: [12, 0, 0] }, { action: "sit" }], { type: "camera.follow", objectId: "dog" });
  assert.equal(result.ok, true, result.error?.message);
  assert.deepEqual(clips(ui, "dog"), ["Run", "Sit"]);
  assert.ok(Math.abs(at(ui, "dog", result.outcomes[0].endFrame)[0] - 12) < 0.01);
  const camera = sampleCamera(ui.state.cameras[0], 40, ui.state.objects);
  assert.ok(camera.target[1] < 0.8 && camera.position[1] < 1);
  assert.ok(Math.hypot(...camera.position.map((v, i) => v - camera.target[i])) < 5);
});

test("someone mounts a horse, rides it and gets off", () => {
  const ui = makeUi(place("character.human_male_01", "man", [-4, 0, 0]), place("animal.horse_01", "horse", [0, 0, 0], 90));
  const result = act(ui, "man", [{ action: "walk", to: "horse" }, { action: "enter", vehicle: "horse" }, { action: "run", to: [25, 0, 0] }, { action: "exit" }]);
  assert.equal(result.ok, true, result.error?.message);
  assert.ok(clips(ui, "man").includes("Ride"));
  assert.deepEqual(clips(ui, "horse").slice(-3), ["Walk", "Run", "Idle"]);
  const riding = motionClips(get(ui, "horse").character.motion).find((clip) => clip.clip_id === "Run").start_frame + 5;
  const [man, horse] = [at(ui, "man", riding), at(ui, "horse", riding)];
  assert.ok(Math.hypot(man[0] - horse[0], man[2] - horse[2]) < 0.4 && man[1] > 0.6 && man[1] < 0.9);
  assert.ok(Math.abs(at(ui, "man", 239)[1]) < 0.01, "back on the ground");
});

test("a bird flies up and stays in flight", () => {
  const ui = makeUi(place("animal.bird_01", "bird", [0, 0, 0]));
  act(ui, "bird", [{ action: "eat" }, { action: "fly", to: [10, 4, 0] }]);
  assert.deepEqual(clips(ui, "bird"), ["Eat", "Fly"]);
  assert.ok(Math.abs(at(ui, "bird", 239)[1] - 4) < 0.01);
});

test("an animal takes clips but no poses, and refuses what it cannot do", () => {
  const scene = () => makeUi(place("animal.cat_01", "cat", [0, 0, 0]), place("character.human_male_01", "man", [-4, 0, 0]));
  const ui = scene();
  assert.equal(run(ui, { type: "character.set_motion", objectId: "cat", motion: { clip_id: "Sit" } }).ok, true);
  assert.equal(get(ui, "cat").character.motion.clip_id, "Sit");
  assert.equal(run(scene(), { type: "character.set_pose", objectId: "cat", pose: { preset_id: "neutral", joints: {} } }).error.code, "NOT_A_CHARACTER");
  assert.equal(act(scene(), "cat", [{ action: "throw", at: "man" }]).error.code, "BAD_STEP");
  assert.equal(act(scene(), "man", [{ action: "enter", vehicle: "cat" }]).error.code, "BAD_VEHICLE");
  assert.equal(act(scene(), "man", [{ action: "fly", to: [0, 3, 0] }]).error.code, "BAD_STEP");
});

test("a thrower and a walker stop short of an animal", () => {
  const ui = makeUi(place("character.human_male_01", "man", [-9, 0, 0]), place("animal.cow_01", "cow", [0, 0, 0]));
  assert.equal(act(ui, "man", [{ action: "walk", to: "cow" }]).ok, true);
  assert.ok(at(ui, "man", 239)[0] < -1.5);
  assert.ok(activeClipIndex(get(ui, "man").character.motion, 239) > 0);
});

test("a ride that turns round ends at its goal", () => {
  for (const goal of [[20, 0, 0], [3, 0, -17], [-11, 0, 7]]) {
    const ui = makeUi(place("character.human_male_01", "man", [-5, 0, 0]), place("animal.horse_01", "horse", [0, 0, 0]));
    act(ui, "man", [{ action: "enter", vehicle: "horse" }, { action: "run", to: goal }]);
    const end = at(ui, "horse", ui.state.duration_frames - 1);
    assert.ok(Math.hypot(end[0] - goal[0], end[2] - goal[2]) < 0.01, `${end} instead of ${goal}`);
  }
});

test("camera.follow asks for an action when its subject stays put", () => {
  const ui = makeUi(place("animal.dog_01", "dog", [0, 0, 0]));
  const { error } = run(ui, { type: "character.set_motion", objectId: "dog", motion: { clip_id: "Run" } }, { type: "camera.follow", objectId: "dog" });
  assert.equal(error.code, "NOTHING_TO_FOLLOW");
  assert.match(error.message, /object\.perform/);
});
