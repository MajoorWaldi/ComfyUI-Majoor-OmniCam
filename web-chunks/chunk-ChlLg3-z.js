import { app as ae } from "../../scripts/app.js";
import { api as uo } from "../../scripts/api.js";
const po = "MajoorOmniCam", fo = new URL("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20256%20256'%20role='img'%20aria-labelledby='title'%3e%3ctitle%20id='title'%3eMajoor%20OmniCam%3c/title%3e%3c!--%20Vector%20twin%20of%20web/assets/omnicam-icon.png:%20same%20mark,%20~1%20KB%20so%20the%20eagerly-loaded%20node-branding%20chunk%20stays%20cheap.%20Keep%20the%20two%20in%20sync.%20--%3e%3ccircle%20cx='128'%20cy='128'%20r='102'%20fill='%23031228'/%3e%3ccircle%20cx='128'%20cy='128'%20r='53'%20fill='%23f7f6ff'/%3e%3ccircle%20cx='128'%20cy='128'%20r='43'%20fill='%238873fd'/%3e%3c/svg%3e", import.meta.url).href, J = 20;
let pe = null;
function ho() {
  return pe || typeof Image > "u" || (pe = new Image(), pe.src = fo), pe;
}
function go() {
  const t = Date.now() % 2600 / 2600;
  return 0.12 + 0.1 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
}
function yo(e) {
  e.registerExtension({
    name: "MajoorOmniCam.NodeBranding",
    beforeRegisterNodeDef(t, a) {
      if (!String(a?.name || a?.node_id || t?.comfyClass || t?.type || "").startsWith(po)) return;
      const o = t.prototype.onDrawForeground;
      t.prototype.onDrawForeground = function(n) {
        if (o?.apply(this, arguments), this.flags?.collapsed) return;
        const s = ho();
        if (!s?.complete || !s.naturalWidth) return;
        const i = Math.max(4, Number(this.size?.[0] || 160) - J - 6), l = -26, c = i + J / 2, u = l + J / 2;
        if (n.save(), this.selected) {
          const p = go(), d = n.createRadialGradient(c, u, J * 0.35, c, u, J * 1.15);
          d.addColorStop(0, `rgba(136, 115, 253, ${p})`), d.addColorStop(1, "rgba(136, 115, 253, 0)"), n.fillStyle = d, n.beginPath(), n.arc(c, u, J * 1.15, 0, Math.PI * 2), n.fill();
        }
        n.globalAlpha = 0.96, n.drawImage(s, i, l, J, J), n.restore();
      };
    }
  });
}
const gt = "en", Pe = /* @__PURE__ */ new Map([[gt, {}]]);
function bo(e, t) {
  Pe.set(e, { ...Pe.get(e) || {}, ...t || {} });
}
let Oe = gt;
function vo(e) {
  Pe.has(e) && (Oe = e);
}
function _o() {
  return Oe;
}
function _(e, t = {}) {
  return (Oe === gt ? e : Pe.get(Oe)?.[e] || e).replace(/\{(\w+)\}/g, (r, o) => Object.hasOwn(t, o) ? String(t[o]) : r);
}
const So = "__sequence__";
function wo() {
  return { enabled: !1, cuts: [], recording_path: "" };
}
function Co(e, t = []) {
  const a = e && typeof e == "object" ? e : {}, r = new Set(t), o = /* @__PURE__ */ new Set(), n = (Array.isArray(a.cuts) ? a.cuts : []).filter((s) => s && typeof s == "object" && r.has(String(s.camera_id))).map((s) => ({
    camera_id: String(s.camera_id),
    start: Math.max(0, Math.round(Number(s.start) || 0))
  })).sort((s, i) => s.start - i.start).filter((s) => o.has(s.start) ? !1 : (o.add(s.start), !0));
  return n.length && (n[0].start = 0), {
    enabled: !!a.enabled && n.length > 0,
    cuts: n,
    recording_path: typeof a.recording_path == "string" ? a.recording_path : ""
  };
}
function Ne(e) {
  const t = Math.max(0, (e?.duration_frames || 1) - 1), a = (e?.sequence?.cuts || []).filter((r) => r.start <= t);
  return a.map((r, o) => ({
    camera_id: r.camera_id,
    start: r.start,
    end: o + 1 < a.length ? a[o + 1].start - 1 : t
  }));
}
function pl(e) {
  return !!e?.sequence?.enabled && Ne(e).length > 0;
}
function ma(e, t) {
  const a = Ne(e);
  if (!a.length) return null;
  const r = Math.max(0, Math.round(Number(t) || 0));
  for (let o = a.length - 1; o >= 0; o--)
    if (r >= a[o].start) return a[o];
  return a[0];
}
function xo(e) {
  const t = e?.cameras || [], a = Math.max(0, (e?.duration_frames || 1) - 1);
  if (!t.length) return [];
  const r = (a + 1) / t.length, o = t.map((s, i) => ({
    camera_id: s.id,
    start: i === 0 ? 0 : Math.round(i * r)
  })), n = /* @__PURE__ */ new Set();
  return o.filter((s) => s.start > a || n.has(s.start) ? !1 : (n.add(s.start), !0));
}
function fl(e, t, a) {
  const r = e?.sequence?.cuts || [];
  if (t <= 0 || t >= r.length) return !1;
  const o = r[t - 1].start + 1, n = (t + 1 < r.length ? r[t + 1].start : e.duration_frames || 1) - 1;
  if (n < o) return !1;
  const s = Math.max(o, Math.min(n, Math.round(Number(a) || 0)));
  return s === r[t].start ? !1 : (r[t].start = s, !0);
}
function Mo(e, t) {
  const a = e?.cameras || [];
  if (!a.length) return t;
  const r = a.findIndex((o) => o.id === t);
  return a[(r + 1) % a.length].id;
}
function ko(e, t, a = null) {
  const r = e?.sequence?.cuts || [], o = Math.max(0, Math.round(Number(t) || 0));
  if (!r.length || o <= 0 || r.some((i) => i.start === o)) return !1;
  const s = ma(e, o)?.camera_id || r[0].camera_id;
  return r.push({ camera_id: a || Mo(e, s), start: o }), r.sort((i, l) => i.start - l.start), !0;
}
function Ao(e, t) {
  const a = e?.sequence?.cuts || [];
  return t < 0 || t >= a.length || a.length === 1 ? !1 : (a.splice(t, 1), a.length && (a[0].start = 0), !0);
}
const ua = Object.freeze(["select", "track", "anchor", "project", "erase"]), pa = Object.freeze(["manual_2d", "static_anchor", "world_point", "object_point", "camera_field"]), fa = Object.freeze(["linear", "smooth", "hold"]), Se = (e, t = 0) => Number.isFinite(Number(e)) ? Number(e) : t, It = (e) => Math.max(0, Math.min(1, Se(e)));
function To(e, t) {
  return {
    time_seconds: Math.max(0, Math.min(t, Se(e?.time_seconds))),
    x: It(e?.x),
    y: It(e?.y),
    visible: e?.visible !== !1,
    interpolation: fa.includes(e?.interpolation) ? e.interpolation : "linear"
  };
}
function Do(e) {
  const t = Math.max(1 / Math.max(1, Se(e.fps, 24)), Se(e.duration_frames, 120) / Math.max(1, Se(e.fps, 24))), a = /* @__PURE__ */ new Set();
  return e.motion_layers = (Array.isArray(e.motion_layers) ? e.motion_layers : []).slice(0, 256).map((r, o) => {
    let n = String(r?.id || `motion_${o + 1}`);
    a.has(n) && (n = `motion_${o + 1}`), a.add(n);
    const s = pa.includes(r?.source_kind) ? r.source_kind : "manual_2d", i = (Array.isArray(r?.keys) ? r.keys : []).slice(0, 1e4).map((l) => To(l, t)).sort((l, c) => l.time_seconds - c.time_seconds);
    return {
      id: n,
      label: String(r?.label || `Motion ${o + 1}`).slice(0, 80),
      enabled: r?.enabled !== !1,
      semantic: "screen_point",
      source_kind: s,
      keys: i,
      source: r?.source && typeof r.source == "object" ? { ...r.source } : {}
    };
  }).filter((r) => r.keys.length), e.motion_tool = ua.includes(e.motion_tool) ? e.motion_tool : "select", e.selected_motion_layer_id = e.motion_layers.some((r) => r.id === e.selected_motion_layer_id) ? e.selected_motion_layer_id : e.motion_layers[0]?.id || null, e;
}
const Eo = 32, Io = 64, jo = 128, Po = Object.freeze(["off", "selected", "all"]), Oo = Object.freeze(["annotation", "name", "tag"]), jt = Object.freeze({ mode: "selected", content: "annotation" }), No = Object.freeze(["top", "center", "bottom"]), Ro = /^[a-z0-9][a-z0-9_-]*$/, zo = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, Lo = /[<>]|:\/\/|javascript:|expression\(|&#/i;
function st(e) {
  if (!Array.isArray(e)) return [];
  const t = [], a = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (typeof r != "string") continue;
    const o = r.trim().toLowerCase();
    if (!(!o || o.length > Io || !Ro.test(o) || a.has(o)) && (a.add(o), t.push(o), t.length >= Eo))
      break;
  }
  return t;
}
function hl(e) {
  return Array.isArray(e) ? st(e) : st(String(e || "").split(/[,\n]/));
}
function Pt(e) {
  if (!e || typeof e != "object") return null;
  const t = typeof e.text == "string" ? e.text.trim() : "";
  if (!t || t.length > jo || Lo.test(t)) return null;
  const a = typeof e.color == "string" ? e.color.trim() : "", r = zo.test(a) ? a.toLowerCase() : "#8d7ee8", o = No.includes(e.anchor) ? e.anchor : "top";
  return { text: t, visible: e.visible !== !1, color: r, anchor: o };
}
function gl(e) {
  return {
    mode: Po.includes(e?.mode) ? e.mode : jt.mode,
    content: Oo.includes(e?.content) ? e.content : jt.content
  };
}
function Fo(e) {
  return Array.isArray(e?.tags) && e.tags[0] || "";
}
function yl(e, t) {
  if (!e) return "";
  if (t === "name") return String(e.name || e.type || "");
  if (t === "tag") return Fo(e);
  const a = e.annotation;
  return a && a.visible !== !1 ? String(a.text || "") : "";
}
function bl(e, { mode: t, selectedIds: a } = {}) {
  return !e || e.enabled === !1 || t === "off" ? !1 : t === "all" ? !0 : (a instanceof Set ? a : new Set(a || [])).has(e.id);
}
const Vo = /* @__PURE__ */ new Set(["camera", "null", "sun_light", "point_light", "spot_light"]);
function vl(e, t, a = "top") {
  const r = Array.isArray(e?.position) ? e.position : [0, 0, 0], o = Array.isArray(e?.size) ? e.size : [1, 1, 1], n = Number(r[1]) || 0, s = Number(o[1]) || 1;
  let i;
  if (t === "human")
    a === "top" ? i = s + 0.25 : a === "center" ? i = s * 0.5 : i = 0;
  else if (Vo.has(t))
    a === "top" ? i = 0.35 : a === "center" ? i = 0 : i = -0.35;
  else {
    const l = s * 0.5;
    a === "top" ? i = l + 0.2 : a === "center" ? i = 0 : i = -(l + 0.2);
  }
  return [Number(r[0]) || 0, n + i, Number(r[2]) || 0];
}
const Ot = Object.freeze([0.05, 8]), Bo = 80, Ko = 48, Go = 0.2, ha = (e, t, a) => Math.max(t, Math.min(a, e));
function ga(e) {
  const t = Nt(e);
  if (!t || !Array.isArray(e.then)) return t;
  const a = e.then.slice(0, Ko).map(Nt).filter(Boolean).sort((r, o) => r.start_frame - o.start_frame);
  return a.length ? { ...t, then: a } : t;
}
function ya(e) {
  if (!e) return [];
  const { then: t = [], ...a } = e;
  return [a, ...t];
}
function qo(e, t) {
  return Math.max(0, ya(e).findLastIndex((a) => (a.start_frame || 0) <= t));
}
function _l(e, t, a) {
  const r = ya(e), o = qo(e, t);
  if (o === 0) return [{ clip: r[0], weight: 1 }];
  const n = (t - r[o].start_frame + 1) / (Go * Math.max(1, Number(a) || 24));
  return n >= 1 ? [{ clip: r[o], weight: 1 }] : [{ clip: r[o - 1], weight: 1 - n }, { clip: r[o], weight: n }];
}
function Nt(e) {
  if (!e || typeof e != "object") return null;
  const t = String(e.clip_id ?? "").trim();
  if (!t || t.length > Bo) return null;
  const a = Math.max(0, Math.round(Number(e.start_frame) || 0)), r = Math.round(Number(e.end_frame) || 0), o = r > a ? r : 0, n = Number(e.speed), s = ha(Number.isFinite(n) && n > 0 ? n : 1, Ot[0], Ot[1]), i = Number(e.offset_seconds);
  return {
    clip_id: t,
    start_frame: a,
    end_frame: o,
    speed: s,
    loop: e.loop !== !1,
    offset_seconds: Number.isFinite(i) ? i : 0
  };
}
function Sl(e, t, a, r) {
  const o = ga(e), n = Number(r) || 0, s = Math.max(1, Number(a) || 24);
  if (!o || n <= 0) return 0;
  const i = (p) => o.loop ? (p % n + n) % n : ha(p, 0, n);
  if (t <= o.start_frame) return i(o.offset_seconds);
  const l = o.end_frame > o.start_frame ? o.end_frame : null, c = l !== null && !o.loop ? Math.min(t, l) : t, u = o.offset_seconds + (c - o.start_frame) * o.speed / s;
  return i(u);
}
const wl = "omnicam_humanoid_v1", yt = Object.freeze([
  "root",
  "pelvis",
  "spine",
  "chest",
  "neck",
  "head",
  "clavicle_l",
  "upper_arm_l",
  "lower_arm_l",
  "hand_l",
  "clavicle_r",
  "upper_arm_r",
  "lower_arm_r",
  "hand_r",
  "upper_leg_l",
  "lower_leg_l",
  "foot_l",
  "toe_l",
  "upper_leg_r",
  "lower_leg_r",
  "foot_r",
  "toe_r"
]), Ho = Object.freeze(["eye_l", "eye_r", "hand_tip_l", "hand_tip_r"]);
Object.freeze([...yt, ...Ho]);
new Map(yt.map((e, t) => [e, t]));
const Wo = /^mixamorig[:_ ]?/i, Uo = /[\s_\-.:|]+/g, $o = {
  root: ["root", "reference", "armature", "rootjnt"],
  pelvis: ["hips", "pelvis", "hip", "cog", "root"],
  spine: ["spine", "spine1", "spine01", "abdomen", "lowerback", "back"],
  chest: ["chest", "spine2", "spine3", "spine02", "spine03", "upperchest", "thorax", "ribcage"],
  neck: ["neck", "neck1", "neck01"],
  head: ["head"],
  clavicle_l: ["leftshoulder", "shoulderl", "claviclel", "leftclavicle", "collarl"],
  upper_arm_l: ["leftarm", "arml", "upperarml", "leftupperarm", "leftshoulder2"],
  lower_arm_l: ["leftforearm", "forearml", "lowerarml", "leftlowerarm", "leftelbow"],
  hand_l: ["lefthand", "handl", "lefthandwrist", "wristl"],
  clavicle_r: ["rightshoulder", "shoulderr", "clavicler", "rightclavicle", "collarr"],
  upper_arm_r: ["rightarm", "armr", "upperarmr", "rightupperarm", "rightshoulder2"],
  lower_arm_r: ["rightforearm", "forearmr", "lowerarmr", "rightlowerarm", "rightelbow"],
  hand_r: ["righthand", "handr", "righthandwrist", "wristr"],
  upper_leg_l: ["leftupleg", "leftupperleg", "upperlegl", "leftthigh", "thighl", "legl"],
  lower_leg_l: ["leftleg", "leftlowerleg", "lowerlegl", "leftshin", "shinl", "leftcalf", "calfl", "leftknee"],
  foot_l: ["leftfoot", "footl", "leftankle", "anklel"],
  toe_l: ["lefttoebase", "lefttoe", "toel", "leftball", "balll"],
  upper_leg_r: ["rightupleg", "rightupperleg", "upperlegr", "rightthigh", "thighr", "legr"],
  lower_leg_r: ["rightleg", "rightlowerleg", "lowerlegr", "rightshin", "shinr", "rightcalf", "calfr", "rightknee"],
  foot_r: ["rightfoot", "footr", "rightankle", "ankler"],
  toe_r: ["righttoebase", "righttoe", "toer", "rightball", "ballr"],
  eye_l: ["lefteye", "eyel"],
  eye_r: ["righteye", "eyer"],
  hand_tip_l: ["lefthandtip", "handtipl", "leftmiddle1", "leftfingers"],
  hand_tip_r: ["righthandtip", "handtipr", "rightmiddle1", "rightfingers"]
};
function Xo(e) {
  return String(e || "").trim().replace(Wo, "").replace(Uo, "").toLowerCase();
}
function Yo(e) {
  const t = [e];
  return e.startsWith("left") ? t.push(`${e.slice(4)}l`) : e.startsWith("right") && t.push(`${e.slice(5)}r`), e.endsWith("left") ? t.push(`${e.slice(0, -4)}l`) : e.endsWith("right") && t.push(`${e.slice(0, -5)}r`), [...new Set(t)];
}
function Zo(e, t, a, r) {
  for (const [o, n] of t)
    if (!a.has(o)) {
      if (r) {
        if (n.includes(e)) return o;
      } else if (n.some((s) => s.includes(e) || e.includes(s)))
        return o;
    }
  return null;
}
function Cl(e) {
  const a = (e || []).map(String).filter((n) => n.trim()).map((n) => [n, Yo(Xo(n))]), r = /* @__PURE__ */ new Set(), o = {};
  for (const n of [!0, !1])
    for (const [s, i] of Object.entries($o))
      if (!o[s])
        for (const l of i) {
          const c = Zo(l, a, r, n);
          if (c != null) {
            o[s] = c, r.add(c);
            break;
          }
        }
  return !o.root && o.pelvis && (o.root = o.pelvis), o;
}
function Qo(e) {
  const t = new Set(
    Object.entries(e || {}).filter(([, a]) => String(a || "").trim()).map(([a]) => a)
  );
  return yt.filter((a) => !t.has(a));
}
function Jo(e) {
  return Qo(e).length === 0;
}
function xl(e) {
  const t = e?.bone_map || e?.rig?.bone_map || null;
  return !t || !Object.keys(t).length ? "none" : Jo(t) ? "rigged" : "incomplete";
}
const en = 128, Rt = "omnicam_humanoid_v1", bt = /^[a-z0-9][a-z0-9_-]*$/, tn = 1e-3, an = (e) => Array.isArray(e) && e.length === 3 && e.every((t) => Number.isFinite(Number(t)));
function vt(e) {
  if (!Array.isArray(e) || e.length !== 4) return null;
  const t = e.map(Number);
  if (t.some((r) => !Number.isFinite(r))) return null;
  const a = Math.hypot(...t);
  return a <= 1e-8 || Math.abs(a - 1) > tn && !(a > 0.5 && a < 2) ? null : t.map((r) => r / a);
}
function ba(e, t = 1e-4) {
  const a = vt(e);
  return a ? Math.abs(a[0]) < t && Math.abs(a[1]) < t && Math.abs(a[2]) < t && Math.abs(Math.abs(a[3]) - 1) < t : !1;
}
function rn(e) {
  const t = {};
  if (!e || typeof e != "object") return t;
  let a = 0;
  for (const [r, o] of Object.entries(e)) {
    if (a >= en) break;
    const n = String(r).trim().toLowerCase();
    if (!bt.test(n) || n.length > 64) continue;
    const s = vt(o);
    !s || ba(s) || (t[n] = s, a += 1);
  }
  return t;
}
function Re(e) {
  const t = e && typeof e == "object" ? e : {}, a = String(t.preset_id || "neutral").trim().toLowerCase();
  return {
    preset_id: bt.test(a) && a.length <= 80 ? a : "neutral",
    root_offset: an(t.root_offset) ? t.root_offset.map(Number) : [0, 0, 0],
    joints: rn(t.joints)
  };
}
function Ml({ preset: e, overrides: t } = {}) {
  const a = Re(e), r = Re(t);
  return {
    preset_id: r.preset_id !== "neutral" ? r.preset_id : a.preset_id,
    root_offset: t?.root_offset ? r.root_offset : a.root_offset,
    joints: { ...a.joints, ...r.joints }
  };
}
function kl(e, t, a) {
  const r = Re(e), o = String(t || "").trim().toLowerCase();
  if (!bt.test(o)) return r;
  const n = vt(a);
  return !n || ba(n) ? delete r.joints[o] : r.joints[o] = n, r;
}
function on(e) {
  return !e || typeof e != "object" ? null : {
    rig_profile: e.rig_profile === Rt ? Rt : null,
    pose: Re(e.pose),
    motion: ga(e.motion)
  };
}
const nn = /* @__PURE__ */ new Set([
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
  "render_mode",
  "show_grid",
  "show_radar",
  "show_camera_paths",
  "show_camera_gizmos",
  "show_look_at",
  "show_helper_axes",
  "show_gizmo",
  "show_wireframe",
  "show_vertices",
  "guides",
  "safe_areas",
  "timecode_mode",
  "loop_playback",
  "playback_range",
  // Bookkeeping that carries no scene geometry.
  "schema_version",
  "reference_index",
  "markers"
]), sn = /* @__PURE__ */ new Set([
  "playblast",
  "playblast_camera_id",
  "playblast_camera_name",
  "motion_scene_fingerprint_live"
]);
function zt(e) {
  if (!e || typeof e != "object") return e;
  const { recording_path: t, ...a } = e;
  return a;
}
function it(e) {
  if (Array.isArray(e)) return e.map(it);
  if (e && typeof e == "object") {
    const t = {};
    for (const a of Object.keys(e).sort()) t[a] = it(e[a]);
    return t;
  }
  return e;
}
function ln(e) {
  const t = e && typeof e == "object" ? e : {}, a = {};
  for (const o of Object.keys(t))
    nn.has(o) || (a[o] = t[o]);
  const r = { ...a.metadata && typeof a.metadata == "object" ? a.metadata : {} };
  for (const o of sn) delete r[o];
  return a.metadata = r, Array.isArray(a.cameras) && (a.cameras = a.cameras.map(zt)), a.sequence && (a.sequence = zt(a.sequence)), a;
}
function cn(e) {
  let t = 2166136261;
  for (let a = 0; a < e.length; a += 1)
    t ^= e.charCodeAt(a), t = Math.imul(t, 16777619);
  return (t >>> 0).toString(16).padStart(8, "0");
}
function va(e) {
  return cn(JSON.stringify(it(ln(e))));
}
let Qe = { json: null, value: null };
function Al(e) {
  const t = typeof e == "string" ? e : "{}";
  if (t === Qe.json) return Qe.value;
  let a;
  try {
    a = JSON.parse(t);
  } catch {
    a = {};
  }
  const r = va(a && typeof a == "object" ? a : {});
  return Qe = { json: t, value: r }, r;
}
const dn = Object.freeze(["solid", "textured", "wireframe", "lit"]), _a = Object.freeze(["clay", "depth_map", "edges", "beauty_reference", "normal_map"]), Sa = {
  omni_ref: "lit",
  card_grid: "lit",
  grid: "lit",
  point_field: "lit",
  beauty: "lit",
  graybox: "solid",
  wireframe_texture: "textured"
};
function wa(e) {
  return dn.includes(e) ? e : Sa[e] || "solid";
}
function Ca(e) {
  return _a.includes(e) ? e : "clay";
}
function mn(e) {
  return !!(e.recording || e.modelPreview);
}
function un(e, t) {
  const { render_mode: a, guide_capture_style: r } = t || {}, o = "playblast_grid" in (t || {}) || a in Sa || r !== void 0 && !_a.includes(r);
  return a === "wireframe_texture" && (e.show_wireframe = !0), r === "depth_rich" && (e.guide_depth_cues = !0), a === "beauty" && (r === void 0 || r === "auto") && (e.guide_capture_style = "beauty_reference"), e.render_mode = wa(e.render_mode), e.guide_capture_style = Ca(e.guide_capture_style), e.guide_depth_cues = !!e.guide_depth_cues, delete e.playblast_grid, delete e.proxy_preset, o;
}
function pn(e) {
  const { playblast: t, motion_scene_fingerprint_live: a } = e.metadata || {};
  if (!a || t?.motion_scene_fingerprint !== a) return;
  const r = va(e);
  e.metadata = {
    ...e.metadata,
    motion_scene_fingerprint_live: r,
    playblast: { ...t, motion_scene_fingerprint: r }
  };
}
const _t = 1, xa = 0.1, Ma = 10;
function ka(e) {
  return Number.isFinite(e) && e >= xa && e <= Ma;
}
function fn(e) {
  const t = e?.timing?.weight, a = Number(t);
  return ka(a) ? a : _t;
}
function Tl(e, t) {
  const a = { ...e }, r = Number(t);
  return !ka(r) || r === _t ? (delete a.timing, a) : (a.timing = { ...e?.timing && typeof e.timing == "object" ? e.timing : {}, weight: r }, a);
}
function Lt(e) {
  const t = e?.camera?.position;
  return Array.isArray(t) ? t : [0, 0, 0];
}
function hn(e, t) {
  const a = (e[0] || 0) - (t[0] || 0), r = (e[1] || 0) - (t[1] || 0), o = (e[2] || 0) - (t[2] || 0);
  return Math.sqrt(a * a + r * r + o * o);
}
function Dl(e, { startFrame: t, endFrame: a } = {}) {
  if (!Array.isArray(e) || e.length < 2) return { ok: !1, reason: "not_enough_keys" };
  const r = Number(t), o = Number(a);
  if (!Number.isFinite(r) || !Number.isFinite(o) || o <= r)
    return { ok: !1, reason: "invalid_range" };
  const n = [...e].sort((m, h) => m.frame - h.frame);
  if (Math.floor(o) - Math.floor(r) + 1 < n.length)
    return { ok: !1, reason: "insufficient_frame_slots" };
  const i = n.map((m) => fn(m)), l = [];
  for (let m = 1; m < n.length; m += 1) {
    const h = hn(Lt(n[m - 1]), Lt(n[m])), w = (i[m - 1] + i[m]) / 2;
    l.push(h * w);
  }
  const c = l.reduce((m, h) => m + h, 0), u = o - r, p = [0];
  if (c > 0) {
    let m = 0;
    for (const h of l)
      m += h, p.push(m / c);
  } else
    for (let m = 1; m < n.length; m += 1) p.push(m / (n.length - 1));
  const d = p.map((m) => Math.round(r + m * u));
  d[0] = r, d[d.length - 1] = o;
  for (let m = 1; m < d.length; m += 1)
    d[m] <= d[m - 1] && (d[m] = d[m - 1] + 1);
  for (let m = d.length - 1; m > 0; m -= 1)
    d[m] > o - (d.length - 1 - m) && (d[m] = o - (d.length - 1 - m));
  return d[d.length - 1] = o, d[0] = r, { ok: !0, keys: n.map((m, h) => ({ ...m, frame: d[h] })) };
}
function gn(e) {
  const t = String(e || "").trim().replaceAll("\\", "/");
  if (!t || t.length > 1024 || t.includes("\0") || t.includes("://")) return null;
  const a = t.match(/^(.*?)(?:\s+\[(input|output|temp)\])?$/);
  if (!a) return null;
  const r = String(a[1] || "").replace(/^\/+/, "");
  if (!r || /^[A-Za-z]:/.test(r) || r.split("/").some((i) => i === "..")) return null;
  const o = r.lastIndexOf("/"), n = o >= 0 ? r.slice(o + 1) : r, s = o >= 0 ? r.slice(0, o) : "";
  return !n || n === "." ? null : { filename: n, subfolder: s, type: a[2] || "input" };
}
function yn(e, t) {
  const a = gn(t);
  if (!a) return "";
  const r = `/view?filename=${encodeURIComponent(a.filename)}&subfolder=${encodeURIComponent(a.subfolder)}&type=${encodeURIComponent(a.type)}`;
  return e?.apiURL ? e.apiURL(r) : r;
}
function El(e) {
  return yn({ apiURL: Aa }, e);
}
let Aa = (e) => e;
const Je = /* @__PURE__ */ new WeakMap();
function Il({ api: e }) {
  Aa = (t) => e.apiURL ? e.apiURL(t) : t;
}
function bn(e, t, a) {
  const r = e.keyframes, o = Je.get(e);
  if (o?.source === r && a >= o.frame && o.index < t.length - 1) {
    let s = o.index;
    for (; s + 1 < t.length - 1 && a >= t[s + 1].frame; ) s += 1;
    if (t[s].frame < a && a < t[s + 1].frame)
      return Je.set(e, { source: r, frame: a, index: s }), { leftIndex: s, left: t[s], right: t[s + 1] };
  }
  const n = St(t, a);
  return Je.set(e, { source: r, frame: a, index: n?.leftIndex ?? 0 }), n;
}
function q(e) {
  const t = E(e.target, e.position), a = Math.sqrt(Z(t, t)) < 1e-6 ? [0, 0, -1] : ie(t);
  let r = e.up || [0, 1, 0], o = we(a, r);
  Math.sqrt(Z(o, o)) < 1e-6 && (r = Math.abs(a[1]) > 0.9 ? [0, 0, a[1] > 0 ? -1 : 1] : [0, 1, 0], o = we(a, r)), o = ie(o);
  let n = ie(we(o, a));
  if (Math.abs(e.roll || 0) > 1e-9) {
    const s = e.roll * Math.PI / 180, i = Math.cos(s), l = Math.sin(s), c = x(T(o, i), T(n, l));
    n = x(T(n, i), T(o, -l)), o = c;
  }
  return { right: o, up: n, forward: a };
}
function jl(e) {
  const t = E(e.target, e.position), a = W(t), r = a < 1e-6 ? [0, 0, -1] : T(t, 1 / a), o = Math.asin(D(r[1], -1, 1)) * 180 / Math.PI, n = Math.atan2(r[0], -r[2]) * 180 / Math.PI;
  return [o, n, e.roll || 0];
}
function Pl(e, t) {
  const [a, r, o] = t, n = Math.max(1e-4, W(E(e.target, e.position))), s = a * Math.PI / 180, i = r * Math.PI / 180, l = [Math.sin(i) * Math.cos(s), Math.sin(s), -Math.cos(i) * Math.cos(s)];
  e.target = x(e.position, T(l, n)), e.roll = o;
}
function F(e, t, a, r) {
  const { right: o, up: n, forward: s } = q(t), i = E(e, t.position), l = Z(i, s);
  if (l <= Math.max(1e-4, t.near || 0.01) || l >= (t.far || 1e4)) return null;
  const c = Z(i, o), u = Z(i, n);
  if (t.camera_type === "orthographic") {
    const d = 5 / Math.max(0.01, t.zoom || 1), f = d * a / Math.max(1, r);
    return [a * (0.5 + c / (2 * f)), r * (0.5 - u / (2 * d)), l];
  }
  const p = 0.5 * r / Math.tan(Math.max(1e-3, t.fov) * Math.PI / 360);
  return [a * 0.5 + c * p / l, r * 0.5 - u * p / l, l];
}
function de(e, t, a = null) {
  const r = (e.keyframes || []).map((g) => ({
    ...g,
    camera: G(g.camera || g || e.camera || le())
  }));
  if (!r.length) return G(e.camera || le());
  const o = bn(e, r, t), n = R(r, t, "pos_x", (g) => (g.camera || g).position[0], !1, o), s = R(r, t, "pos_y", (g) => (g.camera || g).position[1], !1, o), i = R(r, t, "pos_z", (g) => (g.camera || g).position[2], !1, o);
  let l = R(r, t, "target_x", (g) => (g.camera || g).target[0], !1, o), c = R(r, t, "target_y", (g) => (g.camera || g).target[1], !1, o), u = R(r, t, "target_z", (g) => (g.camera || g).target[2], !1, o);
  const p = e.constraints?.look_at, f = p?.status === void 0 || p?.status === "active" ? p?.object_id || e.target_object_id || e.camera?.target_object_id : null, m = a || e.objects;
  if (f && Array.isArray(m)) {
    const g = m.find((k) => k.id === f);
    if (g && g.enabled !== !1) {
      const k = wt(m, g, t), I = p?.offset || e.target_offset || e.camera?.target_offset || [0, 0, 0];
      l = (k.position?.[0] ?? 0) + (I[0] || 0), c = (k.position?.[1] ?? 1.5) + (I[1] || 0), u = (k.position?.[2] ?? 0) + (I[2] || 0);
    }
  }
  const h = R(r, t, "fov", (g) => Number((g.camera || g).fov ?? 35), !1, o), w = R(r, t, "roll", (g) => Number((g.camera || g).roll ?? 0), !0, o), v = R(r, t, "zoom", (g) => Number((g.camera || g).zoom ?? 1), !1, o), b = R(r, t, "near", (g) => Number((g.camera || g).near ?? 0.01), !1, o), y = R(r, t, "far", (g) => Number((g.camera || g).far ?? 1e4), !1, o), C = r[0]?.camera || r[0] || le();
  let S = r[0];
  for (const g of r)
    if ((g.frame ?? 0) <= t) S = g;
    else break;
  const A = (S.camera || S).camera_type;
  return {
    position: [n, s, i],
    target: [l, c, u],
    fov: D(h, 5, 150),
    roll: w,
    camera_type: A || "perspective",
    zoom: Math.max(0.01, v),
    near: Math.max(1e-4, b),
    far: Math.max(b + 1e-4, y),
    ...C.up ? { up: [...C.up] } : {}
  };
}
function vn(e) {
  const t = Number(e?.timing?.weight);
  return !Number.isFinite(t) || t < xa || t > Ma || t === _t ? {} : { timing: { weight: t } };
}
const D = (e, t, a) => Math.max(t, Math.min(a, e)), _n = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i, fe = (e, t = null) => typeof e == "string" && _n.test(e.trim()) ? e.trim() : t, x = (e, t) => [e[0] + t[0], e[1] + t[1], e[2] + t[2]], E = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]], T = (e, t) => [e[0] * t, e[1] * t, e[2] * t], Z = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], we = (e, t) => [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]], W = (e) => Math.sqrt(Math.max(1e-12, Z(e, e))), ie = (e) => T(e, 1 / W(e));
function Ta(e, t, a) {
  const r = [a[0] - t[0], a[1] - t[1]], o = [e[0] - t[0], e[1] - t[1]], n = Math.max(1e-9, r[0] * r[0] + r[1] * r[1]), s = D((o[0] * r[0] + o[1] * r[1]) / n, 0, 1);
  return Math.hypot(e[0] - t[0] - r[0] * s, e[1] - t[1] - r[1] * s);
}
function Sn(e, t = "ease") {
  if (e = D(e, 0, 1), t === "hold") return 0;
  if (t === "linear") return e;
  if (t === "ease_in") return e * e;
  if (t === "ease_out") return 1 - (1 - e) * (1 - e);
  if (t === "smooth") return e * e * e * (e * (e * 6 - 15) + 10);
  if (t === "sine" || t === "ease_sine") return 0.5 * (1 - Math.cos(Math.PI * e));
  if (t === "cubic" || t === "ease_cubic") return e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;
  if (t === "quintic" || t === "ease_quintic") return e < 0.5 ? 16 * Math.pow(e, 5) : 1 - Math.pow(-2 * e + 2, 5) / 2;
  if (t === "expo" || t === "ease_expo") return e === 0 ? 0 : e === 1 ? 1 : e < 0.5 ? Math.pow(2, 20 * e - 10) / 2 : (2 - Math.pow(2, -20 * e + 10)) / 2;
  if (t === "back" || t === "ease_back") {
    if (e <= 0) return 0;
    if (e >= 1) return 1;
    const a = 1.70158, r = a * 1.525;
    return e < 0.5 ? Math.pow(2 * e, 2) * ((r + 1) * 2 * e - r) / 2 : (Math.pow(2 * e - 2, 2) * ((r + 1) * (e * 2 - 2) + r) + 2) / 2;
  }
  return t === "bezier" ? 0.15 * (1 - e) * (1 - e) * e + 2.85 * (1 - e) * e * e + e * e * e : e * e * (3 - 2 * e);
}
const Ft = [
  "ease",
  "smooth",
  "bezier",
  "linear",
  "ease_in",
  "ease_out",
  "hold",
  "sine",
  "cubic",
  "quintic",
  "expo",
  "back",
  "ease_sine",
  "ease_cubic",
  "ease_quintic",
  "ease_expo",
  "ease_back"
], wn = ["auto", "clamped", "vector", "free", "aligned", "flat"];
function Cn(e, t) {
  const a = e?.tangents;
  return !a || typeof a != "object" ? {} : a.channels && typeof a.channels == "object" && a.channels[t] ? a.channels[t] : a;
}
function Vt(e, t, a, r, o) {
  const n = Cn(e, t), s = wn.includes(n.mode) ? n.mode : e?.tangents?.mode || "auto", i = o ? o(e) : 0, l = a && o ? o(a) : i, c = r && o ? o(r) : i, u = Math.max(1e-6, e.frame - (a?.frame ?? e.frame - 1)), p = Math.max(1e-6, (r?.frame ?? e.frame + 1) - e.frame), d = (b = !1) => {
    const y = (i - l) / u, C = (c - i) / p;
    let S = 0;
    if (!a && !r)
      S = 0;
    else if (!a)
      S = C;
    else if (!r)
      S = y;
    else if (y * C <= 0)
      S = 0;
    else {
      const A = p / (u + p), g = u / (u + p);
      if (S = y * A + C * g, b) {
        const k = 3 * Math.min(Math.abs(y), Math.abs(C));
        S = D(S, -k, k);
      }
    }
    return {
      out_x: 1 / 3,
      out_y: S ? S * p * (1 / 3) : 0,
      in_x: -1 / 3,
      in_y: S ? -S * u * (1 / 3) : 0
    };
  };
  if (s === "vector") {
    const b = (i - l) / u, y = (c - i) / p;
    return {
      out_x: 1 / 3,
      out_y: y * p * (1 / 3),
      in_x: -1 / 3,
      in_y: -b * u * (1 / 3),
      mode: s
    };
  }
  if (s === "flat")
    return { out_x: 1 / 3, out_y: 0, in_x: -1 / 3, in_y: 0, mode: s };
  if (s === "clamped")
    return { ...d(!0), mode: s };
  if (s === "auto")
    return { ...d(!1), mode: s };
  const f = d(!1), m = D(Number(n.out_x ?? f.out_x), 0.01, 0.99), h = Number(n.out_y ?? f.out_y);
  let w = D(Number(n.in_x ?? f.in_x), -0.99, -0.01), v = Number(n.in_y ?? f.in_y);
  if (s === "aligned") {
    const b = Math.hypot(m, h) || 1e-6, y = Math.hypot(w, v) || 1e-6;
    w = -m / b * y, v = -h / b * y;
  }
  return { out_x: m, out_y: h, in_x: w, in_y: v, mode: s };
}
function St(e, t) {
  if (!e.length || t <= e[0].frame || t >= e[e.length - 1].frame) return null;
  let a = 0, r = e.length - 1;
  for (; a + 1 < r; ) {
    const o = a + r >> 1;
    e[o].frame <= t ? a = o : r = o;
  }
  return { leftIndex: a, left: e[a], right: e[a + 1] };
}
function R(e, t, a, r, o = !1, n = null) {
  if (!e.length) return 0;
  if (t <= e[0].frame) return r(e[0]);
  if (t >= e[e.length - 1].frame) return r(e[e.length - 1]);
  const s = n || St(e, t), { leftIndex: i, left: l, right: c } = s, u = i > 0 ? e[i - 1] : null, p = i + 2 < e.length ? e[i + 2] : null, d = Math.max(1, c.frame - l.frame), f = D((t - l.frame) / d, 0, 1);
  let m = r(l), h = r(c);
  if (o) {
    const b = ((h - m + 540) % 360 + 360) % 360 - 180;
    h = m + b;
  }
  if (l.interpolation === "bezier" || c.interpolation === "bezier") {
    const b = Vt(l, a, u, c, r), y = Vt(c, a, l, p, r), C = m, S = m + (b.out_y || 0), A = h + (y.in_y || 0), g = h, k = D(Number(b.out_x ?? 1 / 3), 0, 1), I = D(1 + Number(y.in_x ?? -1 / 3), 0, 1);
    let K = 0, L = 1;
    for (let Et = 0; Et < 32; Et++) {
      const Y = (K + L) * 0.5, Ze = 1 - Y;
      3 * Ze * Ze * Y * k + 3 * Ze * Y * Y * I + Y * Y * Y < f ? K = Y : L = Y;
    }
    const X = (K + L) * 0.5, re = 1 - X;
    return re * re * re * C + 3 * re * re * X * S + 3 * re * X * X * A + X * X * X * g;
  }
  const v = Sn(f, l.interpolation);
  return m + (h - m) * v;
}
const xn = 0.01, Mn = 1e4;
function le() {
  return {
    position: [6, 4, 6],
    target: [0, 1.5, 0],
    fov: 35,
    roll: 0,
    camera_type: "perspective",
    zoom: 1,
    near: xn,
    far: Mn
  };
}
function ze() {
  const e = [0, 1, 0], t = (a, r = [0, 1, 0], o = "orthographic") => ({ ...le(), position: a, target: [...e], up: r, camera_type: o, zoom: 1 });
  return {
    perspective: t([8, 6, 8], [0, 1, 0], "perspective"),
    iso: t([10, 11, 10]),
    front: t([0, 1, 14]),
    back: t([0, 1, -14]),
    top: t([0, 14, 0], [0, 0, -1]),
    bottom: t([0, -12, 0], [0, 0, 1]),
    right: t([14, 1, 0]),
    left: t([-14, 1, 0])
  };
}
function me(e) {
  const t = e.size || [1, 1, 1], a = t.length === 2 ? [...t, 0.01] : [...t];
  return { position: [...e.position || [0, 0, 0]], rotation: [...e.rotation || [0, 0, 0]], size: a };
}
function Ue(e, t) {
  const a = e.keyframes || [];
  if (!a.length) return me(e);
  const r = me(e), o = (v, b) => (v.transform?.position || r.position)[b] ?? 0, n = (v, b) => (v.transform?.rotation || r.rotation)[b] ?? 0, s = (v, b) => (v.transform?.size || r.size)[b] ?? (b === 2 ? 0.01 : 1), i = St(a, t), l = R(a, t, "pos_x", (v) => o(v, 0), !1, i), c = R(a, t, "pos_y", (v) => o(v, 1), !1, i), u = R(a, t, "pos_z", (v) => o(v, 2), !1, i), p = R(a, t, "rot_x", (v) => n(v, 0), !0, i), d = R(a, t, "rot_y", (v) => n(v, 1), !0, i), f = R(a, t, "rot_z", (v) => n(v, 2), !0, i), m = R(a, t, "scale_x", (v) => s(v, 0), !1, i), h = R(a, t, "scale_y", (v) => s(v, 1), !1, i), w = R(a, t, "scale_z", (v) => s(v, 2), !1, i);
  return {
    position: [Number.isFinite(l) ? l : r.position[0], Number.isFinite(c) ? c : r.position[1], Number.isFinite(u) ? u : r.position[2]],
    rotation: [Number.isFinite(p) ? p : r.rotation[0], Number.isFinite(d) ? d : r.rotation[1], Number.isFinite(f) ? f : r.rotation[2]],
    size: [
      Math.max(0.01, Number.isFinite(m) ? m : r.size[0]),
      Math.max(0.01, Number.isFinite(h) ? h : r.size[1]),
      Math.max(0.01, Number.isFinite(w) ? w : r.size[2])
    ]
  };
}
function Ol(e = "balanced", t = "all_views", a = null) {
  const r = {
    none: 0,
    0: 0,
    sparse: 300,
    balanced: 800,
    dense: 1800,
    ultra: 3500
  }, o = r[e] !== void 0 ? r[e] : 800;
  if (o <= 0)
    return { points: [], colors: [] };
  const n = [], s = [];
  let i = 0.65, l = 0.72, c = 0.82;
  if (typeof a == "string" && a.startsWith("#")) {
    const d = a.replace("#", "");
    d.length === 6 && (i = parseInt(d.slice(0, 2), 16) / 255, l = parseInt(d.slice(2, 4), 16) / 255, c = parseInt(d.slice(4, 6), 16) / 255);
  }
  const u = 0.618033988749895, p = 0.324717957244746;
  for (let d = 0; d < o; d++) {
    const f = d * u % 1, m = d * p % 1, h = (d + 0.5) * 0.7548776662466927 % 1;
    let w = 0, v = 0, b = 0, y = 0.65, C = 0.72, S = 0.82;
    if (t === "ground_focus")
      if (f < 0.6) {
        const A = 0.4 + Math.sqrt(m) * 24, g = h * Math.PI * 2 + d * 2.399963229728653;
        w = Math.cos(g) * A, b = Math.sin(g) * A, v = 0.01 + f * 0.75, y = 0.86, C = 0.9, S = 0.98;
      } else {
        const A = 1 + Math.sqrt(m) * 18, g = h * Math.PI * 2 + d * 2.399963229728653;
        w = Math.cos(g) * A, b = Math.sin(g) * A, v = 0.75 + (f - 0.6) * 8.5, y = 0.62, C = 0.7, S = 0.82;
      }
    else if (t === "dome") {
      const A = f * Math.PI * 2, g = 1 - 2 * m, k = Math.sqrt(Math.max(0, 1 - g * g)), I = 1.5 + Math.cbrt(h) * 20;
      w = Math.cos(A) * k * I, b = Math.sin(A) * k * I, v = Math.max(0.01, g * I * 0.75 + 2.5), y = 0.72, C = 0.78, S = 0.88;
    } else {
      const A = d % 4;
      if (A === 0) {
        const g = 0.3 + Math.sqrt(m) * 28, k = d * 2.399963229728653;
        w = Math.cos(k) * g, b = Math.sin(k) * g, v = 0.01 + h * 0.34, y = 0.9, C = 0.94, S = 1;
      } else if (A === 1) {
        const g = 0.6 + Math.sqrt(m) * 18, k = d * 2.399963229728653;
        w = Math.cos(k) * g, b = Math.sin(k) * g, v = 0.35 + h * 3.15, y = 0.68, C = 0.76, S = 0.86;
      } else if (A === 2) {
        const g = 2 + Math.sqrt(m) * 24, k = d * 2.399963229728653;
        w = Math.cos(k) * g, b = Math.sin(k) * g, v = 3.5 + h * 11.5, y = 0.55, C = 0.65, S = 0.78;
      } else {
        const g = 0.5 + m * 6.5, k = d * 2.399963229728653;
        w = Math.cos(k) * g, b = Math.sin(k) * g, v = 0.05 + h * 4.95, y = 0.8, C = 0.86, S = 0.94;
      }
    }
    n.push(w, v, b), s.push(a ? y * i : y, a ? C * l : C, a ? S * c : S);
  }
  return { points: n, colors: s };
}
function kn() {
  const e = le(), t = [{ frame: 0, camera: G(e), interpolation: "ease" }];
  return {
    schema_version: 1,
    fps: 24,
    duration_frames: 120,
    width: 1280,
    height: 720,
    render_mode: "solid",
    camera: e,
    keyframes: t,
    cameras: [{ id: "camera_1", name: "Camera 1", color: "#4aa3ef", camera: G(e), keyframes: t }],
    active_camera_id: "camera_1",
    playblast_camera_id: "camera_1",
    objects: [
      { id: "subject", type: "card", name: "Subject Card", position: [0, 1.5, 0], rotation: [0, 0, 0], size: [2, 3, 0.01], material_mode: "textured", color: "#8c929b", keyframes: [], enabled: !0, asset: "" },
      { id: "sun_light", type: "sun_light", name: "Sun light", position: [5, 8.5, 4], rotation: [-55, 35, 0], size: [1, 1, 1], color: "#fff6ec", intensity: 2.2, cast_shadow: !0, light_role: "auto", keyframes: [], enabled: !0 }
    ],
    metadata: {},
    guides: !0,
    burn_in: !1,
    speed_heatmap: !1,
    playblast_labels: !1,
    playblast_resolution: "output",
    playblast_quality: "balanced",
    guide_capture_style: "clay",
    guide_depth_cues: !1,
    card_fit: "contain",
    card_asset: "",
    reference_index: 0,
    // Interactive inspection defaults to the recovered source texture (the plan's
    // "interactive layout inspection may use Source Texture"). It never reaches a
    // grey layout video, which paints every surface neutral.
    reconstruction_appearance: "source_texture",
    point_density: "balanced",
    point_spread: "all_views",
    point_color: "#cbd5e1",
    viewport_bg_color: "#121212",
    viewport_bg_image: "",
    viewport_bg_sequence: [],
    show_grid: !0,
    show_radar: !0,
    show_camera_paths: !0,
    show_camera_gizmos: !0,
    show_look_at: !0,
    show_helper_axes: !0,
    show_gizmo: !0,
    show_wireframe: !1,
    show_vertices: !1,
    backface_culling: !1,
    select_mode: "object",
    gizmo_mode: "translate",
    gizmo_space: "world",
    navigation_profile: "simple",
    spatial_snap_mode: "none",
    spatial_grid_size: 0.5,
    auto_key: !1,
    view_mode: "perspective",
    camera_view_visible: !0,
    editor_views: ze(),
    ui_density: "animation",
    snap_enabled: !0,
    snap_frames: 1,
    timecode_mode: "time",
    loop_playback: !1,
    playback_range: null,
    markers: [],
    preview_layout: "auto",
    maximized_camera_id: null,
    safe_areas: !1,
    resolution_gate: !1,
    aspect_ratio: "auto",
    outliner_height: j.outlinerHeight.default,
    preview_width: j.previewWidth.default,
    side_width: j.sideWidth.default,
    left_width: j.leftWidth.default,
    graph_height: j.graphHeight.default,
    assets_height: j.assetsHeight.default,
    agent_height: j.agentHeight.default,
    health_profile: "generic",
    motion_layers: [],
    selected_motion_layer_id: null,
    motion_tool: "select",
    sequence: wo()
  };
}
function G(e) {
  const t = le();
  if (!e || typeof e != "object") return t;
  const a = Array.isArray(e.position) ? [...e.position] : [...t.position], r = Array.isArray(e.target) ? [...e.target] : [...t.target], o = Math.max(1e-4, Number.isFinite(Number(e.near)) ? Number(e.near) : 0.01), n = Number.isFinite(Number(e.far)) ? Number(e.far) : 1e4;
  return {
    position: a,
    target: r,
    fov: Number(e.fov ?? 35),
    roll: Number(e.roll ?? 0),
    camera_type: e.camera_type || "perspective",
    zoom: Number(e.zoom ?? 1),
    near: o,
    far: Math.max(o + 1e-4, n),
    ...Array.isArray(e.up) ? { up: [...e.up] } : {}
  };
}
const Ae = {
  maxCameras: 16,
  maxObjects: 256,
  maxKeysPerTrack: 1e4,
  maxDurationFrames: 14400
}, j = {
  // The Outliner list gets an explicit height the handle drives directly, so
  // dragging it down enlarges the visible box (the node grows to match) rather
  // than just shifting a cramped inner scrollbar. The ceiling is only a sanity
  // bound against a corrupt workflow, not a layout limit the user will hit.
  outlinerHeight: { default: 220, min: 90, max: 1600 },
  previewWidth: { default: 236, min: 150, max: 760 },
  sideWidth: { default: 280, min: 200, max: 640 },
  leftWidth: { default: 264, min: 214, max: 520 },
  graphHeight: { default: 220, min: 140, max: 720 },
  // The ASSETS and AGENT tabs of the left panel get the same drag-to-resize
  // treatment as the Scene outliner above, so every tab in that panel behaves
  // consistently rather than singling the outliner out.
  assetsHeight: { default: 340, min: 120, max: 1600 },
  agentHeight: { default: 220, min: 90, max: 1600 }
};
function U(e, t, a, r) {
  if (e == null || e === "") return t;
  const o = Number(e);
  return Number.isFinite(o) ? D(o, a, r) : t;
}
function Nl(e) {
  const t = kn();
  if (!e || typeof e != "object") return t;
  const a = { ...t, ...e };
  a.fps = Math.round(U(a.fps, 24, 1, 120)), a.duration_frames = Math.round(U(a.duration_frames, 120, 1, Ae.maxDurationFrames)), a.width = Math.round(U(a.width, 1280, 64, 4096)), a.height = Math.round(U(a.height, 720, 64, 4096));
  const r = (d, f) => (Array.isArray(d) ? d : []).slice(0, Ae.maxKeysPerTrack).map((m) => ({
    frame: Math.max(0, Math.round(Number(m.frame || 0))),
    camera: G(m.camera || m || f),
    interpolation: Ft.includes(m.interpolation) ? m.interpolation : "ease",
    ...m.tangents && typeof m.tangents == "object" ? { tangents: { ...m.tangents } } : {},
    ...Array.isArray(m.references) ? { references: m.references.map((h) => ({ ...h })) } : {},
    ...vn(m)
  })), o = G(a.camera || t.camera);
  let n = r(a.keyframes, o);
  n = [...new Map(n.map((d) => [d.frame, d])).values()].sort((d, f) => d.frame - f.frame), n.length || (n = [{ frame: 0, camera: G(o), interpolation: "ease" }]);
  const s = Array.isArray(a.cameras) && a.cameras.length ? a.cameras : [{ id: "camera_1", name: "Camera 1", color: "#4aa3ef", camera: o, keyframes: n }], i = /* @__PURE__ */ new Set();
  a.cameras = s.slice(0, Ae.maxCameras).map((d, f) => {
    let m = String(d?.id || `camera_${f + 1}`);
    i.has(m) && (m = `camera_${f + 1}`), i.add(m);
    const h = G(d?.camera || d?.keyframes?.[0]?.camera || o);
    let w = r(d?.keyframes, h);
    return w = [...new Map(w.map((v) => [v.frame, v])).values()].sort((v, b) => v.frame - b.frame), w.length || (w = [{ frame: 0, camera: G(h), interpolation: "ease" }]), {
      id: m,
      name: String(d?.name || `Camera ${f + 1}`),
      color: fe(d?.color),
      camera: h,
      keyframes: w,
      target_object_id: typeof d?.target_object_id == "string" ? d.target_object_id : typeof a.target_object_id == "string" ? a.target_object_id : null,
      target_offset: Array.isArray(d?.target_offset) ? d.target_offset.map(Number) : [0, 0, 0],
      // Bone the camera aims at inside the tracked model; null tracks it whole.
      aim_bone: typeof d?.aim_bone == "string" && d.aim_bone ? d.aim_bone : null,
      locked: !!d?.locked,
      muted: !!d?.muted,
      solo: !!d?.solo,
      recording_path: typeof d?.recording_path == "string" ? d.recording_path : ""
    };
  }), a.active_camera_id = a.cameras.some((d) => d.id === a.active_camera_id) ? a.active_camera_id : a.cameras[0].id, a.sequence = Co(a.sequence, a.cameras.map((d) => d.id)), a.playblast_camera_id = a.playblast_camera_id === So && a.sequence.cuts.length || a.cameras.some((d) => d.id === a.playblast_camera_id) ? a.playblast_camera_id : a.active_camera_id;
  const l = a.cameras.find((d) => d.id === a.active_camera_id);
  a.camera = l.camera, a.keyframes = l.keyframes, a.target_object_id = l.target_object_id || null, a.target_offset = l.target_offset || [0, 0, 0], a.aim_bone = l.aim_bone || null, a.objects = (Array.isArray(a.objects) ? a.objects : t.objects).slice(0, Ae.maxObjects).map((d) => ({
    ...d,
    color: fe(d?.color),
    locked: !!d.locked,
    parent_id: typeof d.parent_id == "string" ? d.parent_id : null,
    position: Array.isArray(d.position) ? d.position.map(Number) : [0, 0, 0],
    rotation: Array.isArray(d.rotation) ? d.rotation.map(Number) : [0, 0, 0],
    size: Array.isArray(d.size) ? d.size.length === 2 ? [...d.size.map(Number), 0.01] : d.size.map(Number) : [1, 1, 1],
    material_mode: ["textured", "checker", "neutral", "wireframe", "wireframe_texture", "wireframe_neutral", "matte"].includes(d.material_mode) ? d.material_mode : "textured",
    ...d?.intensity !== void 0 ? { intensity: Number.isFinite(Number(d.intensity)) ? Math.max(0, Number(d.intensity)) : d.type === "sun_light" ? 2.2 : 2 } : {},
    ...d?.cast_shadow !== void 0 ? { cast_shadow: !!d.cast_shadow } : {},
    ...d?.cone_angle !== void 0 ? { cone_angle: D(Number(d.cone_angle) || 45, 1, 90) } : {},
    ...d?.penumbra !== void 0 ? { penumbra: D(Number(d.penumbra) || 0.25, 0, 1) } : {},
    // Machine-semantic tags and the visible viewport label are additive fields
    // (design spec sections 12-14); drop them entirely when empty so an
    // untouched object serialises byte-identical to before.
    ...d?.tags !== void 0 ? { tags: st(d.tags) } : {},
    ...Pt(d?.annotation) ? { annotation: Pt(d.annotation) } : {},
    // A rigged-character block (rig_profile + FK pose); dropped when absent so
    // a plain model still serialises identically (design spec sections 10, 26).
    ...d?.character ? { character: on(d.character) } : {},
    keyframes: (Array.isArray(d.keyframes) ? d.keyframes : []).map((f) => ({
      frame: Math.max(0, Math.round(Number(f.frame || 0))),
      transform: me(f.transform || d),
      interpolation: Ft.includes(f.interpolation) ? f.interpolation : "ease",
      ...f.tangents && typeof f.tangents == "object" ? { tangents: { ...f.tangents } } : {}
    })).sort((f, m) => f.frame - m.frame)
  })), a.gizmo_mode = ["translate", "rotate", "scale"].includes(a.gizmo_mode) ? a.gizmo_mode : "translate", a.gizmo_space = a.gizmo_space === "local" ? "local" : "world", a.navigation_profile = ["maya", "blender", "simple"].includes(a.navigation_profile) ? a.navigation_profile : "simple", a.spatial_snap_mode = ["none", "grid", "vertex"].includes(a.spatial_snap_mode) ? a.spatial_snap_mode : "none", a.spatial_grid_size = D(Number(a.spatial_grid_size) || 0.5, 0.01, 100), a.ui_density = ["basic", "animation", "advanced"].includes(a.ui_density) ? a.ui_density : "animation", a.select_mode = ["object", "vertex", "edge", "face"].includes(a.select_mode) ? a.select_mode : "object", a.show_grid = a.show_grid !== !1, a.show_camera_paths = a.show_camera_paths !== !1, a.show_camera_gizmos = a.show_camera_gizmos !== !1, a.show_look_at = a.show_look_at !== !1, a.show_helper_axes = a.show_helper_axes !== !1, a.show_gizmo = a.show_gizmo !== !1, a.show_wireframe = !!a.show_wireframe, a.show_vertices = !!a.show_vertices, a.backface_culling = !!a.backface_culling, a.point_density = ["none", "0", "sparse", "balanced", "dense", "ultra"].includes(a.point_density) ? a.point_density : "balanced", a.point_spread = ["all_views", "ground_focus", "dome"].includes(a.point_spread) ? a.point_spread : "all_views", a.point_color = fe(a.point_color, "#cbd5e1"), a.viewport_bg_color = fe(a.viewport_bg_color, "#121212"), a.viewport_bg_image = typeof a.viewport_bg_image == "string" ? a.viewport_bg_image : "", a.viewport_bg_sequence = Array.isArray(a.viewport_bg_sequence) ? a.viewport_bg_sequence.map(String) : [], a.snap_enabled = a.snap_enabled !== !1, a.snap_frames = Math.max(1, Math.round(Number(a.snap_frames) || 1)), a.timecode_mode = ["time", "timecode"].includes(a.timecode_mode) ? a.timecode_mode : "time", a.loop_playback = !!a.loop_playback, a.playback_range = Array.isArray(a.playback_range) && a.playback_range.length === 2 ? [D(Math.round(Number(a.playback_range[0]) || 0), 0, a.duration_frames - 1), D(Math.round(Number(a.playback_range[1]) || a.duration_frames - 1), 0, a.duration_frames - 1)] : null, a.markers = (Array.isArray(a.markers) ? a.markers : []).filter((d) => d && Number.isFinite(Number(d.frame))).map((d, f) => ({ frame: Math.max(0, Math.round(Number(d.frame))), name: String(d.name || `Marker ${f + 1}`).slice(0, 40), color: fe(d.color, "#f2d06b") })), a.preview_layout = ["auto", "1", "2", "4"].includes(String(a.preview_layout)) ? String(a.preview_layout) : "auto", a.outliner_height = Math.round(U(a.outliner_height, j.outlinerHeight.default, j.outlinerHeight.min, j.outlinerHeight.max)), a.preview_width = Math.round(U(a.preview_width, j.previewWidth.default, j.previewWidth.min, j.previewWidth.max)), a.side_width = Math.round(U(a.side_width, j.sideWidth.default, j.sideWidth.min, j.sideWidth.max)), a.left_width = Math.round(U(a.left_width, j.leftWidth.default, j.leftWidth.min, j.leftWidth.max)), a.graph_height = Math.round(U(a.graph_height, j.graphHeight.default, j.graphHeight.min, j.graphHeight.max)), a.assets_height = Math.round(U(a.assets_height, j.assetsHeight.default, j.assetsHeight.min, j.assetsHeight.max)), a.agent_height = Math.round(U(a.agent_height, j.agentHeight.default, j.agentHeight.min, j.agentHeight.max)), a.maximized_camera_id = typeof a.maximized_camera_id == "string" ? a.maximized_camera_id : null, a.safe_areas = !!a.safe_areas, a.resolution_gate = !!a.resolution_gate, a.aspect_ratio = ["auto", "16:9", "4:3", "1:1", "9:16", "2.39:1"].includes(a.aspect_ratio) ? a.aspect_ratio : "auto", a.auto_key = !!a.auto_key, a.playblast_labels = !!a.playblast_labels, a.playblast_resolution = ["viewport", "half", "output", "double"].includes(a.playblast_resolution) ? a.playblast_resolution : "output", a.playblast_quality = ["low", "balanced", "high"].includes(a.playblast_quality) ? a.playblast_quality : "balanced", a.reference_index = Math.max(0, Number(a.reference_index || 0)), a.view_mode = ["camera", "perspective", "iso", "front", "back", "top", "right", "left", "bottom"].includes(a.view_mode) ? a.view_mode : "perspective", a.camera_view_visible = a.camera_view_visible !== !1, a.reconstruction_appearance = ["neutral", "source_texture"].includes(a.reconstruction_appearance) ? a.reconstruction_appearance : "source_texture";
  const c = ze();
  a.editor_views = Object.fromEntries(Object.entries(c).map(([d, f]) => [d, G(a.editor_views?.[d] || f)]));
  const u = un(a, e), p = Do(a);
  return u && pn(p), p;
}
function xe(e, t) {
  const [a, r, o] = (t || [0, 0, 0]).map((l) => l * Math.PI / 180);
  let [n, s, i] = e;
  return [s, i] = [s * Math.cos(a) - i * Math.sin(a), s * Math.sin(a) + i * Math.cos(a)], [n, i] = [n * Math.cos(r) + i * Math.sin(r), -n * Math.sin(r) + i * Math.cos(r)], [n, s] = [n * Math.cos(o) - s * Math.sin(o), n * Math.sin(o) + s * Math.cos(o)], [n, s, i];
}
function Le(e = [0, 0, 0]) {
  const [t, a, r] = e.map((u) => u * Math.PI / 360), o = Math.cos(t), n = Math.sin(t), s = Math.cos(a), i = Math.sin(a), l = Math.cos(r), c = Math.sin(r);
  return [n * s * l + o * i * c, o * i * l - n * s * c, o * s * c + n * i * l, o * s * l - n * i * c];
}
function An(e, t) {
  return [e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1], e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0], e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3], e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2]];
}
function Da(e, [t, a, r, o]) {
  const [n, s, i] = e, l = o * n + a * i - r * s, c = o * s + r * n - t * i, u = o * i + t * s - a * n, p = -t * n - a * s - r * i;
  return [l * o - p * t - c * r + u * a, c * o - p * a - u * t + l * r, u * o - p * r - l * a + c * t];
}
function Tn([e, t, a, r]) {
  const o = 1 - 2 * (t * t + a * a), n = 2 * (e * t - a * r), s = 2 * (e * a + t * r), i = 1 - 2 * (e * e + a * a), l = 2 * (t * a - e * r), c = 2 * (t * a + e * r), u = 1 - 2 * (e * e + t * t), p = Math.asin(Math.max(-1, Math.min(1, s))), [d, f] = Math.abs(s) < 0.9999999 ? [Math.atan2(-l, u), Math.atan2(-n, o)] : [Math.atan2(c, i), 0];
  return [d, p, f].map((m) => m * 180 / Math.PI);
}
function Ea(e, t) {
  const a = t.quaternion || Le(t.rotation), r = An(a, e.quaternion || Le(e.rotation));
  return { position: x(Da(e.position.map((o, n) => o * t.size[n]), a), t.position), rotation: Tn(r), quaternion: r, size: e.size.map((o, n) => o * t.size[n]) };
}
function Dn(e, t) {
  const a = new Map(e.map((o) => [o.id, o])), r = (o, n = /* @__PURE__ */ new Set()) => {
    const s = { ...me(o), quaternion: Le(o.rotation) };
    if (!o?.id || n.has(o.id)) return s;
    const i = o.parent_id ? a.get(o.parent_id) : null;
    if (!i) return s;
    const l = new Set(n);
    return l.add(o.id), Ea(s, r(i, l));
  };
  return r(t);
}
function wt(e, t, a, r = /* @__PURE__ */ new Set()) {
  const o = Ue(t, a);
  if (!t?.id || r.has(t.id)) return o;
  const n = new Set(r);
  n.add(t.id);
  const s = t.parent_id ? e.find((l) => l.id === t.parent_id) : null;
  if (!s) return o;
  const i = wt(e, s, a, n);
  return Ea(o, i);
}
const Bt = ["speed", "angular_speed", "acceleration", "jerk"], et = ["ok", "warn", "over"], Ia = 0.8, En = [0, 1.5, 0];
function Kt(e, t) {
  const a = [0];
  for (let r = 1; r < e.length; r++) a.push(Math.abs(e[r] - e[r - 1]) * t);
  return a;
}
function In(e, t) {
  const a = [0];
  for (let r = 1; r < e.length; r++) {
    const o = e[r - 1].position, n = e[r].position;
    a.push(Math.sqrt((n[0] - o[0]) ** 2 + (n[1] - o[1]) ** 2 + (n[2] - o[2]) ** 2) * t);
  }
  return a;
}
function jn(e, t) {
  const a = [0];
  for (let r = 1; r < e.length; r++) {
    const o = q(e[r - 1]), n = q(e[r]), s = ["right", "up", "forward"].reduce(
      (l, c) => l + o[c][0] * n[c][0] + o[c][1] * n[c][1] + o[c][2] * n[c][2],
      0
    ), i = Math.max(-1, Math.min(1, (s - 1) * 0.5));
    a.push(Math.acos(i) * 180 / Math.PI * t);
  }
  return a;
}
function Pn(e, t = null) {
  if (t) return t.map(Number);
  const a = (e.objects || []).find((r) => r?.id === "subject");
  return Array.isArray(a?.position) ? a.position.slice(0, 3).map(Number) : [...En];
}
function On(e, t, a, r) {
  return e.map((o) => {
    const n = F(t, o, a, r);
    return !!(n && n[0] >= 0 && n[0] < a && n[1] >= 0 && n[1] < r);
  });
}
function Gt(e, t) {
  return t == null || t <= 0 ? "ok" : e > t ? "over" : e > t * Ia ? "warn" : "ok";
}
function qt(e) {
  for (let t = et.length - 1; t >= 0; t--) if (e.includes(et[t])) return et[t];
  return "ok";
}
function Nn(e, t) {
  return e.length === t.length && e.every((a, r) => a === t[r]);
}
function Rn(e, t) {
  const a = [];
  for (let r = 0; r < e.length; r++) {
    const o = [...t[r]].sort(), n = a[a.length - 1];
    if (n && n.grade === e[r] && Nn(n.metrics, o)) {
      n.end = r;
      continue;
    }
    a.push({ start: r, end: r, grade: e[r], metrics: o });
  }
  return a;
}
function ja(e, t = {}, a = null, r = "generic") {
  const o = Math.max(1, Number(e.fps) || 24), n = Math.max(1, Number(e.duration_frames) || 1), s = Math.max(1, Number(e.width) || 1280), i = Math.max(1, Number(e.height) || 720), l = [];
  for (let g = 0; g < n; g++) l.push(de(e, g, e.objects));
  const c = In(l, o), u = jn(l, o), p = Kt(c, o), d = Kt(p, o), f = { speed: c, angular_speed: u, acceleration: p, jerk: d }, m = Pn(e, a), h = On(l, m, s, i), w = l.map((g) => g.fov), v = t.allow_framing_loss === !0, b = [], y = [];
  for (let g = 0; g < n; g++) {
    const k = [], I = [];
    for (const K of Bt) {
      const L = Gt(f[K][g], t[`max_${K}`]);
      k.push(L), L !== "ok" && I.push(K);
    }
    !h[g] && !v && (k.push("over"), I.push("framing_loss")), b.push(qt(k)), y.push(I);
  }
  const C = h.filter((g) => !g).length, S = {
    profile: r,
    warn_ratio: Ia,
    limits: t,
    subject: m,
    duration_frames: n,
    fps: o,
    max_speed: Math.max(...c),
    max_angular_speed: Math.max(...u),
    max_acceleration: Math.max(...p),
    max_jerk: Math.max(...d),
    max_fov_change: Math.max(...w) - Math.min(...w),
    framing_loss_frames: C,
    series: f,
    framing: h,
    frame_grades: b,
    segments: Rn(b, y),
    violations: []
  };
  for (const g of [...Bt, "fov_drift"]) {
    const k = g === "fov_drift" ? "max_fov_change" : `max_${g}`, I = t[k];
    I != null && S[k] > Number(I) && S.violations.push({ metric: k, value: S[k], recommended_max: Number(I) });
  }
  C && !v && S.violations.push({ metric: "framing_loss_frames", value: C, recommended_max: 0 });
  const A = Gt(S.max_fov_change, t.max_fov_change);
  return S.track_grades = { fov_drift: A }, S.grade = qt([...b, A]), S.trajectory_valid = S.violations.length === 0, S.ok = S.trajectory_valid, S;
}
function zn(e) {
  return e.segments.filter((t) => t.grade !== "ok").sort((t, a) => (a.grade === "over") - (t.grade === "over") || a.end - a.start - (t.end - t.start));
}
function lt(e, t) {
  const a = Math.max(1, e.state.duration_frames - 1), r = D(Number(e.timelineZoom) || 1, 0.1, 50), o = Number(e.timelinePan) || 0, n = a / r;
  return (t - o) / Math.max(1e-6, n) * 100;
}
function Pa(e, t, a) {
  const r = a.getBoundingClientRect(), o = Math.max(1, e.state.duration_frames - 1), n = D(Number(e.timelineZoom) || 1, 0.1, 50), s = Number(e.timelinePan) || 0, i = o / n, l = (t.clientX - r.left) / Math.max(1, r.width);
  return D(Math.round(s + l * i), 0, o);
}
function Rl(e, t) {
  t.preventDefault(), t.stopPropagation();
  const a = Math.max(1, e.state.duration_frames - 1), r = t.deltaY < 0 ? 1.18 : 0.85;
  if (t.shiftKey)
    e.timelinePan = D((Number(e.timelinePan) || 0) + (t.deltaY > 0 ? 4 : -4), -a * 0.5, a);
  else {
    const n = t.currentTarget.getBoundingClientRect(), s = (t.clientX - n.left) / Math.max(1, n.width), i = D(Number(e.timelineZoom) || 1, 0.2, 30), l = D(i * r, 0.2, 30), c = a / i, u = a / l, p = (Number(e.timelinePan) || 0) + s * c;
    e.timelinePan = D(p - s * u, -a * 0.5, a), e.timelineZoom = l;
  }
  e.refreshKeys(), e.setStatus(_("Timeline zoom: {value1}%", { value1: (e.timelineZoom * 100).toFixed(0) }));
}
function zl(e) {
  e.timelineZoom = 1, e.timelinePan = 0, e.refreshKeys(), e.setStatus(_("Timeline view fitted"));
}
function Ll(e, t) {
  if (t.target.closest?.(".key")) return;
  t.preventDefault(), t.stopPropagation(), e.exitKeyEdit(!0);
  const a = t.currentTarget;
  if (a.focus({ preventScroll: !0 }), a.setPointerCapture?.(t.pointerId), t.button === 1 || t.altKey || t.button === 2) {
    e.timelinePanDrag = {
      startX: t.clientX,
      origPan: Number(e.timelinePan) || 0,
      pointerId: t.pointerId
    };
    return;
  }
  if (t.shiftKey) {
    const r = a.getBoundingClientRect();
    e.boxSelect = { box: a, pointerId: t.pointerId, startX: t.clientX - r.left, currentX: t.clientX - r.left };
    return;
  }
  e.selectedKeyFrames = null, e.timelineDrag = { box: a, pointerId: t.pointerId }, e.setFrame(Pa(e, t, a));
}
function Fl(e, t) {
  if (e.timelinePanDrag && t.pointerId === e.timelinePanDrag.pointerId) {
    t.preventDefault(), t.stopPropagation();
    const a = t.clientX - e.timelinePanDrag.startX, r = e.timelineDrag?.box || e.root.querySelector('[data-role="dope-tracks"]'), n = Math.max(1, e.state.duration_frames - 1) / (Number(e.timelineZoom) || 1);
    e.timelinePan = e.timelinePanDrag.origPan - a / Math.max(1, r.clientWidth) * n, e.refreshKeys();
    return;
  }
  if (e.boxSelect && t.pointerId === e.boxSelect.pointerId) {
    t.preventDefault(), t.stopPropagation();
    const a = e.boxSelect.box.getBoundingClientRect();
    e.boxSelect.currentX = t.clientX - a.left;
    let r = e.boxSelect.overlay;
    r || (r = document.createElement("div"), r.className = "box-select", e.boxSelect.box.appendChild(r), e.boxSelect.overlay = r);
    const o = Math.min(e.boxSelect.startX, e.boxSelect.currentX);
    r.style.left = `${o}px`, r.style.width = `${Math.abs(e.boxSelect.currentX - e.boxSelect.startX)}px`, r.style.top = "0", r.style.bottom = "0";
    return;
  }
  !e.timelineDrag || t.pointerId !== e.timelineDrag.pointerId || (t.preventDefault(), t.stopPropagation(), e.setFrame(Pa(e, t, e.timelineDrag.box), !1, !1));
}
function Vl(e, t) {
  if (e.timelinePanDrag && t.pointerId === e.timelinePanDrag.pointerId) {
    e.timelinePanDrag = null;
    return;
  }
  if (e.boxSelect && t.pointerId === e.boxSelect.pointerId) {
    t.preventDefault(), t.stopPropagation();
    const a = e.boxSelect.box.getBoundingClientRect(), r = Math.max(1, e.state.duration_frames - 1), o = D(Number(e.timelineZoom) || 1, 0.1, 50), n = Number(e.timelinePan) || 0, s = r / o, i = (p) => D(n + p / Math.max(1, a.width) * s, 0, r), l = Math.min(i(e.boxSelect.startX), i(e.boxSelect.currentX)), c = Math.max(i(e.boxSelect.startX), i(e.boxSelect.currentX));
    e.boxSelect.overlay?.remove(), e.boxSelect = null;
    const u = e.timelineKeyframes().filter((p) => p.frame >= l && p.frame <= c).map((p) => p.frame);
    u.length && (e.selectedKeyFrames = new Set(u), e.selectedKeyFrame = u[0], e.updateKeyVisualState(), e.refreshKeyEditor(), e.setStatus(_("{value1} keys selected", { value1: u.length })));
    return;
  }
  !e.timelineDrag || t.pointerId !== e.timelineDrag.pointerId || (t.preventDefault(), t.stopPropagation(), e.timelineDrag.box.hasPointerCapture?.(t.pointerId) && e.timelineDrag.box.releasePointerCapture(t.pointerId), e.timelineDrag = null, e.refreshKeys());
}
const Ln = 4;
function Fn(e, t) {
  const a = e.keyDrag;
  if (!a) return;
  if (!a.engaged) {
    if (Math.hypot(t.clientX - (a.startClientX ?? t.clientX), t.clientY - (a.startClientY ?? t.clientY)) < Ln) return;
    a.engaged = !0, e.suppressKeyClick = !0;
  }
  a.historyCheckpointed || (e.checkpoint?.("Move keyframe"), a.historyCheckpointed = !0);
  const r = a.box.getBoundingClientRect(), o = Math.max(1, e.state.duration_frames - 1), n = D(Number(e.timelineZoom) || 1, 0.1, 50), s = Number(e.timelinePan) || 0, i = o / n;
  let l = Math.round(D(s + (t.clientX - r.left) / Math.max(1, r.width) * i, 0, o));
  l = e.snapFrame(l);
  const c = l - a.startPointerFrame;
  let u = a.badge;
  u || (u = document.createElement("div"), u.className = "floating-retime-badge", a.box.appendChild(u), a.badge = u);
  const p = lt(e, l);
  if (u.style.left = `${p}%`, u.textContent = a.isDuplicate ? `+Copy F${l}` : `F${l}${c !== 0 ? ` (${c > 0 ? "+" : ""}${c})` : ""}`, a.moving && a.moving.length > 1) {
    if (c === a.lastDelta) return;
    a.lastDelta = c;
    const d = e.timelineKeyframes(), f = new Set(a.moving.map((b) => b.key)), m = d.filter((b) => !f.has(b)).map((b) => b.frame), h = Math.max(0, e.state.duration_frames - 1);
    let w = 0;
    if (c > 0) {
      let b = 1 / 0;
      for (const y of a.moving) {
        b = Math.min(b, h - y.startFrame);
        for (const C of m)
          C > y.startFrame && (b = Math.min(b, C - 1 - y.startFrame));
      }
      w = Math.max(0, Math.min(c, b));
    } else if (c < 0) {
      let b = 1 / 0;
      for (const y of a.moving) {
        b = Math.min(b, y.startFrame - 0);
        for (const C of m)
          C < y.startFrame && (b = Math.min(b, y.startFrame - (C + 1)));
      }
      w = Math.min(0, Math.max(c, -Math.max(0, b)));
    }
    const v = a.moving.map((b) => b.startFrame + w);
    a.moving.forEach((b, y) => {
      b.key.frame = v[y];
    }), d.sort((b, y) => b.frame - y.frame), e.selectedKeyFrames = new Set(v), e.selectedKeyFrame = a.key.frame, e.editingKeyFrame = a.key.frame, e.scheduleSerialize(), e.setFrame(a.key.frame, !1, !0);
    return;
  }
  l !== a.key.frame && (e.editingKeyFrame = a.key.frame, e.retimeSelectedKey(l, !0, { checkpoint: !1 }));
}
function Vn(e, t) {
  const a = e.camera?.position || [0, 0, 0], r = t.camera?.position || [0, 0, 0];
  return Math.sqrt((r[0] - a[0]) ** 2 + (r[1] - a[1]) ** 2 + (r[2] - a[2]) ** 2);
}
function Fe(e) {
  return (e || []).map((t) => ({
    ...t,
    camera: { ...t.camera || {}, position: [...t.camera?.position || []], target: [...t.camera?.target || []] }
  }));
}
function Bn(e, t) {
  const a = Fe(e);
  if (a.length < 3 || t < 2) return a;
  const r = [0];
  for (let l = 1; l < a.length; l++)
    r.push(r[l - 1] + Vn(a[l - 1], a[l]));
  const o = r[r.length - 1];
  if (o <= 1e-9) return a;
  const n = a[0].frame ?? 0, s = (a[a.length - 1].frame ?? t) - n;
  if (s <= 0) return a;
  let i = n;
  for (let l = 1; l < a.length - 1; l++) {
    const c = n + Math.round(s * (r[l] / o));
    a[l].frame = Math.min(t - 1, Math.max(i + 1, c)), i = a[l].frame;
  }
  return a;
}
function Oa(e, t) {
  return t.some((a) => e >= a.start && e <= a.end);
}
function Na(e, t, a = 0.6) {
  const r = Fe(e), o = Math.min(1, Math.max(0, Number(a) || 0));
  if (!o || r.length < 3 || !t?.length) return r;
  const n = Fe(r);
  for (let s = 1; s < r.length - 1; s++)
    if (Oa(r[s].frame ?? 0, t))
      for (const i of ["position", "target"]) {
        const l = [r[s - 1], r[s], r[s + 1]].map((p) => p.camera?.[i]).filter((p) => Array.isArray(p) && p.length >= 3), c = r[s].camera?.[i];
        if (l.length < 3 || !Array.isArray(c)) continue;
        const u = [0, 1, 2].map((p) => l.reduce((d, f) => d + Number(f[p] || 0), 0) / l.length);
        n[s].camera[i] = c.map((p, d) => Number(p) + (u[d] - Number(p)) * o);
      }
  return n;
}
function Kn(e, t, a) {
  const r = Fe(e);
  if (!t?.length || !Array.isArray(a)) return r;
  const o = a.slice(0, 3).map(Number);
  for (const n of r)
    Oa(n.frame ?? 0, t) && (n.camera.target = [...o]);
  return r;
}
function Gn(e, t) {
  return e.segments.filter((a) => a.grade !== "ok" && a.metrics.includes(t)).map((a) => ({ start: a.start, end: a.end }));
}
function qn(e) {
  return e.segments.filter((t) => t.grade !== "ok").map((t) => ({ start: t.start, end: t.end }));
}
function $e(e) {
  return {
    speed: _("Travel speed"),
    angular_speed: _("Rotation speed"),
    acceleration: _("Acceleration"),
    jerk: _("Jerk"),
    framing_loss: _("Subject out of frame"),
    fov_drift: _("FOV change")
  }[e] || e;
}
function Hn(e) {
  return {
    ok: _("Within limits"),
    warn: _("Near the limit"),
    over: _("Over the limit")
  }[e] || e;
}
let Te = null, ct = null;
function Wn(e) {
  ct = e;
}
async function Bl() {
  if (Te) return Te;
  try {
    if (!ct) return null;
    const e = await ct.fetchApi("/majoor/omnicam/motion_profiles");
    return e.ok ? (Te = await e.json(), Te) : null;
  } catch {
    return null;
  }
}
function Un(e) {
  return e.root.querySelector('[data-role="health-profile"]')?.value || e.state?.health_profile || "generic";
}
function $n(e, t) {
  const a = e.motionProfiles?.profiles?.find((r) => r.id === t);
  return a ? a.limits : null;
}
function ue(e) {
  const t = Un(e), a = $n(e, t);
  return a ? ja(e.state, a, null, t) : null;
}
function Ht(e) {
  return Number(e).toFixed(Math.abs(e) >= 100 ? 0 : 1);
}
function Xn(e) {
  if (!e || !e.limits) return { score: 100, letter: "A" };
  const t = [
    { val: e.max_speed, limit: e.limits.max_speed },
    { val: e.max_angular_speed, limit: e.limits.max_angular_speed },
    { val: e.max_acceleration, limit: e.limits.max_acceleration },
    { val: e.max_jerk, limit: e.limits.max_jerk },
    { val: e.max_fov_change, limit: e.limits.max_fov_change }
  ].filter((n) => n.limit && n.limit > 0);
  if (!t.length) return { score: 100, letter: "A" };
  let a = 0;
  for (const { val: n, limit: s } of t) {
    const i = (n || 0) / s;
    let l = 100;
    i <= 0.75 ? l = 100 : i <= 1 ? l = 100 - (i - 0.75) / 0.25 * 20 : i <= 1.5 ? l = 80 - (i - 1) / 0.5 * 40 : l = Math.max(0, 40 - (i - 1.5) * 40), a += l;
  }
  let r = Math.round(a / t.length);
  if (e.framing_loss_frames) {
    const n = Math.min(50, Math.round(e.framing_loss_frames / Math.max(1, e.duration_frames || 100) * 100));
    r = Math.max(0, r - n);
  }
  let o = "A";
  return r < 50 ? o = "D" : r < 75 ? o = "C" : r < 90 && (o = "B"), { score: r, letter: o };
}
function he(e, t, a, r) {
  const o = a == null ? _("no limit") : `${Ht(t)} / ${Ht(a)}`, n = a != null && a > 0, s = n ? Math.min(100, Math.round(t / a * 100)) : 0, i = r === "over" ? "var(--oc-danger)" : r === "warn" ? "var(--oc-warn)" : "var(--oc-ok)";
  return `
    <div class="oc-health-metric" data-grade="${r}">
      <div class="oc-health-metric-row">
        <span class="oc-health-dot"></span>
        <span class="oc-health-metric-name">${$e(e)}</span>
        <span class="oc-health-metric-value">${o}</span>
      </div>
      ${n ? `
      <div class="oc-health-bar-track">
        <div class="oc-health-bar-fill" style="width:${s}%;background:${i}"></div>
      </div>` : ""}
    </div>`;
}
function De(e, t, a) {
  return t == null || t <= 0 ? "ok" : e > t ? "over" : e > t * a ? "warn" : "ok";
}
function Yn(e) {
  const t = zn(e);
  return t.length ? t.slice(0, 6).map((a) => {
    const r = a.metrics.map((n) => $e(n)).join(", "), o = a.start === a.end ? _("Frame {frame}").replace("{frame}", String(a.start)) : _("Frames {start}-{end}").replace("{start}", String(a.start)).replace("{end}", String(a.end));
    return `
      <div class="oc-health-zone-row" style="display:flex;align-items:center;gap:4px">
        <button type="button" class="oc-health-zone" data-grade="${a.grade}" data-zone-start="${a.start}"
                title="${_("Jump the playhead to this zone")}">
          <span class="oc-health-dot"></span><span class="oc-health-zone-range">${o}</span>
          <span class="oc-health-zone-reason">${r}</span>
        </button>
        <button type="button" class="icon-button oc-zone-smooth-btn" data-act="health-smooth-zone"
                data-zone-start="${a.start}" data-zone-end="${a.end}"
                title="${_("Smooth keys in this zone only")}" style="flex:0 0 24px;height:24px;padding:0">
          <i class="pi pi-chart-line" style="font-size:10px"></i>
        </button>
      </div>`;
  }).join("") : `<div class="oc-health-empty">${_("No problem zone on this shot.")}</div>`;
}
function Zn(e) {
  const t = e.root.querySelector('[data-role="health-body"]'), a = e.root.querySelector('[data-role="health-badge"]'), r = e.root.querySelector('[data-role="health-score-badge"]');
  if (!t || !a) return;
  if (!e.motionProfiles) {
    a.className = "oc-health-badge", a.textContent = _("Unavailable"), r && (r.textContent = "--"), t.innerHTML = `<div class="oc-health-empty">${_("Could not load the recommended limits from the OmniCam server. The panel will not guess a threshold.")}</div>`;
    return;
  }
  const o = ue(e);
  if (!o) return;
  e.healthReport = o;
  const { warn_ratio: n } = o;
  if (a.className = `oc-health-badge ${o.grade}`, a.textContent = Hn(o.grade), r) {
    const { score: l, letter: c } = Xn(o);
    r.textContent = `${l}% (${c})`, r.className = `oc-health-score-badge grade-${c.toLowerCase()}`;
  }
  const s = [
    he(
      "speed",
      o.max_speed,
      o.limits.max_speed,
      De(o.max_speed, o.limits.max_speed, n)
    ),
    he(
      "angular_speed",
      o.max_angular_speed,
      o.limits.max_angular_speed,
      De(o.max_angular_speed, o.limits.max_angular_speed, n)
    ),
    he(
      "acceleration",
      o.max_acceleration,
      o.limits.max_acceleration,
      De(o.max_acceleration, o.limits.max_acceleration, n)
    ),
    he(
      "jerk",
      o.max_jerk,
      o.limits.max_jerk,
      De(o.max_jerk, o.limits.max_jerk, n)
    ),
    he("fov_drift", o.max_fov_change, o.limits.max_fov_change, o.track_grades.fov_drift)
  ].join(""), i = o.framing_loss_frames ? `<div class="oc-health-metric" data-grade="over">
         <div class="oc-health-metric-row">
           <span class="oc-health-dot"></span>
           <span class="oc-health-metric-name">${$e("framing_loss")}</span>
           <span class="oc-health-metric-value">${_("{count} frames").replace("{count}", String(o.framing_loss_frames))}</span>
         </div>
       </div>` : "";
  t.innerHTML = `
    <div class="oc-health-metrics">${s}${i}</div>
    <div class="oc-section">${_("Problem zones")}</div>
    <div class="oc-health-zones" data-role="health-zones">${Yn(o)}</div>
    <div class="oc-card-actions oc-health-actions">
      <button data-act="health-slow" title="${_("Respace the keys so the shot travels at a constant speed")}"><i class="pi pi-clock"></i> ${_("Slow to limits")}</button>
      <button data-act="health-smooth" title="${_("Blend the keys inside the flagged zones only")}"><i class="pi pi-chart-line"></i> ${_("Smooth flagged")}</button>
      <button data-act="health-recenter" title="${_("Aim the keys of the flagged zones back at the subject")}"><i class="pi pi-crosshairs"></i> ${_("Recenter subject")}</button>
      <button data-act="health-timing" title="${_("Open the Graph Editor on camera timing weights")}"><i class="pi pi-sliders-h"></i> ${_("Inspect Timing")}</button>
    </div>
    <p class="oc-health-note">${_("A valid trajectory stays inside the limits recommended for this model. It is not a guarantee about the generated video.")}</p>`;
}
function Kl(e, t) {
  if (!t || !e.motionProfiles) return;
  const a = ue(e);
  if (a) {
    e.healthReport = a;
    for (const r of a.segments) {
      if (r.grade === "ok") continue;
      const o = lt(e, r.start), n = lt(e, r.end + 1);
      if (n < -5 || o > 105) continue;
      const s = document.createElement("div");
      s.className = "oc-health-band", s.dataset.grade = r.grade, s.style.left = `${o}%`, s.style.width = `${Math.max(0.4, n - o)}%`, s.title = r.metrics.map((i) => $e(i)).join(", "), t.appendChild(s);
    }
  }
}
function Me(e, t, a, r) {
  const o = e.activeCameraTrack();
  o && (e.checkpoint(a), o.keyframes = t, e.state.keyframes = t, e.syncActiveCameraTrack(), e.refreshKeys(), e.setFrame(e.frame, !1, !1), e.setStatus(r), Zn(e));
}
function Gl(e) {
  const t = ue(e);
  if (!t) return;
  const a = t.limits.max_speed;
  if (!a) {
    e.setStatus(_("This profile sets no speed limit."));
    return;
  }
  const r = Math.max(1, e.state.duration_frames - 1), o = Bn(e.state.keyframes, r), n = ja({ ...e.state, keyframes: o }, t.limits, null, t.profile);
  if (n.max_speed <= a) {
    Me(e, o, "Slow to limits", _("Speed flattened; the shot keeps its length."));
    return;
  }
  const s = n.max_speed / a * (e.state.duration_frames / Math.max(1, e.state.fps));
  Me(e, o, "Slow to limits", _("Speed flattened, still over: this path needs about {seconds}s to fit the limit.").replace("{seconds}", s.toFixed(1)));
}
function ql(e) {
  const t = ue(e);
  if (!t) return;
  const a = qn(t);
  if (!a.length) {
    e.setStatus(_("Nothing is flagged on this shot."));
    return;
  }
  const r = Na(e.state.keyframes, a, 0.6);
  Me(
    e,
    r,
    "Smooth flagged zones",
    _("Smoothed {count} flagged zone(s).").replace("{count}", String(a.length))
  );
}
function Hl(e) {
  const t = ue(e);
  if (!t) return;
  const a = Gn(t, "framing_loss");
  if (!a.length) {
    e.setStatus(_("The subject stays in frame on this shot."));
    return;
  }
  const r = Kn(e.state.keyframes, a, t.subject);
  Me(
    e,
    r,
    "Recenter subject",
    _("Recentred {count} zone(s) on the subject.").replace("{count}", String(a.length))
  );
}
function Wl(e, t, a) {
  if (!ue(e)) return;
  const o = Na(e.state.keyframes, [{ start: t, end: a }], 0.6);
  Me(
    e,
    o,
    "Smooth zone",
    _("Smoothed zone ({start}-{end}).").replace("{start}", String(t)).replace("{end}", String(a))
  );
}
const Qn = {
  "3D assets": "Objets 3D",
  "3D preview of the reconstructed scene": "Aperçu 3D de la scène reconstruite",
  "Frame the reconstructed scene": "Cadrer la scène reconstruite",
  "Boxes only": "Boîtes seules",
  "Add props": "Ajouter des objets",
  "Replace boxes": "Remplacer les boîtes",
  "Swap fitted boxes for GLB props from the asset library": "Remplace les boîtes ajustées par des objets GLB de la bibliothèque",
  "Add static screen anchor": "Ajouter une ancre écran fixe",
  "Balanced camera field": "Champ caméra équilibré",
  Binding: "Liaison",
  "Camera Motion Field": "Champ de mouvement caméra",
  "Camera field presets": "Préréglages de champ caméra",
  "Cancel (Esc)": "Annuler (Échap)",
  "Create Motion": "Créer un mouvement",
  "Delete motion layer": "Supprimer le calque de mouvement",
  Depth: "Profondeur",
  "Depth layers camera field": "Champ caméra par plans de profondeur",
  "Draw motion track": "Dessiner un motion track",
  "Draw Path": "Tracer une trajectoire",
  "Draw movement onscreen": "Dessiner le mouvement à l’écran",
  "Drawing motion": "Tracé du mouvement",
  "Enable or disable motion layer": "Activer ou désactiver le calque de mouvement",
  "Erase motion track": "Effacer un motion track",
  "Fit to Playback Range": "Caler sur la plage de lecture",
  "Fixed screen position": "Position écran fixe",
  "Follow a scene object": "Suivre un objet de la scène",
  Foreground: "Premier plan",
  "Foreground camera field": "Champ caméra premier plan",
  "Ground parallax camera field": "Champ caméra parallaxe au sol",
  "Model Compatibility": "Compatibilité des modèles",
  "Motion Tracks are consumed by screen-track profiles. Generic video does not use them directly.": "Les motion tracks sont utilisés par les profils screen-track. La vidéo générique ne les utilise pas directement.",
  "Motion Tracks are experimental and may change before a stable release.": "Les motion tracks sont expérimentaux et peuvent changer avant une version stable.",
  "Motion interpolation": "Interpolation du mouvement",
  "Motion paths appear here in screen space.": "Les trajectoires de mouvement apparaissent ici en espace écran.",
  "Motion paths in screen space. Click a path to select it.": "Trajectoires de mouvement en espace écran. Cliquez sur une trajectoire pour la sélectionner.",
  "Motion key visibility": "Visibilité des clés de mouvement",
  "Motion track timeline": "Timeline des motion tracks",
  "Motion track tools": "Outils motion track",
  "No motion tracks yet. Control subject movement independently from the camera.": "Aucun motion track pour l’instant. Contrôlez le mouvement du sujet indépendamment de la caméra.",
  "Not visible on the first frame — ATI, Wan Track and LTX Motion drop tracks hidden at frame 0. Move the point into frame at frame 0 or switch to Screen Anchor.": "Non visible sur la première image — ATI, Wan Track et LTX Motion suppriment les tracks masqués à l’image 0. Ramenez le point dans le cadre à l’image 0 ou passez en Ancre écran.",
  "Path Preview": "Aperçu de la trajectoire",
  "Project selected object or world point": "Projeter l’objet sélectionné ou un point monde",
  "Remap keys onto the current playback range": "Recaler les clés sur la plage de lecture actuelle",
  Screen: "Écran",
  "Screen Anchor": "Ancre écran",
  "Select motion track": "Sélectionner un motion track",
  "Selected Track": "Piste sélectionnée",
  "Subject camera field": "Champ caméra sujet",
  Timing: "Minutage",
  "Track Object": "Suivre un objet",
  "Track a fixed 3D point": "Suivre un point 3D fixe",
  Tracks: "Pistes",
  "Unsaved changes": "Modifications non enregistrées",
  Visible: "Visible",
  "1 optional adapter issue": "1 problème d’adaptateur optionnel",
  "1 key": "1 clé",
  "2D Radar Mini-Map": "Mini-carte radar 2D",
  "Active playblast camera": "Caméra de playblast active",
  "Core ready": "Cœur prêt",
  "Add a second camera, then Auto-split to cut between them.": "Ajoutez une deuxième caméra, puis découpez automatiquement pour couper entre elles.",
  "Add Camera": "Ajouter une caméra",
  "Add Media Card": "Ajouter une carte média",
  "Add object (+)": "Ajouter un objet (+)",
  "Add object": "Ajouter un objet",
  Pyramide: "Pyramide",
  "Sun light": "Lumière du soleil",
  "Point light": "Lumière ponctuelle",
  "Spot light": "Spot lumineux",
  Lights: "Lumières",
  Assets: "Ressources",
  Light: "Lumière",
  "Light Color": "Couleur de la lumière",
  Intensity: "Intensité",
  Shadow: "Ombre",
  "Spot Cone": "Cône du spot",
  Angle: "Angle",
  Soft: "Adoucissement",
  Card: "Carte",
  Cylinder: "Cylindre",
  Advanced: "Avancé",
  "Aim Bone": "Os de visée",
  "Aim at a bone inside the tracked rig instead of its origin": "Viser un os du rig suivi plutôt que son origine",
  "Aim at Target Subject": "Viser le sujet cible",
  "Aim baked on bone {bone} ({count} keys)": "Visée bakée sur l'os {bone} ({count} clés)",
  "Aiming at bone {bone}": "Visée sur l'os {bone}",
  "Aiming at the whole object": "Visée sur l'objet entier",
  Aligned: "Alignées",
  All: "Tout",
  "All Views (Full 3D)": "Toutes les vues (3D complète)",
  "Animated cameras": "Caméras animées",
  Animation: "Animation",
  "Animation clip": "Clip d'animation",
  "Aspect Ratio": "Rapport d'image",
  "At least one camera is required": "Au moins une caméra est requise",
  Auto: "Auto",
  "Auto-split shots": "Découper automatiquement",
  "Auto strip": "Bande auto",
  "Auto-Key: Records moves live while scrubbing/navigating": "Auto-Key : enregistre les mouvements en direct pendant le scrub / la navigation",
  "Automatic smooth tangents": "Tangentes lissées automatiques",
  "BG Color": "Couleur de fond",
  "BG Image": "Image de fond",
  "BG Sequence": "Séquence de fond",
  "Background colour reset": "Couleur de fond réinitialisée",
  "Back View": "Vue arrière",
  Bake: "Baker",
  "Bake Per Frame": "Baker image par image",
  Balanced: "Équilibré",
  "Balanced (800)": "Équilibré (800)",
  Basic: "Basique",
  Bezier: "Bézier",
  Back: "Rebond (Back)",
  Clamped: "Contrainte (Clamped)",
  Cubic: "Cubique",
  Expo: "Exponentielle",
  Quintic: "Quintique",
  Sine: "Sinusoïdale",
  "Blocking Scene Sets (Parallax / Occlusion)": "Décors de blocking (parallaxe / occlusion)",
  "Bottom View": "Vue de dessous",
  "Burn-in Data": "Données de burn-in",
  "CAMERA PREVIEW": "APERÇU CAMÉRA",
  Camera: "Caméra",
  "Cut trimmed": "Coupe ajustée",
  "Clear edit": "Effacer le montage",
  "Cut the current shot in two at the playhead": "Couper le plan courant en deux à la tête de lecture",
  "Cut the timeline into shots, one camera per range": "Découper la timeline en plans, une caméra par plage",
  "Camera Color": "Couleur de la caméra",
  "Camera Gizmos (body / frustum)": "Gizmos caméra (corps / frustum)",
  "Camera Paths": "Chemins caméra",
  "Camera View": "Vue caméra",
  "Camera selected": "Caméra sélectionnée",
  "Camera keyframe timeline": "Timeline des clés caméra",
  "Camera name": "Nom de la caméra",
  "Camera reset": "Caméra réinitialisée",
  Cameras: "Caméras",
  "Card fit": "Ajustement de la carte",
  "Card loaded locally; backend upload failed": "Carte chargée en local ; l'envoi au backend a échoué",
  Checker: "Damier",
  "Choose the animated channels displayed in the graph": "Choisir les canaux animés affichés dans le graphe",
  "Clear Background": "Effacer le fond",
  "Clear Caches & Clean": "Vider les caches et nettoyer",
  "Clear Playback Range": "Effacer la plage de lecture",
  "Clear WebGL textures, temporary files and memory caches": "Libérer les textures WebGL, les fichiers temporaires et les caches mémoire",
  "Click to select & activate this camera": "Cliquer pour sélectionner et activer cette caméra",
  "Click to select · Double-click to toggle visibility · Right-click for actions": "Clic pour sélectionner · Double-clic pour la visibilité · Clic droit pour les actions",
  "Click to toggle Time / Timecode": "Cliquer pour basculer Temps / Timecode",
  "Compose a frame, press I, scrub, move the camera and press I again. Space previews the move; Playblast records the neutral motion reference.": "Composez un cadre, appuyez sur I, scrubez, déplacez la caméra puis appuyez de nouveau sur I. Espace prévisualise le mouvement ; Playblast enregistre la référence de mouvement neutre.",
  "Composition Guides & Mini-Map": "Repères de composition et mini-carte",
  "Copy Keyframe (Ctrl+C)": "Copier la clé (Ctrl+C)",
  "Copy a keyframe first": "Copiez d'abord une clé",
  Corridor: "Couloir",
  Crash: "Crash",
  "Create camera from current view": "Créer une caméra depuis la vue courante",
  Cube: "Cube",
  "Currently selected for editing": "Actuellement sélectionné pour l'édition",
  "Curve view fitted": "Vue des courbes cadrée",
  "Delete Selected Keyframe (Del / Backspace)": "Supprimer la clé sélectionnée (Suppr / Retour)",
  "Drag to trim the cut": "Glisser pour ajuster la coupe",
  "Delete camera": "Supprimer la caméra",
  "Delete object": "Supprimer l'objet",
  "Delete objects": "Supprimer les objets",
  "Delete {count} objects and their keyframes?": "Supprimer {count} objets et leurs images clés ?",
  "{count} objects deleted": "{count} objets supprimés",
  "Dense (1800)": "Dense (1800)",
  Deselected: "Désélectionné",
  Display: "Affichage",
  "Dolly Zoom (Vertigo)": "Dolly zoom (effet Vertigo)",
  "Doorway Pass": "Passage de porte",
  "Double-click to rename": "Double-cliquer pour renommer",
  "Drag a key point vertically or drag tangent handles on either side. Scroll to zoom. Right-click for curve actions.": "Glissez un point de clé verticalement ou ses poignées de tangente de chaque côté. Molette pour zoomer. Clic droit pour les actions de courbe.",
  Dur: "Dur",
  Ease: "Ease",
  "Ease In": "Ease In",
  "Ease In/Out": "Ease In/Out",
  "Ease Out": "Ease Out",
  "Edge (2)": "Arête (2)",
  "Edge Selection Mode (2)": "Mode sélection d'arêtes (2)",
  Encoder: "Encodeur",
  "English source string": "Chaîne source anglaise",
  "Environment & Background": "Environnement et arrière-plan",
  "FG Reveal": "Révélation avant-plan",
  FOV: "FOV",
  "FOV / Roll / Zoom": "FOV / Roll / Zoom",
  FPS: "FPS",
  "Face (3)": "Face (3)",
  "Face / Polygon Selection Mode (3)": "Mode sélection de faces / polygones (3)",
  "Far Clip": "Plan éloigné",
  Fill: "Remplir",
  "Filter the outliner": "Filtrer l'outliner",
  "First Frame (Home)": "Première image (Origine)",
  Fit: "Ajuster",
  "Fit Timeline to View (F)": "Ajuster la timeline à la vue (F)",
  "Fit curves to view": "Ajuster les courbes à la vue",
  Flat: "Plates",
  "Floor Grid": "Grille de sol",
  "Focal Length": "Focale",
  "Foreground pillar sweep reveal": "Révélation par balayage de piliers en avant-plan",
  Frame: "Image",
  "Frame Camera Target": "Cadrer la cible de la caméra",
  "Frame Subject Target (F)": "Cadrer le sujet cible (F)",
  Free: "Libres",
  "Front View": "Vue de face",
  "GLB, OBJ, FBX, STL, PLY. Audio WAV/MP3/OGG.": "GLB, OBJ, FBX, STL, PLY. Audio WAV/MP3/OGG.",
  "Go to first frame": "Aller à la première image",
  "Go to last frame": "Aller à la dernière image",
  Graph: "Graphe",
  Grid: "Grille",
  Stills: "Images fixes",
  "Storyboard Sheet": "Planche storyboard",
  "First & Last Frames": "Première et dernière image",
  "A sheet with the first, last and key frames plus a top-down plan, saved as PNG": "Une planche avec la première image, la dernière et les images clés, plus un plan vu de dessus, enregistrée en PNG",
  "Saves both frames to the ComfyUI input folder, ready for Load Image and first/last-frame models": "Enregistre les deux images dans le dossier input de ComfyUI, prêtes pour Load Image et les modèles première/dernière image",
  "Shot Size": "Valeur de plan",
  "Moves the camera so the selected object, or the subject, fills the frame at this size. Direction and lens are kept.": "Déplace la caméra pour cadrer l'objet sélectionné, ou le sujet, à cette valeur de plan. La direction et la focale sont conservées.",
  "Extreme Close-Up": "Très gros plan",
  "Close-Up": "Gros plan",
  "Medium Close-Up": "Plan rapproché",
  "Medium Shot": "Plan taille",
  "Medium Long Shot": "Plan américain",
  "Full Shot": "Plan moyen",
  "Wide Shot": "Plan d'ensemble",
  "Extreme Wide Shot": "Plan très large",
  "Add or select an object to frame first": "Ajoutez ou sélectionnez d'abord un objet à cadrer",
  "{shot} on {name}": "{shot} sur {name}",
  "Rendering stills…": "Rendu des images fixes…",
  "Still export failed: {value1}": "Échec de l'export des images : {value1}",
  "Saved to the ComfyUI input folder: {value1}": "Enregistré dans le dossier input de ComfyUI : {value1}",
  "Storyboard ready: {value1} stills": "Storyboard prêt : {value1} images",
  "Top-down plan": "Plan vu de dessus",
  Timeline: "Timeline",
  Ground: "Sol",
  "Ground + Low Angle": "Sol + contre-plongée",
  Torus: "Tore",
  "Camera Shake": "Secousses caméra",
  Handheld: "Caméra portée",
  "Handheld Shake": "Secousse caméra portée",
  "Helper Axes (nulls)": "Axes d'aide (nulls)",
  "Hide camera previews": "Masquer les aperçus caméra",
  Hold: "Hold",
  Human: "Humain",
  "Human Proxy": "Proxy humain",
  "Import 3D Model (+)": "Importer un modèle 3D (+)",
  "Import 3D Scene": "Importer une scène 3D",
  "Insert / Update Keyframe at Playhead (I)": "Insérer / mettre à jour la clé à la tête de lecture (I)",
  "Insert Key (I)": "Insérer une clé (I)",
  "Insert or update key": "Insérer ou mettre à jour la clé",
  Inspector: "Inspecteur",
  "Interaction cancelled": "Interaction annulée",
  Interface: "Interface",
  Interpolation: "Interpolation",
  "Interpolation & tangents": "Interpolation et tangentes",
  "Jump Playhead & View to Key": "Amener la tête de lecture et la vue sur la clé",
  "Keys past the end of the timeline are kept. Lengthen the shot to reach them again.": "Les clés au-delà de la fin de la timeline sont conservées. Rallongez le plan pour les retrouver.",
  "Keep at least one camera keyframe": "Conservez au moins une clé caméra",
  Key: "Clé",
  "Key @ 0": "Clé @ 0",
  "Keyframe Tools": "Outils de clés",
  "Last Frame (End)": "Dernière image (Fin)",
  Layout: "Disposition",
  "Left Side": "Côté gauche",
  Lens: "Optique",
  Linear: "Linéaire",
  "Load an audio track to cut against": "Charger une piste audio pour caler les coupes",
  "Load audio": "Charger l'audio",
  "Load Audio Track": "Charger une piste audio",
  Local: "Local",
  "Look At": "Visée",
  "Look-At Targets": "Cibles de visée",
  "Look-At target selected": "Cible de visée sélectionnée",
  "Loop playback": "Lecture en boucle",
  "MMB/Alt-drag: Pan · Scroll: Zoom · Box Select: Drag · Drag Point: Retime/Value · Right-click: Menu": "Clic milieu/Alt-glisser : panoramique · Molette : zoom · Rectangle : sélection · Glisser un point : retiming/valeur · Clic droit : menu",
  Maintenance: "Maintenance",
  "Multi-camera edit cleared": "Montage multi-caméras effacé",
  "Multi-camera edit": "Montage multi-caméras",
  "Move the playhead inside a shot first": "Placez d'abord la tête de lecture dans un plan",
  "Manual Target (No Tracking)": "Cible manuelle (sans suivi)",
  Material: "Matériau",
  "Mesh Vertices": "Sommets du maillage",
  Motion: "Mouvement",
  "Motion Presets & Shake": "Préréglages de mouvement et secousses",
  "Move speed": "Vitesse de déplacement",
  "Navigation & Selection": "Navigation et sélection",
  "Navigation profile": "Profil de navigation",
  Simple: "Simple",
  "Middle drag orbits, Shift+middle pans, Ctrl+middle dollies -- no Alt needed anywhere. Alt+left/middle/right are aliases for orbit/pan/dolly; with no middle button, Ctrl+drag over empty space orbits and Ctrl+Shift+drag pans. Maya vs Blender only decides whether Alt+right dollies (Maya) or does nothing (Blender). Simple is mouse-only: left drag orbits, right drag pans, wheel zooms -- no modifiers, no middle button, no viewport marquee or right-click menu.": "Le glisser bouton du milieu orbite, Maj+milieu fait un pan, Ctrl+milieu un dolly — aucun Alt nécessaire. Alt+gauche/milieu/droit sont des alias pour orbite/pan/dolly ; sans bouton du milieu, Ctrl+glisser sur une zone vide orbite et Ctrl+Maj+glisser fait un pan. Maya ou Blender ne décide que d'une chose : Alt+droit fait un dolly (Maya) ou rien (Blender). Simple n'utilise que la souris : glisser gauche pour orbiter, glisser droit pour un pan, molette pour zoomer — aucun modificateur, pas de bouton du milieu, ni marquee ni menu clic droit dans la vue.",
  "Applies to Move only. Scale and Rotate always use the object's own axes, as Maya's manipulators do: a size triple and an XYZ euler only exist in the object's own frame, so a world-axis scale would shear it and a world-axis rotation cannot be expressed at all.": "S'applique au déplacement uniquement. L'échelle et la rotation utilisent toujours les axes propres de l'objet, comme les manipulateurs de Maya : un triplet de tailles et un euler XYZ n'existent que dans le repère de l'objet, donc une échelle sur un axe monde le cisaillerait et une rotation sur un axe monde est tout simplement inexprimable.",
  "Framed: all objects": "Cadré : tous les objets",
  "Framed: {name}": "Cadré : {name}",
  "{name} is locked": "{name} est verrouillée",
  "Near Clip": "Plan rapproché",
  Neutral: "Neutre",
  "New key interpolation": "Interpolation des nouvelles clés",
  "Next Frame (Right Arrow)": "Image suivante (flèche droite)",
  "Next Keyframe (. / Down Arrow)": "Clé suivante (. / flèche bas)",
  "Next frame": "Image suivante",
  "Next keyframe": "Clé suivante",
  "No Snap": "Sans magnétisme",
  "Not saved to the ComfyUI input folder: this model will be missing after a reload.": "Non enregistré dans le dossier input de ComfyUI : ce modèle sera absent après un rechargement.",
  "No parent": "Sans parent",
  "No upstream reference": "Aucune référence en amont",
  "None (0)": "Aucun (0)",
  Null: "Null",
  "Null Locator": "Locator null",
  "OTS Frame": "Cadre amorce (OTS)",
  "Object (4)": "Objet (4)",
  "Object Color": "Couleur de l'objet",
  "Object Selection Mode (4)": "Mode sélection d'objets (4)",
  "Object Transform": "Transform de l'objet",
  "Object name": "Nom de l'objet",
  "Object renamed: {name}": "Objet renommé : {name}",
  "Objects & Primitives": "Objets et primitives",
  "OmniCam Help": "Aide OmniCam",
  "Orbit 360°": "Orbite 360°",
  "Orbit: MMB · Pan: Shift+MMB · Dolly: Scroll · Fly: WASD / QE": "Orbite : clic milieu · Panoramique : Maj+clic milieu · Travelling : molette · Vol : WASD / QE",
  Orthographic: "Orthographique",
  Output: "Sortie",
  "Output & diagnostics": "Sortie et diagnostics",
  "Over the shoulder frame": "Cadre par-dessus l'épaule",
  Parent: "Parent",
  "Parent object": "Objet parent",
  "Path key moved": "Clé de trajectoire déplacée",
  "Curve handle updated": "Poignée de courbe mise à jour",
  "Select a camera keyframe first": "Sélectionnez d'abord une clé de caméra",
  "Camera path handle: {mode}": "Poignée du chemin caméra : {mode}",
  "Paste Keyframe at Playhead (Ctrl+V)": "Coller la clé à la tête de lecture (Ctrl+V)",
  "Path Smoothing": "Lissage de trajectoire",
  "Path smoothing cleared": "Lissage de trajectoire annulé",
  "Path smoothing set to {percent}%": "Lissage de trajectoire réglé à {percent} %",
  Perspective: "Perspective",
  "Perspective depth colonnade": "Colonnade en profondeur perspective",
  "Play / Stop (Space)": "Lecture / Arrêt (Espace)",
  "Play timeline": "Lire la timeline",
  "Playback Transport": "Transport de lecture",
  Playblast: "Playblast",
  "Playblast: sequence ({count} shots)": "Playblast : séquence ({count} plans)",
  "No audio track. Load one to cut to the beat.": "Aucune piste audio. Chargez-en une pour caler les coupes sur le rythme.",
  "No shots yet. Auto-split hands each camera a slice of the timeline.": "Aucun plan. Le découpage automatique attribue à chaque caméra une portion de la timeline.",
  "Playblast Resolution": "Résolution du playblast",
  "Playblast camera": "Caméra de playblast",
  "½ x node output": "½ x sortie du nœud",
  "2x node output (sharp)": "2x sortie du nœud (net)",
  "Match node output": "Résolution de sortie du nœud",
  "One camera key per frame, so an exported track matches the viewport exactly": "Une clé caméra par image, pour qu'une trajectoire exportée corresponde exactement au viewport",
  "Viewport (fast)": "Viewport (rapide)",
  "Resolution of the recorded playblast video": "Résolution de la vidéo de playblast enregistrée",
  "Point color": "Couleur des points",
  "Point density": "Densité de points",
  "Point spread": "Répartition des points",
  Position: "Position",
  "Position XYZ": "Position XYZ",
  "Preview maximized": "Aperçu agrandi",
  "Preview restored": "Aperçu restauré",
  Previews: "Aperçus",
  "Previous Frame (Left Arrow)": "Image précédente (flèche gauche)",
  "Previous Keyframe (, / Up Arrow)": "Clé précédente (, / flèche haut)",
  "Previous frame": "Image précédente",
  "Previous keyframe": "Clé précédente",
  "Product pedestal 360 orbit": "Orbite 360 sur socle produit",
  Projection: "Projection",
  "Projection & Clipping": "Projection et plans de coupe",
  "Pull Out": "Recul",
  "Push In": "Avancée",
  "Push-in through doorway opening": "Avancée à travers l'ouverture d'une porte",
  Quad: "Quatre vues",
  "Range & Duration": "Plage et durée",
  Ready: "Prêt",
  "Realtime fallback": "Repli temps réel",
  "Rename camera": "Renommer la caméra",
  "Rename object": "Renommer l'objet",
  "Remove every shot and stop cutting the timeline": "Supprimer tous les plans et cesser de découper la timeline",
  "Replace audio": "Remplacer l'audio",
  "Remove shot": "Supprimer le plan",
  "Reset BG Color": "Réinitialiser la couleur de fond",
  "Reset Cam": "Réinit. caméra",
  "Reset Camera": "Réinitialiser la caméra",
  "Reset active camera": "Réinitialiser la caméra active",
  "Restore the studio sky": "Restaurer le ciel studio",
  "Resolution Gate": "Cadre de résolution",
  "Right Side": "Côté droit",
  Roll: "Roll",
  Rotation: "Rotation",
  "Rotation XYZ": "Rotation XYZ",
  "Rotation gizmo (click)": "Gizmo de rotation (clic)",
  "Rule of Thirds": "Règle des tiers",
  "Safe Areas (90%/80%)": "Zones de sécurité (90 %/80 %)",
  Scale: "Échelle",
  "Scale XYZ": "Échelle XYZ",
  "Scale gizmo (click)": "Gizmo d'échelle (clic)",
  "Scene Display": "Affichage de la scène",
  "Scrub the timeline": "Scruber la timeline",
  Search: "Rechercher",
  Sequence: "Séquence",
  "Sequence ({count} shots)": "Séquence ({count} plans)",
  "Sequence (no shots yet)": "Séquence (aucun plan)",
  Shot: "Plan",
  "Split at playhead": "Découper à la tête de lecture",
  "Split into {count} shots": "Découpé en {count} plans",
  "Split the timeline evenly across every camera": "Répartir la timeline également entre toutes les caméras",
  "Select Object Tool (Q)": "Outil de sélection d'objet (Q)",
  "Select camera Look-At target": "Sélectionner la cible de visée de la caméra",
  "Select a keyframe first": "Sélectionnez d'abord une clé",
  "Select a keyframe to delete": "Sélectionnez une clé à supprimer",
  "Select mode": "Mode de sélection",
  "Set In Point at Playhead ([)": "Définir le point d'entrée à la tête de lecture ([)",
  "Set Out Point at Playhead (])": "Définir le point de sortie à la tête de lecture (])",
  "Set Subject Card": "Définir la carte sujet",
  "Setup docs": "Documentation d'installation",
  "Show only {channel}": "Afficher uniquement {channel}",
  "Drag to scrub the timeline": "Glissez pour parcourir la timeline",
  "Edit animation curves": "Modifier les courbes d'animation",
  "Per-object/camera keyframe sheet": "Feuille de clés par objet/caméra",
  "Camera (Position, Focal, Roll)": "Caméra (Position, Focale, Roulis)",
  "Hold / Step": "Maintien / Palier",
  "Available in Camera View only": "Disponible uniquement en vue caméra",
  "Mask the viewport down to the node's output width x height": "Masque le viewport à la largeur x hauteur de sortie du node",
  "Auto (node output)": "Auto (sortie du node)",
  "Show all curves in group": "Afficher toutes les courbes du groupe",
  "Show or hide Bézier tangent handles": "Afficher ou masquer les poignées de tangente Bézier",
  "Showing all channels": "Tous les canaux affichés",
  "Side by side": "Côte à côte",
  Single: "Vue unique"
}, Jn = {
  Smooth: "Smooth",
  "Smooth interpolation after the selected key": "Interpolation lissée après la clé sélectionnée",
  Snap: "Magnétisme",
  Snapping: "Magnétisme",
  "Sparse (300)": "Clairsemé (300)",
  "Spatial grid size": "Pas de la grille spatiale",
  "Spatial snapping": "Magnétisme spatial",
  "Speed Map": "Carte de vitesse",
  Sphere: "Sphère",
  "Spherical Dome": "Dôme sphérique",
  "Straight interpolation after the selected key": "Interpolation droite après la clé sélectionnée",
  Stretch: "Étirer",
  "Studio quality lowered to {level} to keep the viewport responsive": "Qualité studio abaissée à {level} pour garder le viewport fluide",
  Subject: "Sujet",
  Subtle: "Subtil",
  "Supported scenes: GLB, OBJ, FBX, STL, PLY. Convert ABC first.": "Scènes prises en charge : GLB, OBJ, FBX, STL, PLY. Convertissez l'ABC au préalable.",
  "Switch Active Camera": "Changer de caméra active",
  "Sync Upstream Inputs": "Synchroniser les entrées amont",
  "Tabletop 360° Orbit": "Orbite 360° de table",
  Tangents: "Tangentes",
  "Target XYZ": "Cible XYZ",
  Targeting: "Visée",
  Textures: "Textures",
  "The proxy communicates camera motion, not final appearance. Delivery profiles and model targets are compiled in OmniCam Monitor.": "Le proxy transmet le mouvement de caméra, pas l'aspect final. Les profils de diffusion et les cibles de modèle sont compilés dans OmniCam Monitor.",
  "The subject card cannot be deleted": "La carte sujet ne peut pas être supprimée",
  "Timeline options": "Options de timeline",
  "Timeline view fitted": "Vue de la timeline ajustée",
  "Toggle Auto Key": "Activer/désactiver l'Auto Key",
  "Toggle Camera Previews Strip": "Afficher/masquer la bande d'aperçus caméra",
  "Toggle Fullscreen Viewport": "Basculer le viewport en plein écran",
  "Toggle Inspector Panel (N)": "Afficher/masquer le panneau Inspecteur (N)",
  "Toggle Loop Playback": "Activer/désactiver la lecture en boucle",
  "Toggle Snapping": "Activer/désactiver le magnétisme",
  "Top View": "Vue de dessus",
  "Use {name}": "Utiliser {name}",
  "Track / Follow Moving Target Object": "Suivre un objet cible en mouvement",
  "Whole object": "Objet entier",
  missing: "manquant",
  "Track:": "Piste :",
  Transform: "Transform",
  "Transform space": "Espace de transformation",
  "Translation gizmo (click)": "Gizmo de translation (clic)",
  "Turbulence Shake": "Secousse de turbulence",
  "Ultra (3500)": "Ultra (3500)",
  "Update key from current 3D view": "Mettre à jour la clé depuis la vue 3D courante",
  "Uploading card…": "Envoi de la carte…",
  "Uploading {format}…": "Envoi du {format}…",
  "Upstream 1": "Amont 1",
  "Upstream 3D scene disconnected · model removed": "Scène 3D amont déconnectée · modèle retiré",
  "Upstream Sync & Imports": "Synchronisation amont et imports",
  "Upstream audio disconnected · audio track cleared": "Audio amont déconnecté · piste audio effacée",
  "Upstream image disconnected · card reset": "Image amont déconnectée · carte réinitialisée",
  "Upstream image preview synced": "Aperçu de l'image amont synchronisé",
  "Upstream video preview synced": "Aperçu de la vidéo amont synchronisé",
  "Upstream media refreshed": "Média amont actualisé",
  "Upstream reference": "Référence amont",
  Vector: "Vecteur",
  Vertex: "Sommet",
  "Vertex (1)": "Sommet (1)",
  "Vertex Selection Mode (1)": "Mode sélection de sommets (1)",
  View: "Vue",
  "View mode: Camera (Numpad 0), Front/Back (1), Top/Bottom (7), Right/Left (3)": "Mode de vue : Caméra (Pavé num. 0), Face/Arrière (1), Dessus/Dessous (7), Droite/Gauche (3)",
  Viewport: "Viewport",
  "{name} · F{start}-{end}": "{name} · F{start}-{end}",
  "{count} shots · drag a divider to trim · right-click a shot for its camera": "{count} plans · glissez un séparateur pour ajuster · clic droit sur un plan pour sa caméra",
  "Viewport material": "Matériau du viewport",
  "Viewport maximized": "Viewport agrandi",
  "Viewport restored": "Viewport restauré",
  "Viewport tools": "Outils du viewport",
  "Viewport zoom": "Zoom du viewport",
  WebCodecs: "WebCodecs",
  "WebCodecs unavailable; recording realtime fallback…": "WebCodecs indisponible ; enregistrement en repli temps réel…",
  Wireframe: "Filaire",
  "Wireframe / Edges": "Filaire / arêtes",
  World: "Monde",
  "World Point": "Point monde",
  Zoom: "Zoom",
  "Zoom in curve editor (Mouse wheel)": "Zoomer dans l'éditeur de courbes (molette)",
  "Zoom out curve editor": "Dézoomer dans l'éditeur de courbes",
  "{channel} changes at frame {frame}": "{channel} change à l'image {frame}",
  "{count} optional adapter issues": "{count} problèmes d’adaptateurs optionnels",
  "{format} imported: {name}": "{format} importé : {name}",
  "{format} shown locally, but the upload failed — it will not survive a reload.": "{format} affiché en local, mais l'envoi a échoué — il ne survivra pas à un rechargement.",
  "Read by": "Lu par",
  "Exporting camera…": "Export de la caméra…",
  "Camera exported to {path}": "Caméra exportée vers {path}",
  "Camera export failed: {error}": "Échec de l'export caméra : {error}",
  "Reading camera from {name}…": "Lecture de la caméra depuis {name}…",
  "Camera import failed: {error}": "Échec de l'import caméra : {error}",
  "this FBX contains no camera": "ce FBX ne contient aucune caméra",
  "OmniCam Extractor": "OmniCam Extractor",
  "no camera keys in this file": "aucune clé de caméra dans ce fichier",
  "no camera keys in this solve": "aucune clé de caméra dans ce solve",
  "Imported {count} camera keys from {name}": "{count} clés de caméra importées depuis {name}",
  "{count} camera keys ready from {name} — import as a new camera?": "{count} clés de caméra prêtes depuis {name} — importer comme nouvelle caméra ?",
  "Import as Camera": "Importer comme caméra",
  Dismiss: "Ignorer",
  "Extracted camera preview dismissed": "Aperçu de la caméra extraite ignoré",
  "Camera Interchange": "Échange de caméra",
  "Import Camera…": "Importer une caméra…",
  "glTF, GLB, FBX, .chan or an OmniCam JSON track.": "glTF, GLB, FBX, .chan ou une trajectoire JSON OmniCam.",
  "Export format": "Format d'export",
  "Export Camera": "Exporter la caméra",
  Health: "Santé",
  "Camera Health": "Santé caméra",
  Checking: "Analyse…",
  "Target model": "Modèle cible",
  "Grade the shot against this model's recommended limits": "Évaluer le plan selon les limites recommandées de ce modèle",
  "Travel speed": "Vitesse de déplacement",
  "Rotation speed": "Vitesse de rotation",
  Acceleration: "Accélération",
  Jerk: "À-coup",
  "Subject out of frame": "Sujet hors cadre",
  "FOV change": "Variation de FOV",
  "Within limits": "Dans les limites",
  "Near the limit": "Proche de la limite",
  "Over the limit": "Au-delà de la limite",
  "no limit": "aucune limite",
  "Problem zones": "Zones problématiques",
  "No problem zone on this shot.": "Aucune zone problématique sur ce plan.",
  "Frame {frame}": "Image {frame}",
  "Frames {start}-{end}": "Images {start}-{end}",
  "Jump the playhead to this zone": "Amener la tête de lecture sur cette zone",
  "{count} frames": "{count} images",
  Unavailable: "Indisponible",
  "Could not load the recommended limits from the OmniCam server. The panel will not guess a threshold.": "Impossible de charger les limites recommandées depuis le serveur OmniCam. Le panneau ne devinera pas de seuil.",
  "Slow to limits": "Ralentir aux limites",
  "Respace the keys so the shot travels at a constant speed": "Réespacer les clés pour que le plan se déplace à vitesse constante",
  "Smooth flagged": "Lisser les zones signalées",
  "Blend the keys inside the flagged zones only": "Mélanger uniquement les clés des zones signalées",
  "Recenter subject": "Recentrer le sujet",
  "Aim the keys of the flagged zones back at the subject": "Réorienter les clés des zones signalées vers le sujet",
  "A valid trajectory stays inside the limits recommended for this model. It is not a guarantee about the generated video.": "Une trajectoire valide reste dans les limites recommandées pour ce modèle. Ce n'est pas une garantie sur la vidéo générée.",
  "This profile sets no speed limit.": "Ce profil ne définit aucune limite de vitesse.",
  "Speed flattened; the shot keeps its length.": "Vitesse aplanie ; le plan conserve sa durée.",
  "Speed flattened, still over: this path needs about {seconds}s to fit the limit.": "Vitesse aplanie, toujours au-delà : ce trajet demande environ {seconds}s pour tenir dans la limite.",
  "Nothing is flagged on this shot.": "Rien n'est signalé sur ce plan.",
  "Smoothed {count} flagged zone(s).": "{count} zone(s) signalée(s) lissée(s).",
  "The subject stays in frame on this shot.": "Le sujet reste dans le cadre sur ce plan.",
  "Recentred {count} zone(s) on the subject.": "{count} zone(s) recentrée(s) sur le sujet.",
  "Frame selection": "Cadrer la s?lection",
  "Quick viewport views": "Vues rapides de l'espace de travail",
  "Perspective View": "Vue en perspective",
  Front: "Face",
  "Right View": "Vue de droite",
  Right: "Droite",
  Top: "Dessus",
  "Isometric View": "Vue isom?trique",
  ISO: "ISO",
  "More viewport views": "Plus de vues",
  "View: {axis} axis": "Vue : axe {axis}",
  "Camera Track": "Trajectoire caméra",
  "Clear Cache": "Vider le cache",
  "Clear cached tracks and reconstructions, and reset this node": "Vider les trajectoires et reconstructions en cache, et réinitialiser ce nœud",
  "Deletes every cached reconstruction (GLBs, manifests, source images) from disk, and forgets this node's cached track and reconstruction results. This cannot be undone.": "Supprime du disque chaque reconstruction en cache (GLB, manifestes, images source), et oublie la trajectoire et les résultats de reconstruction mis en cache par ce nœud. Cette action est irréversible.",
  "✕ DISCARD": "✕ ABANDONNER",
  "Discard reconstruction": "Abandonner la reconstruction",
  "Discard this reconstruction and its cached files so the next run recomputes it": "Abandonner cette reconstruction et ses fichiers en cache pour que la prochaine exécution la recalcule",
  "Removes this reconstruction and its cached files so the next run recomputes it. The camera track and other reconstructions are left untouched.": "Retire cette reconstruction et ses fichiers en cache pour que la prochaine exécution la recalcule. La trajectoire caméra et les autres reconstructions ne sont pas touchées.",
  "Scene Reconstruct": "Reconstruction de scène",
  "Scene Reconstruction": "Reconstruction de scène",
  Result: "Résultat",
  "Depth Mesh": "Maillage de profondeur",
  Blockout: "Blocage",
  Hybrid: "Hybride",
  Scan: "Scan",
  Objects: "Objets",
  "Connect Load MoGe Model or Load Depth Anything 3 to geometry_model.": "Branchez Load MoGe Model ou Load Depth Anything 3 sur geometry_model.",
  "Connect Load MoGe Model or Load Depth Anything 3 to geometry_model, and a SAM3 Load Checkpoint to sam3_model and sam3_clip.": "Branchez Load MoGe Model ou Load Depth Anything 3 sur geometry_model, et un Load Checkpoint SAM3 sur sam3_model et sam3_clip.",
  "Connect Load Depth Anything 3 (Small or Base) to geometry_model, and a SAM3 Load Checkpoint to sam3_model and sam3_clip.": "Branchez Load Depth Anything 3 (Small ou Base) sur geometry_model, et un Load Checkpoint SAM3 sur sam3_model et sam3_clip.",
  "Max objects": "Objets max",
  Off: "Désactivé",
  Labels: "Étiquettes",
  "Default interior taxonomy": "Taxonomie d'intérieur par défaut",
  Quality: "Qualité",
  Fast: "Rapide",
  High: "Élevée",
  Custom: "Personnalisé",
  "Recover FOV": "Récupérer le FOV",
  "Source Texture": "Texture source",
  "Detect Ground": "Détecter le sol",
  "Detect Walls": "Détecter les murs",
  "Triangle Budget": "Budget triangles",
  "Edge Threshold": "Seuil d'arête",
  "Scene Scale": "Échelle de scène",
  "▶ RECONSTRUCT": "▶ RECONSTRUIRE",
  "■ STOP": "■ ARRÊTER",
  "OPEN IN DIRECTOR": "OUVRIR DANS DIRECTOR",
  "Ready to reconstruct": "Prêt pour la reconstruction",
  "ground plane detected": "plan de sol détecté",
  triangles: "triangles",
  "Reconstruction Appearance": "Apparence de la reconstruction",
  "Lock object": "Verrouiller l'objet",
  "Unlock object": "Déverrouiller l'objet",
  "Lock / unlock object": "Verrouiller / déverrouiller l'objet",
  "Object is locked": "L'objet est verrouillé",
  "World axis navigation": "Navigation par axes du monde",
  "Pitch/Yaw/Roll: an alternative to Target XYZ, aiming the camera directly like a Maya/Blender rotate channel. Editing either one keeps the other in sync.": "Tangage/Lacet/Roulis : une alternative à Cible XYZ, orientant la caméra directement comme un canal de rotation Maya/Blender. Modifier l'un garde l'autre synchronisé.",
  "3D scene viewport. Drag to orbit, scroll to zoom, F to frame the selection, right-click for the context menu.": "Fenêtre de scène 3D. Glisser pour orbiter, molette pour zoomer, F pour cadrer la sélection, clic droit pour le menu contextuel.",
  "Language updated — reload the workflow to translate every label.": "Langue mise à jour — rechargez le workflow pour traduire tous les libellés.",
  "Drag to resize the outliner — double-click to reset": "Glisser pour redimensionner l'outliner — double-clic pour réinitialiser",
  "Resize the outliner": "Redimensionner l'outliner",
  "Drag to resize the camera view — double-click to reset": "Glisser pour redimensionner la vue caméra — double-clic pour réinitialiser",
  "Resize the camera view": "Redimensionner la vue caméra",
  "Drag to resize the side panel — double-click to reset": "Glisser pour redimensionner le panneau latéral — double-clic pour réinitialiser",
  "Resize side panel": "Redimensionner le panneau latéral",
  "Drag to resize the scene panel — double-click to reset": "Glisser pour redimensionner le panneau de scène — double-clic pour réinitialiser",
  "Resize scene panel": "Redimensionner le panneau de scène",
  "Drag to resize the Timeline/Graph/Sequence area — double-click to reset": "Glisser pour redimensionner la zone Timeline/Courbes/Séquence — double-clic pour réinitialiser",
  "Resize the Timeline/Graph/Sequence area": "Redimensionner la zone Timeline/Courbes/Séquence",
  "Drag to resize the assets grid — double-click to reset": "Glisser pour redimensionner la grille d'assets — double-clic pour réinitialiser",
  "Resize the assets grid": "Redimensionner la grille d'assets",
  "Drag to resize the Agent panel — double-click to reset": "Glisser pour redimensionner le panneau Agent — double-clic pour réinitialiser",
  "Resize the Agent panel": "Redimensionner le panneau Agent",
  Scene: "Scène",
  "Scene Library": "Bibliothèque de scènes",
  "New Scene": "Nouvelle scène",
  "Open Scene…": "Ouvrir une scène…",
  "Open Scene": "Ouvrir une scène",
  "Save Scene": "Enregistrer la scène",
  "Reset Scene": "Réinitialiser la scène",
  "Reset reverts to the last saved or opened scene.": "La réinitialisation revient à la dernière scène enregistrée ou ouverte.",
  "Start a new scene? Unsaved changes will be lost.": "Démarrer une nouvelle scène ? Les modifications non enregistrées seront perdues.",
  "New scene": "Nouvelle scène",
  "Nothing to revert to": "Aucune scène de référence",
  "Revert to the last saved or opened scene? Unsaved changes will be lost.": "Revenir à la dernière scène enregistrée ou ouverte ? Les modifications non enregistrées seront perdues.",
  "The saved scene could not be read": "La scène enregistrée n'a pas pu être lue",
  "Scene reset to last save": "Scène réinitialisée au dernier enregistrement",
  Untitled: "Sans titre",
  "Scene name": "Nom de la scène",
  "The scene name cannot be empty": "Le nom de la scène ne peut pas être vide",
  "Saving scene…": "Enregistrement de la scène…",
  "Scene saved: {name}": "Scène enregistrée : {name}",
  "Scene save failed: {error}": "Échec de l'enregistrement de la scène : {error}",
  "The scenes could not be listed: {error}": "Impossible de lister les scènes : {error}",
  "No saved scenes yet": "Aucune scène enregistrée pour l'instant",
  "Open this scene? Unsaved changes will be lost.": "Ouvrir cette scène ? Les modifications non enregistrées seront perdues.",
  "Scene opened: {name}": "Scène ouverte : {name}",
  "Scene open failed: {error}": "Échec de l'ouverture de la scène : {error}",
  "Scene loaded": "Scène chargée",
  "Simplify Keys": "Simplifier les clés",
  "Drop keys that barely change the motion. Replayed from the pre-simplify keys, so 0% restores them.": "Supprime les clés qui ne changent presque pas le mouvement. Rejoué depuis les clés d'origine, donc 0 % les restaure.",
  Keys: "Clés",
  "Which tracks the key operations act on": "Sur quelles pistes agissent les opérations de clés",
  "Active camera": "Caméra active",
  "All cameras": "Toutes les caméras",
  "Active object": "Objet actif",
  "Decimate down to a target key count": "Réduire à un nombre de clés cible",
  "Reduce…": "Réduire…",
  "Remove duplicate, too-close and redundant keys": "Supprime les clés en double, trop proches et redondantes",
  Clean: "Nettoyer",
  "Reduce keys": "Réduire les clés",
  "Target number of keys": "Nombre de clés cible",
  "Select an animated object first": "Sélectionnez d'abord un objet animé",
  "Simplify keyframes": "Simplifier les keyframes",
  "Removed {n} keyframes": "{n} keyframes supprimées",
  "No keyframes to remove": "Aucune keyframe à supprimer",
  "{n} keyframes deleted": "{n} keyframes supprimées",
  "Keyframe deleted": "Keyframe supprimée",
  "Delete {n} keyframes": "Supprimer {n} keyframes",
  "Nudge {n} keyframes": "Décaler {n} keyframes",
  "Selected keys cannot move further": "Les clés sélectionnées ne peuvent pas aller plus loin",
  "Interpolation on {n} keys": "Interpolation sur {n} clés",
  "{mode} interpolation on {n} keys": "Interpolation {mode} sur {n} clés",
  "Tangents on {n} keys": "Tangentes sur {n} clés",
  "{mode} tangents on {n} keys": "Tangentes {mode} sur {n} clés",
  "Fitted to {n} selected keys": "Cadré sur {n} clés sélectionnées",
  "Keyframe inserted @ F{frame}": "Keyframe insérée à F{frame}",
  "Draw Camera Path: LMB draw · RMB or Esc cancel": "Tracer trajectoire caméra : clic gche pour tracer · clic droit ou Échap pour annuler",
  "Draw Camera Path cancelled": "Tracé de la trajectoire caméra annulé",
  "Camera path needs at least two distinct points": "La trajectoire caméra nécessite au moins deux points distincts",
  "Camera path created": "Trajectoire caméra créée",
  "Camera path extended": "Trajectoire caméra prolongée",
  "Camera path transformed": "Trajectoire caméra transformée",
  "{name} · whole path selected — move / scale / rotate": "{name} · trajectoire entière sélectionnée — déplacer / redimensionner / pivoter",
  "Draw Camera Path: the active camera has no path to continue": "Tracer trajectoire caméra : la caméra active n'a aucune trajectoire à prolonger",
  "Continue Camera Path: LMB draw from the last key · RMB or Esc cancel": "Prolonger trajectoire caméra : clic gche pour tracer depuis la dernière clé · clic droit ou Échap pour annuler",
  "Draw Camera Path (perspective or top / front / side view)": "Tracer la trajectoire caméra (vue perspective, dessus, face ou côté)",
  "Continue Camera Path — draw a new segment from the active camera's last key": "Prolonger la trajectoire caméra — tracer un nouveau segment depuis la dernière clé de la caméra active",
  "Continue Camera Path": "Prolonger la trajectoire caméra",
  "Smooth keys in this zone only": "Lisser les clés de cette zone uniquement",
  "Smoothed zone ({start}-{end}).": "Zone ({start}-{end}) lissée.",
  "Reset {target}": "Réinitialiser {target}",
  "Key @ {frame} tangent mode set to {mode}": "Clé @ {frame} mode de tangente réglé sur {mode}",
  "Reset Position": "Réinitialiser la position",
  "Reset Target": "Réinitialiser la cible",
  "Reset Rotation": "Réinitialiser la rotation",
  Hidden: "Masqués",
  "Reset Scale": "Réinitialiser l'échelle",
  "Previous Keyframe": "Keyframe précédente",
  "Previous Frame (-1f)": "Image précédente (-1f)",
  "Next Frame (+1f)": "Image suivante (+1f)",
  "Next Keyframe": "Keyframe suivante",
  "Tangent mode for Bezier curves": "Mode de tangente pour les courbes Bézier",
  "Draw Camera Path": "Tracer la trajectoire caméra",
  "Isolation cleared": "Isolation désactivée",
  "Isolated: {name}": "Isolé : {name}",
  "Sensor / Gate": "Capteur / Format",
  "Full Frame 35mm (36×24)": "Plein format 35mm (36×24)",
  "Super 35 (24.89×18.66)": "Super 35 (24,89×18,66)",
  "Micro 4/3 (17.3×13)": "Micro 4/3 (17,3×13)",
  "16:9 Digital Cinema": "Cinéma numérique 16:9",
  "Mobile 9:16 Vertical": "Mobile 9:16 Vertical",
  "Toggle Transform Space (World / Local)": "Basculer l'espace de transformation (Monde / Local)",
  "Toggle Snapping (Grid / None)": "Basculer le magnétisme (Grille / Aucun)",
  "Lock Camera View (prevent accidental navigation)": "Verrouiller la vue caméra (évite les déplacements accidentels)",
  "Reset roll to 0°": "Réinitialiser le roulis à 0°",
  "Quick Overlays": "Superpositions rapides",
  "Toggle Floor Grid": "Basculer la grille au sol",
  "Toggle Transform Gizmos": "Basculer les gizmos de transformation",
  "Toggle Composition Guides (Rule of Thirds)": "Basculer les repères de composition (Règle des tiers)",
  "Toggle Safe Areas": "Basculer les zones de sécurité",
  "Toggle 2D Radar Mini-Map": "Basculer la mini-carte radar 2D",
  "Play / Pause (Space)": "Lecture / Pause (Espace)",
  "Add Keyframe (I)": "Ajouter une image-clé (I)",
  "Camera View is locked (click to unlock)": "Vue caméra verrouillée (cliquer pour déverrouiller)",
  "Transform Space: Local (click for World)": "Espace de transformation : Local (cliquer pour Monde)",
  "Transform Space: World (click for Local)": "Espace de transformation : Monde (cliquer pour Local)",
  "Snapping: {mode} (click to disable)": "Magnétisme : {mode} (cliquer pour désactiver)",
  "Camera View locked": "Vue caméra verrouillée",
  "Camera View unlocked": "Vue caméra déverrouillée",
  "Camera roll reset to 0°": "Roulis caméra réinitialisé à 0°",
  "Transform space: {space}": "Espace de transformation : {space}",
  "Snapping: {mode}": "Magnétisme : {mode}",
  "Camera View is locked (click 🔒 to unlock)": "Vue caméra verrouillée (cliquer sur 🔒 pour déverrouiller)",
  "Toggle Wireframe on Shaded / Mesh Edges": "Basculer le filaire sur ombré / arêtes du maillage",
  "Wireframe + Texture": "Filaire + Texture",
  "Wireframe + Clay": "Filaire + Argile",
  "Matte Dark": "Mat sombre",
  Textured: "Texturé",
  "Wireframe overlay: On": "Surimpression filaire : Activée",
  "Wireframe overlay: Off": "Surimpression filaire : Désactivée",
  "Backface culling: On (Single-Sided)": "Culling arrière : Activé (Simple face)",
  "Backface culling: Off (Double-Sided)": "Culling arrière : Désactivé (Double face)",
  "Backface culling: Off (Double-Sided Interior)": "Culling arrière : Désactivé (Intérieur plein / Double face)",
  "Near clip set to {val}m": "Plan de coupe proche réglé à {val}m",
  "Near Presets": "Préréglages Near",
  "Interior (0.001)": "Intérieur (0.001)",
  "Standard (0.01)": "Standard (0.01)",
  "Large (0.1)": "Grand espace (0.1)",
  "Backface Culling": "Culling arrière (Backface)",
  "Toggle Backface Culling (Solid Interior / Single-Sided)": "Basculer le culling arrière (Intérieur plein / Simple face)",
  "Auto Smooth": "Lissage auto",
  Corner: "Coin (Corner)",
  Selection: "Sélection",
  "Smooth keys": "Lisser les clés",
  "Smooth motion across selected keys": "Lisser le mouvement sur les clés sélectionnées",
  "Smoothed {n} keyframes": "{n} images-clés lissées",
  "Select at least 2 keyframes to smooth": "Sélectionnez au moins 2 images-clés à lisser",
  "Simplify keys": "Simplifier les clés",
  "Drop keys that barely change the motion": "Supprimer les clés sans impact notable sur le mouvement",
  "Reduce keys…": "Réduire les clés…",
  "Clean keys": "Nettoyer les clés",
  "Set key": "Poser une clé",
  "Frame subject": "Cadrer le sujet",
  "Set camera target here": "Placer la cible caméra ici",
  "Set camera Look-At target to this 3D point in the scene": "Définir la cible Look-At de la caméra sur ce point 3D",
  "Camera & Views": "Caméra & Vues",
  "Camera View (Active)": "Vue caméra (Active)",
  "Show / hide camera previews": "Afficher / masquer les aperçus caméra",
  "Tools & Playblast": "Outils & Playblast",
  "Record primary preview": "Enregistrer l'aperçu principal",
  "Clear caches & clean memory": "Vider les caches et purger la mémoire",
  "Rename object…": "Renommer l'objet…",
  "Duplicate object": "Dupliquer l'objet",
  "Show object": "Afficher l'objet",
  "Hide object": "Masquer l'objet",
  "Transform mode": "Mode de transformation",
  Translate: "Déplacer",
  Rotate: "Pivoter",
  "Tracking & Constraints": "Suivi & Contraintes",
  "Camera tracks this object (Look-At)": "La caméra suit cet objet (Look-At)",
  "Lock camera live look-at tracking to this moving object": "Verrouiller le suivi Look-At en direct sur cet objet en mouvement",
  "Bake tracking to all camera keys": "Bakar le suivi sur toutes les clés caméra",
  "Write this object's motion into camera target keyframes": "Écrire le mouvement de cet objet dans les clés de cible caméra",
  "Select hierarchy": "Sélectionner la hiérarchie",
  "Select this object and all descendants": "Sélectionner cet objet et tous ses enfants",
  "Reset entire animation": "Réinitialiser toute l'animation",
  "Delete every animation key and return position/rotation to zero": "Supprimer toutes les clés d'animation et remettre position/rotation à zéro",
  "The canonical subject card cannot be deleted": "La carte sujet canonique ne peut pas être supprimée",
  "Delete this object and its animation keys": "Supprimer cet objet et ses clés d'animation",
  "Edit this camera": "Éditer cette caméra",
  "Select whole path — move / scale / rotate": "Sélectionner toute la trajectoire — déplacer / mettre à l'échelle / pivoter",
  "whole path selected — move / scale / rotate": "trajectoire entière sélectionnée — déplacer / mettre à l'échelle / pivoter",
  "Set as primary / playblast": "Définir comme principale / playblast",
  "Set key at playhead": "Poser une clé à la tête de lecture",
  "Record this preview": "Enregistrer cet aperçu",
  "Restore preview size": "Rétablir la taille de l'aperçu",
  "Maximize preview": "Agrandir l'aperçu",
  "Shot order & handles": "Ordre des plans & poignées",
  "Shot: move earlier": "Plan : avancer",
  "Shot: move later": "Plan : reculer",
  "Shot handles…": "Poignées de plan…",
  "Rename camera…": "Renommer la caméra…",
  "Duplicate camera": "Dupliquer la caméra",
  "Delete every camera key and return to a static zero pose at frame 0": "Supprimer toutes les clés caméra et revenir à une pose neutre à l'image 0",
  "Handle Type": "Type de poignée",
  "Keyframe operations": "Opérations sur les clés",
  "Delete {count} keys": "Supprimer {count} clés",
  "Delete key": "Supprimer la clé",
  "Fit timeline view (F)": "Ajuster la timeline (F)",
  "Set / replace key": "Poser / remplacer la clé",
  "Copy selected key": "Copier la clé sélectionnée",
  "Paste key at playhead": "Coller la clé à la tête de lecture",
  Markers: "Marqueurs",
  "Add marker at playhead": "Ajouter un marqueur à la tête de lecture",
  "Remove nearest marker": "Supprimer le marqueur le plus proche",
  "Previous key": "Clé précédente",
  "Next key": "Clé suivante",
  "Disable Auto Key": "Désactiver Auto Key",
  "Enable Auto Key": "Activer Auto Key",
  "Delete selected key": "Supprimer la clé sélectionnée",
  "Curve editor": "Éditeur de courbes",
  "Fit all curves (Framing)": "Cadrer toutes les courbes",
  "Hide Bézier handles": "Masquer les poignées Bézier",
  "Show Bézier handles": "Afficher les poignées Bézier",
  "Box select mode (drag over objects in viewport)": "Mode sélection par cadre (glisser sur les objets dans la vue)",
  "Select all": "Tout sélectionner",
  "Deselect all": "Tout désélectionner",
  "Invert selection": "Inverser la sélection",
  "Box selection tool": "Outil de sélection par cadre",
  "objects selected": "objets sélectionnés",
  "Duplicate {count} objects": "Dupliquer {count} objets",
  "Toggle visibility": "Basculer la visibilité",
  "Toggle lock": "Basculer le verrouillage",
  "Delete {count} objects": "Supprimer {count} objets",
  selected: "sélectionné(s)",
  "Duplicated {count} objects": "{count} objets dupliqués",
  "Show {count} objects": "Afficher {count} objets",
  "Hide {count} objects": "Masquer {count} objets",
  "Locked {count} objects": "{count} objets verrouillés",
  "Unlocked {count} objects": "{count} objets déverrouillés",
  "Selected all {count} objects": "{count} objets sélectionnés",
  "Selection cleared": "Sélection désactivée",
  "Inverted selection ({count} objects)": "Sélection inversée ({count} objets)",
  "Toggle visibility (H)": "Basculer la visibilité (H)",
  "Toggle lock (L)": "Basculer le verrouillage (L)",
  "Duplicate selection (Shift+D)": "Dupliquer la sélection (Shift+D)",
  "Delete selection (Del)": "Supprimer la sélection (Suppr)",
  "Deselect all (Alt+A)": "Tout désélectionner (Alt+A)",
  "Navigation & Controls": "Navigation & Contrôles",
  "Display & Viewport": "Affichage & Viewport",
  "Timeline & Keys": "Timeline & Clés",
  "Defaults & Pipeline": "Défauts & Pipeline",
  "OmniCam Preferences": "Préférences OmniCam",
  Close: "Fermer",
  "Reset to Defaults": "Réinitialiser aux valeurs d'usine",
  Done: "Terminé",
  "Preferences reset to defaults": "Préférences réinitialisées aux valeurs par défaut",
  "Configure OmniCam preferences": "Configurer les préférences OmniCam",
  "Preferences…": "Préférences…",
  "{count} object(s) selected": "{count} objet(s) sélectionné(s)",
  "Zoom in (+)": "Zoom avant (+)",
  "Zoom out (−)": "Zoom arrière (−)",
  "Center: Cam": "Centre : Caméra",
  "Center: World": "Centre : Monde",
  "Compact mode": "Mode compact",
  "Expand radar": "Agrandir le radar",
  "Camera (drag to move)": "Caméra (glisser pour déplacer)",
  "Look-At Target (drag to move)": "Cible de visée (glisser pour déplacer)",
  Keyframe: "Image clé",
  Object: "Objet",
  "Timing / Speed": "Timing / Vitesse",
  "Time Weight (higher = slower)": "Poids temporel (plus élevé = plus lent)",
  "Timing preset": "Preset de timing",
  Constant: "Constant",
  Strength: "Intensité",
  "Blend the timing preset with the currently authored weights": "Mélanger le preset de timing avec les poids actuellement définis",
  "Bake Timing Weights into camera keyframe times": "Appliquer les poids temporels aux temps des clés caméra",
  "Apply Remap": "Appliquer le remap",
  "Timing remap is camera-only.": "Le remap temporel s'applique uniquement à la caméra.",
  "Add an interior camera key for a speed ramp; a two-key move uses segment interpolation.": "Ajoutez une clé caméra intermédiaire pour créer une rampe de vitesse ; un mouvement à deux clés utilise l'interpolation du segment.",
  "Not enough frame slots to redistribute these keys.": "Pas assez d'images disponibles pour redistribuer ces clés.",
  "Time remap could not be applied.": "Le remap temporel n'a pas pu être appliqué.",
  "Camera time remap applied.": "Remap temporel de la caméra appliqué.",
  "Inspecting camera timing.": "Inspection du timing caméra.",
  "Open the Graph Editor on camera timing weights": "Ouvrir le Graph Editor sur les poids temporels de la caméra",
  "Camera is locked": "Caméra verrouillée",
  "No active camera": "Aucune caméra active",
  "Inspect Timing": "Inspecter le timing",
  // Director Agent tab (design spec section 32)
  'Describe the shot... ex: "the camera slowly orbits the character while zooming in on the face"': "Décrivez le plan… ex : « la caméra tourne lentement autour du personnage en zoomant sur le visage »",
  "Runs the language model connected to the Director's clip input.": "Utilise le modèle de langage branché sur l'entrée clip du Director.",
  "ComfyUI cannot run this Director: its subgraph is not used in the workflow.": "ComfyUI ne peut pas exécuter ce Director : son sous-graphe n'est pas utilisé dans le workflow.",
  "Planning, step {step} of {steps}...": "Planification, étape {step} sur {steps}...",
  "What the model is writing": "Ce que le modèle est en train d'écrire",
  "The model ran out of tokens while still reasoning. Raise Max output tokens in the OmniCam Agent settings, or connect a model that answers directly.": "Le modèle a épuisé ses tokens alors qu'il raisonnait encore. Augmentez le nombre maximal de tokens de sortie dans les réglages Agent d'OmniCam, ou connectez un modèle qui répond directement.",
  "The model's answer was cut off. Raise Max output tokens in the OmniCam Agent settings, or ask for a smaller change.": "La réponse du modèle a été coupée. Augmentez le nombre maximal de tokens de sortie dans les réglages Agent d'OmniCam, ou demandez une modification plus petite.",
  "Connect a Load CLIP node with a text-generation model to the Director's clip input.": "Branchez un nœud Load CLIP avec un modèle de génération de texte sur l'entrée clip du Director.",
  "ComfyUI is still sending another prompt. Press Preview again in a moment.": "ComfyUI envoie encore un autre prompt. Appuyez à nouveau sur Aperçu dans un instant.",
  "Reload the page to use the Agent.": "Rechargez la page pour utiliser l'Agent.",
  "The run ended without a plan.": "L'exécution s'est terminée sans proposition.",
  "ComfyUI refused the Agent run. Check the workflow for errors.": "ComfyUI a refusé l'exécution de l'Agent. Vérifiez les erreurs du workflow.",
  "Agent session is not ready yet.": "La session de l'Agent n'est pas encore prête.",
  "Applied.": "Appliqué.",
  "Apply failed": "Échec de l'application",
  "Applying...": "Application en cours…",
  "No visible changes": "Aucun changement visible",
  "Planning...": "Planification en cours…",
  "Preview failed": "Échec de l'aperçu",
  "Preview was truncated; Apply is disabled for safety.": "L'aperçu a été tronqué ; l'application est désactivée par sécurité.",
  "The Agent finished without a change.": "L'Agent a terminé sans changement.",
  "The Director changed after this preview. Generate a new preview.": "Le Director a changé depuis cet aperçu. Générez un nouvel aperçu.",
  "Path key": "Clé de trajectoire",
  "{count} keys selected": "{count} clés sélectionnées",
  "Smooth {n} keys": "Lisser {n} clés",
  "Model preview failed: {value1}": "Échec de l’aperçu modèle : {value1}",
  "Model preview: exactly what the playblast records": "Aperçu modèle : exactement ce que le playblast enregistre",
  "Auto (what was recorded)": "Auto (ce qui a été enregistré)",
  "Grey layout": "Layout gris",
  "Depth (near = white)": "Profondeur (proche = blanc)",
  Contours: "Contours",
  "Lit render": "Rendu éclairé",
  Normals: "Normales",
  "Video for the model": "Vidéo pour le modèle",
  "Encoding the video…": "Encodage de la vidéo…",
  "Depth cues": "Repères de profondeur",
  "Adds points and a floor grid to the recorded layout, for a scene that is nearly empty": "Ajoute des points et une grille au sol à la vidéo enregistrée, pour une scène presque vide",
  "Record depth cues": "Enregistrer les repères",
  "Video for the model: what the playblast records, whatever the view shows": "Vidéo pour le modèle : ce que le playblast enregistre, quelle que soit la vue",
  Video: "Vidéo",
  "Show exactly what the playblast will record": "Montrer exactement ce que le playblast enregistrera",
  "Model preview": "Aperçu modèle",
  "Record the video for the model": "Enregistrer la vidéo pour le modèle",
  "View: how the viewport is drawn. It never changes the recorded video": "Vue : l’affichage de travail. Elle ne change jamais la vidéo enregistrée",
  Solid: "Solide",
  Lit: "Éclairé",
  "View: {mode}": "Vue : {mode}"
}, es = {
  "Tracking state": "État du tracking",
  Coverage: "Couverture",
  Inliers: "Points retenus",
  "This Extractor has no resolvable node id and cannot be queued.": "Cet Extractor n'a pas d'identifiant de nœud exploitable et ne peut pas être mis en file.",
  "ComfyUI is still sending another prompt. Press TRACK again in a moment.": "ComfyUI envoie encore un autre prompt. Relancez TRACK dans un instant.",
  "Scene Reconstruct requires a file-backed still image. Connect Load Image or choose an Extractor source file. This source exists only during workflow execution.": "La reconstruction de scène demande une image fixe issue d'un fichier. Connectez Load Image ou choisissez un fichier source dans l'Extractor. Cette source n'existe que pendant l'exécution du workflow.",
  "Interactive Track requires a file-backed video source. Connect Load Video or choose an Extractor source file. This source exists only during workflow execution.": "Le tracking interactif demande une vidéo issue d'un fichier. Connectez Load Video ou choisissez un fichier source dans l'Extractor. Cette source n'existe que pendant l'exécution du workflow.",
  "{node} produces its footage only while the workflow runs. Connect {loader}, or choose an Extractor source file, to work without running.": "{node} ne produit ses images que pendant l'exécution du workflow. Connectez {loader}, ou choisissez un fichier source dans l'Extractor, pour travailler sans l'exécuter.",
  "This node": "Ce nœud",
  "The connected {loader} node has no file selected yet.": "Aucun fichier n'est encore choisi dans le nœud {loader} connecté.",
  "{name} does not look like an image file.": "{name} ne semble pas être une image.",
  "{name} does not look like a video file.": "{name} ne semble pas être une vidéo.",
  "Connect Load Image, or choose a source file, to reconstruct.": "Connectez Load Image, ou choisissez un fichier source, pour reconstruire.",
  "Connect Load Video, or choose a source file, to track.": "Connectez Load Video, ou choisissez un fichier source, pour tracker.",
  "No source": "Aucune source",
  "(no source URL was set)": "(aucune adresse de source)",
  "Loading the footage was aborted": "Le chargement de la vidéo a été interrompu",
  "The footage could not be fetched from ComfyUI. Is the file still in the input folder?": "Impossible de récupérer la vidéo depuis ComfyUI. Le fichier est-il toujours dans le dossier input ?",
  "The browser could not decode this file. The solve can still read it -- this only affects the preview. Re-encode to H.264 MP4 to preview it here.": "Le navigateur ne peut pas décoder ce fichier. Le calcul peut quand même le lire, seul l'aperçu est touché. Réencodez-le en MP4 H.264 pour le voir ici.",
  "The browser cannot play this container or codec (H.265, ProRes and most AVI variants are common causes). The solve can still read it; only the preview is affected.": "Le navigateur ne lit pas ce conteneur ou ce codec (souvent H.265, ProRes ou AVI). Le calcul peut quand même le lire, seul l'aperçu est touché.",
  "The footage could not be played": "Impossible de lire la vidéo",
  "Ready to track": "Prêt à tracker",
  "{frame} / {count} frames": "{frame} / {count} images",
  "Extractor mode": "Mode de l'Extractor",
  "Connect a VIDEO input to track.": "Connectez une entrée VIDEO pour tracker.",
  "Workflow progress": "Avancement",
  VIDEO: "VIDÉO",
  "Extractor source footage": "Vidéo source de l'Extractor",
  "Browser-safe decoded source frame": "Image source décodée pour le navigateur",
  "Connected source, not yet a trackable file": "Source connectée, pas encore un fichier exploitable",
  "Track inspection views": "Vues d'inspection de la trajectoire",
  SCENE: "SCÈNE",
  CAMERA: "CAMÉRA",
  Side: "Côté",
  "Fit Track": "Cadrer la trajectoire",
  "Extractor timeline": "Timeline de l'Extractor",
  "Playback transport": "Commandes de lecture",
  "First frame": "Première image",
  "Play or pause": "Lecture ou pause",
  "Last frame": "Dernière image",
  "Tracking tools": "Outils de tracking",
  "Stop tracking": "Arrêter le tracking",
  "Source frame": "Image source",
  "Solve Health": "Qualité du calcul",
  "Show camera lane": "Afficher la piste caméra",
  "Show look at lane": "Afficher la piste du point visé",
  "Show roll lane": "Afficher la piste du roll",
  "Drag to scrub the source": "Glissez pour parcourir la source",
  "Solve health and solved camera channels per frame": "Qualité du calcul et canaux de la caméra, image par image",
  "Solve diagnostics": "Diagnostic du calcul",
  "▶ TRACK": "▶ TRACKER",
  Cleanup: "Nettoyage",
  "Position smooth": "Lissage position",
  "Motion scale": "Échelle du mouvement",
  "Level Horizon": "Redresser l'horizon",
  "Advanced cleanup": "Nettoyage avancé",
  "Rotation smooth": "Lissage rotation",
  "Horizon stabilize": "Stabiliser l'horizon",
  "Key reduction": "Réduction des clés",
  Pitch: "Pitch",
  Yaw: "Yaw",
  "Reset alignment": "Réinitialiser l'alignement",
  "Set In": "Définir le début",
  "Trim in frame": "Image de début",
  "Set Out": "Définir la fin",
  "Trim out frame": "Image de fin",
  "Reset trim": "Réinitialiser la coupe",
  "Normalize origin": "Recentrer l'origine",
  "Simplify keys": "Simplifier les clés",
  RAW: "BRUT",
  REFINED: "AFFINÉ",
  RESET: "RÉINITIALISER",
  "APPLY REFINED": "APPLIQUER L'AFFINAGE",
  Anomalies: "Anomalies",
  "No anomalies detected": "Aucune anomalie détectée",
  "Solve state": "État du calcul",
  "Motion grade": "Note du mouvement",
  speed: "vitesse",
  "angular speed": "vitesse angulaire",
  acceleration: "accélération",
  jerk: "à-coups",
  Framing: "Cadrage",
  LOSS: "PERDU",
  "No solved track yet": "Aucune trajectoire calculée",
  "Motion within limits · {count} frames": "Mouvement dans les limites · {count} images",
  "{flagged} of {count} frames over the motion limits": "{flagged} images sur {count} dépassent les limites de mouvement",
  "No solve yet": "Aucun calcul pour l'instant",
  "Pause playback": "Mettre en pause",
  "Play playback": "Lire",
  "Nothing to show": "Rien à afficher",
  "Frame {start}": "Image {start}",
  "Frames {start}-{end}": "Images {start} à {end}",
  INTERPOLATE: "INTERPOLER",
  IGNORE: "IGNORER",
  EXCLUDE: "EXCLURE",
  "Note {number}": "Remarque {number}",
  "Preview only -- connect Load Video, or run the graph once, to track this source.": "Aperçu seulement : connectez Load Video, ou exécutez le graphe une fois, pour tracker cette source.",
  "Appearance reference (intentional)": "Référence d'apparence (voulue)",
  "Camera motion control": "Contrôle du mouvement de caméra",
  "Connected playblast media": "Playblast connecté",
  "Downstream contract: external / user managed": "Nœuds en aval : gérés par vous",
  "Guide angular velocity": "Vitesse angulaire du guide",
  "Guide focal-length change": "Changement de focale du guide",
  "Guide motion readability": "Lisibilité du mouvement du guide",
  "H3 API media transport": "Transport des médias vers l'API H3",
  "H3 camera completion": "Fin du mouvement de caméra H3",
  "H3 camera direction": "Direction de la caméra H3",
  "H3 camera representation": "Représentation de la caméra H3",
  "H3 camera timing": "Rythme de la caméra H3",
  "H3 loop closure": "Bouclage H3",
  "Playblast out of date": "Playblast périmé",
  "Reference media": "Média de référence",
  "Reference plan": "Plan des références",
  "Reference-video budget": "Budget de vidéo de référence",
  "Selected playblast camera": "Caméra du playblast",
  "Single-camera scene": "Scène à une seule caméra",
  IDLE: "INACTIF",
  QUEUED: "EN FILE",
  PREPARING: "PRÉPARATION",
  TRACKING: "TRACKING",
  SOLVING: "CALCUL",
  RECONSTRUCTING: "RECONSTRUCTION",
  REFINING: "AFFINAGE",
  FINALIZING: "FINALISATION",
  STOPPING: "ARRÊT EN COURS",
  STOPPED: "ARRÊTÉ",
  CANCELLING: "ANNULATION",
  CANCELLED: "ANNULÉ",
  COMPLETED: "TERMINÉ",
  DONE: "TERMINÉ",
  FAILED: "ÉCHEC",
  "NOT APPLIED": "NON APPLIQUÉ",
  APPLIED: "APPLIQUÉ",
  OUTDATED: "PÉRIMÉ",
  GOOD: "BON",
  WEAK: "FAIBLE",
  BAD: "MAUVAIS",
  OK: "OK",
  UNKNOWN: "INCONNU",
  WARN: "ATTENTION",
  OVER: "DÉPASSÉ",
  PASS: "OK",
  WARNING: "ATTENTION",
  RISK: "RISQUE"
}, ts = {
  "{value} (from Director)": "{value} (depuis Director)",
  "{source} connected · {playblast}": "{source} connecté · {playblast}",
  "Playblast: {name}": "Playblast : {name}",
  "No playblast": "Aucun playblast",
  "⚠ Playblast outdated (re-record before compiling)": "⚠ Playblast périmé (réenregistrez-le avant de compiler)",
  "● Director playblast": "● Playblast de Director",
  "{count} frames": "{count} images",
  "⚠ Director connected, no playblast recorded yet — showing the live viewport.": "⚠ Director connecté, aucun playblast enregistré — affichage de la vue en direct.",
  "LIVE — WOULD BLOCK": "APERÇU — BLOQUANT",
  "CONNECTED — waiting for upstream execution. Queue the workflow once to see a preflight.": "CONNECTÉ — en attente d’exécution en amont. Lancez le workflow pour afficher les vérifications.",
  WAITING: "EN ATTENTE",
  "Connect a MotionScene and queue the workflow.": "Connectez une MotionScene et lancez le workflow.",
  "OmniCam playblast playback": "Lecture du playblast OmniCam",
  "No playblast preview": "Aucun aperçu du playblast",
  "Connected playblast preview": "Aperçu du playblast connecté",
  "Play or pause playblast": "Lire ou mettre le playblast en pause",
  Play: "Lire",
  "Playblast frame": "Image du playblast",
  Loop: "Boucle",
  Mute: "Muet",
  "Profile preflight": "Vérification du profil",
  "Queue the workflow to validate the selected profile.": "Lancez le workflow pour valider le profil sélectionné.",
  "Compilation target": "Cible de compilation",
  Profile: "Profil",
  "Connect a Motion Scene and Playblast Video output to this Monitor node to compile with an H3 profile.": "Connectez les sorties Motion Scene et Playblast Video à ce Monitor pour compiler avec un profil H3.",
  "Base prompt": "Prompt de base",
  Width: "Largeur",
  Height: "Hauteur",
  "Duration (seconds)": "Durée (secondes)",
  "auto (from shot)": "auto (depuis le plan)",
  Profiles: "Profils",
  "Loading the Monitor profile catalogue.": "Chargement du catalogue des profils Monitor.",
  "Installed capabilities": "Fonctionnalités installées",
  "Capability report available after execution.": "Rapport des fonctionnalités disponible après exécution.",
  "Execution output": "Résultat de l’exécution",
  "OUTPUT NOT EXECUTED": "AUCUNE EXÉCUTION",
  "No preflight checks returned.": "Aucune vérification retournée.",
  "No optional downstream capability detected.": "Aucune fonctionnalité optionnelle détectée.",
  "No Monitor profile is available.": "Aucun profil Monitor disponible.",
  "LIVE PREVIEW": "APERÇU EN DIRECT",
  "NO OUTPUT": "AUCUN RÉSULTAT",
  "OUTPUT GENERATED": "RÉSULTAT GÉNÉRÉ",
  BLOCKED: "BLOQUÉ",
  READY: "PRÊT",
  CONNECTED: "CONNECTÉ",
  "OUTPUT OUTDATED": "RÉSULTAT PÉRIMÉ",
  "Monitor profile information unavailable.": "Informations des profils Monitor indisponibles.",
  Target: "Cible",
  "External / Generic Reference Video": "Vidéo de référence externe / générique",
  "Maximize workbench": "Agrandir l’espace de travail",
  "Close workbench": "Fermer l’espace de travail",
  "Compilation Diff": "Diff de compilation",
  "No mapping-quality diagnostics yet.": "Aucun diagnostic de qualité de correspondance pour l’instant.",
  "Guide Health": "Santé du guide",
  "No guide-health warnings yet.": "Aucun avertissement de santé du guide pour l’instant.",
  "Guide reference index": "Index de référence du guide",
  "Reference Role Matrix": "Matrice des rôles de référence",
  "Declare references OmniCam does not own the media for (an identity image, an action video...). Compiled into the prompt alongside the OmniCam guide.": "Déclarez des références dont OmniCam ne possède pas le média (une image d’identité, une vidéo d’action...). Compilées dans le prompt aux côtés du guide OmniCam.",
  "No additional references declared.": "Aucune référence supplémentaire déclarée.",
  "Add reference": "Ajouter une référence",
  id: "id",
  "Roles this reference is declared for": "Rôles déclarés pour cette référence",
  "Roles this reference explicitly does not carry": "Rôles explicitement exclus pour cette référence",
  "Remove reference": "Supprimer la référence",
  recoverable: "récupérable",
  "No mapping-quality diagnostics for this compile.": "Aucun diagnostic de qualité de correspondance pour cette compilation.",
  "No guide-health warnings.": "Aucun avertissement de santé du guide.",
  "Compiled Prompt": "Prompt compilé",
  Copy: "Copier",
  Copied: "Copié",
  "Queue the workflow, or edit the connected Director live, to compile a prompt.": "Lancez le workflow, ou modifiez le Director connecté en direct, pour compiler un prompt.",
  "Output duration": "Durée de sortie",
  "Recommended video": "Vidéo recommandée",
  "Recorded video": "Vidéo enregistrée",
  "Video duration": "Durée de la vidéo",
  "Video frame rate": "Cadence de la vidéo",
  "Video size": "Taille de la vidéo",
  "not used": "non utilisée",
  "your choice": "à votre choix",
  "Choose it in the Director's Video menu before recording the playblast.": "Choisissez-la dans le menu Vidéo du Director avant d’enregistrer le playblast.",
  "Grey layout is recommended: choose it in the Director's Video menu, then record the playblast again.": "Le Layout gris est recommandé : choisissez-le dans le menu Vidéo du Director, puis réenregistrez le playblast.",
  "Grey layout for a reference-video model; Depth or Contours for a control input (depth or canny ControlNet, VACE, Fun Control, LTX Union Control).": "Layout gris pour un modèle à vidéo de référence ; Profondeur ou Contours pour une entrée de contrôle (ControlNet depth ou canny, VACE, Fun Control, LTX Union Control).",
  "The prompt describes another video. Set the Monitor's Video for the model back to Auto.": "Le prompt décrit une autre vidéo. Remettez « Vidéo pour le modèle » du Monitor sur Auto.",
  "This target receives the camera or the motion tracks. The playblast is only a preview here.": "Cette cible reçoit la caméra ou les pistes de mouvement. Le playblast ne sert ici que d’aperçu."
}, as = {
  "+{count} more": "+{count} autres",
  "Mute or solo cameras to change which previews show here": "Masquez ou isolez des caméras pour choisir les aperçus affichés ici",
  "No path issues detected": "Aucun problème de trajectoire détecté",
  RIGGED: "RIG CONFIGURÉ",
  "No assets match this filter.": "Aucun élément ne correspond à ce filtre.",
  "Loading assets...": "Chargement des éléments…",
  "{n} of {total} assets": "{n} éléments sur {total}",
  "Add asset": "Ajouter l’élément",
  "Could not add the asset": "Impossible d’ajouter l’élément",
  "{name} added": "{name} ajouté",
  "Importing {name}...": "Importation de {name}…",
  "Imported {name}": "{name} importé",
  "Import failed": "Échec de l’importation",
  "OmniCam Director": "OmniCam Director",
  camera: "caméra",
  cameras: "caméras",
  object: "objet",
  objects: "objets",
  "Cannot close Director while a playblast is recording": "Impossible de fermer Director pendant l’enregistrement d’un playblast",
  "OPEN DIRECTOR": "OUVRIR DIRECTOR",
  "Layout reset to defaults": "Disposition par défaut rétablie",
  Source: "Source",
  Track: "Trajectoire",
  Solve: "Résolution",
  Refine: "Affiner",
  Select: "Sélectionner",
  Orbit: "Orbite",
  Pan: "Déplacement latéral",
  Dolly: "Travelling",
  "Describe the shot": "Décrivez le plan",
  "Planned changes": "Modifications prévues",
  Preview: "Aperçu",
  Apply: "Appliquer",
  Cancel: "Annuler",
  "Search assets...": "Rechercher des éléments…",
  "Search assets": "Rechercher des éléments",
  Sets: "Décors",
  Characters: "Personnages",
  Props: "Accessoires",
  Decor: "Architecture et nature",
  Vehicles: "Véhicules",
  Animals: "Animaux",
  Helpers: "Repères",
  "Living room": "Salon",
  Bedroom: "Chambre",
  Office: "Bureau",
  Bar: "Bar",
  Corridor: "Couloir",
  "Café terrace": "Terrasse de café",
  "City street": "Rue",
  Park: "Parc",
  "Forest camp": "Campement en forêt",
  "Industrial depot": "Dépôt industriel",
  "{n} sets": "{n} décors",
  "{n} objects, placed as one group": "{n} objets, placés en un seul groupe",
  "File missing": "Fichier absent",
  "The model file is missing": "Le fichier du modèle est absent",
  "Size unknown": "Taille inconnue",
  "Asset name": "Nom de l’élément",
  "Asset type": "Type d’élément",
  "Remove from the library": "Retirer de la bibliothèque",
  "Remove {name} from the library? Its model file stays on disk, so scenes that use it still open.": "Retirer {name} de la bibliothèque ? Le fichier du modèle reste sur le disque : les scènes qui l’utilisent s’ouvrent toujours.",
  "Remove entries without a model file": "Retirer les éléments sans modèle",
  "{n} entries without a model file removed": "{n} éléments sans modèle retirés",
  "Add to scene": "Ajouter à la scène",
  Outliner: "Hiérarchie",
  Agent: "Agent",
  "Restore every resizable panel to its default size": "Rétablir la taille par défaut de chaque panneau redimensionnable",
  "Reset Layout": "Réinitialiser la disposition",
  "Burn labels / annotations into the playblast": "Incruster les étiquettes et annotations dans le playblast",
  "Camera Path Presets — generate an editable path (Orbit, Dolly, Arc, ...)": "Préréglages de trajectoire — générer une trajectoire modifiable (orbite, travelling, arc…)",
  "Camera Path Presets": "Préréglages de trajectoire",
  "Viewport Labels": "Étiquettes de la vue",
  "Labels: Off": "Étiquettes : désactivées",
  "Labels: Selected": "Étiquettes : sélection",
  "Labels: All": "Étiquettes : toutes",
  "Label content": "Contenu de l’étiquette",
  Annotation: "Annotation",
  "Object Name": "Nom de l’objet",
  "Primary Tag": "Tag principal",
  "Could not set the motion": "Impossible de définir le mouvement",
  "No motion (static)": "Aucun mouvement (statique)",
  "No clips in this model": "Ce modèle ne contient aucun clip",
  "Map the rig before baking a pose": "Configurez le rig avant de figer une pose",
  "Baked current frame to pose": "Image courante figée en pose",
  "Clear the motion clip to edit the pose": "Retirez le clip de mouvement pour modifier la pose",
  "Toggle FK pose editing": "Activer ou désactiver l’édition de pose FK",
  "Standing Neutral": "Debout, neutre",
  "Could not set the joint": "Impossible de modifier l’articulation",
  "Save Pose": "Enregistrer la pose",
  "Pose name": "Nom de la pose",
  "Pose saved: {name}": "Pose enregistrée : {name}",
  "Could not save the pose": "Impossible d’enregistrer la pose",
  "— unmapped —": "— non associé —",
  "Humanoid v1 ✓ — all 22 joints mapped": "Humanoid v1 ✓ — les 22 articulations sont associées",
  "Incomplete — {n} joint(s) unmapped": "Incomplet — {n} articulation(s) non associée(s)",
  "Rig is complete": "Le rig est complet",
  "Rig still missing: {list}": "Éléments manquants du rig : {list}",
  "Instantiate this asset from the Asset Browser before mapping its rig": "Ajoutez cet élément depuis la bibliothèque avant de configurer son rig",
  "Rig mapping saved": "Associations du rig enregistrées",
  "Could not save the rig mapping": "Impossible d’enregistrer les associations du rig",
  "Path Component": "Composante de trajectoire",
  "Driven by Look At -- target editing is disabled": "Piloté par Look At — modification de la cible désactivée",
  "No free frame here to insert a key": "Aucune image libre ici pour insérer une clé",
  "Could not insert a key here": "Impossible d’insérer une clé ici",
  "Insert camera path key": "Insérer une clé de trajectoire caméra",
  "Camera path key inserted at frame {frame}": "Clé de trajectoire insérée à l’image {frame}",
  "Need at least two keys to redistribute timing": "Au moins deux clés sont nécessaires pour redistribuer le timing",
  "Not enough frame slots to redistribute this many keys": "Pas assez d’images disponibles pour redistribuer autant de clés",
  "Could not redistribute timing": "Impossible de redistribuer le timing",
  "Redistribute camera path timing": "Redistribuer le timing de la trajectoire caméra",
  "Camera path timing redistributed": "Timing de la trajectoire caméra redistribué",
  "Camera Path Preset": "Préréglage de trajectoire caméra",
  "Not enough frames in the playback range for this preset": "La plage de lecture ne contient pas assez d’images pour ce préréglage",
  "Could not generate that camera path preset": "Impossible de générer cette trajectoire prédéfinie",
  "Apply camera path preset": "Appliquer le préréglage de trajectoire",
  "{preset} camera path generated": "Trajectoire caméra {preset} générée",
  "Animated channel key indicator": "Indicateur de clé du canal animé",
  "Click and drag to scrub Focal Length": "Cliquez et faites glisser pour ajuster la focale",
  "Field of View": "Champ de vision",
  "Position key indicator": "Indicateur de clé de position",
  "Scrub X (Shift: 0.01x, Ctrl: 1.0x)": "Ajuster X (Maj : 0,01×, Ctrl : 1,0×)",
  "Scrub Y (Shift: 0.01x, Ctrl: 1.0x)": "Ajuster Y (Maj : 0,01×, Ctrl : 1,0×)",
  "Scrub Z (Shift: 0.01x, Ctrl: 1.0x)": "Ajuster Z (Maj : 0,01×, Ctrl : 1,0×)",
  "Target key indicator": "Indicateur de clé de cible",
  "Scrub Target X": "Ajuster la cible X",
  "Scrub Target Y": "Ajuster la cible Y",
  "Scrub Target Z": "Ajuster la cible Z",
  "Rotation key indicator": "Indicateur de clé de rotation",
  "Scrub Pitch X": "Ajuster le tangage X",
  "Scrub Yaw Y": "Ajuster le lacet Y",
  "Scrub Roll Z": "Ajuster le roulis Z",
  "Roll key indicator": "Indicateur de clé de roulis",
  "Click and drag to scrub Roll": "Cliquez et faites glisser pour ajuster le roulis",
  "Object position key indicator": "Indicateur de clé de position de l’objet",
  "Object rotation key indicator": "Indicateur de clé de rotation de l’objet",
  "Scrub Rot X": "Ajuster la rotation X",
  "Scrub Rot Y": "Ajuster la rotation Y",
  "Scrub Rot Z": "Ajuster la rotation Z",
  "Object scale key indicator": "Indicateur de clé d’échelle de l’objet",
  "Scrub Scale X": "Ajuster l’échelle X",
  "Scrub Scale Y": "Ajuster l’échelle Y",
  "Scrub Scale Z": "Ajuster l’échelle Z",
  Tags: "Tags",
  "hero, subject": "hero, subject",
  "Machine-semantic tags, comma separated": "Tags sémantiques pour les outils, séparés par des virgules",
  Label: "Étiquette",
  "Visible viewport label": "Étiquette visible dans la vue",
  "Label colour": "Couleur de l’étiquette",
  "Label anchor": "Ancrage de l’étiquette",
  Center: "Centre",
  Bottom: "Bas",
  "Rig Mapper": "Associations du rig",
  "Auto Map": "Association automatique",
  Validate: "Valider",
  "Save Mapping": "Enregistrer les associations",
  Pose: "Pose",
  "Pose preset": "Pose prédéfinie",
  "Edit Pose": "Modifier la pose",
  "Save the current pose": "Enregistrer la pose actuelle",
  "Save Pose…": "Enregistrer la pose…",
  Start: "Début",
  End: "Fin",
  Speed: "Vitesse",
  "Bake current frame to pose": "Figer l’image courante en pose",
  "Authoring preference used by Redistribute Timing; does not change playback speed by itself": "Préférence utilisée par la redistribution du timing ; ne modifie pas directement la vitesse de lecture",
  "Timing Weight": "Poids temporel",
  "Redistribute this camera's key timing across its current frame range using each key's Timing Weight": "Redistribuer les clés de cette caméra sur leur plage actuelle selon leur poids temporel",
  "Redistribute Timing": "Redistribuer le timing",
  "LIVE VIEW": "VUE LIVE",
  "● REC": "● REC",
  "Record the playblast without opening the editor": "Enregistrer le playblast sans ouvrir l’éditeur",
  "The Director editor could not be started": "Impossible de démarrer l’éditeur du Director",
  "Quick camera controls": "Contrôles caméra rapides",
  "Quick Camera": "Caméra rapide",
  Path: "Chemin",
  "Front 3/4 L": "Face 3/4 G",
  "Front 3/4 R": "Face 3/4 D",
  "Profile L": "Profil G",
  "Profile R": "Profil D",
  Low: "Contre-plongée",
  "Lighting role": "Rôle d’éclairage",
  Rim: "Contre-jour",
  Background: "Arrière-plan",
  Practical: "Lumière dans le champ",
  Environment: "Environnement"
}, rs = {
  "Animation: {value1}": "Animation : {value1}",
  "Auto Key {value1}": "Clé automatique {value1}",
  "Bézier handles {value1}": "Poignées de Bézier {value1}",
  "Camera previews {value1}": "Aperçus des caméras {value1}",
  "Camera renamed: {value1}": "Caméra renommée : {value1}",
  "Camera: {value1}": "Caméra : {value1}",
  "Card: {value1}": "Carte : {value1}",
  "Click: set {value1} as primary · Double-click: edit · Right-click: preview actions": "Clic : définir {value1} comme caméra principale · Double-clic : modifier · Clic droit : actions d’aperçu",
  "Copy a {value1} keyframe first": "Copiez d’abord une clé de type {value1}",
  "Currently animating camera: {value1}": "Caméra animée : {value1}",
  "Currently animating object: {value1}": "Objet animé : {value1}",
  "Curve zoom: {value1}%": "Zoom des courbes : {value1} %",
  "Delete {value1} and its {value2} keyframe(s)?": "Supprimer {value1} et ses {value2} clé(s) ?",
  "Duplicating key from {value1}...": "Duplication de la clé de l’image {value1}…",
  "Editing: {value1}": "Édition : {value1}",
  "Encoding frame {value1}/{value2}…": "Encodage de l’image {value1}/{value2}…",
  "Fly speed: {value1}x": "Vitesse de vol : {value1}×",
  "Focused on {value1} at [{value2}]": "Cadrage de {value1} à [{value2}]",
  "Frame {value1} already has a keyframe": "L’image {value1} possède déjà une clé",
  "Frame {value1} · {value2} · Drag: Retime · Alt+Drag: Duplicate": "Image {value1} · {value2} · Glisser : déplacer · Alt+glisser : dupliquer",
  "Key @ {value1} interpolation set to {value2}": "Interpolation de la clé à {value1} définie sur {value2}",
  "Keyframe copied @ {value1}": "Clé copiée à {value1}",
  "Keyframe moved to {value1}": "Clé déplacée à {value1}",
  "Keyframe pasted @ {value1}": "Clé collée à {value1}",
  "Keyframe updated @ {value1}": "Clé mise à jour à {value1}",
  "Loaded keyframe @ {value1}": "Clé chargée à {value1}",
  "No {value1} key selected": "Aucune clé de type {value1} sélectionnée",
  "Object keyframe updated @ {value1}": "Clé de l’objet mise à jour à {value1}",
  "Object renamed: {value1}": "Objet renommé : {value1}",
  "Playblast failed: {value1}": "Échec du playblast : {value1}",
  "Playblast ready: {value1}": "Playblast prêt : {value1}",
  "Playblast: {value1}": "Playblast : {value1}",
  "Selected: {value1}": "Sélection : {value1}",
  "Solo channel {value1}": "Canal isolé : {value1}",
  "Tangent mode: {value1} @ {value2}": "Mode des tangentes : {value1} à {value2}",
  "Timeline zoom: {value1}%": "Zoom de la timeline : {value1} %",
  "Upstream 3D model: {value1}": "Modèle 3D en amont : {value1}",
  "Upstream audio: {value1}": "Audio en amont : {value1}",
  "Upstream {value1}": "Source en amont {value1}",
  "Upstream {value1}: {value2}": "Source en amont {value1} : {value2}",
  "View stored in keyframe @ {value1}": "Vue enregistrée dans la clé à {value1}",
  "View: {value1}{value2}": "Vue : {value1}{value2}",
  "{value1} Bézier tangent handles": "{value1} les poignées de tangentes de Bézier",
  "{value1} Key @ {value2}": "Clé de {value1} à {value2}",
  "{value1} added": "{value1} ajouté",
  "{value1} animation only: {value2} bones, no mesh · skeleton preview": "{value1} : animation seule, {value2} os, aucun maillage · aperçu du squelette",
  "{value1} animation reset": "Animation de {value1} réinitialisée",
  "{value1} deleted": "{value1} supprimé",
  "{value1} interpolation @ {value2}": "Interpolation {value1} à {value2}",
  "{value1} is locked": "{value1} est verrouillé",
  "{value1} key deleted @ {value2}": "Clé de {value1} supprimée à {value2}",
  "{value1} keyframe at frame {value2}": "Clé de {value1} à l’image {value2}",
  "{value1} keys selected": "{value1} clés sélectionnées",
  "{value1} loaded: {value2} mesh{value3}, {value4} vertices": "{value1} chargé : maillages : {value2}, sommets : {value4}",
  "{value1} parented to {value2}": "{value1} rattaché à {value2}",
  "{value1} selected": "{value1} sélectionné",
  "{value1} selected at [{value2}] · Press F to focus": "{value1} sélectionné à [{value2}] · Appuyez sur F pour cadrer",
  "{value1} unparented": "Parent de {value1} retiré",
  "{value1} {value2}": "{value1} {value2}",
  "{value1} {value2} @ {value3}": "{value1} : {value2} à {value3}",
  "{value1} · Keyframe @ F{value2} selected": "{value1} · Clé sélectionnée à l’image {value2}",
  "{value1} · Target aim selected": "{value1} · Cible de visée sélectionnée",
  "{value1}{value2} · {value3}": "{value1}{value2} · {value3}"
}, os = {
  ...es,
  ...rs,
  ...as,
  ...ts,
  ...Qn,
  ...Jn
}, te = ["OmniCam"], Ra = "MajoorOmniCam.Locale", za = "MajoorOmniCam.Defaults.Fps", La = "MajoorOmniCam.Defaults.DurationSeconds", Fa = "MajoorOmniCam.Defaults.Width", Va = "MajoorOmniCam.Defaults.Height", Ba = "MajoorOmniCam.Defaults.RenderMode", Ka = "MajoorOmniCam.Defaults.Encoder", Ga = "MajoorOmniCam.Defaults.PlayblastResolution", qa = "MajoorOmniCam.Playblast.Quality", Ha = "MajoorOmniCam.Defaults.PlayblastLabels", Wa = "MajoorOmniCam.Defaults.GuideCaptureStyle", Ua = "MajoorOmniCam.Proxy.PointDensity", $a = "MajoorOmniCam.Proxy.PointSpread", Xa = "MajoorOmniCam.Proxy.PointColor", Ya = "MajoorOmniCam.Proxy.CardFit", Za = "MajoorOmniCam.Viewport.Quality", Qa = "MajoorOmniCam.Viewport.Adaptive", Ja = "MajoorOmniCam.Viewport.BackgroundColor", er = "MajoorOmniCam.Display.Grid", tr = "MajoorOmniCam.Display.Radar", ar = "MajoorOmniCam.Display.CameraPaths", rr = "MajoorOmniCam.Display.CameraGizmos", or = "MajoorOmniCam.Display.LookAt", nr = "MajoorOmniCam.Display.HelperAxes", sr = "MajoorOmniCam.Display.Gizmo", ir = "MajoorOmniCam.Display.Guides", lr = "MajoorOmniCam.Display.SafeAreas", cr = "MajoorOmniCam.Display.ResolutionGate", dr = "MajoorOmniCam.Display.AspectRatio", mr = "MajoorOmniCam.Display.BurnIn", ur = "MajoorOmniCam.Display.SpeedHeatmap", pr = "MajoorOmniCam.Display.Wireframe", fr = "MajoorOmniCam.Display.Vertices", hr = "MajoorOmniCam.Tools.SelectMode", gr = "MajoorOmniCam.Tools.GizmoMode", yr = "MajoorOmniCam.Tools.GizmoSpace", br = "MajoorOmniCam.Tools.SpatialSnapMode", vr = "MajoorOmniCam.Tools.SpatialGridSize", _r = "MajoorOmniCam.Navigation.Profile", Sr = "MajoorOmniCam.Navigation.FlySpeed", wr = "MajoorOmniCam.Navigation.InvertOrbitY", Cr = "MajoorOmniCam.Navigation.ZoomSensitivity", xr = "MajoorOmniCam.Navigation.OrbitSensitivity", Mr = "MajoorOmniCam.Navigation.PanSensitivity", kr = "MajoorOmniCam.Navigation.DollySensitivity", Ar = "MajoorOmniCam.Navigation.ViewMode", Tr = "MajoorOmniCam.Controls.EnableShortcuts", Dr = "MajoorOmniCam.Timeline.SnapEnabled", Er = "MajoorOmniCam.Timeline.SnapFrames", Ir = "MajoorOmniCam.Timeline.AutoKey", jr = "MajoorOmniCam.Timeline.DefaultInterpolation", Pr = "MajoorOmniCam.Timeline.TimecodeMode", Or = "MajoorOmniCam.Timeline.LoopPlayback", Nr = "MajoorOmniCam.Interface.Density", Rr = "MajoorOmniCam.Interface.PreviewLayout", zr = "MajoorOmniCam.Interface.CameraPreviews", Lr = "MajoorOmniCam.History.Limit", Fr = "MajoorOmniCam.Extractor.DefaultBackend", Vr = "MajoorOmniCam.Monitor.DefaultProfile", Br = "MajoorOmniCam.Agent.Enabled", Kr = "MajoorOmniCam.Agent.MaxOutputTokens", Gr = "MajoorOmniCam.Agent.MaxPlannerSteps";
function P(e, t, a, r, o) {
  return { id: e, category: [...te, t, a], name: a, tooltip: r, type: "boolean", defaultValue: o };
}
function O(e, t, a, r, o, n) {
  return { id: e, category: [...te, t, a], name: a, tooltip: r, type: "combo", options: o, defaultValue: n };
}
function V(e, t, a, r, o, n) {
  return { id: e, category: [...te, t, a], name: a, tooltip: r, type: "slider", attrs: o, defaultValue: n };
}
function ns({
  onLocaleChange: e,
  onQualityChange: t,
  onAdaptiveChange: a,
  onNavigationProfileChange: r,
  onUiDensityChange: o,
  onUndoLimitChange: n,
  onBgColorChange: s,
  onFlySpeedChange: i,
  onInvertOrbitYChange: l,
  onZoomSensitivityChange: c,
  onOrbitSensitivityChange: u,
  onPanSensitivityChange: p,
  onDollySensitivityChange: d,
  onCameraViewVisibleChange: f,
  onAgentEnabledChange: m
} = {}) {
  return [
    {
      id: Ra,
      category: [...te, "Language", "Viewport language"],
      name: "Viewport language",
      tooltip: "Language of the OmniCam Director viewport. 'Follow ComfyUI' uses the ComfyUI locale.",
      type: "combo",
      options: [
        { text: "Follow ComfyUI", value: "auto" },
        { text: "English", value: "en" },
        { text: "Français", value: "fr" }
      ],
      defaultValue: "auto",
      onChange: () => e?.()
    },
    V(
      za,
      "Defaults",
      "Default FPS",
      "Frame rate applied to newly created Director nodes.",
      { min: 1, max: 120, step: 1 },
      24
    ),
    V(
      La,
      "Defaults",
      "Default duration (seconds)",
      "Timeline duration applied to newly created Director nodes.",
      { min: 1, max: 120, step: 1 },
      5
    ),
    V(
      Fa,
      "Defaults",
      "Default width",
      "Output width applied to newly created Director nodes.",
      { min: 64, max: 4096, step: 16 },
      1280
    ),
    V(
      Va,
      "Defaults",
      "Default height",
      "Output height applied to newly created Director nodes.",
      { min: 64, max: 4096, step: 16 },
      720
    ),
    O(
      Ba,
      "Defaults",
      "Default view",
      "How the viewport is drawn in newly created Director nodes. It never changes the recorded video.",
      [
        { text: "Solid", value: "solid" },
        { text: "Textured", value: "textured" },
        { text: "Wireframe", value: "wireframe" },
        { text: "Lit", value: "lit" }
      ],
      "solid"
    ),
    O(
      Ka,
      "Defaults",
      "Default playblast encoder",
      "WebCodecs is deterministic; realtime is the MediaRecorder fallback.",
      [
        { text: "WebCodecs (deterministic)", value: "auto" },
        { text: "Realtime fallback", value: "realtime" }
      ],
      "auto"
    ),
    O(
      Ga,
      "Defaults",
      "Default playblast resolution",
      "Drawing-buffer size of the recorded playblast. 'Match node output' locks it to the node's width x height.",
      [
        { text: "Viewport (fast)", value: "viewport" },
        { text: "Half of node output", value: "half" },
        { text: "Match node output", value: "output" },
        { text: "2x node output (sharp)", value: "double" }
      ],
      "viewport"
    ),
    O(
      qa,
      "Defaults",
      "Default playblast quality",
      "Encoder quality target for newly created Director playblasts.",
      [
        { text: "Low (smaller file)", value: "low" },
        { text: "Balanced", value: "balanced" },
        { text: "High", value: "high" }
      ],
      "balanced"
    ),
    P(
      Ha,
      "Defaults",
      "Burn labels / annotations into the playblast",
      "Paints the viewport Labels overlay onto the recorded frames (they are hidden by default for a clean capture).",
      !1
    ),
    O(
      Wa,
      "Defaults",
      "Default video for the model",
      "What a playblast records in newly created Director nodes, whatever the view shows.",
      [
        { text: "Grey layout", value: "clay" },
        { text: "Depth", value: "depth_map" },
        { text: "Contours", value: "edges" },
        { text: "Lit render", value: "beauty_reference" },
        { text: "Normals", value: "normal_map" }
      ],
      "clay"
    ),
    O(
      Ua,
      "Proxy",
      "Default point density",
      "Point count of the depth cues.",
      ["none", "sparse", "balanced", "dense", "ultra"],
      "balanced"
    ),
    O(
      $a,
      "Proxy",
      "Default point spread",
      "How the reference points are distributed around the scene.",
      [
        { text: "All views (full 3D)", value: "all_views" },
        { text: "Ground + low angle", value: "ground_focus" },
        { text: "Spherical dome", value: "dome" }
      ],
      "all_views"
    ),
    {
      id: Xa,
      category: [...te, "Proxy", "Default point colour"],
      name: "Default point colour",
      tooltip: "Colour of the reference point field.",
      type: "color",
      defaultValue: "cbd5e1"
    },
    O(
      Ya,
      "Proxy",
      "Default card fit",
      "How media is fitted inside a subject card.",
      [
        { text: "Fit (contain)", value: "contain" },
        { text: "Fill (cover)", value: "cover" },
        { text: "Stretch", value: "stretch" }
      ],
      "contain"
    ),
    {
      id: Za,
      category: [...te, "Viewport", "Studio quality"],
      name: "Studio quality",
      tooltip: "Image-based lighting and soft shadows in the editing viewport. Lower it on a modest GPU.",
      type: "combo",
      options: [
        { text: "Low (no shadows)", value: "low" },
        { text: "Balanced", value: "balanced" },
        { text: "High (2048px shadows)", value: "high" }
      ],
      defaultValue: "balanced",
      onChange: (h) => t?.(h)
    },
    {
      ...P(
        Qa,
        "Viewport",
        "Drop quality when the viewport stutters",
        "Steps the studio quality down automatically if navigation falls below ~40fps, and leaves it there for the session.",
        !0
      ),
      onChange: () => a?.()
    },
    {
      id: Ja,
      category: [...te, "Viewport", "Default background colour"],
      name: "Default background colour",
      tooltip: "Viewport background. Leave it at the default to keep the studio sky.",
      type: "color",
      defaultValue: "121212",
      onChange: (h) => s?.(h)
    },
    P(
      er,
      "Display",
      "Show grid by default",
      "Shows the viewport floor grid on newly created Director nodes.",
      !0
    ),
    P(
      tr,
      "Display",
      "Show camera mini-map by default",
      "Shows the radar mini-map on newly created Director nodes.",
      !0
    ),
    P(
      ar,
      "Display",
      "Show camera paths by default",
      "Shows camera trajectories on newly created Director nodes.",
      !0
    ),
    P(
      rr,
      "Display",
      "Show camera gizmos by default",
      "Shows camera bodies and frustums on newly created Director nodes.",
      !0
    ),
    P(
      or,
      "Display",
      "Show look-at targets by default",
      "Shows camera look-at lines and target crosshairs on newly created Director nodes.",
      !0
    ),
    P(
      nr,
      "Display",
      "Show helper axes by default",
      "Shows null-object axis helpers on newly created Director nodes.",
      !0
    ),
    P(
      sr,
      "Display",
      "Show transform gizmo by default",
      "Shows transform and axis gizmos on newly created Director nodes.",
      !0
    ),
    P(
      ir,
      "Display",
      "Show rule-of-thirds guides by default",
      "Shows the rule-of-thirds grid and centre crosshair in camera view.",
      !0
    ),
    P(
      lr,
      "Display",
      "Show safe areas by default",
      "Shows the 90% action-safe and 80% title-safe rectangles.",
      !1
    ),
    P(
      cr,
      "Display",
      "Show resolution gate by default",
      "Masks the viewport down to the node's output width x height.",
      !1
    ),
    O(
      dr,
      "Display",
      "Default aspect ratio",
      "Framing ratio used by the resolution gate. 'Auto' follows the node output.",
      ["auto", "16:9", "4:3", "1:1", "9:16", "2.39:1"],
      "auto"
    ),
    P(
      mr,
      "Display",
      "Show burn-in data by default",
      "Overlays frame, fps, FOV and render mode along the bottom of the viewport.",
      !1
    ),
    P(
      ur,
      "Display",
      "Show speed map by default",
      "Colours the camera path by travel speed.",
      !1
    ),
    P(
      pr,
      "Display",
      "Show wireframe by default",
      "Draws mesh edges over scene objects. Skinned models follow their animation.",
      !1
    ),
    P(
      fr,
      "Display",
      "Show mesh vertices by default",
      "Draws mesh vertices as points over scene objects.",
      !1
    ),
    O(
      hr,
      "Tools",
      "Default selection mode",
      "Component level the viewport selects at.",
      ["object", "vertex", "edge", "face"],
      "object"
    ),
    O(
      gr,
      "Tools",
      "Default transform mode",
      "Transform the gizmo starts in.",
      ["translate", "rotate", "scale"],
      "translate"
    ),
    O(
      yr,
      "Tools",
      "Default gizmo space",
      "World-aligned axes, or the selected object's own orientation.",
      ["world", "local"],
      "world"
    ),
    O(
      br,
      "Tools",
      "Default spatial snapping",
      "Snap dragged transforms to a grid increment or to nearby vertices.",
      [
        { text: "Off", value: "none" },
        { text: "Grid", value: "grid" },
        { text: "Vertex", value: "vertex" }
      ],
      "none"
    ),
    V(
      vr,
      "Tools",
      "Default snap grid size",
      "Grid increment used by spatial grid snapping, in scene units.",
      { min: 0.01, max: 10, step: 0.01 },
      0.5
    ),
    {
      ...O(
        _r,
        "Navigation",
        "Default navigation profile",
        "Viewport navigation profile applied to newly created Director nodes.",
        [
          { text: "Maya", value: "maya" },
          { text: "Blender", value: "blender" },
          { text: "Simple (mouse only)", value: "simple" }
        ],
        "simple"
      ),
      onChange: (h) => r?.(h)
    },
    {
      ...V(
        Sr,
        "Navigation",
        "Default fly speed",
        "WASD / QE fly speed applied to newly created Director nodes.",
        { min: 0.05, max: 5, step: 0.05 },
        1
      ),
      onChange: (h) => i?.(h)
    },
    {
      ...P(
        wr,
        "Navigation",
        "Invert vertical orbit (Invert Y)",
        "Invert the vertical axis when orbiting the viewport.",
        !1
      ),
      onChange: (h) => l?.(h)
    },
    {
      ...V(
        Cr,
        "Navigation",
        "Mouse wheel zoom sensitivity",
        "Multiplier for mouse wheel zoom speed in the viewport.",
        { min: 0.2, max: 3, step: 0.1 },
        1
      ),
      onChange: (h) => c?.(h)
    },
    {
      ...V(
        xr,
        "Navigation",
        "Orbit rotation sensitivity",
        "Multiplier for camera orbit rotation speed in the viewport.",
        { min: 0.2, max: 3, step: 0.1 },
        1
      ),
      onChange: (h) => u?.(h)
    },
    {
      ...V(
        Mr,
        "Navigation",
        "Pan sensitivity",
        "Multiplier for viewport pan gestures.",
        { min: 0.2, max: 3, step: 0.1 },
        1
      ),
      onChange: (h) => p?.(h)
    },
    {
      ...V(
        kr,
        "Navigation",
        "Dolly drag sensitivity",
        "Multiplier for middle-button and Alt-drag dolly gestures.",
        { min: 0.2, max: 3, step: 0.1 },
        1
      ),
      onChange: (h) => d?.(h)
    },
    O(
      Ar,
      "Navigation",
      "Default view",
      "View a newly created Director node opens in.",
      ["camera", "perspective", "front", "back", "top", "bottom", "right", "left"],
      "perspective"
    ),
    P(
      Tr,
      "Controls",
      "Enable OmniCam shortcuts",
      "Lets OmniCam consume viewport and timeline keyboard shortcuts while a Director is focused.",
      !0
    ),
    P(
      Dr,
      "Timeline",
      "Enable timeline snapping by default",
      "Snaps dragged keyframes to the frame increment below.",
      !0
    ),
    V(
      Er,
      "Timeline",
      "Default timeline snap",
      "Frame increment used by timeline snapping on newly created Director nodes.",
      { min: 1, max: 24, step: 1 },
      1
    ),
    P(
      Ir,
      "Timeline",
      "Enable Auto Key by default",
      "Enables Auto Key on newly created Director nodes.",
      !1
    ),
    O(
      jr,
      "Timeline",
      "Default key interpolation",
      "Interpolation mode assigned to newly created camera and object keyframes.",
      ["ease", "smooth", "bezier", "linear", "ease_in", "ease_out", "hold"],
      "ease"
    ),
    O(
      Pr,
      "Timeline",
      "Default time display",
      "Elapsed time, or HH:MM:SS:FF timecode.",
      [
        { text: "Time (mm:ss.ms)", value: "time" },
        { text: "Timecode (hh:mm:ss:ff)", value: "timecode" }
      ],
      "time"
    ),
    P(
      Or,
      "Timeline",
      "Loop playback by default",
      "Restarts playback at the first frame instead of stopping at the last.",
      !1
    ),
    {
      ...O(
        Nr,
        "Interface",
        "Default interface density",
        "How much of the editor chrome is shown.",
        [
          { text: "Basic", value: "basic" },
          { text: "Animation", value: "animation" },
          { text: "Advanced", value: "advanced" }
        ],
        "animation"
      ),
      onChange: (h) => o?.(h)
    },
    O(
      Rr,
      "Interface",
      "Default camera preview layout",
      "How the camera preview tiles are arranged.",
      [
        { text: "Auto strip", value: "auto" },
        { text: "Single", value: "1" },
        { text: "Side by side", value: "2" },
        { text: "Quad", value: "4" }
      ],
      "auto"
    ),
    {
      ...P(
        zr,
        "Interface",
        "Show camera previews by default",
        "Opens newly created Director nodes with the camera preview strip visible.",
        !0
      ),
      onChange: (h) => f?.(h)
    },
    {
      ...V(
        Lr,
        "History",
        "Undo history limit",
        "Maximum number of Undo steps held by each Director editor.",
        { min: 10, max: 500, step: 10 },
        100
      ),
      onChange: (h) => n?.(h)
    },
    O(
      Fr,
      "Defaults",
      "Default extractor tracker",
      "Default tracking backend for OmniCam Extractor.",
      [
        { text: "Auto (first one installed)", value: "auto" },
        { text: "PyColmap (SfM feature matching)", value: "pycolmap" },
        { text: "OpenCV / SIFT (visual odometry)", value: "opencv_sift" }
      ],
      "auto"
    ),
    O(
      Vr,
      "Defaults",
      "Default monitor profile",
      "Default compilation profile for OmniCam Monitor.",
      [
        { text: "Wan 2.1 Native Camera (Trajectory/Plücker)", value: "wan_camera_native" },
        { text: "MiniMax Hailuo H3 (Omni Reference)", value: "minimax_h3" },
        { text: "LTX-Video Motion Profile", value: "ltx_motion" },
        { text: "Generic Video Reference", value: "generic_video" }
      ],
      "wan_camera_native"
    ),
    {
      ...P(
        Br,
        "Agent",
        "Enable built-in Agent",
        "Enables the OmniCam Director Agent panel. The external Agent Contract v1 bridge is a separate concern and stays available either way.",
        !0
      ),
      onChange: () => m?.()
    },
    V(
      Kr,
      "Agent",
      "Max output tokens",
      "Maximum tokens the connected language model generates per step.",
      { min: 512, max: 32768, step: 512 },
      4096
    ),
    V(
      Gr,
      "Agent",
      "Max planner steps",
      "Maximum bounded Agent iterations.",
      { min: 1, max: 12, step: 1 },
      6
    )
  ];
}
const qr = ns({
  onLocaleChange: () => Hr(),
  onQualityChange: (e) => Ut(e),
  onAdaptiveChange: () => Ut(),
  onAgentEnabledChange: () => us()
});
let Ct = null;
function H(e, t) {
  try {
    const a = Ct?.extensionManager?.setting?.get(e);
    return a ?? t;
  } catch {
    return t;
  }
}
function ss(e, t) {
  try {
    Ct?.extensionManager?.setting?.set?.(e, t);
  } catch (a) {
    console.warn("OmniCam: writeSetting failed", e, t, a);
  }
}
function Ul(e, t) {
  return H(e, t);
}
function $l() {
  for (const e of qr)
    e.defaultValue !== void 0 && (ss(e.id, e.defaultValue), e.onChange?.(e.defaultValue));
}
function B(e, t, a, r, o = !1) {
  const n = Number(H(e, t)), s = Number.isFinite(n) ? Math.min(r, Math.max(a, n)) : t;
  return o ? Math.round(s) : s;
}
function N(e, t) {
  const a = H(e, t);
  return typeof a == "boolean" ? a : t;
}
function z(e, t, a) {
  const r = String(H(e, t));
  return a.includes(r) ? r : t;
}
function Wt(e, t) {
  const a = String(H(e, t) || "").trim(), r = a.startsWith("#") ? a.slice(1) : a;
  return /^[0-9a-fA-F]{6}$/.test(r) ? `#${r.toLowerCase()}` : t;
}
function Hr() {
  const e = String(H(Ra, "auto")), t = String(H("Comfy.Locale", "en") || "en").slice(0, 2).toLowerCase(), a = e === "auto" ? t : e, r = a !== _o();
  if (vo(a), !!r) {
    for (const o of $)
      if (!o.disposed)
        try {
          o.syncFromWidgets?.(!1), o.refreshKeys?.(), o.refreshObjects?.(), o.refreshInspector?.(), o.render?.(), o.setStatus?.(_("Language updated — reload the workflow to translate every label."));
        } catch (n) {
          console.warn("OmniCam: live locale refresh failed", n);
        }
  }
}
const $ = /* @__PURE__ */ new Set();
function is(e) {
  $.add(e);
}
function Xl(e) {
  $.delete(e);
}
function ls() {
  for (const e of $)
    if (!e.disposed) return !0;
  return !1;
}
function cs(e) {
  for (const t of $)
    if (!t.disposed && (t.drag || t.boxSelection || t.gizmoDrag || t.activePointerId != null))
      return t;
  if (e instanceof Node) {
    for (const t of $)
      if (!t.disposed && t.root?.contains(e)) return t;
  }
  if ($.size === 1) {
    const [t] = $;
    if (t && !t.disposed) return t;
  }
  return null;
}
function Wr() {
  return String(H(Za, "balanced"));
}
function ds() {
  return H(Qa, !0) !== !1;
}
function ms() {
  return H(Tr, !0) !== !1;
}
function Ut(e = Wr()) {
  for (const t of $)
    t.disposed || (Ur(t), t.requestRender ? t.requestRender("quality") : t.render?.(), t.renderCameraView?.());
}
function Yl() {
  return ps().enabled;
}
function us() {
  for (const e of $)
    e.disposed || e.assetBrowser?.syncAgentAvailability?.();
}
function ps() {
  return {
    enabled: N(Br, !0),
    maxOutputTokens: B(Kr, 4096, 512, 32768, !0),
    maxPlannerSteps: B(Gr, 6, 1, 12, !0)
  };
}
function fs() {
  return {
    fps: B(za, 24, 1, 120, !0),
    durationSeconds: B(La, 5, 1, 120, !0),
    width: B(Fa, 1280, 64, 4096, !0),
    height: B(Va, 720, 64, 4096, !0),
    renderMode: wa(H(Ba, "solid")),
    encoder: String(H(Ka, "auto")),
    playblastResolution: z(Ga, "output", ["viewport", "half", "output", "double"]),
    playblastQuality: z(qa, "balanced", ["low", "balanced", "high"]),
    playblastLabels: N(Ha, !1),
    guideCaptureStyle: Ca(H(Wa, "clay")),
    pointDensity: z(Ua, "balanced", ["none", "sparse", "balanced", "dense", "ultra"]),
    pointSpread: z($a, "all_views", ["all_views", "ground_focus", "dome"]),
    pointColor: Wt(Xa, "#cbd5e1"),
    cardFit: z(Ya, "contain", ["contain", "cover", "stretch"]),
    backgroundColor: Wt(Ja, "#121212"),
    showGrid: N(er, !0),
    showRadar: N(tr, !0),
    showCameraPaths: N(ar, !0),
    showCameraGizmos: N(rr, !0),
    showLookAt: N(or, !0),
    showHelperAxes: N(nr, !0),
    showGizmo: N(sr, !0),
    guides: N(ir, !0),
    safeAreas: N(lr, !1),
    resolutionGate: N(cr, !1),
    aspectRatio: z(dr, "auto", ["auto", "16:9", "4:3", "1:1", "9:16", "2.39:1"]),
    burnIn: N(mr, !1),
    speedHeatmap: N(ur, !1),
    showWireframe: N(pr, !1),
    showVertices: N(fr, !1),
    selectMode: z(hr, "object", ["object", "vertex", "edge", "face"]),
    gizmoMode: z(gr, "translate", ["translate", "rotate", "scale"]),
    gizmoSpace: z(yr, "world", ["world", "local"]),
    spatialSnapMode: z(br, "none", ["none", "grid", "vertex"]),
    spatialGridSize: B(vr, 0.5, 0.01, 100),
    navigationProfile: z(_r, "simple", ["maya", "blender", "simple"]),
    flySpeed: B(Sr, 1, 0.05, 5),
    invertOrbitY: N(wr, !1),
    zoomSensitivity: B(Cr, 1, 0.2, 3),
    orbitSensitivity: B(xr, 1, 0.2, 3),
    panSensitivity: B(Mr, 1, 0.2, 3),
    dollySensitivity: B(kr, 1, 0.2, 3),
    viewMode: z(Ar, "perspective", ["camera", "perspective", "front", "back", "top", "bottom", "right", "left"]),
    snapEnabled: N(Dr, !0),
    snapFrames: B(Er, 1, 1, 24, !0),
    autoKey: N(Ir, !1),
    defaultInterpolation: z(jr, "ease", ["ease", "smooth", "bezier", "linear", "ease_in", "ease_out", "hold"]),
    timecodeMode: z(Pr, "time", ["time", "timecode"]),
    loopPlayback: N(Or, !1),
    uiDensity: z(Nr, "animation", ["basic", "animation", "advanced"]),
    previewLayout: z(Rr, "auto", ["auto", "1", "2", "4"]),
    cameraViewVisible: N(zr, !0),
    undoLimit: B(Lr, 100, 10, 500, !0),
    extractorBackend: z(Fr, "auto", ["auto", "pycolmap", "opencv_sift"]),
    monitorProfile: z(Vr, "wan_camera_native", ["wan_camera_native", "minimax_h3", "ltx_motion", "generic_video"])
  };
}
function hs(e) {
  Ct = e, bo("fr", os), Hr();
}
function Ur(e) {
  const t = Wr(), a = ds();
  for (const r of [e.webgl, e.cameraWebgl])
    r && (r.adaptiveQuality = a, r.onQualityDowngrade = (o) => e.setStatus?.(
      _("Studio quality lowered to {level} to keep the viewport responsive").replace("{level}", o)
    ), r.setViewportQuality?.(t));
}
function Zl(e) {
  is(e), Ur(e);
}
function gs(e) {
  const t = fs();
  e.fpsWidget && (e.fpsWidget.value = t.fps), e.durationWidget && (e.durationWidget.value = t.durationSeconds), e.widthWidget && (e.widthWidget.value = t.width), e.heightWidget && (e.heightWidget.value = t.height), e.modeWidget && (e.modeWidget.value = t.renderMode);
  const a = e.root?.querySelector('[data-role="encoder"]');
  a && (a.value = t.encoder), e.cameraSpeed = t.flySpeed, e.history && (e.history.limit = t.undoLimit), Object.assign(e.state, {
    playblast_resolution: t.playblastResolution,
    playblast_quality: t.playblastQuality,
    playblast_labels: t.playblastLabels,
    guide_capture_style: t.guideCaptureStyle,
    point_density: t.pointDensity,
    point_spread: t.pointSpread,
    point_color: t.pointColor,
    card_fit: t.cardFit,
    viewport_bg_color: t.backgroundColor,
    show_grid: t.showGrid,
    show_radar: t.showRadar,
    show_camera_paths: t.showCameraPaths,
    show_camera_gizmos: t.showCameraGizmos,
    show_look_at: t.showLookAt,
    show_helper_axes: t.showHelperAxes,
    show_gizmo: t.showGizmo,
    guides: t.guides,
    safe_areas: t.safeAreas,
    resolution_gate: t.resolutionGate,
    aspect_ratio: t.aspectRatio,
    burn_in: t.burnIn,
    speed_heatmap: t.speedHeatmap,
    show_wireframe: t.showWireframe,
    show_vertices: t.showVertices,
    select_mode: t.selectMode,
    gizmo_mode: t.gizmoMode,
    gizmo_space: t.gizmoSpace,
    spatial_snap_mode: t.spatialSnapMode,
    spatial_grid_size: t.spatialGridSize,
    navigation_profile: t.navigationProfile,
    invert_orbit_y: t.invertOrbitY,
    zoom_sensitivity: t.zoomSensitivity,
    orbit_sensitivity: t.orbitSensitivity,
    pan_sensitivity: t.panSensitivity,
    dolly_sensitivity: t.dollySensitivity,
    view_mode: t.viewMode,
    snap_enabled: t.snapEnabled,
    snap_frames: t.snapFrames,
    auto_key: t.autoKey,
    default_interpolation: t.defaultInterpolation,
    timecode_mode: t.timecodeMode,
    loop_playback: t.loopPlayback,
    ui_density: t.uiDensity,
    preview_layout: t.previewLayout,
    camera_view_visible: t.cameraViewVisible,
    extractor_backend: t.extractorBackend,
    monitor_profile: t.monitorProfile
  }), e.syncFromWidgets ? e.syncFromWidgets() : e.flushToWidgets?.({ immediate: !0 });
}
const ys = `
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying vec3 vSurfaceNormal;
varying vec3 vSurfacePosition;
void main() {
  #include <morphinstance_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vSurfaceNormal = transformedNormal;
  vSurfacePosition = mvPosition.xyz;
}`, bs = `
uniform bool perspective;
varying vec3 vSurfaceNormal;
varying vec3 vSurfacePosition;
void main() {
  vec3 normal = dot(vSurfaceNormal, vSurfaceNormal) > 1e-6
    ? normalize(vSurfaceNormal)
    : normalize(cross(dFdx(vSurfacePosition), dFdy(vSurfacePosition)));
  if (!gl_FrontFacing) normal = -normal;
  float depth = max(-vSurfacePosition.z, 1e-4);
  gl_FragColor = vec4(normal, perspective ? 1.0 / depth : depth);
}`, vs = `
uniform sampler2D surface;
uniform vec2 texel;
uniform float radius;
varying vec2 vUv;
float edgeAt(vec2 uv) {
  vec4 center = texture2D(surface, uv);
  vec4 left = texture2D(surface, uv - vec2(radius, 0.0) * texel);
  vec4 right = texture2D(surface, uv + vec2(radius, 0.0) * texel);
  vec4 down = texture2D(surface, uv - vec2(0.0, radius) * texel);
  vec4 up = texture2D(surface, uv + vec2(0.0, radius) * texel);
  if (center.a + left.a + right.a + down.a + up.a == 0.0) return 0.0;
  if (min(center.a, min(min(left.a, right.a), min(down.a, up.a))) == 0.0) return 1.0;
  float facing = min(min(dot(center.xyz, left.xyz), dot(center.xyz, right.xyz)),
    min(dot(center.xyz, down.xyz), dot(center.xyz, up.xyz)));
  float step = max(abs(left.a + right.a - 2.0 * center.a), abs(down.a + up.a - 2.0 * center.a)) / center.a;
  return max(smoothstep(0.12, 0.3, 1.0 - facing), smoothstep(0.02, 0.05, step));
}
void main() {
  vec2 offset = texel * 0.5;
  float edge = edgeAt(vUv + offset) + edgeAt(vUv - offset)
    + edgeAt(vUv + vec2(offset.x, -offset.y)) + edgeAt(vUv + vec2(-offset.x, offset.y));
  gl_FragColor = vec4(vec3(edge * 0.25), 1.0);
}`, _s = 1920;
class Ss {
  constructor(t) {
    this.THREE = t, this.surface = new t.ShaderMaterial({
      vertexShader: ys,
      fragmentShader: bs,
      uniforms: { perspective: { value: !0 } },
      side: t.DoubleSide
    }), this.edge = new t.ShaderMaterial({
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      fragmentShader: vs,
      uniforms: { surface: { value: null }, texel: { value: new t.Vector2() }, radius: { value: 1 } },
      depthTest: !1,
      depthWrite: !1
    }), this.scene = new t.Scene(), this.quad = new t.Mesh(new t.PlaneGeometry(2, 2), this.edge), this.quad.frustumCulled = !1, this.scene.add(this.quad), this.camera = new t.OrthographicCamera(-1, 1, 1, -1, 0, 1), this.target = null;
  }
  /** `drawScene` renders the scene with this pass's surface material. */
  render(t, a, r, o, n) {
    const { THREE: s } = this, i = r > _s ? 1 : 2;
    this.target ||= new s.WebGLRenderTarget(1, 1, {
      type: s.HalfFloatType,
      minFilter: s.NearestFilter,
      magFilter: s.NearestFilter
    }), this.target.setSize(r * i, o * i), this.surface.uniforms.perspective.value = !!a.isPerspectiveCamera;
    const l = t.getClearAlpha();
    t.setClearAlpha(0), t.setRenderTarget(this.target);
    try {
      n();
    } finally {
      t.setRenderTarget(null), t.setClearAlpha(l);
    }
    this.edge.uniforms.surface.value = this.target.texture, this.edge.uniforms.texel.value.set(1 / (r * i), 1 / (o * i)), this.edge.uniforms.radius.value = Math.max(1, o * i / 1080), t.render(this.scene, this.camera);
  }
  dispose() {
    this.target?.dispose(), this.surface.dispose(), this.edge.dispose(), this.quad.geometry.dispose();
  }
}
const ws = Object.freeze(["depth_map", "edges", "normal_map"]);
function Cs(e) {
  return ws.includes(e);
}
const xs = 160, Ms = 24, ks = `
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
varying float vDepth;
void main() {
  #include <morphinstance_vertex>
  #include <skinbase_vertex>
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vDepth = -mvPosition.z;
  gl_PointSize = 3.0;
}`, As = `
uniform float near;
uniform float far;
uniform bool raw;
varying float vDepth;
void main() {
  if (raw) { gl_FragColor = vec4(vDepth, 0.0, 0.0, 1.0); return; }
  float value = far - near < 1e-4 ? 1.0 : (1.0 / vDepth - 1.0 / far) / (1.0 / near - 1.0 / far);
  gl_FragColor = vec4(vec3(clamp(value, 0.0, 1.0)), 1.0);
}`;
function Ts(e, t = null) {
  let a = t?.near ?? 1 / 0, r = t?.far ?? 0;
  for (let o = 0; o < e.length; o += 4) {
    const n = e[o];
    n <= 0 || (n < a && (a = n), n > r && (r = n));
  }
  return r > 0 ? { near: a, far: r } : t;
}
function Ds(e) {
  const t = Math.max(0, Math.round(e) - 1), a = Math.min(Ms, t + 1);
  return [...new Set(Array.from({ length: a }, (r, o) => Math.round(o * t / Math.max(1, a - 1))))];
}
class Ql {
  constructor(t) {
    this.THREE = t, this.depth = new t.ShaderMaterial({
      vertexShader: ks,
      fragmentShader: As,
      uniforms: { near: { value: 0.1 }, far: { value: 100 }, raw: { value: !1 } },
      side: t.DoubleSide
    }), this.normal = new t.MeshNormalMaterial({ side: t.DoubleSide }), this.edges = new Ss(t), this.black = new t.Color(0), this.range = null;
  }
  /** Runs `draw` with every surface using `material`, without lines or helpers. */
  withMaterial(t, a, r, o = this.black) {
    const n = [];
    t.traverse((l) => {
      const c = l.isLine || l.isSprite || l.isPoints && a !== this.depth;
      l.visible && (c || l.userData.omnicamHelper) && n.push(l);
    });
    for (const l of n) l.visible = !1;
    const { background: s, overrideMaterial: i } = t;
    t.background = o, t.overrideMaterial = a;
    try {
      r();
    } finally {
      t.background = s, t.overrideMaterial = i;
      for (const l of n) l.visible = !0;
    }
  }
  measure(t, a, r, o) {
    const { THREE: n } = this, s = xs, i = Math.max(1, Math.round(s / o)), l = new n.WebGLRenderTarget(s, i, { type: n.FloatType }), c = new Float32Array(s * i * 4);
    this.depth.uniforms.raw.value = !0;
    try {
      this.withMaterial(a, this.depth, () => {
        t.setRenderTarget(l), t.render(a, r), t.readRenderTargetPixels(l, 0, 0, s, i, c);
      });
    } finally {
      this.depth.uniforms.raw.value = !1, t.setRenderTarget(null), l.dispose();
    }
    this.range = Ts(c, this.range);
  }
  render(t, a, r, o, n, s) {
    if (o === "edges") {
      this.edges.render(t, r, n, s, () => {
        this.withMaterial(a, this.edges.surface, () => t.render(a, r), null);
      });
      return;
    }
    o === "depth_map" && (this.depth.uniforms.near.value = this.range?.near ?? r.near, this.depth.uniforms.far.value = this.range?.far ?? r.far), this.withMaterial(a, o === "depth_map" ? this.depth : this.normal, () => t.render(a, r));
  }
  dispose() {
    this.depth.dispose(), this.normal.dispose(), this.edges.dispose();
  }
}
async function Es(e, t) {
  const a = e.state.guide_capture_style;
  if (Cs(a)) {
    if (!e.webgl) throw new Error("this model video needs WebGL");
    if (a === "depth_map") {
      e.webgl.beginDepthRange();
      try {
        for (const r of Ds(e.state.duration_frames))
          e.setFrame(r, !0), await t(e);
      } finally {
        e.webgl.endDepthRange();
      }
    }
  }
}
function $r(e) {
  e.root.classList.toggle("model-preview", !!e.modelPreview);
  for (const t of e.root.querySelectorAll('[data-act="toggle-model-preview"]'))
    t.classList.toggle("active", !!e.modelPreview), t.setAttribute("aria-pressed", String(!!e.modelPreview));
  e.runtime?.dispatchEvent(new CustomEvent("modelpreviewchange", { detail: { active: !!e.modelPreview } }));
}
async function Xr(e) {
  if (!e.modelPreview || e.recording) return;
  e.resizeCanvas();
  const t = e.frame;
  try {
    await Es(e, () => e.waitForMediaFrame());
  } catch (a) {
    Xe(e), e.setStatus(_("Model preview failed: {value1}", { value1: a.message || a }));
    return;
  }
  e.setFrame(t, !0), e.setStatus(_("Model preview: exactly what the playblast records"));
}
function Xe(e) {
  e.modelPreview && (e.modelPreview = !1, $r(e), e.resizeCanvas(), e.render());
}
async function Is(e) {
  if (!e.recording) {
    if (e.modelPreview) {
      Xe(e);
      return;
    }
    e.stopPlay(), e.modelPreview = !0, $r(e), await Xr(e);
  }
}
const Jl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  leaveModelPreview: Xe,
  refreshModelPreview: Xr,
  toggleModelPreview: Is
}, Symbol.toStringTag, { value: "Module" }));
function Ve() {
  return {
    cameraId: null,
    frames: /* @__PURE__ */ new Set(),
    primaryFrame: null,
    component: "position"
    // "position" | "target"
  };
}
function js(e, { cameraId: t, frame: a, additive: r = !1 } = {}) {
  const o = e || Ve(), n = o.cameraId === t;
  if (!r || !n)
    return { cameraId: t, frames: /* @__PURE__ */ new Set([a]), primaryFrame: a, component: o.component || "position" };
  const s = new Set(o.frames);
  if (s.has(a)) {
    s.delete(a);
    let i = o.primaryFrame;
    return s.size ? i === a && (i = Math.max(...s)) : i = null, { ...o, frames: s, primaryFrame: i };
  }
  return s.add(a), { ...o, cameraId: t, frames: s, primaryFrame: a };
}
function ec(e, t) {
  const a = e || Ve();
  return t !== "position" && t !== "target" ? a : { ...a, component: t };
}
function tc(e, t) {
  if (!e || !t || e.cameraId !== t.id) return Ve();
  const a = new Set((t.keyframes || []).map((n) => n.frame)), r = new Set([...e.frames].filter((n) => a.has(n)));
  if (!r.size) return Ve();
  const o = r.has(e.primaryFrame) ? e.primaryFrame : Math.max(...r);
  return { cameraId: e.cameraId, frames: r, primaryFrame: o, component: e.component || "position" };
}
function Ps(e, t) {
  return !e || !t || e.cameraId !== t.id || !e.frames.size ? [] : (t.keyframes || []).filter((a) => e.frames.has(a.frame)).sort((a, r) => a.frame - r.frame);
}
function Os(e, t) {
  return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function $t(e, t, a, r, o) {
  const { right: n, up: s, forward: i } = q(t), l = t.position, c = [a[0] - l[0], a[1] - l[1], a[2] - l[2]], u = Os(c, i);
  let p, d;
  if (t.camera_type === "orthographic") {
    const f = 5 / Math.max(0.01, t.zoom || 1), m = f * r / Math.max(1, o);
    p = (e[0] / Math.max(1, r) - 0.5) * 2 * m, d = (0.5 - e[1] / Math.max(1, o)) * 2 * f;
  } else {
    const f = 0.5 * o / Math.tan(Math.max(1e-3, t.fov) * Math.PI / 360);
    p = (e[0] - r / 2) * u / f, d = (o / 2 - e[1]) * u / f;
  }
  return [0, 1, 2].map((f) => l[f] + i[f] * u + n[f] * p + s[f] * d);
}
function Ns(e) {
  return e === "bezier" ? "bezier" : "smooth";
}
function ac(e) {
  for (let t = e?.object; t; t = t.parent)
    if (t.userData?.omnicamPathKey) return t.userData.omnicamPathKey;
  return null;
}
function rc(e) {
  for (let t = e?.object; t; t = t.parent)
    if (t.userData?.omnicamCurveHandle) return t.userData.omnicamCurveHandle;
  return null;
}
function Xt(e, { cameraId: t, frame: a, additive: r = !1 }) {
  e.pathSelection = js(e.pathSelection, { cameraId: t, frame: a, additive: r }), e.selectedKeyFrames = new Set(e.pathSelection.frames), e.selectedKeyFrame = e.pathSelection.primaryFrame, e.editingKeyFrame = null, e.pathSelection.primaryFrame != null && e.setFrame(e.pathSelection.primaryFrame), e.refreshKeys(), e.refreshInspector();
}
function Rs(e, { pointerX: t, pointerY: a, shiftKey: r, altKey: o }) {
  if (o || !e.webgl?.pickPathKey) return !1;
  const n = e.webgl.pickPathKey([t, a]);
  if (!n || e.selectedEntity === "camera" && n.cameraId === e.state.active_camera_id) return !1;
  const s = (e.state.cameras || []).find((l) => l.id === n.cameraId), i = (s?.keyframes || []).find((l) => l.frame === n.frame);
  return i ? (s.id !== e.state.active_camera_id && e.activateCamera(s.id), r ? (Xt(e, { cameraId: s.id, frame: i.frame, additive: !0 }), e.render(), !0) : (e.pathDrag = { cameraId: n.cameraId, frame: n.frame, anchor: [...i.camera.position], startX: t, startY: a, moved: !1, historyCheckpointed: !1 }, e.interactionElement.style && (e.interactionElement.style.cursor = "grabbing"), Xt(e, { cameraId: s.id, frame: i.frame, additive: !1 }), e.render(), !0)) : !1;
}
const zs = 3;
function Ls(e, t, a, r, o) {
  const n = F(e, a, r, o), s = F(t, a, r, o);
  return !n || !s ? !1 : Math.hypot(n[0] - s[0], n[1] - s[1]) < zs;
}
function Fs(e, { pointerX: t, pointerY: a, overHandle: r, viewCamera: o, e: n }) {
  if (!e.webgl?.pickCurveHandle) return !1;
  const s = e.webgl.pickCurveHandle([t, a]);
  if (!s) return !1;
  const i = (e.state.cameras || []).find((u) => u.id === s.cameraId), l = (i?.keyframes || []).findIndex((u) => u.frame === s.frame), c = l >= 0 ? i.keyframes[l] : null;
  return !c || Ls(s.position, c.camera.position, o, e.canvas.width, e.canvas.height) ? !1 : (r && n.stopImmediatePropagation?.(), e.curveHandleDrag = {
    cameraId: s.cameraId,
    frame: s.frame,
    side: s.side,
    anchor: [...c.camera.position],
    prevKey: i.keyframes[l - 1] || null,
    nextKey: i.keyframes[l + 1] || null,
    startX: t,
    startY: a,
    moved: !1,
    historyCheckpointed: !1
  }, e.interactionElement.style && (e.interactionElement.style.cursor = "grabbing"), e.selectKeyframe?.(c), !0);
}
const ve = "orbit", _e = "pan", tt = "dolly";
function Yr(e, t, { includeCtrlFallback: a, includeSimpleLeft: r = a }) {
  const o = !!(t.ctrlKey || t.metaKey);
  if (e === "simple" && !t.altKey && !o && !t.shiftKey) {
    if (t.button === 2) return _e;
    if (t.button === 0) return r ? ve : null;
  }
  return t.button === 1 ? o ? tt : t.shiftKey || t.altKey ? _e : ve : t.button === 2 ? t.altKey && e === "maya" ? tt : null : t.button !== 0 ? null : t.altKey ? o ? tt : t.shiftKey ? _e : ve : o && a ? t.shiftKey ? _e : ve : null;
}
function Vs(e, t, a) {
  const r = xt(e), o = Yr(r, t, { includeCtrlFallback: !0 });
  return o === ve && a?.camera_type === "orthographic" ? _e : o;
}
function Yt(e, t) {
  return e.isNavigatingFly ? !0 : Yr(xt(e), t, { includeCtrlFallback: !1 }) !== null;
}
const Bs = ["maya", "blender", "simple"];
function xt(e) {
  const t = e.state?.navigation_profile;
  return Bs.includes(t) ? t : "maya";
}
function Ks(e, t) {
  const a = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? Math.max(1, t) : 1;
  return Number.isFinite(e.deltaY) ? e.deltaY * a : 0;
}
function Be(e, t) {
  return (e.camera_type === "orthographic" ? 10 / Math.max(0.01, e.zoom || 1) : 2 * W(E(e.position, e.target)) * Math.tan((e.fov || 35) * Math.PI / 360)) / Math.max(1, t);
}
function ke(e) {
  const t = e.activePointerId;
  e.activePointerId = null, t != null && e.interactionElement.hasPointerCapture?.(t) && e.interactionElement.releasePointerCapture(t), e.pointerHit = !1, e.canvas.classList.remove("dragging"), e.interactionElement.style && (e.interactionElement.style.cursor = "default");
}
function Gs(e, t) {
  const a = e?.constraints?.look_at, o = a?.status === void 0 || a?.status === "active" ? a?.object_id || e?.target_object_id : null;
  if (!o) return !1;
  if (!Array.isArray(t)) return !0;
  const n = t.find((s) => s.id === o);
  return !!(n && n.enabled !== !1);
}
function dt(e) {
  const t = Array.isArray(e) ? e.filter((r) => r?.camera?.position) : [];
  if (!t.length) return [0, 0, 0];
  const a = t.reduce((r, o) => x(r, o.camera.position), [0, 0, 0]);
  return T(a, 1 / t.length);
}
function Ke(e, { mode: t, origin: a, delta: r, factors: o, rotationDeg: n }) {
  if (t === "translate") return x(e, r);
  const s = E(e, a);
  return t === "scale" ? x(a, [s[0] * o[0], s[1] * o[1], s[2] * o[2]]) : x(a, xe(s, n));
}
function qs(e, t) {
  return (Array.isArray(e) ? e : []).map((r) => {
    const o = { ...r.camera };
    return Array.isArray(o.position) && (o.position = Ke(o.position, t)), Array.isArray(o.target) && (o.target = Ke(o.target, t)), { ...r, camera: o };
  });
}
function Hs(e, t) {
  let a;
  e.length < 2 ? a = null : t === 0 ? a = E(e[1], e[0]) : t === e.length - 1 ? a = E(e[t], e[t - 1]) : a = E(e[t + 1], e[t - 1]);
  const r = a ? W(a) : 0;
  return r > 1e-6 ? T(a, 1 / r) : [0, 0, -1];
}
function oc(e, t, a) {
  const r = Array.isArray(e) ? e : [], o = t instanceof Set ? t : new Set(t || []), n = !!a?.lookAtActive, s = r.map((i) => {
    const l = i?.camera?.position;
    return Array.isArray(l) ? o.has(i.frame) ? Ke(l, a) : [...l] : l;
  });
  return r.map((i, l) => {
    const c = { ...i.camera };
    if (!o.has(i.frame) || !Array.isArray(c.position)) return { ...i, camera: c };
    const u = c.position, p = c.target;
    if (c.position = s[l], Array.isArray(p))
      if (n)
        c.target = Ke(p, a);
      else {
        const d = W(E(p, u)) || 5, f = Hs(s, l);
        c.target = x(c.position, T(f, d));
      }
    return { ...i, camera: c };
  });
}
function nc(e, t, { delta: a = [0, 0, 0] } = {}) {
  const r = Array.isArray(e) ? e : [], o = t instanceof Set ? t : new Set(t || []);
  return r.map((n) => !o.has(n.frame) || !Array.isArray(n?.camera?.target) ? n : { ...n, camera: { ...n.camera, target: x(n.camera.target, a) } });
}
function Ws(e, t) {
  e.finishCameraEdit(), e.selectedEntity = "camera_path", e.selectedObjectId = null, e.selectedObjectIds = /* @__PURE__ */ new Set(), e.editingKeyFrame = null, e.activateCamera(t.id), e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(_("{name} · whole path selected — move / scale / rotate").replace("{name}", t.name));
}
function Us(e, { baseDrag: t, viewCamera: a, entityPosition: r }) {
  const o = e.activeCameraTrack?.();
  return !o || o.locked || !(o.keyframes?.length >= 1) ? !1 : (e.checkpoint("Transform camera path"), e.gizmoDrag = {
    ...t,
    type: "camera_path",
    historyCheckpointed: !0,
    trackId: o.id,
    origin: dt(o.keyframes),
    baseKeys: o.keyframes.map((n) => ({ ...n, camera: G(n.camera) })),
    viewRight: q(a).right,
    viewUp: q(a).up,
    freeScale: a.camera_type === "orthographic" ? Be(a, e.canvas.height) : W(E(a.position, r)) * (2 * Math.tan((a.fov || 35) * Math.PI / 360)) / e.canvas.height
  }, !0);
}
function $s(e, { pointer: t, deltaPixels: a, precision: r, snapping: o }) {
  const n = e.gizmoDrag, s = e.state.cameras.find((c) => c.id === n.trackId);
  if (!s) return;
  const i = n.origin;
  let l;
  if (e.state.gizmo_mode === "translate") {
    let c;
    if (n.free) {
      const u = (t[0] - n.pointer[0]) * r, p = (t[1] - n.pointer[1]) * r;
      c = x(T(n.viewRight, u * n.freeScale), T(n.viewUp, -p * n.freeScale));
    } else
      c = T(n.axis, a * n.worldLength / n.screenLength);
    l = { mode: "translate", delta: c };
  } else if (e.state.gizmo_mode === "scale") {
    let c;
    if (n.free) {
      const u = (t[0] - n.pointer[0]) * r, p = (t[1] - n.pointer[1]) * r, d = Math.max(0.01, 1 + (u - p) * n.freeScale * 0.35);
      c = [d, d, d];
    } else {
      const u = Math.max(0.01, 1 + a * n.worldLength / n.screenLength * 0.5);
      c = [1, 1, 1], c[n.axisIndex] = o ? Math.max(0.01, Math.round(u / 0.1) * 0.1) : u;
    }
    l = { mode: "scale", origin: i, factors: c };
  } else {
    const c = o ? Math.round(a * 0.75 / 15) * 15 : a * 0.75, u = [0, 0, 0];
    u[n.axisIndex] = c, l = { mode: "rotate", origin: i, rotationDeg: u };
  }
  s.keyframes = qs(n.baseKeys, l), s.id === e.state.active_camera_id && (e.state.keyframes = s.keyframes), e.camera = de(s, e.frame, e.state.objects), s.camera = G(e.camera), e.refreshKeys(), e.refreshInspector(), e.render(), e.renderCameraView?.();
}
const M = Object.freeze({
  // Canonical Baseline Surfaces & Chrome (tested by monitor-style-parity)
  bgApp: "#0B1018",
  bgPanel: "#111827",
  bgControl: "#151D2A",
  bgSunken: "#080C14",
  borderDefault: "#263143",
  borderSubtle: "#1B2433",
  // Typography
  textPrimary: "#E9EDF5",
  textSecondary: "#8F9AAF",
  textMuted: "#98A3B8",
  // States
  accent: "#5B7CFF",
  accentSoft: "rgba(91, 124, 255, 0.16)",
  accentHover: "#728FFF",
  accentInk: "#ffffff",
  // Fill behind small accent-ink text; the plain accent is only 3.6:1 with white.
  accentSolid: "#4663E6",
  // Text on the bright status fills (success, warning, lens).
  brightInk: "#10151F",
  success: "#42D7A1",
  successSoft: "rgba(66, 215, 161, 0.16)",
  warning: "#F3B34C",
  warningSoft: "rgba(243, 179, 76, 0.16)",
  error: "#ED6B73",
  errorSoft: "rgba(237, 107, 115, 0.16)",
  // DCC Studio Palette Extensions (Dark Neutral Zinc/Slate, Zero Blue Tint)
  dccBgWorkspace: "#121214",
  dccBgPanel: "#18181b",
  dccBgControl: "#222226",
  dccBgSunken: "#0d0d0f",
  dccBorder: "#2e2e34",
  dccBorderSubtle: "#232328",
  dccAccent: "#2563eb",
  dccAccentHover: "#3b82f6",
  // Universal 3D DCC Axes (Red X, Green Y, Blue Z)
  axisX: "#ef4444",
  axisY: "#22c55e",
  axisZ: "#3b82f6",
  // Animation Channel Key States (Maya / Blender standard)
  keyActive: "#eab308",
  keyPassive: "#22c55e",
  keyModified: "#f97316",
  keyNone: "#52525b",
  // Semantic Type Colors (Outliner, Timeline Keyframes, Gizmos)
  typeCamera: "#5B7CFF",
  typeLookAt: "#F3B34C",
  typeLens: "#A78BFA",
  typeRoll: "#F472B6",
  typeCuts: "#56B6C2",
  typeTrackPoints: "#42D7A1",
  typeGeometry: "#94A3B8",
  typeLight: "#F3B34C",
  typePointCloud: "#818CF8",
  typeReferenceCard: "#38BDF8",
  typeGroundPlane: "#475569",
  typeError: "#ED6B73"
}), Zr = `
  --oc-bg-app: ${M.bgApp};
  --oc-bg-panel: ${M.bgPanel};
  --oc-bg-control: ${M.bgControl};
  --oc-bg-sunken: ${M.bgSunken};
  --oc-border-default: ${M.borderDefault};
  --oc-border-subtle: ${M.borderSubtle};

  --oc-text-primary: ${M.textPrimary};
  --oc-text-secondary: ${M.textSecondary};
  --oc-text-muted: ${M.textMuted};
`, Xs = `
  --oc-accent: ${M.accent};
  --oc-accent-soft: ${M.accentSoft};
  --oc-accent-hover: ${M.accentHover};
  --oc-accent-ink: ${M.accentInk};
  --oc-accent-solid: ${M.accentSolid};
  --oc-bright-ink: ${M.brightInk};
  --oc-success: ${M.success};
  --oc-success-soft: ${M.successSoft};
  --oc-warning: ${M.warning};
  --oc-warning-soft: ${M.warningSoft};
  --oc-error: ${M.error};
  --oc-error-soft: ${M.errorSoft};

  --oc-axis-x: ${M.axisX};
  --oc-axis-y: ${M.axisY};
  --oc-axis-z: ${M.axisZ};
  --oc-key-active: ${M.keyActive};
  --oc-key-passive: ${M.keyPassive};
  --oc-key-modified: ${M.keyModified};
  --oc-key-none: ${M.keyNone};

  --oc-type-camera: ${M.typeCamera};
  --oc-type-lookat: ${M.typeLookAt};
  --oc-type-lens: ${M.typeLens};
  --oc-type-roll: ${M.typeRoll};
  --oc-type-cuts: ${M.typeCuts};
  --oc-type-trackpoints: ${M.typeTrackPoints};
  --oc-type-geometry: ${M.typeGeometry};
  --oc-type-light: ${M.typeLight};
  --oc-type-pointcloud: ${M.typePointCloud};
  --oc-type-referencecard: ${M.typeReferenceCard};
  --oc-type-groundplane: ${M.typeGroundPlane};
  --oc-type-error: ${M.typeError};
`, Qr = `
  /* Coloured text leans on the text colour, so it stays readable on both light
     and dark ComfyUI themes. */
  --oc-accent-text: color-mix(in srgb,var(--oc-accent) 50%,var(--oc-text-primary));
  --oc-lens-text: color-mix(in srgb,var(--oc-type-lens) 35%,var(--oc-text-primary));
  --oc-hover: color-mix(in srgb,var(--oc-text-primary) 8%,transparent);
  --oc-scroll-thumb: color-mix(in srgb,var(--oc-text-primary) 32%,transparent);

  /* Compatibility aliases mapping old vars to new unified tokens */
  --oc-bg: var(--oc-bg-app);
  --oc-panel: var(--oc-bg-panel);
  --oc-panel-2: var(--oc-bg-control);
  --oc-sunken: var(--oc-bg-sunken);
  --oc-line: var(--oc-border-default);
  --oc-line-soft: var(--oc-border-subtle);
  --oc-text: var(--oc-text-primary);
  --oc-text-dim: var(--oc-text-secondary);
  --oc-text-faint: var(--oc-text-muted);
  --oc-ok: var(--oc-success);
  --oc-ok-bg: var(--oc-success-soft);
  --oc-ok-line: var(--oc-success);
  --oc-ok-text: color-mix(in srgb,var(--oc-success) 40%,var(--oc-text-primary));
  --oc-warn: var(--oc-warning);
  --oc-warn-bg: var(--oc-warning-soft);
  --oc-warn-line: var(--oc-warning);
  --oc-warn-text: color-mix(in srgb,var(--oc-warning) 35%,var(--oc-text-primary));
  --oc-danger: var(--oc-error);
  --oc-danger-bg: var(--oc-error-soft);
  --oc-danger-line: var(--oc-error);
  --oc-danger-text: color-mix(in srgb,var(--oc-error) 55%,var(--oc-text-primary));
`, sc = Zr + Xs + Qr, ic = `color-scheme:dark;${Zr}${Qr}`, Jr = 1e-4;
function Ys(e, t) {
  return !Array.isArray(e) || !Array.isArray(t) ? e !== t : e.some((a, r) => Math.abs(Number(a) - Number(t[r])) > Jr);
}
function Zt(e, t) {
  return Math.abs(Number(e) - Number(t)) > Jr;
}
const Zs = [
  {
    id: "camera",
    label: "Camera",
    color: M.typeCamera,
    // The camera row is the master track: every key belongs to it.
    changed: () => !0,
    read: (e) => e?.position
  },
  {
    id: "look_at",
    label: "Look At",
    color: M.typeLookAt,
    changed: (e, t) => Ys(e?.target, t?.target),
    read: (e) => e?.target
  },
  {
    id: "focal_length",
    label: "Focal Length",
    color: M.typeLens,
    changed: (e, t) => Zt(e?.fov, t?.fov),
    read: (e) => e?.fov
  },
  {
    id: "roll",
    label: "Roll",
    color: M.typeRoll,
    changed: (e, t) => Zt(e?.roll, t?.roll),
    read: (e) => e?.roll
  }
];
function Qs(e, t) {
  const a = [...e || []].sort((n, s) => n.frame - s.frame), r = [];
  let o = null;
  for (const n of a) {
    const s = n.camera || n.transform || {};
    (o === null || t.changed(o, s)) && r.push(n.frame), o = s;
  }
  return r;
}
function lc(e, t = null) {
  return Zs.filter((a) => !t || t.has(a.id)).map((a) => ({
    id: a.id,
    label: a.label,
    color: a.color,
    frames: Qs(e, a)
  }));
}
function Qt(e, t) {
  const a = [];
  for (const r of [e[0], t[0]]) for (const o of [e[1], t[1]]) for (const n of [e[2], t[2]]) a.push([r, o, n]);
  return a;
}
function Js(e, t) {
  const a = e.webgl?.getObjectWorldBounds?.(t.id);
  if (a) return Qt(a.min, a.max);
  const r = wt(e.state.objects, t, e.frame || 0), o = (t.type === "model" || t.type === "glb") && e.webgl?.getObjectWorldCenter?.(t.id) || r.position, n = r.size.map((i) => Math.max(0.01, Math.abs(i)) / 2), s = r.quaternion || Le(r.rotation);
  return Qt(n.map((i) => -i), n).map((i) => x(o, Da(i, s)));
}
function ei(e, t, a, r = {}) {
  const o = e.state.objects.filter((y) => y.enabled !== !1), n = r.all ? o : o.filter((y) => e.selectedObjectIds?.has(y.id)), i = (n.length ? n : [a]).flatMap((y) => Js(e, y)), l = [0, 1, 2].map((y) => Math.min(...i.map((C) => C[y]))), c = [0, 1, 2].map((y) => Math.max(...i.map((C) => C[y]))), u = l.map((y, C) => (y + c[C]) / 2), { right: p, up: d, forward: f } = q(t), m = Math.max(1, e.canvas?.width || e.state.width || 1280) / Math.max(1, e.canvas?.height || e.state.height || 720), h = Math.tan((t.fov || 35) * Math.PI / 360), w = h * m;
  let v = 2, b = 0.1;
  for (const y of i) {
    const C = E(y, u), S = Math.abs(Z(C, p)), A = Math.abs(Z(C, d)), g = Z(C, f);
    v = Math.max(v, 1.15 * S / w - g, 1.15 * A / h - g, (t.near || 0.01) * 2 - g), b = Math.max(b, 1.15 * A, 1.15 * S / m);
  }
  t.target = u, t.position = E(u, T(f, v)), t.camera_type === "orthographic" && (t.zoom = Math.max(0.01, 5 / b));
}
const ee = {
  object: ["translate", "rotate", "scale"],
  camera: ["translate", "rotate"],
  camera_target: ["translate"],
  camera_path: ["translate", "rotate", "scale"],
  path_point: ["translate"],
  path_group: ["translate", "rotate", "scale"],
  // A single key's look-at target (plan section 12): also a bare point, also
  // translate-only. Multi-point/whole-target-path editing is an explicit
  // Phase 2 (plan section 12.3), so there is no "target_group" here yet.
  path_point_target: ["translate"]
};
function ti(e) {
  if (e.selectedEntity === "object") {
    const t = e.selectedObject();
    if (!t || t.locked) return null;
    const a = t.keyframes?.length ? Ue(t, e.frame) : t, r = a.position || [0, 0, 0];
    return {
      id: `object:${t.id}`,
      type: "object",
      position: r,
      rotation: a.rotation || [0, 0, 0],
      scale: a.size || [1, 1, 1],
      allowedModes: ee.object,
      // Legacy fields some existing call sites still read directly.
      object: t,
      origin: r,
      size: a.size || [1, 1, 1]
    };
  }
  if (e.state.view_mode !== "camera") {
    const t = e.activeCameraTrack();
    if (t?.locked) return null;
    if (e.selectedEntity === "camera_target") {
      const r = de(t, e.frame, e.state.objects).target || e.camera.target || [0, 1.5, 0];
      return {
        id: `camera_target:${t?.id || "camera"}`,
        type: "camera_target",
        position: r,
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        allowedModes: ee.camera_target
      };
    }
    if (e.selectedEntity === "camera") {
      const r = de(t, e.frame, e.state.objects).position || e.camera.position || [6, 4, 6];
      return {
        id: `camera:${t?.id || "camera"}`,
        type: "camera",
        position: r,
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        allowedModes: ee.camera
      };
    }
    if (e.selectedEntity === "camera_path" && (t?.keyframes?.length || 0) >= 1) {
      const a = Ps(e.pathSelection, t);
      if (a.length === 1) {
        if (e.pathSelection?.component === "target") {
          const r = a[0];
          return {
            id: `path_point_target:${t.id}:${r.frame}`,
            type: "path_point_target",
            position: [...r.camera.target || [0, 0, 0]],
            rotation: [0, 0, 0],
            scale: [1, 1, 1],
            allowedModes: ee.path_point_target,
            track: t,
            frame: r.frame,
            readOnly: Gs(t, e.state.objects)
          };
        }
        return {
          id: `path_point:${t.id}:${a[0].frame}`,
          type: "path_point",
          position: [...a[0].camera.position],
          rotation: [0, 0, 0],
          scale: [1, 1, 1],
          allowedModes: ee.path_point,
          track: t,
          frame: a[0].frame
        };
      }
      return a.length > 1 ? {
        id: `path_group:${t.id}`,
        type: "path_group",
        position: dt(a),
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        allowedModes: ee.path_group,
        track: t,
        frames: a.map((r) => r.frame)
      } : {
        id: `camera_path:${t.id}`,
        type: "camera_path",
        position: dt(t.keyframes),
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        allowedModes: ee.camera_path,
        // Legacy field: the whole-path gizmo wiring reads the track directly.
        track: t
      };
    }
  }
  return null;
}
function Q(e) {
  return mn(e) ? e.playblastCameraAtFrame ? e.playblastCameraAtFrame() : e.camera : e.state?.view_mode && e.state.view_mode !== "camera" && e.state.editor_views && e.state.editor_views[e.state.view_mode] || e.camera;
}
function cc(e, t) {
  if (["camera", "perspective", "iso", "front", "back", "top", "right", "left", "bottom"].includes(t)) {
    e.state.view_mode = t;
    for (const a of e.root.querySelectorAll('[data-role="view-mode"]')) a.value = t;
    for (const a of e.root.querySelectorAll("[data-view]")) {
      const r = a.dataset.view === t;
      a.classList.toggle("active", r), a.setAttribute("aria-pressed", String(r));
    }
    e.serialize(), e.render(), e.setStatus(_("View: {value1}{value2}", { value1: t[0].toUpperCase(), value2: t.slice(1) }));
  }
}
function dc(e, t) {
  if (["translate", "rotate", "scale"].includes(t)) {
    e.state.gizmo_mode = t;
    for (const a of e.root.querySelectorAll("[data-transform-mode]")) {
      const r = a.dataset.transformMode === t;
      a.classList.toggle("active", r), a.setAttribute("aria-pressed", String(r));
    }
    e.serialize(), e.render(), e.setStatus(_("{value1}{value2} · {value3}", { value1: t[0].toUpperCase(), value2: t.slice(1), value3: t === "translate" ? "W" : t === "rotate" ? "E" : "R" }));
  }
}
function mc(e, t) {
  e.checkpoint("Reset camera"), e.camera = t();
  for (const r of e.root.querySelectorAll('[data-role="camera-fov"]')) r.value = String(e.camera.fov);
  for (const r of e.root.querySelectorAll('[data-role="camera-roll"]')) r.value = String(e.camera.roll);
  const a = e.root.querySelector('[data-role="camera-type"]');
  a && (a.value = e.camera.camera_type), e.beginCameraEdit(), e.commitCameraEdit(), e.finishCameraEdit(), e.setStatus(_("Camera reset"));
}
function uc(e, t = {}) {
  const a = Q(e), r = e.state.view_mode !== "camera", o = [...a.target];
  if (e.subSelection?.point && !t.all) {
    e.checkpoint("Frame selection");
    const i = e.subSelection.point, l = ie(E(a.position, o)), c = Number.isFinite(l[0]) && W(l) > 0.1 ? l : [0.707, 0.4, 0.707], u = 2;
    a.target = [...i], a.position = x(a.target, T(c, u)), r ? (e.serialize(), e.render()) : (e.beginCameraEdit(), e.commitCameraEdit(), e.finishCameraEdit());
    const p = e.subSelection.mode === "vertex" ? "Vertex" : e.subSelection.mode === "edge" ? "Edge" : "Face";
    e.setStatus(_("Focused on {value1} at [{value2}]", { value1: p, value2: i.map((d) => Math.round(d * 100) / 100).join(", ") }));
    return;
  }
  const s = e.selectedObject() || e.state.objects.find((i) => i.id === "subject") || e.state.objects[0] || { position: [0, 1.5, 0], size: [2, 3] };
  e.checkpoint(t.all ? "Frame all" : "Frame subject"), ei(e, a, s, t), r ? (e.serialize(), e.render()) : (e.beginCameraEdit(), e.commitCameraEdit(), e.finishCameraEdit()), e.setStatus(t.all ? _("Framed: all objects") : _("Framed: {name}").replace("{name}", s.name || s.type || _("Subject")));
}
function ai(e, t, a, { forceLocal: r = !1 } = {}) {
  const o = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], n = a?.rotation || t?.rotation || [0, 0, 0];
  return r || e.state.gizmo_space === "local" ? o.map((s) => xe(s, n)) : o;
}
function ri(e) {
  return ti(e);
}
const oi = /* @__PURE__ */ new Set([
  "object",
  "camera",
  "camera_target",
  "path_point",
  "path_group",
  "camera_path",
  "path_point_target"
]);
function eo(e) {
  if (e.transformControlsWiring?.currentLiveType?.()) return null;
  const t = ri(e);
  if (!t || e.transformControlsWiring && oi.has(t.type)) return null;
  const a = Q(e), r = t.position;
  if (!r || !Number.isFinite(r[0]) || !Number.isFinite(r[1]) || !Number.isFinite(r[2])) return null;
  const o = F(r, a, e.canvas.width, e.canvas.height);
  if (!o || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) return null;
  const n = Math.max(0.7, W(E(a.position, r)) * 0.12), s = e.state.gizmo_mode === "scale" || e.state.gizmo_mode === "rotate", i = t.type === "object" ? ai(e, t.object, t, { forceLocal: s }) : [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  if (e.state.gizmo_mode === "scale" && t.type !== "object" && t.type !== "camera_path") return null;
  if (e.state.gizmo_mode !== "rotate" || t.type === "camera_target")
    return {
      entity: t,
      center: o,
      worldLength: n,
      handles: i.map((c, u) => ({ index: u, axis: c, points: [o, F(x(r, T(c, n)), a, e.canvas.width, e.canvas.height)] })).filter((c) => c.points[1] && Number.isFinite(c.points[1][0]) && Number.isFinite(c.points[1][1]))
    };
  const l = i.map((c, u) => {
    const p = Math.abs(c[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], d = ie(we(c, p)), f = ie(we(c, d)), m = [];
    for (let h = 0; h <= 48; h++) {
      const w = h / 48 * Math.PI * 2, v = F(x(r, x(T(d, Math.cos(w) * n), T(f, Math.sin(w) * n))), a, e.canvas.width, e.canvas.height);
      v && Number.isFinite(v[0]) && Number.isFinite(v[1]) && m.push(v);
    }
    return { index: u, axis: c, points: m };
  });
  return { entity: t, center: o, worldLength: n, handles: l };
}
function to(e, t) {
  const a = eo(e);
  if (!a) return null;
  const r = Math.min(2, window.devicePixelRatio || 1), o = Math.hypot(t[0] - a.center[0], t[1] - a.center[1]);
  if (a.entity.type === "object" && (e.state.gizmo_mode === "translate" || e.state.gizmo_mode === "scale") && o <= 11 * r) {
    const i = a.center;
    return {
      free: !0,
      index: -1,
      axis: [0, 0, 0],
      distance: o,
      segment: [i, [i[0] + 1, i[1]]],
      worldLength: a.worldLength,
      entity: a.entity
    };
  }
  let s = null;
  for (const i of a.handles)
    for (let l = 0; l < i.points.length - 1; l++) {
      const c = i.points[l], u = i.points[l + 1], p = Ta(t, c, u);
      (!s || p < s.distance) && (s = { ...i, distance: p, segment: [c, u], worldLength: a.worldLength, entity: a.entity });
    }
  return s?.distance <= 18 * r ? s : null;
}
function ni(e, t) {
  const a = e.webgl?.pick?.(t[0], t[1], e.canvas.width, e.canvas.height);
  if (a) {
    if (typeof a == "string") {
      const i = e.state.objects.find((l) => l.id === a);
      return i ? { type: "object", object: i } : null;
    }
    if (a.type === "camera" || a.type === "camera_target") {
      const i = e.state.cameras.find((l) => l.id === a.id);
      return i ? { type: a.type, camera: i } : null;
    }
    const s = e.state.objects.find((i) => i.id === a.id);
    return s ? { type: "object", object: s } : null;
  }
  const r = Q(e);
  if (e.state.view_mode !== "camera") {
    for (const s of e.state.cameras) {
      for (const u of s.keyframes || []) {
        const p = u.camera?.position;
        if (!p) continue;
        const d = F(p, r, e.canvas.width, e.canvas.height);
        if (d && Math.hypot(t[0] - d[0], t[1] - d[1]) <= 16 * Math.min(2, window.devicePixelRatio || 1))
          return { type: "camera_keyframe", camera: s, keyframe: u };
      }
      const i = de(s, e.frame, e.state.objects), l = F(i.target || [0, 1.5, 0], r, e.canvas.width, e.canvas.height);
      if (l && Math.hypot(t[0] - l[0], t[1] - l[1]) <= 18 * Math.min(2, window.devicePixelRatio || 1))
        return { type: "camera_target", camera: s };
      const c = F(i.position || [6, 4, 6], r, e.canvas.width, e.canvas.height);
      if (c && Math.hypot(t[0] - c[0], t[1] - c[1]) <= 22 * Math.min(2, window.devicePixelRatio || 1))
        return { type: "camera", camera: s };
    }
    if (e.state.show_camera_paths !== !1)
      for (const s of e.state.cameras) {
        const i = s.keyframes || [];
        if (i.length < 2) continue;
        const l = i.map((c) => F(c.camera?.position, r, e.canvas.width, e.canvas.height)).filter((c) => c && Number.isFinite(c[0]) && Number.isFinite(c[1]));
        for (let c = 0; c < l.length - 1; c += 1)
          if (Ta(t, l[c], l[c + 1]) <= 8 * Math.min(2, window.devicePixelRatio || 1))
            return { type: "camera_path", camera: s };
      }
    for (const s of e.state.objects)
      if (s.enabled !== !1)
        for (const i of s.keyframes || []) {
          const l = i.transform?.position;
          if (!l) continue;
          const c = F(l, r, e.canvas.width, e.canvas.height);
          if (c && Math.hypot(t[0] - c[0], t[1] - c[1]) <= 16 * Math.min(2, window.devicePixelRatio || 1))
            return { type: "object_keyframe", object: s, keyframe: i };
        }
  }
  let n = null;
  for (const s of e.state.objects) {
    if (s.enabled === !1) continue;
    const i = s.keyframes?.length ? Ue(s, e.frame) : s, l = F(i.position || [0, 0, 0], r, e.canvas.width, e.canvas.height);
    if (!l) continue;
    const c = Math.hypot(t[0] - l[0], t[1] - l[1]);
    (!n || c < n.distance) && (n = { object: s, distance: c });
  }
  return n?.distance <= 22 * Math.min(2, window.devicePixelRatio || 1) ? { type: "object", object: n.object } : null;
}
function si(e, t, a, r = 15) {
  const o = a[0] - t[0], n = a[1] - t[1], s = Math.hypot(o, n) || 1, i = o / s, l = n / s, c = -l, u = i, p = r * 0.42, d = a[0] - i * r, f = a[1] - l * r;
  e.beginPath(), e.moveTo(a[0], a[1]), e.lineTo(d + c * p, f + u * p), e.lineTo(d - c * p, f - u * p), e.closePath(), e.fill(), e.save(), e.strokeStyle = "rgba(15, 23, 42, 0.65)", e.lineWidth = 1, e.stroke(), e.restore();
}
function pc(e) {
  const t = eo(e);
  if (!t || !t.handles) return;
  if (t.entity?.type === "camera_path") {
    const o = Q(e), n = (t.entity.track?.keyframes || []).map((s) => F(s.camera?.position, o, e.canvas.width, e.canvas.height)).filter((s) => s && Number.isFinite(s[0]) && Number.isFinite(s[1]));
    n.length >= 2 && (e.ctx.save(), e.ctx.strokeStyle = "rgba(139, 125, 227, 0.9)", e.ctx.lineWidth = 2, e.ctx.setLineDash([6, 4]), e.ctx.beginPath(), n.forEach((s, i) => i ? e.ctx.lineTo(s[0], s[1]) : e.ctx.moveTo(s[0], s[1])), e.ctx.stroke(), e.ctx.restore());
  }
  const a = ["#f43f5e", "#10b981", "#3b82f6"];
  e.ctx.save(), e.ctx.lineCap = "round", e.ctx.lineJoin = "round";
  for (const o of t.handles) {
    if (!o?.points?.length) continue;
    const n = e.hoveredGizmoHandle === o.index || e.gizmoDrag?.axisIndex === o.index;
    if (e.ctx.lineWidth = n ? 6.5 : 3.8, e.ctx.strokeStyle = n ? "#ffffff" : a[o.index] || "#ffffff", e.ctx.fillStyle = a[o.index] || "#ffffff", e.ctx.beginPath(), o.points.forEach((s, i) => {
      s && (i ? e.ctx.lineTo(s[0], s[1]) : e.ctx.moveTo(s[0], s[1]));
    }), e.ctx.stroke(), e.state.gizmo_mode !== "rotate" || t.entity?.type === "camera_target") {
      const s = o.points.filter((l) => l && Number.isFinite(l[0]) && Number.isFinite(l[1]));
      if (!s.length) continue;
      const i = s[s.length - 1];
      e.state.gizmo_mode === "scale" && t.entity?.type === "object" ? (e.ctx.fillRect(i[0] - 6, i[1] - 6, 12, 12), e.ctx.save(), e.ctx.strokeStyle = "rgba(15, 23, 42, 0.65)", e.ctx.lineWidth = 1, e.ctx.strokeRect(i[0] - 6, i[1] - 6, 12, 12), e.ctx.restore()) : si(e.ctx, s[0], i);
    }
  }
  if (t.entity?.type === "object" && (e.state.gizmo_mode === "translate" || e.state.gizmo_mode === "scale")) {
    const o = e.hoveredGizmoHandle === "free" || e.gizmoDrag?.free;
    if (e.ctx.save(), e.ctx.shadowColor = "rgba(0, 0, 0, 0.5)", e.ctx.shadowBlur = 5, e.ctx.fillStyle = o ? "#fbbf24" : "#f8fafc", e.ctx.strokeStyle = "#0f172a", e.ctx.lineWidth = 2.2, e.ctx.beginPath(), e.state.gizmo_mode === "scale") {
      const n = o ? 8 : 6;
      e.ctx.rect(t.center[0] - n, t.center[1] - n, n * 2, n * 2);
    } else
      e.ctx.arc(t.center[0], t.center[1], o ? 9.5 : 7, 0, Math.PI * 2);
    e.ctx.fill(), e.ctx.stroke(), e.ctx.restore();
  }
  e.ctx.restore();
}
const mt = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }, Ge = (e, t) => Math.round(e / t) * t;
function ao(e) {
  const t = e.selectedObjectIds instanceof Set && e.selectedObjectIds.size ? e.selectedObjectIds : new Set(e.selectedObjectId ? [e.selectedObjectId] : []);
  return e.state.objects.filter((a) => t.has(a.id) && !a.locked);
}
function ii(e, t) {
  const a = ao(e);
  if (!a.length || !["translate", "rotate", "scale"].includes(t)) return !1;
  const r = `${t[0].toUpperCase()}${t.slice(1)} selection`;
  e.history?.beginTransaction?.(r) || e.checkpoint(r);
  for (const u of a) e.beginObjectEdit(u);
  const o = a.map((u) => ({ object: u, transform: me(u) })), n = o.reduce((u, p) => x(u, p.transform.position), [0, 0, 0]).map((u) => u / o.length), s = [e.canvas.width * 0.5, e.canvas.height * 0.5], i = e.lastViewportPointer || s, l = e.interactionElement.getBoundingClientRect(), c = e.lastPointerEvent || { clientX: l.left + i[0] * l.width / e.canvas.width, clientY: l.top + i[1] * l.height / e.canvas.height };
  return e.modalTransform = { mode: t, axis: null, numeric: "", start: i, lastEvent: c, snapshots: o, pivot: n }, e.setTransformMode(t), e.setStatus(`${t.toUpperCase()} · move mouse · X/Y/Z constrain · type value · Enter confirm · Esc cancel`), e.render(), !0;
}
function li(e) {
  if (!e.numeric || e.numeric === "-" || e.numeric === ".") return null;
  const t = Number(e.numeric);
  return Number.isFinite(t) ? t : null;
}
function ci(e, t, a, r, o, n, s) {
  const i = o ? "grid" : e.state.spatial_snap_mode;
  if (i === "grid") {
    const l = e.state.spatial_grid_size || 0.5;
    return n ? a.map((c, u) => c.map((p, d) => Math.abs(n[d]) > 1e-6 ? Ge(p, l) : s[u][d])) : a.map((c) => c.map((u) => Ge(u, l)));
  }
  if (i === "vertex" && r && !n) {
    const l = e.webgl?.pickSubElement?.(r[0], r[1], e.canvas.width, e.canvas.height, "vertex");
    if (l?.point && !t.snapshots.some((c) => c.object.id === l.objectId)) {
      const c = a.reduce((p, d) => x(p, d), [0, 0, 0]).map((p) => p / a.length), u = E(l.point, c);
      return a.map((p) => x(p, u));
    }
  }
  return a;
}
function je(e, t) {
  const a = e.modalTransform;
  if (!a) return !1;
  a.lastEvent = t;
  const r = e.interactionElement.getBoundingClientRect(), o = [
    (t.clientX - r.left) * e.canvas.width / Math.max(1, r.width),
    (t.clientY - r.top) * e.canvas.height / Math.max(1, r.height)
  ];
  e.lastViewportPointer = o;
  const n = o[0] - a.start[0], s = o[1] - a.start[1], i = t.shiftKey ? 0.1 : 1, l = li(a), c = a.axis ? mt[a.axis] : null, u = e.state.view_mode === "camera" ? e.camera : e.state.editor_views[e.state.view_mode], p = q(u), d = u.camera_type === "orthographic" ? 10 / (Math.max(0.01, u.zoom || 1) * Math.max(1, e.canvas.height)) : Math.hypot(...E(u.position, u.target)) * 25e-4;
  let f = a.snapshots.map((y) => [...y.transform.position]);
  if (a.mode === "translate") {
    const y = l ?? (n - s) * d * i, C = c ? T(c, y) : x(T(p.right, n * d * i), T(p.up, -s * d * i));
    f = f.map((S) => x(S, C)), f = ci(e, a, f, o, t.ctrlKey || t.metaKey, c, a.snapshots.map((S) => S.transform.position));
  }
  const m = a.mode === "rotate" ? l ?? (n - s) * 0.5 * i : 0, h = a.mode === "scale" ? Math.max(0.01, l ?? 1 + (n - s) * 0.01 * i) : 1, w = c || mt.z, v = t.ctrlKey || t.metaKey || e.state.spatial_snap_mode === "grid";
  a.snapshots.forEach((y, C) => {
    const S = y.object;
    if (a.mode === "translate" && (S.position = f[C]), a.mode === "rotate") {
      const A = v ? Ge(m, 15) : m, g = T(w, A);
      S.position = x(a.pivot, xe(E(y.transform.position, a.pivot), g)), S.rotation = x(y.transform.rotation, g);
    }
    if (a.mode === "scale") {
      const A = v ? Ge(h, 0.1) : h, g = c ? c.map((I) => I ? A : 1) : [A, A, A], k = E(y.transform.position, a.pivot);
      S.position = x(a.pivot, k.map((I, K) => I * g[K])), S.size = y.transform.size.map((I, K) => Math.max(0.01, I * g[K]));
    }
    e.commitObjectEdit(S);
  }), e.refreshInspector(), e.render();
  const b = `${a.axis ? ` ${a.axis.toUpperCase()}` : ""}${a.numeric ? ` = ${a.numeric}` : ""}`;
  return e.setStatus(`${a.mode.toUpperCase()}${b}`), !0;
}
function ro(e) {
  return e.modalTransform ? (e.history?.commitTransaction?.(), e.modalTransform = null, e.editingKeyFrame = null, e.scheduleSerialize(), e.refreshKeys(), e.drawCurveEditor(), e.render(), e.setStatus("Transform confirmed"), !0) : !1;
}
function oo(e) {
  if (!e.modalTransform) return !1;
  const t = e.history?.cancelTransaction?.(), a = e.modalTransform;
  if (!t) {
    for (const r of a.snapshots)
      r.object.position = [...r.transform.position], r.object.rotation = [...r.transform.rotation], r.object.size = [...r.transform.size];
    e.serialize?.(), e.refreshObjects?.(), e.refreshKeys?.(), e.refreshInspector?.(), e.drawCurveEditor?.(), e.render?.();
  }
  return e.modalTransform = null, e.editingKeyFrame = null, e.setStatus("Transform cancelled"), !0;
}
function di(e, t) {
  const a = e.modalTransform;
  if (!a) return !1;
  const r = t.key.toLowerCase();
  return r === "escape" ? oo(e) : r === "enter" || r === " " ? ro(e) : mt[r] ? (a.axis = a.axis === r ? null : r, je(e, a.lastEvent), !0) : /^[0-9]$/.test(r) || r === "." || r === "," || r === "-" && !a.numeric ? (a.numeric += r === "," ? "." : r, je(e, a.lastEvent), !0) : (r === "backspace" && (a.numeric = a.numeric.slice(0, -1), je(e, a.lastEvent)), !0);
}
function ge(e, t, a) {
  !t || t.historyCheckpointed || (e.checkpoint(a), t.historyCheckpointed = !0);
}
function Jt(e, t) {
  const a = e.activeCameraTrack?.();
  a && (a.target_offset = t, a.id === e.state.active_camera_id && (e.state.target_offset = t), e.setFrame(e.frame, !1, !1));
}
function mi(e) {
  const t = globalThis.performance?.now?.() ?? Date.now();
  (!Number.isFinite(e.lastViewportWheelAt) || t - e.lastViewportWheelAt > 300) && e.checkpoint("Dolly viewport"), e.lastViewportWheelAt = t;
}
const ne = (e, t) => Math.round(e / t) * t, ui = (e, t) => e.map((a) => ne(a, t));
function pi(e, t, a) {
  const r = t.keyframes?.length ? Ue(t, e.frame) : t, o = r.position || [0, 0, 0], n = e.webgl?.getObjectWorldBounds?.(t.id);
  let s, i;
  if (n)
    ({ min: s, max: i } = n);
  else {
    const d = (r.size || [1, 1, 1]).map((f) => Math.max(0.01, Math.abs(f)) / 2);
    s = d.map((f, m) => o[m] - f), i = d.map((f, m) => o[m] + f);
  }
  let l = 1 / 0, c = 1 / 0, u = -1 / 0, p = -1 / 0;
  for (const d of [s[0], i[0]]) for (const f of [s[1], i[1]]) for (const m of [s[2], i[2]]) {
    const h = F([d, f, m], a, e.canvas.width, e.canvas.height);
    h && (l = Math.min(l, h[0]), u = Math.max(u, h[0]), c = Math.min(c, h[1]), p = Math.max(p, h[1]));
  }
  return Number.isFinite(l) ? { minX: l, minY: c, maxX: u, maxY: p } : null;
}
function ye(e, t, a, r = [], o = null) {
  const s = e.currentTransformEvent?.ctrlKey || e.currentTransformEvent?.metaKey ? "grid" : e.state.spatial_snap_mode, i = e.state.spatial_grid_size || 0.5;
  if (s === "grid")
    return o ? t.map((l, c) => Math.abs(o.axis[c]) > 1e-6 ? ne(l, i) : o.base[c]) : ui(t, i);
  if (s === "vertex" && a && !o) {
    const l = e.webgl?.pickSubElement?.(a[0], a[1], e.canvas.width, e.canvas.height, "vertex");
    if (l?.point && !r.includes(l.objectId)) return [...l.point];
  }
  return t;
}
function fi(e) {
  if (!e.boxSelection) return !1;
  const t = e.boxSelection, a = Q(e), r = Math.min(t.start[0], t.current[0]), o = Math.max(t.start[0], t.current[0]), n = Math.min(t.start[1], t.current[1]), s = Math.max(t.start[1], t.current[1]), i = t.additive ? new Set(t.initial) : /* @__PURE__ */ new Set();
  for (const l of e.state.objects) {
    if (l.enabled === !1) continue;
    const c = pi(e, l, a);
    c && c.maxX >= r && c.minX <= o && c.maxY >= n && c.minY <= s && i.add(l.id);
  }
  return e.selectedObjectIds = i, e.selectedObjectId = [...i].at(-1) || null, e.selectedEntity = i.size ? "object" : "camera", e.boxSelection = null, e.boxSelectMode = !1, ke(e), e.interactionElement?.style && (e.interactionElement.style.cursor = ""), e.refreshObjects(), e.refreshInspector(), e.render(), e.setStatus(_("{count} object(s) selected").replace("{count}", String(i.size))), !0;
}
function hi(e, t) {
  return !e.pointerHit && !e.gizmoDrag && !e.targetFreeDrag && e.drag && !e.drag.navigationOnly && t && Math.hypot(t.clientX - e.drag.x, t.clientY - e.drag.y) < 5 && (t.button === 0 || t.button === void 0) && (e.selectedEntity === "object" || e.selectedObjectId !== null || e.selectedEntity === "camera_target" || e.selectedEntity === "camera_path") ? (e.selectedEntity = "camera", e.selectedObjectId = null, e.selectedObjectIds = /* @__PURE__ */ new Set(), e.selectedKeyFrame = null, e.subSelection = null, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(_("Deselected")), !0) : !1;
}
function gi(e) {
  ke(e), e.drag = null, e.gizmoDrag = null, e.targetFreeDrag = null, e.keyDrag = null, e.pointerHit = !1, e.canvas.classList.remove("dragging"), e.interactionElement?.style && (e.interactionElement.style.cursor = "default");
}
function fc(e, t) {
  if (e.modalTransform) {
    t.preventDefault?.(), t.stopPropagation?.(), t.button === 0 ? ro(e) : t.button === 2 && oo(e);
    return;
  }
  if (t.target?.closest?.("button,input,select")) return;
  if (t.button === 2 && !Yt(e, t)) {
    t.preventDefault?.(), t.stopPropagation?.(), t.stopImmediatePropagation?.();
    return;
  }
  t.preventDefault?.(), t.stopPropagation?.(), e.closeMenus(), e.interactionElement.focus({ preventScroll: !0 }), e.interactionElement.setPointerCapture?.(t.pointerId), e.activePointerId = t.pointerId, e.canvas.classList.add("dragging");
  const a = e.interactionElement.getBoundingClientRect(), r = (t.clientX - a.left) * e.canvas.width / Math.max(1, a.width), o = (t.clientY - a.top) * e.canvas.height / Math.max(1, a.height), n = Q(e), s = e.state.view_mode !== "camera", i = Yt(e, t), l = t.button === 0 && !i, c = l && !t.altKey && !t.shiftKey, u = e.transformControlsWiring?.isPointerOverHandle?.();
  !c && u && t.stopImmediatePropagation?.();
  const p = e.transformControlsWiring?.currentLiveType?.();
  if (c && (!u || p === "path_point" || p === "camera") && Fs(e, { pointerX: r, pointerY: o, overHandle: u, viewCamera: n, e: t }) || c && u || l && Rs(e, { pointerX: r, pointerY: o, shiftKey: t.shiftKey, altKey: t.altKey })) return;
  const f = c ? to(e, [r, o]) : null;
  if (f) {
    const [y, C] = f.segment, S = Math.max(1, Math.hypot(C[0] - y[0], C[1] - y[1])), A = {
      pointer: [r, o],
      axis: f.axis,
      axisIndex: f.index,
      screen: [(C[0] - y[0]) / S, (C[1] - y[1]) / S],
      worldLength: f.worldLength,
      screenLength: S,
      free: !!f.free
    };
    if (e.interactionElement.style && (e.interactionElement.style.cursor = "grabbing"), f.entity.type === "camera_target") {
      e.checkpoint("Move camera target"), e.beginCameraEdit();
      const g = e.activeCameraTrack?.(), k = !!g?.target_object_id;
      e.gizmoDrag = {
        ...A,
        type: "camera_target",
        historyCheckpointed: !0,
        tracking: k,
        target: k ? [...g.target_offset || [0, 0, 0]] : [...f.entity.position || e.camera.target]
      };
      return;
    }
    if (f.entity.type === "camera") {
      e.checkpoint("Transform camera"), e.beginCameraEdit(), e.gizmoDrag = {
        ...A,
        type: "camera",
        historyCheckpointed: !0,
        position: [...f.entity.position || e.camera.position],
        target: [...e.camera.target]
      };
      return;
    }
    if (f.entity.type === "camera_path" && Us(e, { baseDrag: A, viewCamera: n, entityPosition: f.entity.position })) return;
    if (f.entity.type === "object") {
      const g = f.entity.object;
      e.checkpoint("Transform object");
      const k = ao(e), I = (k.length ? k : [g]).map((L) => ({ object: L, transform: me(L) }));
      for (const L of I) e.beginObjectEdit(L.object);
      const K = I.reduce((L, X) => x(L, X.transform.position), [0, 0, 0]).map((L) => L / I.length);
      e.gizmoDrag = {
        ...A,
        type: "object",
        historyCheckpointed: !0,
        object: g,
        group: I,
        groupPivot: K,
        // Same value as picked.entity.position -- the gizmo always sits at the
        // object's own origin (see activeGizmoEntity) -- `origin` is the name
        // that documents this is the drag base, in case a future entity type
        // ever needs its display position to differ from its transform again.
        position: [...f.entity.origin || f.entity.position],
        rotation: [...f.entity.rotation],
        size: [...f.entity.size],
        viewRight: q(n).right,
        viewUp: q(n).up,
        freeScale: n.camera_type === "orthographic" ? Be(n, e.canvas.height) : W(E(n.position, f.entity.position)) * (2 * Math.tan((n.fov || 35) * Math.PI / 360)) / e.canvas.height
      };
      return;
    }
  }
  const m = l ? ni(e, [r, o]) : null;
  if (e.pointerHit = !!(f || m), m) {
    if (m.type === "camera_keyframe") {
      e.finishCameraEdit(), e.selectedEntity = "camera", e.selectedObjectId = null, e.editingKeyFrame = null, e.activateCamera(m.camera.id), e.setFrame(m.keyframe.frame), e.selectKeyframe(m.keyframe), e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(_("{value1} · Keyframe @ F{value2} selected", { value1: m.camera.name, value2: m.keyframe.frame }));
      return;
    }
    if (m.type === "object_keyframe") {
      e.finishCameraEdit(), e.selectedEntity = "object", e.selectedObjectId = m.object.id, e.editingKeyFrame = null, e.setFrame(m.keyframe.frame), e.selectKeyframe(m.keyframe), e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(_("{value1} · Keyframe @ F{value2} selected", { value1: m.object.name || m.object.type, value2: m.keyframe.frame }));
      return;
    }
    if (m.type === "camera_target") {
      if (e.finishCameraEdit(), e.selectedEntity = "camera_target", e.selectedObjectId = null, e.selectedObjectIds = /* @__PURE__ */ new Set(), e.editingKeyFrame = null, e.activateCamera(m.camera.id), m.camera.locked) {
        e.setStatus(_("{name} is locked").replace("{name}", m.camera.name)), e.refreshObjects(), e.refreshInspector(), e.render();
        return;
      }
      e.checkpoint("Move camera target"), e.beginCameraEdit();
      const { right: y, up: C } = q(n), S = [...e.camera.target], A = e.activeCameraTrack?.(), g = !!A?.target_object_id;
      e.targetFreeDrag = {
        pointer: [r, o],
        target: g ? [...A.target_offset || [0, 0, 0]] : S,
        tracking: g,
        right: y,
        up: C,
        // Identical to the old perspective expression, and finally correct for
        // an orthographic view: that branch scaled by distance and ignored
        // `zoom` entirely, so the target ran away from the cursor as soon as
        // the view was zoomed (5x zoom moved it more than five times too far).
        // The pointer deltas here are backing pixels, hence canvas.height.
        scale: Be(n, e.canvas.height),
        historyCheckpointed: !0
      }, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(_("{value1} · Target aim selected", { value1: m.camera.name }));
      return;
    }
    if (m.type === "camera") {
      e.finishCameraEdit(), e.selectedEntity = "camera", e.selectedObjectId = null, e.selectedObjectIds = /* @__PURE__ */ new Set(), e.editingKeyFrame = null, e.activateCamera(m.camera.id), e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(_("{value1} selected", { value1: m.camera.name }));
      return;
    }
    if (m.type === "camera_path") {
      Ws(e, m.camera);
      return;
    }
    if (m.type === "object" && m.object) {
      if (e.finishCameraEdit(), e.selectedEntity = "object", e.selectedObjectIds ||= /* @__PURE__ */ new Set(), t.shiftKey || t.ctrlKey || t.metaKey ? e.selectedObjectIds.has(m.object.id) ? e.selectedObjectIds.delete(m.object.id) : e.selectedObjectIds.add(m.object.id) : e.selectedObjectIds = /* @__PURE__ */ new Set([m.object.id]), e.selectedObjectId = e.selectedObjectIds.has(m.object.id) ? m.object.id : [...e.selectedObjectIds].at(-1) || null, e.selectedKeyFrame = m.object.keyframes?.find((y) => y.frame === e.frame)?.frame ?? null, e.editingKeyFrame = null, e.state.select_mode && e.state.select_mode !== "object") {
        const y = e.webgl?.pickSubElement?.(r, o, e.canvas.width, e.canvas.height, e.state.select_mode);
        if (y) {
          e.subSelection = y;
          const C = y.point.map((A) => Math.round(A * 100) / 100).join(", "), S = y.mode === "vertex" ? "Vertex" : y.mode === "edge" ? "Edge" : "Face";
          e.setStatus(_("{value1} selected at [{value2}] · Press F to focus", { value1: S, value2: C }));
        } else
          e.subSelection = null;
      } else
        e.subSelection = null, e.setStatus(_("{value1} selected", { value1: m.object.name || m.object.type }));
      e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render();
      return;
    }
  }
  if (!m && l && !t.ctrlKey && !t.metaKey && xt(e) !== "simple") {
    e.boxSelection = {
      start: [r, o],
      current: [r, o],
      additive: t.shiftKey,
      initial: new Set(e.selectedObjectIds || [])
    }, e.drag = null, e.interactionElement.style && (e.interactionElement.style.cursor = "crosshair"), e.render();
    return;
  }
  const h = !!e.isNavigatingFly, w = Vs(e, t, n);
  if (!h && !w) return;
  if (!s && e.state.camera_lock) {
    e.setStatus?.(_("Camera View is locked (click 🔒 to unlock)"));
    return;
  }
  const v = !h && w === "pan", b = !h && w === "dolly";
  s && !e.state.editor_views && (e.state.editor_views = ze()), e.drag = {
    x: t.clientX,
    y: t.clientY,
    button: t.button,
    moved: !1,
    shift: v,
    dolly: b,
    fly: h,
    camera: G(n),
    target: s ? e.state.editor_views[e.state.view_mode] || (e.state.editor_views[e.state.view_mode] = ze()[e.state.view_mode]) : e.camera,
    editorView: s,
    navigationOnly: i,
    historyCheckpointed: !1
  }, e.interactionElement.style && (e.interactionElement.style.cursor = b ? "ns-resize" : v ? "move" : "grabbing"), e.setStatus?.(_(h ? "Fly" : b ? "Dolly" : v ? "Pan" : "Orbit"));
}
function hc(e, t) {
  if (e.lastPointerEvent = t, e.transformControlsDragging) return;
  if (e.modalTransform) {
    je(e, t);
    return;
  }
  if (e.pathDrag) {
    const s = e.interactionElement.getBoundingClientRect(), i = (t.clientX - s.left) * e.canvas.width / Math.max(1, s.width), l = (t.clientY - s.top) * e.canvas.height / Math.max(1, s.height);
    if (!e.pathDrag.moved && Math.hypot(i - e.pathDrag.startX, l - e.pathDrag.startY) < 3) return;
    e.pathDrag.moved = !0, ge(e, e.pathDrag, "Move path key");
    const u = ((e.state.cameras || []).find((p) => p.id === e.pathDrag.cameraId)?.keyframes || []).find((p) => p.frame === e.pathDrag.frame);
    u && (u.camera.position = $t(
      [i, l],
      Q(e),
      e.pathDrag.anchor,
      e.canvas.width,
      e.canvas.height
    ), u.interpolation = Ns(u.interpolation), e.webgl && (e.webgl.pathKey = ""), e.setFrame(e.frame, !1, !1), e.render());
    return;
  }
  if (e.curveHandleDrag) {
    const s = e.interactionElement.getBoundingClientRect(), i = (t.clientX - s.left) * e.canvas.width / Math.max(1, s.width), l = (t.clientY - s.top) * e.canvas.height / Math.max(1, s.height);
    if (!e.curveHandleDrag.moved && Math.hypot(i - e.curveHandleDrag.startX, l - e.curveHandleDrag.startY) < 3) return;
    e.curveHandleDrag.moved = !0, ge(e, e.curveHandleDrag, "Edit curve handle");
    const u = ((e.state.cameras || []).find((p) => p.id === e.curveHandleDrag.cameraId)?.keyframes || []).find((p) => p.frame === e.curveHandleDrag.frame);
    if (u) {
      const p = $t(
        [i, l],
        Q(e),
        e.curveHandleDrag.anchor,
        e.canvas.width,
        e.canvas.height
      );
      e.dragCurveHandle?.(u, e.curveHandleDrag.side, p, {
        prevKey: e.curveHandleDrag.prevKey,
        nextKey: e.curveHandleDrag.nextKey,
        breakCoupling: t.altKey
      }), e.webgl && (e.webgl.pathKey = ""), e.setFrame(e.frame, !1, !1), e.render();
    }
    return;
  }
  if (e.boxSelection) {
    const s = e.interactionElement.getBoundingClientRect();
    e.boxSelection.current = [
      (t.clientX - s.left) * e.canvas.width / Math.max(1, s.width),
      (t.clientY - s.top) * e.canvas.height / Math.max(1, s.height)
    ], e.render();
    return;
  }
  if (e.currentTransformEvent = t, e.keyDrag) {
    Fn(e, t);
    return;
  }
  if (e.targetFreeDrag) {
    ge(e, e.targetFreeDrag, "Move camera target");
    const s = e.interactionElement.getBoundingClientRect(), i = (t.clientX - s.left) * e.canvas.width / Math.max(1, s.width), l = (t.clientY - s.top) * e.canvas.height / Math.max(1, s.height), c = i - e.targetFreeDrag.pointer[0], u = l - e.targetFreeDrag.pointer[1], p = t.shiftKey ? 0.1 : 1, d = x(T(e.targetFreeDrag.right, c * e.targetFreeDrag.scale * p), T(e.targetFreeDrag.up, -u * e.targetFreeDrag.scale * p)), f = ye(e, x(e.targetFreeDrag.target, d), [i, l]);
    e.targetFreeDrag.tracking ? Jt(e, f) : e.camera.target = f, e.commitCameraEdit(), e.refreshInspector(), e.render();
    return;
  }
  if (e.gizmoDrag) {
    ge(e, e.gizmoDrag, e.gizmoDrag.type === "object" ? "Transform object" : "Transform camera");
    const s = e.interactionElement.getBoundingClientRect(), i = [
      (t.clientX - s.left) * e.canvas.width / Math.max(1, s.width),
      (t.clientY - s.top) * e.canvas.height / Math.max(1, s.height)
    ], l = t.shiftKey ? 0.1 : 1, c = ((i[0] - e.gizmoDrag.pointer[0]) * e.gizmoDrag.screen[0] + (i[1] - e.gizmoDrag.pointer[1]) * e.gizmoDrag.screen[1]) * l, u = t.ctrlKey || t.metaKey || e.state.spatial_snap_mode === "grid";
    if (e.gizmoDrag.type === "camera_target") {
      const f = x(e.gizmoDrag.target, T(e.gizmoDrag.axis, c * e.gizmoDrag.worldLength / e.gizmoDrag.screenLength)), m = ye(e, f, i, [], { base: e.gizmoDrag.target, axis: e.gizmoDrag.axis });
      e.gizmoDrag.tracking ? Jt(e, m) : e.camera.target = m, e.commitCameraEdit(), e.refreshInspector(), e.render();
      return;
    }
    if (e.gizmoDrag.type === "camera") {
      if (e.state.gizmo_mode === "translate") {
        const f = x(e.gizmoDrag.position, T(e.gizmoDrag.axis, c * e.gizmoDrag.worldLength / e.gizmoDrag.screenLength));
        e.camera.position = ye(e, f, i, [], { base: e.gizmoDrag.position, axis: e.gizmoDrag.axis });
      } else {
        const f = u ? ne(c * 0.015, Math.PI / 12) : c * 0.015, m = E(e.gizmoDrag.target, e.gizmoDrag.position), h = xe(m, T(e.gizmoDrag.axis, f * (180 / Math.PI)));
        e.camera.target = x(e.gizmoDrag.position, h);
      }
      e.commitCameraEdit(), e.refreshInspector(), e.render();
      return;
    }
    if (e.gizmoDrag.type === "camera_path") return void $s(e, { pointer: i, deltaPixels: c, precision: l, snapping: u });
    if (e.state.gizmo_mode === "translate")
      if (e.gizmoDrag.free) {
        const f = (i[0] - e.gizmoDrag.pointer[0]) * l, m = (i[1] - e.gizmoDrag.pointer[1]) * l, h = x(
          e.gizmoDrag.position,
          x(T(e.gizmoDrag.viewRight, f * e.gizmoDrag.freeScale), T(e.gizmoDrag.viewUp, -m * e.gizmoDrag.freeScale))
        );
        e.gizmoDrag.object.position = ye(e, h, i, [e.gizmoDrag.object.id]);
      } else {
        const f = x(e.gizmoDrag.position, T(e.gizmoDrag.axis, c * e.gizmoDrag.worldLength / e.gizmoDrag.screenLength));
        e.gizmoDrag.object.position = ye(e, f, i, [e.gizmoDrag.object.id], { base: e.gizmoDrag.position, axis: e.gizmoDrag.axis });
      }
    else if (e.state.gizmo_mode === "scale")
      if (e.gizmoDrag.free) {
        const f = (i[0] - e.gizmoDrag.pointer[0]) * l, m = (i[1] - e.gizmoDrag.pointer[1]) * l, h = (f - m) * e.gizmoDrag.freeScale, w = e.gizmoDrag.size.map((v) => {
          const b = v + h;
          return Math.max(0.01, u ? ne(b, 0.1) : b);
        });
        e.gizmoDrag.object.size = w;
      } else {
        const f = [...e.gizmoDrag.size], m = f[e.gizmoDrag.axisIndex] + c * e.gizmoDrag.worldLength / e.gizmoDrag.screenLength;
        f[e.gizmoDrag.axisIndex] = Math.max(0.01, u ? ne(m, 0.1) : m), e.gizmoDrag.object.size = f;
      }
    else {
      const f = [...e.gizmoDrag.rotation], m = f[e.gizmoDrag.axisIndex] + c * 0.75;
      f[e.gizmoDrag.axisIndex] = u ? ne(m, 15) : m, e.gizmoDrag.object.rotation = f;
    }
    const p = e.gizmoDrag.group || [], d = p.find((f) => f.object === e.gizmoDrag.object)?.transform;
    if (p.length > 1 && d)
      if (e.state.gizmo_mode === "translate") {
        const f = E(e.gizmoDrag.object.position, d.position);
        for (const m of p) m.object.position = x(m.transform.position, f);
      } else if (e.state.gizmo_mode === "rotate") {
        const f = E(e.gizmoDrag.object.rotation, d.rotation);
        for (const m of p)
          m.object.position = x(e.gizmoDrag.groupPivot, xe(E(m.transform.position, e.gizmoDrag.groupPivot), f)), m.object.rotation = x(m.transform.rotation, f);
      } else {
        const f = e.gizmoDrag.object.size.map((m, h) => m / Math.max(0.01, d.size[h]));
        for (const m of p) {
          const h = E(m.transform.position, e.gizmoDrag.groupPivot);
          m.object.position = x(e.gizmoDrag.groupPivot, h.map((w, v) => w * f[v])), m.object.size = m.transform.size.map((w, v) => Math.max(0.01, w * f[v]));
        }
      }
    for (const f of p.length ? p : [{ object: e.gizmoDrag.object }]) e.commitObjectEdit(f.object);
    e.refreshInspector(), e.render();
    return;
  }
  if (!e.drag) {
    const s = e.interactionElement.getBoundingClientRect(), i = to(e, [
      (t.clientX - s.left) * e.canvas.width / Math.max(1, s.width),
      (t.clientY - s.top) * e.canvas.height / Math.max(1, s.height)
    ]), l = i ? i.free ? "free" : i.index : null;
    l !== e.hoveredGizmoHandle && (e.hoveredGizmoHandle = l, e.interactionElement.style && (e.interactionElement.style.cursor = i ? "grab" : "default"), e.render());
    return;
  }
  const a = t.clientX - e.drag.x, r = t.clientY - e.drag.y;
  if (!e.drag.historyCheckpointed && Math.hypot(a, r) < 3) return;
  e.drag.moved = !0;
  const o = !e.drag.historyCheckpointed && !e.drag.editorView;
  ge(e, e.drag, e.drag.editorView ? "Navigate viewport" : "Move camera"), o && e.beginCameraEdit();
  const n = e.drag.camera;
  if (e.drag.dolly) {
    const s = Math.exp(r * 5e-3 * (e.dollySensitivity ?? 1)), i = E(n.position, n.target);
    e.drag.target.position = x(n.target, T(i, s)), e.drag.target.camera_type === "orthographic" && (e.drag.target.zoom = Math.max(0.01, (n.zoom || 1) / s));
  } else if (e.drag.fly) {
    const s = E(n.target, n.position), i = W(s);
    let l = Math.atan2(s[0], s[2]), c = Math.asin(D(s[1] / i, -0.999, 0.999));
    l -= a * 8e-3, c = D(c - r * 8e-3, -1.45, 1.45), e.drag.target.target = [
      n.position[0] + i * Math.sin(l) * Math.cos(c),
      n.position[1] + i * Math.sin(c),
      n.position[2] + i * Math.cos(l) * Math.cos(c)
    ];
  } else if (e.drag.shift) {
    const { right: s, up: i } = q(n), l = Be(n, e.interactionElement.getBoundingClientRect().height) * (e.panSensitivity ?? 1), c = x(T(s, -a * l), T(i, r * l));
    e.drag.target.position = x(n.position, c), e.drag.target.target = x(n.target, c);
  } else {
    const s = E(n.position, n.target), i = W(s);
    let l = Math.atan2(s[0], s[2]), c = Math.asin(D(s[1] / i, -0.999, 0.999));
    l -= a * 8e-3, c = D(c + r * 8e-3, -1.45, 1.45), e.drag.target.position = [
      n.target[0] + i * Math.sin(l) * Math.cos(c),
      n.target[1] + i * Math.sin(c),
      n.target[2] + i * Math.cos(l) * Math.cos(c)
    ];
  }
  e.drag.editorView ? (e.scheduleSerialize(), e.render()) : e.commitCameraEdit();
}
function no(e) {
  if (e.transformControlsDragging)
    return e.transformControlsWiring?.cancelDrag(), !0;
  if (!e.drag && !e.gizmoDrag && !e.targetFreeDrag && !e.boxSelection && !e.pathDrag && !e.keyDrag && !e.curveDrag && !e.timelineDrag && !e.timelinePanDrag && !e.boxSelect && !e.curvePanDrag && !e.curveScrub && !e.curveBoxSelect) return !1;
  const t = [e.drag, e.gizmoDrag, e.targetFreeDrag, e.pathDrag, e.keyDrag, e.curveDrag].some((a) => a?.historyCheckpointed);
  return e.keyDrag?.badge?.remove?.(), e.boxSelect?.overlay?.remove?.(), e.drag?.camera && e.drag?.target && (Object.assign(e.drag.target, e.drag.camera), e.drag.editorView && e.scheduleSerialize()), e.drag = null, e.gizmoDrag = null, e.targetFreeDrag = null, e.boxSelection = null, e.pathDrag = null, e.keyDrag = null, e.curveDrag = null, e.timelineDrag = null, e.timelinePanDrag = null, e.boxSelect = null, e.curvePanDrag = null, e.curveScrub = null, e.curveBoxSelect = null, ke(e), t && e.undo(), e.finishCameraEdit(), e.refreshInspector(), e.render(), e.setStatus(_("Interaction cancelled")), !0;
}
function gc(e, t) {
  if (t?.type === "pointercancel" || t?.type === "lostpointercapture") {
    t.pointerId === e.activePointerId && no(e);
    return;
  }
  if (e.pathDrag) {
    const s = e.pathDrag.moved;
    e.pathDrag = null, ke(e), s && (e.scheduleSerialize(), e.refreshKeys(), e.setStatus(_("Path key moved")));
    return;
  }
  if (e.curveHandleDrag) {
    const s = e.curveHandleDrag.moved;
    e.curveHandleDrag = null, ke(e), s && (e.webgl && (e.webgl.pathKey = ""), e.scheduleSerialize(), e.refreshKeys(), e.setStatus(_("Curve handle updated")));
    return;
  }
  if (e.boxSelection) {
    fi(e);
    return;
  }
  const a = e.keyDrag, r = !!(e.drag && !e.drag.editorView || e.targetFreeDrag), o = !!e.gizmoDrag;
  e.gizmoDrag?.type === "camera_path" && (e.serialize?.(), e.refreshKeys?.(), e.setStatus(_("Camera path transformed"))), e.drag && (e.lastRightClickWasDrag = !!(e.drag.button === 2 && (e.drag.moved || e.drag.historyCheckpointed))), hi(e, t), gi(e), a && (a.badge?.remove(), e.editingKeyFrame = null, e.updateKeyVisualState(), e.root.focus({ preventScroll: !0 }), a.engaged && (e.suppressKeyClick = !0, setTimeout(() => {
    e.suppressKeyClick = !1;
  }, 100))), r && e.finishCameraEdit(), o && (e.editingKeyFrame = null, e.updateKeyVisualState(), e.drawCurveEditor());
}
function yc(e, t) {
  if (t.target.closest?.(".viewport-inspector, .scene-tree, .menu-panel, .context-menu, .viewport-quick-bar"))
    return;
  t.preventDefault(), t.stopPropagation(), e.closeMenus();
  const a = Ks(t, e.interactionElement.getBoundingClientRect().height);
  if (!a) return;
  if (e.isNavigatingFly) {
    e.cameraSpeed = D(e.cameraSpeed * Math.exp(-a * 1e-3), 0.05, 20), e.setStatus(_("Fly speed: {value1}x", { value1: e.cameraSpeed.toFixed(2) }));
    return;
  }
  mi(e);
  const r = e.state.view_mode !== "camera";
  if (!r && e.state.camera_lock) {
    e.setStatus?.(_("Camera View is locked (click 🔒 to unlock)"));
    return;
  }
  const o = Q(e);
  r || e.beginCameraEdit();
  const n = D(a * 1e-3, -0.4, 0.4), s = E(o.position, o.target);
  o.position = x(o.target, T(s, Math.exp(n))), o.camera_type === "orthographic" && (o.zoom = Math.max(0.01, (o.zoom || 1) * Math.exp(-n))), r ? (e.scheduleSerialize(), e.render()) : (e.commitCameraEdit(), e.finishCameraEdit());
}
const yi = (e) => {
  const t = new Set((e.motion_layers || []).map((r) => r.id));
  let a = t.size + 1;
  for (; t.has(`motion_${a}`); ) a += 1;
  return `motion_${a}`;
};
function qe(e, { sourceKind: t = "manual_2d", label: a, keys: r, source: o = {} }) {
  if (!pa.includes(t)) throw new Error(`Unsupported motion source: ${t}`);
  const n = yi(e), s = { id: n, label: a || `Motion ${n.split("_").at(-1)}`, enabled: !0, semantic: "screen_point", source_kind: t, keys: r.map((i) => ({ visible: !0, interpolation: "linear", ...i })), source: { ...o } };
  return e.motion_layers ||= [], e.motion_layers.push(s), e.selected_motion_layer_id = n, s;
}
function at(e) {
  return (e.motion_layers || []).find((t) => t.id === e.selected_motion_layer_id) || null;
}
function Mt(e, t) {
  return e.motion_tool = ua.includes(t) ? t : "select", e.motion_tool;
}
function bi(e, t) {
  if (fa.includes(t))
    for (const a of e.keys) a.interpolation = t;
}
function vi(e, t, a) {
  if (!e?.keys?.length || a < t) return;
  if (e.keys.length === 1) {
    e.keys[0].time_seconds = t;
    return;
  }
  const r = (a - t) / (e.keys.length - 1);
  e.keys.forEach((o, n) => {
    o.time_seconds = t + r * n;
  });
}
function so(e, t) {
  e.motion_layers = (e.motion_layers || []).filter((a) => a.id !== t), e.selected_motion_layer_id === t && (e.selected_motion_layer_id = e.motion_layers[0]?.id || null);
}
function _i(e, t) {
  const a = t.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (e.clientX - a.left) / Math.max(1, a.width))),
    y: Math.max(0, Math.min(1, (e.clientY - a.top) / Math.max(1, a.height)))
  };
}
function Si(e, t, a, r, o) {
  const n = de(e, a, e.objects);
  let s = t?.point;
  if (t?.object_id) {
    const u = e.objects.find((f) => f.id === t.object_id);
    if (!u) return null;
    const p = Dn(e.objects, u), d = Array.isArray(t.local_point) ? t.local_point : [0, 0, 0];
    s = [p.position[0] + d[0] * p.size[0], p.position[1] + d[1] * p.size[1], p.position[2] + d[2] * p.size[2]];
  }
  if (!Array.isArray(s)) return null;
  const i = F(s, n, r, o);
  if (!i) return null;
  const l = i[0] / r, c = i[1] / o;
  return { x: l, y: c, visible: l >= 0 && l <= 1 && c >= 0 && c <= 1 };
}
function wi(e, t = 6e-3) {
  if (e.length < 3) return e;
  const a = [e[0]];
  for (const r of e.slice(1, -1)) {
    const o = a.at(-1);
    Math.hypot(r.x - o.x, r.y - o.y) >= t && a.push(r);
  }
  return a.push(e.at(-1)), a;
}
function io(e, t, a = 0.035) {
  let r = null, o = a;
  for (const n of e || []) for (const s of n.keys || []) {
    const i = Math.hypot(s.x - t.x, s.y - t.y);
    i <= o && (r = n, o = i);
  }
  return r;
}
function Ci(e, t, a, r) {
  const o = wi(t);
  if (o.length < 2) return null;
  const n = Math.max(0, r - a);
  return qe(e, {
    sourceKind: "manual_2d",
    label: `Track ${(e.motion_layers || []).length + 1}`,
    keys: o.map((s, i) => ({ ...s, time_seconds: a + n * i / (o.length - 1) }))
  });
}
function rt(e, t) {
  return _i(t, e.interactionElement);
}
function xi(e, t) {
  const a = io(e.motion_layers, t);
  return a ? (so(e, a.id), a) : null;
}
const ot = (e) => {
  e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation?.();
}, ea = (e) => {
  const t = e.state.playback_range || [e.frame, e.state.duration_frames - 1];
  return [t[0] / e.state.fps, t[1] / e.state.fps];
}, oe = (e, t) => {
  e.serialize(), e.render(), e.setStatus(t);
};
function He(e) {
  for (const t of e.root.querySelectorAll("[data-motion-tool]")) {
    const a = t.dataset.motionTool === e.state.motion_tool;
    t.classList.toggle("active", a), t.setAttribute("aria-pressed", String(a));
  }
  e.interactionElement.dataset.motionTool = e.state.motion_tool;
}
function Mi(e, t) {
  const a = e.state.objects.find((c) => c.id === e.selectedObjectId), r = e.motionCreationKind, n = (r === "object" || r !== "world" && !!a) && a ? "object_point" : "world_point", s = n === "object_point" ? { object_id: a.id, local_point: [0, 0, 0] } : { point: e.webgl?.intersectScenePoint?.(t.x * e.canvas.width, t.y * e.canvas.height, e.canvas.width, e.canvas.height) || [...e.camera.target] }, i = Si(e.state, s, e.frame, e.canvas.width, e.canvas.height) || t, l = n === "object_point" ? `${a.name || a.id} Track` : "World Anchor";
  return qe(e.state, { sourceKind: n, label: l, keys: [{ time_seconds: e.frame / e.state.fps, x: i.x, y: i.y, visible: i.visible !== !1 }], source: s });
}
function bc(e, t) {
  for (const o of e.root.querySelectorAll("[data-motion-tool]"))
    o.addEventListener("click", () => {
      e.motionCreationKind = "", Mt(e.state, o.dataset.motionTool), He(e), e.render();
    }, { signal: t });
  for (const o of e.root.querySelectorAll("[data-motion-preset]"))
    o.addEventListener("click", () => {
      e.checkpoint("Add camera field"), qe(e.state, { sourceKind: "camera_field", label: `${o.dataset.motionPreset} Field`, keys: [{ time_seconds: 0, x: 0.5, y: 0.5 }], source: { preset: o.dataset.motionPreset, point: [...e.camera.target] } }), oe(e, `Camera field: ${o.dataset.motionPreset}`);
    }, { signal: t });
  e.root.querySelector('[data-role="motion-interpolation"]')?.addEventListener("change", (o) => {
    const n = at(e.state);
    n && (e.checkpoint("Set motion interpolation"), bi(n, o.target.value), oe(e, `Motion interpolation: ${o.target.value}`));
  }, { signal: t }), e.root.querySelector('[data-role="motion-key-visible"]')?.addEventListener("change", (o) => {
    const n = at(e.state);
    if (!n?.keys?.length) return;
    const s = e.frame / e.state.fps, i = n.keys.reduce((l, c) => Math.abs(c.time_seconds - s) < Math.abs(l.time_seconds - s) ? c : l);
    e.checkpoint("Set motion visibility"), i.visible = o.target.checked, oe(e, `Motion key ${i.visible ? "visible" : "hidden"}`);
  }, { signal: t });
  for (const o of e.root.querySelectorAll("[data-motion-layer-action]"))
    o.addEventListener("click", () => {
      const n = at(e.state);
      if (!n) return;
      const s = o.dataset.motionLayerAction;
      if (e.checkpoint(s === "delete" ? "Delete motion layer" : s === "retime" ? "Retime motion layer" : "Toggle motion layer"), s === "delete") so(e.state, n.id);
      else if (s === "retime") {
        const [i, l] = ea(e);
        vi(n, i, l);
      } else n.enabled = !n.enabled;
      oe(e, s === "delete" ? "Motion layer deleted" : s === "retime" ? "Motion layer retimed" : `Motion layer ${n.enabled ? "enabled" : "disabled"}`);
    }, { signal: t });
  const a = e.interactionElement;
  a.addEventListener("pointerdown", (o) => {
    const n = e.state.motion_tool;
    if (n === "select" || o.button !== 0) return;
    ot(o), a.setPointerCapture?.(o.pointerId);
    const s = rt(e, o);
    if (n === "track") {
      e.checkpoint("Draw motion track"), e.motionTrackDraft = { pointerId: o.pointerId, points: [s] };
      return;
    }
    e.checkpoint(n === "erase" ? "Erase motion track" : "Add motion anchor"), n === "anchor" ? qe(e.state, { sourceKind: "static_anchor", label: `Anchor ${(e.state.motion_layers || []).length + 1}`, keys: [{ time_seconds: e.frame / e.state.fps, ...s, interpolation: "hold" }] }) : n === "project" ? Mi(e, s) : n === "erase" && xi(e.state, s), oe(e, `Motion tool: ${n}`);
  }, { capture: !0, signal: t }), a.addEventListener("pointermove", (o) => {
    e.motionTrackDraft?.pointerId === o.pointerId && (ot(o), e.motionTrackDraft.points.push(rt(e, o)), e.render());
  }, { capture: !0, signal: t });
  const r = (o) => {
    const n = e.motionTrackDraft;
    if (n?.pointerId !== o.pointerId) return;
    ot(o), e.motionTrackDraft = null;
    const [s, i] = ea(e), l = Ci(e.state, n.points, s, i);
    oe(e, l ? `Motion track: ${l.label}` : "Motion track needs a longer stroke");
  };
  a.addEventListener("pointerup", r, { capture: !0, signal: t }), a.addEventListener("pointercancel", r, { capture: !0, signal: t }), a.addEventListener("click", (o) => {
    if (e.state.motion_tool !== "select" || o.button !== 0) return;
    const n = io(e.state.motion_layers, rt(e, o));
    n && (e.state.selected_motion_layer_id = n.id, e.render());
  }, { signal: t }), He(e);
}
const ki = {
  draw: { tool: "track", label: "Draw Path", hint: "Draw a trajectory in the Camera View. Release to finish, Esc to cancel." },
  object: { tool: "project", label: "Track Object", hint: "Click the selected object in the viewport to follow it." },
  world: { tool: "project", label: "World Point", hint: "Click a surface or point in the viewport to pin a fixed 3D point." },
  anchor: { tool: "anchor", label: "Screen Anchor", hint: "Click to place a control point at a fixed screen position." }
};
function Ai(e, t) {
  const a = ki[t];
  if (a) {
    if (t === "object" && !(e.state.objects || []).some((r) => r.id === e.selectedObjectId)) {
      e.setStatus("Select a scene object first, then choose Track Object.");
      return;
    }
    e.checkpoint?.(`Motion: ${a.label}`), Mt(e.state, a.tool), e.motionCreatingLabel = a.label, e.motionCreationKind = t, He(e), e.render(), e.setStatus(a.hint);
  }
}
function lo(e) {
  return (e.state.motion_tool || "select") === "select" && !e.motionTrackDraft ? !1 : (Mt(e.state, "select"), e.motionTrackDraft = null, e.motionCreatingLabel = "", e.motionCreationKind = "", He(e), e.render(), e.setStatus("Motion creation cancelled."), !0);
}
function vc(e, t) {
  for (const a of e.root.querySelectorAll("[data-motion-create]"))
    a.addEventListener("click", () => Ai(e, a.dataset.motionCreate), { signal: t });
  e.root.querySelector("[data-motion-create-cancel]")?.addEventListener("click", () => lo(e), { signal: t });
}
const Ti = Object.freeze({
  x: ["right", "left"],
  y: ["top", "bottom"],
  z: ["front", "back"]
}), Di = Object.freeze({
  front: "back",
  back: "front",
  right: "left",
  left: "right",
  top: "bottom",
  bottom: "top"
});
function _c(e, t) {
  const a = Ti[e];
  return a ? t === a[0] ? a[1] : a[0] : null;
}
function Ei(e) {
  return Di[e] || null;
}
function ta(e, t, a) {
  const r = e.viewportCamera(), o = e.state.view_mode !== "camera", n = E(r.position, r.target), s = W(n);
  if (!(s > 1e-4)) return;
  const i = Math.atan2(n[0], n[2]) + t, l = D(Math.asin(D(n[1] / s, -0.999, 0.999)) + a, -1.45, 1.45);
  o || e.beginCameraEdit(), r.position = x(r.target, T([
    Math.sin(i) * Math.cos(l),
    Math.sin(l),
    Math.cos(i) * Math.cos(l)
  ], s)), o ? (e.scheduleSerialize(), e.render()) : (e.commitCameraEdit(), e.finishCameraEdit());
}
const be = { t: "translate", r: "rotate", s: "scale" }, Ii = [
  ["viewport", ".viewport-wrap"],
  ["sequence", '[data-role="graph-sequence"]'],
  ["timeline", '[data-role="dope-stage"]'],
  ["graph", ".curve-editor"],
  ["timeline", ".oc-timeline"],
  // The outliner / scene panel: without its own zone a Delete pressed with a
  // scene row focused fell through to whatever zone was last touched (usually
  // the timeline, which only deletes keyframes) so objects could not be
  // removed from the tree at all.
  ["scene", '[data-tab-panel="scene"]']
], ji = 'button,summary,a[href],[role="button"],[role="menuitem"],[role="tab"],[role="option"],[role="checkbox"],[role="switch"]';
function Pi(e) {
  return e instanceof HTMLElement || e instanceof SVGElement ? !!e.closest?.(ji) : !1;
}
function Oi(e) {
  const t = typeof Element < "u" ? Element : typeof HTMLElement < "u" ? HTMLElement : null;
  return t && !(e instanceof t) || !e || typeof e != "object" ? !1 : ["INPUT", "SELECT", "TEXTAREA"].includes(e.tagName) || !!e.isContentEditable || !!e.closest?.('[contenteditable="true"],span.property_value');
}
function Ni(e) {
  const t = typeof HTMLElement < "u" && e instanceof HTMLElement || e?.closest ? e : null;
  for (const [a, r] of Ii)
    if (t?.closest?.(r)) return a;
  return null;
}
function Ri(e, t) {
  return Ni(e) || t?.lastKeyZone || "viewport";
}
let aa = !1;
function zi() {
  aa || typeof window > "u" || (aa = !0, window.addEventListener("keydown", (e) => {
    if (!ls()) return;
    const t = e.composedPath?.()[0] || e.target, a = cs(t);
    !a || a.disposed || Li(a, e) && (e.preventDefault(), e.stopImmediatePropagation?.(), e.stopPropagation());
  }, { capture: !0 }));
}
function Li(e, t) {
  if (!ms()) return !1;
  const a = t.composedPath?.()[0] || t.target;
  if (Oi(a) || (t.code === "Space" || t.key === "Enter") && Pi(a)) return !1;
  if (e.contextMenu.onKey(t)) return !0;
  if (e.modalTransform)
    return di(e, t), !0;
  if (e.modelPreview && t.key === "Escape")
    return Xe(e), !0;
  if (Vi(e, t)) return !0;
  const r = t.code;
  if ((t.ctrlKey || t.metaKey) && !r.startsWith("Numpad") || t.altKey) return !1;
  const o = Ri(a, e);
  switch (o) {
    case "viewport":
      return Bi(e, t);
    case "sequence":
      return Gi(e, t);
    case "timeline":
    case "graph":
      return Ki(e, t, o);
    case "scene":
      return Fi(e, t);
    default:
      return !1;
  }
}
function Fi(e, t) {
  return t.key === "Delete" || t.key === "Backspace" ? (t.repeat || (e.selectedObjectIds?.size > 1 ? e.deleteSelectedObjects?.() : e.selectedObjectId && e.deleteObject(e.selectedObjectId)), !0) : t.key === "F2" ? (!t.repeat && e.selectedObjectId && e.renameObject(e.selectedObjectId), !0) : t.key.toLowerCase() === "h" && !t.ctrlKey && !t.metaKey && !t.altKey ? (!t.repeat && e.selectedObjectId && e.toggleObject(e.selectedObjectId), !0) : t.key === "Escape" ? !(e.selectedObjectIds?.size || e.selectedObjectId) ? !1 : (e.selectedObjectIds?.clear?.(), e.selectedObjectId = null, e.selectedEntity = "camera", e.refreshObjects(), e.refreshInspector(), e.render(), !0) : !1;
}
function Vi(e, t) {
  const a = t.key.toLowerCase(), r = t.ctrlKey || t.metaKey;
  return a === "escape" ? e.cameraPathDraw?.drawing && e.cancelCameraPathDraw?.() || no(e) || e.cancelCameraPathDraw?.() || lo(e) ? !0 : e.isNavigatingFly ? (e.isNavigatingFly = !1, e.setStatus("Fly Mode OFF"), !0) : !1 : r && a === "z" ? (t.repeat || (t.shiftKey ? e.redo() : e.undo()), !0) : r && a === "y" ? (t.repeat || e.redo(), !0) : r && a === "c" ? e.selectedKeyframe() ? (e.copyKeyframe(), !0) : !1 : r && a === "v" ? e.copiedKeyframe ? (e.pasteKeyframe(), !0) : !1 : r && a === "d" ? (t.repeat || (e.selectedEntity === "object" && e.selectedObjectId ? e.duplicateObject(e.selectedObjectId) : e.selectedEntity === "camera" && e.duplicateCamera(e.state.active_camera_id)), !0) : t.altKey && a === "h" ? (t.repeat || e.showAllObjects(), !0) : t.code === "Space" ? (t.repeat || e.togglePlay(), !0) : !1;
}
function Bi(e, t) {
  const a = t.key.toLowerCase(), r = t.code;
  if (e.selectedEntity === "camera_path" && !e.isNavigatingFly) {
    if (be[a])
      return t.repeat || (e.setTransformMode(be[a]), e.setStatus(`Path ${be[a]} — drag the gizmo, or arrow keys to nudge`)), !0;
    const i = e.state.spatial_grid_size || 0.5, l = { ArrowLeft: [-i, 0, 0], ArrowRight: [i, 0, 0], ArrowUp: [0, 0, -i], ArrowDown: [0, 0, i], PageUp: [0, i, 0], PageDown: [0, -i, 0] }[t.key];
    if (l)
      return t.repeat || e.transformCameraPath({ mode: "translate", delta: l }), !0;
  }
  if (t.shiftKey && a === "g" && !e.isNavigatingFly)
    return e.selectHierarchy(), !0;
  if (be[a] && !e.isNavigatingFly)
    return t.repeat || ii(e, be[a]), !0;
  if (a === "tab") {
    const i = e.state.select_mode === "object" ? "vertex" : "object";
    return e.setSelectMode(i), e.setStatus(i === "object" ? "Object Mode" : "Component Mode: Vertex"), !0;
  }
  if (a === "f" || r === "NumpadDecimal")
    return t.repeat || e.frameTarget(), !0;
  if ((a === "a" || t.key === "Home") && !e.isNavigatingFly && !t.shiftKey)
    return t.repeat || e.frameTarget({ all: !0 }), !0;
  if ((a === "i" || a === "k") && !t.ctrlKey && !t.metaKey && !t.altKey && !e.isNavigatingFly)
    return t.repeat || e.insertKeyframe(), !0;
  if (a === "n")
    return t.repeat || e.toggleInspector(), !0;
  if (t.shiftKey && (r === "Backquote" || a === "~") || a === "c" && !t.shiftKey && !t.altKey && !t.ctrlKey)
    return e.isNavigatingFly = !e.isNavigatingFly, e.setStatus(e.isNavigatingFly ? "Fly Mode ON · WASD/QE to fly, Drag to look, Esc/C to exit" : "Fly Mode OFF"), !0;
  const o = { Digit1: "vertex", Digit2: "edge", Digit3: "face", Digit4: "object" };
  if (o[r] || !r.startsWith("Numpad") && ["1", "2", "3", "4"].includes(a))
    return e.setSelectMode(o[r] || { 1: "vertex", 2: "edge", 3: "face", 4: "object" }[a]), !0;
  if (r === "Numpad0")
    return e.setViewMode("camera"), !0;
  if (r === "Numpad1")
    return e.setViewMode(t.ctrlKey || t.metaKey ? "back" : "front"), !0;
  if (r === "Numpad3")
    return e.setViewMode(t.ctrlKey || t.metaKey ? "left" : "right"), !0;
  if (r === "Numpad7")
    return e.setViewMode(t.ctrlKey || t.metaKey ? "bottom" : "top"), !0;
  if (r === "Numpad9") {
    const i = Ei(e.state.view_mode);
    return i ? e.setViewMode(i) : ta(e, Math.PI, 0), !0;
  }
  const n = Math.PI / 12, s = { Numpad4: [n, 0], Numpad6: [-n, 0], Numpad8: [0, n], Numpad2: [0, -n] };
  if (s[r])
    return ta(e, s[r][0], s[r][1]), !0;
  if (r === "Numpad5")
    return e.setViewMode(e.state.view_mode === "camera" ? "perspective" : "camera"), !0;
  if (a === "h" && !t.ctrlKey && !t.metaKey && !t.altKey)
    return !t.repeat && e.selectedEntity === "object" && e.selectedObjectId && e.toggleObject(e.selectedObjectId), !0;
  if (t.key === "Delete" || t.key === "Backspace")
    return t.repeat || (e.selectedEntity === "object" && e.selectedObjectIds?.size > 1 ? e.deleteSelectedObjects() : e.selectedEntity === "object" && e.selectedObjectId ? e.deleteObject(e.selectedObjectId) : e.selectedEntity === "camera" && e.deleteCamera(e.state.active_camera_id)), !0;
  if (["w", "a", "s", "d", "q", "e"].includes(a) && e.isNavigatingFly) {
    const i = e.viewportCamera(), l = e.state.view_mode !== "camera", { right: c, up: u, forward: p } = q(i), d = (t.shiftKey ? 0.6 : 0.18) * e.cameraSpeed, f = { w: T(p, d), s: T(p, -d), d: T(c, d), a: T(c, -d), e: T(u, d), q: T(u, -d) }[a];
    return l || e.beginCameraEdit(), i.position = x(i.position, f), i.target = x(i.target, f), l ? (e.serialize(), e.render()) : (e.commitCameraEdit(), e.finishCameraEdit()), !0;
  }
  return !1;
}
function Ki(e, t, a) {
  const r = t.key.toLowerCase(), o = t.code;
  if (r === "f")
    return t.repeat || (a === "graph" ? e.resetCurveZoom() : e.resetTimelineZoom?.()), !0;
  if (r === "i" || r === "k")
    return t.repeat || e.insertKeyframe(), !0;
  if (t.key === "Delete" || t.key === "Backspace")
    return t.repeat || e.deleteSelectedKeyframes(), !0;
  if (t.key === "ArrowUp" || t.shiftKey && t.key === "ArrowRight" || r === "." && o !== "NumpadDecimal")
    return e.goToAdjacentKey(1), !0;
  if (t.key === "ArrowDown" || t.shiftKey && t.key === "ArrowLeft" || r === ",")
    return e.goToAdjacentKey(-1), !0;
  if (t.key === "ArrowLeft")
    return e.nudgeSelectedKeyframes(-1) || e.setFrame(e.frame - 1), !0;
  if (t.key === "ArrowRight")
    return e.nudgeSelectedKeyframes(1) || e.setFrame(e.frame + 1), !0;
  if (t.key === "Home")
    return e.selectKeyframe(e.timelineKeyframes()[0]), !0;
  if (t.key === "End") {
    const n = e.timelineKeyframes();
    return e.selectKeyframe(n[n.length - 1]), !0;
  }
  return !1;
}
function nt(e) {
  e.scheduleSerialize(), e.refreshKeys(), e.refreshCameraSelectors(), e.render();
}
function Gi(e, t) {
  const a = t.key.toLowerCase();
  if (t.key === "ArrowLeft")
    return e.setFrame(e.frame - 1), !0;
  if (t.key === "ArrowRight")
    return e.setFrame(e.frame + 1), !0;
  if (t.key === "Home")
    return e.setFrame(0), !0;
  if (t.key === "End")
    return e.setFrame(e.state.duration_frames - 1), !0;
  if (a === "s" || a === "a")
    return t.repeat || (!Ne(e.state).length || a === "a" ? (e.checkpoint("Auto-split shots"), e.state.sequence = { ...e.state.sequence || { recording_path: "" }, enabled: !0, cuts: xo(e.state) }, nt(e)) : (e.checkpoint("Split shot"), ko(e.state, e.frame, null) ? nt(e) : e.setStatus("Move the playhead inside a shot first"))), !0;
  if (t.key === "Delete" || t.key === "Backspace") {
    if (t.repeat) return !0;
    const r = Ne(e.state), o = ma(e.state, e.frame), n = o ? r.findIndex((s) => s.start === o.start) : -1;
    return n >= 0 && (e.checkpoint("Remove shot"), Ao(e.state, n) && nt(e)), !0;
  }
  return !1;
}
function kt(e, t) {
  let a = !1;
  const r = e.onRemoved, o = function(...s) {
    a = !0, r?.apply(this, s);
  };
  o.__omnicamShim = !0, e.onRemoved = o;
  const n = () => {
    e.onRemoved?.__omnicamShim && (e.onRemoved = r);
  };
  return t().then((s) => {
    n(), !(a && !e.graph) && s(e);
  }).catch((s) => {
    n(), console.error("OmniCam: node UI failed to load", s);
  });
}
const ut = "MajoorOmniCamDirector", We = "MajoorOmniCamExtractor", pt = "MajoorOmniCamMonitor";
function Ye(e) {
  return String(e?.comfyClass || e?.type || e?.constructor?.comfyClass || e?.constructor?.type || "");
}
const co = {
  [ut]: { default: [720, 640], min: [480, 460] },
  [We]: { default: [761, 1458], min: [700, 760] },
  [pt]: { default: [798, 1634], min: [640, 680] }
}, qi = 0.92, Hi = 0.88;
function Wi([e, t], [a, r]) {
  if (typeof window > "u") return [e, t];
  const o = Math.round((window.innerWidth || e) * qi), n = Math.round((window.innerHeight || t) * Hi);
  return [
    Math.max(a, Math.min(e, o)),
    Math.max(r, Math.min(t, n))
  ];
}
function Ui(e, t) {
  const a = co[t];
  return !a || !e?.setSize ? !1 : (e.setSize(Wi(a.default, a.min)), !0);
}
function $i(e, t, a) {
  const r = co[t];
  if (!r || !e?.setSize) return !1;
  const o = Array.isArray(a) ? a : Array.isArray(e.size) ? e.size : [0, 0], n = Array.isArray(e.size) ? e.size : [0, 0], [s, i] = r.min, l = Math.max(Number(o[0]) || 0, s), c = Math.max(Number(o[1]) || 0, i);
  return l === n[0] && c === n[1] ? !1 : (e.setSize([l, c]), !0);
}
const ra = "oc-help-css", Ee = "#8b7bd8", mo = /* @__PURE__ */ new Map();
function At(e, t) {
  e && t && mo.set(e, t);
}
function ft(e) {
  return e && mo.get(e) || null;
}
const Xi = `
.oc-help-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;
  align-items:center;justify-content:center;z-index:10000;font:12px/1.35 system-ui,
  -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
.oc-help-card{background:#1a1a21;border:1px solid #2c2c38;border-radius:10px;
  width:min(680px,92vw);max-height:82vh;display:flex;flex-direction:column;
  box-shadow:0 14px 52px rgba(0,0,0,.6);overflow:hidden;color:#e6e6f0;
  animation:oc-help-in .14s ease}
@keyframes oc-help-in{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}
.oc-help-header{display:flex;align-items:center;gap:10px;padding:12px 14px;
  border-bottom:1px solid #2c2c38;flex:none}
.oc-help-h-icon{width:18px;height:18px;flex:none;border-radius:50%;background:${Ee};
  display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:12px}
.oc-help-h-title{flex:1;font-size:14px;font-weight:650;color:#fff;line-height:1.2}
.oc-help-close{flex:none;width:24px;height:24px;border-radius:6px;border:none;
  background:rgba(255,255,255,.06);color:#9a9aad;cursor:pointer;font-size:14px;
  line-height:1;display:flex;align-items:center;justify-content:center;transition:background .12s,color .12s}
.oc-help-close:hover{background:${Ee};color:#fff}
.oc-help-body{padding:13px 15px 15px;overflow-y:auto;font-size:12px;line-height:1.55}
.oc-help-section{margin-bottom:14px}
.oc-help-section:last-child{margin-bottom:0}
.oc-help-h{margin:0 0 6px;font-size:10px;font-weight:700;color:${Ee};
  text-transform:uppercase;letter-spacing:.06em}
.oc-help-p{margin:0 0 6px;white-space:pre-wrap;color:#cfcfd6}
.oc-help-p:last-child{margin-bottom:0}
.oc-help-ul{margin:0;padding-left:18px}
.oc-help-ul li{margin:0 0 4px}
.oc-help-defs{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;align-items:baseline}
.oc-help-defs dt{color:#fff;font-weight:600;white-space:nowrap}
.oc-help-defs dd{margin:0;color:#b8b8c4}
.oc-help code{background:rgba(255,255,255,.08);border-radius:3px;padding:1px 5px;
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#d4cdfa}
.oc-help-tip{margin-top:2px;padding:8px 10px;background:rgba(139,123,216,.12);
  border-left:2px solid ${Ee};border-radius:3px;color:#ddd;font-size:11.5px}
`;
function Yi() {
  if (document.getElementById(ra)) return;
  const e = document.createElement("style");
  e.id = ra, e.textContent = Xi, document.head.appendChild(e);
}
function se(e) {
  return String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/`([^`]+)`/g, (a, r) => `<code>${r}</code>`);
}
function Zi(e) {
  const t = document.createElement("div");
  if (t.className = "oc-help-section", e.heading) {
    const a = document.createElement("div");
    a.className = "oc-help-h", a.textContent = e.heading, t.appendChild(a);
  }
  if (e.body)
    for (const a of String(e.body).split(/\n\s*\n/)) {
      const r = document.createElement("p");
      r.className = "oc-help-p", r.innerHTML = se(a), t.appendChild(r);
    }
  if (Array.isArray(e.bullets) && e.bullets.length) {
    const a = document.createElement("ul");
    a.className = "oc-help-ul";
    for (const r of e.bullets) {
      const o = document.createElement("li");
      o.innerHTML = se(r), a.appendChild(o);
    }
    t.appendChild(a);
  }
  if (Array.isArray(e.defs) && e.defs.length) {
    const a = document.createElement("dl");
    a.className = "oc-help-defs";
    for (const r of e.defs) {
      const [o, n] = Array.isArray(r) ? r : [r, ""], s = document.createElement("dt");
      s.innerHTML = se(o);
      const i = document.createElement("dd");
      i.innerHTML = se(n), a.appendChild(s), a.appendChild(i);
    }
    t.appendChild(a);
  }
  return t;
}
let Ce = null;
function Qi() {
  Ce && Ce();
}
function oa(e) {
  e = e || {}, Yi(), Qi();
  const t = document.createElement("div");
  t.className = "oc-help-backdrop";
  const a = document.createElement("div");
  a.className = "oc-help-card oc-help", a.setAttribute("role", "dialog"), a.setAttribute("aria-modal", "true"), a.tabIndex = -1;
  const r = `oc-help-title-${Math.random().toString(36).slice(2, 8)}`;
  a.setAttribute("aria-labelledby", r), t.appendChild(a);
  const o = document.createElement("div");
  o.className = "oc-help-header";
  const n = document.createElement("span");
  n.className = "oc-help-h-icon", n.textContent = "?";
  const s = document.createElement("div");
  s.className = "oc-help-h-title", s.id = r, s.textContent = e.title || "Help";
  const i = document.createElement("button");
  i.className = "oc-help-close", i.type = "button", i.textContent = "✕", i.title = "Close (Esc)", o.appendChild(n), o.appendChild(s), o.appendChild(i), a.appendChild(o);
  const l = document.createElement("div");
  if (l.className = "oc-help-body", e.tagline) {
    const h = document.createElement("p");
    h.className = "oc-help-p", h.style.color = "#e6e6e6", h.innerHTML = se(e.tagline), l.appendChild(h);
  }
  const c = Array.isArray(e.sections) ? e.sections : [];
  for (const h of c)
    try {
      l.appendChild(Zi(h));
    } catch (w) {
      console.warn("[OmniCam] help: skipped a malformed section", w);
    }
  if (e.footer) {
    const h = document.createElement("div");
    h.className = "oc-help-tip", h.innerHTML = se(e.footer), l.appendChild(h);
  }
  a.appendChild(l);
  let u = !1;
  const p = document.activeElement instanceof HTMLElement ? document.activeElement : null, d = () => {
    document.removeEventListener("keydown", m, !0), t.remove(), Ce === d && (Ce = null), p && p.isConnected && typeof p.focus == "function" && p.focus({ preventScroll: !0 });
  };
  Ce = d;
  const f = () => Array.from(
    a.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
  ).filter((h) => !h.disabled && h.offsetParent !== null), m = (h) => {
    if (h.key === "Escape") {
      h.stopPropagation(), h.preventDefault(), d();
      return;
    }
    if (h.key === "Tab") {
      const w = f();
      if (!w.length) {
        h.preventDefault(), a.focus();
        return;
      }
      const v = w[0], b = w[w.length - 1], y = document.activeElement;
      h.shiftKey && (y === v || !a.contains(y)) ? (h.preventDefault(), b.focus()) : !h.shiftKey && (y === b || !a.contains(y)) && (h.preventDefault(), v.focus());
    }
  };
  return document.addEventListener("keydown", m, !0), i.addEventListener("click", (h) => {
    h.stopPropagation(), d();
  }), t.addEventListener("mousedown", (h) => {
    u = h.target === t;
  }), t.addEventListener("click", (h) => {
    h.target === t && u && d(), u = !1;
  }), a.addEventListener("mousedown", (h) => h.stopPropagation()), document.body.appendChild(t), (i.isConnected ? i : a).focus({ preventScroll: !0 }), d;
}
At("MajoorOmniCamDirector", {
  title: "OmniCam Director",
  tagline: "Interactive motion-scene authoring: block cameras and tracks in a live 3D viewport and record a clean playblast.",
  sections: [
    {
      heading: "What it does",
      body: "The Director opens a full 3D viewport on the node's face. You place cameras and reference objects, pose the frame, draw or project motion tracks, and record keyframes as you scrub the timeline. The result is a model-independent OmniCam MotionScene plus an optional neutral-grey playblast video."
    },
    {
      heading: "Basic workflow",
      bullets: [
        "Compose a frame in the viewport.",
        "Press `I` to insert a keyframe at the current time.",
        "Scrub the timeline, move the camera, press `I` again.",
        "Press `Space` to preview the move inside the viewport.",
        "Click `Playblast` to record the proxy reference video."
      ]
    },
    {
      heading: "Output",
      defs: [
        ["motion_scene", "Cameras, objects, normalized motion layers, cuts and authoring timeline."],
        ["playblast_video", "Optional clean playblast used as a model-motion reference."],
        ["audio", "Associated audio, passed through without model-specific processing."]
      ]
    }
  ],
  footer: "An Extractor MotionScene can be connected to Director and imported as a new editable camera."
});
At("MajoorOmniCamExtractor", {
  title: "OmniCam Extractor",
  tagline: "Solve a real video's camera motion into a canonical OmniCam MotionScene, ready for Director.",
  sections: [
    {
      heading: "What it does",
      body: "Extracts a relative 6DoF camera trajectory from one continuous video shot: pycolmap when it is installed, OpenCV otherwise -- see `method` below. The validated solve remains an internal camera primitive and is wrapped in a one-camera MotionScene for the Director.\n\nThe video must be a single continuous shot - hard cuts are reported in the output, not stitched across."
    },
    {
      heading: "Tracking without a queue",
      body: "The node's own face carries a matchmove panel: `TRACK` starts solving immediately, with no ComfyUI prompt queued and no model loaded. It works on a connected Load Video, a file picked through the panel, or a VIDEO already materialized by a previous execution -- never on an in-memory batch that has not run yet, which the panel says plainly rather than guessing.\n\nThe job moves PREPARING -> TRACKING -> SOLVING -> REFINING -> COMPLETED, with STOP cooperative rather than a kill: the solver is asked to stop between safe frames, so nothing is torn down mid-solve. The VIDEO tab shows the footage with live solver points overlaid as it tracks; TRACK 3D shows the solved path, read-only."
    },
    {
      heading: "Key inputs (queued execution)",
      defs: [
        ["video", "One continuous shot to solve."],
        ["method", "`auto` is the default: it takes `pycolmap` when installed, then `opencv_sift`. Naming one explicitly does not fall back -- it errors if that solver is not installed. `pycolmap` runs Structure-from-Motion (bundle adjustment over the whole shot) rather than frame-to-frame odometry: slower, but it does not zero out translation on a low-parallax or rotation-only segment the way `opencv_sift` does. See the optional extractor backend installation documentation for setup."],
        ["geometry_model", "Scene Reconstruct only: the output of `Load MoGe Model` or `Load Depth Anything 3`. `Scan` needs Depth Anything 3 Small or Base. OmniCam loads no model itself."],
        ["sam3_model / sam3_clip", "`Blockout`, `Hybrid` and `Scan` only: the MODEL and CLIP outputs of a `Load Checkpoint` node holding a SAM3 checkpoint."],
        ["lens_mode", "How the lens is described: `auto`, an explicit field of view, or a focal length + sensor width."],
        ["motion_scale", "Monocular solves have no metric scale; this rescales the recovered translation to fit your scene."],
        ["simplify_keys", "Reduces the solved path to a sparser, easier-to-edit set of keyframes within the given tolerances."]
      ]
    },
    {
      heading: "Outputs",
      defs: [
        ["motion_scene", "A canonical one-camera OmniCam MotionScene containing the solved trajectory."],
        ["solver_coverage", "Share of sampled frames that produced a pose; not camera accuracy."],
        ["report", "Human-readable notes: detected cuts, tracking quality, warnings."]
      ]
    }
  ],
  footer: "Low Solver Coverage usually means low-texture footage, motion blur, or a shot the solver treated as multiple cuts - check report first."
});
At("MajoorOmniCamMonitor", {
  title: "OmniCam Monitor",
  tagline: "Compile a MotionScene for one video model, and report what the translation cannot carry.",
  sections: [
    {
      heading: "What it does",
      body: `Monitor is the single exit point from OmniCam into the rest of your graph. Pick a target profile; it resolves the frame grid that model needs, compiles the MotionScene into that model's representation, and runs a preflight. Which output carries the payload depends on the profile's semantic, not on the model.

When the connected MotionScene comes straight from a Director, the preflight is live: it updates as you edit, with no queue and no model loaded, because the Director's own state is readable without running the graph. Any other source -- a third-party node, or nothing connected yet -- has no state to preview, and the panel says so rather than showing a stale or invented result; it fills in for real once you queue the workflow.`
    },
    {
      heading: "Choosing a profile",
      defs: [
        ["external_reference_video", "Reference video, unchanged. The default for a new Monitor: no frame grid, no fps conversion, no downstream node required. Passes the playblast straight through for a model with no dedicated profile -- Seedance, Kling, Veo, a private API. Never BLOCKED."],
        ["wan_camera_native", "Camera embedding. Real extrinsics and intrinsics into a native Wan camera embedding. The highest-fidelity path for camera motion; length resolves to 4n+1."],
        ["wan_move_native", "Screen tracks. Native TRACKS tensors for WanMoveTrackToVideo: track_path and track_visibility."],
        ["wan_track_native", "Screen tracks. Trajectory JSON for WanTrackToVideo, on the 121-sample source grid it resamples."],
        ["wanvideo_ati", "Screen tracks. Trajectory JSON for WanVideoATITracks (Wan 2.1 ATI, WanVideoWrapper); a fixed 121 samples."],
        ["ltx25_motion_track", "Screen tracks. Trajectory JSON for LTXVDrawTracks, then IC-LoRA Motion Track; length resolves to 8n+1."],
        ["h3_native", "Reference video. Playblast frames resampled to 24 fps plus a prompt, for MiniMaxH3ReferenceToVideo; length resolves to 17n+5."],
        ["h3_scene_coverage", "Prompt + options. No playblast: compiles the selected camera's orbit/arc directly into a complete H3 prompt and H3EDIT_OPTIONS for TextEncodeH3Edit; length resolves to 124/243/362 at 24 fps. Blocks on moving targets, cuts or more than one full turn, and recommends h3_native instead."],
        ["h3_api", "Reference video. The playblast as a VIDEO plus a prompt, for MinimaxHailuo03ReferenceNode."],
        ["seedance25_reference", "Reference video. The playblast plus a role-first prompt, for ByteDance Seedance 2.5 Reference to Video (ByteDance2ReferenceNodeV2); guide duration must be at least 1.8s, output resolves to 4-30s. guide_reference_index picks which Video N slot the guide occupies (1-10); guide_style and the Reference Role Matrix (reference_plan_json) describe what it and any other declared references are for."],
        ["happywan_reference", "Reference video. The playblast as @VideoN plus a prompt, for HappyWanReferenceToVideoApi: 2-45s, sides of 240-4096 px."],
        ["wan3_reference", "Reference video. The playblast as @VideoN plus a prompt, for Wan3ReferenceToVideoApi: up to 15s, and 30s shared with the output."],
        ["magi2_reference", "Reference video. The playblast as @VideoN plus a prompt, for Magi2ReferenceToVideoApi: 2-30s, output 4-30s."],
        ["muse_video", "Reference video. The playblast as @VideoN plus a prompt, for MetaMuseVideoEditApi: 4-30s at exactly 24 fps, and one of six sizes such as 1280x720."],
        ["ltx25_layout_to_render", "Reference video. The grey layout for LTX Add Video IC-LoRA Guide with the Layout to Render LoRA: 24 fps, 8n+1 frames, sides divisible by 64. The look comes from a separate first frame."]
      ]
    },
    {
      heading: "Outputs",
      body: "Every output is present on the node at once, but only the selected profile's are populated. Camera-embedding profiles fill `camera_embedding`; `wan_move_native` fills `native_tracks`; the other track profiles fill `tracks_json`; reference-video profiles fill `reference_video` or `reference_frames`; `h3_scene_coverage` fills `h3edit_options`. `final_prompt`, `target_width`, `target_height`, `target_length` and `target_fps` are always filled."
    },
    {
      heading: "Reading the preflight",
      bullets: [
        "BLOCKED stops the compile. It is never cosmetic.",
        "A multi-shot edit blocks camera and track profiles: one camera basis cannot describe an edit that cuts to a second camera. Reference-video profiles accept it, because the playblast carries the cuts, and swap the camera prompt for a neutral one.",
        "'Encodable trajectories' warns when a layer will not survive the JSON track format: hidden on the first sample means dropped, a visibility gap means cut at the gap.",
        "'Downstream contract' checks the node this profile targets. Missing or incompatible blocks; only the selected profile is binding."
      ]
    },
    {
      heading: "Reference source",
      bullets: [
        "The player above the preflight shows the Director's actual recorded playblast, not its live edit viewport -- gizmos and helpers never appear in it.",
        "'Playblast outdated' means the scene changed after this file was recorded: cameras, objects or cuts moved, but the compile still sends the old footage until you re-record. Not shown for playblasts recorded before this check existed -- there is nothing to compare them against."
      ]
    }
  ],
  footer: "Switching profile never changes the MotionScene, only which Monitor output you connect: the compiler is universal, the sockets are typed."
});
const na = "MajoorOmniCam.ShowHelp", ht = "oc-help-toolbar-icon", sa = "oc-help-toolbar-css", Ji = "#8b7bd8";
function el() {
  if (document.getElementById(sa)) return;
  const e = document.createElement("style");
  e.id = sa, e.textContent = `
    .${ht}{display:inline-flex;align-items:center;justify-content:center;
      width:16px;height:16px;border-radius:50%;background:${Ji};color:#fff;
      font-weight:700;font-size:11px;line-height:1}
    .${ht}::before{content:"?"}
  `, document.head.appendChild(e);
}
function tl() {
  return [...ae.canvas?.selectedItems || []].filter((e) => e?.comfyClass);
}
function al() {
  for (const e of tl()) {
    const t = ft(e.comfyClass);
    if (t) return t;
  }
  return null;
}
ae.registerExtension({
  name: "MajoorOmniCam.HelpToolbar",
  commands: [
    {
      id: na,
      label: "Help",
      icon: ht,
      function: () => {
        const e = al();
        e && oa(e);
      }
    }
  ],
  // ComfyUI calls this for every extension with the selected canvas item and
  // unions the returned command ids to render in the floating selection
  // toolbar. Never called on older frontends -> the command is registered but
  // simply never shown (harmless).
  getSelectionToolboxCommands(e) {
    const t = e && e.comfyClass;
    return t && ft(t) ? [na] : [];
  },
  // Right-click fallback so help is reachable even without the selection
  // toolbar hook.
  getNodeMenuItems(e) {
    const t = ft(e?.comfyClass);
    return t ? [null, { content: "? Help", callback: () => oa(t) }] : [];
  },
  setup() {
    el();
  }
});
const ia = ["camera_track", "scene_reconstruct"], rl = ["fast", "balanced", "high", "custom"], la = 1, ca = 12, da = 18, ol = [31, 30, 29, 26, 22, 20, 19, 18], nl = /* @__PURE__ */ new Set([
  "recon_geometry_provider",
  "recon_segmentation_provider",
  "recon_completion_provider",
  "recon_sam3_checkpoint",
  "recon_vggt_checkpoint",
  "recon_completion_policy",
  "recon_max_completion_objects",
  "recon_completion_object_ids"
]), sl = {
  recon_vggt_max_views: "recon_scan_max_views",
  recon_vggt_segmentation_views: "recon_scan_segmentation_views"
};
function il(e) {
  const t = [...e];
  if (ia.includes(t[0]) || t.unshift(ia[0]), typeof t[ca] == "boolean" && t.splice(ca, 0, 0), t.length > da && !rl.includes(t[da]))
    for (const a of ol) t.splice(a, 1);
  return t[la] === "dpvo" && (t[la] = "auto"), t;
}
function ll(e) {
  return e.filter((t) => t.link != null || !nl.has(t.name)).map((t) => {
    const a = sl[t.name];
    return a ? { ...t, name: a, widget: { ...t.widget, name: a } } : t;
  });
}
function cl(e) {
  const t = [e, ...e?.definitions?.subgraphs || []];
  for (const a of t.flatMap((r) => r?.nodes || []))
    a.type === We && (Array.isArray(a.widgets_values) && a.widgets_values.length && (a.widgets_values = il(a.widgets_values)), Array.isArray(a.inputs) && (a.inputs = ll(a.inputs)));
}
Wn(uo);
let ce = !1;
function Tt(e, t, a, r) {
  a ? Ui(e, t) : $i(e, t, r);
}
function Dt(e) {
  if (typeof e.configure != "function") return () => null;
  let t = null;
  const a = e.configure, r = (o) => a.call(e, o);
  return e.configure = function(o) {
    return t === null && Array.isArray(o?.size) && (t = [...o.size]), r(o);
  }, () => t;
}
function Ie(e, t) {
  const a = globalThis.__majoorOmniCamCiTrace;
  Array.isArray(a) && a.push({ stage: e, nodeId: t?.id ?? null, nodeClass: Ye(t), configuringGraph: ce });
}
zi();
yo(ae);
hs(ae);
ae.registerExtension({
  name: "Majoor.OmniCam.Director",
  settings: qr,
  beforeConfigureGraph() {
    ce = !0;
  },
  afterConfigureGraph() {
    ce = !1;
  },
  async nodeCreated(e) {
    if (Ye(e) !== ut) return;
    Ie("director:nodeCreated", e);
    const t = !ce, a = t ? null : Dt(e);
    await kt(e, async () => {
      Ie("director:import:start", e);
      const { attachDirectorShell: o } = await import("./chunk-urqM0cFi.js").then((n) => n.z);
      return Ie("director:import:resolved", e), o;
    });
    const r = e.__majoorOmniCamDirectorRuntime;
    r && (Ie("director:attach:complete", e), t && gs(r), Tt(e, ut, t, a?.()));
  }
});
ae.registerExtension({
  name: "Majoor.OmniCam.Extractor",
  beforeConfigureGraph(e) {
    cl(e);
  },
  async nodeCreated(e) {
    if (Ye(e) !== We) return;
    const t = !ce, a = t ? null : Dt(e);
    await kt(e, async () => (await import("./chunk-8GM7Dawa.js")).attachExtractor), e.__majoorOmniCamExtractorRuntime && Tt(e, We, t, a?.());
  }
});
ae.registerExtension({
  name: "Majoor.OmniCam.Monitor",
  async nodeCreated(e) {
    if (Ye(e) !== pt) return;
    const t = !ce, a = t ? null : Dt(e);
    await kt(e, async () => (await import("./chunk-BrnEVaAP.js")).attachMonitor), e.__majoorOmniCamMonitor && Tt(e, pt, t, a?.());
  }
});
export {
  Yl as $,
  ja as A,
  Qi as B,
  pl as C,
  xn as D,
  va as E,
  ma as F,
  wa as G,
  Al as H,
  Ft as I,
  lt as J,
  lc as K,
  Rl as L,
  Pa as M,
  me as N,
  Tl as O,
  j as P,
  fn as Q,
  Vt as R,
  So as S,
  M as T,
  Ne as U,
  ko as V,
  Ao as W,
  fl as X,
  xo as Y,
  Kl as Z,
  Zs as _,
  de as a,
  Sr as a$,
  xl as a0,
  gl as a1,
  mn as a2,
  bl as a3,
  yl as a4,
  vl as a5,
  Cl as a6,
  Jo as a7,
  Qo as a8,
  wl as a9,
  qa as aA,
  Fr as aB,
  Vr as aC,
  jr as aD,
  Ir as aE,
  Dr as aF,
  Er as aG,
  Pr as aH,
  Or as aI,
  Lr as aJ,
  Za as aK,
  Qa as aL,
  Ja as aM,
  Nr as aN,
  zr as aO,
  er as aP,
  ar as aQ,
  rr as aR,
  or as aS,
  nr as aT,
  ir as aU,
  lr as aV,
  cr as aW,
  dr as aX,
  pr as aY,
  fr as aZ,
  _r as a_,
  yt as aa,
  Le as ab,
  Ml as ac,
  Tn as ad,
  ya as ae,
  qo as af,
  ti as ag,
  ao as ah,
  xe as ai,
  Jt as aj,
  qs as ak,
  nc as al,
  Dn as am,
  oo as an,
  hl as ao,
  Ni as ap,
  ss as aq,
  $l as ar,
  qr as as,
  za as at,
  La as au,
  Fa as av,
  Va as aw,
  Ba as ax,
  Ka as ay,
  Ga as az,
  wt as b,
  sc as b$,
  wr as b0,
  Cr as b1,
  xr as b2,
  Mr as b3,
  kr as b4,
  Tr as b5,
  Ra as b6,
  Ul as b7,
  Bl as b8,
  Zn as b9,
  ec as bA,
  q as bB,
  Xl as bC,
  Zl as bD,
  Ve as bE,
  Ur as bF,
  Il as bG,
  Li as bH,
  Ll as bI,
  Fl as bJ,
  Vl as bK,
  zl as bL,
  pc as bM,
  uc as bN,
  ai as bO,
  eo as bP,
  fc as bQ,
  hc as bR,
  gc as bS,
  yc as bT,
  to as bU,
  ni as bV,
  mc as bW,
  dc as bX,
  cc as bY,
  Q as bZ,
  We as b_,
  Wl as ba,
  Gl as bb,
  ql as bc,
  Hl as bd,
  Xr as be,
  Is as bf,
  _c as bg,
  F as bh,
  $t as bi,
  kn as bj,
  Xe as bk,
  Es as bl,
  Si as bm,
  io as bn,
  bc as bo,
  vc as bp,
  El as bq,
  Cs as br,
  Ol as bs,
  Z as bt,
  _o as bu,
  jl as bv,
  Pl as bw,
  js as bx,
  tc as by,
  Xt as bz,
  D as c,
  ic as c0,
  _l as c1,
  Sl as c2,
  rc as c3,
  ac as c4,
  Ql as c5,
  ps as c6,
  Jl as c7,
  E as d,
  x as e,
  Ue as f,
  G as g,
  ga as h,
  wo as i,
  le as j,
  we as k,
  W as l,
  T as m,
  ie as n,
  Gs as o,
  dt as p,
  vt as q,
  Dl as r,
  Nl as s,
  oc as t,
  Re as u,
  Pt as v,
  kl as w,
  st as x,
  _ as y,
  yn as z
};
