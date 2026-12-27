import test from "node:test";
import assert from "node:assert/strict";

import { createAgentCatalog } from "../../web-src/agent/catalog.js";
import { resolveAgentOperations } from "../../web-src/agent/operations.js";
import { readSceneEdit, SCENE_EDIT_WIDGET, watchSceneEdits } from "../../web-src/agent/scene-edit.js";

const model = (id, extra = {}) => ({ id, name: id, kind: id.split(".")[1], file: `${id}.glb`, base_size: [1, 2.5, 1], animations: [], ...extra });
const CLIPS = [{ id: "sit", name: "Sit", clip: "Sit" }];
const catalog = {
  definition: async (id) => (/^omnicam\.\w+\.\w+$/.test(id) ? model(id, id.includes("character") ? { animations: CLIPS } : {}) : null),
  search: async ({ search }) => (search === "chairs" ? [model("omnicam.prop.chair_01")] : []),
};
const emptyCard = { id: "subject", type: "card", enabled: true, asset: "", keyframes: [] };
const makeUi = (objects = []) => ({ state: { objects } });
const place = (assetId, id, extra) => ({ type: "asset.instantiate_by_id", assetId, id, ...extra });

test("a placed model keeps its point, turn, parent and clip", async () => {
  const [chair, woman] = await resolveAgentOperations(makeUi(), catalog, [
    place("omnicam.prop.chair_01", "chair", { position: [1, 0, 2], rotation: [0, 90, 0] }),
    place("character.human_female_01", "woman", { point: [1, 0, 2], parentId: "chair", clip: "sit" }),
  ]);
  assert.deepEqual([chair.type, chair.point, chair.rotation], ["asset.instantiate", [1, 0, 2], [0, 90, 0]]);
  assert.equal(woman.asset.id, "omnicam.character.human_female_01");
  assert.equal(woman.parentId, "prop_chair");
  assert.deepEqual(woman.motion, { clip_id: "Sit" });
});

test("later operations may use the id the Agent chose, and scale 1 keeps the real size", async () => {
  const [, turned] = await resolveAgentOperations(makeUi(), catalog, [
    place("omnicam.prop.chair_01", "chair"),
    { type: "object.transform", objectId: "chair", rotation: [0, 45, 0], scale: [1, 1, 2] },
  ]);
  assert.equal(turned.objectId, "prop_chair");
  assert.deepEqual(turned.scale, [1, 1, 2]);

  const small = { definition: async (id) => model(id, { base_size: [0.5, 1, 0.5] }) };
  const [, same] = await resolveAgentOperations(makeUi(), small, [
    place("omnicam.prop.cup_01", "cup"),
    { type: "object.transform", objectId: "cup", scale: [1, 1, 1] },
  ]);
  assert.deepEqual(same.scale, [0.4, 0.4, 0.4]);
});

test("an id that already exists in the scene is never redirected", async () => {
  const ui = makeUi([{ id: "chair", type: "cube" }]);
  const [, moved] = await resolveAgentOperations(ui, catalog, [
    place("omnicam.prop.chair_01", "chair"),
    { type: "object.transform", objectId: "chair", position: [0, 0, 0] },
  ]);
  assert.equal(moved.objectId, "chair");
});

test("a ready-made set is expanded, even when its whole catalogue line was copied", async () => {
  const operations = await resolveAgentOperations(makeUi(), catalog, [
    { type: "asset.place_set", setId: "set.bar | Bar", id: "bar", point: [3, 0, 0], rotation: [0, 90, 0] },
    { type: "object.transform", objectId: "bar", position: [4, 0, 0] },
  ]);
  assert.equal(operations[0].type, "object.create");
  assert.deepEqual([operations[0].position, operations[0].rotation], [[3, 0, 0], [0, 90, 0]]);
  assert.ok(operations.slice(1, -1).every((op) => op.type === "asset.instantiate" && op.parentId === operations[0].id));
  assert.equal(operations.at(-1).objectId, operations[0].id);
});

test("placing a set and its furniture again is refused, one extra piece is not", async () => {
  const set = { type: "asset.place_set", setId: "set.living_room" };
  await assert.rejects(
    resolveAgentOperations(makeUi(), catalog, [set, place("omnicam.prop.sofa_01", "a"), place("prop.armchair_01", "b")]),
    (error) => error.code === "ALREADY_IN_SET" && /sofa_01/.test(error.message),
  );
  await resolveAgentOperations(makeUi(), catalog, [set, place("omnicam.prop.sofa_01", "a")]);
});

test("a capital first letter in a field name is accepted", async () => {
  const [chair] = await resolveAgentOperations(makeUi(), catalog, [
    { type: "asset.instantiate_by_id", AssetId: "omnicam.prop.chair_01", Id: "chair", Point: [1, 0, 0] },
  ]);
  assert.deepEqual([chair.id, chair.point], ["chair", [1, 0, 0]]);
});

test("unknown sets, models and clips say what exists", async () => {
  const run = (operation) => resolveAgentOperations(makeUi(), catalog, [operation]);
  await assert.rejects(run({ type: "asset.place_set", setId: "set.moon" }), /set\.living_room/);
  await assert.rejects(run(place("moon", "m")), (error) => error.code === "UNKNOWN_ASSET" && /remove that operation/.test(error.message));
  await assert.rejects(run(place("omnicam.x.y.chairs_02", "c")), /Use one of: omnicam\.prop\.chair_01/);
  await assert.rejects(run(place("omnicam.a.environment.park_01", "p")), /asset\.place_set.*set\.park/);
  await assert.rejects(run(place("omnicam.character.human_female_01", "w", { clip: "Fly" })), /Its clips: Sit/);
});

test("the empty subject card makes room for models, a used one stays", async () => {
  const add = [place("omnicam.prop.chair_01", "chair")];
  const last = async (ui, operations = add) => (await resolveAgentOperations(ui, catalog, operations)).at(-1);
  assert.deepEqual(await last(makeUi([emptyCard])), { type: "object.set_enabled", objectId: "subject", value: false });
  assert.equal((await last(makeUi([{ ...emptyCard, asset: "photo.png" }]))).type, "asset.instantiate");
  const wired = { ...makeUi([emptyCard]), node: { graph: {}, inputs: [{ name: "image" }], getInputNode: () => ({ id: 3 }) } };
  assert.equal((await last(wired)).type, "asset.instantiate");
  const open = { ...makeUi([emptyCard]), workbench: { cardMediaById: new Map([["subject", {}]]) } };
  assert.equal((await last(open)).type, "asset.instantiate");
  const framed = [...add, { type: "camera.look_at", objectId: "subject" }];
  assert.equal((await last(makeUi([emptyCard]), framed)).type, "camera.look_at");
  assert.equal((await last(makeUi([emptyCard]), [{ type: "object.create", objectType: "cube" }])).type, "object.create");
});

test("the catalogue is described page by page, without paths or missing models", async () => {
  const rows = [
    model("omnicam.prop.chair_01", { base_size: [0.46, 0.92, 0.46] }),
    model("omnicam.prop.gone_01", { available: false }),
    model("omnicam.character.man_01", { animations: CLIPS }),
  ];
  const api = {
    async fetchApi(url) {
      const offset = Number(new URL(url, "http://x").searchParams.get("offset"));
      return { ok: true, json: async () => ({ items: rows.slice(offset, offset + 2), total: rows.length }) };
    },
  };
  const { models, sets } = await createAgentCatalog(api).describe();
  assert.deepEqual(models, [
    "omnicam.prop.chair_01 | omnicam.prop.chair_01 | 0.46 x 0.92 x 0.46",
    "omnicam.character.man_01 | omnicam.character.man_01 | 1 x 2.5 x 1 | clips: Sit",
  ]);
  assert.match(sets["set.living_room"], /sofa/);
});

test("scene_edit runs requests only, never the outcome it left there", () => {
  assert.equal(readSceneEdit(""), null);
  assert.equal(readSceneEdit('{"status":"applied"}'), null);
  assert.deepEqual(readSceneEdit('{"query":"scene.context"}'), { query: "scene.context" });
  assert.equal(readSceneEdit('{"operations":[{"type":"x"}]}').operations.length, 1);
  for (const text of ["{oops", "[]", "null", '{"operations":[]}', '{"operations":["x"]}']) assert.ok(readSceneEdit(text).error, text);
});

test("the watcher answers in the widget and stops when disposed", async (t) => {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const widget = { name: SCENE_EDIT_WIDGET, value: "" };
  const ran = [];
  const stop = watchSceneEdits({ widgets: [widget] }, async (request) => {
    ran.push(request);
    if (request.query) throw new Error("no scene");
    return { status: "applied" };
  });
  const tick = async () => { t.mock.timers.tick(500); await new Promise((resolve) => setImmediate(resolve)); };
  widget.value = '{"operations":[{"type":"x"}]}';
  await tick();
  await tick();
  assert.equal(widget.value, '{"status":"applied"}');
  widget.value = '{"query":"scene.context"}';
  await tick();
  assert.equal(widget.value, '{"status":"rejected","error":"no scene"}');
  stop();
  widget.value = "{oops";
  await tick();
  assert.equal(widget.value, "{oops");
  assert.equal(ran.length, 2);
});
