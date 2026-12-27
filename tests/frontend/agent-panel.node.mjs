import test from "node:test";
import assert from "node:assert/strict";

import { createDirectorAgentPanel, planChangesMarkup, resolveAgentIntent } from "../../web-src/agent/panel.js";
import { planBlocker } from "../../web-src/agent/plan-run.js";
import { withConnections } from "./graph-double.mjs";

globalThis.__COMFYUI_FRONTEND_VERSION__ = "1.62.3";

class FakeElement {
  constructor(role) {
    this._role = role;
    this.dataset = {};
    this.textContent = "";
    this.innerHTML = "";
    this.disabled = false;
    this.hidden = false;
    this.value = "";
    this.handlers = new Map();
    this.classList = { toggle() {}, add() {}, remove() {} };
    this.style = {};
    this.scrollHeight = 0;
  }

  addEventListener(name, handler) { this.handlers.set(name, handler); }
  removeEventListener(name) { this.handlers.delete(name); }
  focus() {}
  setAttribute(name, value) { (this.attributes ||= {})[name] = value; }
  removeAttribute(name) { delete (this.attributes ||= {})[name]; }

  closest(selector) {
    const roleMatch = selector.match(/\[data-role="([^"]+)"\]/);
    if (roleMatch) return this._role === roleMatch[1] ? this : null;
    const actMatch = selector.match(/\[data-agent-act(?:="([^"]+)")?\]/);
    if (actMatch) {
      if (!this.dataset.agentAct) return null;
      return !actMatch[1] || this.dataset.agentAct === actMatch[1] ? this : null;
    }
    return null;
  }
}

function actButton(action) {
  const el = new FakeElement(null);
  el.dataset.agentAct = action;
  return el;
}

function makeRoot(elements) {
  return {
    querySelector(selector) {
      const roleMatch = selector.match(/\[data-role="([^"]+)"\]/);
      if (roleMatch) return elements[roleMatch[1]] || null;
      const actMatch = selector.match(/\[data-agent-act="([^"]+)"\]/);
      if (actMatch) return elements[`act:${actMatch[1]}`] || null;
      return null;
    },
  };
}

function makeElements() {
  const elements = {
    "agent-panel": new FakeElement("agent-panel"),
    "agent-hint": new FakeElement("agent-hint"),
    "agent-progress": new FakeElement("agent-progress"),
    "agent-describe": new FakeElement("agent-describe"),
    "agent-plan": new FakeElement("agent-plan"),
    "act:preview": actButton("preview"),
    "act:apply": actButton("apply"),
    "act:cancel": actButton("cancel"),
  };
  return elements;
}

const PLAN_ROUTE = "/majoor/omnicam/agent/v1/plan";
const APPLY_ROUTE = "/majoor/omnicam/agent/v1/apply-plan";

function ok(payload) {
  return { ok: true, status: 200, json: async () => payload, clone: () => ok(payload) };
}

/**
 * A Director with a CLIP connected, on a fake ComfyUI that answers a partial
 * run. `run(emit, promptId, requestId)` plays the server's websocket events.
 */
function makeUi(elements, { run, handlers = {}, clipLink = 5, sessionId = "sess_1" } = {}) {
  const listeners = new Map();
  const emit = (type, detail) => {
    for (const handler of [...(listeners.get(type) || [])]) handler({ type, detail });
  };
  const widget = { name: "agent_request", value: "" };
  const node = withConnections({
    id: 42, graph: { isRootGraph: true }, widgets: [widget], inputs: [{ name: "clip", link: clipLink }],
  });
  const api = {
    calls: [],
    async fetchApi(url, options) {
      const body = options?.body ? JSON.parse(options.body) : undefined;
      this.calls.push({ url, method: options?.method, body });
      if (handlers[url]) return handlers[url](body);
      if (url === PLAN_ROUTE) return ok({ ok: true, request_id: "req_1" });
      if (url === "/prompt") return ok({ prompt_id: "p-1" });
      return ok({});
    },
    addEventListener(type, handler) { listeners.set(type, (listeners.get(type) || new Set()).add(handler)); },
    removeEventListener(type, handler) { listeners.get(type)?.delete(handler); },
  };
  const queued = [];
  const app = {
    async queuePrompt(_number, _count, options) {
      // What graphToPrompt does with a widget.
      const requestId = widget.serializeValue ? widget.serializeValue() : widget.value;
      queued.push({ targets: options.queueNodeIds, requestId });
      const response = await api.fetchApi("/prompt", {
        method: "POST", body: JSON.stringify({ partial_execution_targets: options.queueNodeIds }),
      });
      if (!response.ok) return false;
      run?.(emit, "p-1", requestId);
      return true;
    },
  };
  const listenerCount = () => [...listeners.values()].reduce((sum, set) => sum + set.size, 0);
  return { ui: { root: makeRoot(elements), api, app, node, agentBridge: { sessionId } }, api, queued, widget, listenerCount, emit };
}

/** A run that ends with the Director returning `plan`. */
const planned = (plan) => (emit, promptId, requestId) => {
  emit("executed", { prompt_id: promptId, output: { omnicam_agent_plan: [{ request_id: requestId, ...plan }] } });
  emit("execution_success", { prompt_id: promptId });
};

function click(elements, roleOrAct) {
  const panel = elements["agent-panel"];
  const target = elements[roleOrAct];
  panel.handlers.get("click")?.({ target });
}

async function flush() {
  for (let i = 0; i < 40; i += 1) await Promise.resolve();
}

test("resolveAgentIntent finds the closest data-agent-act", () => {
  const btn = actButton("apply");
  assert.deepEqual(resolveAgentIntent(btn), { action: "apply" });
  assert.equal(resolveAgentIntent(new FakeElement(null)), null);
  assert.equal(resolveAgentIntent(null), null);
});

test("planChangesMarkup renders an empty-state message with no changes", () => {
  assert.match(planChangesMarkup([]), /No visible changes/);
  assert.match(planChangesMarkup(null), /No visible changes/);
});

test("planChangesMarkup renders one <li> per change", () => {
  const html = planChangesMarkup([{ entity: "camera_1", field: "position" }, { entity: "camera_1", field: "target" }]);
  assert.equal((html.match(/<li>/g) || []).length, 2);
  assert.match(html, /camera_1/);
});

test("the describe textarea grows to fit its content on input", async () => {
  const elements = makeElements();
  const { ui, api } = makeUi(elements);
  const panel = createDirectorAgentPanel(ui);
  await flush();

  const textarea = elements["agent-describe"];
  textarea.value = "a longer shot description that needs more room";
  textarea.scrollHeight = 96;
  textarea.handlers.get("input")?.({});
  assert.equal(textarea.style.height, "96px");

  panel.dispose();
});

test("a preview carrying warnings shows them alongside the plan description", async () => {
  // Director API operations like keyframe.upsert can report a warning (e.g.
  // a new keyframe silently reused the existing pose) that would otherwise
  // be invisible until the user notices the camera never moved -- Preview
  // must surface it, not just the plan_id/changes.
  const elements = makeElements();
  elements["agent-describe"].value = "orbit the camera";
  const { ui, api } = makeUi(elements, {
    run: planned({
        plan_id: "plan_1", description: "Orbit the camera",
        changes: [{ entity: "camera_1", field: "position" }],
        warnings: ['keyframe at frame 30 was created from the existing pose (no "camera" given)'],
        truncated: false,
      }),
  });
  const panel = createDirectorAgentPanel(ui);
  await flush();

  click(elements, "act:preview");
  await flush();
  assert.equal(panel.state, "preview_ready");
  assert.match(elements["agent-hint"].textContent, /Orbit the camera/);
  assert.match(elements["agent-hint"].textContent, /created from the existing pose/);
  assert.equal(elements["agent-hint"].dataset.tone, "warning");
  assert.equal(elements["agent-progress"].hidden, true);
  panel.dispose();
});

test("preview -> apply happy path enables then clears the pending plan", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "lower the camera";
  const { ui, api } = makeUi(elements, {
    run: planned({
        plan_id: "plan_1", description: "Lower the camera",
        changes: [{ entity: "camera_1", field: "position" }], truncated: false,
      }),
    handlers: { [APPLY_ROUTE]: () => ({
      ok: true, status: 200, json: async () => ({ ok: true, revision: 5, applied: 1 }),
    }) },
  });
  const panel = createDirectorAgentPanel(ui);
  await flush();

  click(elements, "act:preview");
  assert.equal(elements["agent-progress"].dataset.busy, "true");
  assert.equal(elements["agent-progress"].hidden, false);
  assert.equal(elements["agent-progress"].attributes["aria-valuenow"], undefined);
  assert.equal(elements["agent-hint"].dataset.tone, "info");
  await flush();
  assert.equal(panel.state, "preview_ready");
  assert.equal(elements["act:apply"].disabled, false);
  assert.match(elements["agent-plan"].innerHTML, /camera_1/);

  const planCall = api.calls.find((c) => c.url === PLAN_ROUTE);
  assert.equal(planCall.body.session_id, "sess_1");
  assert.equal(planCall.body.instruction, "lower the camera");

  click(elements, "act:apply");
  await flush();
  assert.equal(panel.state, "idle");
  assert.equal(elements["agent-hint"].dataset.tone, "success");
  assert.equal(elements["agent-progress"].dataset.busy, "false");
  assert.equal(elements["agent-progress"].attributes["aria-valuenow"], "100");
  assert.equal(elements["act:apply"].disabled, true);

  const applyCall = api.calls.find((c) => c.url === APPLY_ROUTE);
  assert.deepEqual(applyCall.body, { plan_id: "plan_1" });

  panel.dispose();
});

test("cancel discards a pending plan without calling apply", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const { ui, api } = makeUi(elements, {
    run: planned({ plan_id: "plan_1", description: "x", changes: [], truncated: false }),
  });
  const panel = createDirectorAgentPanel(ui);
  await flush();
  click(elements, "act:preview");
  await flush();
  assert.equal(panel.state, "preview_ready");

  click(elements, "act:cancel");
  assert.equal(panel.state, "idle");
  assert.equal(elements["act:apply"].disabled, true);
  assert.equal(api.calls.some((c) => c.url === APPLY_ROUTE), false);
  panel.dispose();
});

test("a truncated preview leaves Apply disabled", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const { ui, api } = makeUi(elements, {
    run: planned({ plan_id: "plan_1", description: "x", changes: [], truncated: true }),
  });
  const panel = createDirectorAgentPanel(ui);
  await flush();
  click(elements, "act:preview");
  await flush();
  assert.equal(elements["act:apply"].disabled, true);
  panel.dispose();
});

test("a STALE_PLAN apply error disables Apply and asks for a new preview", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const { ui, api } = makeUi(elements, {
    run: planned({ plan_id: "plan_1", description: "x", changes: [], truncated: false }),
    handlers: { [APPLY_ROUTE]: () => ({
      ok: false, status: 409, json: async () => ({ error: { code: "STALE_PLAN", message: "changed" } }),
    }) },
  });
  const panel = createDirectorAgentPanel(ui);
  await flush();
  click(elements, "act:preview");
  await flush();
  click(elements, "act:apply");
  await flush();
  assert.equal(panel.state, "stale");
  assert.equal(elements["act:apply"].disabled, true);
  assert.match(elements["agent-hint"].textContent, /changed after this preview/);
  panel.dispose();
});

test("generatePreview does nothing without a live Agent session", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const { ui, api } = makeUi(elements, { sessionId: null });
  const panel = createDirectorAgentPanel(ui);
  await flush();
  click(elements, "act:preview");
  await flush();
  assert.equal(api.calls.some((c) => c.url === PLAN_ROUTE), false);
  assert.match(elements["agent-hint"].textContent, /session is not ready/);
  panel.dispose();
});

test("dispose() stops the panel from reacting to further clicks", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const { ui, api } = makeUi(elements);
  const panel = createDirectorAgentPanel(ui);
  await flush();
  panel.dispose();
  click(elements, "act:preview");
  await flush();
  assert.equal(api.calls.some((c) => c.url === PLAN_ROUTE), false);
});

async function preview(options) {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const fake = makeUi(elements, options);
  const panel = createDirectorAgentPanel(fake.ui);
  click(elements, "act:preview");
  await flush();
  return { elements, panel, hint: () => elements["agent-hint"].textContent, ...fake };
}

test("Preview queues only the Director and never leaves the request id behind", async () => {
  const { panel, queued, widget, listenerCount } = await preview({ run: planned({ plan_id: "plan_1", changes: [] }) });
  assert.equal(panel.state, "preview_ready");
  assert.deepEqual(queued, [{ targets: ["42"], requestId: "req_1" }]);
  assert.equal(widget.value, "");
  assert.equal(widget.serializeValue, undefined);
  assert.equal(listenerCount(), 0);
});

test("the request id is handed to one prompt only", async () => {
  // A full Queue Prompt pressed meanwhile is serialized inside our own call.
  let next;
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const fake = makeUi(elements, {
    run: (emit, promptId, requestId) => {
      next = fake.widget.serializeValue();
      planned({ plan_id: "plan_1", changes: [] })(emit, promptId, requestId);
    },
  });
  const panel = createDirectorAgentPanel(fake.ui);
  click(elements, "act:preview");
  await flush();
  assert.equal(panel.state, "preview_ready");
  assert.equal(next, "");
});

test("Preview explains what to connect when no CLIP is", async () => {
  const { panel, api, hint } = await preview({ clipLink: null });
  assert.equal(panel.state, "error");
  assert.match(hint(), /Load CLIP/);
  assert.deepEqual(api.calls, []);
  assert.match(planBlocker({ id: 4, graph: { isRootGraph: false }, inputs: [{ name: "clip", link: 1 }] }), /subgraph/);
});

test("a Director inside a subgraph is run by its execution path", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "x";
  const { ui, queued, widget } = makeUi(elements, { run: planned({ plan_id: "p", description: "x", changes: [] }) });
  const inner = { nodes: [ui.node] };
  inner.rootGraph = { isRootGraph: true, nodes: [{ id: 5, subgraph: inner }, { id: 6, subgraph: inner }] };
  ui.node.graph = inner;
  const readTwice = ui.app.queuePrompt;
  const reads = [];
  ui.app.queuePrompt = (...args) => {
    // One subgraph used twice: graphToPrompt reads the shared widget twice.
    reads.push(widget.serializeValue());
    return readTwice(...args);
  };
  const panel = createDirectorAgentPanel(ui);
  click(elements, "act:preview");
  await flush();
  assert.equal(panel.state, "preview_ready");
  assert.deepEqual(queued, [{ targets: ["5:42"], requestId: "req_1" }]);
  assert.deepEqual(reads, ["req_1"]);
  assert.equal(widget.serializeValue, undefined);
  panel.dispose();
});

test("the text being written shows while planning, then goes away", async () => {
  const elements = makeElements();
  elements["agent-live"] = new FakeElement("agent-live");
  elements["agent-describe"].value = "x";
  const seen = [];
  const { ui, listenerCount } = makeUi(elements, {
    run: (emit, promptId, requestId) => {
      emit("majoor.omnicam.agent.progress", { request_id: "someone_else", step: 1, steps: 6, text: "no" });
      emit("majoor.omnicam.agent.progress", { request_id: requestId, step: 2, steps: 6, text: "{\"action\"" });
      seen.push(elements["agent-hint"].textContent, elements["agent-live"].textContent, elements["agent-live"].hidden);
      planned({ plan_id: "p", description: "x", changes: [] })(emit, promptId, requestId);
    },
  });
  const panel = createDirectorAgentPanel(ui);
  click(elements, "act:preview");
  await flush();
  assert.deepEqual(seen, ["Planning, step 2 of 6...", "{\"action\"", false]);
  assert.equal(elements["agent-live"].hidden, true);
  assert.equal(listenerCount(), 0);
  panel.dispose();
});

test("an answer cut by the token limit says what to change", async () => {
  const cut = await preview({ run: planned({ error: { code: "PLANNER_REASONING_TRUNCATED", message: "backend text" } }) });
  assert.match(cut.hint(), /Max output tokens/);
});

test("a plan error and a crashed run both reach the hint", async () => {
  const refused = await preview({ run: planned({ error: { code: "UNKNOWN_SESSION", message: "session gone" } }) });
  assert.equal(refused.panel.state, "error");
  assert.equal(refused.hint(), "session gone");

  // Ends before the /prompt response has been read: still ours.
  const crashed = await preview({
    run: (emit, promptId) => emit("execution_error", { prompt_id: promptId, exception_message: "out of memory" }),
  });
  assert.equal(crashed.panel.state, "error");
  assert.equal(crashed.hint(), "out of memory");
  assert.equal(crashed.listenerCount(), 0);
});

test("another prompt's failure is ignored while ours waits", async () => {
  const { panel, emit } = await preview({ run: () => {} });
  emit("execution_error", { prompt_id: "someone-else", exception_message: "not ours" });
  await flush();
  assert.equal(panel.state, "planning");
  emit("execution_interrupted", { prompt_id: "p-1" });
  await flush();
  assert.equal(panel.state, "error");
});

test("Cancel during planning cancels the ComfyUI job", async () => {
  const { panel, elements, api, listenerCount } = await preview({ run: () => {} });
  assert.equal(panel.state, "planning");
  assert.equal(elements["act:cancel"].disabled, false);
  click(elements, "act:cancel");
  await flush();
  assert.equal(panel.state, "idle");
  assert.ok(api.calls.some((c) => c.url === "/api/jobs/p-1/cancel" && c.method === "POST"));
  assert.equal(listenerCount(), 0);
});

test("a rejected prompt is reported", async () => {
  const { panel, hint } = await preview({ handlers: { "/prompt": () => ({ ok: false, status: 400, json: async () => ({}) }) } });
  assert.equal(panel.state, "error");
  assert.match(hint(), /refused/);
});


test("failed planning stops progress and colors the error message", async () => {
  const elements = makeElements();
  elements["agent-describe"].value = "a product shot";
  const { ui } = makeUi(elements, { handlers: { [PLAN_ROUTE]: () => { throw new Error("Planner timed out"); } } });
  const panel = createDirectorAgentPanel(ui);
  await flush();
  click(elements, "act:preview");
  assert.equal(elements["agent-progress"].dataset.busy, "true");
  await flush();
  assert.equal(elements["agent-hint"].dataset.tone, "error");
  assert.equal(elements["agent-hint"].textContent, "Planner timed out");
  assert.equal(elements["agent-progress"].hidden, true);
  panel.dispose();
});
