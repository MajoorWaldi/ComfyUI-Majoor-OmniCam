import test from "node:test";
import assert from "node:assert/strict";

import { defaultState, project, sanitizeState } from "../../web-src/director/core.js";
import { executeDirectorTransaction } from "../../web-src/director-api/transaction.js";
import { SHOT_SIZES, defaultSubject, frameShot, stateBounds } from "../../web-src/director/shot-framing.js";

const CAMERA = { position: [4, 2, 4], target: [0, 1, 0], fov: 35, roll: 3, camera_type: "perspective", zoom: 1, near: 0.01, far: 1000 };
const PERSON = { id: "hero", type: "human", position: [0, 0, 0], rotation: [0, 0, 0], size: [0.7, 1.8, 0.4] };

test("every size keeps the direction, lens and roll, and gets wider in order", () => {
  const bounds = stateBounds([PERSON], PERSON, 0);
  let previous = 0;
  for (const shot of SHOT_SIZES) {
    const framed = frameShot(CAMERA, bounds, shot, { person: true });
    const away = framed.position.map((value, axis) => value - framed.target[axis]);
    const distance = Math.hypot(...away);
    assert.ok(distance > previous, shot);
    assert.ok(Math.abs(away[0] - away[2]) < 1e-9 && away[1] > 0, "direction kept");
    assert.deepEqual([framed.fov, framed.roll], [35, 3]);
    previous = distance;
  }
});

test("a person's full shot holds head and feet; a close-up holds the face", () => {
  const front = { ...CAMERA, position: [0, 1, 5] };
  const bounds = stateBounds([PERSON], PERSON, 0);
  const y = (camera, height) => project([0, height, 0.2], camera, 1280, 720)[1];
  const full = frameShot(front, bounds, "full_shot", { person: true });
  assert.ok(y(full, 1.8) > 0 && y(full, 0) < 720);
  const close = frameShot(front, bounds, "close_up", { person: true });
  assert.ok(y(close, 1.8) > 0 && y(close, 1.55) < 720);
  assert.ok(y(close, 1.0) > 720, "the waist is out of frame");
});

test("an orthographic camera is framed with zoom, not distance", () => {
  const framed = frameShot({ ...CAMERA, camera_type: "orthographic" }, { min: [-1, 0, -1], max: [1, 2, 1] }, "medium_shot");
  assert.ok(Math.abs(10 / framed.zoom - 2 / 0.46) < 1e-9);
});

test("the default subject skips the floor and lights", () => {
  const objects = [{ id: "g", type: "ground" }, { id: "sun", type: "sun_light" }, { id: "box", type: "cube" }, PERSON];
  assert.equal(defaultSubject(objects).id, "hero");
  assert.equal(defaultSubject(objects.slice(0, 2)), null);
});

function makeUi() {
  const state = defaultState();
  state.objects = [PERSON, { id: "box", type: "cube", position: [2, 1, 0], rotation: [0, 0, 0], size: [2, 2, 2] }];
  return {
    state: sanitizeState(state), frame: 0, selectedObjectIds: new Set(), selectedKeyFrame: 0,
    checkpoint() {}, serialize() {}, render() {}, refreshObjects() {}, refreshKeys() {}, refreshInspector() {},
    sampleCamera: () => ({}),
  };
}
const run = (ui, ...operations) => executeDirectorTransaction(ui, { version: 1, id: "tx", description: "frame", operations });

test("camera.frame_shot writes one key per framing, so two of them are a push-in", () => {
  const ui = makeUi();
  const result = run(
    ui,
    { type: "camera.frame_shot", objectId: "hero", shot: "full_shot", frame: 0 },
    { type: "camera.frame_shot", objectId: "hero", shot: "close_up", frame: 40 },
  );
  assert.equal(result.ok, true, JSON.stringify(result));
  const at = (frame) => ui.state.cameras[0].keyframes.find((key) => key.frame === frame).camera;
  const distance = (camera) => Math.hypot(...camera.position.map((value, axis) => value - camera.target[axis]));
  assert.ok(distance(at(40)) < distance(at(0)) / 3);
});

test("camera.frame_shot rejects unknown sizes, objects and frames", () => {
  const cases = [[{ shot: "cowboy" }, "BAD_VALUE"], [{ objectId: "ghost" }, "UNKNOWN_OBJECT"], [{ frame: 9999 }, "FRAME_OUT_OF_RANGE"]];
  for (const [bad, code] of cases) {
    const result = run(makeUi(), { type: "camera.frame_shot", objectId: "hero", shot: "close_up", ...bad });
    assert.equal(result.error?.code, code);
  }
});
