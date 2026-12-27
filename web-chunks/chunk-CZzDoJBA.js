import { y as r, B as F } from "./chunk-Sbetvqe0.js";
import { S as z, b as B, p as K, u as Y, d as J } from "./chunk-B8CDpPxJ.js";
import "../../scripts/app.js";
import { api as h } from "../../scripts/api.js";
import { s as Q, M as X, E as Z } from "./chunk-CgFg9N9s.js";
import { e as a, a as D, d as ee, b as te, r as oe } from "./chunk-aMRv4Xsh.js";
import { w as re, n as T, o as ie } from "./chunk-eDH1quSt.js";
const ae = {
  "Appearance reference (intentional)": () => r("Appearance reference (intentional)"),
  "Camera motion control": () => r("Camera motion control"),
  "Connected playblast media": () => r("Connected playblast media"),
  "Downstream contract: external / user managed": () => r("Downstream contract: external / user managed"),
  "Guide angular velocity": () => r("Guide angular velocity"),
  "Guide focal-length change": () => r("Guide focal-length change"),
  "Guide motion readability": () => r("Guide motion readability"),
  "H3 API media transport": () => r("H3 API media transport"),
  "H3 camera completion": () => r("H3 camera completion"),
  "H3 camera direction": () => r("H3 camera direction"),
  "H3 camera representation": () => r("H3 camera representation"),
  "H3 camera timing": () => r("H3 camera timing"),
  "H3 loop closure": () => r("H3 loop closure"),
  "Playblast out of date": () => r("Playblast out of date"),
  "Reference media": () => r("Reference media"),
  "Reference plan": () => r("Reference plan"),
  "Reference-video budget": () => r("Reference-video budget"),
  "Selected playblast camera": () => r("Selected playblast camera"),
  "Single-camera scene": () => r("Single-camera scene")
}, E = {
  "Guide reference index": () => r("Guide reference index"),
  "Output duration": () => r("Output duration"),
  "Recommended video": () => r("Recommended video"),
  "Recorded video": () => r("Recorded video"),
  "Video duration": () => r("Video duration"),
  "Video for the model": () => r("Video for the model"),
  "Video frame rate": () => r("Video frame rate"),
  "Video size": () => r("Video size")
}, ne = {
  Contours: () => r("Contours"),
  Depth: () => r("Depth"),
  "Grey layout": () => r("Grey layout"),
  "Lit render": () => r("Lit render"),
  Normals: () => r("Normals"),
  "not used": () => r("not used"),
  "your choice": () => r("your choice")
}, se = {
  "Choose it in the Director's Video menu before recording the playblast.": () => r("Choose it in the Director's Video menu before recording the playblast."),
  "Grey layout is recommended: choose it in the Director's Video menu, then record the playblast again.": () => r("Grey layout is recommended: choose it in the Director's Video menu, then record the playblast again."),
  "Grey layout for a reference-video model; Depth or Contours for a control input (depth or canny ControlNet, VACE, Fun Control, LTX Union Control).": () => r("Grey layout for a reference-video model; Depth or Contours for a control input (depth or canny ControlNet, VACE, Fun Control, LTX Union Control)."),
  "The prompt describes another video. Set the Monitor's Video for the model back to Auto.": () => r("The prompt describes another video. Set the Monitor's Video for the model back to Auto."),
  "This target receives the camera or the motion tracks. The playblast is only a preview here.": () => r("This target receives the camera or the motion tracks. The playblast is only a preview here.")
}, w = (t, e) => Object.hasOwn(t, e) ? t[e]() : e;
function H(t) {
  const e = String(t.label || t.id || ""), [o, i] = e.split(/: (.*)/s);
  return i && Object.hasOwn(E, o) ? `${E[o]()}: ${w(ne, i)}` : w(ae, e);
}
function j(t) {
  return w(se, String(t.message || ""));
}
function y(t) {
  return Array.isArray(t) && t.length === 1 ? t[0] : t;
}
function ce(t) {
  const e = t?.ui && typeof t.ui == "object" ? t.ui : t || {}, o = Array.isArray(e.preflight) && e.preflight.length === 1 && Array.isArray(e.preflight[0]) ? e.preflight[0] : e.preflight, i = y(e.capabilities), n = y(e.target_profile), s = y(e.final_prompt);
  return {
    targetProfile: typeof n == "string" ? n : "",
    finalPrompt: typeof s == "string" ? s : "",
    preflight: Array.isArray(o) ? o : [],
    capabilities: i && typeof i == "object" ? i : { capabilities: [] }
  };
}
function V(t) {
  return !Array.isArray(t.suggestions) || !t.suggestions.length ? "" : `<ul class="oc-suggestions">${t.suggestions.map((e) => `<li>${a(e)}</li>`).join("")}</ul>`;
}
function O(t) {
  const e = D(t.state), o = t.message ? `<br><small>${a(j(t))}</small>` : "", i = t.recoverable ? ` <span class="oc-recoverable">${a(r("recoverable"))}</span>` : "";
  return `<div class="oc-row"${t.code ? ` data-code="${a(t.code)}"` : ""}><span><strong>${a(H(t))}</strong>${i}${o}${V(t)}</span><span class="oc-state" data-state="${e}">${a(Q(t.state || "UNKNOWN"))}</span></div>`;
}
function le(t) {
  const e = t.message ? `<br><small>${a(j(t))}</small>` : "";
  return `<div class="oc-row"><span><strong>${a(H(t))}</strong>${e}${V(t)}</span><span class="oc-mapping-quality" data-quality="${a(t.mapping_quality)}">${a(t.mapping_quality)}</span></div>`;
}
function M(t) {
  return String(t.id || "").startsWith("guide_health_");
}
function de(t, e, o = !1) {
  const i = o ? t ? r("LIVE — WOULD BLOCK") : r("LIVE PREVIEW") : t ? r("NO OUTPUT") : r("OUTPUT GENERATED");
  return e ? `${i} · ${e}` : i;
}
function k(t, e, { live: o = !1 } = {}) {
  const i = ce(e), n = i.preflight.filter((d) => d.mapping_quality), s = i.preflight.filter(M), c = i.preflight.filter((d) => !d.mapping_quality && !M(d)), l = t.querySelector('[data-role="compiled-prompt"]');
  l && (i.finalPrompt ? (l.textContent = i.finalPrompt, l.classList.remove("oc-empty"), l.dataset.empty = "0") : (l.textContent = r("Queue the workflow, or edit the connected Director live, to compile a prompt."), l.classList.add("oc-empty"), l.dataset.empty = "1"));
  const p = t.querySelector('[data-role="profile-preflight"]');
  p.innerHTML = c.length ? c.map(O).join("") : `<div class="oc-empty">${a(r("No preflight checks returned."))}</div>`;
  const _ = t.querySelector('[data-role="profile-diff"]');
  _ && (_.innerHTML = n.length ? n.map(le).join("") : `<div class="oc-empty">${a(r("No mapping-quality diagnostics for this compile."))}</div>`);
  const S = t.querySelector('[data-role="profile-health"]');
  S && (S.innerHTML = s.length ? s.map(O).join("") : `<div class="oc-empty">${a(r("No guide-health warnings."))}</div>`);
  const C = Array.isArray(i.capabilities.capabilities) ? i.capabilities.capabilities : [], W = t.querySelector('[data-role="profile-capabilities"]');
  W.innerHTML = C.length ? C.map((d) => `<div class="oc-row"><span>${a(d.display || d.adapter)}</span><span class="oc-state" data-state="${D(d.state)}">${a(d.state)}</span></div>`).join("") : `<div class="oc-empty">${a(r("No optional downstream capability detected."))}</div>`;
  const g = i.preflight.some((d) => String(d.state).toUpperCase() === "BLOCKED"), $ = t.querySelector('[data-role="monitor-status"]');
  return $.dataset.state = g ? "BLOCKED" : "READY", $.lastChild.textContent = g ? " " + r("BLOCKED") : " " + r("READY"), t.querySelector('[data-role="output-status"]').textContent = de(g, i.targetProfile, o), i;
}
const pe = "MajoorOmniCamDirector";
function ue(t) {
  return String(t?.comfyClass || t?.constructor?.type || "");
}
function u(t, e, o) {
  const i = t?.widgets?.find((n) => n.name === e);
  return i && i.value !== void 0 ? i.value : o;
}
function m(t) {
  return ue(t) === pe;
}
function G(t) {
  return {
    state_json: String(u(t, "state_json", "{}")),
    recording_path: String(u(t, "recording_path", "")),
    card_asset: String(u(t, "card_asset", "")),
    width: Number(u(t, "width", 1280)),
    height: Number(u(t, "height", 720)),
    fps: Number(u(t, "fps", 24)),
    duration_seconds: Number(u(t, "duration_seconds", 5)),
    render_mode: String(u(t, "render_mode", "solid"))
  };
}
function me(t) {
  return {
    target_profile: String(t?.target_profile ?? ""),
    base_prompt: String(t?.base_prompt ?? ""),
    target_width: Number(t?.target_width ?? 832),
    target_height: Number(t?.target_height ?? 480),
    // 0 tells the backend to inherit the connected shot's duration / fps.
    duration_seconds: Number(t?.duration_seconds ?? 0),
    target_fps: Number(t?.target_fps ?? 0),
    guide_reference_index: Number(t?.guide_reference_index ?? 0),
    guide_style: String(t?.guide_style ?? ""),
    reference_plan_json: String(t?.reference_plan_json ?? "")
  };
}
function he(t, e) {
  return {
    director: G(t),
    monitor: me(e)
  };
}
class fe extends X {
  constructor(e, { fps: o = 24, durationFrames: i = 1, onFrame: n = () => {
  } } = {}) {
    super(e, { fps: o, durationFrames: i, onFrame: n, loop: !0, muted: !0 });
  }
}
class ge {
  constructor(e, {
    delay: o = 250,
    endpoint: i = "/majoor/omnicam/monitor/live_preflight",
    onSnapshot: n = () => {
    },
    onError: s = () => {
    }
  } = {}) {
    this.api = e, this.delay = o, this.endpoint = i, this.onSnapshot = n, this.onError = s, this.timer = null, this.abort = null, this.scheduledKey = "", this.disposed = !1, this.generation = 0;
  }
  /** No-ops when this exact payload is already scheduled or was just sent. */
  schedule(e) {
    if (this.disposed) return;
    const o = JSON.stringify(e);
    o !== this.scheduledKey && (this.scheduledKey = o, clearTimeout(this.timer), this.timer = setTimeout(() => this.refresh(e), this.delay));
  }
  async refresh(e) {
    if (this.disposed) return null;
    this.abort?.abort(), this.abort = new AbortController();
    const o = ++this.generation;
    try {
      const i = await this.api.fetchApi(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(e),
        signal: this.abort.signal
      });
      if (!i.ok)
        throw new Error(await i.text?.() || `Monitor live preflight failed (${i.status})`);
      const n = await i.json();
      return this.disposed || o !== this.generation ? null : (this.onSnapshot(n), n);
    } catch (i) {
      return !this.disposed && o === this.generation && i?.name !== "AbortError" && this.onError(i), null;
    }
  }
  dispose() {
    this.disposed = !0, this.generation += 1, clearTimeout(this.timer), this.timer = null, this.abort?.abort(), this.abort = null, this.scheduledKey = "";
  }
}
const ye = 2e3;
function N(t) {
  return String(t?.comfyClass || t?.constructor?.type || "");
}
function ve(t) {
  const e = T(t, "motion_scene"), o = T(t, "playblast_video");
  return {
    sceneConnected: !!e,
    sceneOrigin: e,
    sceneNodeClass: N(e),
    playblastConnected: !!o,
    playblastOrigin: o,
    playblastNodeClass: N(o)
  };
}
class be {
  /** `onIdle` runs on each slow check, for upstream nodes that report nothing. */
  constructor(e, o, { interval: i = ye, onIdle: n = () => {
  } } = {}) {
    this.node = e, this.onChange = o, this.initialized = !1, this.last = "", this.unwatchGraph = re(e, () => setTimeout(() => this.poll(), 0)), this.timer = setInterval(() => {
      this.poll() || n();
    }, i), this.poll();
  }
  poll() {
    if (this.timer === null) return !1;
    const e = ve(this.node), o = JSON.stringify([
      e.sceneOrigin?.id ?? null,
      e.playblastOrigin?.id ?? null,
      e.playblastOrigin?.imageIndex ?? null
    ]);
    return this.initialized && o === this.last ? !1 : (this.initialized = !0, this.last = o, this.onChange(e), !0);
  }
  dispose() {
    this.unwatchGraph(), clearInterval(this.timer), this.timer = null;
  }
}
async function xe(t) {
  const e = await t.fetchApi("/majoor/omnicam/monitor/profiles");
  if (!e.ok) throw new Error(`Monitor profile catalog failed (${e.status})`);
  return e.json();
}
function we(t, e) {
  const o = t.querySelector('[data-role="profile-catalogue"]');
  if (!o) return;
  const i = Array.isArray(e?.profiles) ? e.profiles : [], n = Array.isArray(e?.capabilities?.capabilities) ? e.capabilities.capabilities : [], s = new Map(n.map((c) => [String(c.adapter), c]));
  o.innerHTML = i.length ? i.map((c) => {
    const p = (c.capability || s.get(String(c.id)))?.state || "missing";
    return `<div class="oc-row"><span><strong>${a(c.display_name)}</strong><br><small>${a(c.semantic)} · ${a(c.frame_policy)}</small></span><span class="oc-state" data-state="${a(p)}">${a(p)}</span></div>`;
  }).join("") : `<div class="oc-empty">${a(r("No Monitor profile is available."))}</div>`;
}
const R = "majoor.omnicam.monitor.preflight", _e = 1;
function Se(t, e, o) {
  const i = (n) => {
    const s = n?.detail;
    !s || Number(s.schema_version) !== _e || s.kind === "blocked_preflight" && String(s.node) === String(e.id) && (!s.output || o.disposed || o.blockedPreflight(s.output));
  };
  return t.addEventListener(R, i), () => {
    t.removeEventListener?.(R, i);
  };
}
const P = [
  "camera_motion",
  "camera_framing",
  "camera_pacing",
  "composition",
  "spatial_layout",
  "blocking",
  "subject_trajectory",
  "subject_action",
  "identity",
  "design",
  "materials",
  "lighting",
  "color",
  "atmosphere",
  "audio_voice",
  "audio_rhythm"
], L = ["image", "video", "audio"];
function A(t, e) {
  const o = new Set(Array.isArray(e) ? e : []);
  return t.map((i) => `<option value="${i}"${o.has(i) ? " selected" : ""}>${a(i)}</option>`).join("");
}
function Ce(t) {
  const e = L.includes(t.media_type) ? t.media_type : "image";
  return `<div class="oc-reference-row" data-role="reference-row">
    <input type="text" data-field="id" placeholder="${a(r("id"))}" value="${a(t.id || "")}">
    <select data-field="media_type">${L.map((o) => `<option value="${o}"${e === o ? " selected" : ""}>${a(o)}</option>`).join("")}</select>
    <input type="number" min="1" max="30" data-field="slot_hint" placeholder="1" value="${t.slot_hint || ""}">
    <select data-field="roles" multiple size="4" title="${a(r("Roles this reference is declared for"))}">${A(P, t.roles)}</select>
    <select data-field="ignore" multiple size="4" title="${a(r("Roles this reference explicitly does not carry"))}">${A(P, t.ignore)}</select>
    <button type="button" class="oc-remove-reference" data-act="reference-row-remove" aria-label="${a(r("Remove reference"))}">✕</button>
  </div>`;
}
function q(t, e) {
  const o = t.querySelector('[data-role="reference-matrix-rows"]');
  o && (o.innerHTML = e.length ? e.map(Ce).join("") : `<div class="oc-empty">${a(r("No additional references declared."))}</div>`);
}
function I(t) {
  return t ? [...t.selectedOptions].map((e) => e.value) : [];
}
function v(t) {
  return [...t.querySelectorAll('[data-role="reference-row"]')].map((e) => {
    const o = e.querySelector('[data-field="id"]')?.value.trim() || "", i = e.querySelector('[data-field="media_type"]')?.value || "image", n = e.querySelector('[data-field="slot_hint"]')?.value || "", s = I(e.querySelector('[data-field="roles"]')), c = I(e.querySelector('[data-field="ignore"]')), l = { id: o, media_type: i, roles: s };
    return n && (l.slot_hint = Number(n)), c.length && (l.ignore = c), l;
  }).filter((e) => e.id);
}
function $e(t) {
  const e = String(t || "").trim();
  if (!e) return [];
  try {
    const o = JSON.parse(e);
    return Array.isArray(o) ? o : [];
  } catch {
    return [];
  }
}
const Te = `${z}
  .majoor-omnicam.oc-monitor{width:100%;height:100%;min-height:0;contain:size;contain-intrinsic-height:600px;display:flex;flex-direction:column;overflow:auto;border:1px solid var(--oc-line);border-radius:var(--oc-radius);background:var(--oc-bg);container-type:inline-size}
  .oc-monitor .oc-header{justify-content:space-between}.oc-monitor .oc-header-actions{display:flex;align-items:center;gap:7px}
  .oc-monitor button,.oc-monitor select,.oc-monitor input,.oc-monitor textarea{font:inherit;color:var(--oc-text);background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:6px}
  .oc-monitor button{padding:5px 9px;cursor:pointer}.oc-monitor button:hover{border-color:var(--oc-accent)}
  .oc-monitor .oc-live{display:flex;align-items:center;gap:4px;color:var(--oc-text-dim)}
  .oc-monitor .oc-status-pill[data-state="WARNING"]{background:var(--oc-warn-bg);border-color:var(--oc-warn-line);color:var(--oc-warn-text)}
  .oc-monitor .oc-status-pill[data-state="BLOCKED"]{background:var(--oc-danger-bg);border-color:var(--oc-danger-line);color:var(--oc-danger-text)}
  .oc-monitor .oc-status-pill[data-state="OUTDATED"]{background:var(--oc-accent-soft);border-color:var(--oc-line);color:var(--oc-accent-text)}
  .oc-monitor .oc-status-pill[data-state="OFFLINE"]{background:var(--oc-sunken);border-color:var(--oc-line);color:var(--oc-text-dim)}
  .oc-monitor .oc-status-pill[data-state="CONNECTED"]{background:var(--oc-accent-soft);border-color:var(--oc-line);color:var(--oc-accent-text)}
  .oc-monitor .oc-source{padding:6px 12px;border-bottom:1px solid var(--oc-line);color:var(--oc-text-dim)}
  .oc-monitor .oc-reference-source{padding:2px 2px 6px;font-size:11px;color:var(--oc-text-dim)}
  .oc-monitor .oc-reference-source[data-warn="1"]{color:var(--oc-warn-text)}
  .oc-monitor .oc-reference-source[data-warn="2"]{color:var(--oc-danger-text)}
  .oc-monitor .oc-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(260px,.65fr);gap:9px;padding:9px;min-height:0;flex:0 0 auto}
  .oc-monitor .oc-column{display:flex;flex-direction:column;gap:9px;min-width:0}.oc-monitor .oc-player{position:relative;min-height:270px;background:#09090c;border-radius:8px;overflow:hidden}
  .oc-monitor video{display:block;width:100%;height:270px;object-fit:contain;background:#08080b}.oc-monitor .oc-player-empty{position:absolute;inset:0;display:grid;place-items:center;color:var(--oc-text-faint);pointer-events:none}
  .oc-monitor canvas[data-role="proxy-upstream-preview"]{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#08080b;filter:saturate(.7) brightness(.85)}
  /* [hidden] must win over the position:absolute/display:grid rules above --
     an author stylesheet rule otherwise beats the UA's [hidden]{display:none},
     so setting canvas.hidden/emptyEl.hidden = true left both painted on top
     of the actual <video>, showing a solid near-black box over real playback. */
  .oc-monitor .oc-player-empty[hidden],.oc-monitor canvas[data-role="proxy-upstream-preview"][hidden]{display:none}
  .oc-monitor .oc-player-controls{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding-top:7px}.oc-monitor .oc-player-controls input{flex:1;min-width:0}.oc-monitor .oc-player-controls output{min-width:62px;color:var(--oc-text-dim)}
  .oc-monitor .oc-player-empty{color:#98A3B8}
  .oc-monitor .oc-prompt-head{display:flex;justify-content:space-between;align-items:center;gap:8px}
  .oc-monitor .oc-prompt-text{white-space:pre-wrap;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:12px;line-height:1.5;max-height:220px;overflow:auto;padding:8px;background:var(--oc-sunken);border-radius:6px;margin-top:6px}
  .oc-monitor .icon-button{padding:3px 6px}
  .oc-monitor .oc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.oc-monitor .oc-row{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid var(--oc-line-soft)}
  .oc-monitor .oc-row:last-child{border-bottom:0}.oc-monitor .oc-row strong{font-weight:600}.oc-monitor .oc-row small{color:var(--oc-text-dim)}
  .oc-monitor .oc-state{font-size:11px;font-weight:750}.oc-monitor .oc-state[data-state="ready"]{color:var(--oc-ok-text)}.oc-monitor .oc-state[data-state="warning"]{color:var(--oc-warn-text)}.oc-monitor .oc-state[data-state="blocked"]{color:var(--oc-danger-text)}.oc-monitor .oc-state[data-state="pass"]{color:var(--oc-ok-text)}.oc-monitor .oc-state[data-state="risk"]{color:var(--oc-text-dim)}
  .oc-monitor .oc-mapping-quality{font-size:11px;font-weight:750;color:var(--oc-text-dim);white-space:nowrap}
  .oc-monitor .oc-mapping-quality[data-quality="DIRECT"]{color:var(--oc-ok-text)}
  .oc-monitor .oc-mapping-quality[data-quality="CONDITIONAL"]{color:var(--oc-accent-text)}
  .oc-monitor .oc-mapping-quality[data-quality="APPROXIMATED"]{color:var(--oc-warn-text)}
  .oc-monitor .oc-mapping-quality[data-quality="UNSUPPORTED"]{color:var(--oc-danger-text)}
  .oc-monitor .oc-suggestions{margin:3px 0 0;padding-left:15px;color:var(--oc-text-dim);font-size:11px}
  .oc-monitor .oc-recoverable{font-size:11px;font-weight:750;color:var(--oc-accent);border:1px solid var(--oc-accent);border-radius:4px;padding:0 4px}
  .oc-monitor .oc-reference-row{display:grid;grid-template-columns:1fr auto 56px 1fr 1fr auto;gap:5px;align-items:start;padding:6px 0;border-bottom:1px solid var(--oc-line-soft)}
  .oc-monitor .oc-reference-row:last-child{border-bottom:0}
  .oc-monitor .oc-reference-row input,.oc-monitor .oc-reference-row select{width:100%;padding:4px;font-size:11px}
  .oc-monitor .oc-remove-reference{padding:4px 7px}
  .oc-monitor .oc-add-reference{margin-top:7px}
  @container(max-width:700px){.oc-monitor .oc-reference-row{grid-template-columns:1fr}}
  .oc-monitor .oc-advanced>summary{cursor:pointer;list-style:none}.oc-monitor .oc-advanced>summary::-webkit-details-marker{display:none}
  .oc-monitor .oc-collapsible>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:6px;user-select:none}
  .oc-monitor .oc-collapsible>summary::-webkit-details-marker{display:none}
  .oc-monitor .oc-collapsible>summary::before{content:"\\25B8";color:var(--oc-text-faint);font-size:9px}
  .oc-monitor .oc-collapsible[open]>summary::before{content:"\\25BE"}
  .oc-monitor .oc-collapsible:not([open]){gap:0}
  .oc-monitor .oc-adapter-controls{display:grid;grid-template-columns:1fr 1fr;gap:6px}.oc-monitor .oc-adapter-controls label{display:flex;flex-direction:column;gap:3px;color:var(--oc-text-dim)}
  .oc-monitor .oc-adapter-controls .wide{grid-column:1/-1}.oc-monitor .oc-adapter-controls input,.oc-monitor .oc-adapter-controls select{width:100%;padding:5px}
  .oc-monitor .oc-hint{grid-column:1/-1;padding:6px 8px;border:1px solid var(--oc-line);border-radius:6px;background:var(--oc-sunken);color:var(--oc-text-dim);font-size:11px}
  .oc-monitor .oc-preview-label{display:flex;gap:7px;align-items:center;margin-bottom:7px}.oc-monitor .oc-preview-label span{font-size:11px;font-weight:750;color:var(--oc-accent)}
  .oc-monitor canvas{display:block;width:100%;height:auto;max-height:260px;background:var(--oc-sunken);border-radius:6px}.oc-monitor .oc-frame-strip{display:flex;gap:4px;overflow:auto}.oc-monitor .oc-frame-strip span{min-width:32px;padding:6px 3px;text-align:center;background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:4px;color:var(--oc-text-dim)}
  .oc-monitor .oc-tabs{display:flex;gap:4px;overflow:auto}.oc-monitor .oc-tab[aria-selected="true"]{background:var(--oc-accent-solid);border-color:var(--oc-accent-solid);color:var(--oc-accent-ink)}
  .oc-monitor .oc-copy-row{display:flex;justify-content:flex-end}.oc-monitor pre{min-height:95px;max-height:190px;overflow:auto;margin:0;padding:8px;white-space:pre-wrap;word-break:break-word;background:var(--oc-sunken);border-radius:6px;color:var(--oc-text-dim)}
  @container(max-width:700px){.oc-monitor .oc-layout{grid-template-columns:1fr}.oc-monitor .oc-grid{grid-template-columns:1fr}}
`, Ee = [
  ["external_reference_video", r("External / Generic Reference Video")],
  ["h3_api", "MiniMax H3 · Comfy API"],
  ["h3_native", "MiniMax H3 · Native"],
  ["h3_scene_coverage", "MiniMax H3 · Scene Coverage"],
  ["happywan_reference", "HappyWan Reference"],
  ["ltx25_layout_to_render", "LTX 2.5 Layout to Render"],
  ["ltx25_motion_track", "LTX 2.5 Motion Track"],
  ["magi2_reference", "MAGI-2 Reference"],
  ["muse_video", "Meta Muse Video"],
  ["seedance25_reference", "ByteDance Seedance 2.5 Reference"],
  ["wan3_reference", "Wan 3.0 Reference"],
  ["wan_camera_native", "Wan Camera Native"],
  ["wan_move_native", "Wan Move Native"],
  ["wan_track_native", "Wan Track Native"],
  ["wanvideo_ati", "WanVideo ATI"]
], Oe = [
  ["auto", r("Auto (what was recorded)")],
  ["clay", r("Grey layout")],
  ["depth_map", r("Depth (near = white)")],
  ["edges", r("Contours")],
  ["beauty_reference", r("Lit render")],
  ["normal_map", r("Normals")]
];
function Me() {
  return Oe.map(([t, e]) => `<option value="${t}">${a(e)}</option>`).join("");
}
function ke() {
  return Ee.map(([t, e]) => `<option value="${t}">${a(r(e))}</option>`).join("");
}
function Ne() {
  return `<div class="majoor-omnicam oc-monitor">
    <style>${Te}</style>
    <header class="oc-header">${B("OmniCam Monitor")}
      <div class="oc-header-actions"><span class="oc-status-pill" data-role="monitor-status" data-state="OFFLINE"><i class="oc-status-dot"></i> ${a(r("WAITING"))}</span></div>
    </header>
    <div class="oc-source" data-role="source-status">${a(r("Connect a MotionScene and queue the workflow."))}</div>
    <main class="oc-layout">
      <section class="oc-column">
        <div class="oc-card"><div class="oc-prompt-head"><span class="oc-section">${a(r("Compiled Prompt"))}</span><button type="button" class="icon-button" data-act="copy-compiled-prompt" title="${a(r("Copy"))}"><i class="pi pi-copy"></i></button></div><div data-role="compiled-prompt" class="oc-prompt-text oc-empty" data-empty="1">${a(r("Queue the workflow, or edit the connected Director live, to compile a prompt."))}</div></div>
        <div class="oc-card" data-role="proxy-card"><div class="oc-section">${a(r("Playblast"))}</div><div class="oc-reference-source" data-role="reference-source" hidden></div><div class="oc-player"><video data-role="proxy-player" playsinline muted aria-label="${a(r("OmniCam playblast playback"))}"></video><div class="oc-player-empty">${a(r("No playblast preview"))}</div><canvas data-role="proxy-upstream-preview" hidden aria-label="${a(r("Connected playblast preview"))}"></canvas></div><div class="oc-player-controls"><button type="button" data-act="proxy-play" aria-label="${a(r("Play or pause playblast"))}">${a(r("Play"))}</button><input data-role="proxy-scrubber" type="range" min="0" max="0" value="0" aria-label="${a(r("Playblast frame"))}"><output data-role="proxy-frame">0 / 0</output><label><input data-role="proxy-loop" type="checkbox" checked> ${a(r("Loop"))}</label><label><input data-role="proxy-mute" type="checkbox" checked> ${a(r("Mute"))}</label></div></div>
        <div class="oc-card"><div class="oc-section">${a(r("Profile preflight"))}</div><div data-role="profile-preflight" class="oc-empty">${a(r("Queue the workflow to validate the selected profile."))}</div></div>
        <details class="oc-card oc-collapsible"><summary class="oc-section">${a(r("Compilation Diff"))}</summary><div data-role="profile-diff" class="oc-empty">${a(r("No mapping-quality diagnostics yet."))}</div></details>
        <details class="oc-card oc-collapsible"><summary class="oc-section">${a(r("Guide Health"))}</summary><div data-role="profile-health" class="oc-empty">${a(r("No guide-health warnings yet."))}</div></details>
      </section>
      <aside class="oc-column">
        <div class="oc-card"><div class="oc-section">${a(r("Compilation target"))}</div><div class="oc-adapter-controls">
          <label class="wide">${a(r("Profile"))}<select data-role="profile-select">${ke()}</select></label>
          <div class="oc-hint" data-role="h3-setup-hint" hidden>${a(r("Connect a Motion Scene and Playblast Video output to this Monitor node to compile with an H3 profile."))}</div>
          <label class="wide">${a(r("Base prompt"))}<textarea data-setting="base_prompt" rows="3"></textarea></label>
          <label>${a(r("Width"))}<input data-setting="target_width" type="number" min="64" max="4096" step="8"></label>
          <label>${a(r("Height"))}<input data-setting="target_height" type="number" min="64" max="4096" step="8"></label>
          <label>${a(r("Duration (seconds)"))}<input data-setting="duration_seconds" type="number" min="0" max="600" step="0.1" placeholder="${a(r("auto (from shot)"))}"></label>
          <label>${a(r("FPS"))}<input data-setting="target_fps" type="number" min="0" max="120" step="1" placeholder="${a(r("auto (from shot)"))}"></label>
          <label>${a(r("Guide reference index"))}<input data-setting="guide_reference_index" type="number" min="1" max="10" step="1"></label>
          <label>${a(r("Video for the model"))}<select data-setting="guide_style">${Me()}</select></label>
        </div></div>
        <details class="oc-card oc-collapsible"><summary class="oc-section">${a(r("Reference Role Matrix"))}</summary>
          <div class="oc-hint">${a(r("Declare references OmniCam does not own the media for (an identity image, an action video...). Compiled into the prompt alongside the OmniCam guide."))}</div>
          <div data-role="reference-matrix-rows" class="oc-empty">${a(r("No additional references declared."))}</div>
          <button type="button" class="oc-add-reference" data-act="reference-matrix-add">${a(r("Add reference"))}</button>
          <textarea data-setting="reference_plan_json" hidden></textarea>
        </details>
        <details class="oc-card oc-collapsible"><summary class="oc-section">${a(r("Profiles"))}</summary><div data-role="profile-catalogue" class="oc-empty">${a(r("Loading the Monitor profile catalogue."))}</div></details>
        <details class="oc-card oc-collapsible"><summary class="oc-section">${a(r("Installed capabilities"))}</summary><div data-role="profile-capabilities" class="oc-empty">${a(r("Capability report available after execution."))}</div></details>
        <div class="oc-card"><div class="oc-section">${a(r("Execution output"))}</div><div data-role="output-status" class="oc-empty">${a(r("OUTPUT NOT EXECUTED"))}</div></div>
      </aside>
    </main>
  </div>`;
}
function Re(t = document) {
  const e = t.createElement("div");
  return e.innerHTML = Ne(), e.firstElementChild;
}
const f = [
  "base_prompt",
  "target_profile",
  "target_width",
  "target_height",
  "duration_seconds",
  "target_fps",
  "guide_reference_index",
  "guide_style",
  "reference_plan_json"
];
function Pe(t) {
  for (const e of t.widgets || [])
    f.includes(e.name) && (e.computeSize = () => [0, -4], e.draw = () => {
    }, e.hidden = !0, e.options = { ...e.options || {}, hideInVueNodes: !0 });
}
const Le = { motion_proxy: "clay", depth_rich: "clay", passthrough: "auto", diagnostic: "auto" }, Ae = /* @__PURE__ */ new Set([
  "target_width",
  "target_height",
  "duration_seconds",
  "target_fps",
  "guide_reference_index"
]);
function U(t, e) {
  return t?.widgets?.find((o) => o.name === e);
}
function b(t) {
  const e = Object.fromEntries(f.map((o) => [o, U(t, o)?.value]));
  return e.guide_style = Le[e.guide_style] || e.guide_style, e;
}
function x(t, e, o) {
  if (!f.includes(e)) return !1;
  const i = U(t, e);
  return i ? (i.value = Ae.has(e) ? Number(o) : o, i.callback?.(i.value), !0) : !1;
}
function qe(t) {
  return String(t || "").startsWith("h3_");
}
const Ie = 200, De = /* @__PURE__ */ new Set(["duration_seconds", "target_fps"]);
function He(t) {
  Pe(t);
}
class je {
  constructor(e) {
    this.node = e, this.root = Re(), this.events = new Z(), this.source = null, this.player = new fe(
      this.root.querySelector('[data-role="proxy-player"]'),
      {
        onFrame: (o) => this.showFrame(o),
        onMetadata: ({ frameCount: o }) => this.setFrameCount(o)
      }
    ), this.unwatchDirectors = [], this.liveTickTimer = null, this.hasExecutedOnce = !1, this._liveUnavailableText = "", this.disposed = !1, this.connectionRefreshTimer = null, this.refreshController = new ge(h, {
      onSnapshot: (o) => this.liveSnapshotReceived(o),
      onError: (o) => this.liveRefreshFailed(o)
    }), this.bindControls(), this.syncControlsFromWidgets(), this.loadProfileInfo(), this.watcher = new be(e, (o) => this.sourceChanged(o), {
      onIdle: () => {
        this.source?.playblastOrigin && this.refreshPlayblastPreview();
      }
    });
  }
  async loadProfileInfo() {
    const e = this.root.querySelector('[data-role="profile-catalogue"]');
    try {
      const o = await xe(h);
      if (this.disposed) return;
      we(this.root, o);
    } catch (o) {
      e && (e.textContent = r("Monitor profile information unavailable.")), console.warn("OmniCam: Monitor profile catalog unavailable", o);
    }
  }
  bindControls() {
    this.events.on(this.root, "wheel", K(this.root)), this.events.on(this.root.querySelector('[data-act="copy-compiled-prompt"]'), "click", (o) => this.copyCompiledPrompt(o.currentTarget)), this.events.on(this.root.querySelector('[data-act="proxy-play"]'), "click", () => this.player.toggle()), this.events.on(this.root.querySelector('[data-role="proxy-scrubber"]'), "input", (o) => this.player.scrub(o.target.value)), this.events.on(this.root.querySelector('[data-role="proxy-loop"]'), "change", (o) => this.player.setLoop(o.target.checked)), this.events.on(this.root.querySelector('[data-role="proxy-mute"]'), "change", (o) => this.player.setMuted(o.target.checked)), this.events.on(this.root.querySelector('[data-role="profile-select"]'), "change", (o) => {
      x(this.node, "target_profile", o.target.value), this.updateH3SetupHint(o.target.value), this.settingsChanged();
    });
    for (const o of this.root.querySelectorAll("[data-setting]"))
      this.events.on(o, "change", () => {
        x(this.node, o.dataset.setting, o.value), this.settingsChanged();
      });
    this.events.on(this.root.querySelector('[data-act="reference-matrix-add"]'), "click", () => {
      const o = v(this.root);
      o.push({ id: `reference_${o.length + 1}`, media_type: "image", roles: [] }), this.syncReferenceMatrix(o);
    });
    const e = this.root.querySelector('[data-role="reference-matrix-rows"]');
    this.events.on(e, "click", (o) => {
      const i = o.target.closest('[data-act="reference-row-remove"]');
      if (!i) return;
      const n = i.closest('[data-role="reference-row"]'), c = [...this.root.querySelectorAll('[data-role="reference-row"]')].indexOf(n), l = v(this.root);
      c >= 0 && l.splice(c, 1), this.syncReferenceMatrix(l);
    }), this.events.on(e, "change", (o) => {
      o.target.closest('[data-role="reference-row"]') && this.commitReferenceMatrix(v(this.root));
    });
  }
  /** Repaints the matrix rows from `specs`, then commits. Only for add/remove. */
  syncReferenceMatrix(e) {
    q(this.root, e), this.commitReferenceMatrix(e);
  }
  /** Serializes `specs` into the hidden reference_plan_json widget and
   * schedules a fresh preflight, without touching the rendered rows. */
  commitReferenceMatrix(e) {
    x(this.node, "reference_plan_json", JSON.stringify(e)), this.settingsChanged();
  }
  /**
   * A Monitor setting changed. A live-able Director means the panel is
   * about to be replaced with a fresh preview of the new settings, so
   * "OUTDATED" would be true for a fraction of a second and then wrong. Only
   * mark outdated when there is no live preview coming to correct it -- an
   * executed result with nothing to refresh it really has gone stale.
   */
  settingsChanged() {
    m(this.source?.sceneOrigin) ? this.liveTick() : this.markOutdated();
  }
  updateH3SetupHint(e) {
    const o = this.root.querySelector('[data-role="h3-setup-hint"]');
    o && (o.hidden = !qe(e));
  }
  syncControlsFromWidgets() {
    const e = b(this.node), o = this.root.querySelector('[data-role="profile-select"]');
    e.target_profile != null && (o.value = String(e.target_profile)), this.updateH3SetupHint(o.value);
    for (const i of f) {
      if (i === "target_profile") continue;
      const n = this.root.querySelector(`[data-setting="${i}"]`);
      !n || e[i] == null || (De.has(i) && Number(e[i]) <= 0 ? n.value = "" : n.value = e[i]);
    }
    q(this.root, $e(e.reference_plan_json)), this.reflectInheritedShot();
  }
  /**
   * Fill the placeholder of any "auto" (left-blank) duration / fps field with
   * the value the compile will actually inherit from the connected Director,
   * so the number is visible without being typed. Only a Director exposes its
   * shot client-side; a third-party MotionScene still compiles correctly (the
   * backend inherits from the scene) but cannot be previewed here.
   */
  reflectInheritedShot() {
    const e = this.source?.sceneOrigin, o = m(e) ? G(e) : null, i = {
      duration_seconds: o?.duration_seconds,
      target_fps: o?.fps
    };
    for (const [n, s] of Object.entries(i)) {
      const c = this.root.querySelector(`[data-setting="${n}"]`);
      c && (c.placeholder = s ?? "auto", c.title = s == null ? r("auto (from shot)") : r("{value} (from Director)", { value: s }));
    }
  }
  markOutdated() {
    this.root.querySelector('[data-role="output-status"]').textContent = r("OUTPUT OUTDATED");
  }
  async copyCompiledPrompt(e) {
    const o = this.root.querySelector('[data-role="compiled-prompt"]');
    if (!o || o.dataset.empty === "1") return;
    try {
      await navigator.clipboard.writeText(o.textContent);
    } catch {
      return;
    }
    if (!e) return;
    const i = e.querySelector("i"), n = i ? i.className : "";
    e.title = r("Copied"), i && (i.className = "pi pi-check"), setTimeout(() => {
      e.title = r("Copy"), i && (i.className = n);
    }, 1200);
  }
  /** A drag serializes the Director every frame; read it a few times a second. */
  scheduleLiveTick() {
    this.liveTickTimer || (this.liveTickTimer = setTimeout(() => {
      this.liveTickTimer = null, this.liveTick();
    }, Ie));
  }
  followDirectors(e) {
    for (const o of this.unwatchDirectors) o();
    this.unwatchDirectors = [.../* @__PURE__ */ new Set([e.sceneOrigin, e.playblastOrigin])].filter(m).map((o) => ie(o, () => this.scheduleLiveTick()));
  }
  sourceChanged(e) {
    if (this.disposed) return;
    this.source = e, this.followDirectors(e);
    const o = this.root.querySelector('[data-role="source-status"]');
    o.textContent = e.sceneConnected ? r("{source} connected · {playblast}", {
      source: e.sceneNodeClass || "MotionScene",
      playblast: e.playblastConnected ? r("Playblast: {name}", { name: e.playblastNodeClass || r("CONNECTED") }) : r("No playblast")
    }) : r("Connect a MotionScene and queue the workflow.");
    const i = this.root.querySelector('[data-role="monitor-status"]');
    i.dataset.state = e.sceneConnected ? "CONNECTED" : "OFFLINE", i.lastChild.textContent = e.sceneConnected ? " " + r("CONNECTED") : " " + r("WAITING"), this.reflectInheritedShot(), this.refreshPlayblastPreview(), this.liveTick();
  }
  /**
   * Read the connected Director's current widgets and, if anything actually
   * changed, schedule a debounced live preflight request.
   */
  liveTick() {
    if (this.disposed) return;
    this.refreshPlayblastPreview(), this.reflectInheritedShot();
    const e = this.source?.sceneOrigin;
    if (!m(e)) {
      this.showLiveUnavailable();
      return;
    }
    const o = he(e, b(this.node)), i = o.director, n = `${i.state_json}\0${JSON.stringify(o.monitor)}\0${i.recording_path}\0${i.card_asset}\0${i.width}x${i.height}@${i.fps}/${i.duration_seconds}:${i.render_mode}`;
    n !== this._liveKey && (this._liveKey = n, this.refreshController.schedule(o));
  }
  liveSnapshotReceived(e) {
    this.disposed || k(this.root, e, { live: !0 });
  }
  liveRefreshFailed(e) {
    console.warn("OmniCam: Monitor live preflight failed", e);
  }
  /**
   * Honest placeholder for the two cases a live preview cannot cover: nothing
   * connected yet, or a MotionScene from something other than a Director --
   * a third-party node whose state only exists once the graph has run.
   * Never overwrites an actual execution result; that stands until another
   * execution, or a live-able connection, replaces it.
   */
  showLiveUnavailable() {
    if (this.hasExecutedOnce) return;
    const o = !!this.source?.sceneConnected ? r("CONNECTED — waiting for upstream execution. Queue the workflow once to see a preflight.") : r("Queue the workflow to validate the selected profile.");
    o !== this._liveUnavailableText && (this._liveUnavailableText = o, this.root.querySelector('[data-role="profile-preflight"]').innerHTML = `<div class="oc-empty">${o}</div>`);
  }
  refreshPlayblastPreview() {
    if (this.disposed) return;
    const e = this.root.querySelector('[data-role="proxy-upstream-preview"]'), o = this.root.querySelector(".oc-player-empty"), i = this.source?.playblastOrigin, n = ee(h, i);
    if (this.updateReferenceSourceLabel(i, n), n) {
      e.hidden = !0, o.hidden = !0, this.player.setSource(n.url, {
        fps: n.fps,
        frameCount: n.frameCount
      });
      return;
    }
    const s = Y(i);
    if (!s) {
      e.hidden = !0, o.hidden = !1, this.player.setSource("");
      return;
    }
    const l = typeof HTMLVideoElement < "u" && s instanceof HTMLVideoElement ? String(s.currentSrc || s.src || "") : "";
    if (l) {
      e.hidden = !0, o.hidden = !0, this.player.setSource(l);
      return;
    }
    this.player.setSource(""), J(s, e, 640).then((p) => {
      this.disposed || (e.hidden = !p, o.hidden = p);
    });
  }
  updateReferenceSourceLabel(e, o) {
    const i = this.root.querySelector('[data-role="reference-source"]');
    if (!i) return;
    const n = te(o, e);
    i.textContent = n, i.hidden = !n, i.dataset.warn = oe(o, e);
  }
  setFrameCount(e) {
    const o = this.root.querySelector('[data-role="proxy-scrubber"]');
    o.max = Math.max(0, Number(e || 1) - 1);
  }
  showFrame(e) {
    const o = Math.max(0, Number(this.player.frameCount || 1) - 1);
    this.root.querySelector('[data-role="proxy-scrubber"]').value = e, this.root.querySelector('[data-role="proxy-frame"]').textContent = `${e} / ${o}`;
  }
  renderResult(e, { executed: o = !1 } = {}) {
    o && (this.hasExecutedOnce = !0);
    const i = k(this.root, e);
    i.targetProfile && b(this.node).target_profile !== i.targetProfile && this.markOutdated();
  }
  executed(e) {
    this.renderResult(e, { executed: !0 });
  }
  blockedPreflight(e) {
    this.hasExecutedOnce = !0, this.renderResult(e);
  }
  dispose() {
    if (!this.disposed) {
      this.disposed = !0, clearTimeout(this.liveTickTimer);
      for (const e of this.unwatchDirectors) e();
      clearTimeout(this.connectionRefreshTimer), F(), this.refreshController?.dispose(), this.watcher?.dispose(), this.player.dispose(), this.events.dispose();
    }
  }
}
function Ke(t) {
  if (t.__majoorOmniCamMonitor) return;
  He(t);
  const e = new je(t), o = Se(h, t, e);
  e.events.add(o), t.__majoorOmniCamMonitor = e;
  const i = () => Math.max(620, e.root.scrollHeight || 0);
  t.addDOMWidget("majoor_omnicam_monitor", "omnicam", e.root, {
    serialize: !1,
    hideOnZoom: !1,
    getMinHeight: () => 620,
    getHeight: i,
    getMaxHeight: i
  });
  const n = t.onRemoved;
  t.onRemoved = function() {
    e.dispose(), n?.apply(this, arguments);
  };
  const s = t.onExecuted;
  t.onExecuted = function(p) {
    s?.apply(this, arguments), e.executed(p);
  };
  const c = t.onConfigure;
  t.onConfigure = function() {
    c?.apply(this, arguments), e.syncControlsFromWidgets(), e.scheduleLiveTick();
  };
  const l = t.onConnectionsChange;
  t.onConnectionsChange = function() {
    l?.apply(this, arguments), !e.disposed && (e.watcher?.poll(), e.refreshPlayblastPreview(), clearTimeout(e.connectionRefreshTimer), e.connectionRefreshTimer = setTimeout(() => {
      e.connectionRefreshTimer = null, e.refreshPlayblastPreview();
    }, 400));
  };
}
export {
  Ke as attachMonitor
};
