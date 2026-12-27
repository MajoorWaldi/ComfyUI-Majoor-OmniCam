import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  migrateExtractorWidgetValues,
  migrateExtractorWorkflow,
} from "../../web-src/extractor/workflow-migration.js";

const fixture = async (name) => JSON.parse(
  await readFile(new URL(`../fixtures/workflows/${name}`, import.meta.url), "utf8"),
);
const TRACK = [53, 24, 36, 840, 1, true, 1, 0.15, 0.1];

test("a 0.4 workflow keeps every surviving setting on its own widget", async () => {
  const workflow = await fixture("v0.4-extractor-scan.json");
  migrateExtractorWorkflow(workflow);
  const expected = [
    "scene_reconstruct", "auto", "auto", ...TRACK, 0.2, true, 0.01, 0.25,
    "scan", "video_scan", "high", 0.6, "chair, sofa", 12, 40, 8,
    "proxy", "", false, true, true, 2, "{scene}", "fp", "clip.mp4", "",
  ];
  const [node] = workflow.nodes;
  assert.deepEqual(node.widgets_values, expected);
  assert.deepEqual(node.inputs.map((input) => input.name), ["video", "recon_scan_max_views"]);
  assert.equal(node.inputs[1].widget.name, "recon_scan_max_views");
  // The same node inside a subgraph gets the same treatment.
  assert.deepEqual(workflow.definitions.subgraphs[0].nodes[0].widgets_values, expected);

  migrateExtractorWorkflow(workflow);
  assert.deepEqual(node.widgets_values, expected, "migrating twice changes nothing");
});

test("a 0.3 workflow gains the widgets inserted since and drops DPVO", async () => {
  const workflow = await fixture("v0.3-extractor-director.json");
  migrateExtractorWorkflow(workflow);
  const extractor = workflow.nodes.find((node) => node.type === "MajoorOmniCamExtractor");
  assert.deepEqual(extractor.widgets_values, [
    "camera_track", "auto", "auto", 53, 24, 36, 640, 1, true, 1, 0.15, 0.1, 0, true, 0.01, 0.25,
  ]);
});

test("other nodes and current layouts are left alone", () => {
  const current = ["camera_track", "pycolmap", "auto", ...TRACK, 0, true, 0.01, 0.25,
    "depth_mesh", "auto", "balanced", 0.55, "", 24, 24, 6, "off", "", true, true, false, 1];
  assert.deepEqual(migrateExtractorWidgetValues(current), current);

  const other = { nodes: [{ type: "KSampler", widgets_values: ["dpvo"], inputs: [] }] };
  const before = structuredClone(other);
  migrateExtractorWorkflow(other);
  assert.deepEqual(other, before);
  assert.doesNotThrow(() => migrateExtractorWorkflow({}));
});
