import { A as O, n as S } from "./chunk-DGnf6Qrx.js";
import { y as l, c8 as H } from "./chunk-CYENgzTi.js";
import { e as U, w as M, a as V, c as z } from "./chunk-Bj1r3_cp.js";
function q(e, { text: t = "", tone: n = "info", busy: g = !1 } = {}) {
  const p = e.querySelector('[data-role="agent-hint"]'), a = e.querySelector('[data-role="agent-progress"]');
  p && (p.textContent = t, p.dataset.tone = n), a && (a.hidden = !g && n !== "success", a.dataset.busy = String(g), a.dataset.tone = n, a.setAttribute("aria-label", t), g ? a.removeAttribute("aria-valuenow") : a.setAttribute("aria-valuenow", "100"));
}
const F = "/majoor/omnicam/agent/v1/plan", J = "/majoor/omnicam/agent/v1/apply-plan";
async function j(e, t, n, { signal: g } = {}) {
  const p = await e.fetchApi(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n),
    signal: g
  });
  let a = null;
  try {
    a = await p.json();
  } catch {
    a = null;
  }
  if (p.ok === !1) {
    const _ = a?.error?.code || `HTTP_${p.status || 0}`, f = a?.error?.message || `OmniCam Agent plan request failed (${p.status})`, d = new Error(f);
    throw d.code = _, d.status = p.status || 0, d;
  }
  return a ?? {};
}
async function Y(e, { sessionId: t, instruction: n, maxPlannerSteps: g, maxOutputTokens: p }, a) {
  return j(e, F, {
    session_id: t,
    instruction: n,
    max_planner_steps: g,
    max_output_tokens: p
  }, a);
}
async function K(e, t, n) {
  return j(e, J, { plan_id: t }, n);
}
const Q = "agent_request", W = "omnicam_agent_plan";
function C(e, t = "PLANNER_FAILED") {
  return Object.assign(new Error(e), { code: t });
}
function X(e) {
  if (!U(e).length) return l("ComfyUI cannot run this Director: its subgraph is not used in the workflow.");
  const t = (e?.inputs || []).findIndex((n) => n.name === "clip");
  return t < 0 || !e.isInputConnected(t) ? l("Connect a Load CLIP node with a text-generation model to the Director's clip input.") : "";
}
async function Z({ node: e, app: t, api: n, requestId: g, signal: p, onProgress: a, idle: _ }) {
  if (!await M(t, _))
    throw C(l("ComfyUI is still sending another prompt. Press Preview again in a moment."));
  p?.throwIfAborted?.();
  const f = e.widgets?.find((i) => i.name === Q);
  if (!f) throw C(l("Reload the page to use the Agent."));
  let d = "", E;
  const b = [], T = new Promise((i, s) => {
    E = { resolve: i, reject: s };
  });
  T.catch(() => {
  });
  const x = (i) => {
    const s = i.detail?.output?.[W]?.[0];
    s?.request_id === g && E.resolve(s);
  }, o = (i) => {
    i.detail?.request_id === g && a?.(i.detail);
  }, r = (i) => {
    const s = i.detail || {};
    if (!d) return void b.push(i);
    String(s.prompt_id) === d && E.reject(C(s.exception_message || l("The run ended without a plan.")));
  }, A = () => {
    E.reject(new DOMException("Cancelled", "AbortError")), d && z(n, d).catch((i) => console.warn("[OmniCam] Agent cancel failed", i));
  };
  n.addEventListener("executed", x), n.addEventListener(O, o);
  for (const i of ["execution_error", "execution_interrupted", "execution_success"]) n.addEventListener(i, r);
  p?.addEventListener("abort", A);
  const h = U(e), w = f.serializeValue;
  let y = h.length;
  f.serializeValue = () => y-- > 0 ? g : "";
  try {
    let i;
    try {
      ({ accepted: i, promptId: d } = await V(t, n, [h[0]], {
        intent: { trigger_source: "omnicam_agent" }
      }));
    } finally {
      f.serializeValue = w;
    }
    if (!i || !d) throw C(l("ComfyUI refused the Agent run. Check the workflow for errors."));
    p?.aborted && A();
    for (const s of b) r(s);
    return await T;
  } finally {
    n.removeEventListener("executed", x), n.removeEventListener(O, o);
    for (const i of ["execution_error", "execution_interrupted", "execution_success"]) n.removeEventListener(i, r);
    p?.removeEventListener("abort", A);
  }
}
function ee(e) {
  return e.code === "PLANNER_REASONING_TRUNCATED" ? l("The model ran out of tokens while still reasoning. Raise Max output tokens in the OmniCam Agent settings, or connect a model that answers directly.") : e.code === "PLANNER_OUTPUT_TRUNCATED" ? l("The model's answer was cut off. Raise Max output tokens in the OmniCam Agent settings, or ask for a smaller change.") : e.message;
}
function R(e) {
  return String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
}
function te(e) {
  if (!e || !e.closest) return null;
  const t = e.closest("[data-agent-act]");
  return t ? { action: t.dataset.agentAct } : null;
}
function ne(e) {
  return !e || !e.length ? `<li class="oc-asset-empty">${l("No visible changes")}</li>` : e.map((t) => `<li>${R(t.entity)} · ${R(t.field)}</li>`).join("");
}
function oe(e, t = {}) {
  const n = e.root, g = t.api || e.api || e.app?.api, p = t.app || e.app, a = (c) => n.querySelector(`[data-role="${c}"]`), _ = a("agent-panel"), f = a("agent-describe"), d = a("agent-live"), E = a("agent-plan"), b = n.querySelector('[data-agent-act="preview"]'), T = n.querySelector('[data-agent-act="apply"]'), x = n.querySelector('[data-agent-act="cancel"]');
  let o = "idle", r = null, A = null, h = !1;
  function w(c, u = o === "error" ? "error" : o === "stale" ? "warning" : "info") {
    q(n, {
      text: c || "",
      tone: u,
      busy: o === "planning" || o === "applying"
    });
  }
  function y(c, u) {
    w(c, u), S(e, c, u);
  }
  function i() {
    const c = o === "planning" || o === "applying";
    if (b && (b.disabled = c), T && (T.disabled = !r || c || r.truncated || o === "stale"), x && (x.disabled = !r && o !== "planning"), f && (f.disabled = c), E && (E.innerHTML = r ? ne(r.changes) : ""), d && o !== "planning" && (d.hidden = !0, d.textContent = ""), o === "planning") w(l("Planning..."));
    else if (o === "applying") w(l("Applying..."));
    else if (o === "stale") w(l("The Director changed after this preview. Generate a new preview."));
    else if (o === "preview_ready") {
      const u = r?.description || "", v = r?.warnings || [];
      w(v.length ? [u, ...v.map((P) => `⚠ ${P}`)].join(" ") : u, v.length ? "warning" : "success");
    }
  }
  function s(c) {
    o = c, i();
  }
  function D({ step: c, steps: u, text: v }) {
    h || o !== "planning" || (w(l("Planning, step {step} of {steps}...", { step: c, steps: u })), d && (d.hidden = !v, d.textContent = v, d.scrollTop = d.scrollHeight));
  }
  async function $() {
    if (o === "planning" || o === "applying") return;
    const c = String(f?.value || "").trim();
    if (!c) return;
    const u = e.agentBridge?.sessionId;
    if (!u) {
      s("error"), y(l("Agent session is not ready yet."), "error");
      return;
    }
    const v = X(e.node);
    if (v) {
      s("error"), y(v, "error");
      return;
    }
    const P = new AbortController();
    A = P, r = null, s("planning");
    const k = H();
    try {
      const { request_id: L } = await Y(g, {
        sessionId: u,
        instruction: c,
        maxPlannerSteps: k.maxPlannerSteps,
        maxOutputTokens: k.maxOutputTokens
      }, { signal: P.signal }), m = await Z({ node: e.node, app: p, api: g, requestId: L, signal: P.signal, onProgress: D });
      if (h || A !== P) return;
      if (m.error) throw Object.assign(new Error(ee(m.error)), { code: m.error.code });
      if (m.finished) {
        r = null, s("idle"), y(m.message || l("The Agent finished without a change."), "success");
        return;
      }
      r = {
        planId: m.plan_id,
        description: m.description,
        changes: m.changes || [],
        warnings: m.warnings || [],
        truncated: !!m.truncated
      }, s(r.truncated ? "error" : "preview_ready"), r.truncated ? y(l("Preview was truncated; Apply is disabled for safety."), "error") : S(
        e,
        [r.description || l("No visible changes"), ...r.warnings].join(" "),
        r.warnings.length ? "warning" : "success"
      );
    } catch (L) {
      if (h || L?.name === "AbortError") return;
      r = null, s("error"), y(L?.message || l("Preview failed"), "error");
    }
  }
  async function B() {
    if (!r || o === "applying" || r.truncated) return;
    const c = r.planId;
    s("applying");
    try {
      if (await K(g, c), h) return;
      r = null, s("idle"), y(l("Applied."), "success");
    } catch (u) {
      if (h) return;
      if (u?.code === "STALE_PLAN") {
        r = null, s("stale"), S(e, l("The Director changed after this preview. Generate a new preview."), "warning");
        return;
      }
      s("error"), y(u?.message || l("Apply failed"), "error");
    }
  }
  function G() {
    A?.abort?.(), r = null, s("idle"), w("");
  }
  function I() {
    f && (f.style.height = "auto", f.style.height = `${f.scrollHeight}px`);
  }
  function N(c) {
    const u = te(c.target);
    if (u) {
      if (u.action === "preview") return void $();
      if (u.action === "apply") return void B();
      if (u.action === "cancel") return G();
    }
  }
  return _?.addEventListener("click", N), f?.addEventListener("input", I), i(), {
    get state() {
      return o;
    },
    dispose() {
      h = !0, q(n), A?.abort?.(), _?.removeEventListener("click", N), f?.removeEventListener("input", I);
    }
  };
}
export {
  oe as createDirectorAgentPanel,
  ne as planChangesMarkup,
  te as resolveAgentIntent
};
