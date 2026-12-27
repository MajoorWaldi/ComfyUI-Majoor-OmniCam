import { watchGraphConnections } from "../graph-connection-watch.js";
import { namedInputOrigin } from "../graph-links.js";

// Links are followed through graph events. This slow check only covers what
// ComfyUI never announces, such as another image picked on a third-party node.
const FALLBACK_INTERVAL_MS = 2000;

function nodeClassOf(node) {
  return String(node?.comfyClass || node?.constructor?.type || "");
}

export function readMonitorSource(node) {
  const sceneOrigin = namedInputOrigin(node, "motion_scene");
  const playblastOrigin = namedInputOrigin(node, "playblast_video");
  return {
    sceneConnected: Boolean(sceneOrigin),
    sceneOrigin,
    sceneNodeClass: nodeClassOf(sceneOrigin),
    playblastConnected: Boolean(playblastOrigin),
    playblastOrigin,
    playblastNodeClass: nodeClassOf(playblastOrigin),
  };
}

export class MonitorSourceWatcher {
  /** `onIdle` runs on each slow check, for upstream nodes that report nothing. */
  constructor(node, onChange, { interval = FALLBACK_INTERVAL_MS, onIdle = () => {} } = {}) {
    this.node = node;
    this.onChange = onChange;
    this.initialized = false;
    this.last = "";
    this.unwatchGraph = watchGraphConnections(node, () => setTimeout(() => this.poll(), 0));
    this.timer = setInterval(() => {
      if (!this.poll()) onIdle();
    }, interval);
    this.poll();
  }

  poll() {
    if (this.timer === null) return false;
    const source = readMonitorSource(this.node);
    const key = JSON.stringify([
      source.sceneOrigin?.id ?? null,
      source.playblastOrigin?.id ?? null,
      source.playblastOrigin?.imageIndex ?? null,
    ]);
    if (this.initialized && key === this.last) return false;
    this.initialized = true;
    this.last = key;
    this.onChange(source);
    return true;
  }

  dispose() {
    this.unwatchGraph();
    clearInterval(this.timer);
    this.timer = null;
  }
}
