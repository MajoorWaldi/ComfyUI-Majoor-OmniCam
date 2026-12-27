import { app as $n } from "../../scripts/app.js";
import { api as lt } from "../../scripts/api.js";
import { s as Te, a as le, c as xn, b as Me, d as Ve, n as ze, e as ie, m as je, f as _n, g as oe, h as dt, i as At, j as Bn, l as jt, k as Dt, I as We, D as Fn, r as zn, p as Wn, t as Hn, o as Vn, q as Kn, w as Jn, u as Lt, v as Gn, x as Yn, y as O, T as F } from "./chunk-Bm_76-Qn.js";
import { a as qn, n as Xn, H as Ut, O as Qn, o as Zn, w as er } from "./chunk-eDH1quSt.js";
import { s as tr, U as m } from "./chunk-Bp4o9iRh.js";
import { e as Pt, d as nr } from "./chunk-qUgRWU3j.js";
class rr {
  constructor({ capture: e, restore: n, limit: r = 100 }) {
    this.capture = e, this.restore = n, this.limit = r, this.undoStack = [], this.redoStack = [], this.restoring = !1, this.transaction = null;
  }
  checkpoint(e = "Edit") {
    if (this.restoring) return;
    if (this.transaction) return this.commitTransaction();
    const n = this.capture();
    this.undoStack.at(-1)?.snapshot !== n && (this.undoStack.push({ label: e, snapshot: n }), this.undoStack.length > this.limit && this.undoStack.shift(), this.redoStack.length = 0);
  }
  beginTransaction(e = "Edit") {
    return this.restoring || this.transaction ? !1 : (this.transaction = { label: e, snapshot: this.capture(), redoStack: this.redoStack.slice() }, !0);
  }
  commitTransaction() {
    const e = this.transaction;
    return e ? (this.transaction = null, e.snapshot === this.capture() ? (this.redoStack = e.redoStack, null) : (this.undoStack.at(-1)?.snapshot !== e.snapshot && this.undoStack.push({ label: e.label, snapshot: e.snapshot }), this.undoStack.length > this.limit && this.undoStack.shift(), this.redoStack.length = 0, e.label)) : null;
  }
  cancelTransaction() {
    const e = this.transaction;
    if (!e) return null;
    this.transaction = null, this.redoStack = e.redoStack, this.restoring = !0;
    try {
      this.restore(e.snapshot);
    } finally {
      this.restoring = !1;
    }
    return e.label;
  }
  undo() {
    if (this.transaction && this.cancelTransaction(), !this.undoStack.length) return null;
    const e = this.undoStack.pop();
    this.redoStack.push({ label: e.label, snapshot: this.capture() }), this.restoring = !0;
    try {
      this.restore(e.snapshot);
    } finally {
      this.restoring = !1;
    }
    return e.label;
  }
  redo() {
    if (this.transaction && this.cancelTransaction(), !this.redoStack.length) return null;
    const e = this.redoStack.pop();
    this.undoStack.push({ label: e.label, snapshot: this.capture() }), this.restoring = !0;
    try {
      this.restore(e.snapshot);
    } finally {
      this.restoring = !1;
    }
    return e.label;
  }
  clear() {
    this.undoStack.length = 0, this.redoStack.length = 0, this.transaction = null;
  }
  get canUndo() {
    return this.undoStack.length > 0;
  }
  get canRedo() {
    return this.redoStack.length > 0;
  }
}
function te(t, e) {
  return t.widgets?.find((n) => n.name === e) ?? null;
}
class sr extends EventTarget {
  constructor(e, { app: n, api: r } = {}) {
    super(), this.app = n, this.api = r, this.node = e, this.disposed = !1, this.workbench = null, this.pendingUiDirtyMask = 0, this.serializeScheduled = !1, this.serializeFrame = null, this.directorApi = null, this.agentBridge = null, this.workbenchGeneration = 0, this.pendingUpstreamResync = !1, this.stateWidget = te(e, "state_json"), this.recordingWidget = te(e, "recording_path"), this.cardWidget = te(e, "card_asset"), this.widthWidget = te(e, "width"), this.heightWidget = te(e, "height"), this.fpsWidget = te(e, "fps"), this.durationWidget = te(e, "duration_seconds"), this.modeWidget = te(e, "render_mode");
    let s = null;
    try {
      s = JSON.parse(this.stateWidget?.value || "{}");
    } catch {
    }
    this.state = Te(s), this.sceneBaseline = this.stateWidget?.value || JSON.stringify(this.state), this.sceneName = this.state.metadata?.scene_name || "", this.frame = 0, this.camera = le(this.state, 0), this.directorRevision = 0, this.renderRevision = 0, this.previewDataUrl = null, this.previewVideoUrl = null, this.history = new rr({
      capture: () => this.workbench?.captureHistorySnapshot?.() ?? JSON.stringify({ state: this.state, frame: this.frame }),
      restore: (i) => {
        if (this.workbench) return this.workbench.restoreHistorySnapshot(i);
        const o = JSON.parse(i);
        this.state = Te(o.state), this.frame = xn(o.frame, 0, this.state.duration_frames - 1), this.camera = le(this.state, this.frame);
      }
    });
  }
  /** Small summary for the compact node shell; never a second source of truth. */
  getSnapshot() {
    const e = this.state;
    return {
      sceneName: this.sceneName || e.metadata?.scene_name || "",
      fps: e.fps,
      durationSeconds: e.fps ? e.duration_frames / e.fps : 0,
      width: e.width,
      height: e.height,
      cameraCount: e.cameras?.length ?? 0,
      objectCount: e.objects?.length ?? 0,
      previewDataUrl: this.previewDataUrl,
      isDirty: this.isDirty
    };
  }
  /**
   * True once the serialized state_json widget has drifted from
   * sceneBaseline -- the same "last saved or opened" snapshot scene-library.js
   * already maintains for Reset Scene (New/Open/Save/Reset all refresh it).
   * Widget value lags a live edit by at most one RAF (scheduleSerialize), so
   * this is accurate to within a frame, never a second source of truth.
   */
  get isDirty() {
    return this.stateWidget ? (this.stateWidget.value ?? "") !== (this.sceneBaseline ?? "") : !1;
  }
  /** Immediate, synchronous widget flush -- reuses the existing headless-safe serializer. */
  flushToWidgets({ immediate: e = !1 } = {}) {
    e && (cancelAnimationFrame(this.serializeFrame), this.serializeScheduled = !1), tr(this);
  }
  /** Synchronous immediate flush -- what director-api's `ui.serialize?.()` call expects after a committed transaction. */
  serialize() {
    this.flushToWidgets({ immediate: !0 });
  }
  /** RAF-batched flush; ports the throttling OmniCamDirectorUI already relied on. */
  scheduleSerialize(e = "state") {
    this.serializeScheduled || (this.serializeScheduled = !0, this.serializeFrame = requestAnimationFrame(() => {
      this.serializeScheduled = !1, this.disposed || this.flushToWidgets(), this.dispatchEvent(new CustomEvent("statechange", { detail: { reason: e, revision: this.directorRevision } }));
    }));
  }
  /**
   * The state-only half of state-sync.js's restoreFromWidgets(): re-parses
   * state_json and re-samples the camera, without any of the DOM/asset/
   * history reconciliation that function also does. Used by director/shell.js
   * when a graph configure/reconfigure lands while no workbench is attached;
   * the workbench runs the full DOM-aware restore instead when one is open.
   */
  restoreFromWidgetsHeadless() {
    let e = null;
    try {
      e = JSON.parse(this.stateWidget?.value || "{}");
    } catch {
    }
    this.state = Te(e), this.camera = le(this.state, Math.min(this.frame, this.state.duration_frames - 1)), this.sceneBaseline = this.stateWidget?.value ?? this.sceneBaseline, this.sceneName = this.state.metadata?.scene_name || "", qn(this.node), this.dispatchEvent(new CustomEvent("upstreamchange", { detail: { reason: "restore" } }));
  }
  /** Apply a state mutation headlessly, whether or not a workbench is open. */
  mutate(e, { reason: n = "mutation", dirty: r = 0 } = {}) {
    e(this.state), this.scheduleSerialize(n), r && this.requestUiUpdate(r, n);
  }
  replaceState(e, { reason: n = "replace" } = {}) {
    this.state = Te(e), this.sceneName = this.state.metadata?.scene_name || "", this.scheduleSerialize(n), this.dispatchEvent(new CustomEvent("upstreamchange", { detail: { reason: n } }));
  }
  attachWorkbench(e) {
    this.workbench = e, this.dispatchEvent(new CustomEvent("workbenchchange", { detail: { attached: !0 } }));
  }
  detachWorkbench(e) {
    this.workbench === e && (this.workbench = null, this.dispatchEvent(new CustomEvent("workbenchchange", { detail: { attached: !1 } })));
  }
  /** No-op with no open workbench; the next open renders current canonical state from scratch. */
  requestUiUpdate(e, n) {
    this.pendingUiDirtyMask |= e, this.workbench?.requestUiUpdate?.(e, n);
  }
  /**
   * Forwards to the open workbench's undo-history checkpoint when one is
   * attached; a no-op headlessly. director-api transactions call this
   * unconditionally (`ui.checkpoint?.()`) so a committed edit is still one
   * undo step while the workbench is open, exactly as before this migration.
   */
  checkpoint(e) {
    this.workbench?.checkpoint?.(e);
  }
  setStatus(e) {
    this.status = e, this.dispatchEvent(new CustomEvent("statuschange", { detail: { status: e } })), this.workbench?.setStatus?.(e);
  }
  /** Forwards asset/media disposal to the open workbench; a no-op headlessly (deferred until next open). */
  removeObjectResources(e) {
    this.workbench?.removeObjectResources?.(e);
  }
  /** Forwards asset resource reconciliation to the open workbench; a no-op headlessly. */
  async restoreAssets() {
    return this.workbench?.restoreAssets?.();
  }
  dispose() {
    this.disposed || (this.disposed = !0, cancelAnimationFrame(this.serializeFrame), this.workbench = null);
  }
}
const q = 1, $t = 50, z = 120, ue = 160, ir = Object.freeze(["perspective", "orthographic"]), g = Object.freeze({
  ASSET_INSTANTIATE: "asset.instantiate",
  CAMERA_CREATE: "camera.create",
  CAMERA_DUPLICATE: "camera.duplicate",
  CAMERA_DELETE: "camera.delete",
  CAMERA_RENAME: "camera.rename",
  CAMERA_SET_ACTIVE: "camera.set_active",
  CAMERA_SET_LOCKED: "camera.set_locked",
  CAMERA_SET_PLAYBLAST: "camera.set_playblast",
  CAMERA_TRANSFORM: "camera.transform",
  CAMERA_LOOK_AT: "camera.look_at",
  CAMERA_FRAME_SHOT: "camera.frame_shot",
  CAMERA_FOLLOW: "camera.follow",
  CAMERA_PATH_TRANSFORM_KEYS: "camera.path.transform_keys",
  CAMERA_PATH_INSERT_KEY: "camera.path.insert_key",
  CAMERA_PATH_DELETE_KEYS: "camera.path.delete_keys",
  CAMERA_PATH_REDISTRIBUTE_TIMING: "camera.path.redistribute_timing",
  CAMERA_PATH_APPLY_PRESET: "camera.path.apply_preset",
  OBJECT_CREATE: "object.create",
  OBJECT_DUPLICATE: "object.duplicate",
  OBJECT_DELETE: "object.delete",
  OBJECT_RENAME: "object.rename",
  OBJECT_SET_PARENT: "object.set_parent",
  OBJECT_TRANSFORM: "object.transform",
  OBJECT_SET_ENABLED: "object.set_enabled",
  OBJECT_SET_LOCKED: "object.set_locked",
  OBJECT_SET_TAGS: "object.set_tags",
  OBJECT_SET_ANNOTATION: "object.set_annotation",
  OBJECT_PERFORM: "object.perform",
  CHARACTER_SET_POSE: "character.set_pose",
  CHARACTER_SET_JOINT_ROTATION: "character.set_joint_rotation",
  CHARACTER_SET_MOTION: "character.set_motion",
  CHARACTER_CLEAR_MOTION: "character.clear_motion",
  KEYFRAME_UPSERT: "keyframe.upsert",
  KEYFRAME_REMOVE: "keyframe.remove",
  KEYFRAME_SET_INTERPOLATION: "keyframe.set_interpolation",
  TIMELINE_SET_RANGE: "timeline.set_range",
  TIMELINE_SET_DURATION: "timeline.set_duration",
  CUT_UPSERT: "cut.upsert",
  CUT_REMOVE: "cut.remove",
  CUT_SET_CAMERA: "cut.set_camera"
}), gn = Object.freeze(Object.values(g)), D = Object.freeze({
  SCENE_GET: "scene.get",
  SCENE_SUMMARY: "scene.summary",
  ASSET_LIST: "asset.list",
  ASSET_GET: "asset.get",
  CAMERA_GET: "camera.get",
  CAMERA_LIST: "camera.list",
  TIMELINE_GET: "timeline.get",
  SELECTION_GET: "selection.get",
  HEALTH_GET: "health.get",
  CHARACTER_GET_RIG: "character.get_rig",
  CHARACTER_GET_POSE: "character.get_pose",
  CHARACTER_LIST: "character.list",
  OBJECT_LIST: "object.list",
  OBJECT_GET: "object.get",
  OBJECT_SEARCH: "object.search",
  SHOT_LIST: "shot.list",
  KEYFRAME_LIST: "keyframe.list"
}), or = Object.freeze(Object.values(D));
class u extends Error {
  constructor(e, n, r = null, s = null) {
    super(n), this.name = "DirectorApiError", this.code = e, this.operationIndex = r, this.details = s;
  }
}
const ar = /* @__PURE__ */ new Set(["good", "warning", "bad", "unknown"]);
function cr(t, e) {
  const n = Math.max(0, Math.floor(Number(e) || 0)), r = Array.from({ length: n }, (i, o) => ({ frame: o, state: "unknown", score: null })), s = t?.solve_health_v1;
  if (!s || !Array.isArray(s.frames)) return r;
  for (const i of s.frames) {
    const o = Number(i?.frame);
    if (!Number.isInteger(o) || o < 0 || o >= r.length) continue;
    const a = ar.has(i?.state) ? i.state : "unknown", c = i?.score;
    let d = null;
    if (c != null) {
      const l = Number(c);
      d = Number.isFinite(l) ? Math.max(0, Math.min(1, l)) : null;
    }
    r[o] = { frame: o, state: a, score: d };
  }
  return r;
}
const lr = 25, xt = 100;
function pe(t, e) {
  const n = t?.offset === void 0 ? 0 : Number(t.offset), r = t?.limit === void 0 ? lr : Number(t.limit);
  if (!Number.isInteger(n) || n < 0)
    throw new u(
      "BAD_QUERY",
      "offset must be a non-negative integer"
    );
  if (!Number.isInteger(r) || r < 1 || r > xt)
    throw new u(
      "BAD_QUERY",
      `limit must be between 1 and ${xt}`
    );
  return {
    offset: n,
    limit: r,
    end: Math.min(e, n + r)
  };
}
function nt(t) {
  return {
    id: t.id,
    name: t.name || t.id,
    type: t.type || null,
    asset_id: t.asset_id || null,
    asset_kind: t.asset_kind || null,
    tags: Array.isArray(t.tags) ? [...t.tags] : [],
    enabled: t.enabled !== !1,
    locked: !!t.locked,
    parent_id: t.parent_id || null,
    position: Array.isArray(t.position) ? [...t.position] : [0, 0, 0]
  };
}
function dr(t) {
  return {
    id: t.id,
    name: t.name || t.id,
    color: t.color || null,
    locked: !!t.locked,
    muted: !!t.muted,
    solo: !!t.solo,
    target_object_id: t.target_object_id || null,
    keyframe_count: Array.isArray(t.keyframes) ? t.keyframes.length : 0
  };
}
function ne(t) {
  return typeof structuredClone == "function" ? structuredClone(t) : JSON.parse(JSON.stringify(t));
}
function fr(t) {
  return Number.isInteger(t.directorRevision) ? Math.max(0, t.directorRevision) : 0;
}
function U(t, e) {
  return {
    ...e,
    revision: fr(t)
  };
}
function hr(t, e) {
  const n = t.state || {};
  switch (e?.type) {
    case D.SCENE_GET:
      return U(t, {
        version: 1,
        type: e.type,
        scene: ne({
          duration_frames: n.duration_frames,
          fps: n.fps,
          width: n.width,
          height: n.height,
          cameras: n.cameras || [],
          active_camera_id: n.active_camera_id,
          objects: n.objects || [],
          cuts: n.sequence?.cuts || n.cuts || [],
          motion_layers: n.motion_layers || [],
          metadata: n.metadata || {}
        })
      });
    case D.SCENE_SUMMARY: {
      const r = n.objects || [], s = n.sequence?.cuts || n.cuts || [];
      return U(t, {
        version: 1,
        type: e.type,
        summary: {
          duration_frames: n.duration_frames,
          fps: n.fps,
          width: n.width,
          height: n.height,
          camera_count: (n.cameras || []).length,
          object_count: r.length,
          character_count: r.filter((i) => i.asset_kind === "character").length,
          shot_count: s.length,
          motion_layer_count: (n.motion_layers || []).length,
          active_camera_id: n.active_camera_id || null,
          playblast_camera_id: n.playblast_camera_id || null
        }
      });
    }
    case D.CAMERA_GET: {
      const r = e.cameraId || n.active_camera_id, s = (n.cameras || []).find((i) => i.id === r);
      if (!s) throw new u("UNKNOWN_CAMERA", `Unknown camera: ${r}`);
      return U(t, { version: 1, type: e.type, camera: ne(s) });
    }
    case D.CAMERA_LIST: {
      const r = n.cameras || [], { offset: s, limit: i, end: o } = pe(e, r.length);
      return U(t, {
        version: 1,
        type: e.type,
        items: r.slice(s, o).map(dr),
        total: r.length,
        offset: s,
        limit: i
      });
    }
    case D.TIMELINE_GET:
      return U(t, {
        version: 1,
        type: e.type,
        timeline: ne({
          frame: t.frame ?? 0,
          duration_frames: n.duration_frames,
          fps: n.fps,
          playback_range: Array.isArray(n.playback_range) ? n.playback_range : null
        })
      });
    case D.SELECTION_GET:
      return U(t, {
        version: 1,
        type: e.type,
        selection: {
          entity: t.selectedEntity ?? null,
          objectId: t.selectedObjectId ?? null,
          objectIds: [...t.selectedObjectIds || []],
          keyFrame: t.selectedKeyFrame ?? null
        }
      });
    case D.HEALTH_GET:
      return U(t, {
        version: 1,
        type: e.type,
        frames: cr(n.metadata, n.duration_frames)
      });
    case D.ASSET_LIST: {
      const r = e.kind ? String(e.kind) : null, s = (n.objects || []).filter((i) => i.asset_id && (!r || i.asset_kind === r)).map((i) => ({
        objectId: i.id,
        name: i.name || i.id,
        asset_id: i.asset_id,
        asset_kind: i.asset_kind || null,
        tags: Array.isArray(i.tags) ? [...i.tags] : [],
        position: Array.isArray(i.position) ? [...i.position] : [0, 0, 0],
        is_character: i.asset_kind === "character",
        has_motion: !!i.character?.motion
      }));
      return U(t, { version: 1, type: e.type, items: ne(s), total: s.length });
    }
    case D.ASSET_GET: {
      const r = (n.objects || []).find((s) => s.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      return U(t, {
        version: 1,
        type: e.type,
        asset: ne({
          objectId: r.id,
          name: r.name || r.id,
          type: r.type,
          asset: r.asset || null,
          asset_id: r.asset_id || null,
          asset_kind: r.asset_kind || null,
          tags: Array.isArray(r.tags) ? r.tags : [],
          annotation: r.annotation || null,
          character: r.character || null,
          position: r.position || [0, 0, 0],
          rotation: r.rotation || [0, 0, 0],
          size: r.size || [1, 1, 1]
        })
      });
    }
    case D.CHARACTER_GET_RIG: {
      const r = (n.objects || []).find((i) => i.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      const s = r.character || null;
      return U(t, {
        version: 1,
        type: e.type,
        rig: ne({
          objectId: r.id,
          asset_id: r.asset_id || null,
          asset_kind: r.asset_kind || null,
          is_character: r.asset_kind === "character",
          rig_profile: s?.rig_profile || null,
          pose_preset: s?.pose?.preset_id || null,
          has_motion: !!s?.motion
        })
      });
    }
    case D.CHARACTER_GET_POSE: {
      const r = (n.objects || []).find((i) => i.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      const s = r.character?.pose || {};
      return U(t, {
        version: 1,
        type: e.type,
        pose: ne({
          objectId: r.id,
          preset_id: s.preset_id || "neutral",
          root_offset: Array.isArray(s.root_offset) ? s.root_offset : [0, 0, 0],
          joints: s.joints || {},
          has_motion: !!r.character?.motion
        })
      });
    }
    case D.OBJECT_LIST: {
      const r = n.objects || [], { offset: s, limit: i, end: o } = pe(e, r.length);
      return U(t, {
        version: 1,
        type: e.type,
        items: r.slice(s, o).map(nt),
        total: r.length,
        offset: s,
        limit: i
      });
    }
    case D.OBJECT_GET: {
      const r = (n.objects || []).find((s) => s.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      return U(t, {
        version: 1,
        type: e.type,
        object: ne({
          id: r.id,
          name: r.name || r.id,
          type: r.type,
          asset: r.asset || null,
          asset_id: r.asset_id || null,
          asset_kind: r.asset_kind || null,
          tags: Array.isArray(r.tags) ? r.tags : [],
          enabled: r.enabled !== !1,
          locked: !!r.locked,
          parent_id: r.parent_id || null,
          annotation: r.annotation || null,
          character: r.character || null,
          position: r.position || [0, 0, 0],
          rotation: r.rotation || [0, 0, 0],
          size: r.size || [1, 1, 1]
        })
      });
    }
    case D.OBJECT_SEARCH: {
      const r = String(e.text || "").trim().toLowerCase(), s = Array.isArray(e.tags) ? e.tags.map((p) => String(p).toLowerCase()) : [], i = e.asset_kind !== void 0 ? e.asset_kind : null, o = e.type_ !== void 0 ? e.type_ : e.objectType !== void 0 ? e.objectType : null, a = typeof e.enabled == "boolean" ? e.enabled : null, c = (p) => {
        if (r && ![p.id, p.name || "", ...Array.isArray(p.tags) ? p.tags : []].map((_) => String(_).toLowerCase()).some((_) => _.includes(r)))
          return !1;
        if (s.length) {
          const b = (Array.isArray(p.tags) ? p.tags : []).map((_) => String(_).toLowerCase());
          if (!s.every((_) => b.includes(_))) return !1;
        }
        return !(i !== null && p.asset_kind !== i || o !== null && p.type !== o || a !== null && p.enabled !== !1 !== a);
      }, d = (n.objects || []).filter(c), { offset: l, limit: f, end: h } = pe(e, d.length);
      return U(t, {
        version: 1,
        type: e.type,
        items: d.slice(l, h).map(nt),
        total: d.length,
        offset: l,
        limit: f
      });
    }
    case D.CHARACTER_LIST: {
      const r = (n.objects || []).filter((a) => a.asset_kind === "character"), { offset: s, limit: i, end: o } = pe(e, r.length);
      return U(t, {
        version: 1,
        type: e.type,
        items: r.slice(s, o).map((a) => ({
          ...nt(a),
          has_motion: !!a.character?.motion,
          pose_preset: a.character?.pose?.preset_id || null
        })),
        total: r.length,
        offset: s,
        limit: i
      });
    }
    case D.SHOT_LIST: {
      const r = n.sequence?.cuts || n.cuts || [], s = Math.max(0, (n.duration_frames || 1) - 1), i = r.map((d, l) => ({
        index: l,
        start: d.start,
        end: l + 1 < r.length ? r[l + 1].start - 1 : s,
        camera_id: d.camera_id
      })), { offset: o, limit: a, end: c } = pe(e, i.length);
      return U(t, {
        version: 1,
        type: e.type,
        items: i.slice(o, c),
        total: i.length,
        offset: o,
        limit: a
      });
    }
    case D.KEYFRAME_LIST: {
      const r = e.cameraId || n.active_camera_id, s = (n.cameras || []).find((d) => d.id === r);
      if (!s) throw new u("UNKNOWN_CAMERA", `Unknown camera: ${r}`);
      const i = s.keyframes || [], { offset: o, limit: a, end: c } = pe(e, i.length);
      return U(t, {
        version: 1,
        type: e.type,
        cameraId: s.id,
        items: i.slice(o, c).map((d) => ({
          frame: d.frame,
          interpolation: d.interpolation,
          position: Array.isArray(d.camera?.position) ? [...d.camera.position] : [0, 0, 0]
        })),
        total: i.length,
        offset: o,
        limit: a
      });
    }
    default:
      throw new u("UNKNOWN_QUERY", `Unsupported query: ${e?.type}`);
  }
}
const ke = 2.5, mr = "omnicam/library", ur = "majoor_omnicam/blockout_library", pr = Object.freeze({
  "omnicam.helper.human_lowpoly": "human",
  "omnicam.helper.null": "null"
});
function Ke(t, e) {
  if (!Array.isArray(t) || t.length < 3) return [...e];
  const n = t.slice(0, 3).map((r) => Number(r));
  return n.every((r) => Number.isFinite(r)) ? n : [...e];
}
function _r(t) {
  const e = Ke(t.base_size, [1, 1, 1]);
  if (e.every((r) => r === 1)) return [1, 1, 1];
  const n = Math.max(...e) / ke;
  return [n, n, n];
}
function gr(t) {
  const e = Ke(t.base_size, [1, 1, 1]);
  return e.map((n) => n / Math.max(...e));
}
function br(t) {
  return t.file ? `${t.source === "legacy" ? ur : mr}/${t.file} [input]` : "";
}
function Bt(t, e, n) {
  const r = t || "asset";
  let s = `${r}_${n}`, i = 2;
  for (; e && e.has(s); ) s = `${r}_${n}_${i++}`;
  return s;
}
function wr(t) {
  return {
    rig_profile: !!(t.rig && Object.keys(t.rig.bone_map || {}).length) ? t.rig.profile || "omnicam_humanoid_v1" : null,
    pose: { preset_id: "neutral", root_offset: [0, 0, 0], joints: {} },
    motion: null
  };
}
function bn(t, e = {}) {
  if (!t || typeof t != "object" || !t.id)
    throw new Error("compileInstance: an AssetDefinition is required");
  const n = Ke(e.point, [0, 0, 0]), r = String(e.idSeed || Date.now().toString(36)), s = String(t.kind || "prop"), i = s === "character", o = pr[t.id];
  if (s === "helper" && !t.file && o && o !== "null")
    return {
      id: Bt(o, e.existingIds, r),
      type: o,
      name: t.name || o,
      position: n,
      rotation: [0, 0, 0],
      size: [...t.base_size || [1, 1, 1]],
      keyframes: [],
      enabled: !0,
      asset_id: t.id,
      asset_kind: s,
      tags: [...t.tags || []]
    };
  const a = {
    id: Bt(s === "character" ? "character" : s, e.existingIds, r),
    type: "glb",
    // `type` stays "glb" for legacy render compatibility; `format` drives which
    // three.js loader the viewport picks (a catalog FBX character needs
    // FBXLoader, not GLTFLoader).
    format: String(t.format || "glb").toLowerCase() === "fbx" ? "fbx" : "glb",
    name: t.name || t.id,
    position: n,
    rotation: Ke(e.rotation, [0, 0, 0]),
    size: _r(t),
    keyframes: [],
    enabled: !0,
    asset: br(t),
    asset_id: t.id,
    asset_kind: s,
    tags: [...t.tags || []]
  };
  return (i || s === "animal") && (a.character = wr(t)), s === "animal" && (a.proportions = gr(t)), a;
}
function so({ groundHit: t, orbitTarget: e } = {}) {
  return Array.isArray(t) && t.length >= 3 && t.every((n) => Number.isFinite(n)) ? t.slice(0, 3).map(Number) : Array.isArray(e) && e.length >= 3 && e.every((n) => Number.isFinite(n)) ? [Number(e[0]), 0, Number(e[2])] : [0, 0, 0];
}
const wn = {
  extreme_close_up: { coverage: 7, aim: 0.93 },
  close_up: { coverage: 4, aim: 0.88 },
  medium_close_up: { coverage: 2.7, aim: 0.82 },
  medium_shot: { coverage: 1.9, aim: 0.74 },
  medium_long_shot: { coverage: 1.35, aim: 0.63 },
  full_shot: { coverage: 0.85, aim: 0.5 },
  wide_shot: { coverage: 0.42, aim: 0.5 },
  extreme_wide_shot: { coverage: 0.15, aim: 0.5 }
}, Er = {
  extreme_close_up: { coverage: 1.1, aim: 0.5 },
  close_up: { coverage: 0.82, aim: 0.5 },
  medium_close_up: { coverage: 0.63, aim: 0.5 },
  medium_shot: { coverage: 0.46, aim: 0.5 },
  medium_long_shot: { coverage: 0.31, aim: 0.5 },
  full_shot: { coverage: 0.2, aim: 0.5 },
  wide_shot: { coverage: 0.1, aim: 0.5 },
  extreme_wide_shot: { coverage: 0.04, aim: 0.5 }
}, Ft = Object.freeze(Object.keys(wn)), En = ["ground", "null", "sun_light", "point_light", "spot_light"];
function Q(t) {
  return t?.type === "human" || t?.asset_kind === "character";
}
const P = (t) => t?.asset_kind === "animal";
function Ze(t) {
  return (t.proportions || [1, 1, 1]).map((n, r) => Math.abs(t.size?.[r] ?? 1) * ke * n);
}
function yr(t) {
  const e = (t || []).filter((n) => n.enabled !== !1 && !En.includes(n.type));
  return e.find((n) => n.semantic === "subject") || e.find((n) => n.id === "subject") || e.find(Q) || e.find(P) || e[0] || null;
}
function de(t, e, n) {
  const { position: r, rotation: s, size: i } = Me(t, e, n);
  if (P(e)) {
    const [d, l, f] = Ze({ ...e, size: i }), [h, p] = [Math.sin, Math.cos].map((E) => Math.abs(E(s[1] * Math.PI / 180))), [b, _] = [(d * p + f * h) / 2, (d * h + f * p) / 2];
    return { min: [r[0] - b, r[1], r[2] - _], max: [r[0] + b, r[1] + l, r[2] + _] };
  }
  const o = Math.abs(i[1]) * (e.asset_kind === "character" && e.type !== "human" ? ke : 1), a = Q(e) ? r[1] : r[1] - o / 2, c = [Math.abs(i[0]) / 2, Math.abs(i[2]) / 2];
  return {
    min: [r[0] - c[0], a, r[2] - c[1]],
    max: [r[0] + c[0], a + o, r[2] + c[1]]
  };
}
function yn(t, e, n, { person: r = !1 } = {}) {
  const { coverage: s, aim: i } = (r ? wn : Er)[n], o = Ve(e.max, e.min), a = o[1] > 0.05 ? o[1] : Math.max(...o, 0.05), c = [
    (e.min[0] + e.max[0]) / 2,
    e.min[1] + o[1] * i,
    (e.min[2] + e.max[2]) / 2
  ], d = Ve(t.position, t.target), l = Math.hypot(...d) > 1e-6 ? ze(d) : [0, 0, 1], f = a / s;
  if (t.camera_type === "orthographic")
    return { ...t, target: c, position: ie(c, d), zoom: 10 / f };
  const h = (Math.abs(l[0]) * o[0] + Math.abs(l[2]) * o[2]) / 2, p = f / (2 * Math.tan(t.fov * Math.PI / 360)) + h;
  return { ...t, target: c, position: ie(c, je(l, p)) };
}
function io(t, e) {
  const n = t.activeCameraTrack(), r = t.selectedObject?.() || yr(t.state.objects);
  if (!r || En.includes(r.type)) return { error: "no_subject" };
  if (n?.locked) return { error: "locked", name: n.name };
  t.checkpoint("Frame shot size");
  const s = t.webgl?.getObjectWorldBounds?.(r.id) || de(t.state.objects, r, t.frame), i = yn(t.camera, s, e, { person: Q(r) });
  return t.beginCameraEdit(), Object.assign(t.camera, i), An(t.state, n, r, i.target, t.frame), t.commitCameraEdit(), t.finishCameraEdit(), t.serialize(), t.refreshInspector(), t.updateHudCamera(), t.render(), { subject: r };
}
function An(t, e, n, r, s) {
  !e || e.target_object_id !== n.id || (e.target_offset = Ve(r, Me(t.objects, n, s).position), e.id === t.active_camera_id && (t.target_offset = [...e.target_offset]));
}
const Ar = 9.81, vr = { walk: { clip: "Walk", froude: 0.47 }, run: { clip: "Run", froude: 2.3 } }, Tr = { clip: "Fly", speed: 6 }, Ir = { Talk: "Idle", Wave: "Idle", Crouch: "Sit", Hit: "Idle", Drive: "Sit" }, kr = { horse_01: [0.69, -0.12], deer_01: [0.61, -0.1], lion_01: [0.77, 0.04], cow_01: [0.93, -0.11] }, Sr = 0.72, Nr = 0.9;
function zt(t, e) {
  if (e === "fly") return Tr;
  const n = vr[e];
  return n && { clip: n.clip, speed: n.froude * Math.sqrt(Ar * Ze(t)[1] / 2) };
}
const Or = (t) => Ir[t] || t;
function vn(t) {
  const e = Ze(t), [n, r] = kr[String(t.asset_id || "").split(".").pop()] || [1, -0.09], s = e[1] * n;
  return s < Nr ? null : { size: e, seat: [0, s - Sr, e[2] * r] };
}
const Se = Math.PI / 180, K = (t, e) => Math.hypot(e[0] - t[0], e[2] - t[2]), Ne = (t, e) => Math.atan2(e[0] - t[0], e[2] - t[2]) / Se, Je = (t, e, n = 360) => t + n * Math.round((e - t) / n);
function re([t, e, n], r, s) {
  const i = Math.sin(s * Se), o = Math.cos(s * Se);
  return [r[0] + t * o + n * i, r[1] + e, r[2] - t * i + n * o];
}
function vt(t, e, n) {
  const [r, s, i] = [t[0] - e[0], t[1] - e[1], t[2] - e[2]], o = Math.sin(n * Se), a = Math.cos(n * Se);
  return [r * a - i * o, s, r * o + i * a];
}
function ee(t, e, n) {
  return t.map((r, s) => r + (e[s] - r) * n);
}
function Rr(t, e) {
  if (!e.length) return;
  const n = e[0].frame, r = _n(t, n), s = new Map((t.keyframes || []).filter((i) => i.frame < n).map((i) => [i.frame, i]));
  for (const { frame: i, position: o, yaw: a } of e)
    s.set(i, {
      frame: i,
      transform: { position: [...o], rotation: [r.rotation[0], a, r.rotation[2]], size: [...r.size] },
      interpolation: "linear"
    });
  t.keyframes = [...s.values()].sort((i, o) => i.frame - o.frame);
}
const Cr = {
  sedan_01: { size: [2.08, 1.42, 4.4], seat: [0.36, 0.1, -0.08] },
  taxi_01: { size: [2.08, 1.56, 4.4], seat: [0.36, 0.1, -0.08] },
  suv_01: { size: [2.08, 1.72, 4.7], seat: [0.36, 0.3, -0.33] },
  van_01: { size: [2.04, 2.29, 5.2], seat: [0.45, 0.6, 1.5] },
  truck_01: { size: [2.45, 3.54, 8.43], seat: [0.55, 1.1, 2.9] },
  bus_01: { size: [2.57, 3.11, 11.06], seat: [0.6, 0.9, 4.6] },
  motorcycle_01: { size: [0.74, 1.07, 2.08], seat: [0, 0.48, -0.1] },
  bicycle_01: { size: [0.54, 1.03, 1.72], seat: [0, 0.57, -0.15] },
  rowboat_01: { size: [1.41, 0.54, 3.6], seat: [0, 0.02, -0.9] }
};
function Oe(t) {
  const e = Math.abs(t.size?.[0] ?? 1), n = Cr[String(t.asset_id || "").split(".").pop()];
  if (n) {
    const s = e * ke / Math.max(...n.size);
    return { size: n.size.map((i) => i * s), seat: n.seat.map((i) => i * s) };
  }
  const r = e * ke;
  return { size: [r * 0.42, r * 0.34, r], seat: [r * 0.085, r * 0.03, 0] };
}
const Wt = Object.freeze(["side", "left", "right", "front", "behind"]), Ht = 8, Mr = 1.5, jr = 16 / 9, Dr = { side: 90, left: 90, right: -90, front: 0, behind: 180 };
function Lr(t, e) {
  const n = (r) => r.map((s, i) => {
    let o = 0;
    for (let a = i - e; a <= i + e; a += 1) o += r[Math.min(r.length - 1, Math.max(0, a))];
    return o / (2 * e + 1);
  });
  return n(n(t));
}
function Ur(t, e, n, r) {
  return Q(e) && t.objects.find((s) => {
    const i = s.enabled === !1 ? null : s.asset_kind === "vehicle" ? Oe(s) : P(s) && vn(s);
    if (!i) return !1;
    const { position: o, rotation: a } = Me(t.objects, s, r), { size: c } = i, [d, l, f] = vt(n, o, a[1]);
    return Math.abs(d) < c[0] / 2 && Math.abs(f) < c[2] / 2 && Math.abs(l) < c[1];
  }) || null;
}
function Pr(t, e, n) {
  if (e.asset_kind === "vehicle") return Oe(e).size;
  if (P(e)) return Ze(e);
  const { min: r, max: s } = de(t.objects, e, n), i = s[1] - r[1];
  return Q(e) ? [0.6, i, 0.6] : [s[0] - r[0], i, s[2] - r[2]];
}
function $r(t, e, n, { side: r = "side", distance: s, height: i, startFrame: o, endFrame: a }) {
  const c = oe(e.keyframes?.length ? le(e, o, t.objects) : e.camera), d = Array.from({ length: a - o + 1 }, (k, $) => o + $), l = t.fps || 24, f = Math.tan(c.fov * Math.PI / 360), h = d.map((k) => Me(t.objects, n, k));
  if (h.every(({ position: k }) => Math.hypot(...k.map(($, Z) => $ - h[0].position[Z])) < 0.05))
    throw Object.assign(new Error(`${n.id} does not move, a clip plays on the spot: write an object.perform for it before camera.follow`), { code: "NOTHING_TO_FOLLOW" });
  const p = [];
  for (let k = 0; k < d.length; k += 1) {
    const [$, Z] = [h[Math.max(0, k - 1)].position, h[Math.min(d.length - 1, k + 1)].position], { rotation: me } = h[k], J = (Q(n) || P(n)) && Math.abs(Je(Ne($, Z), me[1]) - me[1]) > 50;
    p.push(K($, Z) * (l / 2) > 0.4 && !J ? Ne($, Z) : null);
  }
  let b = p.find((k) => k !== null) ?? h[0].rotation[1];
  r === "side" && vt(c.position, h[0].position, b)[0] < 0 && (b += 180);
  const _ = r === "side" ? 180 : 360, E = p.map((k) => (k !== null && (b = Je(k, b, _)), b)), y = [], C = [], N = [];
  for (const [k, $] of d.entries()) {
    const { position: Z } = h[k], me = Ur(t, n, Z, $), J = Pr(t, me || n, $), [Un, Pn] = r === "front" || r === "behind" ? [J[2], J[0]] : [J[0], J[2]], Mt = Math.max(J[1] * 1.7, Pn * 1.35 / jr) / (2 * f) + Un / 2;
    C.push(s ? me ? Math.max(s, Mt) : s : Math.max(Mr, Mt)), y.push(me ? 0.9 : Q(n) ? J[1] * 0.6 : J[1] / 2), N.push(i ?? Math.max(J[1] * 0.85, Math.min(1.3, C.at(-1) * 0.3)));
  }
  const S = (k, $) => Lr(k, Math.max(1, Math.round($ * l))), [R, L, j] = [0, 1, 2].map((k) => S(h.map(({ position: $ }) => $[k]), 0.12)), [v, I, T, H] = [S(E, 0.35), S(C, 0.35), S(y, 0.25), S(N, 0.35)], De = [];
  for (let k = 0; k < d.length; k += 1) {
    if (k % Ht && k !== d.length - 1 || k !== d.length - 1 && d.length - 1 - k < Ht / 2) continue;
    const $ = [R[k], L[k] + T[k], j[k]], Z = re([0, 0, I[k]], [R[k], L[k] + H[k], j[k]], v[k] + Dr[r]);
    De.push({ frame: d[k], camera: { ...oe(c), position: Z, target: $ }, interpolation: "bezier" });
  }
  return De;
}
const et = Object.freeze(["walk", "run", "fly", "move"]), Tn = Object.freeze({ wait: "Idle", idle: "Idle", talk: "Talk", wave: "Wave", sit: "Sit", crouch: "Crouch", hit: "Hit", eat: "Eat" }), Vt = Object.freeze([...et, "throw", "enter", "drive", "exit", ...Object.keys(Tn)]), xr = { walk: { clip: "Walk", speed: 1.4 }, run: { clip: "Run", speed: 4.2 } }, Br = 3, Fr = 9, zr = 20, Kt = 0.25, Le = 0.9, Ue = { length: 1.2, windup: 0.36, release: 0.6, speed: 11 }, Pe = { height: 1.82, carried: [-0.3, 0.98, 0.18], windup: [-0.42, 1.8, -0.25], release: [-0.32, 1.85, 0.6] }, Jt = 0.9, Wr = 4, Hr = 1.35, rt = (t) => Q(t) || P(t), Y = (t, e) => {
  throw Object.assign(new Error(e), { code: t });
}, Vr = (t, e, n) => {
  const { min: r, max: s } = de(t.objects, e, n);
  return s[1] - r[1];
};
function ft(t, e, n) {
  const r = t.objects.find((s) => s.id === e);
  return r || Y("UNKNOWN_OBJECT", `${n}: ${e} does not exist`), r.locked && Y("ENTITY_LOCKED", `${e} is locked`), r.parent_id && Y("PARENTED_OBJECT", `${e} is attached to ${r.parent_id}: detach it before moving it`), r;
}
function st(t) {
  return (P(t) ? vn(t) : Oe(t)) || Y("BAD_VEHICLE", `${t.id} is too small to ride`);
}
function Kr(t, e, n) {
  const r = K(t, n) * 0.45, s = re([0, 0, r], t, e), i = Array.from({ length: 25 }, (c, d) => {
    const l = d / 24;
    return ee(ee(t, s, l), ee(s, n, l), l);
  }), o = [0];
  for (let c = 1; c < i.length; c += 1) o.push(o[c - 1] + K(i[c - 1], i[c]));
  const a = o.at(-1);
  return {
    total: a,
    at(c) {
      const d = Math.min(c, a), l = Math.min(i.length - 1, Math.max(1, o.findIndex((h) => h >= d))), f = o[l] - o[l - 1] || 1;
      return { position: ee(i[l - 1], i[l], (d - o[l - 1]) / f), yaw: Ne(i[l - 1], i[l]) };
    }
  };
}
class Jr {
  constructor(e, n, r) {
    Object.assign(this, { state: e, actor: n, startFrame: r, time: 0, tracks: /* @__PURE__ */ new Map(), clips: /* @__PURE__ */ new Map(), vehicle: null, prop: null, lastGait: "walk" }), this.keyNow(n);
  }
  /** What the performance has done to an object so far, in seconds. */
  track(e) {
    if (!this.tracks.has(e)) {
      const { position: n, rotation: r } = _n(e, this.startFrame);
      this.tracks.set(e, [{ time: 0, position: [...n], yaw: r[1] }]);
    }
    return this.tracks.get(e);
  }
  pose(e = this.actor) {
    return this.track(e).at(-1);
  }
  key(e, n, r, s) {
    const i = this.track(e), o = Je(s, i.at(-1).yaw);
    n <= i.at(-1).time ? i[i.length - 1] = { time: i.at(-1).time, position: r, yaw: o } : i.push({ time: n, position: r, yaw: o });
  }
  /** Pins an object where it is, so that a later key does not start moving it now. */
  keyNow(e) {
    const { position: n, yaw: r } = this.pose(e);
    this.key(e, this.time, n, r);
  }
  play(e, n, r, s = {}) {
    if (!e.character) return;
    this.clips.has(e) || this.clips.set(e, []);
    const i = this.clips.get(e).filter((o) => o.time < r);
    this.clips.set(e, [...i, { clip: P(e) ? Or(n) : n, time: r, speed: 1, loop: !0, ...s }]);
  }
  /** Where any object stands now; unlike pose(), leaves it out of the performance. */
  where(e, n) {
    const r = this.state.objects.find((i) => i.id === e);
    if (r || Y("UNKNOWN_OBJECT", `${n}: ${e} does not exist`), this.tracks.has(r)) return { object: r, position: this.pose(r).position };
    const s = this.startFrame + Math.round(this.time * (this.state.fps || 24));
    return { object: r, position: Me(this.state.objects, r, s).position };
  }
  destination(e, n) {
    const r = this.pose().position;
    let s, i;
    if (typeof e == "string" ? { object: i, position: s } = this.where(e, "to") : s = [e[0], e.length > 2 ? e[1] : r[1], e.at(-1)], i) s = this.stopShort(s, s, this.reachOf(i));
    else if (rt(this.actor))
      for (const o of this.state.objects)
        o === this.actor || o === this.vehicle || o.enabled === !1 || !rt(o) || (s = this.stopShort(s, this.where(o.id).position, P(o) ? this.reachOf(o) : Jt));
    return n?.action === "throw" && (s = this.stopShort(s, this.where(n.at, "at").position, Wr)), [s[0], typeof e == "string" ? r[1] : s[1], s[2]];
  }
  /** How close the actor comes to an object. */
  reachOf(e) {
    const n = P(this.actor) ? de(this.state.objects, this.actor, this.startFrame) : null, r = n ? Math.max(n.max[0] - n.min[0], n.max[2] - n.min[2]) / 2 + 0.4 : Jt;
    if (e.asset_kind === "vehicle") return r + Oe(e).size[0] / 2;
    if (!P(e)) return r + 0.25;
    const { min: s, max: i } = de(this.state.objects, e, this.startFrame);
    return r + Math.max(i[0] - s[0], i[2] - s[2]) / 2;
  }
  /** Pulls a goal back along the way there until it is `gap` away from `point`. */
  stopShort(e, n, r) {
    if (K(e, n) >= r) return e;
    const s = this.pose().position;
    for (let i = 0.98; i > 0; i -= 0.02) {
      const o = ee(s, e, i);
      if (K(o, n) >= r) return o;
    }
    return [...s];
  }
  move(e, n, r) {
    const s = P(this.actor) ? zt(this.actor, e) : xr[e], i = this.pose(), o = e === "fly" ? Math.hypot(K(i.position, n), n[1] - i.position[1]) : K(i.position, n);
    if (o < 0.05) return;
    const a = r || s?.speed || Br, c = o / a, d = K(i.position, n) < 0.05 ? i.yaw : Ne(i.position, n);
    if (this.time === 0) this.key(this.actor, 0, i.position, d);
    else {
      this.keyNow(this.actor);
      const l = Math.min(Kt, c / 3);
      this.key(this.actor, this.time + l, ee(i.position, n, l / c), d);
    }
    s && (this.play(this.actor, s.clip, this.time, { speed: a / s.speed }), this.lastGait = e), this.time += c, this.key(this.actor, this.time, n, d);
  }
  hand(e, n, r) {
    const s = Vr(this.state, this.actor, this.startFrame) / Pe.height;
    return re(e.map((i) => i * s), n, r);
  }
  takeProp(e) {
    if (e.prop) return ft(this.state, e.prop, "prop");
    const n = new Set(this.state.objects.map((i) => i.id));
    let r = "stone";
    for (let i = 2; n.has(r); i += 1) r = `stone_${i}`;
    const s = {
      id: r,
      type: "sphere",
      name: "Stone",
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      size: [0.13, 0.13, 0.13],
      color: "#6b6560",
      material_mode: "neutral",
      keyframes: [],
      enabled: !0,
      locked: !1
    };
    return this.state.objects.push(s), s;
  }
  throwAt(e) {
    const n = this.pose(), { object: r, position: s } = this.where(e.at, "at"), i = Je(Ne(n.position, s), n.yaw), o = this.takeProp(e);
    this.tracks.set(o, this.track(this.actor).map((C) => ({ ...C, position: this.hand(Pe.carried, C.position, C.yaw) }))), this.keyNow(this.actor), this.keyNow(o), this.key(this.actor, this.time + Kt, n.position, i), this.play(this.actor, "Throw", this.time, { loop: !1 }), this.key(o, this.time + Ue.windup, this.hand(Pe.windup, n.position, i), i);
    const a = this.hand(Pe.release, n.position, i), c = this.time + Ue.release;
    this.key(o, c, a, i);
    const d = de(this.state.objects, r, this.startFrame), l = r.asset_kind === "vehicle" ? Oe(r).size[1] : d.max[1] - d.min[1], f = [s[0], s[1] + l * 0.72, s[2]], h = ee(f, a, Math.min(0.5, 0.2 / Math.max(0.2, K(f, a)))), p = Math.max(0.3, K(a, h) / Ue.speed), b = 4.9 * p ** 2 / 4;
    for (let C = 1; C <= 6; C += 1) {
      const N = C / 6, S = ee(a, h, N);
      this.key(o, c + p * N, [S[0], S[1] + 4 * b * N * (1 - N), S[2]], i);
    }
    const _ = c + p, E = [...ee(h, a, Math.min(0.6, 0.5 / Math.max(0.5, K(h, a))))], y = s[1] + Math.abs(o.size?.[1] ?? 0.13) / 2;
    this.key(o, _ + 0.25, [(h[0] + E[0]) / 2, y + (h[1] - y) * 0.7, (h[2] + E[2]) / 2], i), this.key(o, _ + 0.5, [E[0], y, E[2]], i), rt(r) && !r.locked && (this.play(r, "Hit", _, { loop: !1 }), this.play(r, "Idle", _ + 1.2)), this.time += Ue.length, this.keyNow(this.actor);
  }
  enter(e) {
    const { size: n, seat: r } = st(e), { position: s, yaw: i } = this.pose(e), o = vt(this.pose().position, s, i), a = r[0] || Math.sign(o[0]) || 1, c = Math.sign(a) * (n[0] / 2 + 0.5), d = [[c, 0, r[2]]];
    if (o[0] * c < 0) {
      const l = Math.sign(o[2] || 1) * (n[2] / 2 + 0.6);
      d.unshift([c, 0, l]), Math.abs(o[2]) < n[2] / 2 && d.unshift([-c, 0, l]);
    }
    for (const l of d) this.move(this.lastGait, re(l, [s[0], this.pose().position[1], s[2]], i));
    this.keyNow(this.actor), this.play(this.actor, P(e) ? "Ride" : "Drive", this.time + Le * 0.35), this.time += Le, this.key(this.actor, this.time, re(r, s, i), i), this.vehicle = e;
  }
  exit() {
    const { size: e, seat: n } = st(this.vehicle), { position: r, yaw: s } = this.pose(this.vehicle);
    this.keyNow(this.actor), this.play(this.actor, "Idle", this.time + Le * 0.4), this.time += Le, this.key(this.actor, this.time, re([(Math.sign(n[0]) || 1) * (e[0] / 2 + 0.5), 0, n[2]], r, s), s), this.vehicle = null;
  }
  drive(e) {
    const n = this.vehicle || this.actor, { seat: r } = st(n), s = P(n) && zt(n, e.action === "walk" ? "walk" : "run"), i = this.pose(n), o = e.to === void 0 ? re([0, 0, zr], i.position, i.yaw) : this.destination(e.to);
    o[1] = i.position[1];
    const a = Kr(i.position, i.yaw, o);
    if (a.total < 0.05) return;
    const c = a.total / 3, d = e.speed || s?.speed || Fr, l = 2 * c / d, f = l + (a.total - c) / d, h = Math.max(6, Math.ceil(f * 6));
    this.keyNow(n), n !== this.actor && this.keyNow(this.actor), s && (s.clip === "Run" && this.play(n, "Walk", this.time), this.play(n, s.clip, this.time + (s.clip === "Run" ? l / 2 : 0), { speed: d / s.speed }), this.play(n, "Idle", this.time + f));
    for (let p = 1; p <= h; p += 1) {
      const b = f * p / h, { position: _, yaw: E } = a.at(b < l ? c * (b / l) ** 2 : c + (b - l) * d);
      this.key(n, this.time + b, _, E), n !== this.actor && this.key(this.actor, this.time + b, re(r, _, E), E);
    }
    this.time += f;
  }
  run(e, n) {
    const { action: r } = e;
    if (this.vehicle && P(this.vehicle) && ["walk", "run"].includes(r)) {
      this.drive(e);
      return;
    }
    this.vehicle && !["drive", "exit", "wait", "idle"].includes(r) && this.exit(), et.includes(r) ? this.move(r, this.destination(e.to, n), e.speed) : r === "throw" ? this.throwAt(e) : r === "enter" ? this.enter(ft(this.state, e.vehicle, "vehicle")) : r === "drive" ? this.drive(e) : r === "exit" ? this.vehicle && this.exit() : (this.vehicle || this.play(this.actor, Tn[r], this.time, { loop: r !== "hit" }), this.time += e.seconds || 1, this.keyNow(this.actor), this.vehicle && this.keyNow(this.vehicle));
  }
}
function Gr(t, { objectId: e, steps: n, startFrame: r = 0, endFrame: s }) {
  const i = ft(t, e, "objectId");
  let o = Math.min(s ?? 1 / 0, (t.duration_frames || 1) - 1);
  r >= o && Y("FRAME_OUT_OF_RANGE", `startFrame ${r} leaves no time before frame ${o}`), i.asset_kind !== "vehicle" && n[0].action === "drive" && Y("NOT_IN_VEHICLE", `${e} must "enter" a vehicle before it can drive`);
  const a = new Jr(t, i, r);
  for (const [p, b] of n.entries())
    b.action === "throw" && P(i) && Y("BAD_STEP", `${e} is an animal: it cannot throw`), b.action === "fly" && Q(i) && Y("BAD_STEP", `${e} cannot fly: use "move"`), b.action === "drive" && !a.vehicle && i.asset_kind !== "vehicle" && Y("NOT_IN_VEHICLE", `${e} must "enter" a vehicle before it can drive`), a.run(b, n[p + 1]);
  const c = n.at(-1).action === "fly" && a.pose().position[1] > 0.3;
  !a.vehicle && !c && [...et, "throw"].includes(n.at(-1).action) && a.play(i, "Idle", a.time);
  const d = t.fps || 24, l = s === void 0 && a.time * d > Hr * (o - r);
  l && (o = r + Math.ceil(a.time * d), t.duration_frames = o + 1);
  const f = Math.max(1, a.time * d / (o - r)), h = (p) => Math.min(o, r + Math.round(p * d / f));
  for (const [p, b] of a.tracks)
    !p.keyframes?.length && p.type === "sphere" && (p.position = [...b[0].position]), Rr(p, b.map(({ time: _, position: E, yaw: y }) => ({ frame: h(_), position: E, yaw: y })));
  for (const [p, b] of a.clips) {
    const _ = p.character.motion && r > 0 ? [p.character.motion, ...p.character.motion.then || []] : [], E = b.map(({ clip: N, time: S, speed: R, loop: L }) => ({ clip_id: N, start_frame: h(S), speed: R * f, loop: L }));
    !_.length && E[0].start_frame > 0 && _.push(p.character.motion || { clip_id: "Idle" });
    const [y, ...C] = [..._.filter((N) => (N.start_frame || 0) < E[0].start_frame), ...E];
    p.character.motion = { ...y, then: C };
  }
  return { endFrame: h(a.time), pace: f, extended: l, objects: [...a.tracks.keys()].map((p) => p.id) };
}
const Gt = 24, Yr = 1.35, Ge = (t) => typeof t == "number" && Number.isFinite(t), Yt = (t) => typeof t == "string" && t.length > 0 || Array.isArray(t) && [2, 3].includes(t.length) && t.every(Ge);
function In(t, e) {
  for (const n of ["startFrame", "endFrame"])
    if (t[n] !== void 0 && !(Number.isInteger(t[n]) && t[n] >= 0))
      throw new u("BAD_FRAME", `${n} must be a non-negative integer frame`, e);
}
function kn(t, e) {
  if (typeof t.objectId != "string" || !t.objectId)
    throw new u("BAD_ID", "objectId must be a non-empty string", e);
}
function qr(t, e) {
  kn(t, e), In(t, e);
  const { steps: n } = t;
  if (!Array.isArray(n) || !n.length || n.length > Gt)
    throw new u("BAD_VALUE", `object.perform needs 1 to ${Gt} steps`, e);
  for (const [r, s] of n.entries()) {
    const i = (o) => {
      throw new u("BAD_STEP", `steps[${r}]: ${o}`, e);
    };
    Vt.includes(s?.action) || i(`"action" must be one of: ${Vt.join(", ")}`), et.includes(s.action) && !Yt(s.to) && i(`${s.action} needs "to": [x, 0, z] or an object id`), s.action === "drive" && s.to !== void 0 && !Yt(s.to) && i('drive takes "to": [x, 0, z] or an object id'), s.action === "throw" && typeof s.at != "string" && i('throw needs "at": the id of the target'), s.action === "enter" && typeof s.vehicle != "string" && i('enter needs "vehicle": its id');
    for (const o of ["speed", "seconds"])
      s[o] !== void 0 && !(Ge(s[o]) && s[o] > 0) && i(`${o} must be a positive number`);
  }
}
function Xr(t, e) {
  if (kn(t, e), In(t, e), t.side !== void 0 && !Wt.includes(t.side))
    throw new u("BAD_VALUE", `side must be one of: ${Wt.join(", ")}`, e);
  if (t.distance !== void 0 && !(Ge(t.distance) && t.distance > 0))
    throw new u("BAD_VALUE", "distance must be a positive number", e);
  if (t.height !== void 0 && !Ge(t.height))
    throw new u("BAD_VALUE", "height must be a finite number", e);
}
function Sn(t) {
  try {
    return t();
  } catch (e) {
    throw e.code ? new u(e.code, e.message) : e;
  }
}
function Qr(t, e) {
  const n = Sn(() => Gr(t, e));
  for (const s of t.objects)
    s.character?.motion && (s.character.motion = dt(s.character.motion));
  const r = n.extended ? `the timeline is now ${t.duration_frames} frames long, so that the action keeps a natural pace` : n.pace > Yr && `the action was sped up ${n.pace.toFixed(1)} times to fit before frame ${n.endFrame}`;
  return {
    dirtyMask: m.viewport | m.previews | m.outliner | m.timeline | m.inspector | m.status,
    outcome: { objectId: e.objectId, endFrame: n.endFrame, objects: n.objects },
    ...r ? { warning: r } : {}
  };
}
function Zr(t, e, n) {
  const r = t.objects.find((d) => d.id === e.objectId);
  if (!r) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  const s = (t.duration_frames || 1) - 1, { startFrame: i = 0 } = e, o = Math.min(s, e.endFrame ?? s);
  if (i >= o) throw new u("BAD_RANGE", `camera.follow needs startFrame before endFrame (last frame: ${s})`);
  const a = Sn(() => $r(t, n, r, { ...e, startFrame: i, endFrame: o })), c = (n.keyframes || []).filter((d) => d.frame < i || d.frame > o);
  return n.keyframes = [...c, ...a].sort((d, l) => d.frame - l.frame), i === 0 && (n.camera = { ...a[0].camera }), n.target_object_id = null, n.aim_bone = null, n.id === t.active_camera_id && Object.assign(t, { keyframes: n.keyframes, target_object_id: null, aim_bone: null }), { dirtyMask: m.viewport | m.previews | m.timeline | m.inspector };
}
const Nn = /* @__PURE__ */ new Set([
  "cube",
  "sphere",
  "cylinder",
  "torus",
  "pyramid",
  "ground",
  "human",
  "card",
  "null",
  "sun_light",
  "point_light",
  "spot_light"
]);
function tt(t, e, n = "") {
  const r = String(n || "").trim().replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);
  if (r) {
    if (t.has(r))
      throw new u("DUPLICATE_ID", `${r} already exists`);
    return r;
  }
  let s = 1, i = `${e}_${s}`;
  for (; t.has(i); )
    s += 1, i = `${e}_${s}`;
  return i;
}
function es(t) {
  const e = t === "ground", n = t === "human", r = t === "card", s = t === "sun_light", i = t === "point_light", o = t === "spot_light";
  let a;
  e ? a = [12, 0.1, 12] : n ? a = [0.7, 1.8, 0.4] : r ? a = [2, 3] : a = [1.5, 1.5, 1.5];
  let c = [0, 0, 0], d = [0, 0, 0], l = "#8c929b", f, h, p, b;
  return s ? (c = [5, 8.5, 4], d = [-55, 35, 0], l = "#fff6ec", f = 2.2, h = !0) : i ? (c = [0, 3, 0], l = "#ffffff", f = 2, h = !1) : o && (c = [0, 4, 0], d = [-60, 0, 0], l = "#ffffff", f = 3, p = 45, b = 0.25, h = !0), {
    position: c,
    rotation: d,
    size: a,
    color: l,
    material_mode: e ? "checker" : "textured",
    ...s || i || o ? { light_role: "auto" } : {},
    ...f !== void 0 ? { intensity: f } : {},
    ...h !== void 0 ? { cast_shadow: h } : {},
    ...p !== void 0 ? { cone_angle: p } : {},
    ...b !== void 0 ? { penumbra: b } : {}
  };
}
function ts(t, e) {
  t.cameras ||= [];
  const n = new Set(t.cameras.map((o) => o.id)), r = tt(n, "camera", e.id), s = { ...Bn(), ...e.camera || {} }, i = {
    id: r,
    name: e.name || r,
    color: "#4aa3ef",
    locked: !1,
    muted: !1,
    solo: !1,
    camera: s,
    keyframes: [{ frame: 0, camera: oe(s), interpolation: e.interpolation || "ease" }]
  };
  return t.cameras.push(i), { cameraId: r };
}
function ns(t, e) {
  const n = (t.cameras || []).find((o) => o.id === e.cameraId);
  if (!n) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  const r = new Set(t.cameras.map((o) => o.id)), s = tt(r, "camera", e.id), i = JSON.parse(JSON.stringify(n));
  return i.id = s, i.name = e.name || `${n.name || n.id} copy`, t.cameras.push(i), { cameraId: s };
}
function rs(t, e) {
  const n = t.cameras || [], r = n.findIndex((i) => i.id === e.cameraId);
  if (r === -1) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  if (n.length <= 1) throw new u("LAST_CAMERA", "cannot delete the only camera");
  if (n[r].locked) throw new u("ENTITY_LOCKED", `${e.cameraId} is locked`);
  if ((t.sequence?.cuts || []).some((i) => i.camera_id === e.cameraId))
    throw new u("CAMERA_IN_USE", `${e.cameraId} is referenced by a cut`);
  return n.splice(r, 1), t.active_camera_id === e.cameraId && (t.active_camera_id = n[0].id), t.playblast_camera_id === e.cameraId && (t.playblast_camera_id = n[0].id), { cameraId: e.cameraId };
}
function ss(t, e) {
  const n = (t.cameras || []).find((r) => r.id === e.cameraId);
  if (!n) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  return n.name = String(e.name || "").trim().slice(0, 80) || n.name, { cameraId: n.id };
}
function is(t, e) {
  const n = "__sequence__";
  if (e.cameraId === n) {
    if (!(t.sequence?.cuts || []).length)
      throw new u("NO_CUTS", "the sequence has no cuts to play back");
    return t.playblast_camera_id = n, { cameraId: n };
  }
  const r = (t.cameras || []).find((s) => s.id === e.cameraId);
  if (!r) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  return t.playblast_camera_id = r.id, { cameraId: r.id };
}
function os(t, e) {
  if (!Nn.has(e.objectType))
    throw new u("UNSUPPORTED_OBJECT_TYPE", `object.create does not support type: ${e.objectType}`);
  t.objects ||= [];
  const n = new Set(t.objects.map((o) => o.id)), r = tt(n, e.objectType, e.id), s = es(e.objectType), i = {
    id: r,
    type: e.objectType,
    name: e.name || r,
    ...s,
    ...e.position ? { position: [...e.position] } : {},
    ...e.rotation ? { rotation: [...e.rotation] } : {},
    ...e.size ? { size: [...e.size] } : {},
    keyframes: [],
    enabled: !0,
    locked: !1
  };
  return t.objects.push(i), { objectId: r };
}
function as(t, e) {
  const n = (t.objects || []).find((c) => c.id === e.objectId);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  const r = new Set(t.objects.map((c) => c.id)), s = tt(r, n.type || "object", e.id), i = Array.isArray(e.offset) ? e.offset : [0.35, 0, 0.35], o = JSON.parse(JSON.stringify(n));
  o.id = s, o.name = e.name || `${n.name || n.id} copy`, o.locked = !1;
  const a = Array.isArray(n.position) ? n.position : [0, 0, 0];
  return o.position = [a[0] + i[0], a[1] + i[1], a[2] + i[2]], t.objects.push(o), { objectId: s, resourceRefresh: !!n.asset_id };
}
function cs(t, e) {
  const n = t.objects || [], r = n.findIndex((i) => i.id === e.objectId);
  if (r === -1) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  const s = n[r];
  if (s.id === "subject") throw new u("PROTECTED_OBJECT", "the subject object cannot be deleted");
  if (s.locked) throw new u("ENTITY_LOCKED", `${e.objectId} is locked`);
  for (const i of n)
    i.parent_id === e.objectId && (i.parent_id = null);
  return n.splice(r, 1), { objectId: e.objectId, resourceRefresh: !!s.asset_id };
}
function ls(t, e) {
  const n = (t.objects || []).find((r) => r.id === e.objectId);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  return n.name = String(e.name || "").trim().slice(0, 80) || n.name, { objectId: n.id };
}
function ds(t, e) {
  const n = (t.objects || []).find((a) => a.id === e.objectId);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  if (e.parentId === null || e.parentId === void 0)
    return n.parent_id = null, { objectId: n.id };
  if (e.parentId === e.objectId)
    throw new u("INVALID_PARENT", "an object cannot be its own parent");
  const r = (t.objects || []).find((a) => a.id === e.parentId);
  if (!r) throw new u("UNKNOWN_OBJECT", `${e.parentId} does not exist`);
  const s = new Map(t.objects.map((a) => [a.id, a]));
  let i = r;
  const o = /* @__PURE__ */ new Set();
  for (; i; ) {
    if (i.id === e.objectId)
      throw new u("INVALID_PARENT", "assigning this parent would create a cycle");
    if (o.has(i.id)) break;
    o.add(i.id), i = i.parent_id ? s.get(i.parent_id) : null;
  }
  return n.parent_id = e.parentId, { objectId: n.id };
}
function fs(t, e) {
  t.sequence ||= At();
  const n = t.sequence.cuts ||= [], r = Math.max(0, (t.duration_frames || 1) - 1);
  if (!Number.isInteger(e.start) || e.start < 0 || e.start > r)
    throw new u("FRAME_OUT_OF_RANGE", `cut start must be within 0..${r}`);
  if (!(t.cameras || []).find((o) => o.id === e.cameraId)) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  const i = n.find((o) => o.start === e.start);
  return i ? i.camera_id = e.cameraId : n.push({ start: e.start, camera_id: e.cameraId }), n.sort((o, a) => o.start - a.start), t.sequence.enabled = !0, { start: e.start, cameraId: e.cameraId };
}
function hs(t, e) {
  t.sequence ||= At();
  const n = t.sequence.cuts || [], r = n.findIndex((s) => s.start === e.start);
  if (r === -1) throw new u("UNKNOWN_CUT", `no cut starts at frame ${e.start}`);
  return n.splice(r, 1), n.length && (n[0].start = 0), t.sequence.enabled = n.length > 0, { start: e.start };
}
function ms(t, e) {
  t.sequence ||= At();
  const r = (t.sequence.cuts || []).find((i) => i.start === e.start);
  if (!r) throw new u("UNKNOWN_CUT", `no cut starts at frame ${e.start}`);
  if (!(t.cameras || []).find((i) => i.id === e.cameraId)) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  return r.camera_id = e.cameraId, { start: e.start, cameraId: e.cameraId };
}
const Tt = [0, 1, 0], ht = [
  "static",
  "dolly_in",
  "dolly_out",
  "truck_left",
  "truck_right",
  "pedestal_up",
  "pedestal_down",
  "crane_up",
  "crane_down",
  "arc_left",
  "arc_right",
  "orbit",
  "spiral"
], oo = {
  static: "Static",
  dolly_in: "Dolly In",
  dolly_out: "Dolly Out",
  truck_left: "Truck Left",
  truck_right: "Truck Right",
  pedestal_up: "Pedestal Up",
  pedestal_down: "Pedestal Down",
  crane_up: "Crane Up",
  crane_down: "Crane Down",
  arc_left: "Arc Left",
  arc_right: "Arc Right",
  orbit: "Orbit",
  spiral: "Spiral"
};
function us(t, e) {
  const n = [...t.position], r = Array.isArray(e) ? [...e] : [...t.target], s = Ve(r, n), i = jt(s) > 1e-9 ? ze(s) : [0, 0, -1];
  let o = Dt(i, Tt);
  jt(o) < 1e-6 && (o = [1, 0, 0]), o = ze(o);
  const a = ze(Dt(o, i));
  return { position: n, target: r, forward: i, right: o, up: a };
}
function ps(t) {
  return {
    fov: t.fov,
    roll: t.roll || 0,
    zoom: t.zoom || 1,
    near: t.near,
    far: t.far,
    camera_type: t.camera_type || "perspective"
  };
}
function _s(t) {
  return [
    { position: t.position, target: t.target },
    { position: t.position, target: t.target }
  ];
}
function qt(t, e, n) {
  const r = n === "out" ? -1 : 1, s = ie(t.position, je(t.forward, r * e));
  return [
    { position: t.position, target: t.target },
    { position: s, target: t.target }
  ];
}
function Xt(t, e, n) {
  const r = n === "right" ? 1 : -1, s = je(t.right, r * e);
  return [
    { position: t.position, target: t.target },
    { position: ie(t.position, s), target: ie(t.target, s) }
  ];
}
function Qt(t, e, n) {
  const s = je(Tt, (n === "down" ? -1 : 1) * e);
  return [
    { position: t.position, target: t.target },
    { position: ie(t.position, s), target: ie(t.target, s) }
  ];
}
function Zt(t, e, n) {
  const r = n === "down" ? -1 : 1, s = ie(t.position, je(Tt, r * e));
  return [
    { position: t.position, target: t.target },
    { position: s, target: t.target }
  ];
}
function $e(t, { degrees: e = 180, direction: n = "cw", radius: r, radiusEnd: s, heightOffset: i = 0, samples: o = 5, close: a = !1 } = {}) {
  const c = t.target, d = t.position[0] - c[0], l = t.position[2] - c[2], f = Math.hypot(d, l) || 1e-6, h = Math.atan2(l, d), p = Number.isFinite(r) ? r : f, b = Number.isFinite(s) ? s : p, _ = n === "ccw" ? 1 : -1, E = Math.abs(e) * Math.PI / 180 * _, y = Math.max(2, Math.round(o)), C = t.position[1] + i, N = [];
  for (let S = 0; S < y; S += 1) {
    const R = a ? S / y : S / (y - 1), L = h + E * R, j = p + (b - p) * R;
    N.push({
      position: [c[0] + Math.cos(L) * j, C, c[2] + Math.sin(L) * j],
      target: [...c]
    });
  }
  return N;
}
function gs({ type: t, camera: e, target: n, startFrame: r, endFrame: s, params: i = {} } = {}) {
  if (!ht.includes(t)) return { ok: !1, reason: "unknown_preset" };
  if (!e || !Array.isArray(e.position) || !Array.isArray(e.target)) return { ok: !1, reason: "invalid_camera" };
  const o = Math.round(Number(r)), a = Math.round(Number(s));
  if (!Number.isFinite(o) || !Number.isFinite(a) || a <= o) return { ok: !1, reason: "invalid_range" };
  const c = us(e, n), d = Number(i.distance) > 0 ? Number(i.distance) : 1, l = (_, E, y) => ({
    degrees: Number(i.degrees) || _,
    direction: E,
    radius: Number.isFinite(Number(i.radius)) ? Number(i.radius) : void 0,
    heightOffset: Number(i.heightOffset) || 0,
    samples: Number(i.samples) || y
  });
  let f;
  switch (t) {
    case "static":
      f = _s(c);
      break;
    case "dolly_in":
      f = qt(c, d, "in");
      break;
    case "dolly_out":
      f = qt(c, d, "out");
      break;
    case "truck_left":
      f = Xt(c, d, "left");
      break;
    case "truck_right":
      f = Xt(c, d, "right");
      break;
    case "pedestal_up":
      f = Qt(c, d, "up");
      break;
    case "pedestal_down":
      f = Qt(c, d, "down");
      break;
    case "crane_up":
      f = Zt(c, d, "up");
      break;
    case "crane_down":
      f = Zt(c, d, "down");
      break;
    case "arc_left":
      f = $e(c, l(45, "ccw", 5));
      break;
    case "arc_right":
      f = $e(c, l(45, "cw", 5));
      break;
    case "orbit":
      f = $e(c, { ...l(180, i.direction === "ccw" ? "ccw" : "cw", 5), close: !!i.close });
      break;
    case "spiral":
      f = $e(c, {
        ...l(360, i.direction === "ccw" ? "ccw" : "cw", 8),
        radiusEnd: Number.isFinite(Number(i.radiusEnd)) ? Number(i.radiusEnd) : void 0
      });
      break;
    default:
      return { ok: !1, reason: "unknown_preset" };
  }
  if (a - o + 1 < f.length) return { ok: !1, reason: "insufficient_frame_slots" };
  const h = f.map((_, E) => f.length <= 1 ? o : Math.round(o + (a - o) * E / (f.length - 1)));
  for (let _ = 1; _ < h.length; _ += 1) h[_] <= h[_ - 1] && (h[_] = h[_ - 1] + 1);
  for (let _ = h.length - 1; _ > 0; _ -= 1) h[_] > a - (h.length - 1 - _) && (h[_] = a - (h.length - 1 - _));
  h[0] = o, h[h.length - 1] = a;
  const p = ps(e);
  return { ok: !0, keyframes: f.map((_, E) => ({
    frame: h[E],
    interpolation: "smooth",
    camera: { position: _.position, target: _.target, ...p }
  })) };
}
const bs = 2048;
function ws(t, e) {
  const n = t._directorApiTxIds ||= /* @__PURE__ */ new Set();
  for (n.has(e) && n.delete(e), n.add(e); n.size > bs; )
    n.delete(n.values().next().value);
}
function Es(t, e) {
  return !!t._directorApiTxIds?.has(e);
}
const ce = (t) => typeof t == "number" && Number.isFinite(t);
function M(t, e, n) {
  if (!Array.isArray(t) || t.length !== 3 || !t.every(ce))
    throw new u("BAD_VECTOR", `${e} must be [x,y,z] of finite numbers`, n);
}
function x(t, e, n) {
  if (!Number.isInteger(t) || t < 0)
    throw new u("BAD_FRAME", `${e} must be a non-negative integer frame`, n);
}
function A(t, e, n, r) {
  if (typeof t != "string" || t.length === 0)
    throw new u("BAD_ID", `${e} must be a non-empty string`, n);
  if (r !== void 0 && t.length > r)
    throw new u("BAD_ID", `${e} exceeds ${r} characters`, n);
}
function be(t, e, n) {
  if (!ce(t))
    throw new u("BAD_VALUE", `${e} must be a finite number`, n);
}
function en(t, e, n) {
  if (!Array.isArray(t) || t.length === 0 || !t.every((r) => Number.isInteger(r) && r >= 0))
    throw new u("BAD_VALUE", `${e} must be a non-empty array of non-negative integer frames`, n);
}
const ys = /* @__PURE__ */ new Set(["translate", "rotate", "scale"]), As = /* @__PURE__ */ new Set([
  "position",
  "target",
  "up",
  "fov",
  "roll",
  "zoom",
  "near",
  "far",
  "camera_type"
]);
function vs(t, e) {
  for (const n of Object.keys(t))
    if (!As.has(n))
      throw new u("BAD_VALUE", `camera.create: unsupported camera field "${n}"`, e);
  if (t.position !== void 0 && M(t.position, "camera.position", e), t.target !== void 0 && M(t.target, "camera.target", e), t.up !== void 0 && M(t.up, "camera.up", e), t.fov !== void 0 && (be(t.fov, "camera.fov", e), t.fov < 1 || t.fov > 179))
    throw new u("BAD_VALUE", "camera.fov must be within 1..179", e);
  if (t.roll !== void 0 && be(t.roll, "camera.roll", e), t.zoom !== void 0 && (be(t.zoom, "camera.zoom", e), t.zoom <= 0))
    throw new u("BAD_VALUE", "camera.zoom must be > 0", e);
  if (t.near !== void 0 && (be(t.near, "camera.near", e), t.near <= 0))
    throw new u("BAD_VALUE", "camera.near must be > 0", e);
  if (t.far !== void 0) {
    be(t.far, "camera.far", e);
    const n = t.near === void 0 ? Fn : t.near;
    if (t.far <= n)
      throw new u("BAD_VALUE", "camera.far must be greater than camera.near", e);
  }
  if (t.camera_type !== void 0 && !ir.includes(t.camera_type))
    throw new u("BAD_VALUE", `Unsupported camera_type: ${t.camera_type}`, e);
}
function Ts(t, e) {
  if (!t || typeof t != "object" || Array.isArray(t))
    throw new u("BAD_OPERATION", "operation must be an object", e);
  const { type: n } = t;
  if (!gn.includes(n))
    throw new u("UNKNOWN_OPERATION", `Unknown operation type: ${n}`, e);
  switch (n) {
    case g.ASSET_INSTANTIATE: {
      const r = t.asset;
      if (!r || typeof r != "object" || Array.isArray(r))
        throw new u("BAD_VALUE", "asset.instantiate needs a resolved asset object", e);
      if (A(r.id, "asset.id", e), A(r.kind, "asset.kind", e), t.rotation !== void 0 && M(t.rotation, "rotation", e), t.parentId !== void 0 && A(t.parentId, "parentId", e, z), t.motion !== void 0 && A(t.motion?.clip_id, "motion.clip_id", e), String(r.id).length > 120 || String(r.kind).length > 32)
        throw new u("BAD_VALUE", "asset.id / asset.kind exceed their bounds", e);
      if (r.tags !== void 0 && (!Array.isArray(r.tags) || r.tags.length > 32))
        throw new u("BAD_VALUE", "asset.tags must be a list of at most 32", e);
      if (r.animations !== void 0 && (!Array.isArray(r.animations) || r.animations.length > 256))
        throw new u("BAD_VALUE", "asset.animations must be a list of at most 256", e);
      if (r.rig !== void 0 && r.rig !== null) {
        if (typeof r.rig != "object" || Array.isArray(r.rig))
          throw new u("BAD_VALUE", "asset.rig must be an object", e);
        if (r.rig.bone_map && Object.keys(r.rig.bone_map).length > 128)
          throw new u("BAD_VALUE", "asset.rig.bone_map exceeds 128 entries", e);
      }
      t.point !== void 0 && M(t.point, "point", e), t.id !== void 0 && A(t.id, "id", e);
      break;
    }
    case g.CAMERA_SET_ACTIVE:
      A(t.cameraId, "cameraId", e);
      break;
    case g.CAMERA_SET_LOCKED:
      if (A(t.cameraId, "cameraId", e), typeof t.value != "boolean")
        throw new u("BAD_VALUE", "camera.set_locked needs a boolean value", e);
      break;
    case g.CAMERA_CREATE:
      if (t.id !== void 0 && A(t.id, "id", e, z), t.name !== void 0 && A(t.name, "name", e, ue), t.camera !== void 0) {
        if (typeof t.camera != "object" || Array.isArray(t.camera) || t.camera === null)
          throw new u("BAD_VALUE", "camera.create camera must be an object", e);
        vs(t.camera, e);
      }
      if (t.interpolation !== void 0 && !We.includes(t.interpolation))
        throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${t.interpolation}`, e);
      break;
    case g.CAMERA_DUPLICATE:
      A(t.cameraId, "cameraId", e, z), t.id !== void 0 && A(t.id, "id", e, z), t.name !== void 0 && A(t.name, "name", e, ue);
      break;
    case g.CAMERA_DELETE:
    case g.CAMERA_SET_PLAYBLAST:
      A(t.cameraId, "cameraId", e, z);
      break;
    case g.CAMERA_RENAME:
      A(t.cameraId, "cameraId", e, z), A(t.name, "name", e, ue);
      break;
    case g.OBJECT_CREATE:
      if (A(t.objectType, "objectType", e), !Nn.has(t.objectType))
        throw new u("UNSUPPORTED_OBJECT_TYPE", `object.create does not support type: ${t.objectType}`, e);
      if (t.asset !== void 0 || t.url !== void 0 || t.path !== void 0)
        throw new u("BAD_VALUE", "object.create does not accept asset/url/path -- use asset.instantiate", e);
      t.id !== void 0 && A(t.id, "id", e, z), t.name !== void 0 && A(t.name, "name", e, ue), t.position !== void 0 && M(t.position, "position", e), t.rotation !== void 0 && M(t.rotation, "rotation", e), t.size !== void 0 && M(t.size, "size", e);
      break;
    case g.OBJECT_DUPLICATE:
      A(t.objectId, "objectId", e, z), t.id !== void 0 && A(t.id, "id", e, z), t.name !== void 0 && A(t.name, "name", e, ue), t.offset !== void 0 && M(t.offset, "offset", e);
      break;
    case g.OBJECT_DELETE:
      A(t.objectId, "objectId", e, z);
      break;
    case g.OBJECT_RENAME:
      A(t.objectId, "objectId", e, z), A(t.name, "name", e, ue);
      break;
    case g.OBJECT_SET_PARENT:
      A(t.objectId, "objectId", e, z), t.parentId !== null && t.parentId !== void 0 && A(t.parentId, "parentId", e, z);
      break;
    case g.CAMERA_TRANSFORM:
      if (t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), t.position !== void 0 && M(t.position, "position", e), t.target !== void 0 && M(t.target, "target", e), t.frame !== void 0 && x(t.frame, "frame", e), t.position === void 0 && t.target === void 0)
        throw new u("EMPTY_OPERATION", "camera.transform needs position and/or target", e);
      break;
    case g.CAMERA_LOOK_AT:
      if (t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), t.point !== void 0 && M(t.point, "point", e), t.objectId !== void 0 && t.objectId !== null && A(t.objectId, "objectId", e), t.point === void 0 && t.objectId === void 0)
        throw new u("EMPTY_OPERATION", "camera.look_at needs a point or an objectId", e);
      break;
    case g.CAMERA_FRAME_SHOT:
      if (t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), A(t.objectId, "objectId", e), t.frame !== void 0 && x(t.frame, "frame", e), !Ft.includes(t.shot))
        throw new u("BAD_VALUE", `shot must be one of: ${Ft.join(", ")}`, e);
      break;
    case g.CAMERA_FOLLOW:
      t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), Xr(t, e);
      break;
    case g.OBJECT_PERFORM:
      qr(t, e);
      break;
    case g.OBJECT_TRANSFORM:
      if (A(t.objectId, "objectId", e), t.position !== void 0 && M(t.position, "position", e), t.rotation !== void 0 && M(t.rotation, "rotation", e), t.scale !== void 0 && M(t.scale, "scale", e), t.position === void 0 && t.rotation === void 0 && t.scale === void 0)
        throw new u("EMPTY_OPERATION", "object.transform needs position, rotation and/or scale", e);
      break;
    case g.OBJECT_SET_ENABLED:
    case g.OBJECT_SET_LOCKED:
      if (A(t.objectId, "objectId", e), typeof t.value != "boolean")
        throw new u("BAD_VALUE", `${n} needs a boolean value`, e);
      break;
    case g.OBJECT_SET_TAGS:
      if (A(t.objectId, "objectId", e), !Array.isArray(t.tags) || t.tags.some((r) => typeof r != "string"))
        throw new u("BAD_VALUE", "object.set_tags needs a string array", e);
      if (t.tags.length > 64)
        throw new u("BAD_VALUE", "object.set_tags: too many tags", e);
      break;
    case g.OBJECT_SET_ANNOTATION:
      if (A(t.objectId, "objectId", e), t.annotation !== null && (typeof t.annotation != "object" || Array.isArray(t.annotation)))
        throw new u("BAD_VALUE", "object.set_annotation needs an object or null", e);
      break;
    case g.CHARACTER_SET_POSE:
      if (A(t.objectId, "objectId", e), t.pose !== null && (typeof t.pose != "object" || Array.isArray(t.pose)))
        throw new u("BAD_VALUE", "character.set_pose needs a pose object or null", e);
      break;
    case g.CHARACTER_SET_JOINT_ROTATION:
      if (A(t.objectId, "objectId", e), A(t.joint, "joint", e), !Array.isArray(t.rotation) || t.rotation.length !== 4 || !t.rotation.every(ce))
        throw new u("BAD_QUATERNION", "rotation must be [x,y,z,w] of finite numbers", e);
      break;
    case g.CHARACTER_SET_MOTION: {
      A(t.objectId, "objectId", e);
      const r = t.motion;
      if (!r || typeof r != "object" || Array.isArray(r))
        throw new u("BAD_VALUE", "character.set_motion needs a motion object", e);
      A(r.clip_id, "motion.clip_id", e);
      for (const s of ["start_frame", "end_frame", "speed", "offset_seconds"])
        if (r[s] !== void 0 && !ce(r[s]))
          throw new u("BAD_VALUE", `motion.${s} must be a finite number`, e);
      if (ce(r.start_frame) && ce(r.end_frame) && r.end_frame > 0 && r.end_frame <= r.start_frame)
        throw new u("BAD_MOTION_RANGE", "motion end_frame is not after start_frame", e);
      break;
    }
    case g.CHARACTER_CLEAR_MOTION:
      A(t.objectId, "objectId", e);
      break;
    case g.KEYFRAME_UPSERT:
      if (t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), x(t.frame, "frame", e), t.interpolation !== void 0 && !We.includes(t.interpolation))
        throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${t.interpolation}`, e);
      if (t.camera !== void 0) {
        if (!t.camera || typeof t.camera != "object")
          throw new u("BAD_VALUE", "keyframe.upsert camera must be an object", e);
        t.camera.position !== void 0 && M(t.camera.position, "camera.position", e), t.camera.target !== void 0 && M(t.camera.target, "camera.target", e);
        for (const r of ["fov", "roll", "zoom", "near", "far"])
          if (t.camera[r] !== void 0 && !ce(t.camera[r]))
            throw new u("BAD_VALUE", `camera.${r} must be finite`, e);
      }
      break;
    case g.KEYFRAME_REMOVE:
      t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), x(t.frame, "frame", e);
      break;
    case g.KEYFRAME_SET_INTERPOLATION:
      if (t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), x(t.frame, "frame", e), !We.includes(t.interpolation))
        throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${t.interpolation}`, e);
      break;
    case g.TIMELINE_SET_RANGE:
      if (x(t.start, "start", e), x(t.end, "end", e), t.end < t.start)
        throw new u("BAD_RANGE", "range end is before start", e);
      break;
    case g.TIMELINE_SET_DURATION:
      if (!Number.isInteger(t.frames) || t.frames < 1)
        throw new u("BAD_VALUE", "timeline.set_duration needs frames >= 1", e);
      break;
    case g.CUT_UPSERT:
      x(t.start, "start", e), A(t.cameraId, "cameraId", e);
      break;
    case g.CUT_REMOVE:
      x(t.start, "start", e);
      break;
    case g.CUT_SET_CAMERA:
      x(t.start, "start", e), A(t.cameraId, "cameraId", e);
      break;
    case g.CAMERA_PATH_TRANSFORM_KEYS: {
      t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), en(t.frames, "frames", e);
      const r = t.transform;
      if (!r || typeof r != "object" || Array.isArray(r))
        throw new u("BAD_VALUE", "camera.path.transform_keys needs a transform object", e);
      if (!ys.has(r.mode))
        throw new u("BAD_VALUE", "transform.mode must be translate, rotate or scale", e);
      r.mode === "translate" ? M(r.delta, "transform.delta", e) : r.mode === "scale" ? M(r.factors, "transform.factors", e) : M(r.rotationDeg, "transform.rotationDeg", e), r.origin !== void 0 && M(r.origin, "transform.origin", e);
      break;
    }
    case g.CAMERA_PATH_INSERT_KEY:
      t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), x(t.leftFrame, "leftFrame", e), x(t.rightFrame, "rightFrame", e), t.t !== void 0 && be(t.t, "t", e);
      break;
    case g.CAMERA_PATH_DELETE_KEYS:
      t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), en(t.frames, "frames", e);
      break;
    case g.CAMERA_PATH_REDISTRIBUTE_TIMING:
      t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), t.startFrame !== void 0 && x(t.startFrame, "startFrame", e), t.endFrame !== void 0 && x(t.endFrame, "endFrame", e);
      break;
    case g.CAMERA_PATH_APPLY_PRESET:
      if (t.cameraId !== void 0 && A(t.cameraId, "cameraId", e), !ht.includes(t.presetType))
        throw new u("BAD_VALUE", `presetType must be one of: ${ht.join(", ")}`, e);
      if (x(t.startFrame, "startFrame", e), x(t.endFrame, "endFrame", e), t.endFrame <= t.startFrame)
        throw new u("BAD_RANGE", "camera.path.apply_preset endFrame must be after startFrame", e);
      if (t.target !== void 0 && M(t.target, "target", e), t.params !== void 0 && (typeof t.params != "object" || Array.isArray(t.params)))
        throw new u("BAD_VALUE", "camera.path.apply_preset params must be an object", e);
      break;
    default:
      throw new u("UNKNOWN_OPERATION", `Unknown operation type: ${n}`, e);
  }
}
function Is(t, e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    throw new u("BAD_TRANSACTION", "transaction must be an object");
  if (e.version !== q)
    throw new u("UNSUPPORTED_VERSION", `Unsupported API version: ${e.version}`);
  if (typeof e.id != "string" || e.id.length === 0)
    throw new u("BAD_TRANSACTION_ID", "transaction id must be a non-empty string");
  if (Es(t, e.id))
    throw new u("DUPLICATE_TRANSACTION_ID", `transaction id already used: ${e.id}`);
  if (typeof e.description != "string" || e.description.trim().length === 0)
    throw new u("EMPTY_DESCRIPTION", "transaction description must not be empty");
  if (e.baseRevision !== void 0 && (!Number.isInteger(e.baseRevision) || e.baseRevision < 0))
    throw new u(
      "BAD_REVISION",
      "baseRevision must be a non-negative integer"
    );
  if (!Array.isArray(e.operations))
    throw new u("BAD_OPERATIONS", "operations must be an array");
  if (e.operations.length === 0)
    throw new u("NO_OPERATIONS", "transaction has no operations");
  if (e.operations.length > $t)
    throw new u(
      "TOO_MANY_OPERATIONS",
      `transaction has ${e.operations.length} operations (max ${$t})`
    );
  return e.operations.forEach((n, r) => Ts(n, r)), {
    version: q,
    id: e.id,
    baseRevision: e.baseRevision,
    description: e.description.trim(),
    operations: e.operations,
    validateOnly: e.validateOnly === !0
  };
}
const It = ["pos_x", "pos_y", "pos_z"], mt = 1e-9, On = ["auto", "aligned", "free", "corner"];
function B(t, e = 0) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
function X(t) {
  const e = t?.camera?.position;
  return [B(e?.[0]), B(e?.[1]), B(e?.[2])];
}
function we(t, e) {
  return [t[0] - e[0], t[1] - e[1], t[2] - e[2]];
}
function tn(t) {
  return Math.hypot(t[0], t[1], t[2]);
}
function Ye(t, e) {
  return [t[0] * e, t[1] * e, t[2] * e];
}
function ut(t, e, n) {
  const r = X(t), s = e ? X(e) : r, i = n ? X(n) : r, o = Math.max(mt, B(t?.frame) - B(e?.frame, B(t?.frame) - 1)), a = Math.max(mt, B(n?.frame, B(t?.frame) + 1) - B(t?.frame)), c = [0, 0, 0], d = [0, 0, 0];
  for (let l = 0; l < 3; l += 1) {
    const f = (r[l] - s[l]) / o, h = (i[l] - r[l]) / a;
    let p = (f + h) * 0.5;
    e ? n ? f * h <= 0 && (p = 0) : p = f : p = h, c[l] = p * a * (1 / 3), d[l] = -p * o * (1 / 3);
  }
  return { out: c, in: d };
}
function Rn(t, e, n) {
  const r = X(t), s = e ? X(e) : r, i = n ? X(n) : r;
  return {
    out: Ye(we(i, r), 1 / 3),
    in: Ye(we(s, r), 1 / 3)
  };
}
function pt(t, e) {
  const n = t?.tangents?.channels;
  if (!n) return null;
  const r = e === "out" ? "out_y" : "in_y", s = [0, 0, 0];
  let i = !1;
  for (let o = 0; o < 3; o += 1) {
    const a = n[It[o]];
    a && Number.isFinite(Number(a[r])) && (s[o] = Number(a[r]), i = !0);
  }
  return i ? s : null;
}
function qe(t) {
  const e = t?.tangents?.spatial_mode;
  return On.includes(e) ? e : "auto";
}
function _t(t, e = null, n = null) {
  const r = qe(t), s = X(t);
  if (r === "corner") {
    const c = Rn(t, e, n);
    return { in: xe(s, c.in), out: xe(s, c.out), mode: r };
  }
  const i = ut(t, e, n), o = (r === "free" || r === "aligned") && pt(t, "out") || i.out, a = (r === "free" || r === "aligned") && pt(t, "in") || i.in;
  return { in: xe(s, a), out: xe(s, o), mode: r };
}
function xe(t, e) {
  return [t[0] + e[0], t[1] + e[1], t[2] + e[2]];
}
function ks(t) {
  return t.tangents = t.tangents && typeof t.tangents == "object" ? t.tangents : {}, t.tangents.channels = t.tangents.channels && typeof t.tangents.channels == "object" ? t.tangents.channels : {}, t.tangents.channels;
}
function he(t, e, n) {
  const r = ks(t);
  for (let s = 0; s < 3; s += 1) {
    const i = It[s], o = r[i] && typeof r[i] == "object" ? r[i] : {};
    o.mode = "free", o.out_x = 1 / 3, o.in_x = -1 / 3, e === "out" ? o.out_y = n[s] : o.in_y = n[s], o.out_y === void 0 && (o.out_y = 0), o.in_y === void 0 && (o.in_y = 0), r[i] = o;
  }
}
function Xe(t) {
  t.interpolation !== "bezier" && (t.interpolation = "bezier");
}
function Cn(t, e, n) {
  const r = X(t), s = _t(t, e, n);
  he(t, "out", we(s.out, r)), he(t, "in", we(s.in, r));
}
function ao(t, e, n, { prevKey: r = null, nextKey: s = null, breakCoupling: i = !1 } = {}) {
  if (!t || e !== "in" && e !== "out") return t;
  let o = qe(t);
  if (o === "corner") return t;
  o === "auto" && (o = "aligned", t.tangents = t.tangents && typeof t.tangents == "object" ? t.tangents : {}, t.tangents.spatial_mode = "aligned", Cn(t, r, s));
  const a = X(t), c = we([
    B(n?.[0]),
    B(n?.[1]),
    B(n?.[2])
  ], a);
  if (Xe(t), he(t, e, c), o === "aligned" && !i) {
    const d = e === "out" ? "in" : "out", l = pt(t, d) || (d === "out" ? ut(t, r, s).out : ut(t, r, s).in), f = tn(c), h = tn(l) || f || 1, p = f > mt ? Ye(c, -h / f) : Ye(l, 1);
    he(t, d, p);
  }
  return t;
}
function Be(t, e, n) {
  if (!t || e !== "in" && e !== "out") return t;
  const r = X(t);
  return Xe(t), he(t, e, we([
    B(n?.[0]),
    B(n?.[1]),
    B(n?.[2])
  ], r)), t;
}
function co(t, e, { prevKey: n = null, nextKey: r = null } = {}) {
  if (!t || !On.includes(e)) return t;
  if (t.tangents = t.tangents && typeof t.tangents == "object" ? t.tangents : {}, t.tangents.spatial_mode = e, e === "auto") {
    if (t.tangents.channels) {
      for (const s of It) delete t.tangents.channels[s];
      Object.keys(t.tangents.channels).length || delete t.tangents.channels;
    }
    return t.interpolation === "bezier" && (t.interpolation = "smooth"), t;
  }
  if (e === "corner") {
    const s = Rn(t, n, r);
    return Xe(t), he(t, "out", s.out), he(t, "in", s.in), t;
  }
  return Xe(t), Cn(t, n, r), t;
}
const Mn = 1e-9;
function Ss(t, e) {
  if (e === "object") {
    const r = t.transform || {};
    return [
      ...(r.position || [0, 0, 0]).map(Number),
      ...(r.rotation || [0, 0, 0]).map(Number),
      ...(r.size || [1, 1, 1]).map(Number)
    ];
  }
  const n = t.camera || {};
  return [
    ...(n.position || [0, 0, 0]).map(Number),
    ...(n.target || [0, 0, 0]).map(Number),
    Number(n.fov) || 0,
    Number(n.roll) || 0,
    Number(n.zoom) || 1
  ];
}
function Ns(t) {
  const e = t[0]?.length || 0, n = new Array(e).fill(1);
  for (let r = 0; r < e; r += 1) {
    let s = 1 / 0, i = -1 / 0;
    for (const a of t) {
      const c = Number.isFinite(a[r]) ? a[r] : 0;
      c < s && (s = c), c > i && (i = c);
    }
    const o = i - s;
    n[r] = o > Mn ? 1 / o : 0;
  }
  return n;
}
function kt(t, e) {
  const n = t.map((o) => Ss(o, e)), r = Ns(n), s = t.map((o) => o.frame), i = Math.max(1, s[s.length - 1] - s[0]);
  return n.map((o, a) => [
    (s[a] - s[0]) / i,
    ...o.map((c, d) => (Number.isFinite(c) ? c : 0) * r[d])
  ]);
}
function nn(t, e) {
  let n = 0;
  for (let r = 0; r < t.length; r += 1) n += (t[r] - e[r]) ** 2;
  return Math.sqrt(n);
}
function St(t, e, n) {
  let r = 0;
  for (let a = 0; a < e.length; a += 1) r += (n[a] - e[a]) ** 2;
  if (r <= Mn) return nn(t, e);
  let s = 0;
  for (let a = 0; a < e.length; a += 1) s += (t[a] - e[a]) * (n[a] - e[a]);
  const i = Math.max(0, Math.min(1, s / r)), o = e.map((a, c) => a + (n[c] - a) * i);
  return nn(t, o);
}
function Os(t, e, n) {
  const r = /* @__PURE__ */ new Set([0, t.length - 1]), s = [[0, t.length - 1]];
  for (; s.length; ) {
    const [i, o] = s.pop();
    if (o - i < 2) continue;
    let a = -1, c = -1;
    for (let d = i + 1; d < o; d += 1) {
      const l = St(t[d], t[i], t[o]);
      l > a && (a = l, c = d);
    }
    c < 0 || (a > e || n.has(c)) && (r.add(c), s.push([i, c], [c, o]));
  }
  return r;
}
function lo(t, e, { tolerance: n = 0.02, keepFrames: r = [] } = {}) {
  const s = [...t].sort((l, f) => l.frame - f.frame);
  if (s.length <= 2 || n <= 0) return { keys: s, removed: 0 };
  const i = kt(s, e), o = /* @__PURE__ */ new Set(), a = new Set(r);
  s.forEach((l, f) => {
    a.has(l.frame) && o.add(f);
  });
  const c = Os(i, n, o);
  for (const l of o) c.add(l);
  const d = s.filter((l, f) => c.has(f));
  return { keys: d, removed: s.length - d.length };
}
function fo(t, e, { target: n = 2, keepFrames: r = [] } = {}) {
  let s = [...t].sort((c, d) => c.frame - d.frame);
  const i = Math.max(2, Math.round(n));
  if (s.length <= i) return { keys: s, removed: 0 };
  const o = new Set(r), a = s.length;
  for (; s.length > i; ) {
    const c = kt(s, e);
    let d = -1, l = 1 / 0;
    for (let f = 1; f < s.length - 1; f += 1) {
      if (o.has(s[f].frame)) continue;
      const h = St(c[f], c[f - 1], c[f + 1]);
      h < l && (l = h, d = f);
    }
    if (d < 0) break;
    s = s.filter((f, h) => h !== d);
  }
  return { keys: s, removed: a - s.length };
}
function ho(t, e, { mergeWithin: n = 1, epsilon: r = 1e-3, keepFrames: s = [] } = {}) {
  const i = [...t].sort((h, p) => h.frame - p.frame), o = i.length, a = new Set(s), c = [];
  for (const h of i) {
    const p = c[c.length - 1];
    p && h.frame - p.frame <= Math.max(0, n) && !a.has(h.frame) || c.push(h);
  }
  if (c.length <= 2) return { keys: c, removed: o - c.length };
  const d = kt(c, e), l = /* @__PURE__ */ new Set();
  for (let h = 1; h < c.length - 1; h += 1) {
    if (a.has(c[h].frame)) continue;
    const p = l.has(h - 1) ? null : h - 1;
    if (p === null) continue;
    St(d[h], d[p], d[h + 1]) <= r && l.add(h);
  }
  const f = c.filter((h, p) => !l.has(p));
  return { keys: f, removed: o - f.length };
}
function Rs(t, e, { minKeys: n = 0 } = {}) {
  const r = new Set(e), s = t.filter((i) => !r.has(i.frame));
  if (s.length < n) {
    const i = t.filter((o) => r.has(o.frame)).sort((o, a) => o.frame - a.frame);
    for (; s.length < n && i.length; ) s.push(i.shift());
    s.sort((o, a) => o.frame - a.frame);
  }
  return { keys: s, removed: t.length - s.length };
}
function mo(t, e, n, { lastFrame: r = 1 / 0 } = {}) {
  const s = [...e].sort((l, f) => l - f);
  if (!n || !s.length)
    return { keys: [...t], moved: 0, frames: s };
  const i = new Set(s), o = new Set(t.filter((l) => !i.has(l.frame)).map((l) => l.frame)), a = s.map((l) => l + n);
  return a.some((l) => l < 0 || l > r || o.has(l)) || new Set(a).size !== a.length ? { keys: [...t], moved: 0, frames: s } : { keys: t.map((l) => i.has(l.frame) ? { ...l, frame: l.frame + n } : l).sort((l, f) => l.frame - f.frame), moved: s.length, frames: a.sort((l, f) => l - f) };
}
function uo(t, e, n) {
  const r = new Set(e);
  return t.map((s) => r.has(s.frame) ? { ...s, interpolation: n } : s);
}
function po(t, e, n, r = []) {
  const s = new Set(e);
  return t.map((i) => {
    if (!s.has(i.frame)) return i;
    const o = { mode: n, channels: { ...i.tangents?.channels || {} } };
    for (const c of r)
      o.channels[c] = { ...o.channels[c] || {}, mode: n };
    const a = n !== "auto" && i.interpolation !== "bezier" ? "bezier" : i.interpolation;
    return { ...i, interpolation: a, tangents: o };
  });
}
function _o(t, e, n = "camera", r = 0.5) {
  const s = new Set(e), i = [...t].sort((l, f) => l.frame - f.frame), o = [];
  if (i.forEach((l, f) => {
    s.has(l.frame) && o.push(f);
  }), o.length < 2) return t;
  const a = r * 0.5, c = 1 - r, d = i.map((l) => ({
    ...l,
    camera: l.camera ? { ...l.camera, position: [...l.camera.position], target: [...l.camera.target || [0, 0, 0]] } : void 0,
    transform: l.transform ? { ...l.transform, position: [...l.transform.position], rotation: [...l.transform.rotation || [0, 0, 0]] } : void 0
  }));
  for (let l = 0; l < o.length; l += 1) {
    const f = o[l], h = l > 0 ? o[l - 1] : f > 0 ? f - 1 : null, p = l < o.length - 1 ? o[l + 1] : f < i.length - 1 ? f + 1 : null;
    if (h === null || p === null) continue;
    const b = i[h], _ = i[f], E = i[p];
    if (n === "object" && _.transform && b.transform && E.transform)
      for (let y = 0; y < 3; y += 1)
        d[f].transform.position[y] = a * b.transform.position[y] + c * _.transform.position[y] + a * E.transform.position[y], _.transform.rotation && b.transform.rotation && E.transform.rotation && (d[f].transform.rotation[y] = a * b.transform.rotation[y] + c * _.transform.rotation[y] + a * E.transform.rotation[y]);
    else if (_.camera && b.camera && E.camera) {
      for (let y = 0; y < 3; y += 1)
        d[f].camera.position[y] = a * b.camera.position[y] + c * _.camera.position[y] + a * E.camera.position[y], d[f].camera.target[y] = a * (b.camera.target?.[y] ?? 0) + c * (_.camera.target?.[y] ?? 0) + a * (E.camera.target?.[y] ?? 0);
      Number.isFinite(_.camera.roll) && Number.isFinite(b.camera.roll) && Number.isFinite(E.camera.roll) && (d[f].camera.roll = a * b.camera.roll + c * _.camera.roll + a * E.camera.roll), Number.isFinite(_.camera.fov) && Number.isFinite(b.camera.fov) && Number.isFinite(E.camera.fov) && (d[f].camera.fov = a * b.camera.fov + c * _.camera.fov + a * E.camera.fov);
    }
  }
  return d;
}
function _e(t, e, n) {
  return [0, 1, 2].map((r) => t[r] + (e[r] - t[r]) * n);
}
function Cs(t, e, n, r, s) {
  const i = _e(t, e, s), o = _e(e, n, s), a = _e(n, r, s), c = _e(i, o, s), d = _e(o, a, s), l = _e(c, d, s);
  return { left: [t, i, c, l], right: [l, d, a, r], point: l };
}
function Ms(t, e, n, r) {
  const s = new Set(t.map((a) => a.frame)), i = Math.min(n - 1, Math.max(e + 1, r));
  if (!s.has(i)) return i;
  const o = n - e;
  for (let a = 1; a < o; a += 1)
    for (const c of [i - a, i + a])
      if (!(c <= e || c >= n) && !s.has(c))
        return c;
  return -1;
}
function js(t, { leftFrame: e, rightFrame: n, t: r = 0.5 } = {}) {
  const s = [...t].sort((N, S) => N.frame - S.frame), i = s.findIndex((N) => N.frame === e), o = i >= 0 ? i + 1 : -1;
  if (i < 0 || o < 0 || o >= s.length || s[o].frame !== n)
    return { ok: !1, reason: "segment_not_found" };
  if (n - e < 2)
    return { ok: !1, reason: "no_free_frame" };
  const a = Math.min(0.999, Math.max(1e-3, Number.isFinite(r) ? r : 0.5)), c = Math.round(e + a * (n - e)), d = Ms(s, e, n, c);
  if (d < 0) return { ok: !1, reason: "no_free_frame" };
  const l = (d - e) / (n - e), f = s[i], h = s[o], p = i > 0 ? s[i - 1] : null, b = o + 1 < s.length ? s[o + 1] : null, _ = f.interpolation === "bezier" || h.interpolation === "bezier", E = le({ keyframes: s }, d), y = { frame: d, interpolation: _ ? "bezier" : f.interpolation, camera: E };
  if (_) {
    const N = [...f.camera.position], S = _t(f, p, h).out, R = _t(h, f, b).in, L = [...h.camera.position], j = Cs(N, S, R, L, l);
    y.camera = { ...oe(E), position: [...j.point] };
    const v = qe(f);
    (v === "free" || v === "aligned") && Be(f, "out", j.left[1]);
    const I = qe(h);
    (I === "free" || I === "aligned") && Be(h, "in", j.right[2]), Be(y, "in", j.left[2]), Be(y, "out", j.right[1]);
  }
  return { ok: !0, keys: [...s, y].sort((N, S) => N.frame - S.frame), frame: d };
}
function Ds(t, e) {
  const { keys: n, removed: r } = Rs(t, e, { minKeys: 1 });
  return { ok: r > 0, keys: n, removed: r };
}
function gt(t, e) {
  const n = e || t.active_camera_id, r = (t.cameras || []).find((s) => s.id === n);
  if (!r) throw new u("UNKNOWN_CAMERA", `${n} does not exist`);
  return r;
}
function He(t, e) {
  const n = (t.objects || []).find((r) => r.id === e);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e} does not exist`);
  return n;
}
function bt(t, e) {
  const n = se(t, e);
  if (n.asset_kind !== "character")
    throw new u("NOT_A_CHARACTER", `${e} is not a character`);
  return n;
}
function rn(t, e) {
  const n = se(t, e);
  return P(n) ? n : bt(t, e);
}
function W(t, e) {
  const n = gt(t, e);
  if (n.locked)
    throw new u("ENTITY_LOCKED", `${n.id} is locked`);
  return n;
}
function se(t, e) {
  const n = He(t, e);
  if (n.locked)
    throw new u("ENTITY_LOCKED", `${n.id} is locked`);
  return n;
}
function it(t) {
  return (!t.camera || typeof t.camera != "object") && (t.camera = {}), t.camera;
}
function Ee(t, e) {
  return (t.keyframes || []).find((n) => n.frame === e) || null;
}
function ge(t, e, n) {
  e.keyframes = n, e.id === t.active_camera_id && (t.keyframes = n);
}
const ye = m.viewport | m.previews | m.timeline | m.inspector;
function sn(t, e, n) {
  const r = new Set((t.keyframes || []).map((i) => i.frame)), s = e.find((i) => !r.has(i));
  if (s !== void 0)
    throw new u("UNKNOWN_KEYFRAME", `${n}: camera has no key at frame ${s}`);
}
const Ls = {
  [g.ASSET_INSTANTIATE](t, e) {
    const n = new Set((t.objects || []).map((s) => s.id));
    let r;
    try {
      r = bn(e.asset, { point: e.point, rotation: e.rotation, idSeed: e.id, existingIds: n });
    } catch (s) {
      throw new u("BAD_ASSET", `asset.instantiate could not compile: ${s.message}`);
    }
    if (e.parentId) {
      if (!n.has(e.parentId)) throw new u("UNKNOWN_OBJECT", `${e.parentId} does not exist`);
      r.parent_id = e.parentId;
    }
    return e.motion && r.character && (r.character.motion = dt(e.motion)), (t.objects ||= []).push(r), {
      dirtyMask: m.viewport | m.previews | m.outliner | m.inspector,
      outcome: { objectId: r.id, assetId: r.asset_id || null }
    };
  },
  [g.CAMERA_SET_ACTIVE](t, e) {
    return gt(t, e.cameraId), t.active_camera_id = e.cameraId, { dirtyMask: m.viewport | m.previews | m.inspector | m.outliner | m.timeline };
  },
  [g.CAMERA_SET_LOCKED](t, e) {
    return gt(t, e.cameraId).locked = e.value, { dirtyMask: m.outliner | m.inspector | m.viewport };
  },
  [g.CAMERA_CREATE](t, e) {
    const n = ts(t, e);
    return { dirtyMask: m.outliner | m.inspector | m.viewport | m.previews | m.timeline, outcome: n };
  },
  [g.CAMERA_DUPLICATE](t, e) {
    const n = ns(t, e);
    return { dirtyMask: m.outliner | m.inspector | m.viewport | m.previews | m.timeline, outcome: n };
  },
  [g.CAMERA_DELETE](t, e) {
    const n = rs(t, e);
    return { dirtyMask: m.outliner | m.inspector | m.viewport | m.previews | m.timeline, outcome: n };
  },
  [g.CAMERA_RENAME](t, e) {
    W(t, e.cameraId);
    const n = ss(t, e);
    return { dirtyMask: m.outliner | m.inspector, outcome: n };
  },
  [g.CAMERA_SET_PLAYBLAST](t, e) {
    const n = is(t, e);
    return { dirtyMask: m.outliner | m.inspector | m.status, outcome: n };
  },
  [g.CAMERA_TRANSFORM](t, e) {
    const n = W(t, e.cameraId), r = it(n);
    e.position && (r.position = [...e.position]), e.target && (r.target = [...e.target]);
    const s = e.frame === void 0 && n.keyframes?.length === 1;
    if (s || Number.isInteger(e.frame)) {
      const i = s ? n.keyframes[0] : Ee(n, e.frame);
      if (!i) throw new u("UNKNOWN_KEYFRAME", `camera has no key at frame ${e.frame}`);
      i.camera = { ...i.camera }, e.position && (i.camera.position = [...e.position]), e.target && (i.camera.target = [...e.target]);
    }
    return { dirtyMask: m.viewport | m.previews | m.inspector | m.timeline };
  },
  [g.CAMERA_LOOK_AT](t, e) {
    const n = W(t, e.cameraId);
    if (e.objectId !== void 0 && (e.objectId === null || e.objectId === "" ? (n.target_object_id = null, n.id === t.active_camera_id && (t.target_object_id = null)) : (He(t, e.objectId), n.target_object_id = e.objectId, n.id === t.active_camera_id && (t.target_object_id = e.objectId))), e.point) {
      const r = it(n);
      r.target = [...e.point];
      for (const s of n.keyframes || [])
        s.camera = { ...s.camera, target: [...e.point] };
    }
    return { dirtyMask: m.viewport | m.previews | m.inspector | m.timeline };
  },
  [g.CAMERA_FRAME_SHOT](t, e) {
    const n = W(t, e.cameraId), r = He(t, e.objectId), s = e.frame ?? 0;
    if (s >= (t.duration_frames || 0))
      throw new u("FRAME_OUT_OF_RANGE", `frame ${s} is past the timeline`);
    const i = de(t.objects, r, s), o = oe(n.keyframes?.length ? le(n, s, t.objects) : n.camera), a = yn(o, i, e.shot, { person: Q(r) });
    if ((s === 0 || !n.keyframes?.length) && (n.camera = oe(a)), n.keyframes?.length || e.frame !== void 0) {
      const c = Ee(n, s);
      if (c) c.camera = a;
      else {
        const d = [...n.keyframes || [], { frame: s, camera: a, interpolation: "ease" }];
        ge(t, n, d.sort((l, f) => l.frame - f.frame));
      }
    }
    return An(t, n, r, a.target, s), { dirtyMask: m.viewport | m.previews | m.inspector | m.timeline };
  },
  [g.CAMERA_FOLLOW](t, e) {
    return Zr(t, e, W(t, e.cameraId));
  },
  [g.OBJECT_PERFORM]: Qr,
  [g.OBJECT_CREATE](t, e) {
    const n = os(t, e);
    return { dirtyMask: m.viewport | m.previews | m.outliner | m.inspector, outcome: n };
  },
  [g.OBJECT_DUPLICATE](t, e) {
    const n = as(t, e);
    return { dirtyMask: m.viewport | m.previews | m.outliner | m.inspector, outcome: n };
  },
  [g.OBJECT_DELETE](t, e) {
    const n = cs(t, e);
    return { dirtyMask: m.viewport | m.previews | m.outliner | m.inspector, outcome: n };
  },
  [g.OBJECT_RENAME](t, e) {
    se(t, e.objectId);
    const n = ls(t, e);
    return { dirtyMask: m.outliner | m.inspector, outcome: n };
  },
  [g.OBJECT_SET_PARENT](t, e) {
    se(t, e.objectId);
    const n = ds(t, e);
    return { dirtyMask: m.viewport | m.outliner | m.inspector, outcome: n };
  },
  [g.OBJECT_TRANSFORM](t, e) {
    const n = se(t, e.objectId);
    return e.position && (n.position = [...e.position]), e.rotation && (n.rotation = [...e.rotation]), e.scale && (n.size = [...e.scale]), { dirtyMask: m.viewport | m.previews | m.inspector };
  },
  [g.OBJECT_SET_ENABLED](t, e) {
    return se(t, e.objectId).enabled = e.value, { dirtyMask: m.viewport | m.previews | m.outliner | m.inspector };
  },
  [g.OBJECT_SET_LOCKED](t, e) {
    return He(t, e.objectId).locked = e.value, { dirtyMask: m.outliner | m.inspector };
  },
  [g.OBJECT_SET_TAGS](t, e) {
    const n = se(t, e.objectId), r = Yn(e.tags), s = r.length !== e.tags.length ? "some tags were dropped or normalised" : void 0;
    return r.length ? n.tags = r : delete n.tags, { dirtyMask: m.outliner | m.inspector | m.viewport, warning: s };
  },
  [g.OBJECT_SET_ANNOTATION](t, e) {
    const n = se(t, e.objectId), r = e.annotation === null ? null : Gn(e.annotation);
    if (e.annotation && !r)
      throw new u("BAD_ANNOTATION", "annotation failed validation (text, hex colour, anchor)");
    return r ? n.annotation = r : delete n.annotation, { dirtyMask: m.viewport | m.outliner | m.inspector };
  },
  [g.CHARACTER_SET_POSE](t, e) {
    const n = bt(t, e.objectId);
    if (n.character?.motion)
      throw new u("POSE_MOTION_EXCLUSIVE", "clear the motion clip before editing the pose");
    return n.character = {
      ...n.character || {},
      pose: e.pose === null ? Lt(null) : Lt(e.pose)
    }, { dirtyMask: m.viewport | m.previews | m.inspector };
  },
  [g.CHARACTER_SET_JOINT_ROTATION](t, e) {
    const n = bt(t, e.objectId);
    if (n.character?.motion)
      throw new u("POSE_MOTION_EXCLUSIVE", "clear the motion clip before editing the pose");
    if (!Kn(e.rotation))
      throw new u("BAD_QUATERNION", "rotation is not a usable unit quaternion");
    return n.character = {
      ...n.character || {},
      pose: Jn(n.character?.pose, e.joint, e.rotation)
    }, { dirtyMask: m.viewport | m.previews | m.inspector };
  },
  [g.CHARACTER_SET_MOTION](t, e) {
    const n = rn(t, e.objectId), r = dt(e.motion);
    if (!r) throw new u("BAD_MOTION", "motion failed validation (clip_id, speed, range)");
    const s = n.character?.pose || {};
    return n.character = {
      ...n.character || {},
      pose: { preset_id: s.preset_id || "neutral", root_offset: s.root_offset || [0, 0, 0], joints: {} },
      motion: r
    }, { dirtyMask: m.viewport | m.previews | m.timeline | m.inspector };
  },
  [g.CHARACTER_CLEAR_MOTION](t, e) {
    const n = rn(t, e.objectId);
    return n.character ? (n.character = { ...n.character, motion: null }, { dirtyMask: m.viewport | m.previews | m.timeline | m.inspector }) : { dirtyMask: 0 };
  },
  [g.KEYFRAME_UPSERT](t, e) {
    const n = W(t, e.cameraId);
    if (e.frame >= (t.duration_frames || 0))
      throw new u("FRAME_OUT_OF_RANGE", `frame ${e.frame} is past the timeline`);
    n.keyframes ||= [];
    let r = Ee(n, e.frame);
    const s = !r;
    if (!r) {
      const o = Ee(n, 0)?.camera || n.camera || {};
      r = { frame: e.frame, camera: JSON.parse(JSON.stringify(o)), interpolation: "ease" }, n.keyframes.push(r), n.keyframes.sort((a, c) => a.frame - c.frame);
    }
    e.camera && (r.camera = { ...r.camera, ...JSON.parse(JSON.stringify(e.camera)) }), e.interpolation && (r.interpolation = e.interpolation);
    const i = s && !e.camera ? `keyframe at frame ${e.frame} was created from the existing pose (no "camera" given) -- it will not move the camera unless another keyframe with a different position/target exists` : void 0;
    return { dirtyMask: m.viewport | m.previews | m.timeline | m.inspector, warning: i };
  },
  [g.KEYFRAME_REMOVE](t, e) {
    const n = W(t, e.cameraId), r = (n.keyframes || []).length;
    if (n.keyframes = (n.keyframes || []).filter((i) => i.frame !== e.frame), n.keyframes.length === r)
      throw new u("UNKNOWN_KEYFRAME", `camera has no key at frame ${e.frame}`);
    const s = n.keyframes.length === 0 ? "camera has no keyframes left" : void 0;
    return { dirtyMask: m.viewport | m.previews | m.timeline | m.inspector, warning: s };
  },
  [g.KEYFRAME_SET_INTERPOLATION](t, e) {
    const n = W(t, e.cameraId), r = Ee(n, e.frame);
    if (!r) throw new u("UNKNOWN_KEYFRAME", `camera has no key at frame ${e.frame}`);
    if (!We.includes(e.interpolation))
      throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${e.interpolation}`);
    return r.interpolation = e.interpolation, { dirtyMask: m.timeline | m.viewport | m.previews };
  },
  [g.TIMELINE_SET_RANGE](t, e) {
    const n = Math.max(0, (t.duration_frames || 1) - 1);
    if (e.start > n || e.end > n)
      throw new u("FRAME_OUT_OF_RANGE", `range must stay within 0..${n}`);
    return t.playback_range = [e.start, e.end], { dirtyMask: m.timeline | m.status };
  },
  [g.TIMELINE_SET_DURATION](t, e) {
    if (t.duration_frames = e.frames, Array.isArray(t.playback_range)) {
      const n = e.frames - 1;
      t.playback_range = [
        Math.min(t.playback_range[0], n),
        Math.min(t.playback_range[1], n)
      ];
    }
    return { dirtyMask: m.timeline | m.viewport | m.previews | m.status };
  },
  [g.CUT_UPSERT](t, e) {
    const n = fs(t, e);
    return { dirtyMask: m.timeline | m.viewport | m.previews | m.status, outcome: n };
  },
  [g.CUT_REMOVE](t, e) {
    const n = hs(t, e);
    return { dirtyMask: m.timeline | m.viewport | m.previews | m.status, outcome: n };
  },
  [g.CUT_SET_CAMERA](t, e) {
    const n = ms(t, e);
    return { dirtyMask: m.timeline | m.viewport | m.previews | m.status, outcome: n };
  },
  // Semantic Director API path operations (plan section 22): the same pure
  // maths the manual UI's TransformControls wiring / toolbar actions use
  // (viewport/transform-controls-wiring.js, director/methods/scene.js),
  // reached atomically and with the exact same lock/existence checks. No
  // raw Three.js object ever crosses this boundary -- every input/output
  // here is plain JSON (frames, vectors, strings).
  [g.CAMERA_PATH_TRANSFORM_KEYS](t, e) {
    const n = W(t, e.cameraId);
    sn(n, e.frames, "camera.path.transform_keys");
    const r = (n.keyframes || []).filter((o) => e.frames.includes(o.frame)), s = Array.isArray(e.transform.origin) ? e.transform.origin : Wn(r), i = Hn(n.keyframes || [], e.frames, {
      mode: e.transform.mode,
      origin: s,
      delta: e.transform.delta,
      factors: e.transform.factors,
      rotationDeg: e.transform.rotationDeg,
      lookAtActive: Vn(n, t.objects)
    });
    return ge(t, n, i), { dirtyMask: ye };
  },
  [g.CAMERA_PATH_INSERT_KEY](t, e) {
    const n = W(t, e.cameraId), r = js(n.keyframes || [], {
      leftFrame: e.leftFrame,
      rightFrame: e.rightFrame,
      t: e.t
    });
    if (!r.ok)
      throw new u(
        r.reason === "no_free_frame" ? "NO_FREE_FRAME" : "SEGMENT_NOT_FOUND",
        `camera.path.insert_key: could not insert a key between frame ${e.leftFrame} and ${e.rightFrame}`
      );
    return ge(t, n, r.keys), { dirtyMask: ye, outcome: { frame: r.frame } };
  },
  [g.CAMERA_PATH_DELETE_KEYS](t, e) {
    const n = W(t, e.cameraId);
    sn(n, e.frames, "camera.path.delete_keys");
    const r = Ds(n.keyframes || [], e.frames);
    if (!r.ok)
      throw new u("CANNOT_DELETE", "camera.path.delete_keys: a camera track needs at least one key");
    return ge(t, n, r.keys), { dirtyMask: ye, outcome: { removed: r.removed } };
  },
  [g.CAMERA_PATH_REDISTRIBUTE_TIMING](t, e) {
    const n = W(t, e.cameraId), r = [...n.keyframes || []].sort((a, c) => a.frame - c.frame), s = Number.isInteger(e.startFrame) ? e.startFrame : r[0]?.frame, i = Number.isInteger(e.endFrame) ? e.endFrame : r[r.length - 1]?.frame, o = zn(r, { startFrame: s, endFrame: i });
    if (!o.ok) {
      const a = { not_enough_keys: "NOT_ENOUGH_KEYS", invalid_range: "BAD_RANGE", insufficient_frame_slots: "INSUFFICIENT_FRAME_SLOTS" };
      throw new u(a[o.reason] || "BAD_RANGE", `camera.path.redistribute_timing: ${o.reason}`);
    }
    return ge(t, n, o.keys), { dirtyMask: ye };
  },
  [g.CAMERA_PATH_APPLY_PRESET](t, e) {
    const n = W(t, e.cameraId), r = it(n), s = gs({
      type: e.presetType,
      camera: r,
      target: e.target,
      startFrame: e.startFrame,
      endFrame: e.endFrame,
      params: e.params || {}
    });
    if (!s.ok) {
      const i = { unknown_preset: "UNKNOWN_PRESET", invalid_camera: "BAD_VALUE", invalid_range: "BAD_RANGE", insufficient_frame_slots: "INSUFFICIENT_FRAME_SLOTS" };
      throw new u(i[s.reason] || "BAD_VALUE", `camera.path.apply_preset: ${s.reason}`);
    }
    return ge(t, n, s.keyframes), { dirtyMask: ye };
  }
};
function Us({ state: t, operation: e }) {
  const n = Ls[e.type];
  if (!n) throw new u("UNKNOWN_OPERATION", `Unknown operation type: ${e.type}`);
  return n(t, e) || { dirtyMask: 0 };
}
const Ps = 100;
function wt(t, e) {
  if (t === e) return !0;
  if (typeof t != typeof e) return !1;
  if (Array.isArray(t) || Array.isArray(e))
    return !Array.isArray(t) || !Array.isArray(e) || t.length !== e.length ? !1 : t.every((n, r) => wt(n, e[r]));
  if (t && e && typeof t == "object") {
    const n = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    for (const r of n) if (!wt(t[r], e[r])) return !1;
    return !0;
  }
  return !1;
}
function ae(t) {
  return new Map((t || []).map((e) => [e.id, e]));
}
function $s(t, e) {
  const n = [];
  let r = !1;
  const s = (i, o, a, c) => {
    if (!r && !wt(a, c)) {
      if (n.length >= Ps) {
        r = !0;
        return;
      }
      n.push({ entity: i, field: o, before: a ?? null, after: c ?? null });
    }
  };
  return Bs(t, e, s), zs(t, e, s), Hs(t, e, s), Ws(t, e, s), Vs(t, e, s), Ks(t, e, s), { changes: n, truncated: r };
}
const xs = ["fov", "roll", "zoom", "near", "far", "camera_type"];
function Bs(t, e, n) {
  const r = ae(t?.cameras), s = ae(e?.cameras);
  for (const i of r.keys())
    s.has(i) || n(i, "camera", "present", null);
  for (const [i, o] of s) {
    const a = r.get(i);
    if (!a) {
      n(i, "camera", null, "present");
      continue;
    }
    n(i, "name", a.name, o.name), n(i, "locked", !!a.locked, !!o.locked), n(i, "muted", !!a.muted, !!o.muted), n(i, "solo", !!a.solo, !!o.solo), n(i, "target_object_id", a.target_object_id ?? null, o.target_object_id ?? null), n(i, "position", a.camera?.position, o.camera?.position), n(i, "target", a.camera?.target, o.camera?.target);
    for (const c of xs)
      n(i, c, a.camera?.[c], o.camera?.[c]);
  }
}
const Fs = ["position", "target", "fov", "roll", "zoom", "near", "far", "camera_type"];
function zs(t, e, n) {
  const r = ae(t?.cameras), s = ae(e?.cameras);
  for (const [i, o] of s) {
    const a = r.get(i), c = new Map((a?.keyframes || []).map((f) => [f.frame, f])), d = new Map((o.keyframes || []).map((f) => [f.frame, f])), l = `${i}@keyframes`;
    for (const [f, h] of c)
      d.has(f) || n(l, `frame_${f}`, h.interpolation ?? "present", null);
    for (const [f, h] of d) {
      const p = c.get(f);
      if (!p) {
        n(l, `frame_${f}`, null, h.interpolation ?? "present");
        continue;
      }
      for (const b of Fs)
        n(l, `frame_${f}_${b}`, p.camera?.[b], h.camera?.[b]);
      n(l, `frame_${f}_interpolation`, p.interpolation, h.interpolation);
    }
  }
}
function Ws(t, e, n) {
  const r = ae(t?.objects), s = ae(e?.objects);
  for (const [i, o] of s) {
    const c = r.get(i)?.character?.pose?.joints || {}, d = o.character?.pose?.joints || {}, l = /* @__PURE__ */ new Set([...Object.keys(c), ...Object.keys(d)]);
    for (const f of l)
      n(`${i}#${f}`, "joint_rotation", c[f] ?? null, d[f] ?? null);
  }
}
function Hs(t, e, n) {
  const r = ae(t?.objects), s = ae(e?.objects);
  for (const [i] of r)
    s.has(i) || n(i, "object", "present", null);
  for (const [i, o] of s) {
    const a = r.get(i);
    if (!a) {
      n(i, "object", null, "present");
      continue;
    }
    n(i, "position", a.position, o.position), n(i, "rotation", a.rotation, o.rotation), n(i, "size", a.size, o.size), n(i, "name", a.name, o.name), n(i, "enabled", a.enabled !== !1, o.enabled !== !1), n(i, "locked", !!a.locked, !!o.locked), n(i, "tags", a.tags || [], o.tags || []), n(i, "annotation", a.annotation ?? null, o.annotation ?? null);
    const c = a.character?.pose?.preset_id ?? null, d = o.character?.pose?.preset_id ?? null;
    n(i, "pose_preset", c, d);
    const l = a.character?.motion?.clip_id ?? null, f = o.character?.motion?.clip_id ?? null;
    n(i, "motion_clip_id", l, f);
  }
}
function Vs(t, e, n) {
  n("timeline", "duration_frames", t?.duration_frames, e?.duration_frames), n("timeline", "playback_range", t?.playback_range ?? null, e?.playback_range ?? null);
}
function Ks(t, e, n) {
  const r = new Map((t?.sequence?.cuts || []).map((i) => [i.start, i])), s = new Map((e?.sequence?.cuts || []).map((i) => [i.start, i]));
  for (const [i, o] of r)
    s.has(i) || n(`cut_${i}`, "cut", o.camera_id, null);
  for (const [i, o] of s) {
    const a = r.get(i);
    a ? n(`cut_${i}`, "cut_camera_id", a.camera_id, o.camera_id) : n(`cut_${i}`, "cut", null, o.camera_id);
  }
}
function Js(t) {
  return typeof structuredClone == "function" ? structuredClone(t) : JSON.parse(JSON.stringify(t));
}
function Et(t) {
  return Number.isInteger(t.directorRevision) ? Math.max(0, t.directorRevision) : 0;
}
function ot(t, e, n) {
  return {
    ok: !1,
    version: q,
    revision: Et(t),
    id: e ?? null,
    applied: 0,
    error: {
      code: n.code || "INTERNAL",
      operationIndex: n.operationIndex ?? null,
      message: n.message,
      ...n.details ? { details: n.details } : {}
    }
  };
}
function Gs(t) {
  const e = (t.state.cameras || []).find(
    (n) => n.id === t.state.active_camera_id
  ) || t.state.cameras?.[0] || null;
  return e ? (t.state.keyframes = e.keyframes, t.state.camera = oe(e.camera), t.camera = oe(e.camera), e) : null;
}
function Ys(t, e) {
  e && (t.camera = le(
    e,
    t.frame ?? 0,
    t.state.objects || []
  ));
}
async function qs(t, e, n) {
  const r = n.some((o) => o.resourceRefresh === !0), s = e.operations.filter((o) => o.type === g.OBJECT_DELETE).map((o) => o.objectId);
  for (const o of s)
    t.removeObjectResources?.(o);
  const i = e.operations.some((o) => o.type === g.ASSET_INSTANTIATE);
  (r || i) && await t.restoreAssets?.();
}
function Xs(t, e, n) {
  if (typeof t.requestUiUpdate == "function") {
    t.requestUiUpdate(e, n);
    return;
  }
  t.camera = t.sampleCamera?.(t.state, t.frame) ?? t.camera, t.refreshObjects?.(), t.refreshKeys?.(), t.refreshInspector?.(), t.render?.();
}
function Qs(t, e) {
  let n;
  try {
    n = Is(t, e);
  } catch (f) {
    if (f instanceof u) return ot(t, e?.id, f);
    throw f;
  }
  const r = Et(t);
  if (n.baseRevision !== void 0 && n.baseRevision !== r)
    return ot(
      t,
      n.id,
      new u(
        "STALE_REVISION",
        "Scene changed since the caller read it",
        null,
        {
          expected: r,
          received: n.baseRevision
        }
      )
    );
  const s = Js(t.state);
  let i = 0;
  const o = [], a = [];
  for (let f = 0; f < n.operations.length; f += 1)
    try {
      const h = Us({ ui: t, state: s, operation: n.operations[f] });
      i |= h?.dirtyMask || 0, h?.warning && o.push(h.warning), h?.outcome && a.push({ index: f, ...h.outcome });
    } catch (h) {
      if (h instanceof u)
        return (h.operationIndex === null || h.operationIndex === void 0) && (h.operationIndex = f), ot(t, n.id, h);
      throw h;
    }
  if (n.validateOnly) {
    const { changes: f, truncated: h } = $s(t.state, s);
    return {
      ok: !0,
      version: q,
      revision: r,
      id: n.id,
      applied: n.operations.length,
      warnings: o,
      outcomes: a,
      dirtyMask: i,
      validateOnly: !0,
      changes: f,
      ...h ? { truncated: !0 } : {}
    };
  }
  t.checkpoint?.(n.description), t.state = Te(s);
  const c = Gs(t);
  ws(t, n.id), t.serialize?.(), Ys(t, c), Xs(t, i, `director-api:${n.id}`);
  const d = {
    ok: !0,
    version: q,
    baseRevision: r,
    revision: Et(t),
    id: n.id,
    applied: n.operations.length,
    warnings: o,
    outcomes: a,
    dirtyMask: i
  }, l = qs(t, n, a).catch((f) => {
    console.warn("OmniCam: resource reconciliation failed", f), o.push({
      code: "VIEWPORT_RESOURCE_RECONCILE_FAILED",
      message: "The scene change was committed, but one or more viewport resources could not be refreshed."
    }), t.setStatus?.("The scene change was committed, but one or more viewport resources could not be refreshed.");
  });
  return Object.defineProperty(d, "_reconciliation", { value: l, enumerable: !1 }), d;
}
function Zs(t) {
  return {
    query: (e) => hr(t, e),
    execute: (e) => Qs(t, e)
  };
}
function ei(t) {
  return t.directorApi = Zs(t), t.directorApi;
}
const V = "/majoor/omnicam/library";
function ti(t, e) {
  const n = typeof window < "u" && (window.app?.api || window.__omnicamApi) || null;
  if (!n?.fetchApi) throw new Error("ComfyUI API is unavailable");
  return n.fetchApi(t, e);
}
async function ni(t) {
  let e = null;
  try {
    e = await t.json();
  } catch {
    e = null;
  }
  if (t.ok === !1) {
    const n = e?.error?.code || `HTTP_${t.status || 0}`, r = e?.error?.message || t.statusText || n, s = new Error(r);
    throw s.code = n, s.status = t.status || 0, s;
  }
  return e ?? {};
}
function on(t = {}) {
  const e = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    s == null || s === "" || e.set(r, String(s));
  const n = e.toString();
  return n ? `?${n}` : "";
}
function ri({ fetchApi: t = ti } = {}) {
  const e = (n, r) => Promise.resolve(t(n, r)).then(ni);
  return {
    list(n = {}) {
      const { kind: r, tag: s, search: i, offset: o, limit: a } = n, c = { tag: s, search: i, offset: o, limit: a };
      return r && r !== "all" && (c.kind = r), e(`${V}${on(c)}`);
    },
    get(n) {
      return e(`${V}/${encodeURIComponent(n)}`);
    },
    register(n) {
      return e(`${V}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(n)
      });
    },
    patch(n, r) {
      return e(`${V}/${encodeURIComponent(n)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(r)
      });
    },
    remove(n) {
      return e(`${V}/${encodeURIComponent(n)}`, { method: "DELETE" });
    },
    /** Drop rows whose model file is gone, and previews nothing uses. */
    cleanup() {
      return e(`${V}/cleanup`, { method: "POST" });
    },
    importModel(n, r = {}) {
      const s = new FormData();
      return s.append("file", n, r.filename || n.name || "model.glb"), e(`${V}/import${on(r)}`, { method: "POST", body: s });
    },
    uploadThumbnail(n, r, s = "thumb.webp") {
      const i = new FormData();
      return i.append("file", r, s), e(`${V}/thumbnail/${encodeURIComponent(n)}`, {
        method: "POST",
        body: i
      });
    },
    listPoses() {
      return e(`${V}/poses`);
    },
    savePose(n) {
      return e(`${V}/poses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(n)
      });
    },
    deletePose(n) {
      return e(`${V}/poses/${encodeURIComponent(n)}`, { method: "DELETE" });
    }
  };
}
const w = (t, e) => ({ y: t, ...e ? { clip: e } : {} }), Nt = {
  living_room: [
    ["environment.room_01", 0, 0, 0],
    ["prop.rug_01", 0, 0, 0, w(0.05)],
    ["prop.sofa_01", 0, -1.6, 0, w(0.05)],
    ["prop.coffee_table_01", 0, -0.2, 0, w(0.065)],
    ["prop.armchair_01", -2, 0, 70, w(0.05)],
    ["prop.bookcase_01", 2.2, -2.15, 0, w(0.05)],
    ["prop.floor_lamp_01", 1.42, -2, 0, w(0.05)],
    ["prop.potted_plant_01", -2.45, -1.95, 0, w(0.05)],
    ["prop.picture_frame_01", 0.2, -2.32, 0, w(1.5)],
    ["prop.laptop_01", 0.2, -0.2, 180, w(0.48)],
    ["character.human_female_01", -0.45, -1.4, 0, w(0.12, "Sit")],
    ["character.human_male_01", 1.7, -0.1, -100, w(0.05, "Talk")]
  ],
  bedroom: [
    ["environment.room_01", 0, 0, 0],
    ["prop.rug_01", 0, 0.5, 0, w(0.05)],
    ["prop.bed_01", 0.5, -1.25, 0, w(0.065)],
    ["prop.cabinet_01", -2.4, -1.1, 90, w(0.05)],
    ["prop.television_01", -2.4, -1.1, 90, w(0.95)],
    ["prop.floor_lamp_01", 1.75, -2, 0, w(0.05)],
    ["prop.armchair_01", -2.1, 1.3, 110, w(0.05)],
    ["prop.potted_plant_01", -2.5, -2.05, 0, w(0.05)],
    ["prop.picture_frame_01", 0.5, -2.32, 0, w(1.55)],
    ["character.human_neutral_01", -0.9, 0.8, 30, w(0.065, "Idle")]
  ],
  office: [
    ["environment.room_01", 0, 0, 0],
    ["prop.desk_01", -1.3, -0.7, 180, w(0.05)],
    ["prop.monitor_01", -1.3, -0.85, 0, w(0.8)],
    ["prop.chair_01", -1.3, 0.1, 180, w(0.05)],
    ["character.human_male_01", -1.3, 0.02, 180, w(0.05, "Sit")],
    ["prop.desk_01", 1.2, -0.7, 180, w(0.05)],
    ["prop.laptop_01", 1.2, -0.7, 0, w(0.8)],
    ["prop.chair_01", 1.2, 0.15, 180, w(0.05)],
    ["prop.bookcase_01", 2.2, -2.15, 0, w(0.05)],
    ["prop.bookcase_01", 1.25, -2.15, 0, w(0.05)],
    ["prop.potted_plant_01", -2.45, -1.95, 0, w(0.05)],
    ["prop.trash_bin_01", -2.4, -0.6, 0, w(0.05)],
    ["character.human_female_01", 0, 0.5, -60, w(0.05, "Talk")]
  ],
  bar: [
    ["environment.room_01", 0, 0, 0],
    ["prop.bar_counter_01", 0.4, -1, 0, w(0.05)],
    ["prop.stool_01", -0.4, -0.35, 0, w(0.05)],
    ["prop.stool_01", 0.4, -0.35, 0, w(0.05)],
    ["prop.stool_01", 1.2, -0.35, 0, w(0.05)],
    ["prop.bookcase_01", 0.1, -2.15, 0, w(0.05)],
    ["prop.bookcase_01", 1.05, -2.15, 0, w(0.05)],
    ["prop.barrel_01", 2.35, -2, 0, w(0.05)],
    ["prop.barrel_01", 2.35, -1.3, 0, w(0.05)],
    ["prop.round_table_01", -1.9, 1, 0, w(0.05)],
    ["prop.chair_01", -1.9, 0.3, 0, w(0.05)],
    ["prop.chair_01", -1.2, 1, -90, w(0.05)],
    ["character.human_male_01", 0.5, -1.65, 0, w(0.05, "Talk")],
    ["character.human_female_01", -1.9, 0.38, 0, w(0.05, "Sit")],
    ["character.human_neutral_01", 1.7, 0.2, 200, w(0.05, "Idle")]
  ],
  corridor: [
    ["environment.corridor_01", 0, 4, 0],
    ["environment.corridor_01", 0, -4, 0],
    ["prop.trash_bin_01", 0.75, 1.3, 0, w(0.05)],
    ["prop.potted_plant_01", -0.75, -1.3, 0, w(0.05)],
    ["prop.bench_01", 0.8, -4, -90, w(0.05)],
    ["prop.picture_frame_01", -1.03, 5.3, 90, w(1.45)],
    ["character.human_male_01", 0.25, 0.4, 180, w(0.05, "Talk")],
    ["character.human_female_01", -0.2, -0.7, 0, w(0.05, "Idle")]
  ],
  cafe_terrace: [
    ["environment.shop_01", 0, -6.4, 0],
    ["prop.round_table_01", -2.2, 0, 0],
    ["prop.cafe_umbrella_01", -2.2, 0, 0],
    ["prop.chair_01", -2.95, 0, 90],
    ["prop.chair_01", -1.45, 0, -90],
    ["prop.round_table_01", 1.4, 0.6, 0],
    ["prop.cafe_umbrella_01", 1.4, 0.6, 0],
    ["prop.chair_01", 0.65, 0.6, 90],
    ["prop.chair_01", 2.15, 0.6, -90],
    ["prop.potted_plant_01", -3.3, -1.7, 0],
    ["prop.potted_plant_01", 1.9, -1.7, 0],
    ["prop.street_lamp_01", 4.4, 1.5, 0],
    ["vehicle.bicycle_01", 4.2, -1.4, 90],
    ["character.human_female_01", -2.87, 0, 90, w(0, "Sit")],
    ["character.human_male_01", -1.53, 0, -90, w(0, "Sit")],
    ["character.human_neutral_01", 0.1, -1, 30, w(0, "Idle")]
  ],
  street: [
    ["environment.road_01", 0, 0, 0],
    ["environment.crosswalk_01", 0, -8, 0],
    ["environment.road_01", 0, -16, 0],
    ["environment.road_01", 0, -28, 0],
    ["environment.shop_01", -9.8, 1.5, 90],
    ["environment.apartment_01", -10.6, -9, 90],
    ["environment.shop_01", -9.8, -19.5, 90],
    ["environment.apartment_01", 10.6, -0.5, -90],
    ["environment.shop_01", 9.8, -11, -90],
    ["environment.apartment_01", 10.6, -21.5, -90],
    ["environment.tower_01", 0, -52, 0],
    ["vehicle.sedan_01", 1.8, -14, 180, w(0.05)],
    ["vehicle.taxi_01", -1.8, -3.5, 0, w(0.05)],
    ["vehicle.bus_01", -1.8, -21, 0, w(0.05)],
    ["prop.street_lamp_01", -3.3, 3.5, 90, w(0.17)],
    ["prop.street_lamp_01", 3.3, -13, -90, w(0.17)],
    ["prop.street_lamp_01", -3.3, -17, 90, w(0.17)],
    ["prop.traffic_light_01", 3.8, -5.6, 0, w(0.17)],
    ["prop.traffic_light_01", -3.8, -10.4, 180, w(0.17)],
    ["prop.bus_stop_01", 4.2, 1.5, -90, w(0.17)],
    ["prop.hydrant_01", -4, -1, 90, w(0.17)],
    ["prop.trash_bin_01", -4.6, 4.5, 0, w(0.17)],
    ["character.human_male_01", 4, 1.6, -90, w(0.17, "Idle")],
    ["character.human_female_01", -4.2, 1, 60, w(0.17, "Wave")],
    ["character.human_child_01", -4.2, 0.1, 60, w(0.17, "Idle")]
  ],
  park: [
    ["environment.pond_01", -4.5, -5, 0],
    ["environment.tree_01", -7, -1.5, 0],
    ["environment.tree_01", 5, -6, 40],
    ["environment.tree_01", 0.5, -9.5, 90],
    ["environment.tree_01", 7.5, -0.5, 160],
    ["environment.bush_01", 2.6, -3.6, 0],
    ["environment.bush_01", -1.2, -7.5, 60],
    ["environment.rock_01", -8, -5.5, 0],
    ["environment.fence_01", 3, -11.5, 0],
    ["environment.fence_01", 5, -11.5, 0],
    ["environment.fence_01", 1, -11.5, 0],
    ["environment.fence_01", -1, -11.5, 0],
    ["environment.fence_01", -3, -11.5, 0],
    ["prop.bench_01", 0, -2, 0],
    ["prop.street_lamp_01", 1.7, -2.3, 0],
    ["prop.trash_bin_01", -1.4, -2, 0],
    ["vehicle.bicycle_01", 3.4, -0.4, 60],
    ["character.human_female_01", 0.35, -1.92, 0, w(0, "Sit")],
    ["character.human_child_01", -1.2, 0.2, 160, w(0, "Wave")]
  ],
  camp: [
    ["prop.campfire_01", 0, 0, 0],
    ["prop.tent_01", -3.4, -2.2, -40],
    ["environment.log_01", 0, -1.7, 0],
    ["environment.log_01", 1.9, 0, 90],
    ["environment.pine_01", -6.5, -5, 0],
    ["environment.pine_01", -3, -7, 50],
    ["environment.pine_01", 0.5, -8.5, 20],
    ["environment.pine_01", 4, -6.5, 80],
    ["environment.pine_01", 7, -3.5, 10],
    ["environment.pine_01", -8, -0.5, 35],
    ["environment.tree_01", 5.5, -9.5, 0],
    ["environment.tree_01", -6, -9, 70],
    ["environment.rock_01", 3.6, -3, 0],
    ["environment.bush_01", -5, -2.8, 0],
    ["environment.bush_01", 5.6, -1.2, 30],
    ["prop.crate_01", -1.8, -2.9, 20],
    ["character.human_male_01", -0.4, -1.6, 0, w(0, "Sit")],
    ["character.human_female_01", -1.7, 0.4, 100, w(0, "Crouch")]
  ],
  depot: [
    ["environment.warehouse_01", 0, -15, 0],
    ["environment.container_01", -7, -3.5, 0],
    ["environment.container_01", -9.6, -3.5, 0],
    ["environment.container_01", -8.3, -3.5, 0, w(2.6)],
    ["vehicle.truck_01", 5.5, -5.5, 25],
    ["prop.crate_01", -2.6, -3.5, 10],
    ["prop.crate_01", -1.7, -3.7, -5],
    ["prop.crate_01", -2.2, -3.6, 30, w(0.8)],
    ["prop.oil_drum_01", -4.6, -4.4, 0],
    ["prop.oil_drum_01", -3.9, -4.5, 0],
    ["prop.oil_drum_01", -4.3, -3.8, 0],
    ["prop.traffic_cone_01", 1, 0.6, 0],
    ["prop.traffic_cone_01", 2.4, 1.4, 0],
    ["prop.cardboard_box_01", -1, -2.7, 15],
    ["character.human_male_01", -1.4, -1.2, 40, w(0, "Talk")],
    ["character.human_neutral_01", -0.3, -0.5, 215, w(0, "Idle")]
  ]
}, si = () => ({
  living_room: O("Living room"),
  bedroom: O("Bedroom"),
  office: O("Office"),
  bar: O("Bar"),
  corridor: O("Corridor"),
  cafe_terrace: O("Café terrace"),
  street: O("City street"),
  park: O("Park"),
  camp: O("Forest camp"),
  depot: O("Industrial depot")
}), Qe = Object.freeze(Object.keys(Nt));
function ii(t = "") {
  const e = si(), n = String(t).trim().toLowerCase();
  return Qe.map((r) => ({ id: `set.${r}`, name: e[r], kind: "set", tags: [], pieces: Nt[r].length })).filter((r) => !n || r.id.includes(n) || r.name.toLowerCase().includes(n));
}
const jn = (t) => Nt[String(t).replace(/^set\./, "")] || null;
function Ot(t) {
  return [...new Set((jn(t) || []).map(([e]) => `omnicam.${e}`))];
}
function go(t, e) {
  if (!Array.isArray(t) || !Array.isArray(e)) return 0;
  const [n, r] = [t[0] - e[0], t[2] - e[2]];
  return Math.hypot(n, r) < 1e-3 ? 0 : Math.round(Math.atan2(n, r) / (Math.PI / 4)) * 45;
}
function oi(t, e, { point: n = [0, 0, 0], yaw: r = 0, seed: s } = {}) {
  const i = `${t.id.replace(".", "_")}_${s}`;
  return [
    { type: "object.create", objectType: "null", id: i, name: t.name, position: n, rotation: [0, r, 0], size: [1, 1, 1] },
    ...jn(t.id).map(([o, a, c, d, l = {}], f) => ({
      type: "asset.instantiate",
      asset: e.get(`omnicam.${o}`),
      id: `${s}_${f + 1}`,
      point: [a, l.y || 0, c],
      rotation: [0, d, 0],
      parentId: i,
      ...l.clip ? { motion: { clip_id: l.clip } } : {}
    }))
  ];
}
const ai = 400, ci = 20, at = (t) => t.available !== !1, li = (t) => (t.animations || []).map((e) => e.clip);
function di(t) {
  const e = Array.isArray(t.base_size) ? t.base_size.map(Number) : [], n = e.length === 3 && e.some((s) => s !== 1), r = li(t);
  return [
    t.id,
    t.name,
    ...n ? [e.map((s) => Number(s.toFixed(2))).join(" x ")] : [],
    ...r.length ? [`clips: ${r.slice(0, 40).join(", ")}`] : []
  ].join(" | ");
}
function fi(t) {
  const e = ri({ fetchApi: (r, s) => t.fetchApi(r, s) });
  async function n() {
    const r = [];
    let s = 1;
    for (; r.length < Math.min(s, ai); ) {
      const i = await e.list({ offset: r.length, limit: 200 });
      if (!i.items?.length) break;
      r.push(...i.items), s = Number(i.total) || r.length;
    }
    return r.filter((i) => at(i) && i.kind !== "helper");
  }
  return {
    async describe() {
      return {
        sets: Object.fromEntries(ii().map((r) => [r.id, `${r.name}: ${Ot(r.id).map((s) => s.split(".").pop().replace(/_\d+$/, "")).join(", ")}`])),
        models: (await n()).map(di)
      };
    },
    /** The trusted definition of `id`, or null when it cannot be placed. */
    async definition(r) {
      try {
        const { asset: s } = await e.get(r);
        return s && at(s) ? s : null;
      } catch (s) {
        if (s.status === 404) return null;
        throw s;
      }
    },
    async search({ kind: r, search: s } = {}) {
      return ((await e.list({ kind: r || "all", search: String(s || ""), limit: ci })).items || []).filter(at).map((o) => ({
        id: o.id,
        name: o.name,
        kind: o.kind,
        tags: [...o.tags || []],
        animations: (o.animations || []).map((a) => ({ id: a.id, name: a.name, clip: a.clip }))
      }));
    }
  };
}
function hi(t) {
  const e = t.cardMediaById ?? t.workbench?.cardMediaById, n = ["image", "video"].some((r) => Xn(t.node, r));
  return !!(e?.has("subject") || n);
}
function mi(t, e) {
  const n = t.state?.objects?.find((r) => r.id === "subject");
  return !n || n.type !== "card" || n.enabled === !1 || n.locked ? [] : n.asset || n.keyframes?.length || hi(t) ? [] : e.some((r) => r.type === "asset.instantiate") ? e.some((r) => Object.values(r).includes("subject")) ? [] : [{ type: "object.set_enabled", objectId: "subject", value: !1 }] : [];
}
const Rt = "asset.instantiate_by_id", Ct = "asset.place_set", ui = ["objectId", "parentId"], pi = ["to", "at", "prop", "vehicle"];
function Re(t, e) {
  throw Object.assign(new Error(e), { code: t });
}
const Ie = (t) => String(t ?? "").split("|")[0].trim(), _i = (t) => Object.fromEntries(
  Object.entries(t).map(([e, n]) => [e[0].toLowerCase() + e.slice(1), n])
), an = (t) => t.point ?? t.position;
function gi(t, e) {
  const n = e.motion?.clip_id ?? e.clip;
  if (!n) return;
  const r = t.animations || [], s = String(n).toLowerCase(), i = r.find((o) => [o.clip, o.name, o.id].some((a) => String(a).toLowerCase() === s));
  return i || Re("UNKNOWN_CLIP", `${t.id} has no clip "${n}". Its clips: ${r.map((o) => o.clip).join(", ") || "none"}`), { ...e.motion, clip_id: i.clip };
}
async function cn(t, e) {
  const n = Ie(e);
  return n || Re("UNKNOWN_ASSET", "assetId is required"), await t.definition(n) || (n.startsWith("omnicam.") ? null : await t.definition(`omnicam.${n}`)) || Re("UNKNOWN_ASSET", `Unknown catalogue asset: ${n}. ${await bi(t, n)}`);
}
async function bi(t, e) {
  const n = e.split(".").pop().replace(/_\d+$/, "");
  if (Qe.includes(n)) return `"set.${n}" is a set: add it with {"type": "asset.place_set", "setId": "set.${n}"}.`;
  const r = await t.search({ search: n });
  return r.length ? `Use one of: ${r.slice(0, 8).map((s) => s.id).join(", ")}.` : "The catalogue has nothing like it: remove that operation.";
}
function wi(t) {
  const e = new Set(t.filter((n) => n.type === Rt).map((n) => Ie(n.assetId).replace(/^omnicam\./, "")));
  for (const { type: n, setId: r } of t) {
    if (n !== Ct) continue;
    const s = Ot(Ie(r)).filter((i) => e.has(i.replace(/^omnicam\./, "")));
    s.length > 1 && Re("ALREADY_IN_SET", `${Ie(r)} already contains ${s.join(", ")}. Remove the asset.place_set operation and keep your own models, or keep the set and remove those models.`);
  }
}
async function Ei(t, e, n) {
  const r = n.map(_i), s = new Set((t.state?.objects || []).map((c) => c.id)), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = [];
  wi(r);
  for (const [c, d] of r.entries()) {
    if (d.type === Rt) {
      const h = await cn(e, d.assetId), p = String(d.id || `${h.id.split(".").pop()}_${Date.now().toString(36)}${c}`), b = bn(h, { idSeed: p, existingIds: s });
      s.add(b.id), i.set(p, b.id), o.set(b.id, b.size);
      const _ = gi(h, d), E = i.get(d.parentId) ?? d.parentId;
      a.push({
        type: "asset.instantiate",
        asset: h,
        id: p,
        point: an(d),
        ...d.rotation ? { rotation: d.rotation } : {},
        ...E ? { parentId: E } : {},
        ..._ ? { motion: _ } : {}
      });
      continue;
    }
    if (d.type === Ct) {
      const h = Ie(d.setId).replace(/^set\./, "");
      Qe.includes(h) || Re("UNKNOWN_SET", `Unknown set: ${d.setId}. Sets: ${Qe.map((E) => `set.${E}`).join(", ")}`);
      const p = new Map(await Promise.all(
        Ot(h).map(async (E) => [E, await cn(e, E)])
      )), b = String(d.id || Date.now().toString(36)), _ = oi({ id: `set.${h}`, name: d.name || h }, p, {
        point: an(d),
        yaw: Number(d.rotation?.[1]) || 0,
        seed: b
      });
      s.add(_[0].id), i.set(b, _[0].id), a.push(..._);
      continue;
    }
    const l = { ...d }, f = (h, p) => {
      for (const b of p) !s.has(h[b]) && i.has(h[b]) && (h[b] = i.get(h[b]));
    };
    if (f(l, ui), Array.isArray(l.steps)) {
      l.steps = l.steps.map((h) => ({ ...h }));
      for (const h of l.steps) f(h, pi);
    }
    l.type === "object.transform" && Array.isArray(l.scale) && o.has(l.objectId) && (l.scale = l.scale.map((h, p) => h * o.get(l.objectId)[p])), l.type === "object.create" && l.id && s.add(l.id), a.push(l);
  }
  return [...a, ...mi(t, a)];
}
const yi = 80, Ce = (t) => (t || []).map((e) => Number(Number(e).toFixed(2)));
function Ai({ keyframes: t }) {
  if (!(t?.length > 1)) return {};
  const [e, n] = [t[0], t.at(-1)];
  return { moves: { fromFrame: e.frame, toFrame: n.frame, to: Ce(n.transform.position) } };
}
function Dn(t) {
  return (t.state?.objects || []).slice(0, yi).map((e) => ({
    id: e.id,
    name: e.name,
    type: e.asset_id || e.type,
    position: Ce(e.position),
    rotation: Ce(e.rotation),
    ...Ai(e),
    ...e.parent_id ? { parentId: e.parent_id } : {},
    ...e.enabled === !1 ? { hidden: !0 } : {}
  }));
}
async function ln(t, e) {
  const { state: n } = t, r = n.cameras?.find((i) => i.id === n.active_camera_id), s = r?.keyframes?.[0]?.camera || r?.camera || t.camera;
  return {
    timeline: { duration_frames: n.duration_frames, fps: n.fps },
    camera: { id: n.active_camera_id, position: Ce(s?.position), target: Ce(s?.target), keyframes: r?.keyframes?.length || 0 },
    objects: Dn(t),
    catalogue: await e.describe()
  };
}
const vi = "scene_edit", Ti = 500;
function Ii(t) {
  if (typeof t != "string" || !t.trim()) return null;
  let e;
  try {
    e = JSON.parse(t);
  } catch (n) {
    return { error: `scene_edit is not valid JSON: ${n.message}` };
  }
  return e?.status ? null : e?.query === "scene.context" ? { query: e.query } : Array.isArray(e?.operations) && e.operations.length && e.operations.every((n) => n && typeof n == "object") ? { operations: e.operations, description: String(e.description || "") } : { error: 'scene_edit needs {"operations": [...]} or {"query": "scene.context"}' };
}
function ki(t, e) {
  let n = !1;
  const r = setInterval(async () => {
    const s = t.widgets?.find((c) => c.name === vi), i = s?.value, o = n ? null : Ii(i);
    if (!o) return;
    n = !0;
    let a;
    try {
      a = o.error ? { status: "rejected", error: o.error } : await e(o);
    } catch (c) {
      a = { status: "rejected", error: c.message };
    }
    s.value === i && (s.value = JSON.stringify(a)), n = !1;
  }, Ti);
  return () => clearInterval(r);
}
const dn = "omnicam-agent/1", fn = "majoor.omnicam.agent.request", bo = "majoor.omnicam.agent.progress", Si = 1, Ae = Object.freeze({
  register: "/majoor/omnicam/agent/v1/session/register",
  heartbeat: "/majoor/omnicam/agent/v1/session/heartbeat",
  reply: "/majoor/omnicam/agent/v1/reply",
  close: "/majoor/omnicam/agent/v1/session/close"
}), Ni = 1e4, Oi = 5e3, Ri = "asset.catalog_search", Ci = "scene.context", hn = Object.freeze([
  ...gn.filter((t) => t !== g.ASSET_INSTANTIATE),
  Rt,
  Ct
]);
async function ve(t, e, n) {
  const r = await t.fetchApi(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  let s = null;
  try {
    s = await r.json();
  } catch {
    s = null;
  }
  if (r.ok === !1) {
    const i = s?.error?.code || `HTTP_${r.status || 0}`, o = s?.error?.message || `OmniCam Agent request failed (${r.status})`, a = new Error(o);
    throw a.code = i, a.status = r.status || 0, a;
  }
  return s ?? {};
}
function Fe(t, e, n) {
  return {
    ok: !1,
    version: q,
    revision: Number(t.directorRevision || 0),
    error: { code: e, message: n }
  };
}
function Mi(t, e, n) {
  let r = !1, s = null, i = null, o = null, a = null, c = null, d = 0;
  const l = fi(n);
  function f() {
    return n.clientId || n.initialClientId || null;
  }
  function h() {
    s = null, i = null, o = null, a && (clearInterval(a), a = null);
  }
  async function p() {
    if (r) return;
    d += 1;
    const v = d, I = f();
    if (!I) {
      b();
      return;
    }
    try {
      const T = await ve(n, Ae.register, {
        protocol: dn,
        client_id: I,
        node_id: String(e.id),
        label: `OmniCam Director ${e.id}`,
        director_api: q,
        revision: Number(t.directorRevision || 0),
        operations: [...hn],
        queries: [...or]
      });
      if (r || v !== d) return;
      s = T.session_id, i = T.session_token, o = I, _();
    } catch {
      if (r || v !== d) return;
      b();
    }
  }
  function b() {
    r || (clearTimeout(c), c = setTimeout(() => {
      p();
    }, Oi));
  }
  function _() {
    clearInterval(a), a = setInterval(() => {
      E();
    }, Ni);
  }
  async function E() {
    if (!(r || !s))
      try {
        await ve(n, Ae.heartbeat, {
          session_id: s,
          session_token: i,
          revision: Number(t.directorRevision || 0)
        });
      } catch (v) {
        if (r) return;
        (v?.code === "UNKNOWN_SESSION" || v?.code === "BAD_SESSION_TOKEN") && (h(), p());
      }
  }
  async function y(v) {
    const I = Number(t.directorRevision || 0);
    return v?.type === Ri ? { version: q, type: v.type, items: await l.search(v), revision: I } : v?.type === Ci ? { version: q, type: v.type, ...await ln(t, l), revision: I } : t.directorApi.query(v);
  }
  async function C(v) {
    if (!Number.isInteger(v?.baseRevision) || v.baseRevision < 0)
      return Fe(t, "BASE_REVISION_REQUIRED", "External Agent transactions require baseRevision");
    const I = (v.operations || []).find((De) => !hn.includes(De?.type));
    if (I)
      return Fe(t, "OPERATION_NOT_ADVERTISED", `External Agent transactions cannot use operation: ${I.type}`);
    const T = await Ei(t, l, v.operations || []), H = t.directorApi.execute({ ...v, operations: T });
    return await H?._reconciliation, H;
  }
  async function N(v) {
    if (v.query) return { status: "context", ...await ln(t, l) };
    const I = await C({
      version: q,
      id: `scene_edit_${Date.now().toString(36)}`,
      description: v.description || "Agent scene edit",
      baseRevision: Number(t.directorRevision || 0),
      operations: v.operations
    });
    return I.ok ? { status: "applied", warnings: I.warnings || [], objects: Dn(t) } : { status: "rejected", error: I.error?.message };
  }
  async function S(v) {
    const I = v?.detail;
    if (r || !I || I.protocol !== dn || Number(I.schema_version) !== Si || I.session_id !== s || String(I.node_id) !== String(e.id)) return;
    let T;
    try {
      I.kind === "query" ? T = await y(I.payload) : I.kind === "transaction" ? T = await C(I.payload) : T = Fe(t, "UNKNOWN_AGENT_REQUEST", `Unsupported Agent request kind: ${I.kind}`);
    } catch (H) {
      T = Fe(t, H?.code || "INTERNAL", H?.message || "OmniCam Agent request failed");
    }
    try {
      await ve(n, Ae.reply, {
        session_id: s,
        session_token: i,
        request_id: I.request_id,
        result: T
      });
    } catch {
    }
  }
  async function R(v, I) {
    if (!(!v || !I))
      try {
        await ve(n, Ae.close, {
          session_id: v,
          session_token: I
        });
      } catch {
      }
  }
  function L() {
    if (r) return;
    const v = f();
    if (v && o && v !== o) {
      const I = s, T = i;
      h(), R(I, T).finally(() => p());
    }
  }
  n.addEventListener?.(fn, S), n.addEventListener?.("status", L);
  const j = ki(e, N);
  return p(), {
    get sessionId() {
      return s;
    },
    dispose() {
      if (r) return;
      r = !0, j(), clearInterval(a), clearTimeout(c), n.removeEventListener?.(fn, S), n.removeEventListener?.("status", L);
      const v = s, I = i;
      s = null, i = null, v && I && ve(n, Ae.close, {
        session_id: v,
        session_token: I
      }).catch(() => {
      });
    }
  };
}
const mn = "majoor-omnicam-workbench-styles", ji = `
  .oc-workbench-backdrop,.oc-node-shell{${Ut}}
  .oc-workbench-backdrop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(5,7,12,0.92)}
  .oc-workbench-window{display:flex;flex-direction:column;width:min(96vw,1920px);height:92dvh;min-width:0;min-height:0;max-width:100vw;max-height:100dvh;background:var(--oc-bg-app);border:1px solid var(--oc-border-default);border-radius:8px;box-shadow:0 24px 64px rgba(0,0,0,0.7);overflow:hidden;outline:none}
  .oc-workbench-window.is-maximized{width:100vw;height:100vh;min-width:0;min-height:0;border-radius:0;border:none}
  .oc-workbench-header{display:flex;align-items:center;gap:10px;min-height:40px;padding:6px 12px;background:var(--oc-bg-panel);border-bottom:1px solid var(--oc-border-default);flex:none}
  .oc-workbench-title{display:flex;align-items:center;gap:6px;flex:1 1 auto;min-width:0;overflow:hidden;color:var(--oc-text-primary);font:600 13px/1.4 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
  .oc-workbench-title-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-workbench-dirty-dot{flex:none;width:7px;height:7px;border-radius:50%;background:${F.warning}}
  .oc-workbench-actions{display:flex;align-items:center;gap:6px;flex:none}
  .oc-workbench-actions button{display:inline-grid;place-items:center;width:28px;height:28px;padding:0;color:var(--oc-text-secondary);background:var(--oc-bg-control);border:1px solid var(--oc-border-default);border-radius:6px;cursor:pointer;transition:all .15s ease}
  .oc-workbench-actions button:hover{background:var(--oc-bg-control);border-color:${F.accent};color:var(--oc-text-primary)}
  .oc-workbench-actions button:focus-visible{outline:2px solid ${F.accent};outline-offset:2px}
  /* The Director brings its own header (name, status, output menu). The window
     only adds its dirty dot and buttons to that row instead of a second title bar. */
  .oc-workbench-backdrop[data-kind="director"] .oc-workbench-window{position:relative}
  .oc-workbench-backdrop[data-kind="director"] .oc-workbench-header{position:absolute;z-index:60;top:0;right:0;gap:8px;min-height:46px;padding:0 12px;background:none;border:0;pointer-events:none}
  .oc-workbench-backdrop[data-kind="director"] .oc-workbench-actions{pointer-events:auto}
  .oc-workbench-backdrop[data-kind="director"] .oc-workbench-title-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  .oc-workbench-backdrop[data-kind="director"] .oc-header{padding-right:102px}
  /* auto, not hidden: the embedded editor's natural content height (built for
     a graph node that grows to fit it) can exceed a modest 92vh window on a
     short viewport. Clipping it with overflow:hidden would silently strand
     bottom controls (e.g. the sequence lane) outside the hit-testable area
     instead of just requiring a scroll to reach them. */
  .oc-workbench-content{position:relative;flex:1 1 auto;min-height:0;overflow:auto}
  .oc-workbench-content>*{width:100%;height:100%}
  /* Director's own root (.majoor-omnicam.oc-director, template.js/shell.js)
     is now a bounded flex column that fits this box on its own -- .oc-dock
     scrolls internally instead. Scoped by the host's own data-kind attribute
     (host.js) so Extractor/Monitor keep the overflow:auto fallback above,
     since their content still grows to fit the old always-mounted-node way. */
  .oc-workbench-backdrop[data-kind="director"] .oc-workbench-content{overflow:hidden}
  .oc-workbench-backdrop[data-kind="extractor"] .oc-workbench-content{overflow:hidden}
  .oc-workbench-backdrop[data-kind="monitor"] .oc-workbench-content{overflow:auto}

  .oc-node-shell{position:relative;display:flex;flex-direction:column;gap:6px;width:100%;height:100%;padding:8px 10px;box-sizing:border-box;font:12px/1.35 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:var(--oc-text-secondary);background:var(--oc-bg-panel);border:1px solid var(--oc-border-default);border-radius:8px;overflow:hidden}
  .oc-node-shell-preview{display:none;position:absolute;inset:0;z-index:0;width:100%;height:100%;object-fit:cover;border-radius:7px;pointer-events:none}
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-preview{display:block}
  /* Dark scrim behind the text/controls only when a preview image is showing
     underneath them -- a flat rgba(0,0,0,..) gradient, not a semantic token,
     since it exists purely to keep white text legible over an arbitrary
     photo and has no light/dark-theme variant of its own. Explicit z-index
     stack (image 0, scrim 1, text/controls 2) rather than relying on DOM
     order, since ::before would otherwise paint before -- i.e. under -- the
     real <img> sibling that follows it. */
  .oc-node-shell[data-has-preview="true"]::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(0,0,0,0.15) 0%,rgba(0,0,0,0.35) 55%,rgba(0,0,0,0.72) 100%);border-radius:7px;pointer-events:none}
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-title,
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-meta,
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-status{position:relative;z-index:2;color:#fff}
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-open{position:relative;z-index:2}
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-progress{z-index:2}
  .oc-node-shell-version{position:absolute;top:6px;right:8px;z-index:2;font-size:9px;color:var(--oc-text-muted);pointer-events:none}
  .oc-node-shell[data-has-preview="true"] .oc-node-shell-version{color:rgba(255,255,255,.65)}
  .oc-node-shell-title{display:flex;align-items:center;gap:5px;font-weight:700;color:var(--oc-text-primary);overflow:hidden}
  .oc-node-shell-title-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-node-shell-dirty-dot{flex:none;width:6px;height:6px;border-radius:50%;background:${F.warning}}
  .oc-node-shell-meta{color:var(--oc-text-secondary);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-node-shell-status{color:var(--oc-text-secondary);font-size:11px}
  .oc-node-shell-progress{position:relative;height:5px;border-radius:3px;background:var(--oc-bg-control);border:1px solid var(--oc-border-default);overflow:hidden;display:none}
  .oc-node-shell-progress[data-active="true"]{display:block}
  .oc-node-shell-progress>span{display:block;height:100%;background:${F.accent};width:0%;transition:width .15s ease}
  .oc-node-shell-actions{position:relative;z-index:2;display:flex;gap:6px;margin-top:auto}
  .oc-node-shell-actions>button{flex:1 1 0}
  .oc-node-shell-secondary{padding:6px 10px;border-radius:6px;background:var(--oc-bg-control);border:1px solid var(--oc-border-default);color:var(--oc-text-primary);font-weight:600;cursor:pointer}
  .oc-node-shell-secondary:hover{border-color:${F.accent}}
  .oc-node-shell-record{padding:6px 10px;border-radius:6px;background:var(--oc-bg-control);border:1px solid var(--oc-border-default);color:var(--oc-text-primary);font-weight:600;cursor:pointer;white-space:nowrap}
  .oc-node-shell-record:hover:not(:disabled){border-color:${F.error};color:${F.error}}
  .oc-node-shell-record:disabled{opacity:.8;cursor:default;border-color:${F.error};color:${F.error}}
  .oc-node-shell-record:focus-visible{outline:2px solid ${F.accent};outline-offset:2px}
  .oc-node-shell-open{white-space:nowrap;padding:6px 10px;border-radius:6px;background:${F.accentSolid};border:1px solid ${F.accentSolid};color:#fff;font-weight:600;cursor:pointer;transition:filter .15s ease}
  .oc-node-shell-open:hover{filter:brightness(1.12)}
  .oc-node-shell-open:focus-visible{outline:2px solid ${F.accent};outline-offset:2px}

  /* Director node: status card, then the live inline editor
     (director/inline-view.js). While live, the card shrinks to one header
     row and the editor takes the rest of the node. contain:size keeps the
     content from pushing the widget past the height ComfyUI gave it. */
  .oc-director-node{${Ut};display:flex;flex-direction:column;gap:6px;width:100%;height:100%;min-height:0;contain:size;contain-intrinsic-height:400px;container-type:inline-size}
  .oc-director-node>.oc-node-shell{flex:1 1 auto;height:auto;min-height:124px}
  .oc-director-inline{display:none;flex:1 1 auto;min-height:0}
  .oc-director-inline>.majoor-omnicam{flex:1 1 auto;width:100%;min-width:0;min-height:0}
  .oc-director-node[data-live="true"] .oc-director-inline{display:flex}
  .oc-director-node[data-live="true"]>.oc-node-shell{flex:0 0 auto;min-height:0;flex-direction:row;align-items:center;gap:10px;padding:4px 6px 4px 10px}
  .oc-director-node[data-live="true"] .oc-node-shell-preview,
  .oc-director-node[data-live="true"] .oc-node-shell-version,
  .oc-director-node[data-live="true"] .oc-node-shell-secondary{display:none}
  .oc-director-node[data-live="true"] .oc-node-shell-title{flex:0 1 auto;min-width:0}
  .oc-director-node[data-live="true"] .oc-node-shell-meta,
  .oc-director-node[data-live="true"] .oc-node-shell-status{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-director-node[data-live="true"] .oc-node-shell-actions{flex:none;margin:0 0 0 auto}
  .oc-director-node[data-live="true"] .oc-node-shell-open,
  .oc-director-node[data-live="true"] .oc-node-shell-record{padding:3px 10px;font-size:11px}
  .oc-director-node[data-live="true"] .oc-node-shell-progress{position:absolute;left:0;right:0;bottom:0;height:3px;border:none;border-radius:0}
  @container (max-width:520px){
    .oc-director-node[data-live="true"] .oc-node-shell-meta,
    .oc-director-node[data-live="true"] .oc-node-shell-status{display:none}
  }
`;
function Ln(t = document) {
  if (t.getElementById(mn)) return;
  const e = t.createElement("style");
  e.id = mn, e.textContent = ji, t.head.append(e);
}
const Di = /* @__PURE__ */ new Set(["director"]);
function Li({ kind: t, title: e, buttonLabel: n, onOpen: r, secondaryLabel: s, onSecondary: i, recordLabel: o, recordTitle: a, onRecord: c }) {
  Ln(document);
  const d = document.createElement("div");
  d.className = "oc-node-shell", d.dataset.shellKind = t;
  const l = document.createElement("img");
  l.className = "oc-node-shell-preview", l.alt = "", l.draggable = !1;
  let f = null;
  Di.has(t) && (f = document.createElement("video"), f.className = "oc-node-shell-preview", f.muted = !0, f.loop = !0, f.playsInline = !0, f.disablePictureInPicture = !0, f.disableRemotePlayback = !0, f.style.display = "none");
  const h = document.createElement("div");
  h.className = "oc-node-shell-title";
  const p = document.createElement("span");
  p.className = "oc-node-shell-dirty-dot", p.hidden = !0, p.setAttribute("aria-hidden", "true");
  const b = document.createElement("span");
  b.className = "oc-node-shell-title-text", b.textContent = e ?? "", h.append(p, b);
  const _ = document.createElement("div");
  _.className = "oc-node-shell-meta";
  const E = document.createElement("div");
  E.className = "oc-node-shell-status";
  const y = document.createElement("div");
  y.className = "oc-node-shell-progress";
  const C = document.createElement("span");
  y.append(C);
  const N = document.createElement("button");
  N.type = "button", N.className = "oc-node-shell-open", N.textContent = n ?? "Open";
  let S = null;
  s && (S = document.createElement("button"), S.type = "button", S.className = "oc-node-shell-secondary", S.textContent = s);
  let R = null;
  o && (R = document.createElement("button"), R.type = "button", R.className = "oc-node-shell-record", R.textContent = o, R.title = a ?? "");
  const L = document.createElement("div");
  L.className = "oc-node-shell-actions", L.append(...[S, R, N].filter(Boolean));
  const j = document.createElement("span");
  j.className = "oc-node-shell-version", j.textContent = `v${Qn}`, f ? d.append(l, f, j, h, _, E, y, L) : d.append(l, j, h, _, E, y, L);
  const v = new AbortController();
  N.addEventListener("click", (T) => r?.(T), { signal: v.signal }), S?.addEventListener("click", (T) => i?.(T), { signal: v.signal }), R?.addEventListener("click", (T) => c?.(T), { signal: v.signal });
  function I() {
    f && (f.pause(), f.removeAttribute("src"), f.load(), f.style.display = "none");
  }
  return {
    root: d,
    openButton: N,
    secondaryButton: S,
    recordButton: R,
    /** Busy state of the record action: disabled, with `label` (e.g. "12/121") instead of its own text. */
    setRecording(T, H = o) {
      R && (R.disabled = T, R.textContent = T ? H : o, d.dataset.recording = String(T));
    },
    setTitle(T) {
      b.textContent = T ?? "";
    },
    setDirty(T) {
      p.hidden = !T, p.title = T ? O("Unsaved changes") : "";
    },
    setMeta(T) {
      _.textContent = T ?? "";
    },
    setStatus(T) {
      E.textContent = T ?? "";
    },
    // Still-frame path. Composes with setPreviewVideo(): setting one with a
    // value hides+stops the other, and clearing one only drops
    // data-has-preview when the other has nothing showing either.
    setPreview(T) {
      T ? (l.src = T, l.style.display = "block", I(), d.dataset.hasPreview = "true") : (l.removeAttribute("src"), l.style.display = "none", f?.getAttribute("src") || delete d.dataset.hasPreview);
    },
    // Live-looping playblast preview, Director/Monitor shells only -- a
    // no-op on an Extractor shell (no <video> was mounted). See setPreview()
    // for the composition rule between the two.
    setPreviewVideo(T) {
      f && (T ? (l.style.display = "none", f.autoplay = !0, f.src = T, f.style.display = "block", d.dataset.hasPreview = "true", f.play().catch(() => {
      })) : (I(), l.getAttribute("src") || delete d.dataset.hasPreview));
    },
    setProgress(T) {
      if (T == null) {
        y.dataset.active = "false";
        return;
      }
      y.dataset.active = "true";
      const H = Math.max(0, Math.min(1, T));
      C.style.width = `${(H * 100).toFixed(1)}%`;
    },
    dispose() {
      v.abort(), I();
    }
  };
}
class Ui {
  constructor() {
    this._active = null, this._tail = Promise.resolve(), this._pending = /* @__PURE__ */ new Set();
  }
  get activeKey() {
    return this._active?.key ?? null;
  }
  get activeSession() {
    return this._active;
  }
  _enqueue(e) {
    const n = this._tail.then(e);
    return this._tail = n.catch(() => {
    }), n;
  }
  open({ key: e, nodeId: n = e, opener: r, createSession: s }) {
    const i = { nodeId: String(n), cancelled: !1 };
    return this._pending.add(i), this._enqueue(() => this._open(i, { key: e, opener: r, createSession: s })).finally(() => this._pending.delete(i));
  }
  async _open(e, { key: n, opener: r, createSession: s }) {
    if (e.cancelled) return null;
    if (this._active?.key === n)
      return this._active.host?.focus?.(), this._active;
    if (this._active && !await this._closeSession(this._active, "switch") || e.cancelled) return null;
    const i = await s();
    return i ? e.cancelled ? (i.dispose?.(), null) : (i.opener = r ?? null, this._active = i, i) : null;
  }
  close(e, n = "programmatic") {
    return this._enqueue(() => !this._active || this._active.key !== e ? !0 : this._closeSession(this._active, n));
  }
  closeActive(e = "switch") {
    return this._enqueue(() => this._active ? this._closeSession(this._active, e) : !0);
  }
  disposeForNode(e) {
    for (const n of this._pending)
      n.nodeId === String(e) && (n.cancelled = !0);
    this._active && String(this._active.nodeId) === String(e) && (this._active.dispose?.(), this._active = null);
  }
  async _closeSession(e, n) {
    return await e.close?.(n) === !1 ? !1 : (this._active === e && (this._active = null), e.opener?.focus?.(), !0);
  }
}
const yt = new Ui(), Pi = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(",");
function $i(t) {
  return !!(t.offsetWidth || t.offsetHeight || t.getClientRects?.().length);
}
function xi(t) {
  return [...t.querySelectorAll(Pi)].filter($i);
}
function Bi(t) {
  let e = !1, n = null, r = null;
  function s(i) {
    if (i.key !== "Tab") return;
    const o = xi(t);
    if (!o.length) {
      i.preventDefault(), t.focus();
      return;
    }
    const a = o[0], c = o[o.length - 1], d = t.ownerDocument?.activeElement ?? document.activeElement;
    i.shiftKey ? (d === a || !o.includes(d)) && (i.preventDefault(), c.focus()) : (d === c || !o.includes(d)) && (i.preventDefault(), a.focus());
  }
  return {
    activate() {
      e || (e = !0, n = document.activeElement, r = new AbortController(), t.addEventListener("keydown", s, { signal: r.signal }));
    },
    deactivate() {
      if (!e) return;
      e = !1, r?.abort(), r = null;
      const i = n;
      n = null, i && typeof i.focus == "function" && i.isConnected && i.focus();
    },
    get active() {
      return e;
    }
  };
}
class Fi {
  constructor({ kind: e, nodeId: n, title: r, onRequestClose: s, onResize: i }) {
    this.kind = e, this.nodeId = String(n), this.title = r, this.onRequestClose = s, this.onResize = i, this.backdrop = null, this.window = null, this.content = null, this.disposed = !1, this._maximized = !1, this.abort = null, this.focusTrap = null;
  }
  mount(e) {
    if (this.disposed) throw new Error("WorkbenchHost is disposed");
    if (this.backdrop) return;
    Ln(document);
    const n = document.createElement("div");
    n.className = "oc-workbench-backdrop", n.dataset.kind = this.kind, n.dataset.nodeId = this.nodeId, n.setAttribute("role", "dialog"), n.setAttribute("aria-modal", "true");
    const r = `oc-workbench-title-${this.kind}-${this.nodeId}`;
    n.setAttribute("aria-labelledby", r), n.innerHTML = `
      <section class="oc-workbench-window" tabindex="-1">
        <header class="oc-workbench-header">
          <div id="${r}" class="oc-workbench-title">
            <span class="oc-workbench-dirty-dot" aria-hidden="true" hidden></span>
            <span class="oc-workbench-title-text"></span>
          </div>
          <div class="oc-workbench-actions">
            <button type="button" data-workbench-act="maximize" aria-label="${Pt(O("Maximize workbench"))}"><i class="pi pi-window-maximize" aria-hidden="true"></i></button>
            <button type="button" data-workbench-act="close" aria-label="${Pt(O("Close workbench"))}"><i class="pi pi-times" aria-hidden="true"></i></button>
          </div>
        </header>
        <div class="oc-workbench-content"></div>
      </section>`, this.backdrop = n, this.window = n.querySelector(".oc-workbench-window"), this.content = n.querySelector(".oc-workbench-content"), this.setTitle(this.title), this.content.append(e), document.body.append(n), this.abort = new AbortController();
    const { signal: s } = this.abort;
    n.querySelector('[data-workbench-act="close"]')?.addEventListener("click", () => {
      this.requestClose("button");
    }, { signal: s }), n.querySelector('[data-workbench-act="maximize"]')?.addEventListener("click", () => this.setMaximized(!this._maximized), { signal: s }), n.addEventListener("keydown", (i) => {
      i.key === "Escape" && (i.stopPropagation(), this.requestClose("escape"));
    }, { signal: s, capture: !0 }), window.addEventListener("resize", () => this.onResize?.(), { signal: s }), this.focusTrap = Bi(this.window), this.focusTrap.activate(), this.window.focus(), requestAnimationFrame(() => this.onResize?.());
  }
  async requestClose(e = "user") {
    return !this.backdrop || this.disposed ? !0 : await this.onRequestClose?.(e) === !1 ? !1 : (this.dispose(), !0);
  }
  setTitle(e) {
    this.title = String(e || "OmniCam");
    const n = this.backdrop?.querySelector(".oc-workbench-title-text");
    n && (n.textContent = this.title);
  }
  // Dirty dot next to the workbench title (spec section 05, top bar "nom
  // scène + dirty state"). A dot rather than a text suffix so it never fights
  // a locale's word order, matching the compact node shell's own dirty dot.
  setDirty(e) {
    const n = this.backdrop?.querySelector(".oc-workbench-dirty-dot");
    n && (n.hidden = !e, n.title = e ? O("Unsaved changes") : "");
  }
  setBusy(e) {
    this.backdrop && (this.backdrop.dataset.busy = e ? "true" : "false");
  }
  setMaximized(e) {
    this._maximized = !!e, this.window?.classList.toggle("is-maximized", this._maximized), requestAnimationFrame(() => this.onResize?.());
  }
  focus() {
    this.window?.focus();
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.focusTrap?.deactivate(), this.abort?.abort(), this.backdrop?.remove(), this.backdrop = this.window = this.content = null);
  }
  get mounted() {
    return !!this.backdrop;
  }
  get maximized() {
    return this._maximized;
  }
  get contentElement() {
    return this.content;
  }
}
const zi = 4, fe = [];
function ct(t) {
  const e = fe.indexOf(t);
  e >= 0 && fe.splice(e, 1), fe.push(t);
}
function Wi() {
  const t = fe.find((e) => !e.host && !e.ui?.recording);
  return t ? t.hide() : !1;
}
class Hi {
  /**
   * @param runtime DirectorRuntime of the node.
   * @param container Element the inline editor root is mounted into.
   * @param onLiveChange Called with true/false whenever the live editor appears or goes.
   * @param onRetire Called with the editor just before it is torn down (preview capture).
   */
  constructor(e, { container: n, onLiveChange: r, onRetire: s }) {
    this.runtime = e, this.container = n, this.onLiveChange = r, this.onRetire = s, this.ui = null, this.host = null, this.closeWorkbench = null, this.loading = null, this.disposed = !1, this.visibilityObserver = null, this.resizeObserver = new ResizeObserver(() => this.ui?.scheduleResizeAndRender?.()), this.resizeObserver.observe(n);
  }
  get key() {
    return `director:${this.runtime.node.id}`;
  }
  /**
   * Bring up the live editor in the node; resolves to it, or null if the node
   * went away meanwhile. Concurrent callers (first layout, OPEN DIRECTOR,
   * LIVE VIEW) share one load, so none of them can cancel another's.
   */
  show() {
    return this.ui ? (ct(this), Promise.resolve(this.ui)) : (this.loading ||= this.mount().finally(() => {
      this.loading = null;
    }), this.loading);
  }
  async mount() {
    const { openDirectorWorkbench: e, closeDirectorWorkbench: n } = await import("./chunk-CoLoGzk4.js").then((s) => s.i);
    if (this.disposed) return null;
    for (; fe.length >= zi && Wi(); )
      ;
    this.closeWorkbench = n;
    const r = e(this.runtime);
    return this.runtime.pendingUpstreamResync && (this.runtime.pendingUpstreamResync = !1, r.syncUpstreamInputs?.()), r.root.dataset.inline = "true", r.root.addEventListener("pointerdown", () => ct(this), { capture: !0 }), this.container.append(r.root), this.ui = r, ct(this), this.onLiveChange(!0), r.scheduleResizeAndRender?.(), r;
  }
  /**
   * Go live the first time `element` is actually laid out. A Director inside
   * a closed subgraph has no DOM on screen and must not hold WebGL contexts
   * or a live slot until the subgraph is opened.
   */
  showWhenVisible(e) {
    this.visibilityObserver?.disconnect(), this.visibilityObserver = new ResizeObserver(([n]) => {
      !e.isConnected || !n.contentRect.width || !n.contentRect.height || (this.visibilityObserver.disconnect(), this.visibilityObserver = null, this.show());
    }), this.visibilityObserver.observe(e);
  }
  /** Back to the static card. False while recording or expanded, which must not be interrupted. */
  hide() {
    const e = this.ui;
    return e ? this.host || e.recording ? !1 : (e.serialize?.(), this.onRetire(e), this.teardown(), this.onLiveChange(!1), !0) : !0;
  }
  /** Open the full editor: the live instance moves into the modal workbench. */
  async expand(e) {
    const n = await this.show();
    return n ? yt.open({
      key: this.key,
      nodeId: this.runtime.node.id,
      opener: e,
      createSession: async () => {
        if (this.disposed || this.ui !== n) return null;
        const r = new Fi({
          kind: "director",
          nodeId: this.runtime.node.id,
          title: this.runtime.getSnapshot().sceneName || O("OmniCam Director"),
          onRequestClose: (s) => yt.close(this.key, s),
          onResize: () => n.scheduleResizeAndRender?.()
        });
        return delete n.root.dataset.inline, r.mount(n.root), this.host = r, this.runtime.activeWorkbenchHost = r, r.setDirty(this.runtime.isDirty), {
          key: this.key,
          nodeId: this.runtime.node.id,
          host: r,
          close: async () => n.recording ? (n.setStatus?.(O("Cannot close Director while a playblast is recording")), !1) : (n.serialize?.(), this.collapse(), !0),
          dispose: () => this.dispose()
        };
      }
    }) : null;
  }
  collapse() {
    const e = this.host;
    e && (this.host = null, this.runtime.activeWorkbenchHost === e && (this.runtime.activeWorkbenchHost = null), this.ui && (this.ui.root.dataset.inline = "true", this.container.append(this.ui.root), this.ui.scheduleResizeAndRender?.()), e.dispose());
  }
  teardown() {
    const e = this.ui;
    this.ui = null;
    const n = fe.indexOf(this);
    n >= 0 && fe.splice(n, 1), e && (this.closeWorkbench(e), e.root.remove());
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = !0, this.visibilityObserver?.disconnect(), this.resizeObserver.disconnect();
    const e = this.host;
    this.host = null, this.runtime.activeWorkbenchHost === e && (this.runtime.activeWorkbenchHost = null), e?.dispose(), this.teardown();
  }
}
const Vi = 420, Ki = 6e3;
function Ji(t) {
  for (const e of ["state_json", "recording_path", "card_asset", "agent_request", "scene_edit"]) {
    const n = t.widgets?.find((r) => r.name === e);
    n && (n.computeSize = () => [0, -4], n.draw = () => {
    }, n.hidden = !0, n.options = { ...n.options || {}, hideInVueNodes: !0 });
  }
}
function G(t) {
  const e = t.getSnapshot(), n = [];
  e.fps && n.push(`${e.fps} fps`), e.durationSeconds && n.push(`${e.durationSeconds.toFixed(1)} s`), e.width && e.height && n.push(`${e.width}x${e.height}`), t.shell?.setTitle(e.sceneName || O("OmniCam Director")), t.shell?.setDirty(e.isDirty), t.shell?.setMeta(n.join("  |  ")), t.shell?.setStatus(
    t.recordNotice || `${e.cameraCount} ${e.cameraCount === 1 ? O("camera") : O("cameras")}  |  ${e.objectCount} ${e.objectCount === 1 ? O("object") : O("objects")}`
  ), t.activeWorkbenchHost?.setTitle(e.sceneName || O("OmniCam Director")), t.activeWorkbenchHost?.setDirty(e.isDirty), t.inlineView?.ui ? (t.shell?.setPreviewVideo(null), t.shell?.setPreview(null)) : t.previewVideoUrl ? t.shell?.setPreviewVideo(t.previewVideoUrl) : (t.shell?.setPreviewVideo(null), t.shell?.setPreview(e.previewDataUrl ?? null));
}
const un = 240, pn = 135;
function Gi(t, e) {
  try {
    const n = e?.canvas;
    if (!n || !n.width || !n.height) return;
    const r = document.createElement("canvas");
    r.width = un, r.height = pn;
    const s = r.getContext("2d");
    if (!s) return;
    s.drawImage(n, 0, 0, un, pn), t.previewDataUrl = r.toDataURL("image/webp", 0.7), G(t);
  } catch (n) {
    console.warn("[OmniCam] Director preview capture failed", n);
  }
}
function Yi(t, e) {
  try {
    const n = nr(lt, t.node);
    if (n) {
      t.previewVideoUrl = n.url, G(t);
      return;
    }
  } catch (n) {
    console.warn("[OmniCam] Director playblast preview lookup failed", n);
  }
  t.previewVideoUrl = null, Gi(t, e);
}
async function qi(t) {
  if (t.shellRecording) return;
  t.shellRecording = !0, t.shell.setRecording(!0, "…");
  let e = { ok: !1, message: O("The Director editor could not be started") };
  try {
    const n = await t.inlineView.show();
    n && (await n.webglReady, await new Promise((r) => requestAnimationFrame(r)), e = await n.makePlayblast({ inline: !0 }));
  } finally {
    t.shellRecording = !1, t.shell.setRecording(!1), t.shell.setProgress(null), t.recordNotice = e.message, clearTimeout(t.recordNoticeTimer), t.recordNoticeTimer = setTimeout(() => {
      t.recordNotice = "", G(t);
    }, Ki), G(t);
  }
}
function Xi(t) {
  if (t.__majoorOmniCamDirectorRuntime) return t.__majoorOmniCamDirectorRuntime;
  const e = new sr(t, { app: $n, api: lt });
  ei(e);
  try {
    e.agentBridge = Mi(e, t, lt);
  } catch (_) {
    console.warn("[OmniCam] Agent bridge unavailable", _);
  }
  Ji(t);
  const n = document.createElement("div");
  n.className = "oc-director-node", n.dataset.live = "false";
  const r = document.createElement("div");
  r.className = "oc-director-inline";
  const s = new Hi(e, {
    container: r,
    onLiveChange: (_) => {
      n.dataset.live = String(_), G(e);
    },
    onRetire: (_) => Yi(e, _)
  });
  e.inlineView = s;
  const i = Li({
    kind: "director",
    title: O("OmniCam Director"),
    buttonLabel: O("OPEN DIRECTOR"),
    onOpen: (_) => {
      s.expand(_.currentTarget);
    },
    secondaryLabel: O("LIVE VIEW"),
    onSecondary: () => {
      s.show();
    },
    recordLabel: O("● REC"),
    recordTitle: O("Record the playblast without opening the editor"),
    onRecord: () => {
      qi(e);
    }
  });
  e.shell = i, e.addEventListener("playblastprogress", (_) => {
    if (!e.shellRecording) return;
    const { frame: E, total: y } = _.detail;
    i.setRecording(!0, `${E}/${y}`), i.setProgress(E / y);
  }), n.append(i.root, r), G(e), e.addEventListener("statechange", () => G(e)), e.addEventListener("statuschange", () => G(e)), e.addEventListener("upstreamchange", () => G(e)), Zn(t, () => G(e)), t.__majoorOmniCamDirectorRuntime = e, t.addDOMWidget("majoor_omnicam_director_shell", "omnicam", n, {
    serialize: !1,
    hideOnZoom: !1,
    getMinHeight: () => Vi
  }), s.showWhenVisible(n);
  const o = () => {
    cancelAnimationFrame(e.restoreFrame), e.restoreFrame = requestAnimationFrame(() => {
      e.disposed || (e.workbench ? (e.workbench.restoreFromWidgets(), e.workbench.syncUpstreamInputs()) : (e.restoreFromWidgetsHeadless(), e.pendingUpstreamResync = !0));
    });
  }, a = t.onConfigure;
  t.onConfigure = function(..._) {
    a?.apply(this, _), o();
  };
  const c = t.onAfterGraphConfigured;
  t.onAfterGraphConfigured = function(..._) {
    c?.apply(this, _), o();
  };
  const d = () => {
    clearTimeout(e.connectionTimer), e.connectionTimer = setTimeout(() => {
      e.disposed || (e.workbench ? e.workbench.syncUpstreamInputs() : e.pendingUpstreamResync = !0, t.setDirtyCanvas?.(!0, !0));
    }, 60);
  }, l = t.onConnectionsChange;
  t.onConnectionsChange = function(..._) {
    l?.apply(this, _), d();
  };
  const f = er(t, d), h = t.onResize;
  t.onResize = function(..._) {
    h?.apply(this, _), e.workbench?.scheduleResizeAndRender?.();
  };
  const p = t.onExecuted;
  t.onExecuted = function(_) {
    p?.apply(this, arguments), e.workbench && (e.workbench.loadExecutionPreview(_), e.workbench.syncUpstreamInputs());
  };
  const b = t.onRemoved;
  return t.onRemoved = function(..._) {
    yt.disposeForNode(t.id), clearTimeout(e.recordNoticeTimer), s.dispose(), f(), cancelAnimationFrame(e.restoreFrame), clearTimeout(e.connectionTimer), e.agentBridge?.dispose?.(), i.dispose(), e.dispose(), b?.apply(this, _);
  }, e;
}
const wo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  attachDirectorShell: Xi
}, Symbol.toStringTag, { value: "Module" }));
export {
  bo as A,
  oo as C,
  rr as E,
  ke as M,
  On as S,
  oi as a,
  bn as b,
  ri as c,
  br as d,
  _o as e,
  go as f,
  io as g,
  mi as h,
  qe as i,
  gs as j,
  ht as k,
  ii as l,
  js as m,
  co as n,
  po as o,
  so as p,
  uo as q,
  mo as r,
  Ot as s,
  Rs as t,
  fo as u,
  ho as v,
  ao as w,
  lo as x,
  _t as y,
  wo as z
};
