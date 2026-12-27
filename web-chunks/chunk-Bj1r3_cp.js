function y(r) {
  if (r == null) return !1;
  if (String(r.id ?? "").includes(":")) return !0;
  const t = r.graph;
  return t ? !!(t.isRootGraph === !1 || t._is_subgraph || t.is_subgraph || t._subgraph_node || t.rootGraph && t.rootGraph !== t) : !1;
}
function g(r, t, e = [], o = []) {
  const n = [];
  for (const s of r?.nodes || r?._nodes || []) {
    const a = s?.subgraph;
    if (!a || o.includes(a)) continue;
    const c = [...e, s.id];
    a === t && n.push(c), n.push(...g(a, t, c, [...o, a]));
  }
  return n;
}
function w(r) {
  const t = r?.id;
  if (t == null || t === "") return [];
  if (!y(r)) return [String(t)];
  const e = r.graph;
  return g(e?.rootGraph, e).map((o) => [...o, t].join(":"));
}
const P = "1.49.1";
function S(r = globalThis) {
  const t = r?.__COMFYUI_FRONTEND_VERSION__;
  return typeof t == "string" ? t : "";
}
function m(r) {
  const t = String(r ?? "").match(/^(\d+)\.(\d+)\.(\d+)/);
  return t ? t.slice(1, 4).map(Number) : null;
}
function b(r, t) {
  const e = m(r), o = m(t);
  if (!e || !o)
    throw new Error(`Unsupported ComfyUI frontend version: ${r || "(none)"}`);
  for (let n = 0; n < 3; n += 1)
    if (e[n] !== o[n]) return e[n] < o[n] ? -1 : 1;
  return 0;
}
async function E(r, t, { frontendVersion: e = S(), intent: o } = {}) {
  if (!Array.isArray(t) || t.length === 0)
    throw new Error("OmniCam partial execution requires at least one target");
  if (!e)
    throw new Error(
      "Cannot select a queuePrompt signature without a ComfyUI frontend version"
    );
  return b(e, P) >= 0 ? r.queuePrompt(0, 1, { queueNodeIds: t, intent: o }) : r.queuePrompt(0, 1, t);
}
const I = {
  camera_track: "omnicam_track",
  scene_reconstruct: "omnicam_reconstruct"
};
function O(r) {
  return w(r)[0] ?? null;
}
async function q(r, {
  timeoutMs: t = 4e3,
  intervalMs: e = 16,
  now: o = () => Date.now(),
  sleep: n = (s) => new Promise((a) => setTimeout(a, s))
} = {}) {
  if (!r || typeof r != "object" || !r.processingQueue) return !0;
  const s = o();
  for (; r.processingQueue; ) {
    if (o() - s >= t) return !1;
    await n(e);
  }
  return !0;
}
async function T(r, t = "camera_track", { idle: e } = {}) {
  if (!r.refreshSource()?.available) return { accepted: !1, reason: "no-source" };
  const n = O(r.node);
  if (!n) return { accepted: !1, reason: "no-execution-id" };
  if (!await q(r.app, e))
    return { accepted: !1, reason: "submission-busy" };
  r.setExtractMode(t), r.syncPanelToNodeWidgets?.(), r.prepareForQueuedRun?.();
  const { accepted: s, promptId: a } = await A(
    r.app,
    r.api,
    [n],
    { intent: { trigger_source: I[t] || "omnicam_track" } }
  );
  return r.queuePromptId = s ? String(a || "") : "", { accepted: s, promptId: r.queuePromptId };
}
async function A(r, t, e, o) {
  const n = e.map(String).sort(), s = t.fetchApi;
  let a = "";
  const c = async (p, f = {}) => {
    const l = await s.call(t, p, f);
    try {
      const h = String(p).split("?")[0];
      if (String(f.method || "GET").toUpperCase() === "POST" && (h === "/prompt" || h.endsWith("/prompt")) && l.ok && !a) {
        let i = {};
        try {
          i = JSON.parse(f.body || "{}");
        } catch {
          i = {};
        }
        const d = Array.isArray(i.partial_execution_targets) ? i.partial_execution_targets.map(String).sort() : null;
        if (d && d.length === n.length && d.every((u, _) => u === n[_])) {
          const u = await l.clone().json().catch(() => ({}));
          typeof u?.prompt_id == "string" && (a = u.prompt_id);
        }
      }
    } catch {
    }
    return l;
  };
  t.fetchApi = c;
  try {
    return { accepted: !!await E(r, e, o), promptId: a };
  } finally {
    t.fetchApi === c && (t.fetchApi = s);
  }
}
async function U(r, t) {
  if (!t) return !1;
  const e = await r.fetchApi(
    `/api/jobs/${encodeURIComponent(t)}/cancel`,
    { method: "POST" }
  );
  if (!e.ok)
    throw new Error(`Comfy job cancellation failed (${e.status})`);
  return !!(await e.json().catch(() => ({})))?.cancelled;
}
export {
  A as a,
  U as c,
  w as e,
  T as q,
  q as w
};
