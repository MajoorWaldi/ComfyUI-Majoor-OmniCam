import { y as c, bY as B } from "./chunk-D2gGq0HQ.js";
import { e as R, w as G, a as H, c as M } from "./chunk-C2qzSQPY.js";
import { A as N } from "./chunk-DlZ8hS2a.js";
const V = "/majoor/omnicam/agent/v1/plan", z = "/majoor/omnicam/agent/v1/apply-plan";
async function q(e, t, i, { signal: m } = {}) {
  const f = await e.fetchApi(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(i),
    signal: m
  });
  let u = null;
  try {
    u = await f.json();
  } catch {
    u = null;
  }
  if (f.ok === !1) {
    const _ = u?.error?.code || `HTTP_${f.status || 0}`, w = u?.error?.message || `OmniCam Agent plan request failed (${f.status})`, a = new Error(w);
    throw a.code = _, a.status = f.status || 0, a;
  }
  return u ?? {};
}
async function F(e, { sessionId: t, instruction: i, maxPlannerSteps: m, maxOutputTokens: f }, u) {
  return q(e, V, {
    session_id: t,
    instruction: i,
    max_planner_steps: m,
    max_output_tokens: f
  }, u);
}
async function J(e, t, i) {
  return q(e, z, { plan_id: t }, i);
}
const Y = "agent_request", K = "omnicam_agent_plan";
function C(e, t = "PLANNER_FAILED") {
  return Object.assign(new Error(e), { code: t });
}
function Q(e) {
  if (!R(e).length) return c("ComfyUI cannot run this Director: its subgraph is not used in the workflow.");
  const t = (e?.inputs || []).findIndex((i) => i.name === "clip");
  return t < 0 || !e.isInputConnected(t) ? c("Connect a Load CLIP node with a text-generation model to the Director's clip input.") : "";
}
async function W({ node: e, app: t, api: i, requestId: m, signal: f, onProgress: u, idle: _ }) {
  if (!await G(t, _))
    throw C(c("ComfyUI is still sending another prompt. Press Preview again in a moment."));
  f?.throwIfAborted?.();
  const w = e.widgets?.find((r) => r.name === Y);
  if (!w) throw C(c("Reload the page to use the Agent."));
  let a = "", g;
  const P = [], T = new Promise((r, o) => {
    g = { resolve: r, reject: o };
  });
  T.catch(() => {
  });
  const b = (r) => {
    const o = r.detail?.output?.[K]?.[0];
    o?.request_id === m && g.resolve(o);
  }, x = (r) => {
    r.detail?.request_id === m && u?.(r.detail);
  }, s = (r) => {
    const o = r.detail || {};
    if (!a) return void P.push(r);
    String(o.prompt_id) === a && g.reject(C(o.exception_message || c("The run ended without a plan.")));
  }, n = () => {
    g.reject(new DOMException("Cancelled", "AbortError")), a && M(i, a).catch((r) => console.warn("[OmniCam] Agent cancel failed", r));
  };
  i.addEventListener("executed", b), i.addEventListener(N, x);
  for (const r of ["execution_error", "execution_interrupted", "execution_success"]) i.addEventListener(r, s);
  f?.addEventListener("abort", n);
  const E = R(e), y = w.serializeValue;
  let d = E.length;
  w.serializeValue = () => d-- > 0 ? m : "";
  try {
    let r;
    try {
      ({ accepted: r, promptId: a } = await H(t, i, [E[0]], {
        intent: { trigger_source: "omnicam_agent" }
      }));
    } finally {
      w.serializeValue = y;
    }
    if (!r || !a) throw C(c("ComfyUI refused the Agent run. Check the workflow for errors."));
    f?.aborted && n();
    for (const o of P) s(o);
    return await T;
  } finally {
    i.removeEventListener("executed", b), i.removeEventListener(N, x);
    for (const r of ["execution_error", "execution_interrupted", "execution_success"]) i.removeEventListener(r, s);
    f?.removeEventListener("abort", n);
  }
}
function X(e) {
  return e.code === "PLANNER_REASONING_TRUNCATED" ? c("The model ran out of tokens while still reasoning. Raise Max output tokens in the OmniCam Agent settings, or connect a model that answers directly.") : e.code === "PLANNER_OUTPUT_TRUNCATED" ? c("The model's answer was cut off. Raise Max output tokens in the OmniCam Agent settings, or ask for a smaller change.") : e.message;
}
function O(e) {
  return String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
}
function Z(e) {
  if (!e || !e.closest) return null;
  const t = e.closest("[data-agent-act]");
  return t ? { action: t.dataset.agentAct } : null;
}
function ee(e) {
  return !e || !e.length ? `<li class="oc-asset-empty">${c("No visible changes")}</li>` : e.map((t) => `<li>${O(t.entity)} · ${O(t.field)}</li>`).join("");
}
function ie(e, t = {}) {
  const i = e.root, m = t.api || e.api || e.app?.api, f = t.app || e.app, u = (l) => i.querySelector(`[data-role="${l}"]`), _ = u("agent-panel"), w = u("agent-hint"), a = u("agent-describe"), g = u("agent-live"), P = u("agent-plan"), T = i.querySelector('[data-agent-act="preview"]'), b = i.querySelector('[data-agent-act="apply"]'), x = i.querySelector('[data-agent-act="cancel"]');
  let s = "idle", n = null, E = null, y = !1;
  function d(l) {
    w && (w.textContent = l || "");
  }
  function r() {
    const l = s === "planning" || s === "applying";
    if (T && (T.disabled = l), b && (b.disabled = !n || l || n.truncated || s === "stale"), x && (x.disabled = !n && s !== "planning"), a && (a.disabled = l), P && (P.innerHTML = n ? ee(n.changes) : ""), g && s !== "planning" && (g.hidden = !0, g.textContent = ""), s === "planning") d(c("Planning..."));
    else if (s === "applying") d(c("Applying..."));
    else if (s === "stale") d(c("The Director changed after this preview. Generate a new preview."));
    else if (s === "preview_ready") {
      const p = n?.description || "", v = n?.warnings || [];
      d(v.length ? [p, ...v.map((A) => `⚠ ${A}`)].join(" ") : p);
    }
  }
  function o(l) {
    s = l, r();
  }
  function U({ step: l, steps: p, text: v }) {
    y || s !== "planning" || (d(c("Planning, step {step} of {steps}...", { step: l, steps: p })), g && (g.hidden = !v, g.textContent = v, g.scrollTop = g.scrollHeight));
  }
  async function j() {
    if (s === "planning" || s === "applying") return;
    const l = String(a?.value || "").trim();
    if (!l) return;
    const p = e.agentBridge?.sessionId;
    if (!p) {
      o("error"), d(c("Agent session is not ready yet."));
      return;
    }
    const v = Q(e.node);
    if (v) {
      o("error"), d(v);
      return;
    }
    const A = new AbortController();
    E = A, n = null, o("planning");
    const k = B();
    try {
      const { request_id: L } = await F(m, {
        sessionId: p,
        instruction: l,
        maxPlannerSteps: k.maxPlannerSteps,
        maxOutputTokens: k.maxOutputTokens
      }, { signal: A.signal }), h = await W({ node: e.node, app: f, api: m, requestId: L, signal: A.signal, onProgress: U });
      if (y || E !== A) return;
      if (h.error) throw Object.assign(new Error(X(h.error)), { code: h.error.code });
      if (h.finished) {
        n = null, o("idle"), d(h.message || c("The Agent finished without a change."));
        return;
      }
      n = {
        planId: h.plan_id,
        description: h.description,
        changes: h.changes || [],
        warnings: h.warnings || [],
        truncated: !!h.truncated
      }, o(n.truncated ? "error" : "preview_ready"), n.truncated && d(c("Preview was truncated; Apply is disabled for safety."));
    } catch (L) {
      if (y || L?.name === "AbortError") return;
      n = null, o("error"), d(L?.message || c("Preview failed"));
    }
  }
  async function D() {
    if (!n || s === "applying" || n.truncated) return;
    const l = n.planId;
    o("applying");
    try {
      if (await J(m, l), y) return;
      n = null, o("idle"), d(c("Applied."));
    } catch (p) {
      if (y) return;
      if (p?.code === "STALE_PLAN") {
        n = null, o("stale");
        return;
      }
      o("error"), d(p?.message || c("Apply failed"));
    }
  }
  function $() {
    E?.abort?.(), n = null, o("idle"), d("");
  }
  function I() {
    a && (a.style.height = "auto", a.style.height = `${a.scrollHeight}px`);
  }
  function S(l) {
    const p = Z(l.target);
    if (p) {
      if (p.action === "preview") return void j();
      if (p.action === "apply") return void D();
      if (p.action === "cancel") return $();
    }
  }
  return _?.addEventListener("click", S), a?.addEventListener("input", I), r(), {
    get state() {
      return s;
    },
    dispose() {
      y = !0, E?.abort?.(), _?.removeEventListener("click", S), a?.removeEventListener("input", I);
    }
  };
}
export {
  ie as createDirectorAgentPanel,
  ee as planChangesMarkup,
  Z as resolveAgentIntent
};
