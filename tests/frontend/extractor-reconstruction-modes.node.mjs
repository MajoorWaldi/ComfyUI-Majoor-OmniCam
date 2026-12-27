import assert from "node:assert/strict";
import test from "node:test";

import { RECONSTRUCTION_STATES } from "../../web-src/extractor/reconstruction/state.js";
import {
  DEFAULT_BLOCKOUT_LABELS,
  resolveSemanticLabels,
  textToLabels,
} from "../../web-src/extractor/reconstruction/taxonomy.js";

test("frontend RECONSTRUCTION_STATES mirrors the backend semantic + scan stages", () => {
  for (const s of [
    "REGISTER_VIEWS",
    "SEGMENT_SCENE",
    "FUSE_VIEWS",
    "FIT_BLOCKOUT",
    "BUILD_REFERENCE",
  ]) {
    assert.ok(RECONSTRUCTION_STATES.includes(s), `${s} missing from RECONSTRUCTION_STATES`);
  }
  // legacy states still present
  for (const s of ["PREPARING", "INFER_GEOMETRY", "BUILD_MESH", "DONE", "FAILED"]) {
    assert.ok(RECONSTRUCTION_STATES.includes(s));
  }
});

test("taxonomy: 20 defaults, dedup preserves order, text round-trips", () => {
  assert.equal(DEFAULT_BLOCKOUT_LABELS.length, 20);
  assert.deepEqual(resolveSemanticLabels(["Chair", "chair", " table "]), ["Chair", "table"]);
  assert.deepEqual(resolveSemanticLabels([]), DEFAULT_BLOCKOUT_LABELS);
  assert.deepEqual(textToLabels("chair, table\nsofa"), ["chair", "table", "sofa"]);
});
