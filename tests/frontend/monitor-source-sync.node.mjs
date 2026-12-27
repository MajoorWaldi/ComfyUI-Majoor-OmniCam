import { onDirectorWrite } from "../../web-src/shared/director-signal.js";
import { serializeEditorState } from "../../web-src/state-sync.js";
import test from "node:test";
import assert from "node:assert/strict";
import { MonitorSourceWatcher, readMonitorSource } from "../../web-src/monitor/source-sync.js";
import { withConnections } from "./graph-double.mjs";

function graphFixture() {
  const director = { id: 7, comfyClass: "MajoorOmniCamDirector", widgets: [] };
  const video = { id: 8, comfyClass: "LoadVideo", widgets: [], imgs: [] };
  const monitor = withConnections({
    inputs: [
      { name: "motion_scene", link: 9 },
      { name: "playblast_video", link: null },
    ],
    graph: {
      links: { 9: { origin_id: 7 }, 11: { origin_id: 8 } },
      getNodeById: (id) => (id === 7 ? director : id === 8 ? video : null),
    },
  });
  return { monitor, director, video };
}

test("Monitor source follows the MotionScene socket", () => {
  const { monitor } = graphFixture();
  const source = readMonitorSource(monitor);
  assert.equal(source.sceneConnected, true);
  assert.equal(source.sceneNodeClass, "MajoorOmniCamDirector");
  assert.equal(source.playblastConnected, false);
});

test("Monitor playblast availability follows playblast_video", () => {
  const { monitor } = graphFixture();
  monitor.inputs[1].link = 11;
  const source = readMonitorSource(monitor);
  assert.equal(source.playblastConnected, true);
  assert.equal(source.playblastNodeClass, "LoadVideo");
});

test("Monitor source resolution supports the current LiteGraph link Map", () => {
  const director = { id: 7, comfyClass: "MajoorOmniCamDirector" };
  const monitor = withConnections({
    inputs: [{ name: "motion_scene", link: 9 }, { name: "playblast_video", link: 11 }],
    graph: {
      links: new Map([
        [9, { origin_id: 7 }],
        [11, { origin_id: 7 }],
      ]),
      getNodeById: () => director,
    },
  });
  const source = readMonitorSource(monitor);
  assert.equal(source.sceneOrigin, director);
  assert.equal(source.playblastOrigin, director);
});

test("an empty MotionScene socket is the only disconnected scene state", () => {
  const { monitor } = graphFixture();
  monitor.inputs[0].link = null;
  assert.equal(readMonitorSource(monitor).sceneConnected, false);
});

test("unchanged links do not re-emit Monitor source state", () => {
  const { monitor } = graphFixture();
  const seen = [];
  const watcher = new MonitorSourceWatcher(monitor, (source) => seen.push(source), { interval: 60_000 });
  watcher.poll();
  watcher.poll();
  assert.equal(seen.length, 1);

  monitor.inputs[1].link = 11;
  watcher.poll();
  assert.equal(seen.length, 2);
  assert.equal(seen[1].playblastConnected, true);
  watcher.dispose();
});

test("a link change is reported by the graph, without waiting for the slow check", async () => {
  const { monitor } = graphFixture();
  const seen = [];
  const watcher = new MonitorSourceWatcher(monitor, (source) => seen.push(source), { interval: 60_000 });
  monitor.inputs[1].link = 11;
  monitor.graph.onConnectionChange(monitor);
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(seen.at(-1).playblastConnected, true);

  watcher.dispose();
  monitor.inputs[1].link = null;
  monitor.graph.onConnectionChange(monitor);
  await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(seen.length, 2);
});

test("serializing a Director reaches the nodes that follow it", () => {
  const director = { id: 7 };
  let reads = 0;
  const unfollow = onDirectorWrite(director, () => { reads += 1; });
  const ui = {
    node: director,
    state: { fps: 24, duration_frames: 24, cameras: [], metadata: {} },
    camera: { position: [0, 0, 5], target: [0, 0, 0] },
  };
  serializeEditorState(ui);
  assert.equal(reads, 1);
  unfollow();
  serializeEditorState(ui);
  assert.equal(reads, 1);
});
