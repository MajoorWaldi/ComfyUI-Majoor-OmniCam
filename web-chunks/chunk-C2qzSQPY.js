function _(r) {
  if (r == null) return !1;
  if (String(r.id ?? "").includes(":")) return !0;
  const t = r.graph;
  return t ? !!(t.isRootGraph === !1 || t._is_subgraph || t.is_subgraph || t._subgraph_node || t.rootGraph && t.rootGraph !== t) : !1;
}
function m(r, t, e = [], o = []) {
  const n = [];
  for (const s of r?.nodes || r?._nodes || []) {
    const a = s?.subgraph;
    if (!a || o.includes(a)) continue;
    const c = [...e, s.id];
    a === t && n.push(c), n.push(...m(a, t, c, [...o, a]));
  }
  return n;
}
function y(r) {
  const t = r?.id;
  if (t == null || t === "") return [];
  if (!_(r)) return [String(t)];
  const e = r.graph;
  return m(e?.rootGraph, e).map((o) => [...o, t].join(":"));
}
const w = "1.49.1";
function P(r = globalThis) {
  const t = r?.__COMFYUI_FRONTEND_VERSION__;
  return typeof t == "string" ? t : "";
}
function h(r) {
  const t = String(r ?? "").match(/^(\d+)\.(\d+)\.(\d+)/);
  return t ? t.slice(1, 4).map(Number) : null;
}
function S(r, t) {
  const e = h(r), o = h(t);
  if (!e || !o)
    throw new Error(`Unsupported ComfyUI frontend version: ${r || "(none)"}`);
  for (let n = 0; n < 3; n += 1)
    if (e[n] !== o[n]) return e[n] < o[n] ? -1 : 1;
  return 0;
}
async function b(r, t, { frontendVersion: e = P(), intent: o } = {}) {
  if (!Array.isArray(t) || t.length === 0)
    throw new Error("OmniCam partial execution requires at least one target");
  if (!e)
    throw new Error(
      "Cannot select a queuePrompt signature without a ComfyUI frontend version"
    );
  return S(e, w) >= 0 ? r.queuePrompt(0, 1, { queueNodeIds: t, intent: o }) : r.queuePrompt(0, 1, t);
}
const E = {
  camera_track: "omnicam_track",
  scene_reconstruct: "omnicam_reconstruct"
};
function I(r) {
  return y(r)[0] ?? null;
}
async function O(r, {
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
async function N(r, t = "camera_track", { idle: e } = {}) {
  if (!r.refreshSource()?.available) return { accepted: !1, reason: "no-source" };
  const n = I(r.node);
  if (!n) return { accepted: !1, reason: "no-execution-id" };
  if (!await O(r.app, e))
    return { accepted: !1, reason: "submission-busy" };
  r.setExtractMode(t), r.syncPanelToNodeWidgets?.(), r.prepareForQueuedRun?.();
  const { accepted: s, promptId: a } = await q(
    r.app,
    r.api,
    [n],
    { intent: { trigger_source: E[t] || "omnicam_track" } }
  );
  return r.queuePromptId = s ? String(a || "") : "", { accepted: s, promptId: r.queuePromptId };
}
async function q(r, t, e, o) {
  const n = e.map(String).sort(), s = t.fetchApi;
  let a = "";
  t.fetchApi = async (c, p = {}) => {
    const f = await s.call(t, c, p);
    try {
      const d = String(c).split("?")[0];
      if (String(p.method || "GET").toUpperCase() === "POST" && (d === "/prompt" || d.endsWith("/prompt")) && f.ok && !a) {
        let i = {};
        try {
          i = JSON.parse(p.body || "{}");
        } catch {
          i = {};
        }
        const l = Array.isArray(i.partial_execution_targets) ? i.partial_execution_targets.map(String).sort() : null;
        if (l && l.length === n.length && l.every((u, g) => u === n[g])) {
          const u = await f.clone().json().catch(() => ({}));
          typeof u?.prompt_id == "string" && (a = u.prompt_id);
        }
      }
    } catch {
    }
    return f;
  };
  try {
    return { accepted: !!await b(r, e, o), promptId: a };
  } finally {
    t.fetchApi = s;
  }
}
async function T(r, t) {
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
  q as a,
  T as c,
  y as e,
  N as q,
  O as w
};
