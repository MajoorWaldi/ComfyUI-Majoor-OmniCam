import test from "node:test";
import assert from "node:assert/strict";

import { planTransform, sheetLayout, storyboardFrames } from "../../web-src/director/storyboard.js";
import { probeRange, rangeSampleFrames } from "../../web-src/viewport/control-pass.js";

test("a storyboard shows the ends, the keys and the cuts once each", () => {
  assert.deepEqual(
    storyboardFrames({ durationFrames: 100, keyframes: [{ frame: 0 }, { frame: 40 }, { frame: 400 }], cuts: [{ start: 40 }, { start: 60 }] }),
    [0, 40, 60, 99],
  );
  assert.deepEqual(storyboardFrames({ durationFrames: 1 }), [0]);
});

test("a heavily keyed shot is thinned but keeps its ends", () => {
  const frames = storyboardFrames({ durationFrames: 240, keyframes: Array.from({ length: 240 }, (_, frame) => ({ frame })) });
  assert.equal(frames.length, 11);
  assert.deepEqual([frames[0], frames.at(-1)], [0, 239]);
});

test("the sheet has one cell per still plus the plan, none overlapping", () => {
  const { cells, width, height } = sheetLayout(4, 480, 270);
  assert.equal(cells.length, 5);
  assert.equal(new Set(cells.map(({ x, y }) => `${x}:${y}`)).size, 5);
  for (const { x, y } of cells) assert.ok(x + 480 <= width && y + 270 <= height);
});

test("the plan keeps every point inside its frame at one scale", () => {
  const points = [[-10, 0], [10, 0], [0, 3]];
  const place = planTransform(points, 480, 270);
  for (const point of points) {
    const [x, y] = place(point);
    assert.ok(x >= 27.9 && x <= 452.1 && y >= 27.9 && y <= 242.1);
  }
  assert.ok(Math.abs((place([1, 0])[0] - place([0, 0])[0]) - (place([0, 1])[1] - place([0, 0])[1])) < 1e-9);
});

test("the depth range ignores the background and widens across frames", () => {
  const first = probeRange(new Float32Array([0, 0, 0, 0, 4, 0, 0, 1, 9, 0, 0, 1]));
  assert.deepEqual(first, { near: 4, far: 9 });
  assert.deepEqual(probeRange(new Float32Array([2, 0, 0, 1]), first), { near: 2, far: 9 });
  assert.equal(probeRange(new Float32Array(8)), null);
});

test("range sampling covers both ends without repeats", () => {
  assert.deepEqual(rangeSampleFrames(1), [0]);
  assert.deepEqual(rangeSampleFrames(3), [0, 1, 2]);
  const frames = rangeSampleFrames(240);
  assert.deepEqual([frames.length, frames[0], frames.at(-1)], [24, 0, 239]);
});
