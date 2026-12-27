import { y as i, z as xe, T as _, A as qe, B as je } from "./chunk-Sbetvqe0.js";
import { s as C, M as Ve, E as Ue } from "./chunk-CgFg9N9s.js";
import { app as X } from "../../scripts/app.js";
import { api as R } from "../../scripts/api.js";
import { d as Ge, u as We, S as Be, b as ze, p as He } from "./chunk-B8CDpPxJ.js";
import { c as ye, S as we, F as ke, a as j, e as Qe, r as Ke, b as Ye, m as Z, d as ee, f as Xe, s as Je, p as Ze, n as et, L as tt, g as rt } from "./chunk-BfWABT2n.js";
import { n as ot, w as at } from "./chunk-eDH1quSt.js";
import { e as nt, c as L, q as st } from "./chunk-Bj1r3_cp.js";
function it(t) {
  return t?.name === "AbortError" || t?.code === 20;
}
class ct {
  constructor() {
    this.controller = typeof AbortController == "function" ? new AbortController() : null, this.disposed = !1;
  }
  /** The signal to pass to fetch, or undefined where AbortController is absent. */
  get signal() {
    return this.controller?.signal;
  }
  get aborted() {
    return !!this.controller?.signal?.aborted;
  }
  /** Merge the signal into fetch options without clobbering what the caller set. */
  options(e = {}) {
    return this.signal ? { ...e, signal: this.signal } : { ...e };
  }
  /**
   * Run a request, returning `undefined` when it was cancelled rather than throwing.
   *
   * Real failures still propagate: a dead network while the panel is alive is a
   * genuine error the caller has to see.
   */
  async run(e) {
    try {
      const r = await e(this.signal);
      return this.aborted ? void 0 : r;
    } catch (r) {
      if (this.aborted || it(r)) return;
      throw r;
    }
  }
  dispose() {
    this.disposed || (this.disposed = !0, lt(), this.controller?.abort());
  }
}
function lt() {
  const t = typeof globalThis == "object" ? globalThis : null;
  if (!t) return;
  const e = t.__majoorOmniCamIntentionalAborts, r = { at: Date.now() };
  if (Array.isArray(e)) {
    e.length >= 64 && e.shift(), e.push(r);
    return;
  }
  t.__majoorOmniCamIntentionalAborts = [r];
}
function dt(t, e) {
  const r = !!t.upstreamPreviewActive, o = t.sourceViewer?.mode || "native", a = e ? r ? "upstream" : o === "fallback" ? "fallback" : "native" : "none", n = (s, l) => {
    const c = t.$(s);
    c && (c.hidden = !l);
  };
  return n("source-video", a === "native"), n("fallback-preview", a === "fallback"), n("upstream-preview", a === "upstream"), a;
}
function ut(t, e) {
  const r = t.$("tracking-overlay"), o = Math.round(Number(e?.width) || 0), a = Math.round(Number(e?.height) || 0);
  return !r || o < 1 || a < 1 || r.width === o && r.height === a ? !1 : (r.width = o, r.height = a, t.overlay.draw(), !0);
}
async function ht(t, e) {
  const r = t.$("upstream-preview");
  if (!r) return;
  const o = e.available ? null : e.previewMedia;
  t.upstreamPreviewActive = o ? await Ge(o, r, 960) : !1, t.disposed || t.render();
}
const pt = /* @__PURE__ */ new Set(["COMPLETED", "FAILED", "CANCELLED"]);
function mt(t) {
  return pt.has(String(t || ""));
}
function ft(t, e) {
  return !e || mt(t) ? t : e;
}
const gt = /* @__PURE__ */ new Set([
  "QUEUED",
  "PREPARING",
  "TRACKING",
  "SOLVING",
  "RECONSTRUCTING",
  "FINALIZING",
  "REFINING",
  "STOPPING",
  "CANCELLING"
]), bt = /* @__PURE__ */ new Set(["COMPLETED", "FAILED", "CANCELLED", "STOPPED"]), P = (t, e) => t == null || Number.isNaN(Number(t)) ? e : Number(t), vt = {
  IDLE: "neutral",
  QUEUED: "info",
  PREPARING: "info",
  TRACKING: "active",
  SOLVING: "active",
  RECONSTRUCTING: "active",
  FINALIZING: "active",
  REFINING: "active",
  STOPPING: "warn",
  CANCELLING: "warn",
  STOPPED: "neutral",
  CANCELLED: "neutral",
  COMPLETED: "ok",
  FAILED: "danger"
};
function Se() {
  return {
    solveState: "IDLE",
    jobId: "",
    progress: 0,
    stageProgress: 0,
    frame: 0,
    frameCount: 0,
    backend: "",
    poseCount: 0,
    error: "",
    warnings: [],
    anomalies: [],
    quality: [],
    source: { available: !1, reason: "", label: "", ref: null, info: null },
    viewerMode: "source",
    trackMode: "refined",
    applied: { fingerprint: "", outdated: !1 },
    refinedFingerprint: ""
  };
}
function G(t, e) {
  switch (e.type) {
    case "SOURCE":
      return { ...t, source: { ...t.source, ...e.source } };
    case "SOURCE_RESET":
      return {
        ...t,
        solveState: "IDLE",
        jobId: "",
        progress: 0,
        stageProgress: 0,
        backend: "",
        poseCount: 0,
        error: "",
        warnings: [],
        anomalies: [],
        quality: [],
        refinedFingerprint: "",
        source: { ...t.source, ...e.source, info: null }
      };
    case "QUEUED_RESULT":
      return { ...t, jobId: "", solveState: "COMPLETED", progress: 1 };
    case "QUEUE_LIFECYCLE": {
      const r = ft(t.solveState, e.state), o = bt.has(t.solveState);
      return {
        ...t,
        solveState: r,
        progress: o || e.progress === void 0 ? t.progress : P(e.progress, t.progress),
        error: e.error ? String(e.error) : r === "FAILED" ? t.error : ""
      };
    }
    case "JOB_STARTED":
      return {
        ...t,
        jobId: e.status.job_id,
        solveState: e.status.state,
        progress: 0,
        stageProgress: 0,
        error: "",
        warnings: [],
        anomalies: [],
        quality: [],
        poseCount: 0,
        refinedFingerprint: ""
      };
    case "JOB_STATE":
      return { ...t, solveState: e.state, error: e.state === "FAILED" ? t.error : "" };
    case "PROGRESS":
      return {
        ...t,
        solveState: e.progress.state || t.solveState,
        progress: Number(e.progress.progress) || 0,
        stageProgress: Number(e.progress.stage_progress) || 0,
        backend: e.progress.backend || t.backend
      };
    case "QUALITY":
      return { ...t, quality: [...t.quality, ...e.samples || []] };
    case "POSE":
      return { ...t, poseCount: t.poseCount + 1 };
    case "FRAME":
      return { ...t, frame: Math.max(0, Math.round(Number(e.frame) || 0)) };
    case "FRAME_COUNT":
      return { ...t, frameCount: Math.max(0, Math.round(Number(e.frameCount) || 0)) };
    case "STATUS": {
      const r = e.status || {};
      return {
        ...t,
        solveState: r.state || t.solveState,
        jobId: r.job_id || t.jobId,
        progress: P(r.progress, t.progress),
        backend: r.backend || t.backend,
        poseCount: P(r.pose_count, t.poseCount),
        warnings: Array.isArray(r.warnings) ? r.warnings : t.warnings,
        anomalies: Array.isArray(r.anomalies) ? r.anomalies : t.anomalies,
        error: r.error === void 0 ? t.error : String(r.error || "")
      };
    }
    case "COMPLETED":
      return {
        ...t,
        solveState: "COMPLETED",
        progress: 1,
        refinedFingerprint: String(e.result?.fingerprint || ""),
        backend: e.result?.backend || t.backend,
        // The live counter increments once per POSE event, and those are
        // throttled to at most one per THROTTLE_SECONDS -- every backend
        // hands its poses over in one tight loop once the solve itself is
        // done, so a fast solve (or a lot of frames) throttles most of them
        // away. completion_payload's own pose_count is the server's real
        // count of what it kept, not of what the socket let through.
        poseCount: P(e.result?.pose_count, t.poseCount)
      };
    case "FAILED":
      return { ...t, solveState: "FAILED", error: String(e.error || "The solve failed") };
    case "REFINED":
      return {
        ...t,
        refinedFingerprint: String(e.fingerprint || ""),
        // Changing the cleanup after applying does not push anything to the
        // Director; it marks the applied result stale until Apply is pressed.
        applied: t.applied.fingerprint ? { ...t.applied, outdated: t.applied.fingerprint !== e.fingerprint } : t.applied
      };
    case "APPLIED":
      return { ...t, applied: { fingerprint: String(e.fingerprint || ""), outdated: !1 } };
    case "VIEWER_MODE":
      return { ...t, viewerMode: e.mode };
    case "TRACK_MODE":
      return { ...t, trackMode: e.mode };
    default:
      return t;
  }
}
function xt(t) {
  const e = t.solveState, r = gt.has(e), o = e === "COMPLETED";
  return {
    track: !r && t.source.available,
    stop: r,
    // A partial solve is reviewable, never shippable.
    apply: o && !!t.refinedFingerprint,
    refine: o,
    retry: e === "STOPPED" || e === "FAILED" || e === "CANCELLED"
  };
}
function yt(t) {
  return vt[t] || "neutral";
}
function wt(t) {
  const e = Math.round(Math.max(0, Math.min(1, t.progress)) * 100);
  switch (t.solveState) {
    case "TRACKING":
    case "SOLVING":
    case "RECONSTRUCTING":
    case "FINALIZING":
      return `${C(t.solveState)} ${e}%`;
    case "STOPPING":
    case "CANCELLING":
      return `${C(t.solveState)}…`;
    default:
      return C(t.solveState);
  }
}
function kt(t) {
  return t.frameCount ? i("{frame} / {count} frames", { frame: t.frame, count: t.frameCount }) : t.solveState === "IDLE" ? i("Ready to track") : C(t.solveState);
}
function St(t) {
  return t.applied.fingerprint ? t.applied.outdated ? "OUTDATED" : "APPLIED" : "NOT APPLIED";
}
function Et(t, e) {
  return t?.widgets?.find((r) => r.name === e) || null;
}
async function _t(t) {
  if (!await ye(
    t.app,
    i("Clear Cache"),
    i("Deletes every cached reconstruction (GLBs, manifests, source images) from disk, and forgets this node's cached track and reconstruction results. This cannot be undone.")
  )) return !1;
  t.queuePromptId && await t.cancelQueuedRun();
  try {
    await t.reconstruction.client.clearCache();
  } catch (r) {
    return t.dispatch({ type: "FAILED", error: String(r?.message || r) }), !1;
  }
  for (const r of [we, ke, j]) {
    const o = Et(t.node, r);
    o && (o.value = "");
  }
  return t.node.setDirtyCanvas?.(!0, !0), t.overlay.clear(), t.diagnostics.clear(), t.result = { raw: null, refined: null }, t.sourceKey = "", t.state = Se(), t.reconstruction?.dispatch({ type: "RESET" }), t.render(), t.refreshSource(), !0;
}
function Ct(t, e) {
  const r = [], o = (c, d) => {
    const p = (h) => d(h?.detail ?? h ?? {});
    e?.addEventListener?.(c, p), r.push([c, p]);
  }, a = (c) => nt(t.node).includes(String(c)), n = (c) => {
    const d = String(t.queuePromptId || "");
    return d !== "" && String(c ?? "") === d;
  }, s = (c, d = {}) => t.dispatch({ type: "QUEUE_LIFECYCLE", state: c, ...d }), l = () => {
    t.queuePromptId = "";
  };
  return o("execution_start", (c) => {
    n(c.prompt_id) && s("PREPARING");
  }), o("executing", (c) => {
    if (!n(c.prompt_id)) return;
    const d = c.node ?? c.display_node ?? null;
    d != null && a(d) && s(t.extractMode === "scene_reconstruct" ? "RECONSTRUCTING" : "TRACKING");
  }), o("progress", (c) => {
    if (!n(c.prompt_id) || c.node != null && !a(c.node)) return;
    const d = Number(c.max) || 0;
    d > 0 && s(null, { progress: (Number(c.value) || 0) / d });
  }), o("executed", (c) => {
    a(c.node ?? c.display_node ?? "") && (!n(c.prompt_id) && t.queuePromptId || (l(), t.executed(c.output ?? c)));
  }), o("execution_error", (c) => {
    n(c.prompt_id) && (s("FAILED", {
      error: String(c.exception_message || c.error || "The queued solve failed")
    }), l());
  }), o("execution_interrupted", (c) => {
    n(c.prompt_id) && (s("CANCELLED"), l());
  }), o("execution_success", (c) => {
    n(c.prompt_id) && (s("FINALIZING"), l());
  }), () => {
    for (const [c, d] of r.splice(0))
      e?.removeEventListener?.(c, d);
  };
}
const Tt = {
  LoadVideo: ["file", "video"],
  VHS_LoadVideo: ["video"],
  VHS_LoadVideoPath: ["video"],
  LoadVideoFFmpeg: ["file", "video"]
}, Nt = {
  LoadImage: ["image"]
}, $t = /\.(mp4|mov|webm|mkv|m4v|avi)(\s|$)/i, Mt = /\.(png|jpe?g|webp)(\s|$)/i;
function Rt(t) {
  return {
    available: !1,
    ref: null,
    label: "",
    reason: t ? i("Scene Reconstruct requires a file-backed still image. Connect Load Image or choose an Extractor source file. This source exists only during workflow execution.") : i("Interactive Track requires a file-backed video source. Connect Load Video or choose an Extractor source file. This source exists only during workflow execution.")
  };
}
function se(t) {
  return String(t?.comfyClass || t?.type || t?.constructor?.type || "");
}
function At(t, e) {
  for (const r of e) {
    const o = t?.widgets?.find((a) => String(a.name).toLowerCase() === r);
    if (o && o.value) return String(o.value);
  }
  return "";
}
function ie(t) {
  const e = String(
    t?.widgets?.find((o) => o.name === "omnicam_extractor_source")?.value || ""
  );
  return e ? { kind: /\s\[(input|output|temp)\]$/.test(e) ? "annotated_input" : "managed", value: e } : null;
}
function Ee(t, e = t?.graph, r = "camera_track") {
  const o = r === "scene_reconstruct", a = o ? Nt : Tt, n = o ? Mt : $t, s = o ? "Load Image" : "Load Video", l = Rt(o), c = ot(t, "video");
  if (c) {
    const p = a[se(c)];
    if (!p) {
      const u = ie(t);
      return u ? {
        available: !0,
        reason: "",
        label: u.value.replace(/\s\[(input|output|temp)\]$/, "").split("/").pop(),
        ref: u,
        originNodeId: c.id ?? null,
        runtimeMaterialized: !0
      } : {
        ...l,
        reason: i("{node} produces its footage only while the workflow runs. Connect {loader}, or choose an Extractor source file, to work without running.", {
          node: se(c) || i("This node"),
          loader: s
        }),
        // Cannot be solved without a real file, but the origin may already
        // have rendered something (a previous run, an upload thumbnail) --
        // showing it at least confirms what is actually connected.
        previewMedia: We(c)
      };
    }
    const h = At(c, p);
    return h ? n.test(h) ? {
      available: !0,
      reason: "",
      label: h,
      ref: { kind: "annotated_input", value: h },
      originNodeId: c.id ?? null
    } : { ...l, reason: o ? i("{name} does not look like an image file.", { name: h }) : i("{name} does not look like a video file.", { name: h }) } : { ...l, reason: i("The connected {loader} node has no file selected yet.", { loader: s }) };
  }
  const d = ie(t);
  return d ? {
    available: !0,
    reason: "",
    label: d.value.split("/").pop(),
    ref: d,
    originNodeId: null
  } : { ...l, reason: o ? i("Connect Load Image, or choose a source file, to reconstruct.") : i("Connect Load Video, or choose a source file, to track.") };
}
function It(t) {
  if (!t?.available) return t?.reason || i("No source");
  const e = t.info;
  if (!e) return t.label;
  const r = [t.label];
  return e.width && e.height && r.push(`${e.width}x${e.height}`), e.fps && r.push(`${Number(e.fps).toFixed(2).replace(/\.?0+$/, "")}fps`), e.frame_count && r.push(`${e.frame_count} frames`), r.join(" · ");
}
const Lt = [we, ke, j];
function _e(t, e) {
  return t?.widgets?.find((r) => r.name === e) || null;
}
function W(t) {
  for (const e of Lt) {
    const r = _e(t, e);
    r && (r.computeSize = () => [0, -4], r.draw = () => {
    }, r.hidden = !0, r.type = "hidden", r.options = { ...r.options || {}, hideInVueNodes: !0, serialize: !0 });
  }
  t.setDirtyCanvas?.(!0, !0);
}
function Ft(t) {
  W(t), globalThis.requestAnimationFrame?.(() => W(t)), setTimeout(() => W(t), 250);
}
function Pt(t) {
  if (_e(t, j)) return;
  const e = t.addWidget?.("text", j, "", () => {
  }, { serialize: !0 });
  e && (e.computeSize = () => [0, -4], e.draw = () => {
  }, e.hidden = !0);
}
function ce(t, e) {
  return t?.widgets?.find((r) => r.name === e) || null;
}
class Dt extends EventTarget {
  constructor(e, { api: r, app: o } = {}) {
    super(), this.node = e, this.api = r, this.app = o, this.disposed = !1, this.workbench = null, this.shell = null, Qe(e), Pt(e), Ke(e), this.extractMode = String(ce(e, "extract_mode")?.value || "camera_track"), this.state = Se(), this.result = { raw: null, refined: null }, this.rawSolve = null, this.landmarks = [], this.sourceKey = "", this.queuePromptId = "", this.pendingSourceResync = !1, this.reconstructionResult = null, this.previewDataUrl = null;
    const a = Ye(e);
    a && (this.result = { raw: a.track, refined: a.track }, this.state = G(this.state, { type: "APPLIED", fingerprint: a.fingerprint }), this.state = G(this.state, { type: "REFINED", fingerprint: a.fingerprint })), this.unbindQueueEvents = Ct(this, r);
  }
  dispatch(e) {
    return this.state = G(this.state, e), this.disposed || (this.dispatchEvent(new CustomEvent("statechange", { detail: { action: e } })), this.workbench?.render()), this.state;
  }
  getSnapshot() {
    return {
      solveState: this.state.solveState,
      progress: this.state.progress,
      frame: this.state.frame,
      frameCount: this.state.frameCount,
      sourceLabel: this.state.source?.label || "",
      extractMode: this.extractMode,
      anomalyCount: this.state.anomalies?.length || 0,
      error: this.state.error || "",
      previewDataUrl: this.previewDataUrl
    };
  }
  setExtractMode(e) {
    this.extractMode = e;
    const r = ce(this.node, "extract_mode");
    r && r.value !== e && (r.value = e, this.node.setDirtyCanvas?.(!0, !0));
  }
  /**
   * Adopt a solved camera-track result headlessly: state + persistent cache.
   * The workbench's own pushTracksToViewer() (3D viewer, coordinator seek) is
   * separate and only runs when it is attached.
   */
  acceptSolvedResult(e) {
    const r = e?.raw_track || e?.raw || e?.track || null, o = e?.refined_track || e?.refined || e?.track || r;
    if (!o?.keyframes?.length) return !1;
    const a = String(
      e?.fingerprint || o?.metadata?.extractor_fingerprint || ""
    );
    this.result = { raw: r || o, refined: o }, this.landmarks = Array.isArray(e?.landmarks_3d) ? e.landmarks_3d : [], this.rawSolve = e?.rawSolve || null, this.dispatch({ type: "QUEUED_RESULT" }), this.dispatch({
      type: "STATUS",
      status: {
        anomalies: e?.anomalies || [],
        state: "COMPLETED",
        backend: o?.metadata?.backend
      }
    }), this.dispatch({ type: "REFINED", fingerprint: a });
    const n = Number(e?.confidence ?? o?.metadata?.confidence) || 0, s = e?.motionScene || Z(o);
    return ee(this.node, { motionScene: s, fingerprint: a }), e?.source && Xe(this.node, e.source), this.node.__majoorOmniCamStatus = Je({ track: o, confidence: n }), this.dispatch({ type: "APPLIED", fingerprint: a }), this.workbench?.pushTracksToViewer?.(), e?.source && (this.workbench ? this.workbench.refreshSource() : this.pendingSourceResync = !0), !0;
  }
  /** Adopt an `onExecuted` envelope, whichever mode it came from. */
  executed(e) {
    const r = Ze(e);
    if (r) {
      if (r.mode === "scene_reconstruct") {
        this.acceptReconstructionResult(r);
        return;
      }
      this.acceptSolvedResult(r);
    }
  }
  /**
   * Adopt a Scene Reconstruct result headlessly: held on the runtime so a
   * solve that finishes while the workbench is closed is not lost (replayed
   * into ReconstructionPanelController on the next open -- see
   * web-src/extractor/index.js's openExtractorWorkbench()), and reflected in
   * the shared solve-state machine so the compact shell's status/progress
   * reaches a terminal COMPLETED instead of sitting on FINALIZING forever.
   * The panel's own richer job-state/visual bookkeeping still lives on
   * ReconstructionPanelController and only runs while attached.
   */
  acceptReconstructionResult(e) {
    this.reconstructionResult = e, this.dispatch({
      type: "STATUS",
      status: { state: "COMPLETED", anomalies: e?.reconstruction?.warnings || [] }
    }), this.workbench?.reconstruction?.acceptQueuedResult(e);
  }
  /**
   * STOP: cancel the actual ComfyUI job for this node's queued run.
   * Idempotent, and safe to call whether or not a workbench is attached.
   */
  async cancelQueuedRun() {
    const e = String(this.queuePromptId || "");
    if (e) {
      this.dispatch({ type: "QUEUE_LIFECYCLE", state: "CANCELLING" });
      try {
        await L(this.api, e);
      } catch (r) {
        this.dispatch({ type: "QUEUE_LIFECYCLE", state: "FAILED", error: String(r?.message || r) });
      }
    }
  }
  /**
   * Headless half of source-lifecycle.js's refreshExtractorSource(): decide
   * whether the upstream source identity changed, and if a solve is running
   * against stale footage, cancel it -- regardless of whether a workbench is
   * open to show the change. The DOM-aware half (media element, viewer,
   * frame-count probe) runs only when the workbench is open; otherwise this
   * marks pendingSourceResync so the next open catches up.
   */
  checkSourceChanged() {
    const e = this.extractMode || "camera_track", r = Ee(this.node, this.node.graph, e), o = r.ref ? `${r.ref.kind}:${r.ref.value}` : "", a = o !== (this.sourceKey || "");
    return a && (this.sourceKey = o, this.queuePromptId && L(this.api, this.queuePromptId).catch(() => {
    }), this.pendingSourceResync = !0), a;
  }
  attachWorkbench(e) {
    this.workbench = e, this.dispatchEvent(new CustomEvent("workbenchchange", { detail: { attached: !0 } }));
  }
  detachWorkbench(e) {
    this.workbench === e && (this.workbench = null, this.dispatchEvent(new CustomEvent("workbenchchange", { detail: { attached: !1 } })));
  }
  /** Node removal only: a queued solve outlives a closed workbench, but not a deleted node. */
  dispose() {
    this.disposed || (this.disposed = !0, this.queuePromptId && L(this.api, this.queuePromptId).catch(() => {
    }), this.unbindQueueEvents?.(), this.workbench = null);
  }
}
async function Ot(t, e, r) {
  const o = await t.fetchApi("/majoor/omnicam/extractor/refine", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ raw_solve: e, settings: r })
  });
  if (!o.ok) {
    let a = `refine failed (${o.status})`;
    try {
      a = await o.text() || a;
    } catch {
    }
    throw new Error(a);
  }
  return o.json();
}
const qt = {
  fast: { triangle_budget: 4e4, discontinuity_threshold: 0.06 },
  balanced: { triangle_budget: 12e4, discontinuity_threshold: 0.04 },
  high: { triangle_budget: 25e4, discontinuity_threshold: 0.03 }
};
function le(t, e) {
  if (!t) return;
  const r = t.querySelector('[data-role="reconstruction-triangle-budget"]'), o = t.querySelector('[data-role="reconstruction-edge-threshold"]'), a = qt[e];
  r && (r.disabled = !!a, a && (r.value = String(a.triangle_budget))), o && (o.disabled = !!a, a && (o.value = String(a.discontinuity_threshold)));
}
const jt = { geometry: "depth_mesh", layout: "depth_mesh" }, te = /* @__PURE__ */ new Set(["blockout", "hybrid", "scan"]);
function Ce(t) {
  if (!t) return {};
  const e = (l) => t.querySelector(`[data-role="${l}"]`)?.value, r = (l) => !!t.querySelector(`[data-role="${l}"]`)?.checked, o = e("reconstruction-mode") || "depth_mesh", a = jt[o] || o, n = String(e("reconstruction-semantic-labels") || "").split(/[\n,]/).map((l) => l.trim()).filter(Boolean), s = {
    mode: a,
    quality: e("reconstruction-quality") || "balanced",
    recover_fov: r("reconstruction-recover-fov"),
    source_texture: r("reconstruction-source-texture"),
    detect_ground: r("reconstruction-detect-ground"),
    detect_walls: r("reconstruction-detect-walls"),
    triangle_budget: Number(e("reconstruction-triangle-budget")) || 12e4,
    // The backend field is discontinuity_threshold (ReconstructionSettings);
    // "edge_threshold" is only the DOM role name.
    discontinuity_threshold: Number(e("reconstruction-edge-threshold")) || 0.04,
    scene_scale: Number(e("reconstruction-scene-scale")) || 1
  };
  return te.has(a) && (s.max_blockout_objects = Number(e("reconstruction-max-objects")) || 24, s.blockout_assets = e("reconstruction-blockout-assets") || "off", n.length && (s.semantic_labels = n)), s;
}
function Vt(t) {
  return t === "scan" ? i("Connect Load Depth Anything 3 (Small or Base) to geometry_model, and a SAM3 Load Checkpoint to sam3_model and sam3_clip.") : te.has(t) ? i("Connect Load MoGe Model or Load Depth Anything 3 to geometry_model, and a SAM3 Load Checkpoint to sam3_model and sam3_clip.") : i("Connect Load MoGe Model or Load Depth Anything 3 to geometry_model.");
}
function J(t) {
  if (!t) return;
  const e = Ce(t).mode, r = te.has(e);
  for (const a of ["reconstruction-semantic-row", "reconstruction-labels-row"]) {
    const n = t.querySelector(`[data-role="${a}"]`);
    n && (n.hidden = !r);
  }
  const o = t.querySelector('[data-role="reconstruction-models-hint"]');
  o && (o.textContent = Vt(e));
}
function Ut(t, {
  onRun: e = () => {
  },
  onStop: r = () => {
  },
  onOpenDirector: o = () => {
  },
  onSettingsChange: a = () => {
  },
  on: n = (s, l, c) => s?.addEventListener?.(l, c)
} = {}) {
  if (!t) return () => {
  };
  const s = [], l = (m, f, y) => {
    n(m, f, y), s.push(() => m?.removeEventListener?.(f, y));
  }, c = [
    "reconstruction-mode",
    "reconstruction-quality",
    "reconstruction-recover-fov",
    "reconstruction-source-texture",
    "reconstruction-detect-ground",
    "reconstruction-detect-walls",
    "reconstruction-triangle-budget",
    "reconstruction-edge-threshold",
    "reconstruction-scene-scale",
    "reconstruction-max-objects",
    "reconstruction-semantic-labels"
  ], d = () => {
    J(t);
    const m = Ce(t);
    a(m);
  };
  for (const m of c) {
    const f = t.querySelector(`[data-role="${m}"]`);
    if (!f) continue;
    const y = f.tagName === "SELECT" || f.type === "checkbox" ? "change" : "input";
    l(f, y, d);
  }
  const p = t.querySelector('[data-role="reconstruction-quality"]');
  p && l(p, "change", () => {
    le(t, p.value), d();
  }), le(t, p?.value), J(t);
  const h = t.querySelector('[data-role="reconstruction-run"]');
  h && l(h, "click", e);
  const u = t.querySelector('[data-role="reconstruction-stop"]');
  u && l(u, "click", r);
  const g = t.querySelector('[data-role="reconstruction-open-director"]');
  return g && l(g, "click", o), () => {
    for (const m of s.splice(0)) m();
  };
}
async function Gt(t) {
  try {
    const e = await t.text();
    if (!e) return `Request failed (${t.status})`;
    try {
      const r = JSON.parse(e);
      if (r?.error?.message)
        return r.error.code ? `[${r.error.code}] ${r.error.message}` : r.error.message;
      if (r?.message) return r.message;
    } catch {
    }
    return e;
  } catch {
    return `Request failed (${t.status})`;
  }
}
class Wt {
  constructor(e) {
    this.api = e;
  }
  async _request(e, { method: r = "GET", signal: o } = {}) {
    const a = { method: r };
    o && (a.signal = o);
    const n = await this.api.fetchApi(e, a);
    if (!n.ok) throw new Error(await Gt(n));
    return n.json();
  }
  /** Delete every cached reconstruction (GLBs, blockout data, source images) from disk. */
  clearCache() {
    return this._request("/majoor/omnicam/reconstruction/cache", { method: "DELETE" });
  }
  /** Delete one reconstruction's cache folder by fingerprint so a re-run recomputes it. */
  deleteCacheEntry(e) {
    const r = encodeURIComponent(String(e || ""));
    return this._request(`/majoor/omnicam/reconstruction/cache/${r}`, { method: "DELETE" });
  }
}
const Bt = /* @__PURE__ */ new Set([
  "PREPARING",
  "REGISTER_VIEWS",
  "INFER_GEOMETRY",
  "BUILD_MESH",
  "SEGMENT_SCENE",
  "FUSE_VIEWS",
  "ANALYZE_LAYOUT",
  "FIT_BLOCKOUT",
  "BUILD_REFERENCE",
  "SAVE_ASSETS",
  "FINALIZING"
]);
function zt() {
  return {
    mode: "geometry",
    quality: "balanced",
    triangle_budget: 12e4,
    discontinuity_threshold: 0.04,
    scene_scale: 1,
    detect_ground: !0,
    detect_walls: !1,
    source_texture: !0,
    recover_fov: !0
  };
}
function Te() {
  return {
    jobState: "IDLE",
    jobId: "",
    progress: 0,
    stage: "",
    stageProgress: 0,
    error: null,
    warnings: [],
    result: null,
    summary: null,
    fingerprint: "",
    previewUrl: "",
    source: null,
    settings: zt()
  };
}
function Ht(t) {
  const e = t?.jobState || "IDLE", r = Bt.has(e), o = t?.source, a = !!(o && (typeof o == "string" || o.available || o.value || o.ref || o.info || o.kind)), n = !r && e !== "STOPPING" && a, s = r, l = !!(t?.result && (t.result.motion_scene || t.result.objects || t.result.version));
  return {
    canStart: n,
    canStop: s,
    canOpenDirector: e === "DONE" && l,
    // Discard a result you don't want (deletes its cached files so a re-run
    // recomputes). Never mid-job.
    canDiscard: l && !r && e !== "STOPPING"
  };
}
function Qt(t, e) {
  switch (e.type) {
    case "SOURCE":
      return { ...t, source: e.source };
    case "SETTINGS":
      return {
        ...t,
        settings: { ...t.settings, ...e.settings }
      };
    case "STATE":
      return {
        ...t,
        jobState: e.jobState,
        jobId: e.jobId ?? t.jobId,
        progress: e.progress ?? t.progress,
        stage: e.stage ?? t.stage,
        stageProgress: e.stageProgress ?? t.stageProgress,
        error: e.jobState === "PREPARING" ? null : t.error
      };
    case "PROGRESS":
      return {
        ...t,
        progress: e.progress ?? t.progress,
        stage: e.stage ?? t.stage,
        stageProgress: e.stageProgress ?? t.stageProgress
      };
    case "PREVIEW":
      return {
        ...t,
        previewUrl: e.previewUrl ?? ""
      };
    case "DONE":
      return {
        ...t,
        jobState: "DONE",
        jobId: e.jobId ?? t.jobId,
        // Progress is a 0..1 fraction throughout, matching the server.
        progress: 1,
        result: e.result,
        summary: e.summary ?? e.result?.summary ?? null,
        warnings: e.warnings ?? e.result?.warnings ?? [],
        // Kept so "Discard" can delete exactly this reconstruction's cache
        // folder. The envelope carries it at the top level; a bare MotionScene
        // carries it under metadata.reconstruction.
        fingerprint: e.fingerprint || e.result?.fingerprint || e.result?.motion_scene?.metadata?.reconstruction?.fingerprint || e.result?.metadata?.reconstruction?.fingerprint || t.fingerprint || ""
      };
    case "ERROR":
      return {
        ...t,
        jobState: "FAILED",
        error: e.error
      };
    case "RESET":
      return {
        ...Te(),
        source: t.source,
        settings: t.settings
      };
    default:
      return t;
  }
}
const Kt = [
  "recon_mode",
  "recon_source_mode",
  "recon_quality",
  "recon_sam3_threshold",
  "recon_semantic_labels",
  "recon_max_objects",
  "recon_scan_max_views",
  "recon_scan_segmentation_views",
  "recon_blockout_assets",
  "recon_asset_library_path",
  "recon_source_texture",
  "recon_detect_ground",
  "recon_detect_walls",
  "recon_scene_scale"
], re = [
  { widget: "recon_mode", role: "reconstruction-mode", kind: "string" },
  { widget: "recon_quality", role: "reconstruction-quality", kind: "string" },
  { widget: "recon_max_objects", role: "reconstruction-max-objects", kind: "number" },
  { widget: "recon_semantic_labels", role: "reconstruction-semantic-labels", kind: "string" },
  { widget: "recon_blockout_assets", role: "reconstruction-blockout-assets", kind: "string" },
  { widget: "recon_scene_scale", role: "reconstruction-scene-scale", kind: "number" },
  { widget: "recon_source_texture", role: "reconstruction-source-texture", kind: "boolean" },
  { widget: "recon_detect_ground", role: "reconstruction-detect-ground", kind: "boolean" },
  { widget: "recon_detect_walls", role: "reconstruction-detect-walls", kind: "boolean" }
];
function Yt(t, e, r) {
  const o = t?.widgets?.find((a) => a.name === e);
  return o ? o.value : r;
}
function de(t, e, r) {
  const o = t?.widgets?.find((a) => a.name === e);
  return !o || o.value === r ? !1 : (o.value = r, t.setDirtyCanvas?.(!0, !0), !0);
}
function Ne(t, e) {
  return t?.querySelector?.(`[data-role="${e}"]`) || null;
}
function Xt(t, e) {
  if (!(!t || !e))
    for (const r of re) {
      const o = Ne(e, r.role);
      if (!o) continue;
      const a = Yt(t, r.widget, void 0);
      a != null && (r.kind === "boolean" ? o.checked = !!a : o.value = String(a));
    }
}
function q(t, e) {
  if (!t || !e) return !1;
  let r = !1;
  for (const o of re) {
    const a = Ne(e, o.role);
    if (!a) continue;
    if (o.kind === "boolean") {
      r = de(t, o.widget, !!a.checked) || r;
      continue;
    }
    const n = a.value;
    n === "" || n == null || (r = de(t, o.widget, o.kind === "number" ? Number(n) : n) || r);
  }
  return r;
}
const $e = [
  "normalize_origin",
  "motion_scale",
  "position_smoothing",
  "rotation_smoothing",
  "horizon_stabilization",
  "simplify_keys",
  "position_tolerance",
  "rotation_tolerance_deg"
];
function Jt(t, e) {
  return t?.widgets?.find((r) => r.name === e) || null;
}
function ue(t, e, r) {
  const o = Jt(t, e);
  return !o || o.value === r ? !1 : (o.value = r, t?.setDirtyCanvas?.(!0, !0), !0);
}
function Zt({ node: t, root: e, mode: r, refineSettings: o }) {
  let a = ue(t, "extract_mode", r);
  if (r === "scene_reconstruct")
    return q(t, e) || a;
  for (const n of $e)
    o?.[n] !== void 0 && (a = ue(t, n, o[n]) || a);
  return a;
}
const Me = [
  "method",
  "lens_mode",
  "fov_degrees",
  "focal_length_mm",
  "sensor_width_mm",
  "max_dimension",
  "frame_step"
], Re = /* @__PURE__ */ new Set([
  "extract_mode",
  ...$e,
  ...re.map((t) => t.widget)
]), er = /* @__PURE__ */ new Set([...Re, ...Me, ...Kt]), tr = ["extract_mode", "lens_mode", "recon_mode", "recon_blockout_assets"];
function rr(t, e) {
  if (Re.has(t)) return !1;
  const r = e("extract_mode") === "scene_reconstruct";
  return Me.includes(t) ? r ? !1 : t === "fov_degrees" ? e("lens_mode") === "fov" : t === "focal_length_mm" || t === "sensor_width_mm" ? e("lens_mode") === "focal_mm" : !0 : r ? t === "recon_sam3_threshold" ? e("recon_mode") !== "depth_mesh" : t.startsWith("recon_scan_") ? e("recon_mode") === "scan" : t === "recon_asset_library_path" ? e("recon_blockout_assets") !== "off" : !0 : !1;
}
function or(t, e) {
  return (t.inputs || []).some((r) => r.link != null && (r.widget?.name || r.name) === e);
}
function F(t) {
  const e = (o) => t.widgets?.find((a) => a.name === o)?.value;
  let r = !1;
  for (const o of t.widgets || []) {
    if (!er.has(o.name)) continue;
    const a = !rr(o.name, e) && !or(t, o.name);
    !!o.hidden !== a && (o.hidden = a, o.options = { ...o.options || {}, hidden: a }, r = !0);
  }
  return r && t.setDirtyCanvas?.(!0, !0), r;
}
function ar(t) {
  for (const e of tr) {
    const r = t.widgets?.find((a) => a.name === e);
    if (!r) continue;
    const o = r.callback;
    r.callback = function(...a) {
      const n = o?.apply(this, a);
      return F(t), n;
    };
  }
  F(t);
}
function B(t) {
  return Math.round(Math.min(1, Math.max(0, t?.progress || 0)) * 100);
}
function nr(t, e) {
  if (!t) return;
  const r = Ht(e), o = t.querySelector('[data-role="reconstruction-run"]');
  o && (o.disabled = !r.canStart);
  const a = t.querySelector('[data-role="reconstruction-stop"]');
  a && (a.disabled = !r.canStop);
  const n = t.querySelector('[data-role="reconstruction-open-director"]');
  n && (n.disabled = !r.canOpenDirector);
  const s = t.querySelector('[data-role="reconstruction-discard"]');
  s && (s.disabled = !r.canDiscard);
  const l = t.querySelector('[data-role="reconstruction-progress"]');
  l && (l.style.width = `${B(e)}%`);
  const c = t.querySelector('[data-role="reconstruction-stage"]');
  if (c)
    if (e?.error) {
      const h = e.error?.message || e.error?.code || String(e.error);
      c.textContent = h, c.dataset.state = "error";
    } else e?.stage ? (c.textContent = `${e.stage} (${B(e)}%)`, c.dataset.state = "active") : e?.jobState && e.jobState !== "IDLE" ? (c.textContent = `${C(e.jobState)} (${B(e)}%)`, c.dataset.state = e.jobState === "DONE" ? "ok" : "active") : (c.textContent = i("Ready to reconstruct"), c.dataset.state = "idle");
  const d = t.querySelector('[data-role="reconstruction-summary"]');
  if (d)
    if (e?.summary) {
      d.hidden = !1;
      const h = e.summary, u = h.triangle_count != null ? h.triangle_count : h.mesh_triangles, g = u != null ? Number(u).toLocaleString() : null, m = h.camera_fov_x != null ? h.camera_fov_x : h.camera_fov, f = m != null ? Number(m).toFixed(1) : null, y = Number(h.ground_confidence) > 0 ? i("ground plane detected") : null, x = [];
      g && x.push(`${g} ${i("triangles")}`), f && x.push(`FOV ${f}°`), y && x.push(y), d.textContent = x.join(" • ");
    } else
      d.hidden = !0, d.textContent = "";
  const p = t.querySelector('[data-role="reconstruction-warnings"]');
  if (p) {
    const h = e?.warnings || [];
    if (h.length > 0) {
      p.hidden = !1, p.replaceChildren();
      for (const u of h) {
        const g = document.createElement("div");
        g.className = "oc-warning-item", g.textContent = `⚠ ${u}`, p.appendChild(g);
      }
    } else
      p.hidden = !0, p.replaceChildren();
  }
}
class sr {
  constructor({
    root: e,
    node: r,
    api: o,
    app: a = null,
    getSource: n = () => null,
    onAdopt: s = () => {
    },
    onQueue: l = () => {
    },
    onCancel: c = () => {
    },
    on: d = (p, h, u) => p?.addEventListener?.(h, u)
  }) {
    this.root = e, this.node = r, this.api = o, this.app = a, this.getSource = n, this.onAdopt = s, this.onQueue = l, this.onCancel = c, this.on = d, this.client = new Wt(o), this.runGeneration = 0, this.state = Te();
    const p = this.getSource();
    p && (this.state.source = p), this.unbindControls = Ut(this.root, {
      onRun: () => this.run(),
      onStop: () => this.stop(),
      onOpenDirector: () => this.openDirector(),
      onSettingsChange: (g) => {
        q(this.node, this.root), F(this.node), this.dispatch({ type: "SETTINGS", settings: g });
      },
      on: this.on
    }), this.syncFromWidgets(), q(this.node, this.root), this.preview = null, this.previewLoad = null;
    const h = this.root?.querySelector?.('[data-role="reconstruction-preview-fit"]');
    h && this.on(h, "click", () => this.preview?.fit());
    const u = this.root?.querySelector?.('[data-role="reconstruction-discard"]');
    u && this.on(u, "click", () => {
      u.disabled = !0, Promise.resolve(this.discard()).finally(() => this.render());
    }), this.render();
  }
  /** The reconstructed MotionScene currently in `state.result`, or null. */
  currentScene() {
    const e = this.state.result;
    return e ? e.motion_scene || e : null;
  }
  async ensurePreview() {
    return this.preview || this.disposed ? this.preview : (this.previewLoad ||= import("./chunk-D7xIiR0i.js").then(({ TrackViewer: e }) => {
      if (this.disposed || this.preview) return this.preview;
      const r = this.root.querySelector('[data-role="reconstruction-3d"]');
      return this.preview = r ? new e(r) : null, this.preview;
    }).catch((e) => (console.warn("OmniCam reconstruction 3D preview unavailable", e), null)).finally(() => {
      this.previewLoad = null;
    }), this.previewLoad);
  }
  pushSceneToPreview() {
    const e = this.currentScene();
    !this.preview || !e || (this.preview.setReconstructedScene(e, {
      resolveAssetUrl: (r) => xe(this.api, r)
    }), this.preview.resize(), this.preview.fit());
  }
  /** Mount the 3D preview if it isn't already, and draw whatever scene is
   * currently available (an empty grid before the first result, same as
   * Camera Track's TRACK 3D view before a solve exists). */
  async openPreview() {
    await this.ensurePreview(), !this.disposed && this.pushSceneToPreview();
  }
  /** Re-read the node widgets into the panel DOM (mount + workflow reload). */
  syncFromWidgets() {
    Xt(this.node, this.root), J(this.root), this.render();
  }
  setSource(e) {
    this.dispatch({ type: "SOURCE", source: e });
  }
  dispatch(e) {
    if (this.disposed) return;
    const r = this.state.result;
    this.state = Qt(this.state, e), this.render(), this.preview && this.state.result && this.state.result !== r && this.pushSceneToPreview();
  }
  render() {
    nr(this.root, this.state);
  }
  async run() {
    !(this.state.source || this.getSource()) || this.disposed || (this.runGeneration += 1, q(this.node, this.root), this.dispatch({ type: "STATE", jobState: "PREPARING" }), await this.onQueue());
  }
  /**
   * Adopt a scene_reconstruct result that arrived through the Extractor's
   * queued executed() envelope (parseExtractorMessage). The
   * reconstruction-specific detail rides in `reconstruction`.
   */
  acceptQueuedResult(e) {
    if (this.disposed) return;
    this.runGeneration += 1;
    const r = e.reconstruction || {};
    this.dispatch({
      type: "DONE",
      jobId: "",
      result: e.motionScene,
      // The panel renders triangle_count / camera_fov_x etc. off the pipeline
      // summary; fall back to the flatter reconstruction block if absent.
      summary: r.summary || r,
      warnings: r.warnings || [],
      fingerprint: e.fingerprint
    });
  }
  async stop() {
    this.runGeneration += 1, this.dispatch({ type: "STATE", jobState: "STOPPING" }), await this.onCancel();
  }
  openDirector() {
    if (!this.disposed && this.state.result) {
      const e = this.state.result.motion_scene || this.state.result;
      this.onAdopt(e);
    }
  }
  /**
   * Throw away the current reconstruction the user is unhappy with: delete its
   * cache folder on disk (so the next identical run recomputes instead of
   * serving this one back), close the 3D preview, and return the panel to
   * IDLE. The camera track and every other cached reconstruction are left
   * alone -- this is the narrow counterpart to the header's "Clear Cache".
   */
  async discard() {
    if (!this.state.result || !await ye(
      this,
      i("Discard reconstruction"),
      i("Removes this reconstruction and its cached files so the next run recomputes it. The camera track and other reconstructions are left untouched.")
    ) || this.disposed) return !1;
    const r = String(this.state.fingerprint || "");
    if (r)
      try {
        if (await this.client.deleteCacheEntry(r), this.disposed) return !1;
      } catch (a) {
        return this.dispatch({ type: "ERROR", error: { message: a.message } }), !1;
      }
    this.preview?.setReconstructedScene(null), this.dispatch({ type: "RESET" });
    const o = this.node.__majoorOmniCamExtractorRuntime;
    return o && (o.reconstructionResult = null), !0;
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.runGeneration += 1, this.unbindControls?.(), this.unbindControls = null, this.preview?.dispose(), this.preview = null);
  }
}
const ir = {
  "no-execution-id": () => i("This Extractor has no resolvable node id and cannot be queued."),
  "submission-busy": () => i("ComfyUI is still sending another prompt. Press TRACK again in a moment.")
};
async function cr(t, e = "camera_track") {
  try {
    const r = await st(t, e), o = ir[r?.reason]?.();
    o && t.dispatch({ type: "FAILED", error: o });
  } catch (r) {
    t.dispatch({ type: "FAILED", error: String(r?.message || r) });
  }
}
function lr(t) {
  Zt({
    node: t.node,
    root: t.root,
    mode: t.extractMode,
    refineSettings: t.refine.settings
  });
}
function dr(t) {
  t.sourceViewer.setFollow(!0), t.overlay.clear(), t.diagnostics.clear(), t.queuePromptId = "", t.dispatch({ type: "JOB_STARTED", status: { job_id: "", state: "QUEUED" } }), t.coordinator.seek(0, "backend");
}
async function ur(t) {
  const e = String(t.queuePromptId || "");
  if (e) {
    t.dispatch({ type: "QUEUE_LIFECYCLE", state: "CANCELLING" });
    try {
      await L(t.api, e);
    } catch (r) {
      t.dispatch({
        type: "QUEUE_LIFECYCLE",
        state: "FAILED",
        error: String(r?.message || r)
      });
    }
  }
}
const hr = 200, he = {
  position_smoothing: 0.15,
  rotation_smoothing: 0.1,
  horizon_stabilization: 0,
  motion_scale: 1,
  normalize_origin: !0,
  trim_start_frame: 0,
  trim_end_frame: 0,
  global_rotation_xyzw: null,
  estimate_up: !1,
  spike_actions: {},
  simplify_keys: !0,
  position_tolerance: 0.01,
  rotation_tolerance_deg: 0.25
};
function z() {
  return { pitch: 0, yaw: 0, roll: 0 };
}
class pr {
  constructor({ onRefine: e, delay: r = hr, setTimer: o, clearTimer: a } = {}) {
    this.settings = { ...he }, this.alignment = z(), this.onRefine = e || (() => {
    }), this.delay = r, this.setTimer = o || ((n, s) => setTimeout(n, s)), this.clearTimer = a || ((n) => clearTimeout(n)), this.timer = null, this.lastSent = "";
  }
  /** Merge a change and schedule a refine. Returns the merged settings. */
  update(e) {
    return this.settings = { ...this.settings, ...e }, this.schedule(), this.settings;
  }
  setAlignment(e) {
    return this.alignment = { ...this.alignment, ...e }, this.update({
      global_rotation_xyzw: mr(this.alignment),
      estimate_up: !1
    });
  }
  /** Ask the server to derive the levelling rotation from the solve itself. */
  requestEstimatedUp() {
    return this.alignment = z(), this.update({ global_rotation_xyzw: null, estimate_up: !0 });
  }
  setSpikeAction(e, r) {
    const o = { ...this.settings.spike_actions };
    return r === "ignore" ? delete o[String(e)] : o[String(e)] = r, this.update({ spike_actions: o });
  }
  reset() {
    return this.settings = { ...he }, this.alignment = z(), this.schedule(), this.settings;
  }
  payload() {
    return { ...this.settings };
  }
  schedule() {
    this.clearTimer(this.timer), this.timer = this.setTimer(() => this.flush(), this.delay);
  }
  /** Send now, unless these exact settings were the last thing sent. */
  flush() {
    this.clearTimer(this.timer), this.timer = null;
    const e = JSON.stringify(this.settings);
    return e === this.lastSent ? null : (this.lastSent = e, this.onRefine(this.payload()));
  }
  dispose() {
    this.clearTimer(this.timer), this.timer = null;
  }
}
function mr({ pitch: t = 0, yaw: e = 0, roll: r = 0 } = {}) {
  if (!t && !e && !r) return null;
  const [o, a, n] = [t, e, r].map((u) => (Number(u) || 0) * (Math.PI / 180) * 0.5), [s, l, c, d, p, h] = [
    Math.cos(o),
    Math.sin(o),
    Math.cos(a),
    Math.sin(a),
    Math.cos(n),
    Math.sin(n)
  ];
  return [
    l * c * p + s * d * h,
    s * d * p - l * c * h,
    s * c * h + l * d * p,
    s * c * p - l * d * h
  ];
}
class fr {
  constructor({ maxFrames: e = 180 } = {}) {
    this.maxFrames = Math.max(1, Math.floor(Number(e) || 180)), this.frames = /* @__PURE__ */ new Map();
  }
  set(e, { points: r = [], vectors: o = [], state: a = "unknown" } = {}) {
    const n = Math.max(0, Math.floor(Number(e) || 0)), s = {
      frame: n,
      points: Array.isArray(r) ? r : [],
      vectors: Array.isArray(o) ? o : [],
      state: String(a || "unknown")
    };
    for (this.frames.delete(n), this.frames.set(n, s); this.frames.size > this.maxFrames; ) this.frames.delete(this.frames.keys().next().value);
    return s;
  }
  get(e) {
    return this.frames.get(Math.max(0, Math.floor(Number(e) || 0))) || null;
  }
  clear() {
    this.frames.clear();
  }
  dispose() {
    this.clear();
  }
}
function gr(t, e) {
  const r = Math.max(0, Math.floor(Number(e) || 0) - 1);
  return Math.max(0, Math.min(r, Math.round(Number(t) || 0)));
}
function br(t) {
  return ["manual", "transport", "timeline", "quality", "input"].includes(t);
}
class vr {
  constructor({
    media: e = null,
    getViewer: r = () => null,
    showDiagnostics: o = () => {
    },
    dispatch: a = () => {
    },
    setFollow: n = () => {
    },
    onPlaybackState: s = () => {
    },
    frameCount: l = 0,
    fps: c = 24,
    loop: d = !1,
    // Closures, not .bind(globalThis): the receiver is what matters here and a
    // closure states it directly instead of through a partial application.
    requestAnimationFrame: p = (u) => globalThis.requestAnimationFrame?.(u),
    cancelAnimationFrame: h = (u) => globalThis.cancelAnimationFrame?.(u)
  } = {}) {
    this.media = e, this.getViewer = r, this.showDiagnostics = o, this.dispatch = a, this.setFollow = n, this.onPlaybackState = s, this.frameCount = Math.max(0, Math.floor(Number(l) || 0)), this.fps = Math.max(1, Number(c) || 24), this.loop = !!d, this.frame = 0, this.playing = !1, this.disposed = !1, this.animationFrame = null, this.playbackStartFrame = 0, this.playbackStartTime = null, this.requestAnimationFrame = p || (() => null), this.cancelAnimationFrame = h || (() => {
    });
  }
  setFrameCount(e) {
    const r = Math.max(0, Math.floor(Number(e) || 0));
    return r === this.frameCount ? this.frameCount : (this.frameCount = r, this.media?.setFrameCount?.(this.frameCount), this.dispatch({ type: "FRAME_COUNT", frameCount: this.frameCount }), this.frameCount || this.pause(), this.frameCount);
  }
  reconcileFrameCount(e) {
    const r = Number(e?.frame_count);
    return this.setFrameCount(Number.isFinite(r) ? r : this.frameCount);
  }
  setRate(e) {
    return this.fps = Math.max(1, Number(e) || 24), this.media?.setRate?.(this.fps), this.fps;
  }
  setLoop(e) {
    return this.loop = !!e, this.media?.setLoop?.(this.loop), this.loop;
  }
  seek(e, r = "manual") {
    if (this.disposed) return this.frame;
    const o = gr(e, this.frameCount);
    return br(r) && this.setFollow(!1), r !== "media" && this.media?.seekFrame?.(o), this.getViewer?.()?.setFrame?.(o), this.showDiagnostics(o), this.frame = o, this.dispatch({ type: "FRAME", frame: o }), r !== "playback" && (this.playbackStartFrame = o, this.playbackStartTime = null), o;
  }
  play() {
    return this.disposed || this.playing || this.frameCount < 1 ? !1 : (this.playing = !0, this.onPlaybackState(this.playing), this.playbackStartFrame = this.frame, this.playbackStartTime = null, this.schedule(), !0);
  }
  pause() {
    return this.playing ? (this.playing = !1, this.onPlaybackState(this.playing), this.playbackStartTime = null, this.animationFrame !== null && this.cancelAnimationFrame(this.animationFrame), this.animationFrame = null, this.media?.pause?.(), !0) : !1;
  }
  toggle() {
    return this.playing ? this.pause() : this.play();
  }
  schedule() {
    !this.playing || this.disposed || this.animationFrame !== null || (this.animationFrame = this.requestAnimationFrame((e) => this.tick(e)));
  }
  tick(e) {
    if (this.animationFrame = null, !this.playing || this.disposed) return;
    const r = Number(e) || 0;
    this.playbackStartTime === null && (this.playbackStartTime = r);
    const o = Math.max(0, r - this.playbackStartTime), a = Math.floor(o * this.fps / 1e3), n = this.frameCount;
    if (n < 1) {
      this.pause();
      return;
    }
    const s = Math.max(0, n - 1);
    let l = this.playbackStartFrame + a;
    if (l > s)
      if (this.loop && n > 0) l %= n;
      else {
        s !== this.frame && this.seek(s, "playback"), this.pause();
        return;
      }
    l !== this.frame && this.seek(l, "playback"), this.schedule();
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.pause(), this.media = null, this.getViewer = null, this.showDiagnostics = null, this.dispatch = null, this.setFollow = null, this.onPlaybackState = null);
  }
}
class I extends Error {
}
function xr(t, { track: e, state: r } = {}) {
  if (r !== "COMPLETED")
    throw new I("Only a completed solve can be applied to the Director.");
  const o = e?.keyframes;
  if (!Array.isArray(o) || !o.length)
    throw new I("This solve produced no camera keys to apply.");
  const a = String(e?.metadata?.extractor_fingerprint || "");
  if (!a)
    throw new I("This track carries no extractor fingerprint.");
  const n = Z(e);
  if (!n)
    throw new I("This solve cannot be wrapped in a canonical motion scene.");
  ee(t, {
    motionScene: n,
    fingerprint: a,
    solver_coverage: Number(e?.metadata?.solver_coverage ?? e?.metadata?.confidence) || 0
  });
  const s = et(t);
  return { fingerprint: a, notified: s };
}
function yr(t, e = "") {
  const r = Number(t?.code) || 0, o = e ? "" : ` ${i("(no source URL was set)")}`;
  switch (r) {
    case 1:
      return `${i("Loading the footage was aborted")}${o}.`;
    case 2:
      return i("The footage could not be fetched from ComfyUI. Is the file still in the input folder?");
    case 3:
      return i("The browser could not decode this file. The solve can still read it -- this only affects the preview. Re-encode to H.264 MP4 to preview it here.");
    case 4:
      return i("The browser cannot play this container or codec (H.265, ProRes and most AVI variants are common causes). The solve can still read it; only the preview is affected.");
    default:
      return `${i("The footage could not be played")}${o}.`;
  }
}
class wr extends Ve {
  constructor(e, {
    fps: r = 24,
    onFrame: o = () => {
    },
    onMetadata: a = () => {
    },
    onError: n = () => {
    },
    onMode: s = () => {
    },
    fallbackViewer: l = null
  } = {}) {
    super(e, {
      fps: r,
      durationFrames: 1,
      onFrame: (c) => this.reportFrame(c),
      onMetadata: a,
      onError: (c) => this.handleMediaError(c),
      errorMessage: yr,
      loop: !0,
      muted: !0
    }), this.frameCount = 0, this.onExternalFrame = o, this.ignoredFrame = null, this.follow = !0, this.mode = "native", this.source = null, this.onMode = s, this.fallbackViewer = l, this.onPlaybackError = n;
  }
  setSource(e, { source: r, ...o } = {}) {
    const a = r || null, n = this.source?.kind !== a?.kind || this.source?.value !== a?.value, s = super.setSource(e, o);
    return s || n ? (this.source = a, this.fallbackViewer?.clear?.(), this.setMode("native")) : a && (this.source = a), s;
  }
  setMode(e) {
    const r = ["native", "fallback", "error"].includes(e) ? e : "error";
    return this.mode === r ? !1 : (this.mode = r, this.onMode(r), !0);
  }
  setRate(e) {
    return this.fps = Math.max(1, Number(e) || 24), this.fps;
  }
  setFrameCount(e) {
    return this.frameCount = Math.max(0, Math.round(Number(e) || 0)), this.durationFrames = Math.max(1, this.frameCount), this.frameCount;
  }
  handleMediaError(e) {
    const r = Number(this.video?.error?.code) || 0;
    if ((r === 2 || r === 3 || r === 4) && this.fallbackViewer && this.source) {
      this.setMode("fallback"), this.loadFallback(this.currentFrame(), e);
      return;
    }
    this.setMode("error"), this.onPlaybackError(e);
  }
  async loadFallback(e, r = "") {
    try {
      return await this.fallbackViewer.load(this.source, e) ? (this.error = "", this.setMode("fallback"), !0) : !1;
    } catch (o) {
      return this.setMode("error"), this.onPlaybackError(`${r} Fallback preview failed: ${String(o?.message || o)}`), !1;
    }
  }
  /** Apply the coordinator's frame to whichever preview mode is active. */
  seekFrame(e) {
    const r = Math.max(0, Number(e) || 0);
    return this.mode === "fallback" ? (this.loadFallback(r), !0) : (this.ignoredFrame = r, super.seekFrame(r));
  }
  reportFrame(e) {
    const r = Math.max(0, Number(e) || 0);
    if (this.ignoredFrame === r) {
      this.ignoredFrame = null;
      return;
    }
    this.onExternalFrame(r);
  }
  /** A user gesture: seek, and stop following the solver until re-enabled. */
  scrubTo(e) {
    this.setFollow(!1);
    const r = Math.max(0, Number(e) || 0);
    this.seekFrame(r), this.onExternalFrame(r);
  }
  /** The solver moved: follow it only if the user has not taken over. */
  followSolveFrame(e) {
    return this.follow ? (this.mode === "fallback" ? this.loadFallback(e) : this.seekFrame(e), !0) : !1;
  }
  setFollow(e) {
    return this.follow = !!e, this.follow;
  }
  setLoop(e) {
    super.setLoop(e);
  }
  dispose() {
    this.fallbackViewer?.dispose?.(), this.fallbackViewer = null, super.dispose();
  }
}
function pe(t, e) {
  const r = Math.max(1, Number(e) || 24), o = Math.max(0, Number(t) || 0), a = Math.floor(o / r), n = (s, l = 2) => String(s).padStart(l, "0");
  return `${n(Math.floor(a / 60))}:${n(a % 60)}:${n(o % r)}`;
}
const kr = "/majoor/omnicam/extractor/frame";
function Sr(t) {
  return Math.max(0, Math.round(Number(t) || 0));
}
function D(t, e, r = 0) {
  const o = Number(t?.get?.(e));
  return Number.isFinite(o) && o > 0 ? Math.round(o) : r;
}
async function Er(t) {
  try {
    return await t?.text?.() || `Preview frame request failed (${t?.status || "unknown"})`;
  } catch {
    return `Preview frame request failed (${t?.status || "unknown"})`;
  }
}
function _r(t) {
  return t?.name === "AbortError";
}
function Cr(t, e, r = e?.width, o = e?.height) {
  const a = t?.getContext?.("2d"), n = Math.max(1, Number(e?.width) || 1), s = Math.max(1, Number(e?.height) || 1), l = Math.max(1, Math.round(Number(r) || n)), c = Math.max(1, Math.round(Number(o) || s));
  if (!a) return !1;
  t.width !== l && (t.width = l), t.height !== c && (t.height = c);
  const d = Math.min(l / n, c / s), p = Math.round(n * d), h = Math.round(s * d);
  return a.clearRect(0, 0, l, c), a.drawImage(e, Math.round((l - p) / 2), Math.round((c - h) / 2), p, h), !0;
}
class Tr {
  constructor(e, { api: r, decodeImage: o = (a) => globalThis.createImageBitmap(a) } = {}) {
    this.canvas = e, this.api = r, this.decodeImage = o, this.abortController = null, this.generation = 0, this.frame = 0, this.frameCount = 0, this.error = "";
  }
  abort() {
    this.abortController?.abort(), this.abortController = null;
  }
  /** Fetch, decode, and paint a single managed video frame. */
  async load(e, r, { maxDimension: o = 960 } = {}) {
    this.abort();
    const a = ++this.generation, n = new AbortController();
    this.abortController = n;
    const s = Sr(r);
    try {
      const l = await this.api?.fetchApi?.(kr, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: e, frame: s, max_dimension: o }),
        signal: n.signal
      });
      if (!l?.ok) throw new Error(await Er(l));
      const c = await l.blob(), d = await this.decodeImage(c);
      if (a !== this.generation || n.signal.aborted)
        return d?.close?.(), !1;
      const p = D(l.headers, "X-OmniCam-Width", d?.width), h = D(l.headers, "X-OmniCam-Height", d?.height);
      let u = !1;
      try {
        u = Cr(this.canvas, d, p, h);
      } finally {
        d?.close?.();
      }
      if (!u) throw new Error("The fallback preview canvas is unavailable.");
      return this.frame = D(l.headers, "X-OmniCam-Frame", s), this.frameCount = D(l.headers, "X-OmniCam-Frame-Count", this.frameCount), this.error = "", !0;
    } catch (l) {
      if (a !== this.generation || n.signal.aborted || _r(l)) return !1;
      throw this.error = String(l?.message || l), l;
    } finally {
      a === this.generation && (this.abortController = null);
    }
  }
  clear() {
    this.abort(), this.generation += 1, this.error = "";
    const e = this.canvas;
    e?.getContext?.("2d")?.clearRect(0, 0, e?.width || 0, e?.height || 0);
  }
  dispose() {
    this.clear(), this.canvas = null, this.api = null;
  }
}
async function Nr(t) {
  const e = await R.fetchApi("/majoor/omnicam/extractor/source", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ source: t })
  });
  if (!e.ok)
    throw new Error(`OmniCam: could not describe the source (${e.status})`);
  return e.json();
}
function $r(t) {
  const e = t.extractMode || "camera_track", r = Ee(t.node, t.node.graph, e), o = r.ref ? `${r.ref.kind}:${r.ref.value}` : "", a = o !== (t.sourceKey || "");
  a && (t.sourceKey = o, t.describing = "", t.queuePromptId && L(t.api, t.queuePromptId).catch(() => {
  }), t.dispatch({ type: "SOURCE_RESET", source: { ...r, playbackError: "" } }), t.coordinator.setRate(24), t.coordinator.setFrameCount(0));
  const n = t.sourceViewer.setSource(
    r.available && r.ref ? xe(R, r.ref.value) : "",
    { source: r.available ? r.ref : null }
  );
  return a && t.coordinator.seek(0, "source"), t.dispatch({ type: "SOURCE", source: n ? { ...r, playbackError: "" } : r }), e !== "scene_reconstruct" && (r.available && r.ref ? Ae(t, r) : oe(t, 0)), ht(t, r), r;
}
async function Ae(t, e) {
  if (t.describing === e.ref?.value) return null;
  t.describing = e.ref?.value;
  try {
    const r = await Nr(e.ref);
    if (t.disposed || t.sourceKey !== `${e.ref.kind}:${e.ref.value}`) return null;
    const o = r?.info || null;
    return t.dispatch({ type: "SOURCE", source: { info: o } }), o && (t.coordinator.setRate(Number(o.fps) || t.sourceViewer.fps), oe(t, Number(o.frame_count) || 0), ut(t, o)), o;
  } catch (r) {
    return console.warn("[OmniCam] could not describe the extractor source", r), null;
  }
}
function oe(t, e) {
  const r = Math.max(0, Math.round(Number(e) || 0));
  t.coordinator.setFrameCount(r), r !== t.state.frameCount && (t.dispatch({ type: "FRAME_COUNT", frameCount: r }), t.coordinator.seek(t.coordinator.frame, "source"));
}
const Mr = `${Be}${tt}
  .majoor-omnicam.oc-extractor{width:100%;height:100%;min-height:0;contain:size;contain-intrinsic-height:600px;display:flex;flex-direction:column;overflow:hidden auto;border:1px solid var(--oc-line);border-radius:var(--oc-radius);background:var(--oc-bg);isolation:isolate}
  /* Node 2.0's DOM-widget layer can drop a clip-path / z-index notch over the
     widget's extreme top edge, so no interactive control lives in row 1 -- the
     header carries only the brand + status; Clear Cache sits in the mode bar. */
  .oc-extractor .oc-header{justify-content:space-between}.oc-extractor .oc-heading{display:flex;align-items:center;gap:9px}
  .oc-extractor button,.oc-extractor select,.oc-extractor input{font:inherit;color:var(--oc-text);background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:6px}
  .oc-extractor button{padding:5px 10px;cursor:pointer}.oc-extractor button:hover:not(:disabled){border-color:var(--oc-accent)}
  .oc-extractor button:disabled{opacity:.4;cursor:not-allowed}
  .oc-extractor button.oc-primary{background:var(--oc-accent-solid);border-color:var(--oc-accent-solid);color:var(--oc-accent-ink);font-weight:650}
  .oc-extractor .oc-status-pill[data-tone="active"]{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:var(--oc-accent-text)}
  .oc-extractor .oc-status-pill[data-tone="warn"]{background:var(--oc-warn-bg);border-color:var(--oc-warn-line);color:var(--oc-warn-text)}
  .oc-extractor .oc-status-pill[data-tone="danger"]{background:var(--oc-danger-bg);border-color:var(--oc-danger-line);color:var(--oc-danger-text)}
  .oc-extractor .oc-status-pill[data-tone="neutral"]{background:var(--oc-sunken);border-color:var(--oc-line);color:var(--oc-text-dim)}
  .oc-extractor .oc-status-pill[data-tone="info"]{background:var(--oc-accent-soft);border-color:var(--oc-line);color:var(--oc-accent-text)}
  .oc-extractor .oc-source{display:flex;align-items:center;gap:8px;padding:6px 12px;border-bottom:1px solid var(--oc-line);color:var(--oc-text-dim)}
  .oc-extractor .oc-source[data-available="false"]{color:var(--oc-warn-text)}
  .oc-extractor .oc-source .oc-source-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-extractor .oc-stepper{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 12px;background:var(--oc-sunken);border-bottom:1px solid var(--oc-line);font-size:11px}
  .oc-extractor .oc-step{display:flex;align-items:center;gap:5px;color:var(--oc-text-dim);font-weight:500}
  .oc-extractor .oc-step[data-state="active"]{color:var(--oc-accent-text);font-weight:700}
  .oc-extractor .oc-step[data-state="completed"]{color:var(--oc-ok-text);font-weight:600}
  .oc-extractor .oc-step[data-state="error"]{color:var(--oc-danger-text);font-weight:600}
  .oc-extractor .oc-step-num{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--oc-panel-2);border:1px solid var(--oc-line);font-size:11px}
  .oc-extractor .oc-step[data-state="active"] .oc-step-num{background:var(--oc-accent-solid);color:var(--oc-accent-ink);border-color:var(--oc-accent-solid)}
  .oc-extractor .oc-step[data-state="completed"] .oc-step-num{background:var(--oc-ok-bg);color:var(--oc-ok-text);border-color:var(--oc-ok-line)}
  .oc-extractor .oc-step[data-state="error"] .oc-step-num{background:var(--oc-danger-bg);color:var(--oc-danger-text);border-color:var(--oc-danger-line)}
  .oc-extractor .oc-step-divider{color:var(--oc-text-faint);font-size:11px}
  .oc-extractor .oc-body{display:flex;flex-direction:column;gap:9px;padding:9px;min-height:0}
  .oc-extractor .oc-solve-card{order:-1;width:100%;box-sizing:border-box}
  .oc-extractor .oc-tabs{display:flex;gap:4px}
  .oc-extractor .oc-tab[aria-selected="true"]{background:var(--oc-accent-solid);border-color:var(--oc-accent-solid);color:var(--oc-accent-ink)}
  .oc-extractor .oc-stage{display:grid;grid-template-columns:minmax(0,1fr);position:relative;min-height:300px;background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:8px;overflow:hidden}
  .oc-extractor .oc-stage .oc-pane{position:relative;min-width:0;overflow:hidden;background:var(--oc-sunken)}
  .oc-extractor .oc-stage .oc-pane > *{position:absolute;inset:0;width:100%;height:100%}
  .oc-extractor .oc-stage video{object-fit:contain;background:#08080b}
  /* The overlay letterboxes exactly like the video it sits on. Without this the
     canvas is stretched to the stage while the footage is contained inside it,
     and every tracked point on non-16:9 footage lands off the feature it marks. */
  .oc-extractor .oc-stage canvas{display:block}
  .oc-extractor .oc-stage canvas[data-role="tracking-overlay"]{object-fit:contain}
  .oc-extractor .oc-stage canvas[data-role="fallback-preview"]{object-fit:contain;background:#08080b}
  .oc-extractor .oc-stage canvas[data-role="upstream-preview"]{object-fit:contain;background:#08080b;filter:saturate(.7) brightness(.85)}
  .oc-extractor .oc-stage [hidden]{display:none}
  .oc-extractor .oc-stage[data-mode="source"] .oc-track-pane,.oc-extractor .oc-stage[data-mode="track3d"] .oc-diagnostic-pane{display:none}
  .oc-extractor .oc-stage[data-mode="track3d"] .oc-track-pane,.oc-extractor .oc-stage[data-mode="source"] .oc-diagnostic-pane{display:block}
   .oc-extractor .oc-track-pane .oc-views{position:absolute;z-index:4;inset:10px auto auto 10px;width:auto;height:auto;display:flex;align-items:center;gap:4px;max-width:calc(100% - 20px);padding:4px;background:var(--oc-bg-panel);border:1px solid var(--oc-border-default);border-radius:7px}
   .oc-extractor .oc-track-pane .oc-views button{height:26px;padding:0 8px;white-space:nowrap;background:transparent;border-color:transparent;color:var(--oc-text-dim)}
   .oc-extractor .oc-track-pane .oc-views button:hover:not(:disabled){background:var(--oc-panel-2);border-color:var(--oc-line);color:var(--oc-text)}
   .oc-extractor .oc-track-pane .oc-views button:disabled{opacity:.35}
   .oc-extractor .oc-track-pane .oc-view-divider{width:1px;height:18px;background:var(--oc-line);margin:0 2px}
  .oc-extractor .oc-extractor-timeline{gap:8px;padding:8px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius);min-width:0}
  /* Wrapping rather than nowrap: an Extractor node is often narrower than a
     Director, and a squeezed transport crushed the TRACK group against the FPS
     readout instead of taking the second line it had room for. */
  .oc-extractor .oc-transport{display:flex;align-items:center;gap:7px;flex-wrap:wrap;row-gap:6px;min-width:0}
  .oc-extractor .oc-transport-spacer{flex:1 1 12px;min-width:0}
  /* Same 2px inset and 28px controls as the playback group, so the two groups
     are the same height and sit on one line. */
  .oc-extractor .oc-track-tools{gap:4px}
   .oc-extractor .oc-transport .icon-button{display:inline-flex;align-items:center;justify-content:center;padding:0;line-height:1}
   .oc-extractor .oc-transport .icon-button i{line-height:1}
   .oc-extractor .oc-transport [data-act="toggle-loop"][aria-pressed="true"]{background:var(--oc-ok-bg);border-color:var(--oc-ok-line);color:var(--oc-ok-text)}
   .oc-extractor .oc-transport .primary-play.playing{background:var(--oc-ok)!important;border-color:var(--oc-ok-line)!important;color:var(--oc-accent-ink)!important}
  /* TRACK is a square green key, not a word: the group is a row of 28px icon
     buttons, and a text button among them stretched the row and read as a
     label rather than as the thing you press to start a solve. Green because
     it is the go action -- the icons beside it steer a solve already running. */
  .oc-extractor .oc-track-tools .oc-track-go{background:var(--oc-ok)!important;border-color:var(--oc-ok)!important;color:var(--oc-accent-ink)!important}
  .oc-extractor .oc-track-tools .oc-track-go:hover:not(:disabled){filter:brightness(1.12)}
  .oc-extractor .oc-track-mark{font:800 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  /* The divider keeps starting a solve distinct from cancelling one in flight. */
  .oc-extractor .oc-tool-divider{width:1px;align-self:stretch;margin:2px 2px;background:var(--oc-line)}
  .oc-extractor .oc-fps{padding:2px 10px}
  .oc-extractor .oc-fps output{min-width:20px;text-align:right;color:var(--oc-text);font-weight:600}
  .oc-extractor .oc-extractor-dope{--oc-ruler-h:28px;--oc-dope-row-h:28px;--oc-dope-gap:4px}
  .oc-extractor .oc-dope-tracks{cursor:crosshair;touch-action:none}
  .oc-extractor .oc-extractor-lanes{display:flex;flex-direction:column;gap:var(--oc-dope-gap);min-width:0}
  .oc-extractor .oc-extractor-lanes canvas{width:100%;border-radius:6px;background:var(--oc-panel-2);border:1px solid var(--oc-line-soft);cursor:pointer}
  /* The lane stack paints one health band and three channel row plates. */
  .oc-extractor .oc-extractor-lanes .oc-track-timeline{height:calc(4 * var(--oc-dope-row-h) + 3 * var(--oc-dope-gap));background:none;border:0;border-radius:0}
  .oc-extractor .oc-extractor-timeline-meta{padding:0 2px}
  .oc-extractor .oc-extractor-frame-readout{margin-left:auto;color:var(--oc-text-dim);font:11px ui-monospace,SFMono-Regular,Menlo,monospace}
   .oc-extractor .oc-extractor-quality-details{overflow:visible}
   .oc-extractor .oc-views [data-inspection-view][aria-selected="true"]{background:var(--oc-accent-solid)!important;border-color:var(--oc-accent-solid)!important;color:var(--oc-accent-ink)!important}
  .oc-extractor .oc-progress{height:7px;border-radius:4px;background:var(--oc-sunken);overflow:hidden}
  .oc-extractor .oc-progress i{display:block;height:100%;width:0;background:var(--oc-accent);transition:width .12s linear}
  .oc-extractor .oc-solve-line{display:flex;justify-content:space-between;gap:8px;color:var(--oc-text-dim)}
  .oc-extractor .oc-actions{display:flex;gap:6px;flex-wrap:wrap}
  .oc-extractor .oc-solve-actions{display:none}
  .oc-extractor .oc-stage-notice{display:flex;align-items:flex-end;justify-content:center;padding:10px 14px;pointer-events:none;background:linear-gradient(transparent 55%,rgba(10,10,14,.92));color:var(--oc-warn-text);text-align:center}
  .oc-extractor .oc-timeline-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .oc-extractor .oc-timeline-head .oc-section{margin:0}
  .oc-extractor .oc-timeline-summary{flex:1;min-width:0;text-align:right;color:var(--oc-text-dim);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-extractor .oc-track-timeline{width:100%;height:100px;border-radius:5px;background:var(--oc-sunken);cursor:pointer}
  .oc-extractor .oc-hint{color:var(--oc-text-faint)}
  .oc-extractor .oc-quality{width:100%;height:26px;border-radius:5px;background:var(--oc-sunken);cursor:pointer}
  .oc-extractor .oc-columns{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,.62fr);gap:9px}
  .oc-extractor .oc-sliders{display:grid;grid-template-columns:auto 1fr auto;gap:5px 8px;align-items:center}
  .oc-extractor .oc-sliders label{color:var(--oc-text-dim)}
  .oc-extractor .oc-sliders output{min-width:44px;text-align:right;color:var(--oc-text-dim)}
  .oc-extractor .oc-sliders input[type="range"]{width:100%}
  .oc-extractor .oc-inline{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  .oc-extractor .oc-details{display:flex;flex-direction:column;gap:8px;margin-top:8px}
  .oc-extractor .oc-details summary{cursor:pointer;color:var(--oc-text-dim)}
  .oc-extractor .oc-inline input[type="number"]{width:74px;padding:4px 5px}
  .oc-extractor .oc-rows{display:flex;flex-direction:column;gap:2px}
  .oc-extractor .oc-row{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid var(--oc-line-soft)}
  .oc-extractor .oc-row:last-child{border-bottom:0}.oc-extractor .oc-row span:last-child{color:var(--oc-text)}
  .oc-extractor .oc-row span:first-child{color:var(--oc-text-dim)}
  .oc-extractor .oc-anomalies{display:flex;flex-direction:column;gap:5px;max-height:150px;overflow:auto}
  .oc-extractor .oc-anomaly{display:flex;align-items:center;gap:6px;padding:5px 6px;background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:6px}
   .oc-extractor .oc-anomaly[data-level="warn"]{border-left:3px solid var(--oc-warn)}
   .oc-extractor .oc-anomaly[data-level="error"]{border-left:3px solid var(--oc-danger)}
  .oc-extractor .oc-anomaly .oc-anomaly-text{flex:1;min-width:0}
  .oc-extractor .oc-anomaly strong{color:var(--oc-warn-text)}
  .oc-extractor .oc-anomaly small{display:block;color:var(--oc-text-faint);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-extractor .oc-anomaly button{padding:3px 6px;font-size:11px}
  .oc-extractor .oc-error{padding:7px 9px;border-radius:6px;background:var(--oc-danger-bg);border:1px solid var(--oc-danger-line);color:var(--oc-danger-text);white-space:pre-wrap}
  .oc-extractor .oc-applied[data-state="APPLIED"]{color:var(--oc-ok-text)}
  .oc-extractor .oc-applied[data-state="OUTDATED"]{color:var(--oc-warn-text)}
  /* Layout rules set a display value, which outranks the user-agent [hidden]
     rule. Without these the view buttons stayed on screen in SOURCE mode
     however often the panel set hidden=true. */
  .oc-extractor [hidden]{display:none}
  .oc-extractor .oc-views[hidden]{display:none}
  .oc-extractor .oc-mode-bar{display:flex;align-items:center;gap:6px;padding:6px 12px;background:var(--oc-panel);border-bottom:1px solid var(--oc-line)}
  .oc-extractor .oc-mode-bar .oc-clear-cache{margin-left:auto;flex:none}
  .oc-extractor .oc-mode-btn{padding:4px 10px;font-size:12px;font-weight:600;background:var(--oc-sunken);border:1px solid var(--oc-line);color:var(--oc-text-dim);cursor:pointer;border-radius:5px}
  .oc-extractor .oc-mode-btn[aria-selected="true"]{background:var(--oc-accent-solid);border-color:var(--oc-accent-solid);color:var(--oc-accent-ink)}
  .oc-extractor .oc-reconstruction-panel{display:flex;flex-direction:column;gap:9px;margin:9px;box-sizing:border-box}
  .oc-extractor .oc-stage-label{font-size:12px;color:var(--oc-text-dim);min-height:18px}
  .oc-extractor .oc-stage-label[data-state="active"]{color:var(--oc-accent-text)}
  .oc-extractor .oc-stage-label[data-state="error"]{color:var(--oc-danger-text)}
  .oc-extractor .oc-stage-label[data-state="ok"]{color:var(--oc-ok-text)}
  .oc-extractor .oc-summary-box{padding:6px 10px;background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:6px;font-size:12px;color:var(--oc-text)}
  .oc-extractor .oc-warnings-box{display:flex;flex-direction:column;gap:4px;padding:6px 10px;background:var(--oc-warn-bg);border:1px solid var(--oc-warn-line);border-radius:6px;font-size:12px;color:var(--oc-warn-text)}
  .oc-extractor .oc-recon-preview{display:flex;flex-direction:column;gap:4px;border:1px solid var(--oc-line);border-radius:6px;overflow:hidden;background:var(--oc-sunken)}
  .oc-extractor .oc-recon-preview-bar{display:flex;gap:6px;padding:4px 6px;background:var(--oc-panel);border-bottom:1px solid var(--oc-line)}
  .oc-extractor .oc-recon-preview canvas{width:100%;height:320px;display:block;touch-action:none;background:var(--oc-sunken)}
  .oc-extractor [hidden]{display:none!important}
  .oc-extractor .oc-views[hidden]{display:none!important}
  @media(max-width:720px){.oc-extractor .oc-columns{grid-template-columns:1fr}}
`;
function T(t, e, { min: r = 0, max: o = 1, step: a = 0.01, value: n = 0 } = {}) {
  return `<label for="oc-${t}">${e}</label>
    <input id="oc-${t}" data-role="${t}" type="range" min="${r}" max="${o}" step="${a}" value="${n}">
    <output data-role="${t}-out"></output>`;
}
function Rr() {
  return `<div class="majoor-omnicam oc-extractor">
    <style>${Mr}</style>
    <header class="oc-header">
      ${ze("OmniCam Extractor")}
      <span class="oc-status-pill" data-role="solve-status" data-tone="neutral"><i class="oc-status-dot"></i><span data-role="solve-status-text">${i("IDLE")}</span></span>
    </header>

    <div class="oc-mode-bar" aria-label="${i("Extractor mode")}">
      <button type="button" class="oc-tab" data-role="extract-mode-camera" aria-selected="true">${i("Camera Track")}</button>
      <button type="button" class="oc-tab" data-role="extract-mode-reconstruct" aria-selected="false">${i("Scene Reconstruct")}</button>
      <button type="button" class="icon-button oc-clear-cache" data-role="clear-cache" title="${i("Clear cached tracks and reconstructions, and reset this node")}"><i class="pi pi-trash"></i></button>
    </div>

    <div class="oc-source" data-role="source-strip" data-available="false">
      <span class="oc-source-label" data-role="source-label">${i("Connect a VIDEO input to track.")}</span>
    </div>

    <div class="oc-stepper" aria-label="${i("Workflow progress")}">
      <div class="oc-step" data-step="source"><span class="oc-step-num">1</span> <span class="oc-step-label">${i("Source")}</span></div>
      <span class="oc-step-divider">→</span>
      <div class="oc-step" data-step="track"><span class="oc-step-num">2</span> <span class="oc-step-label">${i("Track")}</span></div>
      <span class="oc-step-divider">→</span>
      <div class="oc-step" data-step="solve"><span class="oc-step-num">3</span> <span class="oc-step-label">${i("Solve")}</span></div>
      <span class="oc-step-divider">→</span>
      <div class="oc-step" data-step="refine"><span class="oc-step-num">4</span> <span class="oc-step-label">${i("Refine")}</span></div>
      <span class="oc-step-divider">→</span>
      <div class="oc-step" data-step="output"><span class="oc-step-num">5</span> <span class="oc-step-label">${i("Output")}</span></div>
    </div>

    <div class="oc-card oc-reconstruction-panel" data-role="reconstruction-panel" hidden>
      <div class="oc-section">${i("Scene Reconstruction")}</div>
      <div class="oc-rows">
        <div class="oc-inline">
          <label for="oc-recon-mode">${i("Result")}</label>
          <select id="oc-recon-mode" data-role="reconstruction-mode">
            <option value="depth_mesh">${i("Depth Mesh")}</option>
            <option value="blockout">${i("Blockout")}</option>
            <option value="hybrid">${i("Hybrid")}</option>
            <option value="scan">${i("Scan")}</option>
          </select>
          <label for="oc-recon-quality">${i("Quality")}</label>
          <select id="oc-recon-quality" data-role="reconstruction-quality">
            <option value="fast">${i("Fast")}</option>
            <option value="balanced" selected>${i("Balanced")}</option>
            <option value="high">${i("High")}</option>
            <option value="custom">${i("Custom")}</option>
          </select>
        </div>
        <div class="oc-stage-label" data-role="reconstruction-models-hint"></div>
        <div class="oc-inline" data-role="reconstruction-semantic-row">
          <label for="oc-recon-max-objects">${i("Max objects")}</label>
          <input id="oc-recon-max-objects" data-role="reconstruction-max-objects" type="number" min="1" max="128" step="1" value="24">
        </div>
        <div class="oc-inline" data-role="reconstruction-labels-row">
          <label for="oc-recon-labels">${i("Labels")}</label>
          <input id="oc-recon-labels" data-role="reconstruction-semantic-labels" type="text" placeholder="${i("Default interior taxonomy")}" />
          <label for="oc-recon-assets">${i("3D assets")}</label>
          <select id="oc-recon-assets" data-role="reconstruction-blockout-assets" title="${i("Swap fitted boxes for GLB props from the asset library")}">
            <option value="off" selected>${i("Boxes only")}</option>
            <option value="proxy">${i("Add props")}</option>
            <option value="replace">${i("Replace boxes")}</option>
          </select>
        </div>
        <div class="oc-inline">
          <label class="oc-inline"><input data-role="reconstruction-recover-fov" type="checkbox" checked> ${i("Recover FOV")}</label>
          <label class="oc-inline"><input data-role="reconstruction-source-texture" type="checkbox" checked> ${i("Source Texture")}</label>
          <label class="oc-inline"><input data-role="reconstruction-detect-ground" type="checkbox" checked> ${i("Detect Ground")}</label>
          <label class="oc-inline"><input data-role="reconstruction-detect-walls" type="checkbox"> ${i("Detect Walls")}</label>
        </div>
        <div class="oc-inline">
          <label for="oc-recon-triangle-budget">${i("Triangle Budget")}</label>
          <input id="oc-recon-triangle-budget" data-role="reconstruction-triangle-budget" type="number" min="1000" max="500000" step="5000" value="120000">
          <label for="oc-recon-edge-threshold">${i("Edge Threshold")}</label>
          <input id="oc-recon-edge-threshold" data-role="reconstruction-edge-threshold" type="number" min="0.01" max="1" step="0.01" value="0.04">
          <label for="oc-recon-scene-scale">${i("Scene Scale")}</label>
          <input id="oc-recon-scene-scale" data-role="reconstruction-scene-scale" type="number" min="0.01" max="100" step="0.1" value="1.0">
        </div>
        <div class="oc-progress"><i data-role="reconstruction-progress" style="width:0%"></i></div>
        <div data-role="reconstruction-stage" class="oc-stage-label"></div>
        <div data-role="reconstruction-summary" class="oc-summary-box" hidden></div>
        <div data-role="reconstruction-warnings" class="oc-warnings-box" hidden></div>
        <div class="oc-recon-preview" data-role="reconstruction-preview">
          <div class="oc-recon-preview-bar">
            <button type="button" data-role="reconstruction-preview-fit" title="${i("Frame the reconstructed scene")}"><i class="pi pi-search"></i> ${i("Fit")}</button>
          </div>
          <canvas data-role="reconstruction-3d" width="960" height="540" aria-label="${i("3D preview of the reconstructed scene")}"></canvas>
        </div>
        <div class="oc-actions">
          <button type="button" class="oc-primary" data-role="reconstruction-run">${i("▶ RECONSTRUCT")}</button>
          <button type="button" data-role="reconstruction-stop" disabled>${i("■ STOP")}</button>
          <button type="button" data-role="reconstruction-discard" title="${i("Discard this reconstruction and its cached files so the next run recomputes it")}" disabled>${i("✕ DISCARD")}</button>
          <button type="button" class="oc-primary" data-role="reconstruction-open-director" disabled>${i("OPEN IN DIRECTOR")}</button>
        </div>
      </div>
    </div>

    <main class="oc-body" data-role="camera-track-body">
      <div class="oc-tabs" role="tablist">
        <button type="button" class="oc-tab" data-tab="source" aria-selected="true">${i("VIDEO")}</button>
        <button type="button" class="oc-tab" data-tab="track3d" aria-selected="false">TRACK 3D</button>
      </div>

      <div class="oc-stage" data-role="stage">
        <section class="oc-pane oc-diagnostic-pane">
          <video data-role="source-video" playsinline muted preload="auto" aria-label="${i("Extractor source footage")}"></video>
          <canvas data-role="fallback-preview" width="960" height="540" hidden aria-label="${i("Browser-safe decoded source frame")}"></canvas>
          <canvas data-role="upstream-preview" width="960" height="540" hidden aria-label="${i("Connected source, not yet a trackable file")}"></canvas>
          <canvas data-role="tracking-overlay" width="960" height="540"></canvas>
          <div class="oc-stage-notice" data-role="stage-notice" hidden></div>
        </section>
        <section class="oc-pane oc-track-pane">
          <canvas data-role="track-canvas" width="960" height="540" hidden></canvas>
          <div class="oc-views" data-role="views" hidden role="toolbar" aria-label="${i("Track inspection views")}">
            <button type="button" data-inspection-view="scene" aria-selected="true">${i("SCENE")}</button>
            <button type="button" data-inspection-view="camera" aria-selected="false">${i("CAMERA")}</button>
            <span class="oc-view-divider" aria-hidden="true"></span>
            <button type="button" data-view="perspective">${i("Perspective")}</button>
            <button type="button" data-view="top">${i("Top")}</button>
            <button type="button" data-view="front">${i("Front")}</button>
            <button type="button" data-view="side">${i("Side")}</button>
            <button type="button" data-act="fit">${i("Fit Track")}</button>
          </div>
        </section>
      </div>

      <section class="oc-timeline oc-extractor-timeline" aria-label="${i("Extractor timeline")}" tabindex="0">
        <div class="row timeline-toolbar oc-transport">
          <div class="timeline-group" title="${i("Playback transport")}">
            <button type="button" class="icon-button" data-act="first-frame" title="${i("First frame")}" aria-label="${i("First frame")}"><i class="pi pi-step-backward-alt"></i></button>
            <button type="button" class="icon-button" data-act="previous-key" title="${i("Previous keyframe")}" aria-label="${i("Previous keyframe")}"><i class="pi pi-fast-backward"></i></button>
            <button type="button" class="icon-button" data-act="previous-frame" title="${i("Previous frame")}" aria-label="${i("Previous frame")}"><i class="pi pi-step-backward"></i></button>
            <button type="button" class="icon-button primary-play oc-play" data-act="play" title="${i("Play or pause")}" aria-label="${i("Play or pause")}"><i class="pi pi-play"></i></button>
            <button type="button" class="icon-button" data-act="next-frame" title="${i("Next frame")}" aria-label="${i("Next frame")}"><i class="pi pi-step-forward"></i></button>
            <button type="button" class="icon-button" data-act="next-key" title="${i("Next keyframe")}" aria-label="${i("Next keyframe")}"><i class="pi pi-fast-forward"></i></button>
            <button type="button" class="icon-button" data-act="last-frame" title="${i("Last frame")}" aria-label="${i("Last frame")}"><i class="pi pi-step-forward-alt"></i></button>
            <button type="button" class="icon-button" data-act="toggle-loop" title="${i("Loop playback")}" aria-label="${i("Loop playback")}" aria-pressed="true"><i class="pi pi-replay"></i></button>
          </div>
          <span class="oc-frame-counter"><input data-role="frame" type="number" min="0" value="0" aria-label="${i("Frame")}"><span class="oc-frame-total" data-role="frame-total">/ 0</span></span>
          <output class="oc-timecode" data-role="time">00:00.000</output>
          <span class="oc-transport-spacer"></span>
          <div class="timeline-group oc-track-tools" title="${i("Tracking tools")}">
            <button type="button" class="icon-button oc-track-go" data-act="track" title="${i("Track")}" aria-label="${i("Track")}"><span class="oc-track-mark">T</span></button>
            <span class="oc-tool-divider" aria-hidden="true"></span>
            <button type="button" class="icon-button" data-act="stop" title="${i("Stop tracking")}" disabled><i class="pi pi-stop"></i></button>
          </div>
          <label class="oc-fps">${i("FPS")} <output data-role="extractor-fps">24</output></label>
          <input class="oc-sr-only" data-role="scrubber" type="range" min="0" max="0" value="0" aria-label="${i("Source frame")}">
          <input class="oc-sr-only" data-role="follow-solve" type="checkbox" checked>
          <input class="oc-sr-only" data-role="loop" type="checkbox" checked>
        </div>
        <div class="oc-dope oc-extractor-dope">
          <div class="oc-dope-body">
            <div class="oc-dope-labels">
              <span class="oc-dope-label oc-dope-health-label">${i("Solve Health")}</span>
              <label class="oc-dope-label" style="--channel-color:var(--oc-accent)"><input type="checkbox" checked aria-label="${i("Show camera lane")}"><span>${i("Camera")}</span></label>
              <label class="oc-dope-label" style="--channel-color:var(--oc-warn)"><input type="checkbox" checked aria-label="${i("Show look at lane")}"><span>${i("Look At")}</span></label>
              <label class="oc-dope-label" style="--channel-color:var(--oc-danger)"><input type="checkbox" checked aria-label="${i("Show roll lane")}"><span>${i("Roll")}</span></label>
            </div>
            <div class="oc-dope-tracks" data-role="extractor-dope-tracks">
              <div class="oc-ruler" data-role="extractor-ruler" title="${i("Drag to scrub the source")}"></div>
              <div class="oc-extractor-lanes">
                <canvas class="oc-track-timeline" data-role="track-timeline" width="900" height="124" aria-label="${i("Solve health and solved camera channels per frame")}"></canvas>
              </div>
              <span class="oc-playhead-line" data-role="extractor-playhead"></span>
            </div>
          </div>
          <input class="oc-sr-only" data-role="extractor-scrub" type="range" min="0" max="0" value="0" aria-label="${i("Scrub the timeline")}">
        </div>
        <div class="oc-timeline-head oc-extractor-timeline-meta">
          <span class="oc-section">${i("Solve diagnostics")}</span>
          <output class="oc-extractor-frame-readout" data-role="frame-readout">0 / 0</output>
        </div>
        <div class="oc-rows oc-extractor-quality-details" data-role="quality-details"></div>
      </section>

      <div class="oc-card oc-solve-card">
        <div class="oc-section">${i("Solve")}</div>
        <div class="oc-solve-line"><span data-role="solve-detail">${i("Ready to track")}</span><span data-role="solve-percent">0%</span></div>
        <div class="oc-progress"><i data-role="progress-bar"></i></div>
        <div class="oc-actions oc-solve-actions">
          <button type="button" class="oc-primary" data-act="track">${i("▶ TRACK")}</button>
          <button type="button" data-act="stop" disabled>${i("■ STOP")}</button>
        </div>
        <div class="oc-error" data-role="solve-error" hidden></div>
      </div>

      <div class="oc-columns">
        <div class="oc-card">
          <div class="oc-section">${i("Cleanup")}</div>
          <div class="oc-sliders">
            ${T("position-smoothing", i("Position smooth"), { value: 0.15 })}
            ${T("motion-scale", i("Motion scale"), { min: 0.01, max: 10, step: 0.01, value: 1 })}
          </div>
          <div class="oc-inline">
            <button type="button" data-act="estimate-up">${i("Level Horizon")}</button>
          </div>
          <details class="oc-details"><summary>${i("Advanced cleanup")}</summary>
            <div class="oc-sliders">
              ${T("rotation-smoothing", i("Rotation smooth"), { value: 0.1 })}
              ${T("horizon-stabilization", i("Horizon stabilize"), { value: 0 })}
              ${T("position-tolerance", i("Key reduction"), { min: 0, max: 0.5, step: 1e-3, value: 0.01 })}
              ${T("align-pitch", i("Pitch"), { min: -180, max: 180, step: 0.5, value: 0 })}
              ${T("align-yaw", i("Yaw"), { min: -180, max: 180, step: 0.5, value: 0 })}
              ${T("align-roll", i("Roll"), { min: -180, max: 180, step: 0.5, value: 0 })}
            </div>
            <div class="oc-inline">
              <button type="button" data-act="reset-alignment">${i("Reset alignment")}</button>
              <button type="button" data-act="set-in">${i("Set In")}</button>
              <input data-role="trim-start" type="number" min="0" step="1" value="0" aria-label="${i("Trim in frame")}">
              <button type="button" data-act="set-out">${i("Set Out")}</button>
              <input data-role="trim-end" type="number" min="0" step="1" value="0" aria-label="${i("Trim out frame")}">
              <button type="button" data-act="reset-trim">${i("Reset trim")}</button>
            </div>
            <div class="oc-inline">
              <label class="oc-inline"><input data-role="normalize-origin" type="checkbox" checked> ${i("Normalize origin")}</label>
              <label class="oc-inline"><input data-role="simplify-keys" type="checkbox" checked> ${i("Simplify keys")}</label>
            </div>
          </details>
          <div class="oc-actions">
            <button type="button" data-track-mode="raw">${i("RAW")}</button>
            <button type="button" data-track-mode="refined" aria-selected="true">${i("REFINED")}</button>
            <button type="button" data-act="reset-refine">${i("RESET")}</button>
            <button type="button" class="oc-primary" data-act="apply" disabled>${i("APPLY REFINED")}</button>
            <span class="oc-applied" data-role="applied-state" data-state="NOT APPLIED">${i("NOT APPLIED")}</span>
          </div>
        </div>

        <aside class="oc-card">
          <div class="oc-section">${i("Anomalies")}</div>
          <div class="oc-anomalies" data-role="anomalies"><div class="oc-empty">${i("No anomalies detected")}</div></div>
        </aside>
      </div>
    </main>
  </div>`;
}
function Ar(t = document) {
  const e = t.createElement("div");
  return e.innerHTML = Rr(), e.firstElementChild;
}
const Ie = {
  good: _.success,
  weak: _.warning,
  bad: _.error,
  unknown: _.borderDefault
};
function ae(t) {
  if (!t) return "unknown";
  const e = String(t.state || "").toLowerCase();
  if (Ie[e]) return e;
  const r = Number(t.coverage);
  return Number.isFinite(r) ? r >= 0.7 ? "good" : r >= 0.35 ? "weak" : "bad" : "unknown";
}
function Ir(t, e) {
  const r = (t || []).find((a) => Number(a.frame) === Number(e)), o = [[i("Frame"), String(e)]];
  return r ? (o.push([i("Tracking state"), C(ae(r))]), Number.isFinite(Number(r.coverage)) && o.push([i("Coverage"), `${Math.round(Number(r.coverage) * 100)}%`]), r.inliers != null && o.push([i("Inliers"), String(r.inliers)]), o) : (o.push([i("Tracking state"), C("UNKNOWN")]), o);
}
_.success, _.warning, _.error;
const Lr = {
  position: _.typeCamera,
  target: _.typeLookAt,
  roll: _.typeRoll
}, U = [
  { key: "position", label: "Camera" },
  { key: "target", label: "Look At" },
  { key: "roll", label: "Roll" }
], Fr = 18, Pr = 9, me = 2, Le = 78, Dr = { solve: "SOLVE HEALTH" }, V = {
  bands: ["solve"],
  labels: !0,
  labelWidth: Le,
  bandHeight: Pr,
  bandGap: me,
  laneTopGap: me + 2,
  laneHeight: Fr,
  laneGap: 0,
  rowChrome: !1,
  ruler: !0,
  playhead: !0,
  topPad: 1,
  bottomPad: 12
}, fe = {
  bands: ["solve"],
  labels: !1,
  labelWidth: 0,
  bandHeight: 28,
  bandGap: 4,
  laneTopGap: 4,
  laneHeight: 28,
  laneGap: 4,
  rowChrome: !0,
  ruler: !1,
  playhead: !1,
  topPad: 0,
  bottomPad: 0
};
function Fe(t = U, e = V) {
  const r = { ...V, ...e }, o = [];
  let a = r.topPad;
  for (const n of r.bands || [])
    o.length && (a += r.bandGap), o.push({
      kind: "band",
      key: n,
      label: Dr[n] || String(n).toUpperCase(),
      top: a,
      height: r.bandHeight
    }), a += r.bandHeight;
  for (const n of t)
    o.length && (a += o[o.length - 1].kind === "band" ? r.laneTopGap : r.laneGap), o.push({ kind: "lane", key: n.key, label: n.label, top: a, height: r.laneHeight }), a += r.laneHeight;
  return { rows: o, style: r, height: a + r.bottomPad };
}
function Or(t = U, e = V) {
  return Fe(t, e).height;
}
function qr(t, e) {
  if (!t) return null;
  if (e === "position" || e === "target") {
    const o = t[e];
    return Array.isArray(o) ? o.map(Number) : null;
  }
  const r = Number(t.roll);
  return Number.isFinite(r) ? [r] : null;
}
function jr(t, e, r = 1e-4) {
  return !t || !e || t.length !== e.length ? !1 : t.every((o, a) => Math.abs(o - e[a]) <= r);
}
function Pe(t, e = U) {
  const r = Array.isArray(t?.keyframes) ? t.keyframes : [], o = {};
  for (const { key: a } of e) {
    const n = [];
    let s = null;
    for (const l of r) {
      const c = qr(l?.camera, a);
      c && ((s === null || !jr(c, s)) && n.push(Number(l.frame) || 0), s = c);
    }
    o[a] = n;
  }
  return o;
}
function Vr(t, e = null, r = "generic") {
  if (!t?.keyframes?.length || !e) return null;
  try {
    const a = Array.isArray(t.objects) && t.objects.some((n) => n?.id === "subject" && Array.isArray(n.position)) ? e : { ...e, allow_framing_loss: !0 };
    return qe(t, a, null, r);
  } catch {
    return null;
  }
}
function Ur(t, e, r, o = Le) {
  const a = Math.max(1, Number(r) || 0), n = Math.max(1, (Number(e) || 1) - o), s = Math.max(0, Math.min(1, (Number(t) - o) / n));
  return Math.max(0, Math.min(a - 1, Math.round(s * (a - 1))));
}
function De(t, e) {
  return Math.max(1, (Number(t) || 1) - e.labelWidth - (e.labelWidth ? 4 : 0));
}
function M(t, e, r, o) {
  const a = Math.max(1, (Number(r) || 1) - 1), n = De(e, o);
  return o.labelWidth + Math.max(0, Math.min(a, t)) / a * n;
}
function Gr(t, e) {
  const r = Math.max(0, Number(e) - 1);
  return (t || []).map((o) => {
    const a = Math.max(0, Math.min(r, Number(o?.start_frame ?? o?.frame) || 0)), n = Math.max(a, Math.min(r, Number(o?.end_frame ?? o?.frame) || a));
    return { start: a, end: n, level: o?.level === "error" ? "error" : "warn" };
  });
}
function Wr(t, e, r, o, a, n) {
  for (const s of e) {
    const l = M(s.start, o, a, n), c = M(s.end, o, a, n), d = Math.max(2, c - l + 2);
    t.fillStyle = "#101014", t.fillRect(Math.round(l - 1), r.top + 2, Math.ceil(d + 2), r.height - 4), t.fillStyle = s.level === "error" ? "#ffffff" : "#f2c66d", t.fillRect(Math.round(l), r.top + 3, Math.ceil(d), r.height - 6);
  }
}
function Br(t, { y: e, height: r, width: o, frameCount: a, colorAt: n, style: s }) {
  const l = Math.max(1, Number(a) || 0), c = De(o, s), d = Math.max(1, Math.ceil(l / c)), p = Math.max(1, c / Math.ceil(l / d));
  for (let h = 0; h < l; h += d) {
    const u = n(h, Math.min(l, h + d));
    u && (t.fillStyle = u, t.fillRect(s.labelWidth + h / l * c, e, p, r));
  }
}
function zr(t, e, r, o) {
  const a = new Map((t || []).map((s) => [Number(s.frame), s]));
  let n = "unknown";
  for (let s = Math.max(0, Number(r) || 0); s < Math.max(0, Number(o) || 0); s += 1) {
    const l = ae(a.get(s)), c = String((e || [])[s] || "").toLowerCase(), d = c === "over" ? "bad" : c === "warn" ? "weak" : c === "ok" ? "good" : "unknown";
    O(l) > O(n) && (n = l), O(d) > O(n) && (n = d);
  }
  return n;
}
function Hr(t, e, r) {
  const o = Number(r) || 0, a = (t || []).find((c) => Number(c.frame) === o), n = C(e?.frame_grades?.[o] || "unknown"), s = [[i("Solve state"), C(ae(a))], [i("Motion grade"), n]];
  a && Number.isFinite(Number(a.coverage)) && s.push([i("Coverage"), `${Math.round(Number(a.coverage) * 100)}%`]), a?.inliers != null && s.push([i("Inliers"), String(a.inliers)]);
  const l = {
    speed: i("speed"),
    angular_speed: i("angular speed"),
    acceleration: i("acceleration"),
    jerk: i("jerk")
  };
  for (const [c, d] of Object.entries(l)) {
    const p = Number(e?.series?.[c]?.[o]), h = Number(e?.limits?.[`max_${c}`]);
    Number.isFinite(p) && s.push([d, Number.isFinite(h) ? `${p.toFixed(2)} / ${h}` : p.toFixed(2)]);
  }
  return e?.framing?.[o] === !1 && !e?.limits?.allow_framing_loss && s.push([i("Framing"), i("LOSS")]), s;
}
function Qr(t, e, r, o) {
  t.fillStyle = o, t.font = "9px system-ui, sans-serif", t.textBaseline = "middle", t.fillText(e, 2, r);
}
function Kr(t, e, r, o, a, n) {
  const s = Math.max(0, Math.min(n, o / 2, a / 2));
  t.beginPath(), t.moveTo(e + s, r), t.arcTo(e + o, r, e + o, r + a, s), t.arcTo(e + o, r + a, e, r + a, s), t.arcTo(e, r + a, e, r, s), t.arcTo(e, r, e + o, r, s), t.closePath();
}
function Yr(t, { row: e, width: r, style: o }) {
  const a = o.labelWidth, n = Math.max(2, r - a);
  Kr(t, a + 0.5, e.top + 0.5, n - 1, e.height - 1, 6), t.fillStyle = "#20202a", t.fill(), t.strokeStyle = "#26262f", t.lineWidth = 1, t.stroke(), e.kind === "lane" && (t.fillStyle = "#2c2c38", t.fillRect(a + 1, Math.round(e.top + e.height / 2), n - 2, 1));
}
function Xr(t, {
  track: e = null,
  health: r = null,
  quality: o = [],
  anomalies: a = [],
  frame: n = 0,
  frameCount: s = 0,
  channels: l = U,
  layout: c = V
} = {}) {
  const d = Math.max(1, Number(s) || Number(e?.duration_frames) || 1), p = Pe(e, l), { rows: h, style: u } = Fe(l, c), g = {
    total: d,
    labelWidth: u.labelWidth,
    lanes: h.filter((b) => b.kind === "lane").map((b) => ({
      key: b.key,
      top: b.top,
      bottom: b.top + b.height,
      keys: p[b.key] || []
    })),
    anomalies: Gr(a, d)
  }, m = t?.getContext?.("2d"), f = t?.width || 0, y = t?.height || 0;
  if (!m || !f || !y) return { ...g, keys: p };
  m.clearRect(0, 0, f, y);
  const x = Array.isArray(r?.frame_grades) ? r.frame_grades : [], N = {
    solve: (b, w) => Ie[zr(o, x, b, w)]
  };
  for (const b of h) {
    u.rowChrome && Yr(m, { row: b, width: f, style: u });
    const w = b.top + b.height / 2;
    if (u.labels && Qr(m, b.label, w, "#9a9aad"), b.kind === "band") {
      const k = N[b.key];
      if (!k) continue;
      const E = u.rowChrome ? 2 : 0;
      Br(m, {
        y: b.top + E,
        height: b.height - E * 2,
        width: f,
        frameCount: d,
        colorAt: k,
        style: u
      }), b.key === "solve" && Wr(m, g.anomalies, b, f, d, u);
      continue;
    }
    const v = p[b.key] || [];
    v.length > 1 && !u.rowChrome && (m.strokeStyle = "#2c2c38", m.lineWidth = 1, m.beginPath(), m.moveTo(M(v[0], f, d, u), w), m.lineTo(M(v[v.length - 1], f, d, u), w), m.stroke()), m.fillStyle = Lr[b.key] || "#8b7bd8";
    const S = u.rowChrome ? 5.5 : 3.5;
    for (const k of v) {
      const E = Math.max(
        u.labelWidth + S,
        Math.min(f - S, M(k, f, d, u))
      );
      m.beginPath(), m.moveTo(E, w - S), m.lineTo(E + S, w), m.lineTo(E, w + S), m.lineTo(E - S, w), m.closePath(), m.fill();
    }
  }
  if (u.ruler) {
    m.fillStyle = "#3a3a48";
    const b = Math.min(12, d);
    for (let w = 0; w <= b; w += 1) {
      const v = Math.round(w / Math.max(1, b) * (d - 1));
      m.fillRect(M(v, f, d, u), y - 6, 1, 5);
    }
  }
  if (u.playhead) {
    const b = M(Math.max(0, Math.min(d - 1, Number(n) || 0)), f, d, u);
    m.fillStyle = "#e6e6f0", m.fillRect(Math.round(b), 0, 1, y);
  }
  return { ...g, keys: p };
}
function O(t) {
  return { unknown: 0, good: 1, weak: 2, bad: 3 }[t] ?? 0;
}
class Jr {
  /**
   * @param root the panel root, queried for its own `data-role` elements
   * @param onSeek called with a frame when the user scrubs the strip
   */
  constructor(e, { onSeek: r = () => {
  } } = {}) {
    this.root = e, this.onSeek = r, this.scrubbing = !1;
  }
  $(e) {
    return this.root?.querySelector(`[data-role="${e}"]`) || null;
  }
  /**
   * Draw the strip for one track.
   *
   * The track passed in is whichever the viewer is showing, so switching
   * RAW/REFINED therefore moves the displayed keys with it.
   */
  render({ track: e = null, health: r = null, quality: o = [], anomalies: a = [], frame: n = 0, frameCount: s = 0 } = {}) {
    const l = this.$("track-timeline");
    if (!l) return null;
    const c = Or(void 0, fe);
    return l.height !== c && (l.height = c), Xr(l, {
      track: e,
      health: r,
      quality: o,
      anomalies: a,
      frame: n,
      layout: fe,
      frameCount: Math.max(Number(s) || 0, Number(e?.duration_frames) || 0)
    });
  }
  /** Which frame a pointer event over the strip refers to, or null. */
  frameAt(e, r) {
    const o = this.$("extractor-dope-tracks");
    if (!o?.getBoundingClientRect) return null;
    const a = o.getBoundingClientRect();
    return Ur(e.clientX - a.left, a.width, r, 0);
  }
  /** Wire scrubbing. `on` is the panel's own EventScope binder. */
  wire(e, r) {
    const o = this.$("extractor-dope-tracks");
    e(o, "pointerdown", (a) => {
      o.setPointerCapture?.(a.pointerId), this.scrubbing = !0, this.pointerId = a.pointerId, this.seek(a, r());
    }), e(o, "pointermove", (a) => {
      this.scrubbing && a.pointerId === this.pointerId && this.seek(a, r());
    });
    for (const a of ["pointerup", "pointercancel"])
      e(o, a, (n) => {
        n.pointerId === this.pointerId && (o.releasePointerCapture?.(n.pointerId), this.scrubbing = !1, this.pointerId = null);
      });
  }
  seek(e, r) {
    const o = this.frameAt(e, r);
    return o !== null && this.onSeek(o), o;
  }
}
const Zr = [
  "first-frame",
  "previous-key",
  "previous-frame",
  "play",
  "next-frame",
  "next-key",
  "last-frame",
  "toggle-loop"
], eo = {
  "first-frame": '[data-act="first-frame"]',
  "previous-key": '[data-act="previous-key"]',
  "previous-frame": '[data-act="previous-frame"]',
  play: '[data-act="play"]',
  "next-frame": '[data-act="next-frame"]',
  "next-key": '[data-act="next-key"]',
  "last-frame": '[data-act="last-frame"]',
  "toggle-loop": '[data-act="toggle-loop"]'
};
function H(t) {
  return [...new Set((t || []).map((e) => Number(typeof e == "object" ? e?.frame : e)).filter(Number.isFinite).map((e) => Math.max(0, Math.round(e))))].sort((e, r) => e - r);
}
function to(t, e) {
  const r = H(t?.anomalies), o = H(Object.values(Pe(e)).flat()), a = o.length ? o : H(e?.keyframes);
  return { anomalies: r, solved: a };
}
function Q(t, e, { anomalies: r, solved: o }) {
  const a = e > 0 ? (s) => s > t : (s) => s < t, n = (s) => {
    const l = s.filter(a);
    return e > 0 ? l[0] : l.at(-1);
  };
  return n(r) ?? n(o) ?? null;
}
function ro(t) {
  const e = String(t?.tagName || "").toLowerCase();
  return t?.isContentEditable || e === "textarea" || e === "select" ? !0 : e === "input" && ["text", "number"].includes(String(t.type || "text").toLowerCase());
}
function K(t) {
  return Math.max(0, Math.round(Number(t?.frameCount) || 0));
}
function oo(t, {
  coordinator: e,
  getState: r = () => ({}),
  getTrack: o = () => null,
  on: a = (n, s, l) => n?.addEventListener?.(s, l)
} = {}) {
  const n = (u) => t?.querySelector?.(eo[u]) || null, s = () => r() || {}, l = () => to(s(), o()), c = (u) => K(s()) < 1 ? !1 : (e?.seek?.(u, "transport"), !0), d = (u) => {
    const g = Q(Number(s().frame) || 0, u, l());
    return g === null ? !1 : c(g);
  }, p = {
    "first-frame": () => c(0),
    "previous-key": () => d(-1),
    "previous-frame": () => c((Number(s().frame) || 0) - 1),
    play: () => K(s()) > 0 && !!e?.toggle?.(),
    "next-frame": () => c((Number(s().frame) || 0) + 1),
    "next-key": () => d(1),
    "last-frame": () => c(K(s()) - 1),
    "toggle-loop": () => (e?.setLoop?.(!e?.loop), h(), !0)
  };
  for (const u of Zr) {
    const g = n(u);
    g && a(g, "click", () => p[u]());
  }
  a(t, "keydown", (u) => {
    if (ro(u.target)) return;
    const g = {
      " ": "play",
      Spacebar: "play",
      Space: "play",
      ArrowLeft: "previous-frame",
      ArrowRight: "next-frame",
      Home: "first-frame",
      End: "last-frame"
    }[u.key];
    !g || !p[g]() || (u.preventDefault(), u.stopPropagation());
  });
  function h() {
    const u = Number(s().frame) || 0, g = l(), m = n("previous-key");
    m && (m.disabled = Q(u, -1, g) === null);
    const f = n("next-key");
    f && (f.disabled = Q(u, 1, g) === null);
    const y = n("toggle-loop");
    y && y.setAttribute("aria-pressed", String(!!e?.loop));
    const x = n("play");
    if (x) {
      x.classList?.toggle?.("playing", !!e?.playing);
      const N = x.querySelector?.("i");
      N && (N.className = e?.playing ? "pi pi-pause" : "pi pi-play"), x.setAttribute("aria-label", e?.playing ? i("Pause playback") : i("Play playback"));
    }
  }
  return { render: h };
}
const ao = 300, no = 300, A = {
  accepted: "#46a758",
  weak: "#e5a23c",
  rejected: "#e5484d",
  current: "#8b7bd8"
};
function ge(t, e) {
  const r = Array.isArray(t) ? t : [];
  if (r.length <= e) return r.slice();
  const o = r.length / e, a = [];
  for (let n = 0; n < e; n += 1) a.push(r[Math.floor(n * o)]);
  return a;
}
function Y(t, { sourceWidth: e, sourceHeight: r, width: o, height: a }) {
  const n = Number(t?.x ?? t?.[0]) || 0, s = Number(t?.y ?? t?.[1]) || 0, l = n <= 1 && s <= 1 && n >= 0 && s >= 0, c = l ? o : o / Math.max(1, e || o), d = l ? a : a / Math.max(1, r || a);
  return [n * c, s * d];
}
class so {
  constructor(e) {
    this.canvas = e, this.points = [], this.vectors = [], this.frame = 0, this.state = "unknown";
  }
  setDiagnostics({ points: e = [], vectors: r = [], frame: o = 0, state: a = "unknown" } = {}) {
    this.points = ge(e, ao), this.vectors = ge(r, no), this.frame = Number(o) || 0, this.state = String(a || "unknown"), this.draw();
  }
  clear() {
    this.points = [], this.vectors = [];
    const e = this.canvas?.getContext?.("2d");
    e && e.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
  draw({ sourceWidth: e = 0, sourceHeight: r = 0 } = {}) {
    const o = this.canvas?.getContext?.("2d"), a = this.canvas?.width || 0, n = this.canvas?.height || 0;
    if (!o || !a || !n) return { points: this.points.length, vectors: this.vectors.length };
    const s = { sourceWidth: e, sourceHeight: r, width: a, height: n };
    o.clearRect(0, 0, a, n), o.lineWidth = 1;
    for (const l of this.vectors) {
      const [c, d] = Y(l.from ?? l, s), [p, h] = Y(l.to ?? l, s);
      o.strokeStyle = A[l.state] || A.accepted, o.beginPath(), o.moveTo(c, d), o.lineTo(p, h), o.stroke();
    }
    for (const l of this.points) {
      const [c, d] = Y(l, s);
      o.fillStyle = A[l.state] || A.accepted, o.fillRect(c - 1.5, d - 1.5, 3, 3);
    }
    return (this.state === "weak" || this.state === "bad") && (o.strokeStyle = this.state === "bad" ? A.rejected : A.weak, o.lineWidth = 2, o.strokeRect(1, 1, a - 2, n - 2)), { points: this.points.length, vectors: this.vectors.length };
  }
  dispose() {
    this.clear(), this.canvas = null;
  }
}
function io(t, e, r) {
  const o = t.createElement("div");
  o.className = "oc-row";
  const a = t.createElement("span");
  a.textContent = e;
  const n = t.createElement("span");
  return n.textContent = r, o.append(a, n), o;
}
function co(t, e, r = i("Nothing to show")) {
  if (!t) return 0;
  const o = t.ownerDocument;
  if (t.replaceChildren(), !e.length) {
    const a = o.createElement("div");
    return a.className = "oc-empty", a.textContent = r, t.append(a), 0;
  }
  for (const [a, n] of e) t.append(io(o, a, n));
  return e.length;
}
function lo(t, e, { onAction: r = () => {
}, onFrame: o = () => {
}, actions: a = {} } = {}) {
  if (!t) return 0;
  const n = t.ownerDocument;
  if (t.replaceChildren(), !e?.length) {
    const s = n.createElement("div");
    return s.className = "oc-empty", s.textContent = i("No anomalies detected"), t.append(s), 0;
  }
  for (const s of e) {
    const l = n.createElement("div");
    l.className = "oc-anomaly", l.dataset.level = String(s.level || "warn");
    const c = n.createElement("div");
    c.className = "oc-anomaly-text";
    const d = n.createElement("strong"), p = Number(s.start_frame ?? s.frame), h = Number(s.end_frame ?? s.frame);
    d.textContent = p === h ? i("Frame {start}", { start: p }) : i("Frames {start}-{end}", { start: p, end: h }), d.tabIndex = 0, d.setAttribute("role", "button"), d.addEventListener("click", () => o(s.frame)), d.addEventListener("keydown", (f) => {
      (f.key === "Enter" || f.key === " ") && (f.preventDefault(), o(s.frame));
    });
    const u = n.createElement("small");
    u.textContent = `${String(s.level || "warn").toUpperCase()} · ${s.detail || s.kind || ""}`, c.append(d, u), l.append(c);
    const g = a[String(s.frame)] || s.suggested_action || "ignore", m = { interpolate: i("INTERPOLATE"), ignore: i("IGNORE"), exclude: i("EXCLUDE") };
    for (const [f, y] of Object.entries(m)) {
      const x = n.createElement("button");
      x.type = "button", x.textContent = y, x.dataset.action = f, x.dataset.frame = String(s.frame), f === g && x.setAttribute("aria-selected", "true"), x.addEventListener("click", () => r(s, f)), l.append(x);
    }
    t.append(l);
  }
  return e.length;
}
function uo(t) {
  return (t || []).map((e, r) => [i("Note {number}", { number: r + 1 }), String(e)]);
}
function ho(t) {
  return import("./chunk-D7xIiR0i.js").then(({ TrackViewer: e }) => (t.viewerLoad = null, t.disposed || t.viewer || (t.viewer = new e(t.$("track-canvas")), t.pushTracksToViewer()), t.viewer)).catch((e) => (t.viewerLoad = null, console.warn("OmniCam track viewer unavailable", e), null));
}
function be(t) {
  const e = t.$("frame");
  e && (e.value = String(t.state.frame));
  const r = t.$("time");
  r && (r.textContent = pe(t.state.frame, t.sourceViewer.fps));
  const o = t.$("frame-readout");
  o && (o.textContent = `${t.state.frame} / ${Math.max(0, t.state.frameCount - 1)} · ${pe(t.state.frame, t.sourceViewer.fps)}`);
  const a = Ir(t.state.quality, t.state.frame), n = Hr(t.state.quality, t.currentHealth, t.state.frame);
  co(t.$("quality-details"), [...a, ...n, ...uo(t.state.warnings)], i("No solve yet"));
}
function ve(t) {
  const e = t.$("extractor-ruler"), r = t.$("extractor-playhead"), o = Math.max(1, t.state.frameCount);
  if (!e || !r) return;
  const a = Math.min(12, o - 1 || 1);
  e.replaceChildren();
  for (let n = 0; n <= a; n += 1) {
    const s = Math.round(n / a * (o - 1)), l = `${n / a * 100}%`, c = e.ownerDocument.createElement("i");
    if (c.className = `oc-tick${n % 2 === 0 ? " major" : ""}`, c.style.left = l, e.append(c), n % 2 === 0) {
      const d = e.ownerDocument.createElement("span");
      d.className = "timeline-tick", d.style.left = l, d.textContent = String(s), e.append(d);
    }
  }
  r.style.left = `${Math.max(0, Math.min(o - 1, t.state.frame)) / Math.max(1, o - 1) * 100}%`;
}
function po(t) {
  const e = new Oe(t);
  return t.attachWorkbench(e), t.node.__majoorOmniCamExtractor = e, t.pendingSourceResync && (t.pendingSourceResync = !1, e.refreshSource()), t.reconstructionResult && e.reconstruction?.acceptQueuedResult(t.reconstructionResult), e;
}
function mo(t) {
  t.dispose(), t.runtime.detachWorkbench(t), t.node.__majoorOmniCamExtractor === t && delete t.node.__majoorOmniCamExtractor;
}
function _o(t) {
  if (t.__majoorOmniCamExtractorRuntime) return t.__majoorOmniCamExtractorRuntime;
  const e = new Dt(t, { api: R, app: X });
  Ft(t), ar(t);
  const r = po(e);
  t.__majoorOmniCamExtractorRuntime = e;
  const o = () => Math.max(620, r.root.scrollHeight || 0);
  t.addDOMWidget("majoor_omnicam_extractor", "omnicam", r.root, {
    serialize: !1,
    hideOnZoom: !1,
    getMinHeight: () => 620,
    getHeight: o,
    getMaxHeight: o
  });
  const a = () => {
    e.disposed || (e.checkSourceChanged(), r.refreshSource(), F(t), t.setDirtyCanvas?.(!0, !0));
  }, n = t.onConnectionsChange;
  t.onConnectionsChange = function(...d) {
    n?.apply(this, d), a(), setTimeout(a, 60), setTimeout(a, 400);
  };
  const s = at(t, () => setTimeout(a, 0)), l = t.onAfterGraphConfigured;
  t.onAfterGraphConfigured = function(...d) {
    l?.apply(this, d), a(), r.reconstruction?.syncFromWidgets?.();
  };
  const c = t.onRemoved;
  return t.onRemoved = function(...d) {
    s(), mo(r), e.dispose(), c?.apply(this, d);
  }, e;
}
function fo(t, e) {
  return t?.widgets?.find((r) => r.name === e) || null;
}
const go = [
  "state",
  "extractMode",
  "queuePromptId",
  "result",
  "rawSolve",
  "landmarks",
  "sourceKey"
];
class Oe {
  // `runtime` is the persistent ExtractorRuntime this workbench renders.
  constructor(e) {
    this.runtime = e;
    const r = e.node;
    this.node = r, this.app = X, this.api = R, this.root = Ar(), this.disposed = !1, this.events = new Ue(), this.requests = new ct(), this.diagnostics = new fr(), this.upstreamPreviewActive = !1, this.motionLimits = null, this.refine = new pr({ onRefine: (s) => this.requestRefine(s) }), this.fallbackViewer = new Tr(this.$("fallback-preview"), { api: R }), this.sourceViewer = new wr(this.$("source-video"), {
      onFrame: (s) => this.coordinator.seek(s, "media"),
      onMetadata: ({ frameCount: s }) => this.adoptSourceLength(s),
      onError: (s) => this.dispatch({ type: "SOURCE", source: { playbackError: s } }),
      onMode: () => this.render(),
      fallbackViewer: this.fallbackViewer
    }), this.coordinator = new vr({
      media: this.sourceViewer,
      getViewer: () => this.viewer,
      showDiagnostics: (s) => this.showDiagnostics(s),
      dispatch: (s) => this.dispatch(s),
      setFollow: (s) => this.sourceViewer.setFollow(s),
      frameCount: this.state.frameCount,
      fps: this.sourceViewer.fps,
      loop: !0,
      onPlaybackState: () => this.transport?.render()
    }), this.timeline = new Jr(this.root, {
      onSeek: (s) => this.coordinator.seek(s, "timeline")
    }), this.transport = oo(this.root, {
      coordinator: this.coordinator,
      getState: () => this.state,
      getTrack: () => this.state.trackMode === "raw" ? this.result.raw : this.result.refined,
      on: (s, l, c) => this.events.on(s, l, c)
    }), this.overlay = new so(this.$("tracking-overlay")), this.viewer = null, this.viewerLoad = null, this.reconstruction = new sr({
      root: this.root,
      node: this.node,
      api: R,
      app: X,
      getSource: () => this.state.source?.ref || null,
      onAdopt: (s) => rt(this.node, s),
      // Scene Reconstruction Start / Stop run through the same partial queue as
      // Camera TRACK; the panel no longer owns a job manager.
      onQueue: () => this.startSolve("scene_reconstruct"),
      onCancel: () => this.cancelQueuedRun(),
      on: (s, l, c) => this.events.on(s, l, c)
    });
    const o = this.$("extract-mode-camera"), a = this.$("extract-mode-reconstruct");
    o && this.events.on(o, "click", () => this.setExtractMode("camera_track")), a && this.events.on(a, "click", () => this.setExtractMode("scene_reconstruct")), this.setExtractMode(this.extractMode);
    const n = this.$("clear-cache");
    n && this.events.on(n, "click", () => {
      n.disabled = !0, Promise.resolve().then(() => this.clearCache()).catch((s) => this.dispatch({ type: "FAILED", error: String(s?.message || s) })).finally(() => {
        n.disabled = !1;
      });
    }), this.bindControls(), this.loadMotionLimits(), this.refreshSource(), this.render();
  }
  // -- plumbing ----------------------------------------------------------
  $(e) {
    return this.root.querySelector(`[data-role="${e}"]`);
  }
  // Delegates to the runtime so a headless observer (the compact shell's
  // statechange listener) is notified the same way whether the mutation came
  // from an interactive control here or from a queue event while closed.
  // ExtractorRuntime.dispatch() calls this.render() back via workbench?.render().
  dispatch(e) {
    return this.runtime.dispatch(e);
  }
  async loadMotionLimits() {
    try {
      const e = await this.requests.run(async (r) => {
        const o = await R.fetchApi?.("/majoor/omnicam/motion_profiles", { signal: r });
        return o?.ok ? o.json() : void 0;
      });
      if (e === void 0) return;
      this.motionLimits = e?.profiles?.find((r) => r.id === "generic")?.limits || null, this.disposed || this.render();
    } catch {
    }
  }
  bindControls() {
    this.events.on(this.root, "wheel", He(this.root));
    for (const e of this.root.querySelectorAll("[data-tab]"))
      this.events.on(e, "click", () => this.setViewerMode(e.dataset.tab));
    for (const e of this.root.querySelectorAll("[data-track-mode]"))
      this.events.on(e, "click", () => this.setTrackMode(e.dataset.trackMode));
    for (const e of this.root.querySelectorAll("[data-view]"))
      this.events.on(e, "click", () => this.viewer?.setView(e.dataset.view));
    for (const e of this.root.querySelectorAll("[data-inspection-view]"))
      this.events.on(e, "click", () => {
        const r = this.viewer?.setInspectionView(e.dataset.inspectionView) || "scene";
        for (const o of this.root.querySelectorAll("[data-inspection-view]"))
          o.setAttribute("aria-selected", String(o.dataset.inspectionView === r));
        for (const o of this.root.querySelectorAll("[data-view], [data-act='fit']"))
          o.disabled = r === "camera";
      });
    this.events.on(this.root.querySelector('[data-act="track"]'), "click", () => this.startSolve()), this.events.on(this.root.querySelector('[data-act="stop"]'), "click", () => this.cancelQueuedRun()), this.events.on(this.root.querySelector('[data-act="fit"]'), "click", () => this.viewer?.fit()), this.events.on(this.root.querySelector('[data-act="apply"]'), "click", () => this.applyRefined()), this.events.on(this.root.querySelector('[data-act="reset-refine"]'), "click", () => this.resetRefine()), this.events.on(this.$("scrubber"), "input", (e) => this.coordinator.seek(Number(e.target.value), "input")), this.events.on(this.$("frame"), "change", (e) => this.coordinator.seek(Number(e.target.value), "input")), this.events.on(this.$("follow-solve"), "change", (e) => this.sourceViewer.setFollow(e.target.checked)), this.timeline.wire(
      (e, r, o) => this.events.on(e, r, o),
      () => this.state.frameCount
    ), this.bindRefineControls();
  }
  bindRefineControls() {
    const e = {
      "position-smoothing": "position_smoothing",
      "rotation-smoothing": "rotation_smoothing",
      "horizon-stabilization": "horizon_stabilization",
      "motion-scale": "motion_scale",
      "position-tolerance": "position_tolerance"
    };
    for (const [r, o] of Object.entries(e)) {
      const a = this.$(r);
      this.events.on(a, "input", () => {
        this.refine.update({ [o]: Number(a.value) }), this.renderRefineValues();
      });
    }
    for (const r of ["pitch", "yaw", "roll"]) {
      const o = this.$(`align-${r}`);
      this.events.on(o, "input", () => {
        this.refine.setAlignment({ [r]: Number(o.value) }), this.renderRefineValues();
      });
    }
    this.events.on(this.root.querySelector('[data-act="reset-alignment"]'), "click", () => {
      for (const r of ["pitch", "yaw", "roll"]) {
        const o = this.$(`align-${r}`);
        o && (o.value = "0");
      }
      this.refine.setAlignment({ pitch: 0, yaw: 0, roll: 0 }), this.renderRefineValues();
    }), this.events.on(this.root.querySelector('[data-act="estimate-up"]'), "click", () => this.estimateUp()), this.events.on(
      this.root.querySelector('[data-act="set-in"]'),
      "click",
      () => this.setTrim("trim-start", "trim_start_frame")
    ), this.events.on(
      this.root.querySelector('[data-act="set-out"]'),
      "click",
      () => this.setTrim("trim-end", "trim_end_frame")
    ), this.events.on(this.root.querySelector('[data-act="reset-trim"]'), "click", () => {
      for (const r of ["trim-start", "trim-end"]) {
        const o = this.$(r);
        o && (o.value = "0");
      }
      this.refine.update({ trim_start_frame: 0, trim_end_frame: 0 });
    });
    for (const [r, o] of [["trim-start", "trim_start_frame"], ["trim-end", "trim_end_frame"]]) {
      const a = this.$(r);
      this.events.on(a, "change", () => this.refine.update({ [o]: Math.max(0, Number(a.value) || 0) }));
    }
    for (const [r, o] of [["normalize-origin", "normalize_origin"], ["simplify-keys", "simplify_keys"]]) {
      const a = this.$(r);
      this.events.on(a, "change", () => this.refine.update({ [o]: !!a.checked }));
    }
  }
  // -- source ------------------------------------------------------------
  refreshSource() {
    const e = $r(this);
    return this.reconstruction && e && this.reconstruction.setSource(e.ref || e), e;
  }
  /**
   * Ask the server what this footage is, before anything is solved.
   *
   * Without it the panel knows a filename and nothing else: no rate, no frame
   * count, so the scrubber has no range and the strip has nothing to say.
   */
  async describeSource(e) {
    return Ae(this, e);
  }
  /** Give the transport a real range, from the footage rather than a solve. */
  adoptSourceLength(e) {
    return oe(this, e);
  }
  // -- solve control -----------------------------------------------------
  /**
   * Delete every cached reconstruction from disk and forget this node's own
   * cached results, in both modes: the camera-track scene/fingerprint/source
   * widgets (result-cache.js) and the reconstruction panel's job state.
   */
  async clearCache() {
    return _t(this);
  }
  /** TRACK / Reconstruct Start -> a partial ComfyUI execution. See queue/ui-bridge.js. */
  startSolve(e = "camera_track") {
    return cr(this, e);
  }
  /** STOP -> cancel this panel's ComfyUI job. Idempotent. */
  cancelQueuedRun() {
    return ur(this);
  }
  syncPanelToNodeWidgets() {
    return lr(this);
  }
  prepareForQueuedRun() {
    return dr(this);
  }
  /**
   * Adopt a solved track. Canonical state/cache handling lives on
   * ExtractorRuntime now (so it survives this workbench closing); the
   * runtime pushes the result into this workbench's 3D viewer itself when
   * one is attached (attachWorkbench/pushTracksToViewer), so this is a plain
   * delegation kept for existing call sites (e.g. clear-cache tests).
   */
  acceptSolvedResult(e) {
    return this.runtime.acceptSolvedResult(e);
  }
  /**
   * Re-derive the refined track from the raw solve when a cleanup slider moves.
   *
   * No queue, no re-solve: POST the raw solve + settings to the bounded refine
   * route and swap the result in. A no-op until a solve has produced a raw
   * solve this session (after a reload, press TRACK to refine again).
   */
  async requestRefine(e) {
    if (!this.rawSolve || this.state.solveState !== "COMPLETED") return null;
    try {
      const r = await Ot(this.api, this.rawSolve, e), o = r?.refined_track;
      if (!o?.keyframes?.length) return null;
      this.result = { ...this.result, refined: o };
      const a = String(r.fingerprint || "");
      return this.dispatch({ type: "REFINED", fingerprint: a }), this.pushTracksToViewer(), ee(this.node, { motionScene: Z(o), fingerprint: a }), r;
    } catch (r) {
      return console.warn("[OmniCam] live refine failed", r), this.setStatus?.(String(r?.message || r)), null;
    }
  }
  /**
   * Level the world from the solve's own average up vector.
   *
   * Deliberately a button rather than something applied silently: a shot that
   * was genuinely filmed tilted is indistinguishable from a tilted
   * reconstruction, and only the user knows which they shot.
   */
  async estimateUp() {
    this.refine.requestEstimatedUp();
    const e = await this.refine.flush(), r = e?.resolved_alignment;
    if (!r) return null;
    const [o, a, n, s] = r.map(Number), l = (p) => Math.round(p * (180 / Math.PI) * 10) / 10, c = l(Math.atan2(2 * (s * o + a * n), 1 - 2 * (o * o + a * a))), d = l(Math.atan2(2 * (s * n + o * a), 1 - 2 * (a * a + n * n)));
    for (const [p, h] of [["pitch", c], ["yaw", 0], ["roll", d]]) {
      const u = this.$(`align-${p}`);
      u && (u.value = String(h));
    }
    return this.refine.alignment = { pitch: c, yaw: 0, roll: d }, this.renderRefineValues(), e;
  }
  resetRefine() {
    this.refine.reset();
    for (const [e, r] of [
      ["position-smoothing", 0.15],
      ["rotation-smoothing", 0.1],
      ["horizon-stabilization", 0],
      ["motion-scale", 1],
      ["position-tolerance", 0.01],
      ["align-pitch", 0],
      ["align-yaw", 0],
      ["align-roll", 0]
    ]) {
      const o = this.$(e);
      o && (o.value = String(r));
    }
    this.renderRefineValues();
  }
  setTrim(e, r) {
    const o = this.$(e);
    o && (o.value = String(this.state.frame)), this.refine.update({ [r]: this.state.frame });
  }
  applyRefined() {
    try {
      const { fingerprint: e } = xr(this.node, {
        track: this.result.refined,
        state: this.state.solveState
      });
      this.dispatch({ type: "APPLIED", fingerprint: e });
    } catch (e) {
      const r = e instanceof I ? e.message : String(e?.message || e);
      this.dispatch({ type: "FAILED", error: r });
    }
  }
  // -- viewer ------------------------------------------------------------
  ensureViewer() {
    return this.viewer || this.disposed ? Promise.resolve(this.viewer) : (this.viewerLoad ||= ho(this), this.viewerLoad);
  }
  pushTracksToViewer() {
    this.viewer && (this.viewer.setRawTrack(this.result.raw), this.viewer.setRefinedTrack(this.result.refined), this.viewer.setLandmarks(this.landmarks), this.viewer.setMode(this.state.trackMode), this.coordinator.seek(this.state.frame, "sync"));
  }
  async setViewerMode(e) {
    this.dispatch({ type: "VIEWER_MODE", mode: e }), e !== "source" && (await this.ensureViewer(), !this.disposed && (this.viewer?.resize(), this.viewer?.fit()));
  }
  setTrackMode(e) {
    this.dispatch({ type: "TRACK_MODE", mode: e }), this.viewer?.setMode(e);
  }
  showDiagnostics(e) {
    const r = this.diagnostics.get(e);
    r ? this.overlay.setDiagnostics(r) : this.overlay.clear();
  }
  // -- rendering ---------------------------------------------------------
  render() {
    const e = this.$("solve-status");
    e && (e.dataset.tone = yt(this.state.solveState), this.$("solve-status-text").textContent = wt(this.state));
    const r = this.$("source-strip");
    r && (r.dataset.available = String(!!this.state.source.available), this.$("source-label").textContent = It(this.state.source));
    const o = xt(this.state);
    for (const [v, S] of Object.entries({
      track: o.track,
      stop: o.stop,
      apply: o.apply
    })) {
      const k = this.root.querySelector(`[data-act="${v}"]`);
      k && (k.disabled = !S);
    }
    this.$("solve-detail").textContent = kt(this.state), this.$("solve-percent").textContent = `${Math.round(this.state.progress * 100)}%`, this.$("progress-bar").style.width = `${Math.round(this.state.progress * 100)}%`;
    const a = this.$("solve-error");
    a.hidden = !this.state.error, a.textContent = this.state.error || "";
    const n = St(this.state), s = this.$("applied-state");
    s.dataset.state = n, s.textContent = C(n);
    const l = this.root.querySelector('[data-step="source"]'), c = this.root.querySelector('[data-step="track"]'), d = this.root.querySelector('[data-step="solve"]'), p = this.root.querySelector('[data-step="refine"]'), h = this.root.querySelector('[data-step="output"]');
    if (l && c && d && p && h) {
      const v = !!this.state.source?.available;
      l.dataset.state = v ? "completed" : "active";
      const S = this.state.solveState === "TRACKING", k = this.state.solveState === "SOLVING", E = this.state.solveState === "FAILED", $ = this.state.solveState === "COMPLETED";
      c.dataset.state = S ? "active" : $ || k || this.rawSolve ? "completed" : E && !this.rawSolve ? "error" : "pending", d.dataset.state = k ? "active" : $ ? "completed" : E && this.rawSolve ? "error" : "pending";
      const ne = n === "APPLIED";
      p.dataset.state = ne ? "completed" : $ ? "active" : "pending", h.dataset.state = ne ? "completed" : "pending";
    }
    for (const v of this.root.querySelectorAll("[data-tab]"))
      v.setAttribute("aria-selected", String(v.dataset.tab === this.state.viewerMode));
    for (const v of this.root.querySelectorAll("[data-track-mode]"))
      v.setAttribute("aria-selected", String(v.dataset.trackMode === this.state.trackMode));
    const u = this.state.viewerMode, g = u === "source", m = u === "track3d", f = this.$("stage");
    f && (f.dataset.mode = u), dt(this, g), this.$("tracking-overlay").hidden = !0, this.$("track-canvas").hidden = !m, this.root.querySelector('[data-role="views"]').hidden = !m;
    const y = this.$("scrubber");
    y && (y.max = String(Math.max(0, this.state.frameCount - 1)));
    const x = this.$("frame");
    x && (x.max = String(Math.max(0, this.state.frameCount - 1)));
    const N = this.$("frame-total");
    N && (N.textContent = `/ ${Math.max(0, this.state.frameCount - 1)}`);
    const b = this.$("extractor-fps");
    b && (b.textContent = String(this.sourceViewer.fps || 24)), lo(this.$("anomalies"), this.state.anomalies, {
      actions: this.refine.settings.spike_actions,
      onFrame: (v) => this.coordinator.seek(v, "anomaly"),
      onAction: (v, S) => {
        const k = Number(v.start_frame ?? v.frame) || 0, E = Math.max(k, Number(v.end_frame ?? v.frame) || k);
        for (let $ = k; $ <= E; $ += 1) this.refine.setSpikeAction($, S);
        this.render();
      }
    }), this.renderTimeline(), this.transport.render(), be(this), ve(this);
    const w = this.$("stage-notice");
    if (w) {
      const v = this.state.source.playbackError || (this.upstreamPreviewActive ? i("Preview only -- connect Load Video, or run the graph once, to track this source.") : "");
      w.hidden = !v || !g, w.textContent = v;
    }
  }
  /**
   * The read-only solved camera channels, aligned to the source frame clock.
   */
  renderTimeline() {
    const e = this.state.trackMode === "raw" ? this.result.raw : this.result.refined;
    return this.currentHealth = Vr(e, this.motionLimits), this.timeline.render({
      track: e,
      health: this.currentHealth,
      quality: this.state.quality,
      anomalies: this.state.anomalies,
      frame: this.state.frame,
      frameCount: this.state.frameCount
    });
  }
  renderFrameReadouts() {
    return be(this);
  }
  /** Keep the read-only solve sheet on the exact same frame axis as playback. */
  renderExtractorRuler() {
    ve(this);
  }
  renderRefineValues() {
    for (const e of [
      "position-smoothing",
      "rotation-smoothing",
      "horizon-stabilization",
      "motion-scale",
      "position-tolerance",
      "align-pitch",
      "align-yaw",
      "align-roll"
    ]) {
      const r = this.$(e), o = this.$(`${e}-out`);
      r && o && (o.textContent = r.value);
    }
  }
  // -- lifecycle ---------------------------------------------------------
  // The runtime already restored the cache at construction; kept as a thin
  // delegation for any external caller (tests) still simulating an execution
  // through the workbench directly.
  executed(e) {
    return this.runtime.executed(e);
  }
  setExtractMode(e) {
    this.extractMode = e;
    const r = e === "scene_reconstruct", o = this.$("reconstruction-panel"), a = this.$("camera-track-body");
    o && o.toggleAttribute("hidden", !r), a && a.toggleAttribute("hidden", r);
    const n = this.$("extract-mode-camera");
    n && (n.setAttribute("aria-selected", r ? "false" : "true"), n.classList.toggle("active", !r));
    const s = this.$("extract-mode-reconstruct");
    if (s && (s.setAttribute("aria-selected", r ? "true" : "false"), s.classList.toggle("active", r)), r && this.reconstruction) {
      const c = this.state.source?.ref || this.state.source;
      c && this.reconstruction.setSource(c), this.reconstruction.openPreview();
    }
    const l = fo(this.node, "extract_mode");
    l && l.value !== e && (l.value = e, this.node.setDirtyCanvas?.(!0, !0)), F(this.node);
  }
  // Visual/media disposal only. A queued solve outlives this workbench --
  // closing it must not cancel the job (migration plan Task 13); only true
  // node removal (ExtractorRuntime.dispose()) does that.
  dispose() {
    this.reconstruction?.dispose(), this.disposed = !0, je(), this.requests.dispose(), this.refine.dispose(), this.coordinator.dispose(), this.sourceViewer.dispose(), this.overlay.dispose(), this.diagnostics.dispose(), this.viewer?.dispose(), this.viewer = null, this.viewerLoad = null, this.events.dispose();
  }
}
for (const t of go)
  Object.defineProperty(Oe.prototype, t, {
    configurable: !0,
    enumerable: !0,
    get() {
      return this.runtime[t];
    },
    set(e) {
      this.runtime[t] = e;
    }
  });
export {
  Oe as ExtractorUI,
  _o as attachExtractor,
  mo as closeExtractorWorkbench,
  po as openExtractorWorkbench
};
