import test from "node:test";
import assert from "node:assert/strict";

import { SET_IDS, facingYaw, listSets, setAssetIds, setOperations } from "../../web-src/assets/scene-sets.js";
import { assetDetailsMarkup } from "../../web-src/assets/details.js";
import { applyDirectorOperation } from "../../web-src/director-api/apply.js";
import { MAX_OPERATIONS_PER_TRANSACTION } from "../../web-src/director-api/constants.js";
import { validateDirectorTransaction } from "../../web-src/director-api/validate.js";

const row = (id) => ({ id, name: id, kind: id.split(".")[1], file: `builtin/${id}.glb`, base_size: [1, 2, 1], tags: [], source: "default",
  rig: id.includes("character") ? { profile: "omnicam_humanoid_v1", bone_map: { root: "Hips" } } : null });

test("every set compiles to one valid transaction grouped under its locator", () => {
  for (const id of SET_IDS) {
    const set = listSets().find((item) => item.id === `set.${id}`);
    const definitions = new Map(setAssetIds(set.id).map((key) => [key, row(key)]));
    const operations = setOperations(set, definitions, { point: [5, 0, 1], seed: "s" });
    assert.ok(operations.length <= MAX_OPERATIONS_PER_TRANSACTION, id);
    assert.equal(operations.length, set.pieces + 1);
    validateDirectorTransaction({ directorRevision: 0 }, { version: 1, id: "tx", description: "Add a set", operations });

    const state = { objects: [] };
    for (const operation of operations) applyDirectorOperation({ state, operation });
    const [group, ...pieces] = state.objects;
    assert.equal(group.type, "null");
    assert.deepEqual(group.position, [5, 0, 1]);
    assert.deepEqual(group.size, [1, 1, 1]); // a scaled locator would resize the whole set
    assert.equal(new Set(state.objects.map((item) => item.id)).size, state.objects.length);
    assert.ok(pieces.every((item) => item.parent_id === group.id));
    assert.ok(pieces.filter((item) => item.character).every((item) => item.character.motion?.clip_id));
  }
});

test("a set opens towards the viewer in 45-degree steps", () => {
  assert.equal(facingYaw([6, 4, 6], [0, 1, 0]), 45);
  assert.equal(facingYaw([0.3, 2, 9], [0, 1, 0]), 0);
  assert.equal(facingYaw([-7, 2, 0], [0, 1, 0]), -90);
  assert.equal(facingYaw([0, 9, 0], [0, 0, 0]), 0);
  assert.equal(facingYaw(undefined, undefined), 0);
});

test("a set is found by name", () => {
  assert.deepEqual(listSets("street").map((item) => item.id), ["set.street"]);
});

test("details show the real size, and only a user row can be edited", () => {
  const builtin = assetDetailsMarkup({ ...row("omnicam.prop.sofa_01"), base_size: [2.1, 0.85, 0.9] });
  assert.match(builtin, /2\.1 × 0\.85 × 0\.90 m/);
  assert.ok(!builtin.includes("asset-remove"));
  const mine = assetDetailsMarkup({ ...row("omnicam.prop.sofa_01"), name: "<b>", source: "user", available: false });
  assert.ok(mine.includes("asset-remove") && mine.includes("&lt;b&gt;") && mine.includes("missing"));
});
