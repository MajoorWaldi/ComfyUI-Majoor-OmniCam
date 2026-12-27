import { app as Vn } from "../../scripts/app.js";
import { api as ft } from "../../scripts/api.js";
import { s as ke, a as de, c as Kn, b as Le, d as Ke, n as We, e as oe, m as Pe, f as yn, g as ae, h as mt, i as Tt, j as Jn, l as Lt, k as Pt, I as He, D as Gn, r as Yn, p as qn, t as Xn, o as Qn, q as Zn, w as er, u as Ut, v as tr, x as nr, y as O, T as U } from "./chunk-rq1ia4mV.js";
import { a as rr, n as sr, H as xt, O as ir, o as or, w as ar } from "./chunk-D_18_i71.js";
import { i as Se, s as cr, U as h } from "./chunk-gU418Q3M.js";
import { e as $t, d as lr } from "./chunk-CQhF6wfx.js";
function Bt(t, e, n = "success") {
  if (!e || t?.disposed || t?.runtime?.disposed) return !1;
  const s = (t?.app || t?.runtime?.app)?.extensionManager?.toast;
  if (!s) return !1;
  const i = ["success", "error", "warning", "info"].includes(n) ? n : "info";
  try {
    if (typeof s[i] == "function") s[i](String(e));
    else if (typeof s.add == "function")
      s.add({
        severity: i === "warning" ? "warn" : i,
        summary: "OmniCam",
        detail: String(e),
        life: i === "error" ? 8e3 : 5e3,
        closable: !0
      });
    else return !1;
    return !0;
  } catch {
    return !1;
  }
}
class dr {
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
function ne(t, e) {
  return t.widgets?.find((n) => n.name === e) ?? null;
}
class fr extends EventTarget {
  constructor(e, { app: n, api: r } = {}) {
    super(), this.app = n, this.api = r, this.node = e, this.disposed = !1, this.workbench = null, this.pendingUiDirtyMask = 0, this.serializeScheduled = !1, this.serializeFrame = null, this.directorApi = null, this.agentBridge = null, this.workbenchGeneration = 0, this.pendingUpstreamResync = !1, this.stateWidget = ne(e, "state_json"), this.recordingWidget = ne(e, "recording_path"), this.cardWidget = ne(e, "card_asset"), this.widthWidget = ne(e, "width"), this.heightWidget = ne(e, "height"), this.fpsWidget = ne(e, "fps"), this.durationWidget = ne(e, "duration_seconds"), this.modeWidget = ne(e, "render_mode");
    let s = null;
    try {
      s = JSON.parse(this.stateWidget?.value || "{}");
    } catch {
    }
    this.state = ke(s), this.sceneBaseline = this.stateWidget?.value || JSON.stringify(this.state), this.sceneName = this.state.metadata?.scene_name || "", this.frame = 0, this.camera = de(this.state, 0), this.directorRevision = 0, this.renderRevision = 0, this.previewDataUrl = null, this.previewVideoUrl = null, this.history = new dr({
      capture: () => this.workbench?.captureHistorySnapshot?.() ?? JSON.stringify({ state: this.state, frame: this.frame }),
      restore: (i) => {
        if (this.workbench) return this.workbench.restoreHistorySnapshot(i);
        const o = JSON.parse(i);
        this.state = ke(o.state), Se(this), this.frame = Kn(o.frame, 0, this.state.duration_frames - 1), this.camera = de(this.state, this.frame);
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
    e && (cancelAnimationFrame(this.serializeFrame), this.serializeScheduled = !1), cr(this);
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
    Se(this);
    let e = null;
    try {
      e = JSON.parse(this.stateWidget?.value || "{}");
    } catch {
    }
    this.state = ke(e), this.camera = de(this.state, Math.min(this.frame, this.state.duration_frames - 1)), this.sceneBaseline = this.stateWidget?.value ?? this.sceneBaseline, this.sceneName = this.state.metadata?.scene_name || "", rr(this.node), this.dispatchEvent(new CustomEvent("upstreamchange", { detail: { reason: "restore" } }));
  }
  /** Apply a state mutation headlessly, whether or not a workbench is open. */
  mutate(e, { reason: n = "mutation", dirty: r = 0 } = {}) {
    e(this.state), Se(this), this.scheduleSerialize(n), r && this.requestUiUpdate(r, n);
  }
  replaceState(e, { reason: n = "replace" } = {}) {
    this.state = ke(e), Se(this), this.sceneName = this.state.metadata?.scene_name || "", this.scheduleSerialize(n), this.dispatchEvent(new CustomEvent("upstreamchange", { detail: { reason: n } }));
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
const Q = 1, Ft = 50, H = 120, pe = 160, mr = Object.freeze(["perspective", "orthographic"]), g = Object.freeze({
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
}), An = Object.freeze(Object.values(g)), P = Object.freeze({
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
}), hr = Object.freeze(Object.values(P));
class u extends Error {
  constructor(e, n, r = null, s = null) {
    super(n), this.name = "DirectorApiError", this.code = e, this.operationIndex = r, this.details = s;
  }
}
const ur = /* @__PURE__ */ new Set(["good", "warning", "bad", "unknown"]);
function pr(t, e) {
  const n = Math.max(0, Math.floor(Number(e) || 0)), r = Array.from({ length: n }, (i, o) => ({ frame: o, state: "unknown", score: null })), s = t?.solve_health_v1;
  if (!s || !Array.isArray(s.frames)) return r;
  for (const i of s.frames) {
    const o = Number(i?.frame);
    if (!Number.isInteger(o) || o < 0 || o >= r.length) continue;
    const a = ur.has(i?.state) ? i.state : "unknown", c = i?.score;
    let d = null;
    if (c != null) {
      const l = Number(c);
      d = Number.isFinite(l) ? Math.max(0, Math.min(1, l)) : null;
    }
    r[o] = { frame: o, state: a, score: d };
  }
  return r;
}
const _r = 25, zt = 100;
function _e(t, e) {
  const n = t?.offset === void 0 ? 0 : Number(t.offset), r = t?.limit === void 0 ? _r : Number(t.limit);
  if (!Number.isInteger(n) || n < 0)
    throw new u(
      "BAD_QUERY",
      "offset must be a non-negative integer"
    );
  if (!Number.isInteger(r) || r < 1 || r > zt)
    throw new u(
      "BAD_QUERY",
      `limit must be between 1 and ${zt}`
    );
  return {
    offset: n,
    limit: r,
    end: Math.min(e, n + r)
  };
}
function rt(t) {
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
function gr(t) {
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
function re(t) {
  return typeof structuredClone == "function" ? structuredClone(t) : JSON.parse(JSON.stringify(t));
}
function br(t) {
  return Number.isInteger(t.directorRevision) ? Math.max(0, t.directorRevision) : 0;
}
function x(t, e) {
  return {
    ...e,
    revision: br(t)
  };
}
function wr(t, e) {
  const n = t.state || {};
  switch (e?.type) {
    case P.SCENE_GET:
      return x(t, {
        version: 1,
        type: e.type,
        scene: re({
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
    case P.SCENE_SUMMARY: {
      const r = n.objects || [], s = n.sequence?.cuts || n.cuts || [];
      return x(t, {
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
    case P.CAMERA_GET: {
      const r = e.cameraId || n.active_camera_id, s = (n.cameras || []).find((i) => i.id === r);
      if (!s) throw new u("UNKNOWN_CAMERA", `Unknown camera: ${r}`);
      return x(t, { version: 1, type: e.type, camera: re(s) });
    }
    case P.CAMERA_LIST: {
      const r = n.cameras || [], { offset: s, limit: i, end: o } = _e(e, r.length);
      return x(t, {
        version: 1,
        type: e.type,
        items: r.slice(s, o).map(gr),
        total: r.length,
        offset: s,
        limit: i
      });
    }
    case P.TIMELINE_GET:
      return x(t, {
        version: 1,
        type: e.type,
        timeline: re({
          frame: t.frame ?? 0,
          duration_frames: n.duration_frames,
          fps: n.fps,
          playback_range: Array.isArray(n.playback_range) ? n.playback_range : null
        })
      });
    case P.SELECTION_GET:
      return x(t, {
        version: 1,
        type: e.type,
        selection: {
          entity: t.selectedEntity ?? null,
          objectId: t.selectedObjectId ?? null,
          objectIds: [...t.selectedObjectIds || []],
          keyFrame: t.selectedKeyFrame ?? null
        }
      });
    case P.HEALTH_GET:
      return x(t, {
        version: 1,
        type: e.type,
        frames: pr(n.metadata, n.duration_frames)
      });
    case P.ASSET_LIST: {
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
      return x(t, { version: 1, type: e.type, items: re(s), total: s.length });
    }
    case P.ASSET_GET: {
      const r = (n.objects || []).find((s) => s.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      return x(t, {
        version: 1,
        type: e.type,
        asset: re({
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
    case P.CHARACTER_GET_RIG: {
      const r = (n.objects || []).find((i) => i.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      const s = r.character || null;
      return x(t, {
        version: 1,
        type: e.type,
        rig: re({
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
    case P.CHARACTER_GET_POSE: {
      const r = (n.objects || []).find((i) => i.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      const s = r.character?.pose || {};
      return x(t, {
        version: 1,
        type: e.type,
        pose: re({
          objectId: r.id,
          preset_id: s.preset_id || "neutral",
          root_offset: Array.isArray(s.root_offset) ? s.root_offset : [0, 0, 0],
          joints: s.joints || {},
          has_motion: !!r.character?.motion
        })
      });
    }
    case P.OBJECT_LIST: {
      const r = n.objects || [], { offset: s, limit: i, end: o } = _e(e, r.length);
      return x(t, {
        version: 1,
        type: e.type,
        items: r.slice(s, o).map(rt),
        total: r.length,
        offset: s,
        limit: i
      });
    }
    case P.OBJECT_GET: {
      const r = (n.objects || []).find((s) => s.id === e.objectId);
      if (!r) throw new u("UNKNOWN_OBJECT", `Unknown object: ${e.objectId}`);
      return x(t, {
        version: 1,
        type: e.type,
        object: re({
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
    case P.OBJECT_SEARCH: {
      const r = String(e.text || "").trim().toLowerCase(), s = Array.isArray(e.tags) ? e.tags.map((p) => String(p).toLowerCase()) : [], i = e.asset_kind !== void 0 ? e.asset_kind : null, o = e.type_ !== void 0 ? e.type_ : e.objectType !== void 0 ? e.objectType : null, a = typeof e.enabled == "boolean" ? e.enabled : null, c = (p) => {
        if (r && ![p.id, p.name || "", ...Array.isArray(p.tags) ? p.tags : []].map((b) => String(b).toLowerCase()).some((b) => b.includes(r)))
          return !1;
        if (s.length) {
          const _ = (Array.isArray(p.tags) ? p.tags : []).map((b) => String(b).toLowerCase());
          if (!s.every((b) => _.includes(b))) return !1;
        }
        return !(i !== null && p.asset_kind !== i || o !== null && p.type !== o || a !== null && p.enabled !== !1 !== a);
      }, d = (n.objects || []).filter(c), { offset: l, limit: f, end: m } = _e(e, d.length);
      return x(t, {
        version: 1,
        type: e.type,
        items: d.slice(l, m).map(rt),
        total: d.length,
        offset: l,
        limit: f
      });
    }
    case P.CHARACTER_LIST: {
      const r = (n.objects || []).filter((a) => a.asset_kind === "character"), { offset: s, limit: i, end: o } = _e(e, r.length);
      return x(t, {
        version: 1,
        type: e.type,
        items: r.slice(s, o).map((a) => ({
          ...rt(a),
          has_motion: !!a.character?.motion,
          pose_preset: a.character?.pose?.preset_id || null
        })),
        total: r.length,
        offset: s,
        limit: i
      });
    }
    case P.SHOT_LIST: {
      const r = n.sequence?.cuts || n.cuts || [], s = Math.max(0, (n.duration_frames || 1) - 1), i = r.map((d, l) => ({
        index: l,
        start: d.start,
        end: l + 1 < r.length ? r[l + 1].start - 1 : s,
        camera_id: d.camera_id
      })), { offset: o, limit: a, end: c } = _e(e, i.length);
      return x(t, {
        version: 1,
        type: e.type,
        items: i.slice(o, c),
        total: i.length,
        offset: o,
        limit: a
      });
    }
    case P.KEYFRAME_LIST: {
      const r = e.cameraId || n.active_camera_id, s = (n.cameras || []).find((d) => d.id === r);
      if (!s) throw new u("UNKNOWN_CAMERA", `Unknown camera: ${r}`);
      const i = s.keyframes || [], { offset: o, limit: a, end: c } = _e(e, i.length);
      return x(t, {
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
const Oe = 2.5, Er = "omnicam/library", yr = "majoor_omnicam/blockout_library", Ar = Object.freeze({
  "omnicam.helper.human_lowpoly": "human",
  "omnicam.helper.null": "null"
});
function Je(t, e) {
  if (!Array.isArray(t) || t.length < 3) return [...e];
  const n = t.slice(0, 3).map((r) => Number(r));
  return n.every((r) => Number.isFinite(r)) ? n : [...e];
}
function vr(t) {
  const e = Je(t.base_size, [1, 1, 1]);
  if (e.every((r) => r === 1)) return [1, 1, 1];
  const n = Math.max(...e) / Oe;
  return [n, n, n];
}
function Tr(t) {
  const e = Je(t.base_size, [1, 1, 1]);
  return e.map((n) => n / Math.max(...e));
}
function Ir(t) {
  return t.file ? `${t.source === "legacy" ? yr : Er}/${t.file} [input]` : "";
}
function Wt(t, e, n) {
  const r = t || "asset";
  let s = `${r}_${n}`, i = 2;
  for (; e && e.has(s); ) s = `${r}_${n}_${i++}`;
  return s;
}
function kr(t) {
  return {
    rig_profile: !!(t.rig && Object.keys(t.rig.bone_map || {}).length) ? t.rig.profile || "omnicam_humanoid_v1" : null,
    pose: { preset_id: "neutral", root_offset: [0, 0, 0], joints: {} },
    motion: null
  };
}
function vn(t, e = {}) {
  if (!t || typeof t != "object" || !t.id)
    throw new Error("compileInstance: an AssetDefinition is required");
  const n = Je(e.point, [0, 0, 0]), r = String(e.idSeed || Date.now().toString(36)), s = String(t.kind || "prop"), i = s === "character", o = Ar[t.id];
  if (s === "helper" && !t.file && o && o !== "null")
    return {
      id: Wt(o, e.existingIds, r),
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
    id: Wt(s === "character" ? "character" : s, e.existingIds, r),
    type: "glb",
    // `type` stays "glb" for legacy render compatibility; `format` drives which
    // three.js loader the viewport picks (a catalog FBX character needs
    // FBXLoader, not GLTFLoader).
    format: String(t.format || "glb").toLowerCase() === "fbx" ? "fbx" : "glb",
    name: t.name || t.id,
    position: n,
    rotation: Je(e.rotation, [0, 0, 0]),
    size: vr(t),
    keyframes: [],
    enabled: !0,
    asset: Ir(t),
    asset_id: t.id,
    asset_kind: s,
    tags: [...t.tags || []]
  };
  return (i || s === "animal") && (a.character = kr(t)), s === "animal" && (a.proportions = Tr(t)), a;
}
function go({ groundHit: t, orbitTarget: e } = {}) {
  return Array.isArray(t) && t.length >= 3 && t.every((n) => Number.isFinite(n)) ? t.slice(0, 3).map(Number) : Array.isArray(e) && e.length >= 3 && e.every((n) => Number.isFinite(n)) ? [Number(e[0]), 0, Number(e[2])] : [0, 0, 0];
}
const Tn = {
  extreme_close_up: { coverage: 7, aim: 0.93 },
  close_up: { coverage: 4, aim: 0.88 },
  medium_close_up: { coverage: 2.7, aim: 0.82 },
  medium_shot: { coverage: 1.9, aim: 0.74 },
  medium_long_shot: { coverage: 1.35, aim: 0.63 },
  full_shot: { coverage: 0.85, aim: 0.5 },
  wide_shot: { coverage: 0.42, aim: 0.5 },
  extreme_wide_shot: { coverage: 0.15, aim: 0.5 }
}, Sr = {
  extreme_close_up: { coverage: 1.1, aim: 0.5 },
  close_up: { coverage: 0.82, aim: 0.5 },
  medium_close_up: { coverage: 0.63, aim: 0.5 },
  medium_shot: { coverage: 0.46, aim: 0.5 },
  medium_long_shot: { coverage: 0.31, aim: 0.5 },
  full_shot: { coverage: 0.2, aim: 0.5 },
  wide_shot: { coverage: 0.1, aim: 0.5 },
  extreme_wide_shot: { coverage: 0.04, aim: 0.5 }
}, Ht = Object.freeze(Object.keys(Tn)), In = ["ground", "null", "sun_light", "point_light", "spot_light"];
function ee(t) {
  return t?.type === "human" || t?.asset_kind === "character";
}
const $ = (t) => t?.asset_kind === "animal";
function et(t) {
  return (t.proportions || [1, 1, 1]).map((n, r) => Math.abs(t.size?.[r] ?? 1) * Oe * n);
}
function Nr(t) {
  const e = (t || []).filter((n) => n.enabled !== !1 && !In.includes(n.type));
  return e.find((n) => n.semantic === "subject") || e.find((n) => n.id === "subject") || e.find(ee) || e.find($) || e[0] || null;
}
function fe(t, e, n) {
  const { position: r, rotation: s, size: i } = Le(t, e, n);
  if ($(e)) {
    const [d, l, f] = et({ ...e, size: i }), [m, p] = [Math.sin, Math.cos].map((y) => Math.abs(y(s[1] * Math.PI / 180))), [_, b] = [(d * p + f * m) / 2, (d * m + f * p) / 2];
    return { min: [r[0] - _, r[1], r[2] - b], max: [r[0] + _, r[1] + l, r[2] + b] };
  }
  const o = Math.abs(i[1]) * (e.asset_kind === "character" && e.type !== "human" ? Oe : 1), a = ee(e) ? r[1] : r[1] - o / 2, c = [Math.abs(i[0]) / 2, Math.abs(i[2]) / 2];
  return {
    min: [r[0] - c[0], a, r[2] - c[1]],
    max: [r[0] + c[0], a + o, r[2] + c[1]]
  };
}
function kn(t, e, n, { person: r = !1 } = {}) {
  const { coverage: s, aim: i } = (r ? Tn : Sr)[n], o = Ke(e.max, e.min), a = o[1] > 0.05 ? o[1] : Math.max(...o, 0.05), c = [
    (e.min[0] + e.max[0]) / 2,
    e.min[1] + o[1] * i,
    (e.min[2] + e.max[2]) / 2
  ], d = Ke(t.position, t.target), l = Math.hypot(...d) > 1e-6 ? We(d) : [0, 0, 1], f = a / s;
  if (t.camera_type === "orthographic")
    return { ...t, target: c, position: oe(c, d), zoom: 10 / f };
  const m = (Math.abs(l[0]) * o[0] + Math.abs(l[2]) * o[2]) / 2, p = f / (2 * Math.tan(t.fov * Math.PI / 360)) + m;
  return { ...t, target: c, position: oe(c, Pe(l, p)) };
}
function bo(t, e) {
  const n = t.activeCameraTrack(), r = t.selectedObject?.() || Nr(t.state.objects);
  if (!r || In.includes(r.type)) return { error: "no_subject" };
  if (n?.locked) return { error: "locked", name: n.name };
  t.checkpoint("Frame shot size");
  const s = t.webgl?.getObjectWorldBounds?.(r.id) || fe(t.state.objects, r, t.frame), i = kn(t.camera, s, e, { person: ee(r) });
  return t.beginCameraEdit(), Object.assign(t.camera, i), Sn(t.state, n, r, i.target, t.frame), t.commitCameraEdit(), t.finishCameraEdit(), t.serialize(), t.refreshInspector(), t.updateHudCamera(), t.render(), { subject: r };
}
function Sn(t, e, n, r, s) {
  !e || e.target_object_id !== n.id || (e.target_offset = Ke(r, Le(t.objects, n, s).position), e.id === t.active_camera_id && (t.target_offset = [...e.target_offset]));
}
const Or = 9.81, Rr = { walk: { clip: "Walk", froude: 0.47 }, run: { clip: "Run", froude: 2.3 } }, Cr = { clip: "Fly", speed: 6 }, Mr = { Talk: "Idle", Wave: "Idle", Crouch: "Sit", Hit: "Idle", Drive: "Sit" }, jr = { horse_01: [0.69, -0.12], deer_01: [0.61, -0.1], lion_01: [0.77, 0.04], cow_01: [0.93, -0.11] }, Dr = 0.72, Lr = 0.9;
function Vt(t, e) {
  if (e === "fly") return Cr;
  const n = Rr[e];
  return n && { clip: n.clip, speed: n.froude * Math.sqrt(Or * et(t)[1] / 2) };
}
const Pr = (t) => Mr[t] || t;
function Nn(t) {
  const e = et(t), [n, r] = jr[String(t.asset_id || "").split(".").pop()] || [1, -0.09], s = e[1] * n;
  return s < Lr ? null : { size: e, seat: [0, s - Dr, e[2] * r] };
}
const Re = Math.PI / 180, G = (t, e) => Math.hypot(e[0] - t[0], e[2] - t[2]), Ce = (t, e) => Math.atan2(e[0] - t[0], e[2] - t[2]) / Re, Ge = (t, e, n = 360) => t + n * Math.round((e - t) / n);
function se([t, e, n], r, s) {
  const i = Math.sin(s * Re), o = Math.cos(s * Re);
  return [r[0] + t * o + n * i, r[1] + e, r[2] - t * i + n * o];
}
function It(t, e, n) {
  const [r, s, i] = [t[0] - e[0], t[1] - e[1], t[2] - e[2]], o = Math.sin(n * Re), a = Math.cos(n * Re);
  return [r * a - i * o, s, r * o + i * a];
}
function te(t, e, n) {
  return t.map((r, s) => r + (e[s] - r) * n);
}
function Ur(t, e) {
  if (!e.length) return;
  const n = e[0].frame, r = yn(t, n), s = new Map((t.keyframes || []).filter((i) => i.frame < n).map((i) => [i.frame, i]));
  for (const { frame: i, position: o, yaw: a } of e)
    s.set(i, {
      frame: i,
      transform: { position: [...o], rotation: [r.rotation[0], a, r.rotation[2]], size: [...r.size] },
      interpolation: "linear"
    });
  t.keyframes = [...s.values()].sort((i, o) => i.frame - o.frame);
}
const xr = {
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
function Me(t) {
  const e = Math.abs(t.size?.[0] ?? 1), n = xr[String(t.asset_id || "").split(".").pop()];
  if (n) {
    const s = e * Oe / Math.max(...n.size);
    return { size: n.size.map((i) => i * s), seat: n.seat.map((i) => i * s) };
  }
  const r = e * Oe;
  return { size: [r * 0.42, r * 0.34, r], seat: [r * 0.085, r * 0.03, 0] };
}
const Kt = Object.freeze(["side", "left", "right", "front", "behind"]), Jt = 8, $r = 1.5, Br = 16 / 9, Fr = { side: 90, left: 90, right: -90, front: 0, behind: 180 };
function zr(t, e) {
  const n = (r) => r.map((s, i) => {
    let o = 0;
    for (let a = i - e; a <= i + e; a += 1) o += r[Math.min(r.length - 1, Math.max(0, a))];
    return o / (2 * e + 1);
  });
  return n(n(t));
}
function Wr(t, e, n, r) {
  return ee(e) && t.objects.find((s) => {
    const i = s.enabled === !1 ? null : s.asset_kind === "vehicle" ? Me(s) : $(s) && Nn(s);
    if (!i) return !1;
    const { position: o, rotation: a } = Le(t.objects, s, r), { size: c } = i, [d, l, f] = It(n, o, a[1]);
    return Math.abs(d) < c[0] / 2 && Math.abs(f) < c[2] / 2 && Math.abs(l) < c[1];
  }) || null;
}
function Hr(t, e, n) {
  if (e.asset_kind === "vehicle") return Me(e).size;
  if ($(e)) return et(e);
  const { min: r, max: s } = fe(t.objects, e, n), i = s[1] - r[1];
  return ee(e) ? [0.6, i, 0.6] : [s[0] - r[0], i, s[2] - r[2]];
}
function Vr(t, e, n, { side: r = "side", distance: s, height: i, startFrame: o, endFrame: a }) {
  const c = ae(e.keyframes?.length ? de(e, o, t.objects) : e.camera), d = Array.from({ length: a - o + 1 }, (I, A) => o + A), l = t.fps || 24, f = Math.tan(c.fov * Math.PI / 360), m = d.map((I) => Le(t.objects, n, I));
  if (m.every(({ position: I }) => Math.hypot(...I.map((A, B) => A - m[0].position[B])) < 0.05))
    throw Object.assign(new Error(`${n.id} does not move, a clip plays on the spot: write an object.perform for it before camera.follow`), { code: "NOTHING_TO_FOLLOW" });
  const p = [];
  for (let I = 0; I < d.length; I += 1) {
    const [A, B] = [m[Math.max(0, I - 1)].position, m[Math.min(d.length - 1, I + 1)].position], { rotation: ue } = m[I], Y = (ee(n) || $(n)) && Math.abs(Ge(Ce(A, B), ue[1]) - ue[1]) > 50;
    p.push(G(A, B) * (l / 2) > 0.4 && !Y ? Ce(A, B) : null);
  }
  let _ = p.find((I) => I !== null) ?? m[0].rotation[1];
  r === "side" && It(c.position, m[0].position, _)[0] < 0 && (_ += 180);
  const b = r === "side" ? 180 : 360, y = p.map((I) => (I !== null && (_ = Ge(I, _, b)), _)), E = [], R = [], S = [];
  for (const [I, A] of d.entries()) {
    const { position: B } = m[I], ue = Wr(t, n, B, A), Y = Hr(t, ue || n, A), [Wn, Hn] = r === "front" || r === "behind" ? [Y[2], Y[0]] : [Y[0], Y[2]], Dt = Math.max(Y[1] * 1.7, Hn * 1.35 / Br) / (2 * f) + Wn / 2;
    R.push(s ? ue ? Math.max(s, Dt) : s : Math.max($r, Dt)), E.push(ue ? 0.9 : ee(n) ? Y[1] * 0.6 : Y[1] / 2), S.push(i ?? Math.max(Y[1] * 0.85, Math.min(1.3, R.at(-1) * 0.3)));
  }
  const N = (I, A) => zr(I, Math.max(1, Math.round(A * l))), [z, j, C] = [0, 1, 2].map((I) => N(m.map(({ position: A }) => A[I]), 0.12)), [L, v, k, D] = [N(y, 0.35), N(R, 0.35), N(E, 0.25), N(S, 0.35)], K = [];
  for (let I = 0; I < d.length; I += 1) {
    if (I % Jt && I !== d.length - 1 || I !== d.length - 1 && d.length - 1 - I < Jt / 2) continue;
    const A = [z[I], j[I] + k[I], C[I]], B = se([0, 0, v[I]], [z[I], j[I] + D[I], C[I]], L[I] + Fr[r]);
    K.push({ frame: d[I], camera: { ...ae(c), position: B, target: A }, interpolation: "bezier" });
  }
  return K;
}
const tt = Object.freeze(["walk", "run", "fly", "move"]), On = Object.freeze({ wait: "Idle", idle: "Idle", talk: "Talk", wave: "Wave", sit: "Sit", crouch: "Crouch", hit: "Hit", eat: "Eat" }), Gt = Object.freeze([...tt, "throw", "enter", "drive", "exit", ...Object.keys(On)]), Kr = { walk: { clip: "Walk", speed: 1.4 }, run: { clip: "Run", speed: 4.2 } }, Jr = 3, Gr = 9, Yr = 20, Yt = 0.25, Ue = 0.9, xe = { length: 1.2, windup: 0.36, release: 0.6, speed: 11 }, $e = { height: 1.82, carried: [-0.3, 0.98, 0.18], windup: [-0.42, 1.8, -0.25], release: [-0.32, 1.85, 0.6] }, qt = 0.9, qr = 4, Xr = 1.35, st = (t) => ee(t) || $(t), X = (t, e) => {
  throw Object.assign(new Error(e), { code: t });
}, Qr = (t, e, n) => {
  const { min: r, max: s } = fe(t.objects, e, n);
  return s[1] - r[1];
};
function ht(t, e, n) {
  const r = t.objects.find((s) => s.id === e);
  return r || X("UNKNOWN_OBJECT", `${n}: ${e} does not exist`), r.locked && X("ENTITY_LOCKED", `${e} is locked`), r.parent_id && X("PARENTED_OBJECT", `${e} is attached to ${r.parent_id}: detach it before moving it`), r;
}
function it(t) {
  return ($(t) ? Nn(t) : Me(t)) || X("BAD_VEHICLE", `${t.id} is too small to ride`);
}
function Zr(t, e, n) {
  const r = G(t, n) * 0.45, s = se([0, 0, r], t, e), i = Array.from({ length: 25 }, (c, d) => {
    const l = d / 24;
    return te(te(t, s, l), te(s, n, l), l);
  }), o = [0];
  for (let c = 1; c < i.length; c += 1) o.push(o[c - 1] + G(i[c - 1], i[c]));
  const a = o.at(-1);
  return {
    total: a,
    at(c) {
      const d = Math.min(c, a), l = Math.min(i.length - 1, Math.max(1, o.findIndex((m) => m >= d))), f = o[l] - o[l - 1] || 1;
      return { position: te(i[l - 1], i[l], (d - o[l - 1]) / f), yaw: Ce(i[l - 1], i[l]) };
    }
  };
}
class es {
  constructor(e, n, r) {
    Object.assign(this, { state: e, actor: n, startFrame: r, time: 0, tracks: /* @__PURE__ */ new Map(), clips: /* @__PURE__ */ new Map(), vehicle: null, prop: null, lastGait: "walk" }), this.keyNow(n);
  }
  /** What the performance has done to an object so far, in seconds. */
  track(e) {
    if (!this.tracks.has(e)) {
      const { position: n, rotation: r } = yn(e, this.startFrame);
      this.tracks.set(e, [{ time: 0, position: [...n], yaw: r[1] }]);
    }
    return this.tracks.get(e);
  }
  pose(e = this.actor) {
    return this.track(e).at(-1);
  }
  key(e, n, r, s) {
    const i = this.track(e), o = Ge(s, i.at(-1).yaw);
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
    this.clips.set(e, [...i, { clip: $(e) ? Pr(n) : n, time: r, speed: 1, loop: !0, ...s }]);
  }
  /** Where any object stands now; unlike pose(), leaves it out of the performance. */
  where(e, n) {
    const r = this.state.objects.find((i) => i.id === e);
    if (r || X("UNKNOWN_OBJECT", `${n}: ${e} does not exist`), this.tracks.has(r)) return { object: r, position: this.pose(r).position };
    const s = this.startFrame + Math.round(this.time * (this.state.fps || 24));
    return { object: r, position: Le(this.state.objects, r, s).position };
  }
  destination(e, n) {
    const r = this.pose().position;
    let s, i;
    if (typeof e == "string" ? { object: i, position: s } = this.where(e, "to") : s = [e[0], e.length > 2 ? e[1] : r[1], e.at(-1)], i) s = this.stopShort(s, s, this.reachOf(i));
    else if (st(this.actor))
      for (const o of this.state.objects)
        o === this.actor || o === this.vehicle || o.enabled === !1 || !st(o) || (s = this.stopShort(s, this.where(o.id).position, $(o) ? this.reachOf(o) : qt));
    return n?.action === "throw" && (s = this.stopShort(s, this.where(n.at, "at").position, qr)), [s[0], typeof e == "string" ? r[1] : s[1], s[2]];
  }
  /** How close the actor comes to an object. */
  reachOf(e) {
    const n = $(this.actor) ? fe(this.state.objects, this.actor, this.startFrame) : null, r = n ? Math.max(n.max[0] - n.min[0], n.max[2] - n.min[2]) / 2 + 0.4 : qt;
    if (e.asset_kind === "vehicle") return r + Me(e).size[0] / 2;
    if (!$(e)) return r + 0.25;
    const { min: s, max: i } = fe(this.state.objects, e, this.startFrame);
    return r + Math.max(i[0] - s[0], i[2] - s[2]) / 2;
  }
  /** Pulls a goal back along the way there until it is `gap` away from `point`. */
  stopShort(e, n, r) {
    if (G(e, n) >= r) return e;
    const s = this.pose().position;
    for (let i = 0.98; i > 0; i -= 0.02) {
      const o = te(s, e, i);
      if (G(o, n) >= r) return o;
    }
    return [...s];
  }
  move(e, n, r) {
    const s = $(this.actor) ? Vt(this.actor, e) : Kr[e], i = this.pose(), o = e === "fly" ? Math.hypot(G(i.position, n), n[1] - i.position[1]) : G(i.position, n);
    if (o < 0.05) return;
    const a = r || s?.speed || Jr, c = o / a, d = G(i.position, n) < 0.05 ? i.yaw : Ce(i.position, n);
    if (this.time === 0) this.key(this.actor, 0, i.position, d);
    else {
      this.keyNow(this.actor);
      const l = Math.min(Yt, c / 3);
      this.key(this.actor, this.time + l, te(i.position, n, l / c), d);
    }
    s && (this.play(this.actor, s.clip, this.time, { speed: a / s.speed }), this.lastGait = e), this.time += c, this.key(this.actor, this.time, n, d);
  }
  hand(e, n, r) {
    const s = Qr(this.state, this.actor, this.startFrame) / $e.height;
    return se(e.map((i) => i * s), n, r);
  }
  takeProp(e) {
    if (e.prop) return ht(this.state, e.prop, "prop");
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
    const n = this.pose(), { object: r, position: s } = this.where(e.at, "at"), i = Ge(Ce(n.position, s), n.yaw), o = this.takeProp(e);
    this.tracks.set(o, this.track(this.actor).map((R) => ({ ...R, position: this.hand($e.carried, R.position, R.yaw) }))), this.keyNow(this.actor), this.keyNow(o), this.key(this.actor, this.time + Yt, n.position, i), this.play(this.actor, "Throw", this.time, { loop: !1 }), this.key(o, this.time + xe.windup, this.hand($e.windup, n.position, i), i);
    const a = this.hand($e.release, n.position, i), c = this.time + xe.release;
    this.key(o, c, a, i);
    const d = fe(this.state.objects, r, this.startFrame), l = r.asset_kind === "vehicle" ? Me(r).size[1] : d.max[1] - d.min[1], f = [s[0], s[1] + l * 0.72, s[2]], m = te(f, a, Math.min(0.5, 0.2 / Math.max(0.2, G(f, a)))), p = Math.max(0.3, G(a, m) / xe.speed), _ = 4.9 * p ** 2 / 4;
    for (let R = 1; R <= 6; R += 1) {
      const S = R / 6, N = te(a, m, S);
      this.key(o, c + p * S, [N[0], N[1] + 4 * _ * S * (1 - S), N[2]], i);
    }
    const b = c + p, y = [...te(m, a, Math.min(0.6, 0.5 / Math.max(0.5, G(m, a))))], E = s[1] + Math.abs(o.size?.[1] ?? 0.13) / 2;
    this.key(o, b + 0.25, [(m[0] + y[0]) / 2, E + (m[1] - E) * 0.7, (m[2] + y[2]) / 2], i), this.key(o, b + 0.5, [y[0], E, y[2]], i), st(r) && !r.locked && (this.play(r, "Hit", b, { loop: !1 }), this.play(r, "Idle", b + 1.2)), this.time += xe.length, this.keyNow(this.actor);
  }
  enter(e) {
    const { size: n, seat: r } = it(e), { position: s, yaw: i } = this.pose(e), o = It(this.pose().position, s, i), a = r[0] || Math.sign(o[0]) || 1, c = Math.sign(a) * (n[0] / 2 + 0.5), d = [[c, 0, r[2]]];
    if (o[0] * c < 0) {
      const l = Math.sign(o[2] || 1) * (n[2] / 2 + 0.6);
      d.unshift([c, 0, l]), Math.abs(o[2]) < n[2] / 2 && d.unshift([-c, 0, l]);
    }
    for (const l of d) this.move(this.lastGait, se(l, [s[0], this.pose().position[1], s[2]], i));
    this.keyNow(this.actor), this.play(this.actor, $(e) ? "Ride" : "Drive", this.time + Ue * 0.35), this.time += Ue, this.key(this.actor, this.time, se(r, s, i), i), this.vehicle = e;
  }
  exit() {
    const { size: e, seat: n } = it(this.vehicle), { position: r, yaw: s } = this.pose(this.vehicle);
    this.keyNow(this.actor), this.play(this.actor, "Idle", this.time + Ue * 0.4), this.time += Ue, this.key(this.actor, this.time, se([(Math.sign(n[0]) || 1) * (e[0] / 2 + 0.5), 0, n[2]], r, s), s), this.vehicle = null;
  }
  drive(e) {
    const n = this.vehicle || this.actor, { seat: r } = it(n), s = $(n) && Vt(n, e.action === "walk" ? "walk" : "run"), i = this.pose(n), o = e.to === void 0 ? se([0, 0, Yr], i.position, i.yaw) : this.destination(e.to);
    o[1] = i.position[1];
    const a = Zr(i.position, i.yaw, o);
    if (a.total < 0.05) return;
    const c = a.total / 3, d = e.speed || s?.speed || Gr, l = 2 * c / d, f = l + (a.total - c) / d, m = Math.max(6, Math.ceil(f * 6));
    this.keyNow(n), n !== this.actor && this.keyNow(this.actor), s && (s.clip === "Run" && this.play(n, "Walk", this.time), this.play(n, s.clip, this.time + (s.clip === "Run" ? l / 2 : 0), { speed: d / s.speed }), this.play(n, "Idle", this.time + f));
    for (let p = 1; p <= m; p += 1) {
      const _ = f * p / m, { position: b, yaw: y } = a.at(_ < l ? c * (_ / l) ** 2 : c + (_ - l) * d);
      this.key(n, this.time + _, b, y), n !== this.actor && this.key(this.actor, this.time + _, se(r, b, y), y);
    }
    this.time += f;
  }
  run(e, n) {
    const { action: r } = e;
    if (this.vehicle && $(this.vehicle) && ["walk", "run"].includes(r)) {
      this.drive(e);
      return;
    }
    this.vehicle && !["drive", "exit", "wait", "idle"].includes(r) && this.exit(), tt.includes(r) ? this.move(r, this.destination(e.to, n), e.speed) : r === "throw" ? this.throwAt(e) : r === "enter" ? this.enter(ht(this.state, e.vehicle, "vehicle")) : r === "drive" ? this.drive(e) : r === "exit" ? this.vehicle && this.exit() : (this.vehicle || this.play(this.actor, On[r], this.time, { loop: r !== "hit" }), this.time += e.seconds || 1, this.keyNow(this.actor), this.vehicle && this.keyNow(this.vehicle));
  }
}
function ts(t, { objectId: e, steps: n, startFrame: r = 0, endFrame: s }) {
  const i = ht(t, e, "objectId");
  let o = Math.min(s ?? 1 / 0, (t.duration_frames || 1) - 1);
  r >= o && X("FRAME_OUT_OF_RANGE", `startFrame ${r} leaves no time before frame ${o}`), i.asset_kind !== "vehicle" && n[0].action === "drive" && X("NOT_IN_VEHICLE", `${e} must "enter" a vehicle before it can drive`);
  const a = new es(t, i, r);
  for (const [p, _] of n.entries())
    _.action === "throw" && $(i) && X("BAD_STEP", `${e} is an animal: it cannot throw`), _.action === "fly" && ee(i) && X("BAD_STEP", `${e} cannot fly: use "move"`), _.action === "drive" && !a.vehicle && i.asset_kind !== "vehicle" && X("NOT_IN_VEHICLE", `${e} must "enter" a vehicle before it can drive`), a.run(_, n[p + 1]);
  const c = n.at(-1).action === "fly" && a.pose().position[1] > 0.3;
  !a.vehicle && !c && [...tt, "throw"].includes(n.at(-1).action) && a.play(i, "Idle", a.time);
  const d = t.fps || 24, l = s === void 0 && a.time * d > Xr * (o - r);
  l && (o = r + Math.ceil(a.time * d), t.duration_frames = o + 1);
  const f = Math.max(1, a.time * d / (o - r)), m = (p) => Math.min(o, r + Math.round(p * d / f));
  for (const [p, _] of a.tracks)
    !p.keyframes?.length && p.type === "sphere" && (p.position = [..._[0].position]), Ur(p, _.map(({ time: b, position: y, yaw: E }) => ({ frame: m(b), position: y, yaw: E })));
  for (const [p, _] of a.clips) {
    const b = p.character.motion && r > 0 ? [p.character.motion, ...p.character.motion.then || []] : [], y = _.map(({ clip: S, time: N, speed: z, loop: j }) => ({ clip_id: S, start_frame: m(N), speed: z * f, loop: j }));
    !b.length && y[0].start_frame > 0 && b.push(p.character.motion || { clip_id: "Idle" });
    const [E, ...R] = [...b.filter((S) => (S.start_frame || 0) < y[0].start_frame), ...y];
    p.character.motion = { ...E, then: R };
  }
  return { endFrame: m(a.time), pace: f, extended: l, objects: [...a.tracks.keys()].map((p) => p.id) };
}
const Xt = 24, ns = 1.35, Ye = (t) => typeof t == "number" && Number.isFinite(t), Qt = (t) => typeof t == "string" && t.length > 0 || Array.isArray(t) && [2, 3].includes(t.length) && t.every(Ye);
function Rn(t, e) {
  for (const n of ["startFrame", "endFrame"])
    if (t[n] !== void 0 && !(Number.isInteger(t[n]) && t[n] >= 0))
      throw new u("BAD_FRAME", `${n} must be a non-negative integer frame`, e);
}
function Cn(t, e) {
  if (typeof t.objectId != "string" || !t.objectId)
    throw new u("BAD_ID", "objectId must be a non-empty string", e);
}
function rs(t, e) {
  Cn(t, e), Rn(t, e);
  const { steps: n } = t;
  if (!Array.isArray(n) || !n.length || n.length > Xt)
    throw new u("BAD_VALUE", `object.perform needs 1 to ${Xt} steps`, e);
  for (const [r, s] of n.entries()) {
    const i = (o) => {
      throw new u("BAD_STEP", `steps[${r}]: ${o}`, e);
    };
    Gt.includes(s?.action) || i(`"action" must be one of: ${Gt.join(", ")}`), tt.includes(s.action) && !Qt(s.to) && i(`${s.action} needs "to": [x, 0, z] or an object id`), s.action === "drive" && s.to !== void 0 && !Qt(s.to) && i('drive takes "to": [x, 0, z] or an object id'), s.action === "throw" && typeof s.at != "string" && i('throw needs "at": the id of the target'), s.action === "enter" && typeof s.vehicle != "string" && i('enter needs "vehicle": its id');
    for (const o of ["speed", "seconds"])
      s[o] !== void 0 && !(Ye(s[o]) && s[o] > 0) && i(`${o} must be a positive number`);
  }
}
function ss(t, e) {
  if (Cn(t, e), Rn(t, e), t.side !== void 0 && !Kt.includes(t.side))
    throw new u("BAD_VALUE", `side must be one of: ${Kt.join(", ")}`, e);
  if (t.distance !== void 0 && !(Ye(t.distance) && t.distance > 0))
    throw new u("BAD_VALUE", "distance must be a positive number", e);
  if (t.height !== void 0 && !Ye(t.height))
    throw new u("BAD_VALUE", "height must be a finite number", e);
}
function Mn(t) {
  try {
    return t();
  } catch (e) {
    throw e.code ? new u(e.code, e.message) : e;
  }
}
function is(t, e) {
  const n = Mn(() => ts(t, e));
  for (const s of t.objects)
    s.character?.motion && (s.character.motion = mt(s.character.motion));
  const r = n.extended ? `the timeline is now ${t.duration_frames} frames long, so that the action keeps a natural pace` : n.pace > ns && `the action was sped up ${n.pace.toFixed(1)} times to fit before frame ${n.endFrame}`;
  return {
    dirtyMask: h.viewport | h.previews | h.outliner | h.timeline | h.inspector | h.status,
    outcome: { objectId: e.objectId, endFrame: n.endFrame, objects: n.objects },
    ...r ? { warning: r } : {}
  };
}
function os(t, e, n) {
  const r = t.objects.find((d) => d.id === e.objectId);
  if (!r) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  const s = (t.duration_frames || 1) - 1, { startFrame: i = 0 } = e, o = Math.min(s, e.endFrame ?? s);
  if (i >= o) throw new u("BAD_RANGE", `camera.follow needs startFrame before endFrame (last frame: ${s})`);
  const a = Mn(() => Vr(t, n, r, { ...e, startFrame: i, endFrame: o })), c = (n.keyframes || []).filter((d) => d.frame < i || d.frame > o);
  return n.keyframes = [...c, ...a].sort((d, l) => d.frame - l.frame), i === 0 && (n.camera = { ...a[0].camera }), n.target_object_id = null, n.aim_bone = null, n.id === t.active_camera_id && Object.assign(t, { keyframes: n.keyframes, target_object_id: null, aim_bone: null }), { dirtyMask: h.viewport | h.previews | h.timeline | h.inspector };
}
const jn = /* @__PURE__ */ new Set([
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
function nt(t, e, n = "") {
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
function as(t) {
  const e = t === "ground", n = t === "human", r = t === "card", s = t === "sun_light", i = t === "point_light", o = t === "spot_light";
  let a;
  e ? a = [12, 0.1, 12] : n ? a = [0.7, 1.8, 0.4] : r ? a = [2, 3] : a = [1.5, 1.5, 1.5];
  let c = [0, 0, 0], d = [0, 0, 0], l = "#8c929b", f, m, p, _;
  return s ? (c = [5, 8.5, 4], d = [-55, 35, 0], l = "#fff6ec", f = 2.2, m = !0) : i ? (c = [0, 3, 0], l = "#ffffff", f = 2, m = !1) : o && (c = [0, 4, 0], d = [-60, 0, 0], l = "#ffffff", f = 3, p = 45, _ = 0.25, m = !0), {
    position: c,
    rotation: d,
    size: a,
    color: l,
    material_mode: e ? "checker" : "textured",
    ...s || i || o ? { light_role: "auto" } : {},
    ...f !== void 0 ? { intensity: f } : {},
    ...m !== void 0 ? { cast_shadow: m } : {},
    ...p !== void 0 ? { cone_angle: p } : {},
    ..._ !== void 0 ? { penumbra: _ } : {}
  };
}
function cs(t, e) {
  t.cameras ||= [];
  const n = new Set(t.cameras.map((o) => o.id)), r = nt(n, "camera", e.id), s = { ...Jn(), ...e.camera || {} }, i = {
    id: r,
    name: e.name || r,
    color: "#4aa3ef",
    locked: !1,
    muted: !1,
    solo: !1,
    camera: s,
    keyframes: [{ frame: 0, camera: ae(s), interpolation: e.interpolation || "ease" }]
  };
  return t.cameras.push(i), { cameraId: r };
}
function ls(t, e) {
  const n = (t.cameras || []).find((o) => o.id === e.cameraId);
  if (!n) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  const r = new Set(t.cameras.map((o) => o.id)), s = nt(r, "camera", e.id), i = JSON.parse(JSON.stringify(n));
  return i.id = s, i.name = e.name || `${n.name || n.id} copy`, t.cameras.push(i), { cameraId: s };
}
function ds(t, e) {
  const n = t.cameras || [], r = n.findIndex((i) => i.id === e.cameraId);
  if (r === -1) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  if (n.length <= 1) throw new u("LAST_CAMERA", "cannot delete the only camera");
  if (n[r].locked) throw new u("ENTITY_LOCKED", `${e.cameraId} is locked`);
  if ((t.sequence?.cuts || []).some((i) => i.camera_id === e.cameraId))
    throw new u("CAMERA_IN_USE", `${e.cameraId} is referenced by a cut`);
  return n.splice(r, 1), t.active_camera_id === e.cameraId && (t.active_camera_id = n[0].id), t.playblast_camera_id === e.cameraId && (t.playblast_camera_id = n[0].id), { cameraId: e.cameraId };
}
function fs(t, e) {
  const n = (t.cameras || []).find((r) => r.id === e.cameraId);
  if (!n) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  return n.name = String(e.name || "").trim().slice(0, 80) || n.name, { cameraId: n.id };
}
function ms(t, e) {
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
function hs(t, e) {
  if (!jn.has(e.objectType))
    throw new u("UNSUPPORTED_OBJECT_TYPE", `object.create does not support type: ${e.objectType}`);
  t.objects ||= [];
  const n = new Set(t.objects.map((o) => o.id)), r = nt(n, e.objectType, e.id), s = as(e.objectType), i = {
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
function us(t, e) {
  const n = (t.objects || []).find((c) => c.id === e.objectId);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  const r = new Set(t.objects.map((c) => c.id)), s = nt(r, n.type || "object", e.id), i = Array.isArray(e.offset) ? e.offset : [0.35, 0, 0.35], o = JSON.parse(JSON.stringify(n));
  o.id = s, o.name = e.name || `${n.name || n.id} copy`, o.locked = !1;
  const a = Array.isArray(n.position) ? n.position : [0, 0, 0];
  return o.position = [a[0] + i[0], a[1] + i[1], a[2] + i[2]], t.objects.push(o), { objectId: s, resourceRefresh: !!n.asset_id };
}
function ps(t, e) {
  const n = t.objects || [], r = n.findIndex((i) => i.id === e.objectId);
  if (r === -1) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  const s = n[r];
  if (s.id === "subject") throw new u("PROTECTED_OBJECT", "the subject object cannot be deleted");
  if (s.locked) throw new u("ENTITY_LOCKED", `${e.objectId} is locked`);
  for (const i of n)
    i.parent_id === e.objectId && (i.parent_id = null);
  return n.splice(r, 1), { objectId: e.objectId, resourceRefresh: !!s.asset_id };
}
function _s(t, e) {
  const n = (t.objects || []).find((r) => r.id === e.objectId);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e.objectId} does not exist`);
  return n.name = String(e.name || "").trim().slice(0, 80) || n.name, { objectId: n.id };
}
function gs(t, e) {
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
function bs(t, e) {
  t.sequence ||= Tt();
  const n = t.sequence.cuts ||= [], r = Math.max(0, (t.duration_frames || 1) - 1);
  if (!Number.isInteger(e.start) || e.start < 0 || e.start > r)
    throw new u("FRAME_OUT_OF_RANGE", `cut start must be within 0..${r}`);
  if (!(t.cameras || []).find((o) => o.id === e.cameraId)) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  const i = n.find((o) => o.start === e.start);
  return i ? i.camera_id = e.cameraId : n.push({ start: e.start, camera_id: e.cameraId }), n.sort((o, a) => o.start - a.start), t.sequence.enabled = !0, { start: e.start, cameraId: e.cameraId };
}
function ws(t, e) {
  t.sequence ||= Tt();
  const n = t.sequence.cuts || [], r = n.findIndex((s) => s.start === e.start);
  if (r === -1) throw new u("UNKNOWN_CUT", `no cut starts at frame ${e.start}`);
  return n.splice(r, 1), n.length && (n[0].start = 0), t.sequence.enabled = n.length > 0, { start: e.start };
}
function Es(t, e) {
  t.sequence ||= Tt();
  const r = (t.sequence.cuts || []).find((i) => i.start === e.start);
  if (!r) throw new u("UNKNOWN_CUT", `no cut starts at frame ${e.start}`);
  if (!(t.cameras || []).find((i) => i.id === e.cameraId)) throw new u("UNKNOWN_CAMERA", `${e.cameraId} does not exist`);
  return r.camera_id = e.cameraId, { start: e.start, cameraId: e.cameraId };
}
const kt = [0, 1, 0], ut = [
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
], wo = {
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
function ys(t, e) {
  const n = [...t.position], r = Array.isArray(e) ? [...e] : [...t.target], s = Ke(r, n), i = Lt(s) > 1e-9 ? We(s) : [0, 0, -1];
  let o = Pt(i, kt);
  Lt(o) < 1e-6 && (o = [1, 0, 0]), o = We(o);
  const a = We(Pt(o, i));
  return { position: n, target: r, forward: i, right: o, up: a };
}
function As(t) {
  return {
    fov: t.fov,
    roll: t.roll || 0,
    zoom: t.zoom || 1,
    near: t.near,
    far: t.far,
    camera_type: t.camera_type || "perspective"
  };
}
function vs(t) {
  return [
    { position: t.position, target: t.target },
    { position: t.position, target: t.target }
  ];
}
function Zt(t, e, n) {
  const r = n === "out" ? -1 : 1, s = oe(t.position, Pe(t.forward, r * e));
  return [
    { position: t.position, target: t.target },
    { position: s, target: t.target }
  ];
}
function en(t, e, n) {
  const r = n === "right" ? 1 : -1, s = Pe(t.right, r * e);
  return [
    { position: t.position, target: t.target },
    { position: oe(t.position, s), target: oe(t.target, s) }
  ];
}
function tn(t, e, n) {
  const s = Pe(kt, (n === "down" ? -1 : 1) * e);
  return [
    { position: t.position, target: t.target },
    { position: oe(t.position, s), target: oe(t.target, s) }
  ];
}
function nn(t, e, n) {
  const r = n === "down" ? -1 : 1, s = oe(t.position, Pe(kt, r * e));
  return [
    { position: t.position, target: t.target },
    { position: s, target: t.target }
  ];
}
function Be(t, { degrees: e = 180, direction: n = "cw", radius: r, radiusEnd: s, heightOffset: i = 0, samples: o = 5, close: a = !1 } = {}) {
  const c = t.target, d = t.position[0] - c[0], l = t.position[2] - c[2], f = Math.hypot(d, l) || 1e-6, m = Math.atan2(l, d), p = Number.isFinite(r) ? r : f, _ = Number.isFinite(s) ? s : p, b = n === "ccw" ? 1 : -1, y = Math.abs(e) * Math.PI / 180 * b, E = Math.max(2, Math.round(o)), R = t.position[1] + i, S = [];
  for (let N = 0; N < E; N += 1) {
    const z = a ? N / E : N / (E - 1), j = m + y * z, C = p + (_ - p) * z;
    S.push({
      position: [c[0] + Math.cos(j) * C, R, c[2] + Math.sin(j) * C],
      target: [...c]
    });
  }
  return S;
}
function Ts({ type: t, camera: e, target: n, startFrame: r, endFrame: s, params: i = {} } = {}) {
  if (!ut.includes(t)) return { ok: !1, reason: "unknown_preset" };
  if (!e || !Array.isArray(e.position) || !Array.isArray(e.target)) return { ok: !1, reason: "invalid_camera" };
  const o = Math.round(Number(r)), a = Math.round(Number(s));
  if (!Number.isFinite(o) || !Number.isFinite(a) || a <= o) return { ok: !1, reason: "invalid_range" };
  const c = ys(e, n), d = Number(i.distance) > 0 ? Number(i.distance) : 1, l = (b, y, E) => ({
    degrees: Number(i.degrees) || b,
    direction: y,
    radius: Number.isFinite(Number(i.radius)) ? Number(i.radius) : void 0,
    heightOffset: Number(i.heightOffset) || 0,
    samples: Number(i.samples) || E
  });
  let f;
  switch (t) {
    case "static":
      f = vs(c);
      break;
    case "dolly_in":
      f = Zt(c, d, "in");
      break;
    case "dolly_out":
      f = Zt(c, d, "out");
      break;
    case "truck_left":
      f = en(c, d, "left");
      break;
    case "truck_right":
      f = en(c, d, "right");
      break;
    case "pedestal_up":
      f = tn(c, d, "up");
      break;
    case "pedestal_down":
      f = tn(c, d, "down");
      break;
    case "crane_up":
      f = nn(c, d, "up");
      break;
    case "crane_down":
      f = nn(c, d, "down");
      break;
    case "arc_left":
      f = Be(c, l(45, "ccw", 5));
      break;
    case "arc_right":
      f = Be(c, l(45, "cw", 5));
      break;
    case "orbit":
      f = Be(c, { ...l(180, i.direction === "ccw" ? "ccw" : "cw", 5), close: !!i.close });
      break;
    case "spiral":
      f = Be(c, {
        ...l(360, i.direction === "ccw" ? "ccw" : "cw", 8),
        radiusEnd: Number.isFinite(Number(i.radiusEnd)) ? Number(i.radiusEnd) : void 0
      });
      break;
    default:
      return { ok: !1, reason: "unknown_preset" };
  }
  if (a - o + 1 < f.length) return { ok: !1, reason: "insufficient_frame_slots" };
  const m = f.map((b, y) => f.length <= 1 ? o : Math.round(o + (a - o) * y / (f.length - 1)));
  for (let b = 1; b < m.length; b += 1) m[b] <= m[b - 1] && (m[b] = m[b - 1] + 1);
  for (let b = m.length - 1; b > 0; b -= 1) m[b] > a - (m.length - 1 - b) && (m[b] = a - (m.length - 1 - b));
  m[0] = o, m[m.length - 1] = a;
  const p = As(e);
  return { ok: !0, keyframes: f.map((b, y) => ({
    frame: m[y],
    interpolation: "smooth",
    camera: { position: b.position, target: b.target, ...p }
  })) };
}
const Is = 2048;
function ks(t, e) {
  const n = t._directorApiTxIds ||= /* @__PURE__ */ new Set();
  for (n.has(e) && n.delete(e), n.add(e); n.size > Is; )
    n.delete(n.values().next().value);
}
function Ss(t, e) {
  return !!t._directorApiTxIds?.has(e);
}
const le = (t) => typeof t == "number" && Number.isFinite(t);
function M(t, e, n) {
  if (!Array.isArray(t) || t.length !== 3 || !t.every(le))
    throw new u("BAD_VECTOR", `${e} must be [x,y,z] of finite numbers`, n);
}
function F(t, e, n) {
  if (!Number.isInteger(t) || t < 0)
    throw new u("BAD_FRAME", `${e} must be a non-negative integer frame`, n);
}
function T(t, e, n, r) {
  if (typeof t != "string" || t.length === 0)
    throw new u("BAD_ID", `${e} must be a non-empty string`, n);
  if (r !== void 0 && t.length > r)
    throw new u("BAD_ID", `${e} exceeds ${r} characters`, n);
}
function we(t, e, n) {
  if (!le(t))
    throw new u("BAD_VALUE", `${e} must be a finite number`, n);
}
function rn(t, e, n) {
  if (!Array.isArray(t) || t.length === 0 || !t.every((r) => Number.isInteger(r) && r >= 0))
    throw new u("BAD_VALUE", `${e} must be a non-empty array of non-negative integer frames`, n);
}
const Ns = /* @__PURE__ */ new Set(["translate", "rotate", "scale"]), Os = /* @__PURE__ */ new Set([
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
function Rs(t, e) {
  for (const n of Object.keys(t))
    if (!Os.has(n))
      throw new u("BAD_VALUE", `camera.create: unsupported camera field "${n}"`, e);
  if (t.position !== void 0 && M(t.position, "camera.position", e), t.target !== void 0 && M(t.target, "camera.target", e), t.up !== void 0 && M(t.up, "camera.up", e), t.fov !== void 0 && (we(t.fov, "camera.fov", e), t.fov < 1 || t.fov > 179))
    throw new u("BAD_VALUE", "camera.fov must be within 1..179", e);
  if (t.roll !== void 0 && we(t.roll, "camera.roll", e), t.zoom !== void 0 && (we(t.zoom, "camera.zoom", e), t.zoom <= 0))
    throw new u("BAD_VALUE", "camera.zoom must be > 0", e);
  if (t.near !== void 0 && (we(t.near, "camera.near", e), t.near <= 0))
    throw new u("BAD_VALUE", "camera.near must be > 0", e);
  if (t.far !== void 0) {
    we(t.far, "camera.far", e);
    const n = t.near === void 0 ? Gn : t.near;
    if (t.far <= n)
      throw new u("BAD_VALUE", "camera.far must be greater than camera.near", e);
  }
  if (t.camera_type !== void 0 && !mr.includes(t.camera_type))
    throw new u("BAD_VALUE", `Unsupported camera_type: ${t.camera_type}`, e);
}
function Cs(t, e) {
  if (!t || typeof t != "object" || Array.isArray(t))
    throw new u("BAD_OPERATION", "operation must be an object", e);
  const { type: n } = t;
  if (!An.includes(n))
    throw new u("UNKNOWN_OPERATION", `Unknown operation type: ${n}`, e);
  switch (n) {
    case g.ASSET_INSTANTIATE: {
      const r = t.asset;
      if (!r || typeof r != "object" || Array.isArray(r))
        throw new u("BAD_VALUE", "asset.instantiate needs a resolved asset object", e);
      if (T(r.id, "asset.id", e), T(r.kind, "asset.kind", e), t.rotation !== void 0 && M(t.rotation, "rotation", e), t.parentId !== void 0 && T(t.parentId, "parentId", e, H), t.motion !== void 0 && T(t.motion?.clip_id, "motion.clip_id", e), String(r.id).length > 120 || String(r.kind).length > 32)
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
      t.point !== void 0 && M(t.point, "point", e), t.id !== void 0 && T(t.id, "id", e);
      break;
    }
    case g.CAMERA_SET_ACTIVE:
      T(t.cameraId, "cameraId", e);
      break;
    case g.CAMERA_SET_LOCKED:
      if (T(t.cameraId, "cameraId", e), typeof t.value != "boolean")
        throw new u("BAD_VALUE", "camera.set_locked needs a boolean value", e);
      break;
    case g.CAMERA_CREATE:
      if (t.id !== void 0 && T(t.id, "id", e, H), t.name !== void 0 && T(t.name, "name", e, pe), t.camera !== void 0) {
        if (typeof t.camera != "object" || Array.isArray(t.camera) || t.camera === null)
          throw new u("BAD_VALUE", "camera.create camera must be an object", e);
        Rs(t.camera, e);
      }
      if (t.interpolation !== void 0 && !He.includes(t.interpolation))
        throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${t.interpolation}`, e);
      break;
    case g.CAMERA_DUPLICATE:
      T(t.cameraId, "cameraId", e, H), t.id !== void 0 && T(t.id, "id", e, H), t.name !== void 0 && T(t.name, "name", e, pe);
      break;
    case g.CAMERA_DELETE:
    case g.CAMERA_SET_PLAYBLAST:
      T(t.cameraId, "cameraId", e, H);
      break;
    case g.CAMERA_RENAME:
      T(t.cameraId, "cameraId", e, H), T(t.name, "name", e, pe);
      break;
    case g.OBJECT_CREATE:
      if (T(t.objectType, "objectType", e), !jn.has(t.objectType))
        throw new u("UNSUPPORTED_OBJECT_TYPE", `object.create does not support type: ${t.objectType}`, e);
      if (t.asset !== void 0 || t.url !== void 0 || t.path !== void 0)
        throw new u("BAD_VALUE", "object.create does not accept asset/url/path -- use asset.instantiate", e);
      t.id !== void 0 && T(t.id, "id", e, H), t.name !== void 0 && T(t.name, "name", e, pe), t.position !== void 0 && M(t.position, "position", e), t.rotation !== void 0 && M(t.rotation, "rotation", e), t.size !== void 0 && M(t.size, "size", e);
      break;
    case g.OBJECT_DUPLICATE:
      T(t.objectId, "objectId", e, H), t.id !== void 0 && T(t.id, "id", e, H), t.name !== void 0 && T(t.name, "name", e, pe), t.offset !== void 0 && M(t.offset, "offset", e);
      break;
    case g.OBJECT_DELETE:
      T(t.objectId, "objectId", e, H);
      break;
    case g.OBJECT_RENAME:
      T(t.objectId, "objectId", e, H), T(t.name, "name", e, pe);
      break;
    case g.OBJECT_SET_PARENT:
      T(t.objectId, "objectId", e, H), t.parentId !== null && t.parentId !== void 0 && T(t.parentId, "parentId", e, H);
      break;
    case g.CAMERA_TRANSFORM:
      if (t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), t.position !== void 0 && M(t.position, "position", e), t.target !== void 0 && M(t.target, "target", e), t.frame !== void 0 && F(t.frame, "frame", e), t.position === void 0 && t.target === void 0)
        throw new u("EMPTY_OPERATION", "camera.transform needs position and/or target", e);
      break;
    case g.CAMERA_LOOK_AT:
      if (t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), t.point !== void 0 && M(t.point, "point", e), t.objectId !== void 0 && t.objectId !== null && T(t.objectId, "objectId", e), t.point === void 0 && t.objectId === void 0)
        throw new u("EMPTY_OPERATION", "camera.look_at needs a point or an objectId", e);
      break;
    case g.CAMERA_FRAME_SHOT:
      if (t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), T(t.objectId, "objectId", e), t.frame !== void 0 && F(t.frame, "frame", e), !Ht.includes(t.shot))
        throw new u("BAD_VALUE", `shot must be one of: ${Ht.join(", ")}`, e);
      break;
    case g.CAMERA_FOLLOW:
      t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), ss(t, e);
      break;
    case g.OBJECT_PERFORM:
      rs(t, e);
      break;
    case g.OBJECT_TRANSFORM:
      if (T(t.objectId, "objectId", e), t.position !== void 0 && M(t.position, "position", e), t.rotation !== void 0 && M(t.rotation, "rotation", e), t.scale !== void 0 && M(t.scale, "scale", e), t.position === void 0 && t.rotation === void 0 && t.scale === void 0)
        throw new u("EMPTY_OPERATION", "object.transform needs position, rotation and/or scale", e);
      break;
    case g.OBJECT_SET_ENABLED:
    case g.OBJECT_SET_LOCKED:
      if (T(t.objectId, "objectId", e), typeof t.value != "boolean")
        throw new u("BAD_VALUE", `${n} needs a boolean value`, e);
      break;
    case g.OBJECT_SET_TAGS:
      if (T(t.objectId, "objectId", e), !Array.isArray(t.tags) || t.tags.some((r) => typeof r != "string"))
        throw new u("BAD_VALUE", "object.set_tags needs a string array", e);
      if (t.tags.length > 64)
        throw new u("BAD_VALUE", "object.set_tags: too many tags", e);
      break;
    case g.OBJECT_SET_ANNOTATION:
      if (T(t.objectId, "objectId", e), t.annotation !== null && (typeof t.annotation != "object" || Array.isArray(t.annotation)))
        throw new u("BAD_VALUE", "object.set_annotation needs an object or null", e);
      break;
    case g.CHARACTER_SET_POSE:
      if (T(t.objectId, "objectId", e), t.pose !== null && (typeof t.pose != "object" || Array.isArray(t.pose)))
        throw new u("BAD_VALUE", "character.set_pose needs a pose object or null", e);
      break;
    case g.CHARACTER_SET_JOINT_ROTATION:
      if (T(t.objectId, "objectId", e), T(t.joint, "joint", e), !Array.isArray(t.rotation) || t.rotation.length !== 4 || !t.rotation.every(le))
        throw new u("BAD_QUATERNION", "rotation must be [x,y,z,w] of finite numbers", e);
      break;
    case g.CHARACTER_SET_MOTION: {
      T(t.objectId, "objectId", e);
      const r = t.motion;
      if (!r || typeof r != "object" || Array.isArray(r))
        throw new u("BAD_VALUE", "character.set_motion needs a motion object", e);
      T(r.clip_id, "motion.clip_id", e);
      for (const s of ["start_frame", "end_frame", "speed", "offset_seconds"])
        if (r[s] !== void 0 && !le(r[s]))
          throw new u("BAD_VALUE", `motion.${s} must be a finite number`, e);
      if (le(r.start_frame) && le(r.end_frame) && r.end_frame > 0 && r.end_frame <= r.start_frame)
        throw new u("BAD_MOTION_RANGE", "motion end_frame is not after start_frame", e);
      break;
    }
    case g.CHARACTER_CLEAR_MOTION:
      T(t.objectId, "objectId", e);
      break;
    case g.KEYFRAME_UPSERT:
      if (t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), F(t.frame, "frame", e), t.interpolation !== void 0 && !He.includes(t.interpolation))
        throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${t.interpolation}`, e);
      if (t.camera !== void 0) {
        if (!t.camera || typeof t.camera != "object")
          throw new u("BAD_VALUE", "keyframe.upsert camera must be an object", e);
        t.camera.position !== void 0 && M(t.camera.position, "camera.position", e), t.camera.target !== void 0 && M(t.camera.target, "camera.target", e);
        for (const r of ["fov", "roll", "zoom", "near", "far"])
          if (t.camera[r] !== void 0 && !le(t.camera[r]))
            throw new u("BAD_VALUE", `camera.${r} must be finite`, e);
      }
      break;
    case g.KEYFRAME_REMOVE:
      t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), F(t.frame, "frame", e);
      break;
    case g.KEYFRAME_SET_INTERPOLATION:
      if (t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), F(t.frame, "frame", e), !He.includes(t.interpolation))
        throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${t.interpolation}`, e);
      break;
    case g.TIMELINE_SET_RANGE:
      if (F(t.start, "start", e), F(t.end, "end", e), t.end < t.start)
        throw new u("BAD_RANGE", "range end is before start", e);
      break;
    case g.TIMELINE_SET_DURATION:
      if (!Number.isInteger(t.frames) || t.frames < 1)
        throw new u("BAD_VALUE", "timeline.set_duration needs frames >= 1", e);
      break;
    case g.CUT_UPSERT:
      F(t.start, "start", e), T(t.cameraId, "cameraId", e);
      break;
    case g.CUT_REMOVE:
      F(t.start, "start", e);
      break;
    case g.CUT_SET_CAMERA:
      F(t.start, "start", e), T(t.cameraId, "cameraId", e);
      break;
    case g.CAMERA_PATH_TRANSFORM_KEYS: {
      t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), rn(t.frames, "frames", e);
      const r = t.transform;
      if (!r || typeof r != "object" || Array.isArray(r))
        throw new u("BAD_VALUE", "camera.path.transform_keys needs a transform object", e);
      if (!Ns.has(r.mode))
        throw new u("BAD_VALUE", "transform.mode must be translate, rotate or scale", e);
      r.mode === "translate" ? M(r.delta, "transform.delta", e) : r.mode === "scale" ? M(r.factors, "transform.factors", e) : M(r.rotationDeg, "transform.rotationDeg", e), r.origin !== void 0 && M(r.origin, "transform.origin", e);
      break;
    }
    case g.CAMERA_PATH_INSERT_KEY:
      t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), F(t.leftFrame, "leftFrame", e), F(t.rightFrame, "rightFrame", e), t.t !== void 0 && we(t.t, "t", e);
      break;
    case g.CAMERA_PATH_DELETE_KEYS:
      t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), rn(t.frames, "frames", e);
      break;
    case g.CAMERA_PATH_REDISTRIBUTE_TIMING:
      t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), t.startFrame !== void 0 && F(t.startFrame, "startFrame", e), t.endFrame !== void 0 && F(t.endFrame, "endFrame", e);
      break;
    case g.CAMERA_PATH_APPLY_PRESET:
      if (t.cameraId !== void 0 && T(t.cameraId, "cameraId", e), !ut.includes(t.presetType))
        throw new u("BAD_VALUE", `presetType must be one of: ${ut.join(", ")}`, e);
      if (F(t.startFrame, "startFrame", e), F(t.endFrame, "endFrame", e), t.endFrame <= t.startFrame)
        throw new u("BAD_RANGE", "camera.path.apply_preset endFrame must be after startFrame", e);
      if (t.target !== void 0 && M(t.target, "target", e), t.params !== void 0 && (typeof t.params != "object" || Array.isArray(t.params)))
        throw new u("BAD_VALUE", "camera.path.apply_preset params must be an object", e);
      break;
    default:
      throw new u("UNKNOWN_OPERATION", `Unknown operation type: ${n}`, e);
  }
}
function Ms(t, e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    throw new u("BAD_TRANSACTION", "transaction must be an object");
  if (e.version !== Q)
    throw new u("UNSUPPORTED_VERSION", `Unsupported API version: ${e.version}`);
  if (typeof e.id != "string" || e.id.length === 0)
    throw new u("BAD_TRANSACTION_ID", "transaction id must be a non-empty string");
  if (Ss(t, e.id))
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
  if (e.operations.length > Ft)
    throw new u(
      "TOO_MANY_OPERATIONS",
      `transaction has ${e.operations.length} operations (max ${Ft})`
    );
  return e.operations.forEach((n, r) => Cs(n, r)), {
    version: Q,
    id: e.id,
    baseRevision: e.baseRevision,
    description: e.description.trim(),
    operations: e.operations,
    validateOnly: e.validateOnly === !0
  };
}
const St = ["pos_x", "pos_y", "pos_z"], pt = 1e-9, Dn = ["auto", "aligned", "free", "corner"];
function W(t, e = 0) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
function Z(t) {
  const e = t?.camera?.position;
  return [W(e?.[0]), W(e?.[1]), W(e?.[2])];
}
function Ee(t, e) {
  return [t[0] - e[0], t[1] - e[1], t[2] - e[2]];
}
function sn(t) {
  return Math.hypot(t[0], t[1], t[2]);
}
function qe(t, e) {
  return [t[0] * e, t[1] * e, t[2] * e];
}
function _t(t, e, n) {
  const r = Z(t), s = e ? Z(e) : r, i = n ? Z(n) : r, o = Math.max(pt, W(t?.frame) - W(e?.frame, W(t?.frame) - 1)), a = Math.max(pt, W(n?.frame, W(t?.frame) + 1) - W(t?.frame)), c = [0, 0, 0], d = [0, 0, 0];
  for (let l = 0; l < 3; l += 1) {
    const f = (r[l] - s[l]) / o, m = (i[l] - r[l]) / a;
    let p = (f + m) * 0.5;
    e ? n ? f * m <= 0 && (p = 0) : p = f : p = m, c[l] = p * a * (1 / 3), d[l] = -p * o * (1 / 3);
  }
  return { out: c, in: d };
}
function Ln(t, e, n) {
  const r = Z(t), s = e ? Z(e) : r, i = n ? Z(n) : r;
  return {
    out: qe(Ee(i, r), 1 / 3),
    in: qe(Ee(s, r), 1 / 3)
  };
}
function gt(t, e) {
  const n = t?.tangents?.channels;
  if (!n) return null;
  const r = e === "out" ? "out_y" : "in_y", s = [0, 0, 0];
  let i = !1;
  for (let o = 0; o < 3; o += 1) {
    const a = n[St[o]];
    a && Number.isFinite(Number(a[r])) && (s[o] = Number(a[r]), i = !0);
  }
  return i ? s : null;
}
function Xe(t) {
  const e = t?.tangents?.spatial_mode;
  return Dn.includes(e) ? e : "auto";
}
function bt(t, e = null, n = null) {
  const r = Xe(t), s = Z(t);
  if (r === "corner") {
    const c = Ln(t, e, n);
    return { in: Fe(s, c.in), out: Fe(s, c.out), mode: r };
  }
  const i = _t(t, e, n), o = (r === "free" || r === "aligned") && gt(t, "out") || i.out, a = (r === "free" || r === "aligned") && gt(t, "in") || i.in;
  return { in: Fe(s, a), out: Fe(s, o), mode: r };
}
function Fe(t, e) {
  return [t[0] + e[0], t[1] + e[1], t[2] + e[2]];
}
function js(t) {
  return t.tangents = t.tangents && typeof t.tangents == "object" ? t.tangents : {}, t.tangents.channels = t.tangents.channels && typeof t.tangents.channels == "object" ? t.tangents.channels : {}, t.tangents.channels;
}
function he(t, e, n) {
  const r = js(t);
  for (let s = 0; s < 3; s += 1) {
    const i = St[s], o = r[i] && typeof r[i] == "object" ? r[i] : {};
    o.mode = "free", o.out_x = 1 / 3, o.in_x = -1 / 3, e === "out" ? o.out_y = n[s] : o.in_y = n[s], o.out_y === void 0 && (o.out_y = 0), o.in_y === void 0 && (o.in_y = 0), r[i] = o;
  }
}
function Qe(t) {
  t.interpolation !== "bezier" && (t.interpolation = "bezier");
}
function Pn(t, e, n) {
  const r = Z(t), s = bt(t, e, n);
  he(t, "out", Ee(s.out, r)), he(t, "in", Ee(s.in, r));
}
function Eo(t, e, n, { prevKey: r = null, nextKey: s = null, breakCoupling: i = !1 } = {}) {
  if (!t || e !== "in" && e !== "out") return t;
  let o = Xe(t);
  if (o === "corner") return t;
  o === "auto" && (o = "aligned", t.tangents = t.tangents && typeof t.tangents == "object" ? t.tangents : {}, t.tangents.spatial_mode = "aligned", Pn(t, r, s));
  const a = Z(t), c = Ee([
    W(n?.[0]),
    W(n?.[1]),
    W(n?.[2])
  ], a);
  if (Qe(t), he(t, e, c), o === "aligned" && !i) {
    const d = e === "out" ? "in" : "out", l = gt(t, d) || (d === "out" ? _t(t, r, s).out : _t(t, r, s).in), f = sn(c), m = sn(l) || f || 1, p = f > pt ? qe(c, -m / f) : qe(l, 1);
    he(t, d, p);
  }
  return t;
}
function ze(t, e, n) {
  if (!t || e !== "in" && e !== "out") return t;
  const r = Z(t);
  return Qe(t), he(t, e, Ee([
    W(n?.[0]),
    W(n?.[1]),
    W(n?.[2])
  ], r)), t;
}
function yo(t, e, { prevKey: n = null, nextKey: r = null } = {}) {
  if (!t || !Dn.includes(e)) return t;
  if (t.tangents = t.tangents && typeof t.tangents == "object" ? t.tangents : {}, t.tangents.spatial_mode = e, e === "auto") {
    if (t.tangents.channels) {
      for (const s of St) delete t.tangents.channels[s];
      Object.keys(t.tangents.channels).length || delete t.tangents.channels;
    }
    return t.interpolation === "bezier" && (t.interpolation = "smooth"), t;
  }
  if (e === "corner") {
    const s = Ln(t, n, r);
    return Qe(t), he(t, "out", s.out), he(t, "in", s.in), t;
  }
  return Qe(t), Pn(t, n, r), t;
}
const Un = 1e-9;
function Ds(t, e) {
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
function Ls(t) {
  const e = t[0]?.length || 0, n = new Array(e).fill(1);
  for (let r = 0; r < e; r += 1) {
    let s = 1 / 0, i = -1 / 0;
    for (const a of t) {
      const c = Number.isFinite(a[r]) ? a[r] : 0;
      c < s && (s = c), c > i && (i = c);
    }
    const o = i - s;
    n[r] = o > Un ? 1 / o : 0;
  }
  return n;
}
function Nt(t, e) {
  const n = t.map((o) => Ds(o, e)), r = Ls(n), s = t.map((o) => o.frame), i = Math.max(1, s[s.length - 1] - s[0]);
  return n.map((o, a) => [
    (s[a] - s[0]) / i,
    ...o.map((c, d) => (Number.isFinite(c) ? c : 0) * r[d])
  ]);
}
function on(t, e) {
  let n = 0;
  for (let r = 0; r < t.length; r += 1) n += (t[r] - e[r]) ** 2;
  return Math.sqrt(n);
}
function Ot(t, e, n) {
  let r = 0;
  for (let a = 0; a < e.length; a += 1) r += (n[a] - e[a]) ** 2;
  if (r <= Un) return on(t, e);
  let s = 0;
  for (let a = 0; a < e.length; a += 1) s += (t[a] - e[a]) * (n[a] - e[a]);
  const i = Math.max(0, Math.min(1, s / r)), o = e.map((a, c) => a + (n[c] - a) * i);
  return on(t, o);
}
function Ps(t, e, n) {
  const r = /* @__PURE__ */ new Set([0, t.length - 1]), s = [[0, t.length - 1]];
  for (; s.length; ) {
    const [i, o] = s.pop();
    if (o - i < 2) continue;
    let a = -1, c = -1;
    for (let d = i + 1; d < o; d += 1) {
      const l = Ot(t[d], t[i], t[o]);
      l > a && (a = l, c = d);
    }
    c < 0 || (a > e || n.has(c)) && (r.add(c), s.push([i, c], [c, o]));
  }
  return r;
}
function Ao(t, e, { tolerance: n = 0.02, keepFrames: r = [] } = {}) {
  const s = [...t].sort((l, f) => l.frame - f.frame);
  if (s.length <= 2 || n <= 0) return { keys: s, removed: 0 };
  const i = Nt(s, e), o = /* @__PURE__ */ new Set(), a = new Set(r);
  s.forEach((l, f) => {
    a.has(l.frame) && o.add(f);
  });
  const c = Ps(i, n, o);
  for (const l of o) c.add(l);
  const d = s.filter((l, f) => c.has(f));
  return { keys: d, removed: s.length - d.length };
}
function vo(t, e, { target: n = 2, keepFrames: r = [] } = {}) {
  let s = [...t].sort((c, d) => c.frame - d.frame);
  const i = Math.max(2, Math.round(n));
  if (s.length <= i) return { keys: s, removed: 0 };
  const o = new Set(r), a = s.length;
  for (; s.length > i; ) {
    const c = Nt(s, e);
    let d = -1, l = 1 / 0;
    for (let f = 1; f < s.length - 1; f += 1) {
      if (o.has(s[f].frame)) continue;
      const m = Ot(c[f], c[f - 1], c[f + 1]);
      m < l && (l = m, d = f);
    }
    if (d < 0) break;
    s = s.filter((f, m) => m !== d);
  }
  return { keys: s, removed: a - s.length };
}
function To(t, e, { mergeWithin: n = 1, epsilon: r = 1e-3, keepFrames: s = [] } = {}) {
  const i = [...t].sort((m, p) => m.frame - p.frame), o = i.length, a = new Set(s), c = [];
  for (const m of i) {
    const p = c[c.length - 1];
    p && m.frame - p.frame <= Math.max(0, n) && !a.has(m.frame) || c.push(m);
  }
  if (c.length <= 2) return { keys: c, removed: o - c.length };
  const d = Nt(c, e), l = /* @__PURE__ */ new Set();
  for (let m = 1; m < c.length - 1; m += 1) {
    if (a.has(c[m].frame)) continue;
    const p = l.has(m - 1) ? null : m - 1;
    if (p === null) continue;
    Ot(d[m], d[p], d[m + 1]) <= r && l.add(m);
  }
  const f = c.filter((m, p) => !l.has(p));
  return { keys: f, removed: o - f.length };
}
function Us(t, e, { minKeys: n = 0 } = {}) {
  const r = new Set(e), s = t.filter((i) => !r.has(i.frame));
  if (s.length < n) {
    const i = t.filter((o) => r.has(o.frame)).sort((o, a) => o.frame - a.frame);
    for (; s.length < n && i.length; ) s.push(i.shift());
    s.sort((o, a) => o.frame - a.frame);
  }
  return { keys: s, removed: t.length - s.length };
}
function Io(t, e, n, { lastFrame: r = 1 / 0 } = {}) {
  const s = [...e].sort((l, f) => l - f);
  if (!n || !s.length)
    return { keys: [...t], moved: 0, frames: s };
  const i = new Set(s), o = new Set(t.filter((l) => !i.has(l.frame)).map((l) => l.frame)), a = s.map((l) => l + n);
  return a.some((l) => l < 0 || l > r || o.has(l)) || new Set(a).size !== a.length ? { keys: [...t], moved: 0, frames: s } : { keys: t.map((l) => i.has(l.frame) ? { ...l, frame: l.frame + n } : l).sort((l, f) => l.frame - f.frame), moved: s.length, frames: a.sort((l, f) => l - f) };
}
function ko(t, e, n) {
  const r = new Set(e);
  return t.map((s) => r.has(s.frame) ? { ...s, interpolation: n } : s);
}
function So(t, e, n, r = []) {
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
function No(t, e, n = "camera", r = 0.5) {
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
    const f = o[l], m = l > 0 ? o[l - 1] : f > 0 ? f - 1 : null, p = l < o.length - 1 ? o[l + 1] : f < i.length - 1 ? f + 1 : null;
    if (m === null || p === null) continue;
    const _ = i[m], b = i[f], y = i[p];
    if (n === "object" && b.transform && _.transform && y.transform)
      for (let E = 0; E < 3; E += 1)
        d[f].transform.position[E] = a * _.transform.position[E] + c * b.transform.position[E] + a * y.transform.position[E], b.transform.rotation && _.transform.rotation && y.transform.rotation && (d[f].transform.rotation[E] = a * _.transform.rotation[E] + c * b.transform.rotation[E] + a * y.transform.rotation[E]);
    else if (b.camera && _.camera && y.camera) {
      for (let E = 0; E < 3; E += 1)
        d[f].camera.position[E] = a * _.camera.position[E] + c * b.camera.position[E] + a * y.camera.position[E], d[f].camera.target[E] = a * (_.camera.target?.[E] ?? 0) + c * (b.camera.target?.[E] ?? 0) + a * (y.camera.target?.[E] ?? 0);
      Number.isFinite(b.camera.roll) && Number.isFinite(_.camera.roll) && Number.isFinite(y.camera.roll) && (d[f].camera.roll = a * _.camera.roll + c * b.camera.roll + a * y.camera.roll), Number.isFinite(b.camera.fov) && Number.isFinite(_.camera.fov) && Number.isFinite(y.camera.fov) && (d[f].camera.fov = a * _.camera.fov + c * b.camera.fov + a * y.camera.fov);
    }
  }
  return d;
}
function ge(t, e, n) {
  return [0, 1, 2].map((r) => t[r] + (e[r] - t[r]) * n);
}
function xs(t, e, n, r, s) {
  const i = ge(t, e, s), o = ge(e, n, s), a = ge(n, r, s), c = ge(i, o, s), d = ge(o, a, s), l = ge(c, d, s);
  return { left: [t, i, c, l], right: [l, d, a, r], point: l };
}
function $s(t, e, n, r) {
  const s = new Set(t.map((a) => a.frame)), i = Math.min(n - 1, Math.max(e + 1, r));
  if (!s.has(i)) return i;
  const o = n - e;
  for (let a = 1; a < o; a += 1)
    for (const c of [i - a, i + a])
      if (!(c <= e || c >= n) && !s.has(c))
        return c;
  return -1;
}
function Bs(t, { leftFrame: e, rightFrame: n, t: r = 0.5 } = {}) {
  const s = [...t].sort((S, N) => S.frame - N.frame), i = s.findIndex((S) => S.frame === e), o = i >= 0 ? i + 1 : -1;
  if (i < 0 || o < 0 || o >= s.length || s[o].frame !== n)
    return { ok: !1, reason: "segment_not_found" };
  if (n - e < 2)
    return { ok: !1, reason: "no_free_frame" };
  const a = Math.min(0.999, Math.max(1e-3, Number.isFinite(r) ? r : 0.5)), c = Math.round(e + a * (n - e)), d = $s(s, e, n, c);
  if (d < 0) return { ok: !1, reason: "no_free_frame" };
  const l = (d - e) / (n - e), f = s[i], m = s[o], p = i > 0 ? s[i - 1] : null, _ = o + 1 < s.length ? s[o + 1] : null, b = f.interpolation === "bezier" || m.interpolation === "bezier", y = de({ keyframes: s }, d), E = { frame: d, interpolation: b ? "bezier" : f.interpolation, camera: y };
  if (b) {
    const S = [...f.camera.position], N = bt(f, p, m).out, z = bt(m, f, _).in, j = [...m.camera.position], C = xs(S, N, z, j, l);
    E.camera = { ...ae(y), position: [...C.point] };
    const L = Xe(f);
    (L === "free" || L === "aligned") && ze(f, "out", C.left[1]);
    const v = Xe(m);
    (v === "free" || v === "aligned") && ze(m, "in", C.right[2]), ze(E, "in", C.left[2]), ze(E, "out", C.right[1]);
  }
  return { ok: !0, keys: [...s, E].sort((S, N) => S.frame - N.frame), frame: d };
}
function Fs(t, e) {
  const { keys: n, removed: r } = Us(t, e, { minKeys: 1 });
  return { ok: r > 0, keys: n, removed: r };
}
function wt(t, e) {
  const n = e || t.active_camera_id, r = (t.cameras || []).find((s) => s.id === n);
  if (!r) throw new u("UNKNOWN_CAMERA", `${n} does not exist`);
  return r;
}
function Ve(t, e) {
  const n = (t.objects || []).find((r) => r.id === e);
  if (!n) throw new u("UNKNOWN_OBJECT", `${e} does not exist`);
  return n;
}
function Et(t, e) {
  const n = ie(t, e);
  if (n.asset_kind !== "character")
    throw new u("NOT_A_CHARACTER", `${e} is not a character`);
  return n;
}
function an(t, e) {
  const n = ie(t, e);
  return $(n) ? n : Et(t, e);
}
function V(t, e) {
  const n = wt(t, e);
  if (n.locked)
    throw new u("ENTITY_LOCKED", `${n.id} is locked`);
  return n;
}
function ie(t, e) {
  const n = Ve(t, e);
  if (n.locked)
    throw new u("ENTITY_LOCKED", `${n.id} is locked`);
  return n;
}
function ot(t) {
  return (!t.camera || typeof t.camera != "object") && (t.camera = {}), t.camera;
}
function ye(t, e) {
  return (t.keyframes || []).find((n) => n.frame === e) || null;
}
function be(t, e, n) {
  e.keyframes = n, e.id === t.active_camera_id && (t.keyframes = n);
}
const Ae = h.viewport | h.previews | h.timeline | h.inspector;
function cn(t, e, n) {
  const r = new Set((t.keyframes || []).map((i) => i.frame)), s = e.find((i) => !r.has(i));
  if (s !== void 0)
    throw new u("UNKNOWN_KEYFRAME", `${n}: camera has no key at frame ${s}`);
}
const zs = {
  [g.ASSET_INSTANTIATE](t, e) {
    const n = new Set((t.objects || []).map((s) => s.id));
    let r;
    try {
      r = vn(e.asset, { point: e.point, rotation: e.rotation, idSeed: e.id, existingIds: n });
    } catch (s) {
      throw new u("BAD_ASSET", `asset.instantiate could not compile: ${s.message}`);
    }
    if (e.parentId) {
      if (!n.has(e.parentId)) throw new u("UNKNOWN_OBJECT", `${e.parentId} does not exist`);
      r.parent_id = e.parentId;
    }
    return e.motion && r.character && (r.character.motion = mt(e.motion)), (t.objects ||= []).push(r), {
      dirtyMask: h.viewport | h.previews | h.outliner | h.inspector,
      outcome: { objectId: r.id, assetId: r.asset_id || null }
    };
  },
  [g.CAMERA_SET_ACTIVE](t, e) {
    return wt(t, e.cameraId), t.active_camera_id = e.cameraId, { dirtyMask: h.viewport | h.previews | h.inspector | h.outliner | h.timeline };
  },
  [g.CAMERA_SET_LOCKED](t, e) {
    return wt(t, e.cameraId).locked = e.value, { dirtyMask: h.outliner | h.inspector | h.viewport };
  },
  [g.CAMERA_CREATE](t, e) {
    const n = cs(t, e);
    return { dirtyMask: h.outliner | h.inspector | h.viewport | h.previews | h.timeline, outcome: n };
  },
  [g.CAMERA_DUPLICATE](t, e) {
    const n = ls(t, e);
    return { dirtyMask: h.outliner | h.inspector | h.viewport | h.previews | h.timeline, outcome: n };
  },
  [g.CAMERA_DELETE](t, e) {
    const n = ds(t, e);
    return { dirtyMask: h.outliner | h.inspector | h.viewport | h.previews | h.timeline, outcome: n };
  },
  [g.CAMERA_RENAME](t, e) {
    V(t, e.cameraId);
    const n = fs(t, e);
    return { dirtyMask: h.outliner | h.inspector, outcome: n };
  },
  [g.CAMERA_SET_PLAYBLAST](t, e) {
    const n = ms(t, e);
    return { dirtyMask: h.outliner | h.inspector | h.status, outcome: n };
  },
  [g.CAMERA_TRANSFORM](t, e) {
    const n = V(t, e.cameraId), r = ot(n);
    e.position && (r.position = [...e.position]), e.target && (r.target = [...e.target]);
    const s = e.frame === void 0 && n.keyframes?.length === 1;
    if (s || Number.isInteger(e.frame)) {
      const i = s ? n.keyframes[0] : ye(n, e.frame);
      if (!i) throw new u("UNKNOWN_KEYFRAME", `camera has no key at frame ${e.frame}`);
      i.camera = { ...i.camera }, e.position && (i.camera.position = [...e.position]), e.target && (i.camera.target = [...e.target]);
    }
    return { dirtyMask: h.viewport | h.previews | h.inspector | h.timeline };
  },
  [g.CAMERA_LOOK_AT](t, e) {
    const n = V(t, e.cameraId);
    if (e.objectId !== void 0 && (e.objectId === null || e.objectId === "" ? (n.target_object_id = null, n.id === t.active_camera_id && (t.target_object_id = null)) : (Ve(t, e.objectId), n.target_object_id = e.objectId, n.id === t.active_camera_id && (t.target_object_id = e.objectId))), e.point) {
      const r = ot(n);
      r.target = [...e.point];
      for (const s of n.keyframes || [])
        s.camera = { ...s.camera, target: [...e.point] };
    }
    return { dirtyMask: h.viewport | h.previews | h.inspector | h.timeline };
  },
  [g.CAMERA_FRAME_SHOT](t, e) {
    const n = V(t, e.cameraId), r = Ve(t, e.objectId), s = e.frame ?? 0;
    if (s >= (t.duration_frames || 0))
      throw new u("FRAME_OUT_OF_RANGE", `frame ${s} is past the timeline`);
    const i = fe(t.objects, r, s), o = ae(n.keyframes?.length ? de(n, s, t.objects) : n.camera), a = kn(o, i, e.shot, { person: ee(r) });
    if ((s === 0 || !n.keyframes?.length) && (n.camera = ae(a)), n.keyframes?.length || e.frame !== void 0) {
      const c = ye(n, s);
      if (c) c.camera = a;
      else {
        const d = [...n.keyframes || [], { frame: s, camera: a, interpolation: "ease" }];
        be(t, n, d.sort((l, f) => l.frame - f.frame));
      }
    }
    return Sn(t, n, r, a.target, s), { dirtyMask: h.viewport | h.previews | h.inspector | h.timeline };
  },
  [g.CAMERA_FOLLOW](t, e) {
    return os(t, e, V(t, e.cameraId));
  },
  [g.OBJECT_PERFORM]: is,
  [g.OBJECT_CREATE](t, e) {
    const n = hs(t, e);
    return { dirtyMask: h.viewport | h.previews | h.outliner | h.inspector, outcome: n };
  },
  [g.OBJECT_DUPLICATE](t, e) {
    const n = us(t, e);
    return { dirtyMask: h.viewport | h.previews | h.outliner | h.inspector, outcome: n };
  },
  [g.OBJECT_DELETE](t, e) {
    const n = ps(t, e);
    return { dirtyMask: h.viewport | h.previews | h.outliner | h.inspector, outcome: n };
  },
  [g.OBJECT_RENAME](t, e) {
    ie(t, e.objectId);
    const n = _s(t, e);
    return { dirtyMask: h.outliner | h.inspector, outcome: n };
  },
  [g.OBJECT_SET_PARENT](t, e) {
    ie(t, e.objectId);
    const n = gs(t, e);
    return { dirtyMask: h.viewport | h.outliner | h.inspector, outcome: n };
  },
  [g.OBJECT_TRANSFORM](t, e) {
    const n = ie(t, e.objectId);
    return e.position && (n.position = [...e.position]), e.rotation && (n.rotation = [...e.rotation]), e.scale && (n.size = [...e.scale]), { dirtyMask: h.viewport | h.previews | h.inspector };
  },
  [g.OBJECT_SET_ENABLED](t, e) {
    return ie(t, e.objectId).enabled = e.value, { dirtyMask: h.viewport | h.previews | h.outliner | h.inspector };
  },
  [g.OBJECT_SET_LOCKED](t, e) {
    return Ve(t, e.objectId).locked = e.value, { dirtyMask: h.outliner | h.inspector };
  },
  [g.OBJECT_SET_TAGS](t, e) {
    const n = ie(t, e.objectId), r = nr(e.tags), s = r.length !== e.tags.length ? "some tags were dropped or normalised" : void 0;
    return r.length ? n.tags = r : delete n.tags, { dirtyMask: h.outliner | h.inspector | h.viewport, warning: s };
  },
  [g.OBJECT_SET_ANNOTATION](t, e) {
    const n = ie(t, e.objectId), r = e.annotation === null ? null : tr(e.annotation);
    if (e.annotation && !r)
      throw new u("BAD_ANNOTATION", "annotation failed validation (text, hex colour, anchor)");
    return r ? n.annotation = r : delete n.annotation, { dirtyMask: h.viewport | h.outliner | h.inspector };
  },
  [g.CHARACTER_SET_POSE](t, e) {
    const n = Et(t, e.objectId);
    if (n.character?.motion)
      throw new u("POSE_MOTION_EXCLUSIVE", "clear the motion clip before editing the pose");
    return n.character = {
      ...n.character || {},
      pose: e.pose === null ? Ut(null) : Ut(e.pose)
    }, { dirtyMask: h.viewport | h.previews | h.inspector };
  },
  [g.CHARACTER_SET_JOINT_ROTATION](t, e) {
    const n = Et(t, e.objectId);
    if (n.character?.motion)
      throw new u("POSE_MOTION_EXCLUSIVE", "clear the motion clip before editing the pose");
    if (!Zn(e.rotation))
      throw new u("BAD_QUATERNION", "rotation is not a usable unit quaternion");
    return n.character = {
      ...n.character || {},
      pose: er(n.character?.pose, e.joint, e.rotation)
    }, { dirtyMask: h.viewport | h.previews | h.inspector };
  },
  [g.CHARACTER_SET_MOTION](t, e) {
    const n = an(t, e.objectId), r = mt(e.motion);
    if (!r) throw new u("BAD_MOTION", "motion failed validation (clip_id, speed, range)");
    const s = n.character?.pose || {};
    return n.character = {
      ...n.character || {},
      pose: { preset_id: s.preset_id || "neutral", root_offset: s.root_offset || [0, 0, 0], joints: {} },
      motion: r
    }, { dirtyMask: h.viewport | h.previews | h.timeline | h.inspector };
  },
  [g.CHARACTER_CLEAR_MOTION](t, e) {
    const n = an(t, e.objectId);
    return n.character ? (n.character = { ...n.character, motion: null }, { dirtyMask: h.viewport | h.previews | h.timeline | h.inspector }) : { dirtyMask: 0 };
  },
  [g.KEYFRAME_UPSERT](t, e) {
    const n = V(t, e.cameraId);
    if (e.frame >= (t.duration_frames || 0))
      throw new u("FRAME_OUT_OF_RANGE", `frame ${e.frame} is past the timeline`);
    n.keyframes ||= [];
    let r = ye(n, e.frame);
    const s = !r;
    if (!r) {
      const o = ye(n, 0)?.camera || n.camera || {};
      r = { frame: e.frame, camera: JSON.parse(JSON.stringify(o)), interpolation: "ease" }, n.keyframes.push(r), n.keyframes.sort((a, c) => a.frame - c.frame);
    }
    e.camera && (r.camera = { ...r.camera, ...JSON.parse(JSON.stringify(e.camera)) }), e.interpolation && (r.interpolation = e.interpolation);
    const i = s && !e.camera ? `keyframe at frame ${e.frame} was created from the existing pose (no "camera" given) -- it will not move the camera unless another keyframe with a different position/target exists` : void 0;
    return { dirtyMask: h.viewport | h.previews | h.timeline | h.inspector, warning: i };
  },
  [g.KEYFRAME_REMOVE](t, e) {
    const n = V(t, e.cameraId), r = (n.keyframes || []).length;
    if (n.keyframes = (n.keyframes || []).filter((i) => i.frame !== e.frame), n.keyframes.length === r)
      throw new u("UNKNOWN_KEYFRAME", `camera has no key at frame ${e.frame}`);
    const s = n.keyframes.length === 0 ? "camera has no keyframes left" : void 0;
    return { dirtyMask: h.viewport | h.previews | h.timeline | h.inspector, warning: s };
  },
  [g.KEYFRAME_SET_INTERPOLATION](t, e) {
    const n = V(t, e.cameraId), r = ye(n, e.frame);
    if (!r) throw new u("UNKNOWN_KEYFRAME", `camera has no key at frame ${e.frame}`);
    if (!He.includes(e.interpolation))
      throw new u("BAD_INTERPOLATION", `Unsupported interpolation: ${e.interpolation}`);
    return r.interpolation = e.interpolation, { dirtyMask: h.timeline | h.viewport | h.previews };
  },
  [g.TIMELINE_SET_RANGE](t, e) {
    const n = Math.max(0, (t.duration_frames || 1) - 1);
    if (e.start > n || e.end > n)
      throw new u("FRAME_OUT_OF_RANGE", `range must stay within 0..${n}`);
    return t.playback_range = [e.start, e.end], { dirtyMask: h.timeline | h.status };
  },
  [g.TIMELINE_SET_DURATION](t, e) {
    if (t.duration_frames = e.frames, Array.isArray(t.playback_range)) {
      const n = e.frames - 1;
      t.playback_range = [
        Math.min(t.playback_range[0], n),
        Math.min(t.playback_range[1], n)
      ];
    }
    return { dirtyMask: h.timeline | h.viewport | h.previews | h.status };
  },
  [g.CUT_UPSERT](t, e) {
    const n = bs(t, e);
    return { dirtyMask: h.timeline | h.viewport | h.previews | h.status, outcome: n };
  },
  [g.CUT_REMOVE](t, e) {
    const n = ws(t, e);
    return { dirtyMask: h.timeline | h.viewport | h.previews | h.status, outcome: n };
  },
  [g.CUT_SET_CAMERA](t, e) {
    const n = Es(t, e);
    return { dirtyMask: h.timeline | h.viewport | h.previews | h.status, outcome: n };
  },
  // Semantic Director API path operations (plan section 22): the same pure
  // maths the manual UI's TransformControls wiring / toolbar actions use
  // (viewport/transform-controls-wiring.js, director/methods/scene.js),
  // reached atomically and with the exact same lock/existence checks. No
  // raw Three.js object ever crosses this boundary -- every input/output
  // here is plain JSON (frames, vectors, strings).
  [g.CAMERA_PATH_TRANSFORM_KEYS](t, e) {
    const n = V(t, e.cameraId);
    cn(n, e.frames, "camera.path.transform_keys");
    const r = (n.keyframes || []).filter((o) => e.frames.includes(o.frame)), s = Array.isArray(e.transform.origin) ? e.transform.origin : qn(r), i = Xn(n.keyframes || [], e.frames, {
      mode: e.transform.mode,
      origin: s,
      delta: e.transform.delta,
      factors: e.transform.factors,
      rotationDeg: e.transform.rotationDeg,
      lookAtActive: Qn(n, t.objects)
    });
    return be(t, n, i), { dirtyMask: Ae };
  },
  [g.CAMERA_PATH_INSERT_KEY](t, e) {
    const n = V(t, e.cameraId), r = Bs(n.keyframes || [], {
      leftFrame: e.leftFrame,
      rightFrame: e.rightFrame,
      t: e.t
    });
    if (!r.ok)
      throw new u(
        r.reason === "no_free_frame" ? "NO_FREE_FRAME" : "SEGMENT_NOT_FOUND",
        `camera.path.insert_key: could not insert a key between frame ${e.leftFrame} and ${e.rightFrame}`
      );
    return be(t, n, r.keys), { dirtyMask: Ae, outcome: { frame: r.frame } };
  },
  [g.CAMERA_PATH_DELETE_KEYS](t, e) {
    const n = V(t, e.cameraId);
    cn(n, e.frames, "camera.path.delete_keys");
    const r = Fs(n.keyframes || [], e.frames);
    if (!r.ok)
      throw new u("CANNOT_DELETE", "camera.path.delete_keys: a camera track needs at least one key");
    return be(t, n, r.keys), { dirtyMask: Ae, outcome: { removed: r.removed } };
  },
  [g.CAMERA_PATH_REDISTRIBUTE_TIMING](t, e) {
    const n = V(t, e.cameraId), r = [...n.keyframes || []].sort((a, c) => a.frame - c.frame), s = Number.isInteger(e.startFrame) ? e.startFrame : r[0]?.frame, i = Number.isInteger(e.endFrame) ? e.endFrame : r[r.length - 1]?.frame, o = Yn(r, { startFrame: s, endFrame: i });
    if (!o.ok) {
      const a = { not_enough_keys: "NOT_ENOUGH_KEYS", invalid_range: "BAD_RANGE", insufficient_frame_slots: "INSUFFICIENT_FRAME_SLOTS" };
      throw new u(a[o.reason] || "BAD_RANGE", `camera.path.redistribute_timing: ${o.reason}`);
    }
    return be(t, n, o.keys), { dirtyMask: Ae };
  },
  [g.CAMERA_PATH_APPLY_PRESET](t, e) {
    const n = V(t, e.cameraId), r = ot(n), s = Ts({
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
    return be(t, n, s.keyframes), { dirtyMask: Ae };
  }
};
function Ws({ state: t, operation: e }) {
  const n = zs[e.type];
  if (!n) throw new u("UNKNOWN_OPERATION", `Unknown operation type: ${e.type}`);
  return n(t, e) || { dirtyMask: 0 };
}
const Hs = 100;
function yt(t, e) {
  if (t === e) return !0;
  if (typeof t != typeof e) return !1;
  if (Array.isArray(t) || Array.isArray(e))
    return !Array.isArray(t) || !Array.isArray(e) || t.length !== e.length ? !1 : t.every((n, r) => yt(n, e[r]));
  if (t && e && typeof t == "object") {
    const n = /* @__PURE__ */ new Set([...Object.keys(t), ...Object.keys(e)]);
    for (const r of n) if (!yt(t[r], e[r])) return !1;
    return !0;
  }
  return !1;
}
function ce(t) {
  return new Map((t || []).map((e) => [e.id, e]));
}
function Vs(t, e) {
  const n = [];
  let r = !1;
  const s = (i, o, a, c) => {
    if (!r && !yt(a, c)) {
      if (n.length >= Hs) {
        r = !0;
        return;
      }
      n.push({ entity: i, field: o, before: a ?? null, after: c ?? null });
    }
  };
  return Js(t, e, s), Ys(t, e, s), Xs(t, e, s), qs(t, e, s), Qs(t, e, s), Zs(t, e, s), { changes: n, truncated: r };
}
const Ks = ["fov", "roll", "zoom", "near", "far", "camera_type"];
function Js(t, e, n) {
  const r = ce(t?.cameras), s = ce(e?.cameras);
  for (const i of r.keys())
    s.has(i) || n(i, "camera", "present", null);
  for (const [i, o] of s) {
    const a = r.get(i);
    if (!a) {
      n(i, "camera", null, "present");
      continue;
    }
    n(i, "name", a.name, o.name), n(i, "locked", !!a.locked, !!o.locked), n(i, "muted", !!a.muted, !!o.muted), n(i, "solo", !!a.solo, !!o.solo), n(i, "target_object_id", a.target_object_id ?? null, o.target_object_id ?? null), n(i, "position", a.camera?.position, o.camera?.position), n(i, "target", a.camera?.target, o.camera?.target);
    for (const c of Ks)
      n(i, c, a.camera?.[c], o.camera?.[c]);
  }
}
const Gs = ["position", "target", "fov", "roll", "zoom", "near", "far", "camera_type"];
function Ys(t, e, n) {
  const r = ce(t?.cameras), s = ce(e?.cameras);
  for (const [i, o] of s) {
    const a = r.get(i), c = new Map((a?.keyframes || []).map((f) => [f.frame, f])), d = new Map((o.keyframes || []).map((f) => [f.frame, f])), l = `${i}@keyframes`;
    for (const [f, m] of c)
      d.has(f) || n(l, `frame_${f}`, m.interpolation ?? "present", null);
    for (const [f, m] of d) {
      const p = c.get(f);
      if (!p) {
        n(l, `frame_${f}`, null, m.interpolation ?? "present");
        continue;
      }
      for (const _ of Gs)
        n(l, `frame_${f}_${_}`, p.camera?.[_], m.camera?.[_]);
      n(l, `frame_${f}_interpolation`, p.interpolation, m.interpolation);
    }
  }
}
function qs(t, e, n) {
  const r = ce(t?.objects), s = ce(e?.objects);
  for (const [i, o] of s) {
    const c = r.get(i)?.character?.pose?.joints || {}, d = o.character?.pose?.joints || {}, l = /* @__PURE__ */ new Set([...Object.keys(c), ...Object.keys(d)]);
    for (const f of l)
      n(`${i}#${f}`, "joint_rotation", c[f] ?? null, d[f] ?? null);
  }
}
function Xs(t, e, n) {
  const r = ce(t?.objects), s = ce(e?.objects);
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
function Qs(t, e, n) {
  n("timeline", "duration_frames", t?.duration_frames, e?.duration_frames), n("timeline", "playback_range", t?.playback_range ?? null, e?.playback_range ?? null);
}
function Zs(t, e, n) {
  const r = new Map((t?.sequence?.cuts || []).map((i) => [i.start, i])), s = new Map((e?.sequence?.cuts || []).map((i) => [i.start, i]));
  for (const [i, o] of r)
    s.has(i) || n(`cut_${i}`, "cut", o.camera_id, null);
  for (const [i, o] of s) {
    const a = r.get(i);
    a ? n(`cut_${i}`, "cut_camera_id", a.camera_id, o.camera_id) : n(`cut_${i}`, "cut", null, o.camera_id);
  }
}
function ei(t) {
  return typeof structuredClone == "function" ? structuredClone(t) : JSON.parse(JSON.stringify(t));
}
function At(t) {
  return Number.isInteger(t.directorRevision) ? Math.max(0, t.directorRevision) : 0;
}
function at(t, e, n) {
  return {
    ok: !1,
    version: Q,
    revision: At(t),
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
function ti(t) {
  const e = (t.state.cameras || []).find(
    (n) => n.id === t.state.active_camera_id
  ) || t.state.cameras?.[0] || null;
  return e ? (t.state.keyframes = e.keyframes, t.state.camera = ae(e.camera), t.camera = ae(e.camera), e) : null;
}
function ni(t, e) {
  e && (t.camera = de(
    e,
    t.frame ?? 0,
    t.state.objects || []
  ));
}
async function ri(t, e, n) {
  const r = n.some((o) => o.resourceRefresh === !0), s = e.operations.filter((o) => o.type === g.OBJECT_DELETE).map((o) => o.objectId);
  for (const o of s)
    t.removeObjectResources?.(o);
  const i = e.operations.some((o) => o.type === g.ASSET_INSTANTIATE);
  (r || i) && await t.restoreAssets?.();
}
function si(t, e, n) {
  if (typeof t.requestUiUpdate == "function") {
    t.requestUiUpdate(e, n);
    return;
  }
  t.camera = t.sampleCamera?.(t.state, t.frame) ?? t.camera, t.refreshObjects?.(), t.refreshKeys?.(), t.refreshInspector?.(), t.render?.();
}
function ii(t, e) {
  let n;
  try {
    n = Ms(t, e);
  } catch (f) {
    if (f instanceof u) return at(t, e?.id, f);
    throw f;
  }
  const r = At(t);
  if (n.baseRevision !== void 0 && n.baseRevision !== r)
    return at(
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
  const s = ei(t.state);
  let i = 0;
  const o = [], a = [];
  for (let f = 0; f < n.operations.length; f += 1)
    try {
      const m = Ws({ ui: t, state: s, operation: n.operations[f] });
      i |= m?.dirtyMask || 0, m?.warning && o.push(m.warning), m?.outcome && a.push({ index: f, ...m.outcome });
    } catch (m) {
      if (m instanceof u)
        return (m.operationIndex === null || m.operationIndex === void 0) && (m.operationIndex = f), at(t, n.id, m);
      throw m;
    }
  if (n.validateOnly) {
    const { changes: f, truncated: m } = Vs(t.state, s);
    return {
      ok: !0,
      version: Q,
      revision: r,
      id: n.id,
      applied: n.operations.length,
      warnings: o,
      outcomes: a,
      dirtyMask: i,
      validateOnly: !0,
      changes: f,
      ...m ? { truncated: !0 } : {}
    };
  }
  t.checkpoint?.(n.description), t.state = ke(s);
  const c = ti(t);
  ks(t, n.id), t.serialize?.(), ni(t, c), si(t, i, `director-api:${n.id}`);
  const d = {
    ok: !0,
    version: Q,
    baseRevision: r,
    revision: At(t),
    id: n.id,
    applied: n.operations.length,
    warnings: o,
    outcomes: a,
    dirtyMask: i
  }, l = ri(t, n, a).catch((f) => {
    console.warn("OmniCam: resource reconciliation failed", f), o.push({
      code: "VIEWPORT_RESOURCE_RECONCILE_FAILED",
      message: "The scene change was committed, but one or more viewport resources could not be refreshed."
    }), t.setStatus?.("The scene change was committed, but one or more viewport resources could not be refreshed.");
  });
  return Object.defineProperty(d, "_reconciliation", { value: l, enumerable: !1 }), d;
}
function oi(t) {
  return {
    query: (e) => wr(t, e),
    execute: (e) => ii(t, e)
  };
}
function ai(t) {
  return t.directorApi = oi(t), t.directorApi;
}
const J = "/majoor/omnicam/library";
function ci(t, e) {
  const n = typeof window < "u" && (window.app?.api || window.__omnicamApi) || null;
  if (!n?.fetchApi) throw new Error("ComfyUI API is unavailable");
  return n.fetchApi(t, e);
}
async function li(t) {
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
function ln(t = {}) {
  const e = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    s == null || s === "" || e.set(r, String(s));
  const n = e.toString();
  return n ? `?${n}` : "";
}
function di({ fetchApi: t = ci } = {}) {
  const e = (n, r) => Promise.resolve(t(n, r)).then(li);
  return {
    list(n = {}) {
      const { kind: r, tag: s, search: i, offset: o, limit: a } = n, c = { tag: s, search: i, offset: o, limit: a };
      return r && r !== "all" && (c.kind = r), e(`${J}${ln(c)}`);
    },
    get(n) {
      return e(`${J}/${encodeURIComponent(n)}`);
    },
    register(n) {
      return e(`${J}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(n)
      });
    },
    patch(n, r) {
      return e(`${J}/${encodeURIComponent(n)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(r)
      });
    },
    remove(n) {
      return e(`${J}/${encodeURIComponent(n)}`, { method: "DELETE" });
    },
    /** Drop rows whose model file is gone, and previews nothing uses. */
    cleanup() {
      return e(`${J}/cleanup`, { method: "POST" });
    },
    importModel(n, r = {}) {
      const s = new FormData();
      return s.append("file", n, r.filename || n.name || "model.glb"), e(`${J}/import${ln(r)}`, { method: "POST", body: s });
    },
    uploadThumbnail(n, r, s = "thumb.webp") {
      const i = new FormData();
      return i.append("file", r, s), e(`${J}/thumbnail/${encodeURIComponent(n)}`, {
        method: "POST",
        body: i
      });
    },
    listPoses() {
      return e(`${J}/poses`);
    },
    savePose(n) {
      return e(`${J}/poses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(n)
      });
    },
    deletePose(n) {
      return e(`${J}/poses/${encodeURIComponent(n)}`, { method: "DELETE" });
    }
  };
}
const w = (t, e) => ({ y: t, ...e ? { clip: e } : {} }), Rt = {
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
}, fi = () => ({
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
}), Ze = Object.freeze(Object.keys(Rt));
function mi(t = "") {
  const e = fi(), n = String(t).trim().toLowerCase();
  return Ze.map((r) => ({ id: `set.${r}`, name: e[r], kind: "set", tags: [], pieces: Rt[r].length })).filter((r) => !n || r.id.includes(n) || r.name.toLowerCase().includes(n));
}
const xn = (t) => Rt[String(t).replace(/^set\./, "")] || null;
function Ct(t) {
  return [...new Set((xn(t) || []).map(([e]) => `omnicam.${e}`))];
}
function Oo(t, e) {
  if (!Array.isArray(t) || !Array.isArray(e)) return 0;
  const [n, r] = [t[0] - e[0], t[2] - e[2]];
  return Math.hypot(n, r) < 1e-3 ? 0 : Math.round(Math.atan2(n, r) / (Math.PI / 4)) * 45;
}
function hi(t, e, { point: n = [0, 0, 0], yaw: r = 0, seed: s } = {}) {
  const i = `${t.id.replace(".", "_")}_${s}`;
  return [
    { type: "object.create", objectType: "null", id: i, name: t.name, position: n, rotation: [0, r, 0], size: [1, 1, 1] },
    ...xn(t.id).map(([o, a, c, d, l = {}], f) => ({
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
const ui = 400, pi = 20, ct = (t) => t.available !== !1, _i = (t) => (t.animations || []).map((e) => e.clip);
function gi(t) {
  const e = Array.isArray(t.base_size) ? t.base_size.map(Number) : [], n = e.length === 3 && e.some((s) => s !== 1), r = _i(t);
  return [
    t.id,
    t.name,
    ...n ? [e.map((s) => Number(s.toFixed(2))).join(" x ")] : [],
    ...r.length ? [`clips: ${r.slice(0, 40).join(", ")}`] : []
  ].join(" | ");
}
function bi(t) {
  const e = di({ fetchApi: (r, s) => t.fetchApi(r, s) });
  async function n() {
    const r = [];
    let s = 1;
    for (; r.length < Math.min(s, ui); ) {
      const i = await e.list({ offset: r.length, limit: 200 });
      if (!i.items?.length) break;
      r.push(...i.items), s = Number(i.total) || r.length;
    }
    return r.filter((i) => ct(i) && i.kind !== "helper");
  }
  return {
    async describe() {
      return {
        sets: Object.fromEntries(mi().map((r) => [r.id, `${r.name}: ${Ct(r.id).map((s) => s.split(".").pop().replace(/_\d+$/, "")).join(", ")}`])),
        models: (await n()).map(gi)
      };
    },
    /** The trusted definition of `id`, or null when it cannot be placed. */
    async definition(r) {
      try {
        const { asset: s } = await e.get(r);
        return s && ct(s) ? s : null;
      } catch (s) {
        if (s.status === 404) return null;
        throw s;
      }
    },
    async search({ kind: r, search: s } = {}) {
      return ((await e.list({ kind: r || "all", search: String(s || ""), limit: pi })).items || []).filter(ct).map((o) => ({
        id: o.id,
        name: o.name,
        kind: o.kind,
        tags: [...o.tags || []],
        animations: (o.animations || []).map((a) => ({ id: a.id, name: a.name, clip: a.clip }))
      }));
    }
  };
}
function wi(t) {
  const e = t.cardMediaById ?? t.workbench?.cardMediaById, n = ["image", "video"].some((r) => sr(t.node, r));
  return !!(e?.has("subject") || n);
}
function Ei(t, e) {
  const n = t.state?.objects?.find((r) => r.id === "subject");
  return !n || n.type !== "card" || n.enabled === !1 || n.locked ? [] : n.asset || n.keyframes?.length || wi(t) ? [] : e.some((r) => r.type === "asset.instantiate") ? e.some((r) => Object.values(r).includes("subject")) ? [] : [{ type: "object.set_enabled", objectId: "subject", value: !1 }] : [];
}
const Mt = "asset.instantiate_by_id", jt = "asset.place_set", yi = ["objectId", "parentId"], Ai = ["to", "at", "prop", "vehicle"];
function je(t, e) {
  throw Object.assign(new Error(e), { code: t });
}
const Ne = (t) => String(t ?? "").split("|")[0].trim(), vi = (t) => Object.fromEntries(
  Object.entries(t).map(([e, n]) => [e[0].toLowerCase() + e.slice(1), n])
), dn = (t) => t.point ?? t.position;
function Ti(t, e) {
  const n = e.motion?.clip_id ?? e.clip;
  if (!n) return;
  const r = t.animations || [], s = String(n).toLowerCase(), i = r.find((o) => [o.clip, o.name, o.id].some((a) => String(a).toLowerCase() === s));
  return i || je("UNKNOWN_CLIP", `${t.id} has no clip "${n}". Its clips: ${r.map((o) => o.clip).join(", ") || "none"}`), { ...e.motion, clip_id: i.clip };
}
async function fn(t, e) {
  const n = Ne(e);
  return n || je("UNKNOWN_ASSET", "assetId is required"), await t.definition(n) || (n.startsWith("omnicam.") ? null : await t.definition(`omnicam.${n}`)) || je("UNKNOWN_ASSET", `Unknown catalogue asset: ${n}. ${await Ii(t, n)}`);
}
async function Ii(t, e) {
  const n = e.split(".").pop().replace(/_\d+$/, "");
  if (Ze.includes(n)) return `"set.${n}" is a set: add it with {"type": "asset.place_set", "setId": "set.${n}"}.`;
  const r = await t.search({ search: n });
  return r.length ? `Use one of: ${r.slice(0, 8).map((s) => s.id).join(", ")}.` : "The catalogue has nothing like it: remove that operation.";
}
function ki(t) {
  const e = new Set(t.filter((n) => n.type === Mt).map((n) => Ne(n.assetId).replace(/^omnicam\./, "")));
  for (const { type: n, setId: r } of t) {
    if (n !== jt) continue;
    const s = Ct(Ne(r)).filter((i) => e.has(i.replace(/^omnicam\./, "")));
    s.length > 1 && je("ALREADY_IN_SET", `${Ne(r)} already contains ${s.join(", ")}. Remove the asset.place_set operation and keep your own models, or keep the set and remove those models.`);
  }
}
async function Si(t, e, n) {
  const r = n.map(vi), s = new Set((t.state?.objects || []).map((c) => c.id)), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), a = [];
  ki(r);
  for (const [c, d] of r.entries()) {
    if (d.type === Mt) {
      const m = await fn(e, d.assetId), p = String(d.id || `${m.id.split(".").pop()}_${Date.now().toString(36)}${c}`), _ = vn(m, { idSeed: p, existingIds: s });
      s.add(_.id), i.set(p, _.id), o.set(_.id, _.size);
      const b = Ti(m, d), y = i.get(d.parentId) ?? d.parentId;
      a.push({
        type: "asset.instantiate",
        asset: m,
        id: p,
        point: dn(d),
        ...d.rotation ? { rotation: d.rotation } : {},
        ...y ? { parentId: y } : {},
        ...b ? { motion: b } : {}
      });
      continue;
    }
    if (d.type === jt) {
      const m = Ne(d.setId).replace(/^set\./, "");
      Ze.includes(m) || je("UNKNOWN_SET", `Unknown set: ${d.setId}. Sets: ${Ze.map((y) => `set.${y}`).join(", ")}`);
      const p = new Map(await Promise.all(
        Ct(m).map(async (y) => [y, await fn(e, y)])
      )), _ = String(d.id || Date.now().toString(36)), b = hi({ id: `set.${m}`, name: d.name || m }, p, {
        point: dn(d),
        yaw: Number(d.rotation?.[1]) || 0,
        seed: _
      });
      s.add(b[0].id), i.set(_, b[0].id), a.push(...b);
      continue;
    }
    const l = { ...d }, f = (m, p) => {
      for (const _ of p) !s.has(m[_]) && i.has(m[_]) && (m[_] = i.get(m[_]));
    };
    if (f(l, yi), Array.isArray(l.steps)) {
      l.steps = l.steps.map((m) => ({ ...m }));
      for (const m of l.steps) f(m, Ai);
    }
    l.type === "object.transform" && Array.isArray(l.scale) && o.has(l.objectId) && (l.scale = l.scale.map((m, p) => m * o.get(l.objectId)[p])), l.type === "object.create" && l.id && s.add(l.id), a.push(l);
  }
  return [...a, ...Ei(t, a)];
}
const Ni = 80, De = (t) => (t || []).map((e) => Number(Number(e).toFixed(2)));
function Oi({ keyframes: t }) {
  if (!(t?.length > 1)) return {};
  const [e, n] = [t[0], t.at(-1)];
  return { moves: { fromFrame: e.frame, toFrame: n.frame, to: De(n.transform.position) } };
}
function $n(t) {
  return (t.state?.objects || []).slice(0, Ni).map((e) => ({
    id: e.id,
    name: e.name,
    type: e.asset_id || e.type,
    position: De(e.position),
    rotation: De(e.rotation),
    ...Oi(e),
    ...e.parent_id ? { parentId: e.parent_id } : {},
    ...e.enabled === !1 ? { hidden: !0 } : {}
  }));
}
async function mn(t, e) {
  const { state: n } = t, r = n.cameras?.find((i) => i.id === n.active_camera_id), s = r?.keyframes?.[0]?.camera || r?.camera || t.camera;
  return {
    timeline: { duration_frames: n.duration_frames, fps: n.fps },
    camera: { id: n.active_camera_id, position: De(s?.position), target: De(s?.target), keyframes: r?.keyframes?.length || 0 },
    objects: $n(t),
    catalogue: await e.describe()
  };
}
const Ri = "scene_edit", Ci = 500;
function Mi(t) {
  if (typeof t != "string" || !t.trim()) return null;
  let e;
  try {
    e = JSON.parse(t);
  } catch (n) {
    return { error: `scene_edit is not valid JSON: ${n.message}` };
  }
  return e?.status ? null : e?.query === "scene.context" ? { query: e.query } : Array.isArray(e?.operations) && e.operations.length && e.operations.every((n) => n && typeof n == "object") ? { operations: e.operations, description: String(e.description || "") } : { error: 'scene_edit needs {"operations": [...]} or {"query": "scene.context"}' };
}
function ji(t, e) {
  let n = !1;
  const r = setInterval(async () => {
    const s = t.widgets?.find((c) => c.name === Ri), i = s?.value, o = n ? null : Mi(i);
    if (!o) return;
    n = !0;
    let a;
    try {
      a = o.error ? { status: "rejected", error: o.error } : await e(o);
    } catch (c) {
      a = { status: "rejected", error: c.message };
    }
    s.value === i && (s.value = JSON.stringify(a)), n = !1;
  }, Ci);
  return () => clearInterval(r);
}
const hn = "omnicam-agent/1", un = "majoor.omnicam.agent.request", Ro = "majoor.omnicam.agent.progress", Di = 1, ve = Object.freeze({
  register: "/majoor/omnicam/agent/v1/session/register",
  heartbeat: "/majoor/omnicam/agent/v1/session/heartbeat",
  reply: "/majoor/omnicam/agent/v1/reply",
  close: "/majoor/omnicam/agent/v1/session/close"
}), Li = 1e4, lt = /* @__PURE__ */ new WeakMap();
function Bn() {
  return globalThis.crypto.randomUUID();
}
function pn(t, e) {
  return !t || typeof t != "object" ? e : t.id ? String(t.id) : (lt.has(t) || lt.set(t, Bn()), lt.get(t));
}
function _n(t, e) {
  const n = Bn();
  return () => {
    const r = e.graph?.rootGraph || e.graph || t.app?.rootGraph, s = pn(r, n), i = pn(e.graph, s);
    return {
      document_id: s,
      graph_id: i,
      node_locator: `${i}:${e.id}`,
      instance_id: n
    };
  };
}
const Pi = 5e3, Fn = "asset.catalog_search", Ui = "scene.context", gn = Object.freeze([
  ...An.filter((t) => t !== g.ASSET_INSTANTIATE),
  Mt,
  jt
]), xi = Object.freeze([...hr, Fn]);
async function Te(t, e, n) {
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
function Ie(t, e, n) {
  return {
    ok: !1,
    version: Q,
    revision: Number(t.directorRevision || 0),
    error: { code: e, message: n }
  };
}
function $i(t, e, n) {
  let r = _n(t, e), s = !1, i = null, o = null, a = null, c = null, d = null, l = 0;
  const f = bi(n);
  function m() {
    return n.clientId || n.initialClientId || null;
  }
  function p() {
    i = null, o = null, a = null, c && (clearInterval(c), c = null);
  }
  async function _() {
    if (s) return;
    l += 1;
    const v = l, k = m();
    if (!k) {
      b();
      return;
    }
    try {
      const D = await Te(n, ve.register, {
        protocol: hn,
        client_id: k,
        node_id: String(e.id),
        label: `OmniCam Director ${e.id}`,
        director_api: Q,
        revision: Number(t.directorRevision || 0),
        operations: [...gn],
        queries: [...xi],
        target: r()
      });
      if (s || v !== l) {
        await j(D.session_id, D.session_token);
        return;
      }
      i = D.session_id, o = D.session_token, a = k, y();
    } catch {
      if (s || v !== l) return;
      b();
    }
  }
  function b() {
    s || (clearTimeout(d), d = setTimeout(() => {
      _();
    }, Pi));
  }
  function y() {
    clearInterval(c), c = setInterval(() => {
      E();
    }, Li);
  }
  async function E() {
    if (!(s || !i))
      try {
        await Te(n, ve.heartbeat, {
          session_id: i,
          session_token: o,
          revision: Number(t.directorRevision || 0)
        });
      } catch (v) {
        if (s) return;
        (v?.code === "UNKNOWN_SESSION" || v?.code === "BAD_SESSION_TOKEN") && (p(), _());
      }
  }
  async function R(v) {
    const k = Number(t.directorRevision || 0);
    return v?.type === Fn ? { version: Q, type: v.type, items: await f.search(v), revision: k } : v?.type === Ui ? { version: Q, type: v.type, ...await mn(t, f), revision: k } : t.directorApi.query(v);
  }
  async function S(v, k = () => !1) {
    if (!Number.isInteger(v?.baseRevision) || v.baseRevision < 0)
      return Ie(t, "BASE_REVISION_REQUIRED", "External Agent transactions require baseRevision");
    const D = (v.operations || []).find((A) => !gn.includes(A?.type));
    if (D)
      return Ie(t, "OPERATION_NOT_ADVERTISED", `External Agent transactions cannot use operation: ${D.type}`);
    const K = await Si(t, f, v.operations || []);
    if (k())
      return Ie(t, "REQUEST_EXPIRED", "The request expired before commit; query the current state before retrying");
    const I = t.directorApi.execute({ ...v, operations: K });
    return await I?._reconciliation, I;
  }
  async function N(v) {
    if (v.query) return { status: "context", ...await mn(t, f) };
    const k = await S({
      version: Q,
      id: `scene_edit_${Date.now().toString(36)}`,
      description: v.description || "Agent scene edit",
      baseRevision: Number(t.directorRevision || 0),
      operations: v.operations
    });
    return k.ok ? { status: "applied", warnings: k.warnings || [], objects: $n(t) } : { status: "rejected", error: k.error?.message };
  }
  async function z(v) {
    const k = v?.detail;
    if (s || !k || k.protocol !== hn || Number(k.schema_version) !== Di || k.session_id !== i || String(k.node_id) !== String(e.id) || k.target && JSON.stringify(k.target) !== JSON.stringify(r())) return;
    const D = i, K = o, I = () => s || i !== D || Number.isFinite(k.deadline_ms) && Date.now() >= k.deadline_ms;
    let A;
    try {
      k.kind === "query" ? A = await R(k.payload) : k.kind === "transaction" ? A = await S(k.payload, I) : A = Ie(t, "UNKNOWN_AGENT_REQUEST", `Unsupported Agent request kind: ${k.kind}`);
    } catch (B) {
      A = Ie(t, B?.code || "INTERNAL", B?.message || "OmniCam Agent request failed");
    }
    try {
      await Te(n, ve.reply, {
        session_id: D,
        session_token: K,
        request_id: k.request_id,
        result: A
      });
    } catch {
    }
  }
  async function j(v, k) {
    if (!(!v || !k))
      try {
        await Te(n, ve.close, {
          session_id: v,
          session_token: k
        });
      } catch {
      }
  }
  function C() {
    if (s) return;
    const v = m();
    if (v && a && v !== a) {
      const k = i, D = o;
      p(), j(k, D).finally(() => _());
    }
  }
  n.addEventListener?.(un, z), n.addEventListener?.("status", C);
  const L = ji(e, N);
  return _(), {
    get sessionId() {
      return i;
    },
    invalidateDocument() {
      const v = i, k = o;
      l += 1, p(), r = _n(t, e), j(v, k).finally(() => _());
    },
    dispose() {
      if (s) return;
      s = !0, L(), clearInterval(c), clearTimeout(d), n.removeEventListener?.(un, z), n.removeEventListener?.("status", C);
      const v = i, k = o;
      i = null, o = null, v && k && Te(n, ve.close, {
        session_id: v,
        session_token: k
      }).catch(() => {
      });
    }
  };
}
const bn = "majoor-omnicam-workbench-styles", Bi = `
  .oc-workbench-backdrop,.oc-node-shell{${xt}}
  .oc-workbench-backdrop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(5,7,12,0.92)}
  .oc-workbench-window{display:flex;flex-direction:column;width:min(96vw,1920px);height:92dvh;min-width:0;min-height:0;max-width:100vw;max-height:100dvh;background:var(--oc-bg-app);border:1px solid var(--oc-border-default);border-radius:8px;box-shadow:0 24px 64px rgba(0,0,0,0.7);overflow:hidden;outline:none}
  .oc-workbench-window.is-maximized{width:100vw;height:100vh;min-width:0;min-height:0;border-radius:0;border:none}
  .oc-workbench-header{display:flex;align-items:center;gap:10px;min-height:40px;padding:6px 12px;background:var(--oc-bg-panel);border-bottom:1px solid var(--oc-border-default);flex:none}
  .oc-workbench-title{display:flex;align-items:center;gap:6px;flex:1 1 auto;min-width:0;overflow:hidden;color:var(--oc-text-primary);font:600 13px/1.4 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
  .oc-workbench-title-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-workbench-dirty-dot{flex:none;width:7px;height:7px;border-radius:50%;background:${U.warning}}
  .oc-workbench-actions{display:flex;align-items:center;gap:6px;flex:none}
  .oc-workbench-actions button{display:inline-grid;place-items:center;width:28px;height:28px;padding:0;color:var(--oc-text-secondary);background:var(--oc-bg-control);border:1px solid var(--oc-border-default);border-radius:6px;cursor:pointer;transition:all .15s ease}
  .oc-workbench-actions button:hover{background:var(--oc-bg-control);border-color:${U.accent};color:var(--oc-text-primary)}
  .oc-workbench-actions button:focus-visible{outline:2px solid ${U.accent};outline-offset:2px}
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
  .oc-node-shell-dirty-dot{flex:none;width:6px;height:6px;border-radius:50%;background:${U.warning}}
  .oc-node-shell-meta{color:var(--oc-text-secondary);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .oc-node-shell-status{color:var(--oc-text-secondary);font-size:11px}
  .oc-node-shell-progress{position:relative;height:5px;border-radius:3px;background:var(--oc-bg-control);border:1px solid var(--oc-border-default);overflow:hidden;display:none}
  .oc-node-shell-progress[data-active="true"]{display:block}
  .oc-node-shell-progress>span{display:block;height:100%;background:${U.accent};width:0%;transition:width .15s ease}
  .oc-node-shell-actions{position:relative;z-index:2;display:flex;gap:6px;margin-top:auto}
  .oc-node-shell-actions>button{flex:1 1 0}
  .oc-node-shell-secondary{padding:6px 10px;border-radius:6px;background:var(--oc-bg-control);border:1px solid var(--oc-border-default);color:var(--oc-text-primary);font-weight:600;cursor:pointer}
  .oc-node-shell-secondary:hover{border-color:${U.accent}}
  .oc-node-shell-record,.oc-node-shell-model-preview{padding:6px 10px;border-radius:6px;background:var(--oc-bg-control);border:1px solid var(--oc-border-default);color:var(--oc-text-primary);font-weight:600;cursor:pointer;white-space:nowrap}
  .oc-node-shell-record:hover:not(:disabled){border-color:${U.error};color:${U.error}}
  .oc-node-shell-record:disabled{opacity:.8;cursor:default;border-color:${U.error};color:${U.error}}
  .oc-node-shell-model-preview:hover:not(:disabled){border-color:${U.accent}}
  .oc-node-shell-model-preview[aria-pressed="true"]{background:${U.accentSolid};border-color:${U.accentSolid};color:#fff}
  .oc-node-shell-model-preview:disabled{opacity:.6;cursor:default}
  .oc-node-shell-record:focus-visible,.oc-node-shell-model-preview:focus-visible{outline:2px solid ${U.accent};outline-offset:2px}
  .oc-node-shell-open{white-space:nowrap;padding:6px 10px;border-radius:6px;background:${U.accentSolid};border:1px solid ${U.accentSolid};color:#fff;font-weight:600;cursor:pointer;transition:filter .15s ease}
  .oc-node-shell-open:hover{filter:brightness(1.12)}
  .oc-node-shell-open:focus-visible{outline:2px solid ${U.accent};outline-offset:2px}

  /* Director node: status card, then the live inline editor
     (director/inline-view.js). While live, the card shrinks to one header
     row and the editor takes the rest of the node. contain:size keeps the
     content from pushing the widget past the height ComfyUI gave it. */
  .oc-director-node{${xt};display:flex;flex-direction:column;gap:6px;width:100%;height:100%;min-height:0;contain:size;contain-intrinsic-height:400px;container-type:inline-size}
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
  .oc-director-node[data-live="true"] .oc-node-shell-model-preview,
  .oc-director-node[data-live="true"] .oc-node-shell-record{padding:3px 10px;font-size:11px}
  .oc-director-node[data-live="true"] .oc-node-shell-progress{position:absolute;left:0;right:0;bottom:0;height:3px;border:none;border-radius:0}
  @container (max-width:520px){
    .oc-director-node[data-live="true"] .oc-node-shell-meta,
    .oc-director-node[data-live="true"] .oc-node-shell-status{display:none}
  }
`;
function zn(t = document) {
  if (t.getElementById(bn)) return;
  const e = t.createElement("style");
  e.id = bn, e.textContent = Bi, t.head.append(e);
}
const Fi = /* @__PURE__ */ new Set(["director"]);
function zi({ kind: t, title: e, buttonLabel: n, onOpen: r, secondaryLabel: s, onSecondary: i, modelPreviewLabel: o, modelPreviewTitle: a, onModelPreview: c, recordLabel: d, recordTitle: l, onRecord: f }) {
  zn(document);
  const m = document.createElement("div");
  m.className = "oc-node-shell", m.dataset.shellKind = t;
  const p = document.createElement("img");
  p.className = "oc-node-shell-preview", p.alt = "", p.draggable = !1;
  let _ = null;
  Fi.has(t) && (_ = document.createElement("video"), _.className = "oc-node-shell-preview", _.muted = !0, _.loop = !0, _.playsInline = !0, _.disablePictureInPicture = !0, _.disableRemotePlayback = !0, _.style.display = "none");
  const b = document.createElement("div");
  b.className = "oc-node-shell-title";
  const y = document.createElement("span");
  y.className = "oc-node-shell-dirty-dot", y.hidden = !0, y.setAttribute("aria-hidden", "true");
  const E = document.createElement("span");
  E.className = "oc-node-shell-title-text", E.textContent = e ?? "", b.append(y, E);
  const R = document.createElement("div");
  R.className = "oc-node-shell-meta";
  const S = document.createElement("div");
  S.className = "oc-node-shell-status";
  const N = document.createElement("div");
  N.className = "oc-node-shell-progress";
  const z = document.createElement("span");
  N.append(z);
  const j = document.createElement("button");
  j.type = "button", j.className = "oc-node-shell-open", j.textContent = n ?? "Open";
  let C = null;
  s && (C = document.createElement("button"), C.type = "button", C.className = "oc-node-shell-secondary", C.textContent = s);
  let L = null;
  o && (L = document.createElement("button"), L.type = "button", L.className = "oc-node-shell-model-preview", L.textContent = o, L.title = a ?? "", L.setAttribute("aria-pressed", "false"));
  let v = null;
  d && (v = document.createElement("button"), v.type = "button", v.className = "oc-node-shell-record", v.textContent = d, v.title = l ?? "");
  const k = document.createElement("div");
  k.className = "oc-node-shell-actions", k.append(...[C, L, v, j].filter(Boolean));
  const D = document.createElement("span");
  D.className = "oc-node-shell-version", D.textContent = `v${ir}`, _ ? m.append(p, _, D, b, R, S, N, k) : m.append(p, D, b, R, S, N, k);
  const K = new AbortController();
  j.addEventListener("click", (A) => r?.(A), { signal: K.signal }), C?.addEventListener("click", (A) => i?.(A), { signal: K.signal }), L?.addEventListener("click", (A) => c?.(A), { signal: K.signal }), v?.addEventListener("click", (A) => f?.(A), { signal: K.signal });
  function I() {
    _ && (_.pause(), _.removeAttribute("src"), _.load(), _.style.display = "none");
  }
  return {
    root: m,
    openButton: j,
    secondaryButton: C,
    recordButton: v,
    /** Busy state of the record action: disabled, with `label` (e.g. "12/121") instead of its own text. */
    setRecording(A, B = d) {
      v && (v.disabled = A, v.textContent = A ? B : d, L && (L.disabled = A), m.dataset.recording = String(A));
    },
    setModelPreview(A) {
      L?.setAttribute("aria-pressed", String(A));
    },
    setTitle(A) {
      E.textContent = A ?? "";
    },
    setDirty(A) {
      y.hidden = !A, y.title = A ? O("Unsaved changes") : "";
    },
    setMeta(A) {
      R.textContent = A ?? "";
    },
    setStatus(A) {
      S.textContent = A ?? "";
    },
    // Still-frame path. Composes with setPreviewVideo(): setting one with a
    // value hides+stops the other, and clearing one only drops
    // data-has-preview when the other has nothing showing either.
    setPreview(A) {
      A ? (p.src = A, p.style.display = "block", I(), m.dataset.hasPreview = "true") : (p.removeAttribute("src"), p.style.display = "none", _?.getAttribute("src") || delete m.dataset.hasPreview);
    },
    // Live-looping playblast preview, Director/Monitor shells only -- a
    // no-op on an Extractor shell (no <video> was mounted). See setPreview()
    // for the composition rule between the two.
    setPreviewVideo(A) {
      _ && (A ? (p.style.display = "none", _.autoplay = !0, _.src = A, _.style.display = "block", m.dataset.hasPreview = "true", _.play().catch(() => {
      })) : (I(), p.getAttribute("src") || delete m.dataset.hasPreview));
    },
    setProgress(A) {
      if (A == null) {
        N.dataset.active = "false";
        return;
      }
      N.dataset.active = "true";
      const B = Math.max(0, Math.min(1, A));
      z.style.width = `${(B * 100).toFixed(1)}%`;
    },
    dispose() {
      K.abort(), I();
    }
  };
}
class Wi {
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
const vt = new Wi(), Hi = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(",");
function Vi(t) {
  return !!(t.offsetWidth || t.offsetHeight || t.getClientRects?.().length);
}
function Ki(t) {
  return [...t.querySelectorAll(Hi)].filter(Vi);
}
function Ji(t) {
  let e = !1, n = null, r = null;
  function s(i) {
    if (i.key !== "Tab") return;
    const o = Ki(t);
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
class Gi {
  constructor({ kind: e, nodeId: n, title: r, onRequestClose: s, onResize: i }) {
    this.kind = e, this.nodeId = String(n), this.title = r, this.onRequestClose = s, this.onResize = i, this.backdrop = null, this.window = null, this.content = null, this.disposed = !1, this._maximized = !1, this.abort = null, this.focusTrap = null;
  }
  mount(e) {
    if (this.disposed) throw new Error("WorkbenchHost is disposed");
    if (this.backdrop) return;
    zn(document);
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
            <button type="button" data-workbench-act="maximize" aria-label="${$t(O("Maximize workbench"))}"><i class="pi pi-window-maximize" aria-hidden="true"></i></button>
            <button type="button" data-workbench-act="close" aria-label="${$t(O("Close workbench"))}"><i class="pi pi-times" aria-hidden="true"></i></button>
          </div>
        </header>
        <div class="oc-workbench-content"></div>
      </section>`, this.backdrop = n, this.window = n.querySelector(".oc-workbench-window"), this.content = n.querySelector(".oc-workbench-content"), this.setTitle(this.title), this.content.append(e), document.body.append(n), this.abort = new AbortController();
    const { signal: s } = this.abort;
    n.querySelector('[data-workbench-act="close"]')?.addEventListener("click", () => {
      this.requestClose("button");
    }, { signal: s }), n.querySelector('[data-workbench-act="maximize"]')?.addEventListener("click", () => this.setMaximized(!this._maximized), { signal: s }), n.addEventListener("keydown", (i) => {
      i.key === "Escape" && (i.stopPropagation(), this.requestClose("escape"));
    }, { signal: s, capture: !0 }), window.addEventListener("resize", () => this.onResize?.(), { signal: s }), this.focusTrap = Ji(this.window), this.focusTrap.activate(), this.window.focus(), requestAnimationFrame(() => this.onResize?.());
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
const Yi = 4, me = [];
function dt(t) {
  const e = me.indexOf(t);
  e >= 0 && me.splice(e, 1), me.push(t);
}
function qi() {
  const t = me.find((e) => !e.host && !e.ui?.recording);
  return t ? t.hide() : !1;
}
class Xi {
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
    return this.ui ? (dt(this), Promise.resolve(this.ui)) : (this.loading ||= this.mount().finally(() => {
      this.loading = null;
    }), this.loading);
  }
  async mount() {
    const { openDirectorWorkbench: e, closeDirectorWorkbench: n } = await import("./chunk-D_X8IYeX.js").then((s) => s.i);
    if (this.disposed) return null;
    for (; me.length >= Yi && qi(); )
      ;
    this.closeWorkbench = n;
    const r = e(this.runtime);
    return this.runtime.pendingUpstreamResync && (this.runtime.pendingUpstreamResync = !1, r.syncUpstreamInputs?.()), r.root.dataset.inline = "true", r.root.addEventListener("pointerdown", () => dt(this), { capture: !0 }), this.container.append(r.root), this.ui = r, dt(this), this.onLiveChange(!0), r.scheduleResizeAndRender?.(), r;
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
    return n ? vt.open({
      key: this.key,
      nodeId: this.runtime.node.id,
      opener: e,
      createSession: async () => {
        if (this.disposed || this.ui !== n) return null;
        const r = new Gi({
          kind: "director",
          nodeId: this.runtime.node.id,
          title: this.runtime.getSnapshot().sceneName || O("OmniCam Director"),
          onRequestClose: (s) => vt.close(this.key, s),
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
    const n = me.indexOf(this);
    n >= 0 && me.splice(n, 1), e && (this.closeWorkbench(e), e.root.remove());
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = !0, this.visibilityObserver?.disconnect(), this.resizeObserver.disconnect();
    const e = this.host;
    this.host = null, this.runtime.activeWorkbenchHost === e && (this.runtime.activeWorkbenchHost = null), e?.dispose(), this.teardown();
  }
}
function Qi(t) {
  const e = /* @__PURE__ */ new Map();
  function n() {
    for (const [s, i] of e)
      s.hasAttribute("inert") || s.setAttribute("inert", i);
    e.clear();
  }
  function r() {
    const s = t.closest('[data-testid="app-mode-widget-item"]');
    if (!s || t.closest('[data-testid="builder-widget-item"]')) {
      n();
      return;
    }
    for (const [o, a] of e)
      s.contains(o) || (o.hasAttribute("inert") || o.setAttribute("inert", a), e.delete(o));
    let i = t;
    for (; i && s.contains(i) && (i.hasAttribute("inert") && (e.has(i) || e.set(i, i.getAttribute("inert")), i.removeAttribute("inert")), i !== s); )
      i = i.parentElement;
  }
  return { sync: r, dispose: n };
}
const Zi = '[data-testid="app-mode-widget-item"], [data-testid="builder-widget-item"]';
function eo(t, e, n = globalThis) {
  let r = !1, s = null, i = 0;
  const o = Qi(t);
  async function a() {
    if (s = null, r) return;
    const f = ++i;
    if (o.sync(), !(t.isConnected && !!t.closest(Zi))) {
      delete t.dataset.appMode;
      return;
    }
    t.dataset.appMode = "true";
    const p = t.getBoundingClientRect();
    if (!(!p.width || !p.height))
      try {
        const _ = await e.show();
        !r && f === i && t.isConnected && _?.scheduleResizeAndRender?.();
      } catch (_) {
        console.warn("[OmniCam] App viewer mount failed", _);
      }
  }
  function c() {
    r || s !== null || (s = n.requestAnimationFrame(a));
  }
  const d = new n.MutationObserver((f) => {
    f.some((m) => m.type === "attributes" ? m.target === t || m.target.contains?.(t) : [...m.addedNodes, ...m.removedNodes].some((p) => p === t || p.contains?.(t))) && c();
  });
  d.observe(t.ownerDocument.body, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["inert", "data-testid"]
  });
  const l = new n.ResizeObserver(c);
  return l.observe(t), c(), () => {
    r = !0, i++, d.disconnect(), l.disconnect(), o.dispose(), s !== null && n.cancelAnimationFrame(s), delete t.dataset.appMode;
  };
}
const to = `
  .oc-director-node[data-app-mode="true"] {
    display:flex !important; position:relative !important;
    visibility:visible !important; transform:none !important;
    inset:auto !important; opacity:1 !important;
    width:100% !important; min-width:0; height:560px;
    min-height:420px; max-height:80vh; resize:vertical; overflow:hidden;
    box-sizing:border-box;
  }
  .oc-director-node[data-app-mode="true"]>.oc-director-inline {
    min-width:0; min-height:0;
  }
  [data-testid="app-mode-widget-item"] .oc-director-node[data-app-mode="true"] {
    pointer-events:auto !important;
  }
`, no = 420, ro = 6e3;
function so(t) {
  for (const e of ["state_json", "recording_path", "card_asset", "agent_request", "scene_edit"]) {
    const n = t.widgets?.find((r) => r.name === e);
    n && (n.computeSize = () => [0, -4], n.draw = () => {
    }, n.hidden = !0, n.options = { ...n.options || {}, hideInVueNodes: !0 });
  }
}
function q(t) {
  const e = t.getSnapshot(), n = [];
  e.fps && n.push(`${e.fps} fps`), e.durationSeconds && n.push(`${e.durationSeconds.toFixed(1)} s`), e.width && e.height && n.push(`${e.width}x${e.height}`), t.shell?.setTitle(e.sceneName || O("OmniCam Director")), t.shell?.setDirty(e.isDirty), t.shell?.setMeta(n.join("  |  ")), t.shell?.setStatus(
    t.recordNotice || `${e.cameraCount} ${e.cameraCount === 1 ? O("camera") : O("cameras")}  |  ${e.objectCount} ${e.objectCount === 1 ? O("object") : O("objects")}`
  ), t.activeWorkbenchHost?.setTitle(e.sceneName || O("OmniCam Director")), t.activeWorkbenchHost?.setDirty(e.isDirty), t.inlineView?.ui ? (t.shell?.setPreviewVideo(null), t.shell?.setPreview(null)) : t.previewVideoUrl ? t.shell?.setPreviewVideo(t.previewVideoUrl) : (t.shell?.setPreviewVideo(null), t.shell?.setPreview(e.previewDataUrl ?? null));
}
const wn = 240, En = 135;
function io(t, e) {
  try {
    const n = e?.canvas;
    if (!n || !n.width || !n.height) return;
    const r = document.createElement("canvas");
    r.width = wn, r.height = En;
    const s = r.getContext("2d");
    if (!s) return;
    s.drawImage(n, 0, 0, wn, En), t.previewDataUrl = r.toDataURL("image/webp", 0.7), q(t);
  } catch (n) {
    console.warn("[OmniCam] Director preview capture failed", n);
  }
}
function oo(t, e) {
  try {
    const n = lr(ft, t.node);
    if (n) {
      t.previewVideoUrl = n.url, q(t);
      return;
    }
  } catch (n) {
    console.warn("[OmniCam] Director playblast preview lookup failed", n);
  }
  t.previewVideoUrl = null, io(t, e);
}
async function ao(t) {
  if (t.shellRecording) return;
  t.shellRecording = !0, t.shell.setRecording(!0, "…");
  let e = { ok: !1, message: O("The Director editor could not be started") };
  try {
    const n = await t.inlineView.show();
    n ? (await n.webglReady, await new Promise((r) => requestAnimationFrame(r)), e = await n.makePlayblast({ inline: !0 })) : Bt(t, e.message, "error");
  } catch (n) {
    e = { ok: !1, message: O("Playblast failed: {value1}", { value1: n.message || n }) }, Bt(t, e.message, "error");
  } finally {
    t.shellRecording = !1, t.shell.setRecording(!1), t.shell.setProgress(null), t.recordNotice = e.message, clearTimeout(t.recordNoticeTimer), t.recordNoticeTimer = setTimeout(() => {
      t.recordNotice = "", q(t);
    }, ro), q(t);
  }
}
async function co(t) {
  const e = await t.inlineView.show();
  if (!e) return;
  await e.webglReady;
  const { toggleModelPreview: n } = await import("./chunk-rq1ia4mV.js").then((r) => r.c9);
  await n(e);
}
function lo(t) {
  if (t.__majoorOmniCamDirectorRuntime) return t.__majoorOmniCamDirectorRuntime;
  const e = new fr(t, { app: Vn, api: ft });
  ai(e);
  try {
    e.agentBridge = $i(e, t, ft);
  } catch (E) {
    console.warn("[OmniCam] Agent bridge unavailable", E);
  }
  so(t);
  const n = document.createElement("div");
  n.className = "oc-director-node", n.dataset.live = "false";
  const r = document.createElement("div");
  r.className = "oc-director-inline";
  const s = new Xi(e, {
    container: r,
    onLiveChange: (E) => {
      n.dataset.live = String(E), E || e.shell?.setModelPreview(!1), q(e);
    },
    onRetire: (E) => oo(e, E)
  });
  e.inlineView = s;
  const i = zi({
    kind: "director",
    title: O("OmniCam Director"),
    buttonLabel: O("OPEN DIRECTOR"),
    onOpen: (E) => {
      s.expand(E.currentTarget);
    },
    secondaryLabel: O("LIVE VIEW"),
    onSecondary: () => {
      s.show();
    },
    modelPreviewLabel: O("Model preview"),
    modelPreviewTitle: O("Show exactly what the playblast will record"),
    onModelPreview: () => {
      co(e);
    },
    recordLabel: O("● REC"),
    recordTitle: O("Record the playblast without opening the editor"),
    onRecord: () => {
      ao(e);
    }
  });
  e.shell = i, e.addEventListener("playblastprogress", (E) => {
    if (!e.shellRecording) return;
    const { frame: R, total: S } = E.detail;
    i.setRecording(!0, `${R}/${S}`), i.setProgress(R / S);
  }), e.addEventListener("modelpreviewchange", (E) => i.setModelPreview(E.detail.active)), n.append(i.root, r);
  const o = document.createElement("style");
  o.textContent = to, n.append(o), q(e), e.addEventListener("statechange", () => q(e)), e.addEventListener("statuschange", () => q(e)), e.addEventListener("upstreamchange", () => q(e)), or(t, () => q(e)), t.__majoorOmniCamDirectorRuntime = e, t.addDOMWidget("majoor_omnicam_director_shell", "omnicam", n, {
    serialize: !1,
    hideOnZoom: !1,
    getMinHeight: () => no
  }), s.showWhenVisible(n);
  const a = eo(n, s), c = () => {
    cancelAnimationFrame(e.restoreFrame), e.restoreFrame = requestAnimationFrame(() => {
      e.disposed || (e.workbench ? (e.workbench.restoreFromWidgets(), e.workbench.syncUpstreamInputs()) : (e.restoreFromWidgetsHeadless(), e.pendingUpstreamResync = !0));
    });
  }, d = t.onConfigure;
  t.onConfigure = function(...E) {
    Se(e), e.agentBridge?.invalidateDocument?.(), d?.apply(this, E), c();
  };
  const l = t.onAfterGraphConfigured;
  t.onAfterGraphConfigured = function(...E) {
    l?.apply(this, E), c();
  };
  const f = () => {
    clearTimeout(e.connectionTimer), e.connectionTimer = setTimeout(() => {
      e.disposed || (e.workbench ? e.workbench.syncUpstreamInputs() : e.pendingUpstreamResync = !0, t.setDirtyCanvas?.(!0, !0));
    }, 60);
  }, m = t.onConnectionsChange;
  t.onConnectionsChange = function(...E) {
    m?.apply(this, E), f();
  };
  const p = ar(t, f), _ = t.onResize;
  t.onResize = function(...E) {
    _?.apply(this, E), e.workbench?.scheduleResizeAndRender?.();
  };
  const b = t.onExecuted;
  t.onExecuted = function(E) {
    b?.apply(this, arguments), e.workbench && (e.workbench.loadExecutionPreview(E), e.workbench.syncUpstreamInputs());
  };
  const y = t.onRemoved;
  return t.onRemoved = function(...E) {
    vt.disposeForNode(t.id), clearTimeout(e.recordNoticeTimer), a(), s.dispose(), p(), cancelAnimationFrame(e.restoreFrame), clearTimeout(e.connectionTimer), e.agentBridge?.dispose?.(), i.dispose(), e.dispose(), y?.apply(this, E);
  }, e;
}
const Co = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  attachDirectorShell: lo
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ro as A,
  Co as B,
  wo as C,
  dr as E,
  Oe as M,
  Dn as S,
  hi as a,
  vn as b,
  di as c,
  Ir as d,
  No as e,
  Oo as f,
  bo as g,
  Ei as h,
  Xe as i,
  Ts as j,
  ut as k,
  mi as l,
  Bs as m,
  Bt as n,
  yo as o,
  go as p,
  So as q,
  ko as r,
  Ct as s,
  Io as t,
  Us as u,
  vo as v,
  Eo as w,
  To as x,
  Ao as y,
  bt as z
};
