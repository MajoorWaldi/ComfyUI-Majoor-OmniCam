const i = /* @__PURE__ */ new WeakMap();
function v(t, n) {
  if (!t) return () => {
  };
  const e = i.get(t) || /* @__PURE__ */ new Set();
  return i.set(t, e), e.add(n), () => e.delete(n);
}
function w(t) {
  for (const n of [...i.get(t) || []]) n();
}
const m = /* @__PURE__ */ new Set([
  // Which camera the outliner has selected for editing, not which one the
  // playblast recorded (that is `playblast_camera_id`, always hashed).
  "active_camera_id",
  // Tool state: gizmo mode/space, snapping, navigation feel, selection mode.
  "select_mode",
  "gizmo_mode",
  "gizmo_space",
  "navigation_profile",
  "spatial_snap_mode",
  "spatial_grid_size",
  "snap_enabled",
  "snap_frames",
  // Viewport chrome: which panel layout, which view is showing, panel density.
  "ui_density",
  "editor_views",
  "view_mode",
  "camera_view_visible",
  "timecode_mode",
  "loop_playback",
  "playback_range",
  // Bookkeeping that carries no scene geometry.
  "schema_version",
  "reference_index",
  "markers"
]), d = /* @__PURE__ */ new Set([
  "playblast",
  "playblast_camera_id",
  "playblast_camera_name",
  "motion_scene_fingerprint_live"
]);
function s(t) {
  if (!t || typeof t != "object") return t;
  const { recording_path: n, ...e } = t;
  return e;
}
function c(t) {
  if (Array.isArray(t)) return t.map(c);
  if (t && typeof t == "object") {
    const n = {};
    for (const e of Object.keys(t).sort()) n[e] = c(t[e]);
    return n;
  }
  return t;
}
function g(t) {
  const n = t && typeof t == "object" ? t : {}, e = {};
  for (const o of Object.keys(n))
    m.has(o) || (e[o] = n[o]);
  const r = { ...e.metadata && typeof e.metadata == "object" ? e.metadata : {} };
  for (const o of d) delete r[o];
  return e.metadata = r, Array.isArray(e.cameras) && (e.cameras = e.cameras.map(s)), e.sequence && (e.sequence = s(e.sequence)), e;
}
function l(t) {
  let n = 2166136261;
  for (let e = 0; e < t.length; e += 1)
    n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
  return (n >>> 0).toString(16).padStart(8, "0");
}
function _(t) {
  return l(JSON.stringify(c(g(t))));
}
let a = { json: null, value: null };
function C(t) {
  const n = typeof t == "string" ? t : "{}";
  if (n === a.json) return a.value;
  let e;
  try {
    e = JSON.parse(n);
  } catch {
    e = {};
  }
  const r = _(e && typeof e == "object" ? e : {});
  return a = { json: n, value: r }, r;
}
function y(t, n) {
  return n >= 0 && t?.graph && t.getInputNode?.(n) || null;
}
function O(t, n) {
  return y(t, (t?.inputs || []).findIndex((e) => String(e?.name).toLowerCase() === n));
}
function A(t) {
  return t?.graph ? [...new Set((t.outputs || []).flatMap((n, e) => t.getOutputNodes?.(e) || []))] : [];
}
const u = /* @__PURE__ */ new WeakMap();
function b(t) {
  let n = u.get(t);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), u.set(t, n);
  const e = t.onConnectionChange;
  return t.onConnectionChange = function(r) {
    const o = e?.apply(this, arguments);
    for (const p of [...n])
      try {
        p(r);
      } catch (f) {
        console.warn("[OmniCam] graph connection watcher failed", f);
      }
    return o;
  }, n;
}
function k(t, n) {
  const e = t?.graph;
  if (!e || typeof n != "function") return () => {
  };
  const r = b(e);
  return r.add(n), () => r.delete(n);
}
const E = `
  --oc-bg-app: var(--bg-color, #0B1018);
  --oc-bg-panel: var(--comfy-menu-bg, #111827);
  --oc-bg-control: var(--comfy-input-bg, #151D2A);
  --oc-bg-sunken: var(--comfy-input-bg, #080C14);
  --oc-border-default: var(--border-color, #263143);
  --oc-border-subtle: var(--border-color, #1B2433);
  --oc-text-primary: var(--fg-color, var(--input-text, #F1F4FA));
  --oc-text-secondary: var(--input-text, #B4BDCD);
  --oc-text-muted: var(--input-text, #98A3B8);
`, h = "0.4.1", S = {
  version: h
}, M = S.version;
export {
  E as H,
  M as O,
  w as a,
  C as b,
  A as d,
  y as i,
  _ as m,
  O as n,
  v as o,
  k as w
};
