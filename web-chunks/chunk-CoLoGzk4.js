import { app as pn } from "../../scripts/app.js";
import { api as st } from "../../scripts/api.js";
import { a as _e, c as G, J as be, K as Es, y as r, L as fn, M as Vo, N as qe, g as me, f as io, O as Ho, Q as Xe, R as Ms, U as co, T as oe, V as hn, W as Ts, X as As, Y as Ps, Z as Is, _ as zs, $ as Io, z as gr, a0 as un, a1 as zo, a2 as yt, a3 as bn, a4 as gn, b as lo, a5 as vn, h as yn, a6 as Fo, a7 as vo, a8 as vr, a9 as yr, aa as xn, u as xr, ab as Fs, ac as Ls, ad as Os, ae as wr, af as Ks, ag as Ds, ah as Rs, e as je, p as wn, o as kn, ai as kr, d as Le, aj as Ns, ak as Sn, t as qs, al as Bs, r as jn, am as Uo, an as Ws, ao as Vs, v as Hs, ap as Us, aq as Gs, ar as Xs, as as Go, at as Ys, au as Zs, av as Js, aw as Qs, ax as ei, ay as ti, az as ai, aA as oi, aB as ri, aC as ni, aD as si, aE as ii, aF as ci, aG as li, aH as di, aI as mi, aJ as pi, aK as fi, aL as hi, aM as ui, aN as bi, aO as gi, aP as vi, aQ as yi, aR as xi, aS as wi, aT as ki, aU as Si, aV as ji, aW as Ci, aX as $i, aY as _i, aZ as Ei, a_ as Mi, a$ as Ti, b0 as Ai, b1 as Pi, b2 as Ii, b3 as zi, b4 as Fi, b5 as Li, b6 as Oi, b7 as Ki, l as nt, b8 as Di, b9 as yo, ba as Ri, bb as Ni, bc as qi, bd as Bi, be as Wi, bf as Vi, bg as Hi, bh as Ne, bi as Ui, bj as Cn, G as Gi, S as Xo, bk as $n, bl as _n, bm as Yo, bn as Xi, bo as Yi, bp as Zi, E as Ji, bq as Ze, br as En, bs as Qi, bt as ec, bu as Sr, bv as Zo, bw as tc, bx as ac, by as oc, j as Mn, bz as rc, bA as nc, bB as sc, bC as ic, B as cc, bD as lc, bE as dc, bF as mc, bG as Tn, bH as pc, bI as fc, bJ as hc, bK as uc, bL as bc, bM as gc, bN as vc, bO as yc, bP as xc, bQ as wc, bR as kc, bS as Sc, bT as jc, bU as Cc, bV as $c, bW as _c, bX as Ec, bY as Mc, bZ as Tc, s as Ac } from "./chunk-Bm_76-Qn.js";
import { M as Pc, c as Jo, l as jr, s as Cr, a as $r, b as Ic, p as _r, d as zc, f as Fc, h as Lc, e as Qo, g as Oc, i as xo, S as An, j as Kc, C as Er, k as Dc, m as Rc, w as Nc, n as qc, o as Bc, q as Wc, r as Vc, t as Hc, u as Uc, v as Gc, x as Xc, E as Yc } from "./chunk-B73zVa6g.js";
import { L as Zc, h as Jc, c as xt, i as zt, j as er, k as Qc, l as el, o as Mr, q as tl, t as al, u as ol, v as rl, w as nl, C as Tr, x as Pn, y as sl, z as il, A as cl, B as ll, D as In, E as dl, G as ml, H as pl, I as fl, J as hl, K as ul, M as bl, N as gl, O as vl, P as yl, Q as xl, R as wl } from "./chunk-T96iKqTt.js";
import { S as kl, b as Sl, p as jl, u as Cl } from "./chunk-C9nL9VEg.js";
import { T as $l } from "./chunk-DU_f5RIJ.js";
import { T as _l, R as El } from "./vendor-three-CzrtpTBu.js";
import { b as Ml, p as zn, U as Ae, m as Tl, h as pt, a as Lo, c as Oo, d as Al, r as Pl, s as Il, e as zl } from "./chunk-Bp4o9iRh.js";
import { i as Fl } from "./chunk-eDH1quSt.js";
function _t(e, t = 0) {
  return Math.sin(e * 1.7 + t * 3.1) * 0.5 + Math.sin(e * 3.3 + t * 5.7) * 0.3 + Math.sin(e * 7.9 + t * 11.3) * 0.2;
}
function Ar(e, { type: t = "handheld_subtle", intensity: a = 1, duration_frames: o = null, subdivide: n = !0 } = {}) {
  const s = Array.isArray(e) ? e : e?.keyframes || [];
  if (!s || s.length === 0) return s;
  const i = t === "crash", c = t === "turbulence", l = t === "handheld_heavy", d = t === "handheld", p = (i ? 0.35 : l ? 0.18 : c ? 0.12 : d ? 0.09 : 0.06) * a, f = (i ? 5 : l ? 2.8 : c ? 2 : d ? 1.4 : 0.9) * a, b = i ? 0.6 : c ? 0.45 : l ? 0.22 : d ? 0.16 : 0.12, m = s[s.length - 1]?.frame ?? 119, h = Math.max(m + 1, Number(o || (e?.duration_frames ?? m + 1))), v = i ? 3 : c ? 4 : l || d ? 6 : 8, u = Array.isArray(e) ? { keyframes: s, duration_frames: h } : e, w = new Set(s.map((x) => x.frame));
  if (n && h > v) {
    for (let x = 0; x < h; x += v)
      w.add(x);
    w.add(h - 1);
  }
  return [...w].sort((x, y) => x - y).map((x) => {
    const y = _e(u, x), _ = _t(x * b, 1) * p, C = _t(x * b, 2) * p, T = _t(x * b, 3) * p * 0.5, M = _t(x * b, 4) * f, L = _t(x * b, 5) * (f * 0.35), D = [...y.position], A = [...y.target];
    return D[0] += _, D[1] += C, D[2] += T, A[0] += _ * 0.35, A[1] += C * 0.35, {
      frame: x,
      camera: {
        ...y,
        position: D,
        target: A,
        roll: (y.roll || 0) + M,
        fov: G((y.fov || 35) + L, 10, 140)
      },
      interpolation: "smooth"
    };
  });
}
function Ll(e, { duration_frames: t = 120, target: a = [0, 1.5, 0], radius: o = 6, height: n = 3.5 } = {}) {
  const s = [], i = Math.max(2, t), [c, l, d] = a;
  if (e === "orbit_360") {
    const p = Math.max(17, Math.min(65, Math.ceil(i / 4) + 1));
    for (let f = 0; f < p; f++) {
      const b = Math.round(f / (p - 1) * (i - 1)), m = f / (p - 1) * Math.PI * 2, h = f === p - 1 ? [c, l + n, d + o] : [c + Math.sin(m) * o, l + n, d + Math.cos(m) * o];
      s.push({
        frame: b,
        camera: {
          position: h,
          target: [c, l, d],
          fov: 35,
          roll: 0,
          camera_type: "perspective",
          zoom: 1,
          near: 0.01,
          far: 1e4
        },
        interpolation: "linear"
      });
    }
  } else e === "push_in" ? s.push(
    {
      frame: 0,
      camera: { position: [c, l + n, d + o * 1.6], target: [c, l, d], fov: 42, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 },
      interpolation: "ease"
    },
    {
      frame: i - 1,
      camera: { position: [c, l + n * 0.5, d + o * 0.6], target: [c, l, d], fov: 32, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 },
      interpolation: "ease"
    }
  ) : e === "pull_out" ? s.push(
    {
      frame: 0,
      camera: { position: [c, l + n * 0.4, d + o * 0.6], target: [c, l, d], fov: 30, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 },
      interpolation: "ease"
    },
    {
      frame: i - 1,
      camera: { position: [c, l + n * 1.2, d + o * 1.8], target: [c, l, d], fov: 45, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 },
      interpolation: "ease"
    }
  ) : e === "dolly_zoom" && s.push(
    {
      frame: 0,
      camera: { position: [c, l + n * 0.7, d + o * 1.8], target: [c, l, d], fov: 24, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 },
      interpolation: "bezier"
    },
    {
      frame: i - 1,
      camera: { position: [c, l + n * 0.5, d + o * 0.6], target: [c, l, d], fov: 65, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 },
      interpolation: "bezier"
    }
  );
  return s;
}
function Ol(e, t) {
  const a = t >= -1 && t <= 101;
  e.style.display = a ? "" : "none", a && (e.style.left = `${t}%`);
}
function Fn(e) {
  const t = be(e, e.frame);
  for (const a of [".oc-playhead-head", '[data-role="dope-playhead"]', ".oc-gdope-playhead", ".oc-sequence-playhead"])
    for (const o of e.root.querySelectorAll(a)) Ol(o, t);
}
function Kl(e, t, a) {
  if (t.length < 2) return;
  const o = a(t[0]), n = a(t[t.length - 1]), s = document.createElement("span");
  s.className = "oc-dope-rail", s.style.left = `${Math.max(0, Math.min(o, n))}%`, s.style.width = `${Math.max(0, Math.abs(n - o))}%`, e.appendChild(s);
}
function Dl(e, t, a, o, n) {
  for (const s of a.frames) {
    const i = n(s);
    if (i < -5 || i > 105) continue;
    const c = document.createElement("button");
    c.type = "button", c.className = `oc-dope-key${s === e.frame ? " at-playhead" : ""}`, c.style.left = `${i}%`, c.dataset.frame = String(s), c.title = r("{channel} changes at frame {frame}").replace("{channel}", r(a.label)).replace("{frame}", String(s)), c.addEventListener("pointerdown", (l) => {
      if (l.shiftKey || l.altKey || l.button !== 0) return;
      const d = o.find((b) => b.frame === s);
      if (!d) return;
      l.preventDefault(), l.stopPropagation(), e.selectedKeyFrames?.has(s) || (e.selectedKeyFrames = /* @__PURE__ */ new Set([s])), e.selectedKeyFrame = s;
      const p = e.root.querySelector('[data-role="keys"]');
      if (!p) return;
      const f = e.timelineKeyframes().filter((b) => e.selectedKeyFrames.has(b.frame));
      e.keyDrag = {
        key: d,
        box: p,
        historyCheckpointed: !1,
        moving: f.map((b) => ({ key: b, startFrame: b.frame })),
        startPointerFrame: s,
        startClientX: l.clientX,
        startClientY: l.clientY
      }, e.setFrame(s, !1, !1);
    }), c.addEventListener("click", (l) => {
      l.preventDefault(), l.stopPropagation();
      const d = o.find((p) => p.frame === s);
      if (!(!d || e.suppressKeyClick)) {
        if (l.shiftKey) {
          e.selectedKeyFrames = new Set(e.selectedKeyFrames || [e.selectedKeyFrame].filter((p) => p !== null)), e.selectedKeyFrames.has(s) ? e.selectedKeyFrames.delete(s) : e.selectedKeyFrames.add(s), e.selectedKeyFrame = e.selectedKeyFrames.has(s) ? s : [...e.selectedKeyFrames].at(-1) ?? null, e.setFrame(s, !1, !1), e.updateKeyVisualState(), e.refreshKeyEditor();
          return;
        }
        e.selectKeyframe(d);
      }
    }), t.appendChild(c);
  }
}
function Rl(e, t) {
  return [
    e.state.duration_frames,
    Number(e.timelineZoom) || 1,
    Number(e.timelinePan) || 0,
    ...t.map((a) => `${a.id}:${a.frames.join(",")}`)
  ].join("\0");
}
function Ln(e) {
  const t = e.root.querySelector('[data-role="dope-rows"]');
  if (!t) return;
  const a = new Set(e.dopeChannels || []);
  a.delete("camera");
  const o = e.timelineKeyframes() || [], n = Es(o, a), s = Rl(e, n);
  if (t.dataset.signature !== s) {
    t.dataset.signature = s, t.replaceChildren();
    const i = (c) => be(e, c);
    for (const c of n) {
      const l = document.createElement("div");
      l.className = "oc-dope-row", l.dataset.channel = c.id, l.style.setProperty("--channel-color", c.color), Kl(l, c.frames, i), Dl(e, l, c, o, i), t.appendChild(l);
    }
  }
  for (const i of t.querySelectorAll(".oc-dope-key"))
    i.classList.toggle("at-playhead", Number(i.dataset.frame) === e.frame);
  Fn(e);
}
const wo = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1e3, 2e3, 5e3], On = 46, Pr = 5, Kn = 640;
function Dn(e, t) {
  const a = t > 0 ? t : Kn, o = Math.max(2, Math.floor(a / On)), n = Math.max(1e-6, e / o);
  return wo.find((s) => s >= n) ?? wo[wo.length - 1];
}
function Nl(e, t) {
  const a = Math.max(1, e.state.duration_frames - 1), o = G(Number(e.timelineZoom) || 1, 0.1, 50), n = Number(e.timelinePan) || 0, s = a / o, i = Dn(s, t), l = (i >= Pr ? i / Pr : 0) || i, d = [], p = Math.max(0, Math.floor(n / l) * l);
  for (let b = p; b <= a + 1e-6; b += l) {
    const m = Math.round(b), h = be(e, m);
    if (!(h < -1)) {
      if (h > 101) break;
      d.push({ frame: m, percent: h, major: Math.abs(m % i) < 1e-6 });
    }
  }
  const f = be(e, a);
  if (f <= 101 && !d.some((b) => b.major && b.frame === a)) {
    const b = On / Math.max(1, t) * 100;
    for (let m = d.length - 1; m >= 0; m -= 1)
      if (d[m].major) {
        if (f - d[m].percent >= b) break;
        d[m].major = !1;
      }
    d.push({ frame: a, percent: f, major: !0 });
  }
  return d;
}
function ql(e) {
  return e.clientWidth || e.parentElement?.clientWidth || Kn;
}
function Rn(e) {
  const t = e.root.querySelector('[data-role="ruler"]');
  if (!t) return;
  t.replaceChildren();
  for (const o of Nl(e, ql(t))) {
    const n = document.createElement("span");
    if (n.className = o.major ? "oc-tick major" : "oc-tick", n.style.left = `${o.percent}%`, t.appendChild(n), !o.major) continue;
    const s = document.createElement("span");
    s.className = "timeline-tick", s.textContent = String(o.frame), s.style.left = `${o.percent}%`, t.appendChild(s);
  }
  const a = be(e, e.frame);
  if (a >= -1 && a <= 101) {
    const o = document.createElement("span");
    o.className = "oc-playhead-head", o.style.left = `${a}%`, t.appendChild(o);
  }
}
function Bl(e, t) {
  const a = e.root.querySelector('[data-role="ruler"]');
  if (!a) return;
  let o = 0;
  const n = new ResizeObserver((c) => {
    const l = Math.round(c[0]?.contentRect.width ?? 0);
    !l || l === o || (o = l, Rn(e));
  });
  n.observe(a), t?.addEventListener("abort", () => n.disconnect(), { once: !0 });
  const s = (c) => {
    const l = Vo(e, c, a);
    Number.isFinite(l) && e.setFrame(l, !1, !1);
  };
  a.addEventListener("pointerdown", (c) => {
    c.button === 0 && (c.preventDefault(), c.stopPropagation(), a.setPointerCapture(c.pointerId), a.dataset.scrubbing = "1", s(c));
  }, { signal: t }), a.addEventListener("pointermove", (c) => {
    a.dataset.scrubbing === "1" && s(c);
  }, { signal: t });
  const i = (c) => {
    a.dataset.scrubbing === "1" && (delete a.dataset.scrubbing, a.hasPointerCapture?.(c.pointerId) && a.releasePointerCapture(c.pointerId));
  };
  a.addEventListener("pointerup", i, { signal: t }), a.addEventListener("pointercancel", i, { signal: t }), a.addEventListener("wheel", (c) => fn(e, c), { passive: !1, signal: t });
}
const Wl = [1, 2, 2.5, 5, 10];
function Vl(e, t = 5) {
  const a = Math.abs(e) / Math.max(1, t);
  if (!(a > 0) || !Number.isFinite(a)) return 1;
  const o = 10 ** Math.floor(Math.log10(a)), n = a / o;
  return (Wl.find((s) => s >= n) ?? 10) * o;
}
function Hl(e, t) {
  const a = Math.max(0, Math.min(4, Math.ceil(-Math.log10(t))));
  return e.toFixed(a);
}
function Ul(e, { left: t, right: a, top: o, width: n, graphWidth: s, graphHeight: i, height: c, timeMin: l, timeMax: d, totalDuration: p, xFor: f, frame: b }) {
  const m = Dn(d - l, s);
  e.strokeStyle = "#222228", e.lineWidth = 1, e.fillStyle = "#6e727a", e.textAlign = "center";
  for (let v = Math.ceil(l / m) * m; v <= d; v += m) {
    const u = Math.round(v);
    if (u < 0 || u > p) continue;
    const w = f(u);
    w < t || w > n - a || (e.beginPath(), e.moveTo(w, o), e.lineTo(w, o + i), e.stroke(), e.fillText(String(u), w, c - 6));
  }
  const h = f(b);
  h >= t && h <= n - a && (e.fillStyle = "#a78bfa", e.fillText(String(b), h, c - 6)), e.textAlign = "left";
}
function Gl(e, { left: t, right: a, top: o, width: n, graphHeight: s, minimum: i, maximum: c, yFor: l }) {
  const d = Vl(c - i, 4);
  e.strokeStyle = "#222228", e.lineWidth = 1, e.fillStyle = "#6e727a";
  for (let p = Math.ceil(i / d) * d; p <= c; p += d) {
    const f = l(p);
    f < o - 1 || f > o + s + 1 || (e.beginPath(), e.moveTo(t, f), e.lineTo(n - a, f), e.stroke(), e.fillText(Hl(p, d), 4, f + 3));
  }
}
function tr(e, t) {
  const a = e.getBoundingClientRect(), o = e.clientWidth / Math.max(1, a.width), n = (e.clientHeight || 180) / Math.max(1, a.height);
  return {
    x: (t.clientX - a.left) * o,
    y: (t.clientY - a.top) * n
  };
}
function Xl(e, t) {
  t.preventDefault(), t.stopPropagation();
  const a = t.currentTarget;
  a.focus({ preventScroll: !0 }), e.curveHover = null;
  const { x: o, y: n } = tr(a, t);
  if (t.button === 1 || t.altKey || t.button === 2 && !e.curveHitPoints?.some((l) => Math.hypot(o - l.x, n - l.y) <= 12)) {
    e.curvePanDrag = {
      startX: t.clientX,
      startY: t.clientY,
      origPanX: Number(e.curvePanX) || 0,
      origPanY: Number(e.curvePanY) || 0,
      pointerId: t.pointerId
    }, a.setPointerCapture?.(t.pointerId);
    return;
  }
  const s = (e.curveHitPoints || []).map((l) => ({ point: l, distance: Math.hypot(o - l.x, n - l.y) })).sort((l, d) => l.distance - d.distance)[0];
  if (!s || s.distance > 12) {
    if (n < 20) {
      const l = Math.max(1, e.state.duration_frames - 1), d = l / (Number(e.curveZoomX) || 1), p = Number(e.curvePanX) || 0, f = Math.round(G(p + (o - 44) / Math.max(1, a.clientWidth - 58) * d, 0, l));
      e.setFrame(f), e.curveScrub = { pointerId: t.pointerId }, a.setPointerCapture?.(t.pointerId);
      return;
    }
    e.curveBoxSelect = {
      startX: o,
      startY: n,
      currentX: o,
      currentY: n,
      pointerId: t.pointerId,
      additive: t.shiftKey,
      initial: new Set(e.selectedKeyFrames || (e.selectedKeyFrame !== null ? [e.selectedKeyFrame] : []))
    }, a.setPointerCapture?.(t.pointerId);
    return;
  }
  const i = !!(!s.point.handle && e.selectedKeyFrames?.size >= 2 && e.selectedKeyFrames.has(s.point.key.frame));
  if (s.point.handle)
    e.selectedKeyFrame = s.point.key.frame, e.editingKeyFrame = null, e.updateKeyVisualState(), e.refreshKeyEditor();
  else if (t.shiftKey) {
    e.selectedKeyFrames = new Set(e.selectedKeyFrames || [e.selectedKeyFrame].filter((l) => l !== null)), e.selectedKeyFrames.has(s.point.key.frame) ? e.selectedKeyFrames.delete(s.point.key.frame) : e.selectedKeyFrames.add(s.point.key.frame), e.selectedKeyFrame = e.selectedKeyFrames.has(s.point.key.frame) ? s.point.key.frame : [...e.selectedKeyFrames].at(-1) ?? null, e.setFrame(s.point.key.frame), e.updateKeyVisualState(), e.refreshKeyEditor();
    return;
  } else i ? (e.selectedKeyFrame = s.point.key.frame, e.editingKeyFrame = null, e.setFrame(s.point.key.frame)) : (e.selectKeyframe(s.point.key), e.setFrame(s.point.key.frame));
  const c = s.point.object ? s.point.key.transform || s.point.object : s.point.key.camera || s.point.key;
  e.curveDrag = {
    ...s.point,
    startY: n,
    startX: o,
    startFrame: s.point.key.frame,
    startValue: s.point.channel.get(c),
    pointerId: t.pointerId,
    historyCheckpointed: !1,
    wasMultiSelected: i,
    moved: !1
  }, i && (e.curveDrag.group = e.timelineKeyframes().filter((l) => e.selectedKeyFrames.has(l.frame)).map((l) => {
    const d = s.point.object ? l.transform || s.point.object : l.camera || l;
    return { key: l, backing: d, startFrame: l.frame, startValue: s.point.channel.get(d) };
  })), a.setPointerCapture?.(t.pointerId);
}
function Yl(e, t) {
  const a = t.currentTarget, { x: o, y: n } = tr(a, t);
  if (e.curvePanDrag && t.pointerId === e.curvePanDrag.pointerId) {
    t.preventDefault();
    const g = t.clientX - e.curvePanDrag.startX, x = t.clientY - e.curvePanDrag.startY, _ = Math.max(1, e.state.duration_frames - 1) / (Number(e.curveZoomX) || 1), C = Math.max(1, a.clientWidth - 58), T = a.clientHeight || 180, M = Math.max(1, T - 38);
    e.curvePanX = e.curvePanDrag.origPanX - g / C * _, e.curvePanY = e.curvePanDrag.origPanY + x / M * 10 / (Number(e.curveZoom) || 1), e.drawCurveEditor();
    return;
  }
  if (e.curveScrub && t.pointerId === e.curveScrub.pointerId) {
    t.preventDefault();
    const g = Math.max(1, e.state.duration_frames - 1), x = g / (Number(e.curveZoomX) || 1), y = Number(e.curvePanX) || 0, _ = Math.round(G(y + (o - 44) / Math.max(1, a.clientWidth - 58) * x, 0, g));
    e.setFrame(_);
    return;
  }
  if (e.curveBoxSelect && t.pointerId === e.curveBoxSelect.pointerId) {
    t.preventDefault(), e.curveBoxSelect.currentX = o, e.curveBoxSelect.currentY = n;
    const g = Math.min(e.curveBoxSelect.startX, o), x = Math.max(e.curveBoxSelect.startX, o), y = Math.min(e.curveBoxSelect.startY, n), _ = Math.max(e.curveBoxSelect.startY, n), C = (e.curveHitPoints || []).filter((M) => !M.handle && M.x >= g && M.x <= x && M.y >= y && M.y <= _).map((M) => M.key.frame), T = new Set(e.curveBoxSelect.additive ? e.curveBoxSelect.initial : []);
    for (const M of C) T.add(M);
    e.selectedKeyFrames = T, T.size && (e.selectedKeyFrame = [...T].at(-1)), e.updateKeyVisualState(), e.drawCurveEditor();
    return;
  }
  if (!e.curveDrag || t.pointerId !== e.curveDrag.pointerId) {
    const g = (e.curveHitPoints || []).map((L) => ({ point: L, distance: Math.hypot(o - L.x, n - L.y) })).sort((L, D) => L.distance - D.distance)[0], x = Math.max(1, e.state.duration_frames - 1), y = x / (Number(e.curveZoomX) || 1), _ = Number(e.curvePanX) || 0, C = Math.max(1, a.clientWidth - 58), T = G(Math.round(_ + (o - 44) / C * y), 0, x);
    let M = null;
    if (g && g.distance <= 14) {
      const L = g.point, D = L.object ? L.key.transform || L.object : L.key.camera || L.key;
      M = {
        x: o,
        y: n,
        frame: L.key.frame,
        channelName: L.channel.name,
        value: L.channel.get(D),
        isHandle: !!L.handle,
        handleSide: L.handle
      };
    } else n >= 20 && n <= 165 && o >= 44 && o <= a.clientWidth - 14 && (M = { x: o, y: n, frame: T });
    (!!e.curveHover != !!M || M && (e.curveHover?.frame !== M.frame || e.curveHover?.channelName !== M.channelName)) && (e.curveHover = M, e.drawCurveEditor());
    return;
  }
  if (e.curveHover = null, t.preventDefault(), t.stopPropagation(), !e.curveDrag.moved && Math.hypot(o - e.curveDrag.startX, n - e.curveDrag.startY) > 3 && (e.curveDrag.moved = !0), e.curveDrag.historyCheckpointed || (e.checkpoint?.(e.curveDrag.handle ? "Edit curve tangent" : "Edit curve"), e.curveDrag.historyCheckpointed = !0), e.curveDrag.handle) {
    const g = e.curveDrag.key, x = e.curveDrag.channel, y = e.curveDrag.handle, _ = e.curveDrag.pixelPerSegment, C = e.curveDrag.valuePerPixel, T = e.curveDrag.keyX, M = e.curveDrag.keyY;
    g.interpolation !== "bezier" && (g.interpolation = "bezier"), g.tangents || (g.tangents = { mode: "auto", channels: {} }), g.tangents.channels || (g.tangents.channels = {});
    const L = g.tangents.channels[x.id] || {}, D = L.mode || (g.tangents.mode === "aligned" ? "aligned" : "free"), A = {
      out_x: e.curveDrag.startHandles.out_x,
      out_y: e.curveDrag.startHandles.out_y,
      in_x: e.curveDrag.startHandles.in_x,
      in_y: e.curveDrag.startHandles.in_y,
      ...L,
      mode: D
    };
    if (y === "in") {
      if (A.in_x = G((o - T) / Math.max(1, _), -0.99, -0.01), A.in_y = (M - n) * C, D === "aligned") {
        const P = Math.hypot(A.in_x, A.in_y) || 1e-6, S = Math.hypot(e.curveDrag.startHandles.out_x, e.curveDrag.startHandles.out_y) || 1e-6;
        A.out_x = -A.in_x / P * S, A.out_y = -A.in_y / P * S;
      }
    } else if (A.out_x = G((o - T) / Math.max(1, _), 0.01, 0.99), A.out_y = (M - n) * C, D === "aligned") {
      const P = Math.hypot(A.out_x, A.out_y) || 1e-6, S = Math.hypot(e.curveDrag.startHandles.in_x, e.curveDrag.startHandles.in_y) || 1e-6;
      A.in_x = -A.out_x / P * S, A.in_y = -A.out_y / P * S;
    }
    g.tangents.channels[x.id] = A, e.scheduleSerialize(), e.camera = _e(e.state, e.frame), e.applyObjectAnimationFrame(), e.render(), e.drawCurveEditor();
    return;
  }
  const s = e.curveDrag.top ?? 16, i = e.curveDrag.graphHeight ?? Math.max(1, (a.clientHeight || 180) - 38), c = e.curveDrag.minimum ?? -1, l = e.curveDrag.maximum ?? 1, d = l - (n - s) * (l - c) / Math.max(1, i), p = e.curveDrag.object ? e.curveDrag.key.transform || e.curveDrag.object : e.curveDrag.key.camera || e.curveDrag.key, f = e.curveDrag.lastFrame ?? Math.max(1, (e.state?.duration_frames || 100) - 1), b = e.curveDrag.graphWidth ?? Math.max(1, (a.clientWidth || 600) - 58), m = e.curveDrag.left ?? 44, h = f / (Number(e.curveZoomX) || 1), v = Number(e.curvePanX) || 0, u = G(Math.round(v + (o - m) / Math.max(1, b) * h), 0, f), w = !t.shiftKey && Math.abs(o - e.curveDrag.startX) > 8;
  if (e.curveDrag.group) {
    const g = d - e.curveDrag.startValue;
    let x = w ? u - e.curveDrag.startFrame : 0;
    const y = new Set(e.curveDrag.group.map((C) => C.key)), _ = e.timelineKeyframes().filter((C) => !y.has(C)).map((C) => C.frame);
    if (x) {
      const C = f;
      let T = 0;
      if (x > 0) {
        let M = 1 / 0;
        for (const L of e.curveDrag.group) {
          M = Math.min(M, C - L.startFrame);
          for (const D of _)
            D > L.startFrame && (M = Math.min(M, D - 1 - L.startFrame));
        }
        T = Math.max(0, Math.min(x, M));
      } else if (x < 0) {
        let M = 1 / 0;
        for (const L of e.curveDrag.group) {
          M = Math.min(M, L.startFrame - 0);
          for (const D of _)
            D < L.startFrame && (M = Math.min(M, L.startFrame - (D + 1)));
        }
        T = Math.min(0, Math.max(x, -Math.max(0, M)));
      }
      e.curveDrag.group.forEach((M) => {
        M.key.frame = M.startFrame + T;
      });
    }
    for (const C of e.curveDrag.group)
      e.curveDrag.channel.set(C.backing, C.startValue + g);
    e.timelineKeyframes().sort((C, T) => C.frame - T.frame), e.selectedKeyFrames = new Set(e.curveDrag.group.map((C) => C.key.frame)), e.selectedKeyFrame = e.curveDrag.key.frame, e.editingKeyFrame = w ? null : e.curveDrag.key.frame, e.frame = e.curveDrag.key.frame;
  } else if (e.curveDrag.channel.set(p, d), w) {
    const g = e.timelineKeyframes();
    let x = 0, y = f;
    for (const C of g)
      C !== e.curveDrag.key && (C.frame < e.curveDrag.startFrame && C.frame >= x && (x = C.frame + 1), C.frame > e.curveDrag.startFrame && C.frame <= y && (y = C.frame - 1));
    const _ = G(u, x, y);
    _ !== e.curveDrag.key.frame && (e.curveDrag.key.frame = _, e.selectedKeyFrame = _, e.selectedKeyFrames = /* @__PURE__ */ new Set([_]), e.frame = _, e.timelineKeyframes().sort((C, T) => C.frame - T.frame));
  } else
    e.editingKeyFrame = e.curveDrag.key.frame, e.frame = e.curveDrag.key.frame;
  if (e.curveDrag.object) {
    const g = qe(e.curveDrag.key.transform || e.curveDrag.object);
    g.position && (e.curveDrag.object.position = g.position), g.rotation && (e.curveDrag.object.rotation = g.rotation), g.size && (e.curveDrag.object.size = g.size);
  } else if (e.camera) {
    const g = me(e.curveDrag.key.camera || e.camera);
    g.position && (e.camera.position = g.position), g.target && (e.camera.target = g.target), g.fov !== void 0 && (e.camera.fov = g.fov), g.roll !== void 0 && (e.camera.roll = g.roll), g.zoom !== void 0 && (e.camera.zoom = g.zoom);
  }
  e.scheduleSerialize(), e.render(), e.refreshKeyEditor(), e.drawCurveEditor();
}
function Zl(e, t) {
  if (t.currentTarget.hasPointerCapture?.(t.pointerId) && t.currentTarget.releasePointerCapture(t.pointerId), e.curvePanDrag = null, e.curveScrub = null, e.curveBoxSelect = null, e.curveDrag) {
    const a = t.type === "pointercancel" || t.type === "lostpointercapture", o = e.curveDrag.historyCheckpointed, n = e.curveDrag.wasMultiSelected, s = e.curveDrag.moved, i = e.curveDrag.key;
    e.timelineKeyframes().sort((l, d) => l.frame - d.frame), e.editingKeyFrame = null, e.curveDrag = null, a && o ? e.undo?.() : n && !s && !t.shiftKey && e.selectKeyframe(i), e.serialize(), e.refreshKeys(), e.updateKeyVisualState(), e.drawCurveEditor();
  }
}
function Jl(e, t) {
  const a = e.timelineKeyframes(), o = e.selectedKeyFrames && e.selectedKeyFrames.size >= 2 ? e.selectedKeyFrames : null, n = o ? a.filter((i) => o.has(i.frame)) : [e.selectedKeyframe() || a.find((i) => i.frame === e.frame)].filter(Boolean);
  if (!n.length) return e.setStatus(r("Select a keyframe first"));
  e.checkpoint(n.length > 1 ? r("Interpolation on {n} keys").replace("{n}", n.length) : "Change interpolation");
  for (const i of n)
    i.interpolation = t;
  for (const i of e.root.querySelectorAll("[data-curve-mode]")) {
    const c = i.dataset.curveMode === t;
    i.classList.toggle("active", c), i.setAttribute("aria-pressed", String(c));
  }
  const s = e.root.querySelector('[data-role="key-interp"]');
  s && (s.value = t);
  for (const i of e.root.querySelectorAll(".key-interp-buttons [data-interp]"))
    i.classList.toggle("active", i.dataset.interp === t);
  e.selectedKeyFrame = n[0].frame, e.serialize(), e.refreshKeys(), e.refreshKeyEditor(), e.render(), e.drawCurveEditor(), e.setStatus(n.length > 1 ? r("{mode} interpolation on {n} keys").replace("{mode}", t.replace(/_/g, " ")).replace("{n}", n.length) : r("{value1} interpolation @ {value2}", { value1: t.replace(/_/g, " "), value2: n[0].frame }));
}
function Ql(e, t) {
  e.curveChannelFilter = t;
  for (const a of e.root.querySelectorAll("[data-channel-filter]")) {
    const o = a.dataset.channelFilter === String(t);
    a.classList.toggle("active", o), a.setAttribute("aria-pressed", String(o));
  }
  e.drawCurveEditor(), e.setStatus(t === "all" ? r("Showing all channels") : r("Solo channel {value1}", { value1: t }));
}
function ed(e, t) {
  if (!["auto", "vector", "free", "aligned", "flat"].includes(t)) return e.setStatus(r("Select a keyframe first"));
  const a = e.timelineKeyframes(), o = e.selectedKeyFrames && e.selectedKeyFrames.size >= 2 ? e.selectedKeyFrames : null, n = o ? a.filter((c) => o.has(c.frame)) : [e.selectedKeyframe()].filter(Boolean);
  if (!n.length) return e.setStatus(r("Select a keyframe first"));
  e.checkpoint(n.length > 1 ? r("Tangents on {n} keys").replace("{n}", n.length) : "Change tangent mode");
  const s = wt(e);
  for (const c of n) {
    t !== "auto" && c.interpolation !== "bezier" && (c.interpolation = "bezier"), c.tangents || (c.tangents = { mode: "auto", channels: {} }), c.tangents.mode = t, c.tangents.channels || (c.tangents.channels = {});
    for (const l of s)
      c.tangents.channels[l.id] ? c.tangents.channels[l.id].mode = t : c.tangents.channels[l.id] = { mode: t };
  }
  for (const c of e.root.querySelectorAll("[data-tangent-mode]")) {
    const l = c.dataset.tangentMode === t;
    c.classList.toggle("active", l), c.setAttribute("aria-pressed", String(l));
  }
  const i = e.root.querySelector('[data-role="key-tangent-mode"]');
  i && (i.value = t);
  for (const c of e.root.querySelectorAll("[data-tangent]"))
    c.classList.toggle("active", c.dataset.tangent === t);
  e.selectedKeyFrame = n[0].frame, e.serialize(), e.refreshKeys(), e.render(), e.drawCurveEditor(), e.setStatus(n.length > 1 ? r("{mode} tangents on {n} keys").replace("{mode}", t).replace("{n}", n.length) : r("Tangent mode: {value1} @ {value2}", { value1: t, value2: n[0].frame }));
}
function td(e) {
  e.showCurveHandles = !e.showCurveHandles;
  for (const t of e.root.querySelectorAll('[data-act="curve-handles"]'))
    t.classList.toggle("active", e.showCurveHandles), t.setAttribute("aria-pressed", String(e.showCurveHandles)), t.title = r("{value1} Bézier tangent handles", { value1: e.showCurveHandles ? "Hide" : "Show" });
  e.drawCurveEditor(), e.setStatus(r("Bézier handles {value1}", { value1: e.showCurveHandles ? "shown" : "hidden" }));
}
function ad(e, t) {
  t.preventDefault(), t.stopPropagation();
  const a = t.deltaY < 0 ? 1.18 : 0.85;
  if (t.shiftKey) {
    const o = Math.max(1, e.state.duration_frames - 1);
    e.curvePanX = G((Number(e.curvePanX) || 0) + (t.deltaY > 0 ? 4 : -4), -o * 0.5, o);
  } else t.altKey ? e.curvePanY = (Number(e.curvePanY) || 0) + (t.deltaY > 0 ? -1 : 1) / (Number(e.curveZoom) || 1) : t.ctrlKey ? e.curveZoomX = G((Number(e.curveZoomX) || 1) * a, 0.2, 30) : (e.curveZoom = G((Number(e.curveZoom) || 1) * a, 0.2, 30), e.curveZoomX = G((Number(e.curveZoomX) || 1) * a, 0.2, 30));
  e.drawCurveEditor(), e.setStatus(r("Curve zoom: {value1}%", { value1: (e.curveZoom * 100).toFixed(0) }));
}
function od(e, t) {
  e.curveZoom = G((Number(e.curveZoom) || 1) * t, 0.2, 30), e.curveZoomX = G((Number(e.curveZoomX) || 1) * t, 0.2, 30), e.drawCurveEditor(), e.setStatus(r("Curve zoom: {value1}%", { value1: (e.curveZoom * 100).toFixed(0) }));
}
function rd(e, t) {
  t.preventDefault(), t.stopPropagation();
  const a = t.currentTarget, { x: o, y: n } = tr(a, t);
  if (n < 20) return;
  const s = Math.max(1, e.state.duration_frames - 1), i = s / (Number(e.curveZoomX) || 1), c = Number(e.curvePanX) || 0, l = Math.max(1, a.clientWidth - 58), d = G(Math.round(c + (o - 44) / l * i), 0, s);
  e.checkpoint?.("Insert keyframe"), e.setFrame(d), e.insertKeyframe(), e.selectedKeyFrame = d, e.selectedKeyFrames = /* @__PURE__ */ new Set([d]), e.updateKeyVisualState(), e.refreshKeys(), e.drawCurveEditor(), e.setStatus(r("Keyframe inserted @ F{frame}").replace("{frame}", d));
}
function Nn(e, { selectedOnly: t = !1 } = {}) {
  const a = Math.max(1, (e.state?.duration_frames ?? 120) - 1), o = e.timelineKeyframes() || [], n = e.timelineObject(), s = wt(e), i = e.selectedKeyFrames?.size ? [...e.selectedKeyFrames] : e.selectedKeyFrame != null ? [e.selectedKeyFrame] : [], c = i.length > 0, l = t || c && i.length < o.length ? o.filter((v) => i.includes(v.frame)) : o;
  if (!l.length) {
    e.curveZoom = 1, e.curveZoomX = 1, e.curvePanX = 0, e.curvePanY = 0, e.drawCurveEditor(), e.setStatus(r("Curve view fitted"));
    return;
  }
  const d = l.map((v) => v.frame), p = Math.min(...d), f = Math.max(...d), b = Math.max(1, f - p);
  if (l.length < o.length && b < a) {
    const v = Math.max(2, Math.round(b * 0.15)), u = Math.max(0, p - v), w = Math.min(a, f + v), g = Math.max(1, w - u);
    e.curveZoomX = G(a / g, 0.2, 30), e.curvePanX = u;
  } else
    e.curveZoomX = 1, e.curvePanX = 0;
  const m = [];
  for (const v of l) {
    const u = n ? v.transform || n : v.camera || v;
    for (const w of s) {
      const g = w.get(u);
      Number.isFinite(g) && m.push(g);
    }
  }
  if (m.length > 0) {
    const v = Math.min(...m), u = Math.max(...m), w = Math.max(1e-4, u - v), g = (v + u) / 2, x = (A) => n ? io(n, A) : _e(e.state, A), y = [], _ = Math.max(1, Math.floor(a / 40));
    for (let A = 0; A <= a; A += _) {
      const P = x(A);
      for (const S of s) {
        const E = S.sample ? S.sample(A) : S.get(P);
        Number.isFinite(E) && y.push(E);
      }
    }
    let C = Math.min(...y), T = Math.max(...y);
    (!Number.isFinite(C) || !Number.isFinite(T)) && (C = -1, T = 1), Math.abs(T - C) < 1e-6 && (C -= 1, T += 1);
    const M = (T - C) * 0.1;
    C -= M, T += M;
    const L = T - C, D = (C + T) / 2;
    if (l.length < o.length && w < L * 0.75) {
      const A = w * 1.35;
      e.curveZoom = G(L / A, 0.2, 30), e.curvePanY = g - D;
    } else
      e.curveZoom = 1, e.curvePanY = 0;
  } else
    e.curveZoom = 1, e.curvePanY = 0;
  e.drawCurveEditor();
  const h = l.length < o.length ? r("Fitted to {n} selected keys").replace("{n}", l.length) : r("Curve view fitted");
  e.setStatus(h);
}
function nd(e) {
  Nn(e);
}
function wt(e) {
  const t = e.root.querySelector('[data-role="curve-group"]')?.value || "camera";
  let a = [];
  if (!e.timelineObject() && t === "timing") {
    const n = e.timelineKeyframes().slice().sort((c, l) => c.frame - l.frame), s = new Map(n.map((c) => [c.camera, c])), i = (c) => {
      if (!n.length) return 1;
      if (c <= n[0].frame) return Xe(n[0]);
      if (c >= n.at(-1).frame) return Xe(n.at(-1));
      let l = 0;
      for (; l < n.length - 2 && n[l + 1].frame < c; ) l += 1;
      const d = n[l], p = n[l + 1], f = Math.max(1, p.frame - d.frame), b = (c - d.frame) / f, m = Xe(d), h = Xe(p);
      return m + (h - m) * b;
    };
    a = [{
      id: "timing_weight",
      name: r("Time Weight (higher = slower)"),
      color: "#f2d06b",
      keyBased: !0,
      get: (c) => {
        const l = s.get(c);
        return l ? Xe(l) : 1;
      },
      set: (c, l) => {
        const d = s.get(c);
        if (!d) return;
        const p = Math.max(0.1, Math.min(10, Number(l) || 1)), f = Ho(d, p);
        f.timing ? d.timing = f.timing : delete d.timing;
      },
      sample: i
    }];
  } else if (e.timelineObject()) {
    const n = t === "target" ? "rotation" : t === "lens" ? "size" : "position", s = t === "target" ? "rot" : t === "lens" ? "scale" : "pos", i = n === "size" ? "Scale" : n[0].toUpperCase() + n.slice(1);
    a = [0, 1, 2].map((c) => ({
      id: `${s}_${"xyz"[c]}`,
      name: `${i} ${"XYZ"[c]}`,
      color: ["#ef5350", "#53d86a", "#4aa3ef"][c],
      get: (l) => (l && l[n] || [0, 0, 0])[c],
      set: (l, d) => {
        l && (l[n] || (l[n] = [0, 0, 0]), l[n][c] = n === "size" ? Math.max(0.01, d) : d);
      }
    }));
  } else t === "target" ? a = [0, 1, 2].map((n) => ({
    id: `target_${"xyz"[n]}`,
    name: `Target ${"XYZ"[n]}`,
    color: ["#ef5350", "#53d86a", "#4aa3ef"][n],
    get: (s) => (s && s.target || [0, 0, 0])[n],
    set: (s, i) => {
      s && (s.target || (s.target = [0, 0, 0]), s.target[n] = i);
    }
  })) : t === "camera" ? a = [
    ...[0, 1, 2].map((n) => ({
      id: `pos_${"xyz"[n]}`,
      name: `Position ${"XYZ"[n]}`,
      color: ["#ef5350", "#53d86a", "#4aa3ef"][n],
      get: (s) => (s && s.position || [0, 0, 0])[n],
      set: (s, i) => {
        s && (s.position || (s.position = [0, 0, 0]), s.position[n] = i);
      }
    })),
    { id: "fov", name: "Focal Length", color: "#43c7db", get: (n) => n?.fov ?? 35, set: (n, s) => {
      n && (n.fov = G(s, 5, 150));
    } },
    { id: "roll", name: "Roll", color: "#ec4899", get: (n) => n?.roll || 0, set: (n, s) => {
      n && (n.roll = G(s, -180, 180));
    } }
  ] : t === "lens" ? a = [
    { id: "fov", name: "FOV", color: "#ef8b3e", get: (n) => n?.fov ?? 35, set: (n, s) => {
      n && (n.fov = G(s, 5, 150));
    } },
    { id: "roll", name: "Roll", color: "#43c7db", get: (n) => n?.roll || 0, set: (n, s) => {
      n && (n.roll = G(s, -180, 180));
    } },
    { id: "zoom", name: "Zoom", color: "#66d17a", get: (n) => n?.zoom || 1, set: (n, s) => {
      n && (n.zoom = Math.max(0.01, s));
    } }
  ] : a = [0, 1, 2].map((n) => ({
    id: `pos_${"xyz"[n]}`,
    name: `Position ${"XYZ"[n]}`,
    color: ["#ef5350", "#53d86a", "#4aa3ef"][n],
    get: (s) => (s && s.position || [0, 0, 0])[n],
    set: (s, i) => {
      s && (s.position || (s.position = [0, 0, 0]), s.position[n] = i);
    }
  }));
  const o = e.curveChannelFilter;
  if (o && o !== "all") {
    const n = parseInt(o, 10);
    if (!isNaN(n) && a[n])
      return [a[n]];
  }
  return a;
}
function sd(e) {
  const t = e.root.querySelector('[data-role="curve-canvas"]');
  if (!t) return;
  const a = t.clientWidth, o = t.clientHeight || 180;
  if (!a || !o) return;
  const n = Math.min(2, window.devicePixelRatio || 1);
  (t.width !== Math.round(a * n) || t.height !== Math.round(o * n)) && (t.width = Math.round(a * n), t.height = Math.round(o * n));
  const s = t.getContext("2d");
  s.setTransform(n, 0, 0, n, 0, 0), s.clearRect(0, 0, a, o);
  const i = e.timelineObject(), c = e.timelineKeyframes(), l = wt(e), d = 44, p = 14, f = 16, b = 22, m = Math.max(1, a - d - p), h = Math.max(1, o - f - b), v = Math.max(1, e.state.duration_frames - 1), u = G(Number(e.curveZoomX) || 1, 0.1, 50), w = Number(e.curvePanX) || 0, g = v / u, x = w, y = w + g, _ = [], C = Math.max(1, Math.ceil(g / Math.max(80, m))), T = (I) => i ? io(i, I) : _e(e.state, I);
  for (let I = 0; I <= v; I += C) _.push({ frame: I, value: T(I) });
  _[_.length - 1]?.frame !== v && _.push({ frame: v, value: T(v) });
  const M = _.flatMap((I) => l.map((U) => U.sample ? U.sample(I.frame) : U.get(I.value)));
  let L = Math.min(...M), D = Math.max(...M);
  (!Number.isFinite(L) || !Number.isFinite(D)) && (L = -1, D = 1), Math.abs(D - L) < 1e-6 && (L -= 1, D += 1);
  const A = (D - L) * 0.1;
  L -= A, D += A;
  const P = G(Number(e.curveZoom) || 1, 0.1, 50), S = (D + L) / 2 + (Number(e.curvePanY) || 0), E = (D - L) / P;
  L = S - E / 2, D = S + E / 2;
  const K = (I) => d + (I - x) / Math.max(1e-6, y - x) * m, W = (I) => f + h * (D - I) / Math.max(1e-6, D - L);
  if (s.fillStyle = "#111114", s.fillRect(0, 0, a, o), s.strokeStyle = "#222228", s.lineWidth = 1, s.font = "9px system-ui, -apple-system, sans-serif", s.fillStyle = "#6e727a", Ul(s, {
    left: d,
    right: p,
    top: f,
    width: a,
    graphWidth: m,
    graphHeight: h,
    height: o,
    timeMin: x,
    timeMax: y,
    totalDuration: v,
    xFor: K,
    frame: e.frame
  }), Gl(s, { left: d, right: p, top: f, width: a, graphHeight: h, minimum: L, maximum: D, yFor: W }), L <= 0 && D >= 0) {
    const I = W(0);
    s.strokeStyle = "#383842", s.lineWidth = 1.2, s.beginPath(), s.moveTo(d, I), s.lineTo(a - p, I), s.stroke();
  }
  e.curveHitPoints = [];
  for (const I of l) {
    s.strokeStyle = I.color, s.lineWidth = 2, s.beginPath();
    let U = !1;
    _.forEach(($) => {
      const V = K($.frame), H = W(I.sample ? I.sample($.frame) : I.get($.value));
      V >= d - 50 && V <= a - p + 50 && (U ? s.lineTo(V, H) : (s.moveTo(V, H), U = !0));
    }), s.stroke();
    for (const $ of c) {
      const V = i ? $.transform || i : $.camera || $, H = K($.frame), J = W(I.get(V)), re = $.frame === e.selectedKeyFrame || e.selectedKeyFrames?.has($.frame);
      re && (s.fillStyle = "rgba(242, 208, 107, 0.35)", s.beginPath(), s.arc(H, J, 8.5, 0, Math.PI * 2), s.fill()), s.fillStyle = re ? "#ffd75e" : I.color, s.strokeStyle = "#0d0d10", s.lineWidth = 1.6, s.beginPath(), s.arc(H, J, re ? 5.2 : 3.8, 0, Math.PI * 2), s.fill(), s.stroke(), e.curveHitPoints.push({
        x: H,
        y: J,
        key: $,
        channel: I,
        minimum: L,
        maximum: D,
        timeMin: x,
        timeMax: y,
        graphHeight: h,
        graphWidth: m,
        lastFrame: v,
        left: d,
        top: f,
        object: i
      });
    }
    if (e.showCurveHandles && !I.keyBased)
      for (let $ = 0; $ < c.length; $++) {
        const V = c[$], H = V.frame === e.selectedKeyFrame || e.selectedKeyFrames?.has(V.frame);
        if (!(H || e.curveChannelFilter !== "all" || c.length <= 4) || V.interpolation !== "bezier") continue;
        const re = i ? V.transform || i : V.camera || V, ee = K(V.frame), ie = W(I.get(re)), pe = c[$ - 1], ce = c[$ + 1], ge = Math.max(1, V.frame - (pe?.frame ?? V.frame - 1)), xe = Math.max(1, (ce?.frame ?? V.frame + 1) - V.frame), he = Ms(
          V,
          I.id,
          pe,
          ce,
          (ae) => I.get(i ? ae.transform || i : ae.camera || V)
        ), Ee = (D - L) / Math.max(1, h), we = m * xe / Math.max(1, g), ke = m * ge / Math.max(1, g), ue = [];
        (pe || $ > 0) && ue.push({ side: "in", x: ee + he.in_x * ke, y: ie - he.in_y / Ee }), (ce || $ < c.length - 1 || c.length === 1) && ue.push({ side: "out", x: ee + he.out_x * we, y: ie - he.out_y / Ee });
        for (const ae of ue) {
          if (s.strokeStyle = I.color, s.lineWidth = H ? 1.5 : 1, s.beginPath(), s.moveTo(ee, ie), s.lineTo(ae.x, ae.y), s.stroke(), s.fillStyle = H ? "#2a2233" : "#171720", s.strokeStyle = H ? "#ffd75e" : I.color, s.lineWidth = H ? 2 : 1.2, s.beginPath(), ae.side === "in")
            s.arc(ae.x, ae.y, H ? 5 : 3.8, 0, Math.PI * 2);
          else {
            const Ce = H ? 4.5 : 3.2;
            s.rect(ae.x - Ce, ae.y - Ce, Ce * 2, Ce * 2);
          }
          s.fill(), s.stroke(), e.curveHitPoints.push({
            x: ae.x,
            y: ae.y,
            key: V,
            keyX: ee,
            keyY: ie,
            channel: I,
            minimum: L,
            maximum: D,
            timeMin: x,
            timeMax: y,
            top: f,
            left: d,
            graphHeight: h,
            graphWidth: m,
            lastFrame: v,
            object: i,
            handle: ae.side,
            pixelPerSegment: ae.side === "in" ? ke : we,
            valuePerPixel: Ee,
            startHandles: { ...he }
          });
        }
      }
  }
  if (e.curveBoxSelect) {
    const I = Math.min(e.curveBoxSelect.startX, e.curveBoxSelect.currentX), U = Math.min(e.curveBoxSelect.startY, e.curveBoxSelect.currentY), $ = Math.abs(e.curveBoxSelect.currentX - e.curveBoxSelect.startX), V = Math.abs(e.curveBoxSelect.currentY - e.curveBoxSelect.startY);
    s.fillStyle = "rgba(56, 189, 248, 0.15)", s.fillRect(I, U, $, V), s.strokeStyle = "#38bdf8", s.lineWidth = 1, s.setLineDash([4, 4]), s.strokeRect(I, U, $, V), s.setLineDash([]);
  }
  const R = K(e.frame);
  if (R >= d && R <= a - p && (s.strokeStyle = "#a78bfa", s.lineWidth = 1.5, s.beginPath(), s.moveTo(R, f), s.lineTo(R, f + h), s.stroke(), s.fillStyle = "#a78bfa", s.beginPath(), s.moveTo(R - 4, f), s.lineTo(R + 4, f), s.lineTo(R, f + 6), s.closePath(), s.fill()), e.curveDrag || e.curveHover) {
    let I = "", U = "";
    if (e.curveDrag)
      if (e.curveDrag.handle) {
        const $ = e.curveDrag.handle === "in" ? "In" : "Out";
        I = `F${e.curveDrag.key.frame} · ${e.curveDrag.channel.name} (${$})`, U = "Tangent edit";
      } else if (e.curveDrag.group && e.curveDrag.group.length > 1) {
        const $ = e.curveDrag.key.frame - e.curveDrag.startFrame, V = e.curveDrag.channel.get(e.curveDrag.object ? e.curveDrag.key.transform : e.curveDrag.key.camera), H = V - e.curveDrag.startValue, J = $ >= 0 ? `+${$}` : `${$}`, re = H >= 0 ? `+${H.toFixed(2)}` : `${H.toFixed(2)}`;
        I = `${e.curveDrag.group.length} keys · ΔF: ${J} · ΔVal: ${re}`, U = `${e.curveDrag.channel.name}: ${V.toFixed(2)}`;
      } else {
        const $ = e.curveDrag.key.frame - e.curveDrag.startFrame, V = e.curveDrag.channel.get(e.curveDrag.object ? e.curveDrag.key.transform : e.curveDrag.key.camera), H = V - e.curveDrag.startValue, J = $ >= 0 ? `+${$}` : `${$}`, re = H >= 0 ? `+${H.toFixed(2)}` : `${H.toFixed(2)}`;
        I = `F${e.curveDrag.key.frame} (${J}) · ${e.curveDrag.channel.name}: ${V.toFixed(2)} (${re})`;
      }
    else if (e.curveHover)
      if (e.curveHover.channelName) {
        const $ = Number.isFinite(e.curveHover.value) ? e.curveHover.value.toFixed(2) : "";
        I = `F${e.curveHover.frame} · ${e.curveHover.channelName}: ${$}`, e.curveHover.isHandle && (U = `Handle ${e.curveHover.handleSide}`);
      } else
        I = `Frame ${e.curveHover.frame}`;
    if (I) {
      s.save(), s.font = "11px system-ui, -apple-system, sans-serif";
      const $ = s.measureText(I), V = U ? s.measureText(U) : { width: 0 }, H = Math.max($.width, V.width) + 16, J = U ? 32 : 20, re = a - p - H - 6, ee = f + 6;
      s.fillStyle = "rgba(18, 18, 24, 0.88)", s.strokeStyle = "#38384a", s.lineWidth = 1, s.beginPath(), s.roundRect ? s.roundRect(re, ee, H, J, 4) : s.rect(re, ee, H, J), s.fill(), s.stroke(), s.fillStyle = "#e2e8f0", s.fillText(I, re + 8, ee + (U ? 13 : 14)), U && (s.fillStyle = "#94a3b8", s.font = "9.5px system-ui, -apple-system, sans-serif", s.fillText(U, re + 8, ee + 26)), s.restore();
    }
  }
  for (const I of e.root.querySelectorAll("[data-tangent-mode]")) {
    const U = e.selectedKeyframe(), $ = U?.tangents?.channels?.[l[0]?.id]?.mode || U?.tangents?.mode || "auto";
    I.classList.toggle("active", I.dataset.tangentMode === $);
  }
  for (const I of e.root.querySelectorAll("[data-channel-filter]"))
    I.classList.toggle("active", I.dataset.channelFilter === (e.curveChannelFilter || "all"));
  for (const I of e.root.querySelectorAll("[data-curve-mode]"))
    I.classList.toggle("active", I.dataset.curveMode === e.selectedKeyframe()?.interpolation);
}
function Ir(e, { filter: t, label: a, color: o, title: n }) {
  const s = document.createElement("button");
  if (s.type = "button", s.className = "curve-mode", s.dataset.channelFilter = t, s.title = n, o) {
    const i = document.createElement("span");
    i.className = "ch-dot", i.style.background = o, s.appendChild(i);
  }
  return s.appendChild(document.createTextNode(a)), s.addEventListener("click", () => e.setChannelFilter(t)), s;
}
function id(e) {
  const t = e.curveChannelFilter;
  e.curveChannelFilter = "all";
  try {
    return wt(e);
  } finally {
    e.curveChannelFilter = t;
  }
}
function ar(e) {
  const t = e.root.querySelector('[data-role="curve-legend"]');
  if (!t) return;
  const a = e.timelineObject(), o = a ? a.name || a.type : e.activeCameraTrack().name, n = id(e), s = `${o}\0${n.map((c) => `${c.id}:${c.color}`).join("|")}`;
  if (t.dataset.signature !== s) {
    t.dataset.signature = s, t.replaceChildren();
    const c = document.createElement("span");
    c.className = "oc-graph-legend-title", c.textContent = o, t.appendChild(c), t.appendChild(Ir(e, {
      filter: "all",
      label: r("All"),
      color: null,
      title: r("Show all curves in group")
    })), n.forEach((l, d) => {
      t.appendChild(Ir(e, {
        filter: String(d),
        label: r(l.name),
        color: l.color,
        title: r("Show only {channel}").replace("{channel}", r(l.name))
      }));
    });
  }
  const i = String(e.curveChannelFilter ?? "all");
  for (const c of t.querySelectorAll("[data-channel-filter]")) {
    const l = c.dataset.channelFilter === i;
    c.classList.toggle("active", l), c.setAttribute("aria-pressed", String(l));
  }
}
const zr = ["#4aa3ef", "#f2a93b", "#48c774", "#b565d8", "#ec4899"];
function qn(e, t) {
  const a = e.state.cameras.findIndex((n) => n.id === t), o = a >= 0 ? e.state.cameras[a] : null;
  return { camera: o, color: o?.color || zr[Math.max(0, a) % zr.length] };
}
function gt(e) {
  e.scheduleSerialize(), e.refreshKeys(), e.refreshCameraSelectors(), e.render();
}
function Bn(e, t) {
  const a = co(e.state);
  for (const n of t.querySelectorAll(".oc-sequence-shot")) {
    const s = a[Number(n.dataset.cutIndex)];
    if (!s) continue;
    const i = be(e, s.start), c = be(e, s.end + 1);
    n.style.left = `${i}%`, n.style.width = `${Math.max(0.4, c - i)}%`;
  }
  const o = t.querySelector(".oc-sequence-playhead");
  o && (o.style.left = `${be(e, e.frame)}%`);
}
function cd(e) {
  e.checkpoint("Auto-split shots"), e.state.sequence = {
    ...e.state.sequence || { recording_path: "" },
    enabled: !0,
    cuts: Ps(e.state)
  }, gt(e), e.setStatus(r("Split into {count} shots").replace("{count}", String(e.state.sequence.cuts.length)));
}
function Ha(e, t, a, { disabled: o = !1 } = {}) {
  const n = document.createElement("button");
  return n.type = "button", n.className = "curve-mode", n.title = t, n.textContent = e, n.disabled = o, n.addEventListener("click", a), n;
}
function ld(e, t) {
  const a = document.createElement("div");
  a.className = "oc-sequence-toolbar";
  const o = e.state.cameras.length < 2;
  if (a.appendChild(Ha(
    r("Auto-split shots"),
    r("Split the timeline evenly across every camera"),
    () => cd(e),
    { disabled: o }
  )), t.length && (a.appendChild(Ha(
    r("Split at playhead"),
    r("Cut the current shot in two at the playhead"),
    () => {
      e.checkpoint("Split shot"), hn(e.state, e.frame, null) ? gt(e) : e.setStatus(r("Move the playhead inside a shot first"));
    },
    { disabled: o }
  )), a.appendChild(Ha(
    r("Clear edit"),
    r("Remove every shot and stop cutting the timeline"),
    () => {
      e.checkpoint("Clear edit"), e.state.sequence = { ...e.state.sequence, enabled: !1, cuts: [] }, gt(e), e.setStatus(r("Multi-camera edit cleared"));
    }
  ))), a.appendChild(Ha(
    e.audioWaveformPeaks?.length ? r("Replace audio") : r("Load audio"),
    r("Load an audio track to cut against"),
    () => e.root.querySelector('[data-role="audio-file"]')?.click()
  )), t.length) {
    const n = document.createElement("span");
    n.className = "oc-sequence-summary", n.textContent = r("{count} shots · drag a divider to trim · right-click a shot for its camera").replace("{count}", String(t.length)), a.appendChild(n);
  }
  return a;
}
function dd(e, t, a, o, n) {
  t.preventDefault(), t.stopPropagation();
  try {
    a.setPointerCapture(t.pointerId);
  } catch {
  }
  e.checkpoint("Trim cut"), e.sequenceDrag = !0;
  const s = (c) => {
    if (!(c.buttons & 1)) return i();
    As(e.state, n, Vo(e, c, o)) && Bn(e, o);
  }, i = () => {
    a.removeEventListener("pointermove", s), a.removeEventListener("pointerup", i), a.removeEventListener("pointercancel", i), a.removeEventListener("lostpointercapture", i);
    try {
      a.releasePointerCapture(t.pointerId);
    } catch {
    }
    e.sequenceDrag && (e.sequenceDrag = !1, e.scheduleSerialize(), e.refreshKeys(), e.refreshCameraSelectors(), e.render(), e.setStatus(r("Cut trimmed")));
  };
  a.addEventListener("pointermove", s), a.addEventListener("pointerup", i), a.addEventListener("pointercancel", i), a.addEventListener("lostpointercapture", i);
}
function md(e, t, a, o, n) {
  t.preventDefault(), t.stopPropagation();
  const { camera: s } = qn(e, a.camera_id);
  e.contextMenu?.show(t, s?.name || r("Shot"), [
    ...e.state.cameras.map((i) => ({
      label: r("Use {name}").replace("{name}", i.name),
      icon: "pi-video",
      disabled: i.id === a.camera_id,
      run: () => {
        e.checkpoint("Change shot camera"), e.state.sequence.cuts[o].camera_id = i.id, gt(e);
      }
    })),
    null,
    {
      label: r("Split at playhead"),
      icon: "pi-arrows-h",
      disabled: e.frame <= a.start || e.frame > a.end,
      run: () => {
        e.checkpoint("Split shot"), hn(e.state, e.frame, null) && gt(e);
      }
    },
    {
      label: r("Remove shot"),
      icon: "pi-trash",
      danger: !0,
      disabled: n === 1,
      run: () => {
        e.checkpoint("Remove shot"), Ts(e.state, o) && gt(e);
      }
    }
  ]);
}
function pd(e, t, a, o) {
  const { camera: n, color: s } = qn(e, t.camera_id), i = document.createElement("div");
  i.className = "oc-sequence-shot", i.dataset.cutIndex = String(a), i.style.left = `${be(e, t.start)}%`, i.style.width = `${Math.max(0.4, be(e, t.end + 1) - be(e, t.start))}%`, i.style.setProperty("--shot-color", s), n?.recording_path || i.classList.add("no-proxy"), i.title = r("{name} · F{start}-{end}").replace("{name}", n?.name || t.camera_id).replace("{start}", String(t.start)).replace("{end}", String(t.end));
  const c = document.createElement("span");
  if (c.className = "oc-sequence-name", c.textContent = n?.name || t.camera_id, i.appendChild(c), a > 0) {
    const l = document.createElement("span");
    l.className = "oc-sequence-handle", l.title = r("Drag to trim the cut"), l.addEventListener("pointerdown", (d) => dd(e, d, l, o, a)), i.appendChild(l);
  }
  return i.addEventListener("contextmenu", (l) => md(e, l, t, a, o.__cutCount)), i.addEventListener("pointerdown", () => {
    e.root.querySelector('[data-role="graph-sequence"]')?.focus?.({ preventScroll: !0 });
  }), i;
}
function fd(e) {
  const t = document.createElement("div");
  t.className = "oc-sequence-audio";
  const a = e.audioWaveformPeaks;
  if (!a?.length) {
    const n = document.createElement("span");
    return n.className = "oc-sequence-empty oc-sequence-audio-empty", n.textContent = r("No audio track. Load one to cut to the beat."), t.appendChild(n), t;
  }
  const o = document.createElement("canvas");
  return o.className = "oc-sequence-waveform", t.appendChild(o), requestAnimationFrame(() => {
    const n = Math.max(1, Math.round(t.clientWidth)), s = Math.max(1, Math.round(t.clientHeight));
    o.width = n, o.height = s;
    const i = o.getContext("2d");
    if (!i) return;
    const c = Math.max(1, e.state.duration_frames - 1), l = Math.min(50, Math.max(0.1, Number(e.timelineZoom) || 1)), d = Number(e.timelinePan) || 0, p = c / l;
    i.fillStyle = oe.warning;
    for (let f = 0; f < a.length; f++) {
      const m = (f / (a.length - 1) * c - d) / Math.max(1e-6, p) * n;
      if (m < -4 || m > n + 4) continue;
      const h = a[f] * s * 0.9;
      i.fillRect(m, (s - h) / 2, Math.max(1, n / a.length * l - 0.5), h);
    }
  }), t;
}
function Wn(e, t) {
  if (!t) return;
  const a = t.querySelector('[data-role="sequence-track"]');
  if (e.sequenceDrag && a) {
    Bn(e, a);
    return;
  }
  const o = co(e.state);
  t.replaceChildren(ld(e, o));
  const n = document.createElement("div");
  n.className = "oc-sequence-tracks", n.dataset.role = "sequence-track", n.__cutCount = o.length;
  const s = document.createElement("div");
  if (s.className = "oc-sequence-lane", s.dataset.role = "sequence-lane", s.setAttribute("aria-label", r("Multi-camera edit")), o.length)
    for (const [c, l] of o.entries()) {
      const d = be(e, l.start);
      be(e, l.end + 1) < -5 || d > 105 || s.appendChild(pd(e, l, c, n));
    }
  else {
    const c = document.createElement("span");
    c.className = "oc-sequence-empty", c.textContent = e.state.cameras.length > 1 ? r("No shots yet. Auto-split hands each camera a slice of the timeline.") : r("Add a second camera, then Auto-split to cut between them."), s.appendChild(c);
  }
  n.appendChild(s), n.appendChild(fd(e));
  const i = document.createElement("span");
  i.className = "oc-sequence-playhead", i.style.left = `${be(e, e.frame)}%`, n.appendChild(i), t.appendChild(n);
}
const hd = ['[data-act="curve-zoom-in"]', '[data-act="curve-zoom-out"]', '[data-act="curve-fit"]', '[data-act="curve-handles"]'], Fr = { curves: "Graph", dope: "Timeline", sequence: "Sequence" };
function Ko(e, t) {
  const a = t in Fr ? t : "dope";
  e.graphTab = a;
  for (const l of e.root.querySelectorAll("[data-graph-tab]")) {
    const d = l.dataset.graphTab === a;
    l.classList.toggle("active", d), l.setAttribute("aria-pressed", String(d));
  }
  const o = e.root.querySelector('[data-role="curve-canvas"]'), n = e.root.querySelector('[data-role="dope-stage"]'), s = e.root.querySelector('[data-role="graph-sequence"]'), i = e.root.querySelector('[data-role="curve-legend"]'), c = e.root.querySelector('[data-role="graph-toolbar"]');
  o && (o.hidden = a !== "curves"), n && (n.hidden = a !== "dope"), s && (s.hidden = a !== "sequence"), i && (i.hidden = a !== "curves"), c && (c.hidden = a !== "curves");
  for (const l of hd) {
    const d = e.root.querySelector(l);
    d && (d.disabled = a !== "curves");
  }
  a === "sequence" ? (Wn(e, s), s?.focus?.({ preventScroll: !0 })) : a === "curves" && e.drawCurveEditor(), e.setStatus(r(Fr[a]));
}
function ud(e) {
  e.graphTab === "sequence" && Wn(e, e.root.querySelector('[data-role="graph-sequence"]'));
}
function bd(e, t) {
  const a = e.root.querySelector('[data-role="graph-tabs"]');
  a && a.addEventListener("keydown", (o) => {
    if (o.key === "ArrowLeft" || o.key === "ArrowRight") {
      o.preventDefault(), o.stopPropagation();
      const n = [...a.querySelectorAll("[data-graph-tab]")], s = n.findIndex((i) => i.classList.contains("active"));
      if (s >= 0 && n.length > 1) {
        const i = o.key === "ArrowRight" ? (s + 1) % n.length : (s - 1 + n.length) % n.length;
        n[i].focus(), Ko(e, n[i].dataset.graphTab);
      }
    }
  }, { signal: t });
  for (const o of e.root.querySelectorAll("[data-graph-tab]"))
    o.addEventListener("click", (n) => {
      n.preventDefault(), n.stopPropagation(), Ko(e, o.dataset.graphTab);
    }, { signal: t });
}
function gd(e) {
  const t = e.root.querySelector('[data-role="keys"]');
  if (!t) return;
  t.innerHTML = "";
  const a = e.timelineObject(), o = e.timelineKeyframes(), n = Math.max(1, e.state.duration_frames - 1), s = G(Number(e.timelineZoom) || 1, 0.1, 50), i = Number(e.timelinePan) || 0, c = n / s, l = i;
  if (e.audioWaveformPeaks && e.audioWaveformPeaks.length) {
    const g = document.createElement("canvas");
    g.className = "timeline-waveform", g.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;opacity:0.35", g.width = Math.max(1, t.clientWidth || 600), g.height = Math.max(1, t.clientHeight || 68);
    const x = g.getContext("2d"), y = e.audioWaveformPeaks, _ = g.width, C = g.height, T = C / 2;
    x.fillStyle = oe.warning;
    for (let M = 0; M < y.length; M++) {
      const D = (M / (y.length - 1) * n - l) / Math.max(1e-6, c) * _;
      if (D >= -5 && D <= _ + 5) {
        const A = y[M] * (C * 0.85);
        x.fillRect(D, T - A / 2, Math.max(1, _ / y.length * s - 0.5), A);
      }
    }
    t.appendChild(g);
  }
  if (e.state.playback_range) {
    const g = document.createElement("div");
    g.className = "playback-range";
    const x = be(e, e.state.playback_range[0]), y = be(e, e.state.playback_range[1]);
    g.style.left = `${x}%`, g.style.width = `${Math.max(0, y - x)}%`, t.appendChild(g);
  }
  Is(e, t);
  for (const g of e.state.markers || []) {
    const x = be(e, g.frame);
    if (x < -5 || x > 105) continue;
    const y = document.createElement("span");
    y.className = "timeline-marker", y.style.left = `${x}%`, y.style.setProperty("--marker-color", g.color), y.title = g.name, t.appendChild(y);
  }
  if (o.length > 1) {
    const g = be(e, o[0].frame), x = be(e, o[o.length - 1].frame), y = document.createElement("span");
    y.className = "oc-dope-rail", y.style.left = `${Math.min(g, x)}%`, y.style.width = `${Math.abs(x - g)}%`, y.style.setProperty("--channel-color", oe.typeCamera), t.appendChild(y);
  }
  const d = e.selectedKeyFrames || (e.selectedKeyFrame === null ? /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set([e.selectedKeyFrame]));
  for (const g of o) {
    const x = be(e, g.frame);
    if (x < -5 || x > 105) continue;
    const y = document.createElement("button");
    y.type = "button", y.className = `key${g.frame === e.frame ? " at-playhead" : ""}${d.has(g.frame) ? " selected" : ""}${g.frame === e.editingKeyFrame ? " editing" : ""}`, y.dataset.keyFrame = String(g.frame), y.dataset.interp = g.interpolation || "ease", y.setAttribute("aria-label", r("{value1} keyframe at frame {value2}", { value1: a?.name || "Camera", value2: g.frame })), y.title = r("Frame {value1} · {value2} · Drag: Retime · Alt+Drag: Duplicate", { value1: g.frame, value2: g.interpolation }), y.style.left = `${x}%`;
    const _ = document.createElement("span");
    _.className = "key-label", _.textContent = String(g.frame), y.appendChild(_), y.addEventListener("pointerdown", (C) => {
      if (C.preventDefault(), C.stopPropagation(), y.focus({ preventScroll: !0 }), C.altKey) {
        e.checkpoint("Duplicate keyframe");
        const M = a ? { frame: g.frame, transform: qe(g.transform), interpolation: g.interpolation } : { frame: g.frame, camera: me(g.camera), interpolation: g.interpolation }, L = e.timelineKeyframes();
        L.push(M), L.sort((D, A) => D.frame - A.frame), e.selectedKeyFrame = M.frame, e.selectedKeyFrames = /* @__PURE__ */ new Set([M.frame]), e.keyDrag = { key: M, box: t, isDuplicate: !0, historyCheckpointed: !0, moving: [{ key: M, startFrame: M.frame }], startPointerFrame: g.frame, startClientX: C.clientX, startClientY: C.clientY }, e.setFrame(M.frame, !1, !1), e.setStatus(r("Duplicating key from {value1}...", { value1: g.frame }));
        return;
      }
      if (C.shiftKey) {
        e.selectedKeyFrames = new Set(e.selectedKeyFrames || [e.selectedKeyFrame].filter((M) => M !== null)), e.selectedKeyFrames.has(g.frame) ? e.selectedKeyFrames.delete(g.frame) : e.selectedKeyFrames.add(g.frame), e.selectedKeyFrame = e.selectedKeyFrames.has(g.frame) ? g.frame : [...e.selectedKeyFrames].at(-1) ?? null, e.setFrame(g.frame, !1, !1), e.updateKeyVisualState(), e.refreshKeyEditor();
        return;
      }
      e.selectedKeyFrames?.has(g.frame) || (e.selectedKeyFrames = /* @__PURE__ */ new Set([g.frame])), e.selectedKeyFrame = g.frame;
      const T = e.timelineKeyframes().filter((M) => e.selectedKeyFrames.has(M.frame));
      e.keyDrag = { key: g, box: t, historyCheckpointed: !1, moving: T.map((M) => ({ key: M, startFrame: M.frame })), startPointerFrame: g.frame, startClientX: C.clientX, startClientY: C.clientY }, e.setFrame(g.frame, !1, !1);
    }), y.addEventListener("click", (C) => {
      C.preventDefault(), C.stopPropagation(), !(C.shiftKey || e.suppressKeyClick) && e.selectKeyframe(g);
    }), t.appendChild(y);
  }
  const p = e.activeCameraTrack(), f = e.root.querySelector('[data-role="timeline-summary"]');
  if (f) {
    f.replaceChildren();
    const g = document.createElement("span");
    g.style.fontWeight = "700", e.selectedEntity === "object" && a ? (g.style.color = oe.typeReferenceCard, g.textContent = `📦 ${a.name || a.type}`, f.title = r("Currently animating object: {value1}", { value1: a.name || a.type })) : (g.style.color = oe.typeCamera, g.textContent = `🎥 ${p.name}`, f.title = r("Currently animating camera: {value1}", { value1: p.name })), f.append(g, document.createTextNode(` · ${o.length} key${o.length === 1 ? "" : "s"}`));
    const x = e.selectedKeyFrames?.size || 0;
    x > 1 && f.append(document.createTextNode(` · ${x} selected`));
    const y = o.filter((_) => _.frame > e.state.duration_frames - 1).length;
    if (y) {
      const _ = document.createElement("span");
      _.className = "oc-dormant-keys", _.textContent = ` · ${y} beyond end`, _.title = r("Keys past the end of the timeline are kept. Lengthen the shot to reach them again."), f.append(_);
    }
  }
  const b = e.root.querySelector('[data-role="key-count"]');
  b && (b.textContent = String(o.length));
  const m = e.root.querySelector('[data-role="camera-summary"]');
  m && (m.textContent = `${p.name} · Key F${e.selectedKeyFrame ?? e.frame}`);
  const h = e.root.querySelector('[data-role="camera-menu-list"]');
  if (h) {
    h.innerHTML = "";
    for (const g of e.state.cameras) {
      const x = document.createElement("button");
      x.type = "button", x.className = g.id === e.state.active_camera_id ? "selected" : "";
      const y = document.createElement("i");
      y.className = "pi pi-video";
      const _ = document.createElement("span");
      _.textContent = `${g.name} · ${g.keyframes.length} key${g.keyframes.length === 1 ? "" : "s"}${g.id === e.state.playblast_camera_id ? " · PLAYBLAST" : ""}`, x.append(y, _), x.addEventListener("click", () => {
        e.activateCamera(g.id), e.closeMenus();
      }), h.appendChild(x);
    }
  }
  const v = e.root.querySelector('[data-role="frame-total"]');
  v && (v.textContent = `/ ${Math.max(1, e.state.duration_frames)}`);
  const u = e.root.querySelector('[data-role="preview-title"]');
  u && (u.textContent = `${p.name} · ${r("Frame")} ${e.frame}`);
  const w = e.root.querySelector('[data-role="inspector-camera-name"]');
  w && (w.textContent = p.name), Rn(e), Ln(e), ar(e), ud(e), e.refreshCameraSelectors(), e.refreshKeyEditor(), e.updateEditState(), e.drawCurveEditor(), e.perf && (e.perf.timelineRefreshCount = (e.perf.timelineRefreshCount || 0) + 1);
}
class Vn {
  constructor(t = URL) {
    this.urlApi = t, this.urls = /* @__PURE__ */ new Map();
  }
  replace(t, a) {
    this.revoke(t);
    const o = typeof a == "string" ? a : this.urlApi.createObjectURL(a);
    return this.urls.set(t, o), o;
  }
  setManaged(t, a) {
    return this.revoke(t), this.urls.set(t, a), a;
  }
  get(t) {
    return this.urls.get(t);
  }
  revoke(t) {
    const a = this.urls.get(t);
    a?.startsWith?.("blob:") && this.urlApi.revokeObjectURL(a), this.urls.delete(t);
  }
  clear() {
    for (const t of [...this.urls.keys()]) this.revoke(t);
  }
}
async function or(e, { route: t, field: a = "file", file: o }) {
  if (!o) throw new TypeError("A file is required");
  const n = new FormData();
  n.append(a, o, o.name);
  const s = await e.fetchApi(t, { method: "POST", body: n });
  if (!s.ok) throw new Error(await s.text());
  return s.json();
}
const vd = `
      /* ---- bounded modal shell (Director only) ----------------------- */
      /* .majoor-omnicam alone is shared with Extractor/Monitor's own
         templates, so the bounded-height layout is scoped to the extra
         "oc-director" class template.js stamps on the root. Everything below
         becomes a fixed-height row except .oc-body (the grid) and .oc-dock
         (the lower deck), which share the remaining height 1fr/flex:0 0 auto. */
      /* box-sizing:border-box: COMPONENT_STYLES' ".majoor-omnicam *" reset
         doesn't reach the root itself, so its own 1px border (COMPONENT_STYLES)
         would otherwise add 2px on top of a height:100% that already exactly
         matches .oc-workbench-content -- a small but real overflow. */
      .majoor-omnicam.oc-director{
        --oc-bg-app: var(--bg-color, #121214);
        --oc-bg-panel: var(--comfy-menu-bg, #18181b);
        --oc-bg-control: var(--comfy-input-bg, #222226);
        --oc-bg-sunken: var(--comfy-input-bg, #0d0d0f);
        --oc-border-default: var(--border-color, #2e2e34);
        --oc-border-subtle: var(--border-color, #232328);
        --oc-accent: #2563eb;
        --oc-accent-hover: #3b82f6;
        --oc-accent-solid: #2563eb;
        --oc-radius: 4px;
        --oc-radius-sm: 3px;
        box-sizing:border-box;display:flex;flex-direction:column;height:100%;overflow:hidden
      }
      .majoor-omnicam.oc-director>.oc-header,
      .majoor-omnicam.oc-director>.top,
      .majoor-omnicam.oc-director>.oc-footer{flex:0 0 auto}
      .majoor-omnicam.oc-director>.oc-body{flex:1 1 auto;min-height:0}
      /* .oc-dock now holds a single child, .oc-lower: the camera preview and
         Timeline/Graph/Sequence (unified as tabs of one block, Director modal
         audit Lot 3) share this one bounded region instead of stacking as two
         independent blocks. */
      .majoor-omnicam.oc-director>.oc-dock{flex:0 1 auto;max-height:clamp(160px,30%,320px);display:flex;flex-direction:column;min-height:0;overflow-y:auto}
      .majoor-omnicam.oc-director>.oc-dock>.oc-lower{flex:0 0 auto}

      /* ---- header --------------------------------------------------- */
      .majoor-omnicam .oc-header-spacer,.majoor-omnicam .oc-toolbar-spacer,.majoor-omnicam .oc-transport-spacer,.majoor-omnicam .oc-footer-spacer,.majoor-omnicam .oc-graph-spacer{flex:1 1 auto;min-width:0}
      .majoor-omnicam .oc-status-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:var(--oc-radius-sm);background:var(--oc-ok-bg);border:1px solid var(--oc-ok-line);color:var(--oc-ok-text);font-size:11px;font-weight:600;white-space:nowrap}
      .majoor-omnicam .oc-status-dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex:none}
      .majoor-omnicam .oc-overflow>summary{width:28px;height:28px;justify-content:center;padding:0;color:var(--oc-text-dim)}

      /* ---- toolbar & DCC menubar ------------------------------------ */
      .majoor-omnicam .top{gap:8px;padding:4px 10px;background:var(--oc-panel);border-bottom:1px solid var(--oc-line);min-height:38px}
      .majoor-omnicam .oc-dcc-menubar{display:flex;align-items:center;gap:6px}
      .majoor-omnicam .toolbar-menu{position:relative}
      .majoor-omnicam .toolbar-menu>summary{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:3px 10px;border-radius:6px;background:transparent;border:1px solid var(--oc-line-soft);color:var(--oc-text-dim);font-weight:600;font-size:11.5px;letter-spacing:0.01em;cursor:pointer;user-select:none;list-style:none;transition:background .15s ease,border-color .15s ease,color .15s ease}
      .majoor-omnicam .toolbar-menu>summary::-webkit-details-marker{display:none}
      .majoor-omnicam .toolbar-menu>summary>i:first-child{font-size:11.5px;color:color-mix(in srgb,#818cf8 60%,var(--oc-text))}
      .majoor-omnicam .toolbar-menu[data-menu="file"]>summary>i:first-child{color:color-mix(in srgb,#f59e0b 60%,var(--oc-text))}
      .majoor-omnicam .toolbar-menu[data-menu="scene"]>summary>i:first-child{color:color-mix(in srgb,#38bdf8 60%,var(--oc-text))}
      .majoor-omnicam .toolbar-menu[data-menu="camera"]>summary>i:first-child{color:color-mix(in srgb,#c084fc 60%,var(--oc-text))}
      .majoor-omnicam .toolbar-menu[data-menu="view"]>summary>i:first-child{color:color-mix(in srgb,#34d399 60%,var(--oc-text))}
      .majoor-omnicam .toolbar-menu[data-menu="display"]>summary>i:first-child{color:color-mix(in srgb,#60a5fa 60%,var(--oc-text))}
      .majoor-omnicam .toolbar-menu>summary>i.pi-chevron-down{font-size:8.5px;margin-left:3px;opacity:.45;transition:transform .2s cubic-bezier(0.16,1,0.3,1),opacity .18s ease}
      .majoor-omnicam .toolbar-menu>summary:hover{background:var(--oc-hover);border-color:var(--oc-line);color:var(--oc-text)}
      .majoor-omnicam .toolbar-menu>summary:hover>i.pi-chevron-down{opacity:.85}
      .majoor-omnicam .toolbar-menu[open]>summary{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:var(--oc-text)}
      .majoor-omnicam .toolbar-menu[open]>summary>i.pi-chevron-down{transform:rotate(180deg);opacity:1}
      .majoor-omnicam .menu-panel{width:275px;max-height:min(600px,calc(100vh - 80px));overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--oc-line) transparent;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:8px;box-shadow:0 18px 40px rgba(0,0,0,0.45);animation:ocMenuSlideDown .15s cubic-bezier(0.16,1,0.3,1)}
      @keyframes ocMenuSlideDown{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
      .majoor-omnicam .menu-pack{display:flex;flex-direction:column;gap:5px;background:transparent;border:1px solid var(--oc-line);border-radius:var(--oc-radius-sm);padding:6px}
      .majoor-omnicam .menu-pack-header{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--oc-text-dim);padding:0 2px 2px}
      .majoor-omnicam .menu-pack-badge{font-size:11px;padding:1px 5px;border-radius:10px;background:var(--oc-hover);color:var(--oc-text-faint);font-weight:600;letter-spacing:0}
      .majoor-omnicam .menu-grid{display:grid;grid-template-columns:1fr 1fr;gap:4px}
      .majoor-omnicam .menu-grid .span-2{grid-column:span 2}
      .majoor-omnicam .menu-grid button{display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:28px;padding:4px 6px;font-size:11px;gap:6px;white-space:normal;line-height:1.2;overflow:hidden;text-overflow:ellipsis}
      .majoor-omnicam .menu-grid button i{font-size:11px;flex-shrink:0}
      .majoor-omnicam .menu-panel>button{display:flex;align-items:center;justify-content:center;gap:7px;text-align:center;min-height:28px;padding:5px 8px;font-size:11.5px}
      .majoor-omnicam .menu-panel .hint,.majoor-omnicam .hint{font-size:11px;font-style:italic;color:var(--oc-text-dim);opacity:.85;line-height:1.35;padding:1px 2px;display:block}
      .majoor-omnicam .menu-panel label>select{width:116px;padding:2px 4px;font-size:11px}
      .majoor-omnicam .menu-row{display:flex;gap:4px;align-items:center}
      .majoor-omnicam .menu-row>button{flex:1;justify-content:center;text-align:center}
      .majoor-omnicam .menu-row>.icon-button{flex:none}
      .majoor-omnicam .menu-panel input[type=color]{width:46px;height:24px;padding:0;background:transparent;cursor:pointer}
      .majoor-omnicam .menu-panel label>input[type=checkbox]{width:16px;height:16px;padding:0;cursor:pointer}
      .majoor-omnicam .oc-shelf-modes{display:flex;align-items:center;gap:5px;margin-right:4px}
      .majoor-omnicam .oc-model-video{display:flex;align-items:center;gap:6px;color:var(--oc-text-dim);font-size:11.5px;white-space:nowrap}
      .majoor-omnicam .oc-model-video select{min-width:120px;height:26px;padding:2px 8px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:var(--oc-radius-sm);color:var(--oc-text);font-size:11.5px;font-weight:600;cursor:pointer}
      .majoor-omnicam .oc-model-video select:hover{border-color:var(--oc-accent)}
      .majoor-omnicam .oc-model-video select:focus-visible{outline:none;border-color:var(--oc-accent);box-shadow:0 0 0 2px var(--oc-accent-soft)}
      .majoor-omnicam .oc-model-video option,.majoor-omnicam .oc-model-video optgroup,.majoor-omnicam .vp-shading-select option{background:var(--oc-panel-2);color:var(--oc-text);font-size:11px}
      .majoor-omnicam .oc-model-preview{gap:6px;white-space:nowrap}
      .majoor-omnicam .oc-model-preview.active{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:#fff}
      /* The preview is the recorded frame and nothing else. */
      .majoor-omnicam.model-preview .viewport-wrap{background:#000}
      .majoor-omnicam.model-preview .viewport-wrap>canvas{object-fit:contain;pointer-events:none}
      .majoor-omnicam.model-preview .viewport-wrap>:not(canvas){visibility:hidden}
      .majoor-omnicam .oc-playblast{gap:6px;padding:4px 12px;border-radius:var(--oc-radius-sm);background:var(--oc-accent);border-color:var(--oc-accent);color:var(--oc-accent-ink);font-weight:600;font-size:12px}
      .majoor-omnicam .oc-playblast:hover{background:var(--oc-accent-hover);border-color:var(--oc-accent-hover);color:#fff}
      .majoor-omnicam .oc-playblast-dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex:none}

      /* ---- Channel Box, Axis & Key Indicators ----------------------- */
      .majoor-omnicam .oc-channel-key{display:inline-flex;align-items:center;justify-content:center;width:12px;font-size:9px;color:color-mix(in srgb,var(--oc-text-primary) 65%,var(--oc-panel));cursor:pointer;user-select:none;margin-right:2px}
      .majoor-omnicam .oc-channel-key:hover{color:var(--oc-key-active,#eab308)}
      .majoor-omnicam .oc-axis:hover{border-color:var(--oc-accent);cursor:ew-resize}
      .majoor-omnicam .oc-axis input{cursor:ew-resize}

      /* ---- DCC Studio Status Bar ------------------------------------ */
      .majoor-omnicam .oc-footer{display:flex;align-items:center;gap:8px;padding:4px 10px;background:var(--oc-panel);border-top:1px solid var(--oc-line);min-height:26px;font-size:11px}
      .majoor-omnicam .oc-status-badge{display:inline-flex;align-items:center;gap:5px;font-weight:700;color:var(--oc-ok-text);letter-spacing:.05em}
      .majoor-omnicam .oc-footer-sep{color:var(--oc-line);font-weight:300}
      .majoor-omnicam .oc-footer-hints{color:var(--oc-text-dim);font-family:inherit}
      .majoor-omnicam .oc-key-hint{display:inline-block;padding:1px 4px;border:1px solid var(--oc-line);border-radius:2px;background:var(--oc-panel-2);color:var(--oc-text);font-family:monospace;font-size:10px}


      /* ---- body grid ------------------------------------------------ */
      .majoor-omnicam .oc-body{display:grid;grid-template-columns:var(--oc-left-w,264px) 7px minmax(0,1fr) 9px var(--oc-side-w,280px);gap:8px;padding:8px;background:var(--oc-bg);align-items:start}
      .majoor-omnicam .oc-stage{min-width:0;min-height:0;align-self:stretch}
      /* min-height:0 on every .oc-body grid item, not just on .oc-body
         itself: a grid item's default min-height:auto resolves to its own
         content size and blocks align-self:stretch from ever shrinking it
         below that -- so once .oc-director's flex column constrains .oc-body
         to less than its natural content height, each item needs this too or
         the tallest one (usually .oc-left) keeps rendering past the row and
         gets painted over by .oc-dock underneath. */
      .majoor-omnicam .oc-side{align-self:stretch;min-height:0}
      /* align-self:stretch (not the old content-height "start"): once
         .oc-body's own row is bounded (Director bounded-layout block above),
         .oc-left needs the same full-row-height + internal-scroll treatment
         as .oc-side, or its content (the fixed-height .scene-tree plus its
         search/add-object/filter chrome) can overflow past the row and get
         painted over by .oc-dock below it, stealing its clicks. */
      .majoor-omnicam .oc-left{min-width:0;min-height:0;align-self:stretch;display:flex;flex-direction:column;gap:7px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius);padding:8px}
      .majoor-omnicam .oc-panel-head{display:flex;align-items:center;gap:6px}
      .majoor-omnicam .oc-panel-head>strong{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-panel-spacer{flex:1 1 auto}
      /* .oc-left-body (styles.js) is already flex:1 1 auto;min-height:0 --
         it only needed a real row height (above) and this overflow to become
         the scrolling region a bounded .oc-left now needs. */
      .majoor-omnicam .oc-left-body{overflow-y:auto}
      .majoor-omnicam .oc-left .scene-tree{height:var(--oc-outliner-h,220px);min-height:80px}
      /* ASSETS tab: kept as an extra safety cap alongside the new
         .oc-left-body scroll region above -- harmless belt-and-braces, not
         load-bearing for containment anymore. */
      .majoor-omnicam .oc-left .oc-asset-grid{max-height:var(--oc-assets-h,340px)}
      .majoor-omnicam .oc-left .oc-agent-plan-list{max-height:var(--oc-agent-h,220px);min-height:40px;overflow-y:auto;text-align:left;white-space:normal}
      .majoor-omnicam .oc-left .oc-agent-plan-list:empty{min-height:0;margin:0;padding:0}
      .majoor-omnicam .oc-body .viewport-wrap{border-radius:var(--oc-radius);overflow:hidden;box-shadow:none;border:1px solid var(--oc-line)}
      /* Fullscreen keeps the full DCC shell: Scene | Viewport | Inspector + deck. */
      .majoor-omnicam.oc-fullscreen .oc-lower{display:block}

      /* ---- viewport chrome ------------------------------------------ */
      .majoor-omnicam .vp-pills{position:absolute;top:9px;left:9px;z-index:8;display:flex;flex-wrap:wrap;gap:5px;max-width:calc(100% - 18px)}
      .majoor-omnicam .vp-quick-views{display:flex;flex:0 1 auto;flex-wrap:nowrap;gap:4px;max-width:100%;overflow-x:auto;scrollbar-width:none}
      .majoor-omnicam .vp-quick-views::-webkit-scrollbar{display:none}
      .majoor-omnicam .vp-pills .vp-pill-select{flex:0 1 auto;min-width:88px}
      /* Both groups only fit side by side on a very wide stage. Below that the
         overlay toggles take a second row, right of the tool rail, and whatever
         hangs under the bar moves down with them. */
      .majoor-omnicam .viewport-wrap{container-type:inline-size}
      @container (max-width:1500px){
        .majoor-omnicam.oc-director .vp-pills{flex-wrap:nowrap}
        .majoor-omnicam.oc-director .vp-corner{top:43px;max-width:calc(100% - 64px)}
        .majoor-omnicam.oc-director .vp-corner>.vp-pill-select{flex:0 1 auto;min-width:64px;max-width:190px}
        .majoor-omnicam.oc-director .vp-corner>:not(select){flex:none}
        .majoor-omnicam.oc-director:not([data-inline]) .vp-axis{top:80px}
        .majoor-omnicam.oc-director:not([data-inline]) .vp-camera-hud{top:80px}
        .majoor-omnicam.oc-director:not([data-inline]) .viewport-tally-banner{top:114px}
      }
      .majoor-omnicam .vp-pill{min-height:24px;padding:4px 11px;border-radius:999px;background:rgba(17,24,39,.94);border:1px solid var(--oc-line);color:var(--oc-text);font-size:11px}
      .majoor-omnicam .vp-pill-select{appearance:none;padding-right:20px;cursor:pointer}
      .majoor-omnicam .vp-pills .vp-pill:first-child{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:#fff}
      .majoor-omnicam .vp-corner{position:absolute;top:9px;right:9px;z-index:6;display:flex;align-items:center;gap:5px}
      .majoor-omnicam .vp-zoom{padding:4px 9px;border-radius:var(--oc-radius-sm);background:rgba(17,24,39,.94);border:1px solid var(--oc-line);color:var(--oc-text-dim);font:11px ui-monospace,SFMono-Regular,Menlo,monospace}
      .majoor-omnicam .vp-rail{position:absolute;top:52px;left:9px;z-index:6;display:flex;flex-direction:column;gap:3px;max-height:calc(100% - 82px);overflow-y:auto;scrollbar-width:none;padding:4px;border-radius:var(--oc-radius);background:rgba(17,24,39,.94);border:1px solid var(--oc-line)}
      .majoor-omnicam .vp-tool{display:grid;flex:none;place-items:center;width:26px;height:26px;padding:0;border-radius:6px;background:transparent;border:1px solid transparent;color:var(--oc-text-dim)}
      .majoor-omnicam .vp-tool:hover{background:var(--oc-panel-2);border-color:var(--oc-line);color:var(--oc-text)}
      .majoor-omnicam .vp-tool.active,.majoor-omnicam .vp-tool[aria-pressed="true"]{background:var(--oc-accent-soft) !important;border-color:var(--oc-accent) !important;color:#fff !important;box-shadow:none !important}
      .majoor-omnicam .vp-rail-divider{height:1px;margin:2px 3px;background:var(--oc-line)}
      /* Transform tools carry the gizmo's own colour coding, so the rail reads at
         a glance instead of being three identical grey squares. */
      .majoor-omnicam [data-transform-mode="translate"]{--tool-color:#4a8fe7}
      .majoor-omnicam [data-transform-mode="rotate"]{--tool-color:#46a758}
      .majoor-omnicam [data-transform-mode="scale"]{--tool-color:#e5a23c}
      .majoor-omnicam .vp-tool[data-transform-mode]{color:var(--tool-color)}
      .majoor-omnicam .vp-tool[data-transform-mode]:hover{border-color:var(--tool-color);color:var(--tool-color)}
      .majoor-omnicam .vp-tool[data-transform-mode].active,
      .majoor-omnicam .vp-tool[data-transform-mode][aria-pressed="true"]{
        background:color-mix(in srgb, var(--tool-color) 32%, transparent) !important;
        border-color:var(--tool-color) !important;color:#fff !important;
        box-shadow:0 0 0 1px color-mix(in srgb, var(--tool-color) 55%, transparent) !important}
      .majoor-omnicam .transform-tools [data-transform-mode]{color:var(--tool-color);border-color:color-mix(in srgb, var(--tool-color) 40%, var(--oc-line))}
      .majoor-omnicam .transform-tools [data-transform-mode].active{
        background:color-mix(in srgb, var(--tool-color) 30%, transparent) !important;
        border-color:var(--tool-color) !important;color:#fff !important}
      .majoor-omnicam .vp-axis{position:absolute;top:44px;right:9px;z-index:6;pointer-events:none;overflow:visible;border-radius:50%;background:rgba(11,16,24,.85);border:1px solid rgba(255,255,255,.08);box-shadow:0 4px 14px rgba(0,0,0,.45);filter:drop-shadow(0 1px 3px rgba(0,0,0,.65))}
      .majoor-omnicam .vp-hint{position:absolute;bottom:8px;left:50%;transform:translateX(-50%);z-index:5;color:var(--oc-text-faint);font-size:11px;white-space:nowrap;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.9)}
      .majoor-omnicam .vp-state{position:absolute;bottom:8px;left:9px;z-index:5;color:var(--oc-text-dim);font:10.5px ui-monospace,SFMono-Regular,Menlo,monospace;pointer-events:none}
      .majoor-omnicam .vp-state:empty{display:none}
      /* The legacy HUD anchored top-left, which is now the pills + rail corner.
         It moves to the right edge, clearing the zoom readout and the axis gizmo. */
      .majoor-omnicam .oc-body .hud{left:auto;right:9px;top:104px;max-width:52%;text-align:right}
      .majoor-omnicam .oc-body .viewport-tally-banner{top:44px}

      /* Tool rail space badge and snapping */
      .majoor-omnicam .vp-space-badge{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;font-size:12px;font-weight:800;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--oc-accent-text)}
      .majoor-omnicam .vp-tool.active .vp-space-badge{color:#fff}

      /* Camera HUD & OSD */
      .majoor-omnicam .vp-camera-hud{position:absolute;top:9px;left:50%;transform:translateX(-50%);z-index:6;display:flex;align-items:center;gap:7px;padding:3px 12px;border-radius:999px;background:rgba(17,24,39,.96);border:1px solid var(--oc-line);color:var(--oc-text);font-size:11px;box-shadow:0 4px 16px rgba(0,0,0,.45);pointer-events:auto}
      .majoor-omnicam .vp-camera-hud .hud-cam-lock{background:none;border:none;padding:0 2px;color:var(--oc-text-dim);cursor:pointer;display:inline-flex;align-items:center}
      .majoor-omnicam .vp-camera-hud .hud-cam-lock:hover{color:var(--oc-text)}
      .majoor-omnicam .vp-camera-hud .hud-cam-lock.locked{color:var(--oc-danger)}
      .majoor-omnicam .vp-camera-hud .hud-cam-name{font-weight:600;color:var(--oc-text)}
      .majoor-omnicam .vp-camera-hud .hud-cam-lens{font-weight:600;color:var(--oc-accent-hover)}
      .majoor-omnicam .vp-camera-hud .hud-cam-fov{color:var(--oc-text-dim)}
      .majoor-omnicam .vp-camera-hud .hud-cam-dist{color:var(--oc-text-dim);font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
      .majoor-omnicam .vp-camera-hud .hud-divider{color:var(--oc-text-faint);opacity:.5}
      .majoor-omnicam .vp-camera-hud .hud-roll-reset{background:var(--oc-danger-bg);border:1px solid var(--oc-danger-line);border-radius:999px;padding:1px 6px;color:var(--oc-danger-text);font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:3px}
      .majoor-omnicam .vp-camera-hud .hud-roll-reset:hover{background:rgba(237,107,115,.3)}

      /* Viewport Corner Overlays & Shading */
      .majoor-omnicam .vp-overlay-group{display:flex;align-items:center;gap:1px;padding:2px;border-radius:var(--oc-radius-sm);background:rgba(17,24,39,.94);border:1px solid var(--oc-line)}
      .majoor-omnicam .vp-overlay-btn{width:24px;height:24px;display:grid;place-items:center;border-radius:4px;border:none;background:transparent;color:var(--oc-text-dim);padding:0;cursor:pointer}
      .majoor-omnicam .vp-overlay-btn:hover{color:var(--oc-text);background:rgba(255,255,255,0.06)}
      .majoor-omnicam .vp-overlay-btn.active{color:var(--oc-accent);background:var(--oc-accent-soft)}
      .majoor-omnicam .vp-shading-select{font-size:11px;padding:3px 8px;border-radius:var(--oc-radius-sm);background:rgba(17,24,39,.94);border:1px solid var(--oc-line);color:var(--oc-text);cursor:pointer}

      /* Floating Mini-Transport in Fullscreen */
      .majoor-omnicam .vp-floating-transport{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);z-index:7;display:flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:rgba(11,16,24,.97);border:1px solid var(--oc-line);box-shadow:0 8px 24px rgba(0,0,0,.65)}
      .majoor-omnicam .vp-floating-transport .ft-btn{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:transparent;border:1px solid transparent;color:var(--oc-text-dim);cursor:pointer;padding:0}
      .majoor-omnicam .vp-floating-transport .ft-btn:hover{background:rgba(255,255,255,0.08);color:var(--oc-text)}
      .majoor-omnicam .vp-floating-transport .ft-play{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:#fff}
      .majoor-omnicam .vp-floating-transport .ft-time{font:11px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--oc-text);padding:0 4px}
      .majoor-omnicam .vp-floating-transport .ft-frame{font:11px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--oc-accent);padding:0 4px}

      /* ---- side panel ------------------------------------------------ */
      .majoor-omnicam .oc-side{position:static;width:var(--oc-side-w,280px);min-width:0;max-width:100%;height:100%;display:flex;flex-direction:column;gap:8px;background:transparent;border:0;padding:0;box-shadow:none;backdrop-filter:none}
      .majoor-omnicam .oc-side-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:3px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius);position:sticky;top:0;z-index:12}
      /* Selection-driven Inspector head: contextual title + the three secondary
         mode buttons, not a five-tab nav. */
      .majoor-omnicam .oc-inspector-head{display:flex;align-items:center;gap:4px}
      .majoor-omnicam .oc-inspector-title{flex:0 0 auto;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--oc-text);padding-left:4px}
      .majoor-omnicam .oc-inspector-head .oc-panel-spacer{flex:1 1 auto}
      .majoor-omnicam .oc-mode-btn{flex:0 0 auto;padding:4px 9px;border-radius:var(--oc-radius-sm);background:transparent;border:1px solid transparent;color:var(--oc-text-dim);font-size:11px;font-weight:550;cursor:pointer}
      .majoor-omnicam .oc-mode-btn:hover{color:var(--oc-text);background:var(--oc-hover)}
      .majoor-omnicam .oc-mode-btn.active,.majoor-omnicam .oc-mode-btn[aria-pressed="true"]{background:var(--oc-accent-soft);border-color:color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line));color:var(--oc-text)}
      .majoor-omnicam .oc-side-tabs .inspector-tab{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:5px 4px;border-radius:var(--oc-radius-sm);background:transparent;border:1px solid transparent;color:var(--oc-text-dim);font-size:11.5px;font-weight:550;cursor:pointer;transition:all .15s ease}
      .majoor-omnicam .oc-side-tabs .inspector-tab:hover{color:var(--oc-text);background:var(--oc-hover)}
      .majoor-omnicam .oc-side-tabs .inspector-tab.active{background:var(--oc-panel-2) !important;border-color:var(--oc-line) !important;color:var(--oc-text) !important;box-shadow:none !important}
      /* .oc-side already carries height:100% (below) inside a now-bounded
         .oc-body row, so this flex child's own min-height:0 is what clamps
         it -- no need for a max-height formula (the previous
         "calc(100vh - 360px)" measured the real browser window, which is
         wrong inside the workbench's 92vh modal). */
      .majoor-omnicam .oc-side-body{display:flex;flex-direction:column;gap:7px;flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding-right:4px;scroll-behavior:smooth}
      .majoor-omnicam .oc-outliner-add-bar{position:sticky;top:32px;z-index:9;background:var(--oc-bg);padding:2px 0}
      .majoor-omnicam .oc-add-menu{width:100%}
      .majoor-omnicam .oc-add-summary-btn{display:flex;align-items:center;gap:6px;width:100%;height:27px;padding:3px 8px;border-radius:var(--oc-radius-sm);background:var(--oc-panel-2);border:1px solid var(--oc-line);color:var(--oc-text);font-size:11.5px;font-weight:600;cursor:pointer;transition:all .15s ease}
      .majoor-omnicam .oc-add-summary-btn:hover,.majoor-omnicam .oc-add-menu[open] .oc-add-summary-btn{background:var(--oc-panel-2);border-color:var(--oc-line)}
      .majoor-omnicam .oc-add-menu-panel{width:210px;padding:5px 0;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:8px;box-shadow:0 12px 30px rgba(0,0,0,0.65);display:flex;flex-direction:column;gap:1px}
      .majoor-omnicam .oc-add-header{color:var(--oc-text-dim);font-size:11px;font-weight:600;padding:4px 12px 4px;user-select:none}
      .majoor-omnicam .oc-add-menu-item{display:flex;align-items:center;gap:10px;width:100%;padding:6px 12px;border:none;background:transparent;color:var(--oc-text);font-size:12.5px;font-weight:600;cursor:pointer;text-align:left;transition:background .12s ease;position:relative}
      .majoor-omnicam .oc-add-menu-item:hover{background:var(--oc-hover);color:var(--oc-text)}
      .majoor-omnicam .oc-add-svg{width:16px;height:16px;flex-shrink:0;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-add-menu-item:hover .oc-add-svg{color:var(--oc-text)}
      .majoor-omnicam .oc-submenu-arrow{margin-left:auto;font-size:9px;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-has-submenu{user-select:none}
      .majoor-omnicam .oc-add-submenu{position:absolute;left:calc(100% - 2px);top:-4px;min-width:165px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:8px;box-shadow:0 12px 30px rgba(0,0,0,0.7);display:none;flex-direction:column;gap:1px;padding:4px 0;z-index:70}
      .majoor-omnicam .oc-has-submenu:hover .oc-add-submenu,.majoor-omnicam .oc-has-submenu:focus-within .oc-add-submenu{display:flex}
      .majoor-omnicam .outliner-quick-bar{display:none}
      .majoor-omnicam .outliner-filter-chips{position:sticky;top:62px;z-index:9;background:var(--oc-bg);padding-bottom:3px;border-bottom:1px solid var(--oc-line-soft)}
      .majoor-omnicam .shot-key-nav{position:sticky;top:0;z-index:10;background:var(--oc-bg);padding:2px 0 4px;border-bottom:1px solid var(--oc-line-soft)}
      .majoor-omnicam .oc-search{flex:1;min-width:0;padding:4px 9px;border-radius:var(--oc-radius-sm);background:var(--oc-sunken);border-color:var(--oc-line)}
      /* .oc-search's flex:1 above is meant for a ROW toolbar (.oc-asset-toolbar:
         the search fills leftover WIDTH next to
         an icon button). The Outliner's search input, uniquely, is a direct
         child of .oc-left-body -- a COLUMN flex -- so the same flex:1 instead
         grows it to fill leftover COLUMN HEIGHT, ballooning it into a tall
         empty box (worse the less the Outliner list itself takes up, so it
         looked tied to resizing the list, but the list was never the cause).
         flex:0 0 auto hands its height back to its own content, like every
         other fixed-size row in that column. */
      .majoor-omnicam .oc-left-body>input.oc-search{flex:0 0 auto}
      /* Prevent hint/status paragraphs in column flex panels from ballooning in height */
      .majoor-omnicam .oc-asset-panel>p,
      .majoor-omnicam .oc-agent-panel>p{flex:0 0 auto !important;text-align:left;white-space:normal;overflow:visible;text-overflow:clip;margin:2px 0 4px}
      .majoor-omnicam .oc-agent-describe{display:block;flex:0 0 auto;width:100%;min-height:110px;max-height:260px;resize:vertical;overflow-y:auto;font:inherit;font-size:11.5px;line-height:1.45;padding:8px 10px;border-radius:var(--oc-radius-sm);background:var(--oc-sunken);border:1px solid var(--oc-line);color:var(--oc-text);box-sizing:border-box}
      .majoor-omnicam .oc-agent-live{flex:0 0 auto;max-height:120px;margin:4px 0;padding:8px 10px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:11px;line-height:1.45;border-radius:var(--oc-radius-sm);background:var(--oc-sunken);color:var(--oc-text-secondary,var(--oc-text))}
      .majoor-omnicam .oc-agent-live[hidden]{display:none}
      .majoor-omnicam .oc-agent-panel .oc-asset-foot{margin-top:auto;padding-top:8px;border-top:1px solid var(--oc-line-soft);display:flex;gap:6px}
      .majoor-omnicam .oc-agent-panel .oc-asset-foot .oc-btn{flex:1;text-align:center;justify-content:center;min-height:28px;font-size:11px}
      .majoor-omnicam .oc-asset-thumb{width:100%;min-height:76px;aspect-ratio:1;object-fit:cover;border-radius:4px;background:var(--oc-sunken);display:flex;align-items:center;justify-content:center}
      .majoor-omnicam .oc-asset-card{position:relative;display:flex;flex-direction:column;gap:4px;padding:6px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:6px;cursor:pointer;text-align:left}
      .majoor-omnicam .oc-asset-card:hover{border-color:var(--oc-text-faint)}
      .majoor-omnicam .oc-asset-card.selected{border-color:var(--oc-accent);box-shadow:0 0 0 1px var(--oc-accent)}
      .majoor-omnicam .oc-asset-name{font-size:11px;font-weight:600;color:var(--oc-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
      .majoor-omnicam .oc-asset-kind-tag{font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-asset-badge{position:absolute;top:6px;right:6px;font-size:10px;font-weight:700;letter-spacing:.05em;padding:1px 4px;background:var(--oc-ok-bg);border:1px solid var(--oc-ok-line);border-radius:3px;color:var(--oc-ok-text);z-index:2}
      .majoor-omnicam .oc-asset-kinds{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}
      .majoor-omnicam .oc-asset-card.missing{opacity:.75;border-style:dashed}
      .majoor-omnicam .oc-asset-cleanup{flex:0 0 auto;min-height:26px;font-size:11px}
      .majoor-omnicam .oc-asset-details{flex:0 0 auto;padding-top:4px}
      .majoor-omnicam .oc-asset-details:empty{display:none}
      .majoor-omnicam .oc-asset-title{font-size:12px;color:var(--oc-text)}
      .majoor-omnicam .oc-asset-facts{margin:2px 0 0;font-size:11px;line-height:1.4;white-space:normal;text-align:left}
      .majoor-omnicam .oc-asset-edit{display:flex;align-items:center;gap:5px}
      .majoor-omnicam .oc-asset-edit input{flex:1 1 auto;min-width:0;height:26px}
      .majoor-omnicam .oc-asset-edit select{flex:0 1 auto;min-width:0;height:26px}
      .majoor-omnicam .oc-asset-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:4px;margin-top:auto}
      .majoor-omnicam .oc-asset-foot .oc-btn{font-size:11px;padding:4px 10px;min-height:26px}
      .majoor-omnicam .oc-card{display:flex;flex-direction:column;gap:6px;padding:9px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius)}
      .majoor-omnicam .oc-card-title{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:var(--oc-text)}
      .majoor-omnicam .oc-card-title input[type=color]{margin-left:auto;width:28px;height:22px;padding:0;background:transparent;cursor:pointer}
      .majoor-omnicam .oc-section{margin-top:3px;color:var(--oc-text-faint);font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase}
      .majoor-omnicam .oc-field-row{display:flex;align-items:center;gap:6px}
      .majoor-omnicam .oc-field-row:has(>[data-role=key-op-scope]){flex-wrap:wrap}
      .majoor-omnicam .oc-field-row>[data-role=key-op-scope]{flex:1 1 60%;min-width:110px}
      .majoor-omnicam .oc-field-label{flex:0 0 88px;color:var(--oc-text-dim);font-size:11px}
      .majoor-omnicam .oc-field-row>input,.majoor-omnicam .oc-field-row>select{flex:1;min-width:0;background:var(--oc-sunken);border-color:var(--oc-line);padding:3px 7px}
      .majoor-omnicam .oc-field-row>input[type=color]{flex:0 0 26px;padding:0;background:transparent}
      .majoor-omnicam .oc-unit{flex:none;color:var(--oc-text-faint);font-size:11px;width:16px}
      /* Three numbers do not fit beside a label in the side panel: label and
         reset keep the first line, X / Y / Z share the whole second one. */
      .majoor-omnicam .oc-vec-row{display:flex;flex-wrap:wrap;align-items:center;gap:3px 4px}
      .majoor-omnicam .oc-vec-row .oc-field-label{flex:1 1 calc(100% - 48px);min-width:0}
      .majoor-omnicam .oc-vec-row .oc-axis-reset{order:1}
      .majoor-omnicam .oc-vec-row .oc-axis{order:2;flex:1 1 28%}
      .majoor-omnicam .oc-axis{flex:1;min-width:0;display:flex;align-items:center;gap:3px;padding:2px 5px;border-radius:6px;background:var(--oc-sunken);border:1px solid var(--oc-line);font-size:11px;color:var(--oc-text-faint)}
      .majoor-omnicam .oc-axis{min-height:24px}
      .majoor-omnicam .oc-axis input{width:100%;min-width:0;min-height:24px;padding:4px 2px;background:transparent;border:0;color:var(--oc-text);font-size:11px}
      .majoor-omnicam .oc-axis-tag{flex:0 0 auto;font-size:10px;font-weight:700;cursor:ew-resize;user-select:none;padding:0 2px}
      .majoor-omnicam .oc-axis.x .oc-axis-tag{color:color-mix(in srgb,var(--oc-axis-x) 50%,var(--oc-text))}
      .majoor-omnicam .oc-axis.y .oc-axis-tag{color:color-mix(in srgb,var(--oc-axis-y) 25%,var(--oc-text))}
      .majoor-omnicam .oc-axis.z .oc-axis-tag{color:color-mix(in srgb,var(--oc-axis-z) 50%,var(--oc-text))}
      .majoor-omnicam .oc-axis.scrubbing{border-color:var(--oc-accent)!important;background:var(--oc-accent-soft)!important}
      .majoor-omnicam .oc-axis-reset{flex:0 0 24px;height:24px;padding:0;border:1px solid var(--oc-line);border-radius:4px;background:var(--oc-sunken);color:var(--oc-text-faint);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .15s ease}
      .majoor-omnicam .oc-axis-reset:hover{color:var(--oc-text);border-color:var(--oc-text-dim);background:var(--oc-hover)}
      .majoor-omnicam .outliner-filter-chips{display:flex;gap:3px;padding:2px 0;margin:3px 0}
      .majoor-omnicam .outliner-filter-chips .oc-chip{flex:1;min-height:24px;padding:2px 4px;font-size:11px;border-radius:4px;border:1px solid var(--oc-line);background:var(--oc-sunken);color:var(--oc-text-dim);cursor:pointer;text-align:center}
      .majoor-omnicam .outliner-filter-chips .oc-chip:hover{color:var(--oc-text);border-color:var(--oc-accent)}
      .majoor-omnicam .outliner-filter-chips .oc-chip.active{background:var(--oc-accent-solid);color:#fff;border-color:var(--oc-accent);font-weight:600}
      .majoor-omnicam .oc-chip-group{display:flex;gap:3px;flex:1}
      .majoor-omnicam .oc-chip-group .oc-chip-btn{flex:1;min-height:24px;padding:2px 4px;font-size:11px;border-radius:4px;border:1px solid var(--oc-line);background:var(--oc-sunken);color:var(--oc-text-dim);cursor:pointer;text-align:center}
      .majoor-omnicam .oc-chip-group .oc-chip-btn:hover{color:var(--oc-text);border-color:var(--oc-accent)}
      .majoor-omnicam .oc-batch-toolbar{display:flex;align-items:center;justify-content:space-between;padding:4px 8px;margin:3px 6px;background:var(--oc-accent-soft);border:1px solid color-mix(in srgb,var(--oc-accent) 40%,transparent);border-radius:6px;gap:6px}
      .majoor-omnicam .oc-batch-badge{font-size:11px;font-weight:600;color:var(--oc-text);background:color-mix(in srgb,var(--oc-accent) 35%,transparent);padding:2px 6px;border-radius:4px}
      .majoor-omnicam .oc-batch-actions{display:flex;align-items:center;gap:3px}
      .majoor-omnicam .oc-batch-actions .icon-button{width:24px;height:24px;font-size:11px}
      .majoor-omnicam .oc-batch-actions .icon-button.danger:hover{color:var(--oc-danger)}
      .majoor-omnicam .scene-section-header{display:flex;align-items:center;gap:6px;padding:4px 6px;cursor:pointer;user-select:none;font-size:11px;font-weight:700;color:var(--oc-text-dim);text-transform:uppercase;letter-spacing:.05em;margin-top:4px;border-radius:3px}
      .majoor-omnicam .scene-section-header:hover{background:var(--oc-hover);color:var(--oc-text)}
      .majoor-omnicam .scene-section-title{flex:0 0 auto}
      .majoor-omnicam .scene-section-count{font-size:11px;color:var(--oc-text-faint);font-weight:400}
      .majoor-omnicam .scene-item.scene-item-child{position:relative}
      .majoor-omnicam .scene-item.scene-item-child::before{content:"";position:absolute;left:8px;top:0;bottom:0;width:1px;background:var(--oc-line);opacity:.5}
      .majoor-omnicam .key-tangent-btn{font-size:11px;padding:2px 7px;border-radius:4px;border:1px solid var(--oc-line);background:var(--oc-sunken);color:var(--oc-text-dim);cursor:pointer;transition:all .15s ease}
      .majoor-omnicam .key-tangent-btn:hover{border-color:var(--oc-accent);color:var(--oc-text)}
      .majoor-omnicam .key-tangent-btn.active{background:var(--oc-accent);border-color:var(--oc-accent-hover);color:#fff;font-weight:700;box-shadow:none}
      .majoor-omnicam .oc-quick-camera>summary,.majoor-omnicam .oc-more>summary{min-height:24px;line-height:24px;cursor:pointer}
      .majoor-omnicam .oc-lens-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:3px}
      .majoor-omnicam .oc-lens-presets button{min-height:24px;padding:3px 2px;font-size:11px;background:var(--oc-sunken);border-color:var(--oc-line);color:var(--oc-text-dim)}
      .majoor-omnicam .oc-slider-row input[type=range]{flex:1;min-width:0;height:22px;accent-color:var(--oc-accent);padding:0;background:transparent;border:0;cursor:pointer}
      .majoor-omnicam .oc-slider-value{flex:0 0 38px;text-align:right;color:var(--oc-text-dim);font:11px ui-monospace,SFMono-Regular,Menlo,monospace}
      .majoor-omnicam .oc-card-actions{display:flex;gap:5px;margin-top:3px}
      .majoor-omnicam .oc-card-actions>button{flex:1;padding:5px 8px;font-size:11px}
      .majoor-omnicam .oc-card-actions>button.primary{background:var(--oc-accent-solid);border-color:var(--oc-accent-solid);color:var(--oc-accent-ink);box-shadow:none}
      .majoor-omnicam .oc-card-actions>button.primary:hover{background:var(--oc-accent-hover);border-color:var(--oc-accent-hover)}
      .majoor-omnicam .oc-key-actions>button{flex:0 0 auto}
      .majoor-omnicam .oc-side .key-interp-buttons{display:flex;flex-wrap:wrap;gap:3px}
      .majoor-omnicam .oc-side .key-interp-btn{min-height:24px;padding:3px 8px;font-size:11px}
      .majoor-omnicam .oc-more{padding:7px 9px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius)}
      .majoor-omnicam .oc-more>summary{cursor:pointer;color:var(--oc-text-dim);font-size:11px;font-weight:600}
      .majoor-omnicam .oc-more[open]>summary{margin-bottom:6px}
      .majoor-omnicam .oc-more .oc-field-row{margin-top:4px}

      /* ---- camera health --------------------------------------------- */
      /* One traffic-light palette, shared by the panel rows, the zone list and
         the timeline bands, so the same colour always means the same verdict. */
      .majoor-omnicam .oc-health{--oc-health-ok:var(--oc-ok);--oc-health-warn:var(--oc-warn);--oc-health-over:var(--oc-danger)}
      .majoor-omnicam .oc-health-badge{margin-left:auto;padding:2px 7px;border-radius:9px;background:var(--oc-sunken);color:var(--oc-text-dim);font-size:11px;font-weight:600;letter-spacing:.02em}
      .majoor-omnicam .oc-health-badge.ok{background:var(--oc-ok-bg);color:var(--oc-ok-text)}
      .majoor-omnicam .oc-health-badge.warn{background:var(--oc-warn-bg);color:var(--oc-warn-text)}
      .majoor-omnicam .oc-health-badge.over{background:var(--oc-danger-bg);color:var(--oc-danger-text)}
      .majoor-omnicam .oc-health-score-badge{font:10px ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;padding:2px 6px;border-radius:9px}
      .majoor-omnicam .oc-health-score-badge.grade-a{background:var(--oc-ok-bg);color:var(--oc-ok-text);border:1px solid var(--oc-ok-line)}
      .majoor-omnicam .oc-health-score-badge.grade-b{background:var(--oc-accent-soft);color:var(--oc-accent-hover);border:1px solid var(--oc-accent)}
      .majoor-omnicam .oc-health-score-badge.grade-c{background:var(--oc-warn-bg);color:var(--oc-warn-text);border:1px solid var(--oc-warn-line)}
      .majoor-omnicam .oc-health-score-badge.grade-d{background:var(--oc-danger-bg);color:var(--oc-danger-text);border:1px solid var(--oc-danger-line)}
      .majoor-omnicam .oc-health-metrics{display:flex;flex-direction:column;gap:3px;margin-top:5px}
      .majoor-omnicam .oc-health-metric{display:flex;flex-direction:column;gap:3px;padding:4px 6px;border-radius:4px;background:var(--oc-sunken);font-size:11px}
      .majoor-omnicam .oc-health-metric-row{display:flex;align-items:center;gap:6px;width:100%}
      .majoor-omnicam .oc-health-metric-name{flex:1;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-health-metric-value{font:10.5px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--oc-text)}
      .majoor-omnicam .oc-health-bar-track{width:100%;height:3px;background:var(--oc-hover);border-radius:2px;overflow:hidden}
      .majoor-omnicam .oc-health-bar-fill{height:100%;border-radius:2px;transition:width .2s ease}
      .majoor-omnicam .oc-health-dot{flex:0 0 7px;width:7px;height:7px;border-radius:50%;background:var(--oc-health-ok)}
      .majoor-omnicam [data-grade=warn] .oc-health-dot{background:var(--oc-health-warn)}
      .majoor-omnicam [data-grade=over] .oc-health-dot{background:var(--oc-health-over)}
      .majoor-omnicam .oc-health-zones{display:flex;flex-direction:column;gap:2px}
      .majoor-omnicam .oc-health-zone-row{display:flex;align-items:center;gap:4px;width:100%}
      .majoor-omnicam .oc-health-zone{flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:3px 5px;background:var(--oc-sunken);border:1px solid transparent;border-radius:4px;color:var(--oc-text);font-size:11px;text-align:left;cursor:pointer}
      .majoor-omnicam .oc-health-zone:hover{border-color:var(--oc-line)}
      .majoor-omnicam .oc-health-zone-range{flex:0 0 auto;font:10.5px ui-monospace,SFMono-Regular,Menlo,monospace}
      .majoor-omnicam .oc-health-zone-reason{flex:1;overflow:hidden;color:var(--oc-text-dim);text-overflow:ellipsis;white-space:nowrap}
      .majoor-omnicam .oc-zone-smooth-btn{opacity:.7}
      .majoor-omnicam .oc-zone-smooth-btn:hover{opacity:1;color:var(--oc-accent)}
      .majoor-omnicam .oc-health-empty{padding:6px 5px;color:var(--oc-text-dim);font-size:11px}
      .majoor-omnicam .oc-health-note{margin:6px 0 0;color:var(--oc-text-dim);font-size:11px;line-height:1.45}
      /* Bands sit behind the keyframe diamonds and must never eat their clicks. */
      .majoor-omnicam .oc-health-band{position:absolute;z-index:1;top:0;bottom:0;pointer-events:none}
      .majoor-omnicam .oc-health-band[data-grade=warn]{background:var(--oc-warn-bg);border-top:2px solid var(--oc-warn)}
      .majoor-omnicam .oc-health-band[data-grade=over]{background:var(--oc-danger-bg);border-top:2px solid var(--oc-danger)}

      /* ---- footer ---------------------------------------------------- */
      .majoor-omnicam .oc-footer{display:flex;align-items:center;gap:9px;padding:8px 12px;background:var(--oc-panel);border-top:1px solid var(--oc-line)}
      .majoor-omnicam .oc-footer .oc-help{flex:0 1 auto;padding:0;background:transparent}
      .majoor-omnicam .oc-footer .oc-help>summary{min-height:24px;line-height:24px;color:var(--oc-text-dim);font-size:11.5px}
      .majoor-omnicam .oc-help-body{position:absolute;z-index:40;max-width:520px;margin-top:7px;padding:10px 12px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:var(--oc-radius);box-shadow:0 16px 34px rgba(0,0,0,.62)}
      .majoor-omnicam label.oc-disabled{opacity:.45;cursor:not-allowed}

      /* ---- preferences modal ------------------------------------------ */
      .majoor-omnicam .oc-modal-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.82);z-index:900;display:flex;align-items:center;justify-content:center;padding:16px}
      .majoor-omnicam .oc-pref-dialog{width:560px;max-width:100%;max-height:85vh;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius);box-shadow:0 24px 64px rgba(0,0,0,.75);display:flex;flex-direction:column;overflow:hidden;outline:none}
      .majoor-omnicam .oc-pref-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--oc-line);background:var(--oc-panel-2)}
      .majoor-omnicam .oc-pref-title{font-size:13.5px;font-weight:650;color:var(--oc-text);display:flex;align-items:center;gap:8px}
      .majoor-omnicam .oc-pref-tabs{display:flex;gap:4px;padding:8px 16px;background:var(--oc-sunken);border-bottom:1px solid var(--oc-line);overflow-x:auto}
      .majoor-omnicam .oc-pref-tab{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:var(--oc-radius-sm);background:transparent;border:1px solid transparent;color:var(--oc-text-dim);font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .15s ease}
      .majoor-omnicam .oc-pref-tab:hover{color:var(--oc-text);background:var(--oc-hover)}
      .majoor-omnicam .oc-pref-tab.active{background:var(--oc-panel-2);border-color:var(--oc-line);color:var(--oc-text)}
      .majoor-omnicam .oc-pref-content{flex:1;min-height:0;overflow-y:auto;padding:14px 18px}
      .majoor-omnicam .oc-pref-pane{display:none;flex-direction:column;gap:10px}
      .majoor-omnicam .oc-pref-pane.active{display:flex}
      .majoor-omnicam .oc-pref-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 10px;border-radius:var(--oc-radius-sm);background:var(--oc-panel-2);border:1px solid var(--oc-line-soft)}
      .majoor-omnicam .oc-pref-row:hover{border-color:var(--oc-line)}
      .majoor-omnicam .oc-pref-label{font-size:12px;color:var(--oc-text);flex:1;user-select:none;cursor:pointer}
      .majoor-omnicam .oc-pref-slider-group{display:flex;align-items:center;gap:8px;width:180px}
      .majoor-omnicam .oc-pref-slider-group input[type=range]{flex:1;accent-color:var(--oc-accent)}
      .majoor-omnicam .oc-pref-val{font:11px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--oc-text-dim);min-width:32px;text-align:right}
      .majoor-omnicam .oc-pref-row select{width:180px;padding:4px 8px;border-radius:var(--oc-radius-sm);background:var(--oc-sunken);border:1px solid var(--oc-line);color:var(--oc-text);font-size:11.5px}
      .majoor-omnicam .oc-pref-footer{display:flex;align-items:center;gap:10px;padding:12px 16px;border-top:1px solid var(--oc-line);background:var(--oc-panel-2)}
      .majoor-omnicam .oc-pref-spacer{flex:1}
`, yd = `
      .majoor-omnicam .menu-section{display:flex;flex-direction:column;gap:5px}
      .majoor-omnicam[data-density="basic"] [data-density-min="animation"],
      .majoor-omnicam[data-density="basic"] [data-density-min="advanced"],
      .majoor-omnicam[data-density="animation"] [data-density-min="advanced"]{display:none !important}
`, xd = `
      .majoor-omnicam .oc-drawer-toggle{display:none !important}

      @container (max-width:1120px){
        .majoor-omnicam .top{flex-wrap:wrap !important;align-content:flex-start}
        .majoor-omnicam .oc-body{grid-template-columns:minmax(0,1fr) 9px var(--oc-side-w,280px);position:relative}
        .majoor-omnicam .oc-left,.majoor-omnicam .oc-left-resize{
          position:absolute;z-index:40;top:0;left:0;bottom:0;width:min(300px,80%);
          box-shadow:0 12px 40px rgba(0,0,0,.6);transform:translateX(-104%);
          transition:transform .18s ease;pointer-events:none;opacity:0;
          overflow:hidden;
        }
        /* the drawer is a bounded box (top:0;bottom:0 of the relative oc-body)
           -- let the ASSETS grid and AGENT plan list flex to fill it and
           scroll, no arbitrary cap */
        .majoor-omnicam .oc-left .oc-asset-grid,
        .majoor-omnicam .oc-left .oc-agent-plan-list{max-height:none}
        .majoor-omnicam .oc-left .oc-asset-panel,
        .majoor-omnicam .oc-left>.oc-left-body{min-height:0}
        .majoor-omnicam .oc-left-resize{display:none}
        .majoor-omnicam.oc-scene-open .oc-left{transform:none;pointer-events:auto;opacity:1}
        .majoor-omnicam .oc-drawer-toggle[data-act="toggle-scene-panel"]{display:inline-grid !important}
      }

      @container (max-width:760px){
        .majoor-omnicam .oc-body{display:block;position:relative}
        .majoor-omnicam .oc-side,.majoor-omnicam .oc-side-resize{
          position:absolute;z-index:40;top:0;right:0;bottom:0;width:min(320px,86%);
          background:var(--oc-panel);box-shadow:0 12px 40px rgba(0,0,0,.6);
          transform:translateX(104%);transition:transform .18s ease;
          pointer-events:none;opacity:0;padding:8px;overflow-y:auto;
        }
        .majoor-omnicam .oc-side-resize{display:none}
        .majoor-omnicam.oc-inspector-open .oc-side{transform:none;pointer-events:auto;opacity:1}
        .majoor-omnicam .oc-drawer-toggle[data-act="toggle-inspector-panel"]{display:inline-grid !important}
        .majoor-omnicam .oc-stage{padding:0}
      }
`, q = '.majoor-omnicam.oc-director[data-inline="true"]', wd = `
      .majoor-omnicam .oc-inline-bar{display:none}
      ${q}>.oc-header,${q}>.top,${q}>.oc-footer,
      ${q} .oc-left,${q} .oc-side,${q} .oc-left-resize,${q} .oc-side-resize,
      ${q} .camera-view-row,${q} .oc-lower>.oc-resize-h,
      ${q} .oc-graph-head,${q} .oc-graph-toolbar,${q} .oc-graph-resize,${q} .oc-graph-legend,
      ${q} .oc-dope-labels,${q} .oc-dope-rows,${q} .motion-timeline,${q} .curve-canvas,${q} .oc-gsequence,
      ${q} .motion-tools,${q} .vp-floating-transport,${q} .vp-hint,${q} .viewport-quick-bar,${q} .viewport-inspector,
      ${q} .vp-corner,${q} [data-role=view-mode],
      ${q} .vp-tool[data-transform-mode=scale],${q} .vp-tool[data-act=toggle-gizmo-space],
      ${q} .vp-tool[data-act=toggle-spatial-snap],${q} .vp-tool[data-select-mode],${q} .vp-tool[data-act=toggle-inspector],
      ${q} .vp-rail-divider,
      ${q} [data-act=key-first],${q} [data-act=key-last],${q} [data-act=loop],${q} .oc-fps{display:none !important}
      ${q}{border-radius:8px}
      ${q}>.oc-body{display:flex;padding:0;gap:0}
      ${q} .oc-stage{flex:1 1 auto;min-width:0;min-height:0;padding:0}
      ${q} .viewport-wrap{min-height:0}
      ${q}>.oc-dock{flex:0 0 auto;max-height:none;overflow:visible}
      ${q} .oc-lower{display:block;padding:0 6px 6px}
      ${q} .oc-timeline{border:none}
      ${q} .oc-transport{gap:6px;padding:4px 0;min-height:0}
      ${q} .oc-graph-body{display:block;padding:0}
      ${q} .oc-dope-stage{height:auto;min-height:0;overflow:visible}
      ${q} .oc-dope{--oc-ruler-h:20px;--oc-dope-row-h:22px;--oc-dope-gap:2px}
      ${q} .oc-dope-body{grid-template-columns:minmax(0,1fr);padding:2px 0}
      ${q} .oc-inline-bar{display:flex;position:absolute;z-index:6;left:50%;bottom:8px;transform:translateX(-50%);align-items:center;gap:6px;max-width:calc(100% - 16px);padding:4px 6px;border-radius:8px;background:rgba(10,12,16,.82);border:1px solid var(--oc-line)}
      ${q} .oc-inline-bar select{max-width:150px;font-size:11px}
      ${q} .oc-inline-bar label{display:inline-flex;align-items:center;gap:5px;white-space:nowrap;font-size:11px;color:var(--oc-text)}
      ${q} .oc-inline-angles{position:relative}
      ${q} .oc-inline-angles>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:6px;border:1px solid var(--oc-line);font-size:11px}
      ${q} .oc-inline-angles>summary::-webkit-details-marker{display:none}
      ${q} .oc-inline-angle-grid{position:absolute;bottom:calc(100% + 6px);left:0;display:grid;grid-template-columns:repeat(2,minmax(84px,1fr));gap:4px;padding:6px;border-radius:8px;background:var(--oc-panel);border:1px solid var(--oc-line);box-shadow:0 8px 24px rgba(0,0,0,.45)}
      ${q} .oc-inline-angle-grid>button{font-size:11px;padding:4px 6px;white-space:nowrap}
      ${q} .oc-transport{flex-wrap:nowrap}
      /* Narrow hosts (App Mode's side panel, a slim node): one row of view
         pills and one transport row. */
      @container (max-width:520px){
        ${q} .vp-view[data-view=front],${q} .vp-view[data-view=right],${q} .vp-view[data-view=iso],
        ${q} .oc-timecode,${q} [data-act=previous-frame],${q} [data-act=next-frame]{display:none !important}
        ${q} .oc-inline-bar select{max-width:110px}
        ${q} .oc-inline-bar{left:auto;right:6px;transform:none;max-width:calc(100% - 52px)}
        ${q} .oc-transport{gap:3px}
        ${q} .oc-transport .timeline-group{gap:2px}
      }
      ${q} .oc-frame-counter{white-space:nowrap}
`, kd = `
      .majoor-omnicam{font:12px/1.35 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:var(--fg-color,var(--oc-text));background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:10px;overflow:visible;user-select:none;container-type:inline-size}
      .majoor-omnicam *{box-sizing:border-box}
      .majoor-omnicam *::-webkit-scrollbar{width:6px;height:6px}
      .majoor-omnicam *::-webkit-scrollbar-track{background:transparent;border-radius:3px}
      .majoor-omnicam *::-webkit-scrollbar-thumb{background:var(--oc-scroll-thumb);border-radius:3px}
      .majoor-omnicam *::-webkit-scrollbar-thumb:hover{background:var(--oc-text-dim)}
      .majoor-omnicam .top{position:relative;z-index:10;display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;gap:8px;align-items:center;min-height:38px;padding:4px 8px;background:var(--oc-panel);border-bottom:1px solid var(--oc-line)}
      .majoor-omnicam .top > *{flex-shrink:0}
      .majoor-omnicam button,.majoor-omnicam select,.majoor-omnicam input{font:inherit;color:var(--oc-text-dim);background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:6px;padding:4px 8px;transition:background .15s ease,border-color .15s ease,color .15s ease,box-shadow .15s ease}
      .majoor-omnicam button{display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
      .majoor-omnicam select,.majoor-omnicam input{display:inline-block;vertical-align:middle}
      .majoor-omnicam [hidden],.majoor-omnicam input[hidden],.majoor-omnicam input[type="file"]{display:none !important}
      .majoor-omnicam select,.majoor-omnicam select option,.majoor-omnicam select optgroup{background-color:var(--oc-panel-2) !important;color:var(--oc-text) !important}
      .majoor-omnicam select:focus{border-color:var(--oc-accent);box-shadow:0 0 0 1px var(--oc-accent)}
      .majoor-omnicam select option:hover,.majoor-omnicam select option:focus,.majoor-omnicam select option:checked{background-color:var(--oc-accent-soft) !important;color:var(--oc-text) !important}
      .majoor-omnicam button:hover{background:var(--oc-panel-2);border-color:var(--oc-line);color:var(--oc-text)}
      .majoor-omnicam button:active{background:var(--oc-sunken);border-color:var(--oc-line)}
      .majoor-omnicam button.primary{background:var(--oc-ok-bg);border-color:var(--oc-ok-line);color:var(--oc-ok-text);box-shadow:none}
      .majoor-omnicam button.primary:hover{background:var(--oc-ok-line);border-color:var(--oc-ok);color:var(--oc-bright-ink);box-shadow:none}
      .majoor-omnicam button.active,.majoor-omnicam button[aria-pressed="true"],.majoor-omnicam .icon-button.active,.majoor-omnicam .icon-button[aria-pressed="true"]{background:var(--oc-accent-soft) !important;border-color:color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line)) !important;color:var(--oc-text) !important;box-shadow:none !important}
      .majoor-omnicam .icon-button{display:inline-grid !important;place-items:center !important;width:28px !important;height:28px !important;min-width:28px !important;padding:0 !important;cursor:pointer;color:var(--oc-text-dim)}
      .majoor-omnicam .icon-button .pi{font-size:13px;line-height:1;display:block;margin:0 auto}
      .majoor-omnicam .icon-button:hover{color:var(--oc-text);border-color:var(--oc-line)}
      
      /* Button Specific Active Themes */
      .majoor-omnicam [data-act="play"]{color:var(--oc-ok);border-color:var(--oc-ok-line)}
      .majoor-omnicam [data-act="play"]:hover{border-color:var(--oc-ok);color:var(--oc-ok-text)}
      .majoor-omnicam [data-act="play"].playing,.majoor-omnicam [data-act="play"].active{background:var(--oc-ok-bg) !important;border-color:var(--oc-ok-line) !important;color:var(--oc-ok-text) !important;box-shadow:none !important}

      .majoor-omnicam [data-act="auto-key"]{color:var(--oc-text-faint)}
      .majoor-omnicam [data-act="auto-key"].active,.majoor-omnicam [data-act="auto-key"][aria-pressed="true"]{background:var(--oc-danger-bg) !important;border-color:var(--oc-danger) !important;color:var(--oc-danger-text) !important;box-shadow:none !important}

      .majoor-omnicam [data-act="toggle-snap"].active,.majoor-omnicam [data-act="toggle-snap"][aria-pressed="true"]{background:var(--oc-warn-bg) !important;border-color:var(--oc-warn-line) !important;color:var(--oc-warn-text) !important;box-shadow:none !important}
      .majoor-omnicam [data-act="loop"].active,.majoor-omnicam [data-act="loop"][aria-pressed="true"]{background:var(--oc-accent-soft) !important;border-color:color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line)) !important;color:var(--oc-text) !important;box-shadow:none !important}
      .majoor-omnicam [data-act="toggle-camera-view"].active,.majoor-omnicam [data-act="toggle-inspector"].active{background:var(--oc-accent-soft) !important;border-color:color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line)) !important;color:var(--oc-text) !important;box-shadow:none !important}
      .majoor-omnicam [data-select-mode].active,.majoor-omnicam [data-select-mode][aria-pressed="true"]{background:var(--oc-accent-soft) !important;border-color:color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line)) !important;color:var(--oc-text) !important;box-shadow:none !important}
      .majoor-omnicam [data-transform-mode].active,.majoor-omnicam [data-transform-mode][aria-pressed="true"]{background:var(--oc-accent-soft) !important;border-color:color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line)) !important;color:var(--oc-text) !important;box-shadow:none !important}
      
      .majoor-omnicam .toolbar-menu{position:relative}.majoor-omnicam .toolbar-menu>summary{display:flex;align-items:center;gap:6px;min-height:28px;padding:4px 9px;border:1px solid transparent;border-radius:6px;cursor:pointer;white-space:nowrap;list-style:none}.majoor-omnicam .toolbar-menu>summary::-webkit-details-marker{display:none}.majoor-omnicam .toolbar-menu[open]>summary,.majoor-omnicam .toolbar-menu>summary:hover{background:var(--oc-panel-2);border-color:var(--oc-line)}
      .majoor-omnicam .menu-panel{position:absolute;z-index:50;top:calc(100% + 5px);left:0;display:flex;flex-direction:column;gap:5px;width:240px;padding:8px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:8px;box-shadow:0 10px 24px #000c}.majoor-omnicam .menu-panel.right{right:0;left:auto}.majoor-omnicam .menu-panel button{display:flex;align-items:center;gap:7px;text-align:left}.majoor-omnicam .menu-panel label{display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--oc-text-dim)}.majoor-omnicam .menu-panel label>select,.majoor-omnicam .menu-panel label>input[type=number]{width:126px}.majoor-omnicam .menu-panel label>input[type=checkbox]{width:auto}.majoor-omnicam .menu-title{color:var(--oc-text-faint);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.majoor-omnicam .menu-divider{height:1px;margin:4px 0;background:var(--oc-line)}.majoor-omnicam .camera-menu-list{display:flex;max-height:180px;flex-direction:column;gap:4px;overflow-y:auto}.majoor-omnicam .camera-menu-list button.selected{border-color:var(--oc-warn-line);color:var(--oc-warn)}
      
      /* Viewport Wrapper & Prominent Highlights */
      /* No forced aspect-ratio: the true output framing is already drawn at
         render time (viewport/resolution-gate.js's drawResolutionGate/
         gateAspect letterboxes the canvas to the real output ratio
         regardless of the container's shape), so the wrap is free to fill
         whatever space .oc-stage's bounded layout gives it. */
      .majoor-omnicam .viewport-wrap{position:relative;width:100%;height:100%;min-height:280px;background:var(--oc-sunken);touch-action:none;overscroll-behavior:contain;pointer-events:auto;outline:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.06);transition:box-shadow .15s ease}
      .majoor-omnicam .viewport-wrap.auto-key{box-shadow:inset 0 0 0 2px var(--oc-danger)}
      .majoor-omnicam .viewport-wrap.edit-mode{box-shadow:inset 0 0 0 2px var(--oc-accent) !important}
      
      /* Prominent Tally / Live Recording Status Banner */
      .majoor-omnicam .viewport-tally-banner{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:8;display:inline-flex;align-items:center;gap:7px;padding:4px 14px;border-radius:20px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;pointer-events:none;box-shadow:0 4px 16px rgba(0,0,0,0.6);transition:all .2s ease}
      .majoor-omnicam .viewport-tally-banner[hidden]{display:none}
      .majoor-omnicam .viewport-tally-banner .tally-dot{width:8px;height:8px;border-radius:50%;display:inline-block}
      .majoor-omnicam .viewport-wrap.auto-key .viewport-tally-banner{display:inline-flex;background:var(--oc-danger-bg);border:1px solid var(--oc-danger-line);color:var(--oc-danger-text)}
      .majoor-omnicam .viewport-wrap.auto-key .viewport-tally-banner .tally-dot{background:var(--oc-danger);animation:tallyBlink 1.6s infinite}
      .majoor-omnicam .viewport-wrap.edit-mode .viewport-tally-banner{display:inline-flex;background:var(--oc-accent-soft);border:1px solid color-mix(in srgb,var(--oc-accent) 70%,var(--oc-line));color:var(--oc-text)}
      .majoor-omnicam .viewport-wrap.edit-mode .viewport-tally-banner .tally-dot{background:var(--oc-accent)}
      @keyframes tallyBlink{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.3;transform:scale(.75)}}

      /* Extracted-camera preview banner: staged, not applied -- see director-link.js */
      .majoor-omnicam .extractor-import-banner{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:8;display:flex;align-items:center;gap:10px;padding:7px 10px 7px 14px;border-radius:10px;font-size:12px;background:rgba(17,24,39,0.96);border:1px solid var(--oc-line);color:var(--oc-text);box-shadow:0 6px 20px rgba(0,0,0,0.5)}
      .majoor-omnicam .extractor-import-banner[hidden]{display:none}
      .majoor-omnicam .extractor-import-banner i.pi-video{color:var(--oc-text-dim)}
      .majoor-omnicam .extractor-import-banner .ei-import{background:var(--oc-accent-solid);color:var(--oc-accent-ink);border:none;border-radius:6px;padding:5px 12px;font-weight:600;cursor:pointer}
      .majoor-omnicam .extractor-import-banner .ei-import:hover{background:var(--oc-accent-hover)}
      .majoor-omnicam .extractor-import-banner .ei-dismiss{background:transparent;border:none;color:var(--oc-text-dim);cursor:pointer;padding:4px;line-height:0}
      .majoor-omnicam .extractor-import-banner .ei-dismiss:hover{color:var(--oc-text)}
      
      .majoor-omnicam canvas{display:block;width:100%;height:100%;pointer-events:auto;outline:none;cursor:grab}.majoor-omnicam canvas.dragging{cursor:grabbing}
      
      /* Floating Quick Bar in Viewport */
      .majoor-omnicam .viewport-quick-bar{position:absolute;z-index:6;left:10px;right:270px;top:10px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px 8px;background:rgba(17,24,39,0.96);border:1px solid rgba(255, 255, 255, 0.12);border-radius:7px;box-shadow:0 4px 12px rgba(0,0,0,0.4)}
      .majoor-omnicam .viewport-quick-bar select{height:25px;min-width:105px;font-size:11px}
      .majoor-omnicam .viewport-quick-bar button{height:25px;padding:0 7px;display:inline-flex;align-items:center;gap:4px;font-size:11px}
      .majoor-omnicam .quick-divider{width:1px;height:16px;background:rgba(255,255,255,0.15);margin:0 2px}
      .majoor-omnicam .selection-mode-group{display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--oc-line);border-radius:6px;background:var(--oc-sunken)}
      .majoor-omnicam .selection-mode-group button{height:24px;padding:0 6px;font-size:11px;border-color:transparent;background:transparent;border-radius:4px;white-space:nowrap}
      .majoor-omnicam .selection-mode-group .pi{font-size:9px}
      
      /* HUD */
      .majoor-omnicam .hud{position:absolute;left:10px;top:48px;z-index:4;color:var(--oc-text);background:rgba(17,24,39,0.94);border:1px solid rgba(255, 255, 255, 0.1);border-radius:7px;padding:6px 10px;pointer-events:none;box-shadow:0 4px 12px rgba(0,0,0,0.35);font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;line-height:1.45}
      .majoor-omnicam .hud .hud-badge{display:inline-block;padding:1px 5px;border-radius:4px;font-weight:700;font-size:11px;background:var(--oc-accent-solid);color:#fff;margin-right:4px}
      .majoor-omnicam .hud .hud-badge.active{background:var(--oc-warn);color:var(--oc-bright-ink)}
      .majoor-omnicam .hud .hud-hl{color:var(--oc-warn);font-weight:600}

      /* Right Inspector Panel */
      .majoor-omnicam .viewport-inspector{position:absolute;z-index:6;right:10px;top:10px;width:250px;max-height:calc(100% - 20px);overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:10px;background:rgba(17,24,39,0.97);border:1px solid rgba(255, 255, 255, 0.15);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:transform .2s ease,opacity .2s ease}
      .majoor-omnicam .viewport-inspector[data-collapsed="true"]{transform:translateX(calc(100% + 15px));opacity:0;pointer-events:none}
      .majoor-omnicam .inspector-tabs{display:flex;gap:5px;margin-bottom:8px;background:var(--oc-sunken);padding:3px;border-radius:6px;border:1px solid var(--oc-line)}
      .majoor-omnicam .inspector-tab{flex:1;text-align:center;padding:5px 3px;font-size:11px;font-weight:600;background:transparent;border:1px solid transparent;border-radius:4px;cursor:pointer;color:var(--oc-text-faint);transition:all .15s ease}
      .majoor-omnicam .inspector-tab:hover{color:var(--oc-text);background:var(--oc-hover)}
      .majoor-omnicam .inspector-tab.active{background:var(--oc-accent-soft) !important;border-color:var(--oc-accent) !important;color:var(--oc-text) !important;box-shadow:none !important}
      
      /* Outliner & Items */
      .majoor-omnicam .outliner-quick-bar{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin-bottom:6px}
      .majoor-omnicam .outliner-quick-bar button{font-size:11px;padding:3px 2px;height:24px;display:inline-flex;align-items:center;justify-content:center;gap:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .majoor-omnicam .outliner-quick-bar button i{font-size:9px;flex-shrink:0}
      /* Explicit height (not max-height) driven by the drag handle: dragging
         down enlarges the visible list box itself -- the node grows to match
         (see refitNode) -- instead of just moving a cramped inner scrollbar.
         The inner scroll only kicks in when the list is longer than the height
         the user has chosen. */
      .majoor-omnicam .scene-tree{display:flex;flex-direction:column;flex:0 0 auto;gap:3px;height:var(--oc-outliner-h,220px);min-height:80px;overflow-y:auto;overscroll-behavior:contain;margin-bottom:0;background:var(--oc-sunken);padding:4px;border-radius:5px;border:1px solid var(--oc-line-soft)}
      /* Drag handle under the object list -- taller list, more objects visible. */
      .majoor-omnicam .oc-resize-v{height:9px;margin:2px 0 8px;flex:none;cursor:ns-resize;border-radius:5px;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);touch-action:none;position:relative}
      .majoor-omnicam .oc-resize-v::before{content:"";position:absolute;left:50%;top:50%;width:34px;height:3px;transform:translate(-50%,-50%);border-radius:2px;background:var(--oc-line)}
      .majoor-omnicam .oc-resize-v:hover::before,.majoor-omnicam .oc-resize-v:focus-visible::before{background:var(--oc-accent)}
      .majoor-omnicam .oc-resize-v:focus-visible{outline:2px solid var(--oc-accent);outline-offset:1px}
      /* Vertical splitter between the camera-preview column and the timeline. */
      .majoor-omnicam .oc-resize-h{align-self:stretch;cursor:ew-resize;border-radius:5px;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);touch-action:none;position:relative}
      .majoor-omnicam .oc-resize-h::before{content:"";position:absolute;left:50%;top:50%;width:3px;height:34px;transform:translate(-50%,-50%);border-radius:2px;background:var(--oc-line)}
      .majoor-omnicam .oc-resize-h:hover::before,.majoor-omnicam .oc-resize-h:focus-visible::before{background:var(--oc-accent)}
      .majoor-omnicam .oc-resize-h:focus-visible{outline:2px solid var(--oc-accent);outline-offset:1px}
      .majoor-omnicam .scene-item{display:flex;align-items:center;gap:6px;width:100%;min-height:26px;padding:3px 6px;text-align:left;border:1px solid transparent;background:transparent;border-radius:4px;font-size:11px;cursor:pointer;user-select:none;box-sizing:border-box}
      .majoor-omnicam .scene-item:hover{background:var(--oc-hover)}
      .majoor-omnicam .scene-item.selected{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:var(--oc-text)}
      .majoor-omnicam .scene-item.selected.primary{background:var(--oc-accent-soft);border-color:var(--oc-accent)}
      .majoor-omnicam .scene-item.active-view{border-color:var(--oc-ok);background:var(--oc-ok-bg)}
      .majoor-omnicam .scene-item-label{flex:1;min-width:0;display:inline-flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .majoor-omnicam .scene-item-actions{display:inline-flex;align-items:center;justify-content:flex-end;gap:2px;flex-shrink:0;margin-left:auto}
      .majoor-omnicam .scene-action-btn{width:20px !important;height:24px !important;min-width:20px !important;padding:0 !important;display:inline-flex !important;align-items:center;justify-content:center;border-radius:4px;border:1px solid transparent;background:transparent;color:var(--oc-text-dim);cursor:pointer;transition:all .15s ease}
      .majoor-omnicam .scene-action-btn:hover{background:var(--oc-panel-2);border-color:var(--oc-line);color:var(--oc-text)}
      /* The name comes first: at rest a row only shows the actions that are on. */
      @media (hover:hover){
        .majoor-omnicam .scene-item:not(:hover):not(:focus):not(:focus-within):not(.selected) .scene-action-btn:not(.is-on){display:none !important}
      }
      .majoor-omnicam .scene-item .pi{width:14px;text-align:center;flex-shrink:0}
      .majoor-omnicam .motion-tools{position:absolute;z-index:7;left:50%;top:50px;display:none;gap:3px;padding:4px;transform:translateX(-50%);background:rgba(17,24,39,.96);border:1px solid var(--oc-line);border-radius:6px}
      .majoor-omnicam.oc-motion-mode .motion-tools{display:flex}
      .majoor-omnicam .motion-tools button{width:28px;height:28px;min-width:28px;padding:0}
      .majoor-omnicam .motion-tools button.active{background:var(--oc-ok-bg) !important;border-color:var(--oc-ok) !important;box-shadow:none !important}
      .majoor-omnicam canvas[data-motion-tool="track"],.majoor-omnicam canvas[data-motion-tool="anchor"],.majoor-omnicam canvas[data-motion-tool="project"],.majoor-omnicam canvas[data-motion-tool="erase"]{cursor:crosshair}
      .majoor-omnicam .motion-section-title{margin-top:8px}.majoor-omnicam .motion-preset-bar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;margin:4px 0}.majoor-omnicam .motion-preset-bar button{min-width:0;padding:3px 1px;font-size:11px;overflow:hidden}
      .majoor-omnicam .motion-empty{padding:8px;color:var(--oc-text-faint);text-align:center;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);border-radius:5px}.majoor-omnicam .motion-layer-list{display:flex;max-height:110px;flex-direction:column;gap:3px;overflow:auto}.majoor-omnicam .motion-layer-row{display:grid;grid-template-columns:16px minmax(0,1fr) auto;width:100%;gap:5px;padding:4px 6px;text-align:left;background:var(--oc-sunken)}.majoor-omnicam .motion-layer-row span{overflow:hidden;text-overflow:ellipsis}.majoor-omnicam .motion-layer-row small{color:var(--oc-text-dim);font-size:11px}.majoor-omnicam .motion-layer-row.active{border-color:var(--oc-ok) !important;background:var(--oc-ok-bg) !important}.majoor-omnicam .motion-layer-controls{display:grid;grid-template-columns:minmax(0,1fr) auto 28px 28px 28px;gap:3px;align-items:center;margin:4px 0 8px}.majoor-omnicam .motion-layer-controls label{display:flex;align-items:center;gap:3px;font-size:11px}.majoor-omnicam .motion-layer-controls input{width:14px}
      .majoor-omnicam .motion-panel{gap:6px}
      .majoor-omnicam .motion-panel > *{flex:none}
      .majoor-omnicam .motion-panel .oc-field-value{color:var(--oc-text-dim);font-size:11px}
      .majoor-omnicam .motion-create-grid{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:4px 0 6px}
      .majoor-omnicam .motion-create-btn{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:7px 8px;text-align:left;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);border-radius:5px;cursor:pointer;color:var(--oc-text-dim)}
      .majoor-omnicam .motion-create-btn:hover{border-color:var(--oc-ok);background:var(--oc-ok-bg)}
      .majoor-omnicam .motion-create-btn .pi{font-size:13px;color:var(--oc-ok)}
      .majoor-omnicam .motion-create-btn b{font-size:11px;color:var(--oc-text)}
      .majoor-omnicam .motion-create-btn small{color:var(--oc-text-dim);font-size:11px;line-height:1.2}
      .majoor-omnicam .motion-creating{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 6px;padding:5px 8px;background:var(--oc-ok-bg);border:1px solid var(--oc-ok);border-radius:5px;font-size:11px;color:var(--oc-ok-text)}
      .majoor-omnicam .motion-badge{display:inline-block;padding:1px 5px;border-radius:3px;background:var(--oc-panel-2);color:var(--oc-ok-text);font-size:8.5px;font-weight:700;letter-spacing:.4px}
      .majoor-omnicam .motion-badge.experimental{background:var(--oc-warn-bg);color:var(--oc-warn-text)}
      .majoor-omnicam .oc-recon-badge{display:inline-block;padding:1px 6px;border-radius:3px;font-size:11px;font-weight:700;letter-spacing:.3px}
      .majoor-omnicam .oc-recon-badge.oc-badge-high{background:var(--oc-ok-bg);color:var(--oc-ok-text);border:1px solid var(--oc-ok-line)}
      .majoor-omnicam .oc-recon-badge.oc-badge-medium{background:var(--oc-warn-bg);color:var(--oc-warn-text);border:1px solid var(--oc-warn-line)}
      .majoor-omnicam .oc-recon-badge.oc-badge-low{background:var(--oc-danger-bg);color:var(--oc-danger-text);border:1px solid var(--oc-danger-line)}
      .majoor-omnicam .oc-lock-btn.locked{color:var(--oc-danger);border-color:var(--oc-danger-line);background:var(--oc-danger-bg)}
      .majoor-omnicam .motion-experimental-note{margin:2px 0 8px;color:var(--oc-warn-text);font-size:11px;line-height:1.35}
      .majoor-omnicam .motion-preview-wrap{position:relative;height:132px;margin:4px 0 2px;border:1px solid var(--oc-line-soft);border-radius:5px;overflow:hidden;background:var(--oc-sunken)}
      .majoor-omnicam .motion-preview{display:block;width:100%;height:100%;cursor:pointer}
      .majoor-omnicam .motion-preview-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:8px;text-align:center;font-size:11px;color:var(--oc-text-faint);pointer-events:none}
      .majoor-omnicam .motion-selected{margin-top:6px}
      .majoor-omnicam .motion-selected.motion-invalid{border-color:var(--oc-danger) !important}
      .majoor-omnicam .motion-selected.motion-warn{border-color:var(--oc-warn-text) !important}
      .majoor-omnicam .motion-sel-warn{margin:0 0 5px;padding:5px 7px;border-radius:4px;background:var(--oc-warn-bg);border:1px solid var(--oc-warn-text);color:var(--oc-warn-text);font-size:11px;line-height:1.35}
      .majoor-omnicam .motion-fit-btn{width:100%;display:flex;align-items:center;justify-content:center;gap:5px;padding:5px;margin-top:2px;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);border-radius:4px;cursor:pointer;color:var(--oc-text-dim);font-size:11px}
      .majoor-omnicam .motion-fit-btn:hover{border-color:var(--oc-ok)}
      .majoor-omnicam .motion-advanced{margin-top:8px}
      .majoor-omnicam .motion-compat{font-size:11px;color:var(--oc-ok-text);display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;margin-top:4px}
      .majoor-omnicam .motion-compat .pi{color:var(--oc-ok);font-size:9px;margin-right:3px}
      .majoor-omnicam .motion-compat p{grid-column:1/-1;color:var(--oc-text-dim);margin:4px 0 0;line-height:1.3}
      .majoor-omnicam .motion-timeline{display:flex;flex-direction:column;gap:3px;margin-top:6px}.majoor-omnicam .motion-timeline-rail{display:grid;grid-template-columns:124px minmax(0,1fr);gap:10px;min-height:24px}.majoor-omnicam .motion-timeline-label{justify-content:flex-start;overflow:hidden;padding:2px 6px;text-overflow:ellipsis;white-space:nowrap}.majoor-omnicam .motion-timeline-track{position:relative;border:1px solid var(--oc-line);border-radius:4px;background:var(--oc-sunken)}.majoor-omnicam .motion-key{position:absolute;top:50%;width:11px;height:11px;min-width:11px;margin:-6px 0 0 -6px;padding:0;border:1px solid #111;border-radius:2px;background:var(--oc-ok);transform:rotate(45deg)}
      
      /* Transform & Inputs Grid with Colored Axis Badges */
      .majoor-omnicam .transform-tools{display:flex;gap:6px;margin:6px 0}.majoor-omnicam .transform-tools button{width:28px;height:25px;padding:0;font-weight:600}.majoor-omnicam .transform-tools button.active{background:var(--oc-accent) !important;border-color:var(--oc-accent-hover) !important;color:#fff !important;box-shadow:none !important}.majoor-omnicam .transform-tools select{min-width:0;flex:1;padding:2px 4px}
      .majoor-omnicam .viewport-grid{display:grid;grid-template-columns:1fr 70px;gap:5px 8px}
      .majoor-omnicam .viewport-grid label{display:contents}
      .majoor-omnicam .viewport-grid span{align-self:center;color:var(--oc-text-dim);display:inline-flex;align-items:center;gap:4px;font-size:11px}
      .majoor-omnicam .viewport-grid input{width:70px;padding:2px 4px;font-size:11px}
      .majoor-omnicam .axis-badge{display:inline-block;width:12px;height:12px;line-height:12px;text-align:center;font-size:9px;font-weight:700;border-radius:3px;color:#fff}
      .majoor-omnicam .axis-x{background:#ef5350}.majoor-omnicam .axis-y{background:#53d86a;color:#111}.majoor-omnicam .axis-z{background:#4aa3ef}
      .majoor-omnicam .entity-panel[hidden]{display:none}
      .majoor-omnicam .animation-row{display:flex;gap:6px;align-items:center;margin-top:6px}.majoor-omnicam .animation-row select{min-width:0;flex:1;font-size:11px}
      
      /* Camera Multi-Preview Strip */
      .majoor-omnicam .camera-view-row{position:relative;display:flex;width:100%;padding:5px 30px 5px 5px;background:var(--oc-panel);border-top:1px solid var(--oc-line)}.majoor-omnicam .camera-view-row[hidden]{display:none}.majoor-omnicam .camera-preview-strip{display:grid;width:100%;grid-auto-flow:column;grid-auto-columns:minmax(220px,calc((100% - 10px)/3));gap:6px;overflow-x:auto}.majoor-omnicam .camera-preview-tile{position:relative;min-width:0;height:clamp(150px,18vw,230px);overflow:hidden;background:var(--oc-sunken);border:1px solid var(--oc-line);border-top:4px solid var(--camera-color);border-radius:4px;cursor:pointer}.majoor-omnicam .camera-preview-tile.playblast{border-color:var(--oc-warn);border-top-color:var(--oc-warn);box-shadow:inset 0 0 0 1px var(--oc-warn)}.majoor-omnicam .camera-preview-head{position:absolute;z-index:2;left:0;right:0;top:0;display:flex;align-items:center;gap:5px;min-height:25px;padding:3px 6px;background:#17171fe8;color:var(--oc-text-dim);font-size:11px;font-weight:700;letter-spacing:.04em;pointer-events:none}.majoor-omnicam .camera-preview-head .output-mark{margin-left:auto;color:var(--oc-warn)}.majoor-omnicam .camera-preview-tile canvas{width:100%;height:100%;cursor:pointer}.majoor-omnicam .camera-view-badge{position:absolute;left:6px;bottom:5px;padding:2px 5px;border-radius:3px;background:#000b;color:var(--oc-text-dim);font-size:11px;pointer-events:none}.majoor-omnicam .camera-strip-close{position:absolute;right:4px;top:5px;width:23px;height:23px;padding:0}
      .majoor-omnicam .camera-preview-strip[data-layout="1"]{grid-auto-columns:100%}.majoor-omnicam .camera-preview-strip[data-layout="2"]{grid-auto-columns:calc((100% - 5px)/2)}.majoor-omnicam .camera-preview-strip[data-layout="4"]{grid-auto-flow:row;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(140px,1fr)}
      
      /* Timeline & Keys */
      .majoor-omnicam .timeline{padding:8px 10px;background:var(--oc-panel);border-top:1px solid var(--oc-line)}
      .majoor-omnicam .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.majoor-omnicam .row + .row{margin-top:6px}
      .majoor-omnicam input[type=range]{padding:0;flex:1;min-width:140px}.majoor-omnicam input[type=number]{width:68px}
      .majoor-omnicam .timeline-toolbar{justify-content:flex-start;gap:8px;align-items:center}.majoor-omnicam .timeline-summary{margin-left:auto;color:var(--oc-text-dim);font-size:11px}.majoor-omnicam .toolbar-divider{width:1px;height:20px;margin:0 4px;background:var(--oc-line)}
      .majoor-omnicam .timeline-group{display:flex;align-items:center;gap:5px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:6px;padding:3px 6px}
      .majoor-omnicam .primary-play.playing{background:var(--oc-ok);border-color:var(--oc-ok);color:var(--oc-bright-ink)}
      .majoor-omnicam .primary-key{background:var(--oc-warn);border-color:var(--oc-warn);color:var(--oc-bright-ink);font-weight:700;display:inline-flex;align-items:center;gap:4px}
      .majoor-omnicam .primary-key:hover{background:var(--oc-warn-text);border-color:var(--oc-warn);box-shadow:none}
      .majoor-omnicam .primary-key.key-pulse{animation:keyPulseAnim 0.35s ease-out}
      @keyframes keyPulseAnim{0%{transform:scale(1)}50%{transform:scale(1.14)}100%{transform:scale(1)}}
      .majoor-omnicam .auto-key-btn.active{background:var(--oc-danger-bg);border-color:var(--oc-danger);color:var(--oc-danger-text);animation:autoKeyBlink 1.8s infinite}
      @keyframes autoKeyBlink{0%,100%{opacity:1}50%{opacity:.6}}
      .majoor-omnicam .key-interp-buttons{display:flex;gap:3px;flex-wrap:wrap;margin:4px 0 6px}
      .majoor-omnicam .key-interp-btn{font-size:11px;padding:2px 7px;border-radius:4px;border:1px solid var(--oc-line);background:var(--oc-panel-2);color:var(--oc-text-dim);cursor:pointer;transition:all .15s ease}
      .majoor-omnicam .key-interp-btn:hover{border-color:var(--oc-accent-hover);color:var(--oc-text)}
      .majoor-omnicam .key-interp-btn.active{background:var(--oc-warn);border-color:var(--oc-warn);color:var(--oc-bright-ink);font-weight:700;box-shadow:none}
      .majoor-omnicam .floating-retime-badge{position:absolute;top:-22px;left:50%;transform:translateX(-50%);background:#101018ee;color:var(--oc-warn);border:1px solid var(--oc-warn);border-radius:3px;font-size:11px;font-weight:700;padding:1px 5px;white-space:nowrap;pointer-events:none;box-shadow:0 2px 8px #000a}

      .majoor-omnicam .keys{position:relative;width:100%;height:68px;margin-top:7px;overflow:hidden;background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:6px;cursor:crosshair;outline:none;touch-action:none}
      .majoor-omnicam .keys:focus-visible{border-color:var(--oc-accent-hover);box-shadow:0 0 0 1px var(--oc-accent-hover)}
      .majoor-omnicam .timeline-tick{position:absolute;top:0;height:100%;border-left:1px solid var(--oc-line);color:var(--oc-text-dim);font-size:10px;padding:2px 0 0 4px;pointer-events:none}
      .majoor-omnicam .timeline-marker{position:absolute;z-index:2;top:0;bottom:0;width:1px;background:var(--marker-color,var(--oc-warn));pointer-events:none}.majoor-omnicam .timeline-marker::before{content:"";position:absolute;left:-4px;top:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:6px solid var(--marker-color,var(--oc-warn))}
      .majoor-omnicam .playback-range{position:absolute;top:0;bottom:0;background:var(--oc-warn-bg);border-left:1px solid var(--oc-warn-line);border-right:1px solid var(--oc-warn-line);pointer-events:none}
      .majoor-omnicam .box-select{position:absolute;z-index:4;border:1px dashed var(--oc-accent);background:var(--oc-accent-soft);pointer-events:none}
      .majoor-omnicam .playhead{position:absolute;z-index:2;top:0;bottom:0;width:2px;background:var(--oc-warn);pointer-events:none}.majoor-omnicam .playhead::before{content:"";position:absolute;left:-5px;top:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:9px solid var(--oc-warn)}
      /* Timeline Keyframes Visual Gradient Hierarchy */
      .majoor-omnicam .key {
        appearance: none !important;
        position: absolute !important;
        z-index: 3 !important;
        top: 14px !important;
        width: 32px !important;
        height: 48px !important;
        transform: translateX(-50%) !important;
        padding: 0 !important;
        border: 1px solid var(--oc-line) !important;
        border-radius: 6px !important;
        background: var(--oc-panel-2) !important;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6) !important;
        cursor: ew-resize !important;
        color: var(--oc-text) !important;
        outline: none !important;
        opacity: 0.95 !important;
        transition: opacity 0.15s ease, transform 0.15s ease, border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease !important;
      }
      .majoor-omnicam .key:hover {
        opacity: 1 !important;
        border-color: var(--oc-accent-hover) !important;
        background: var(--oc-panel-2) !important;
        color: #ffffff !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.7) !important;
      }
      .majoor-omnicam .key.at-playhead {
        opacity: 1 !important;
        border-color: var(--oc-warn) !important;
        box-shadow: none !important;
      }
      .majoor-omnicam .key.selected {
        opacity: 1 !important;
        z-index: 5 !important;
        background: var(--oc-warn) !important;
        border-color: #fff !important;
        color: #ffffff !important;
        box-shadow: 0 0 0 2px #fff, 0 2px 6px rgba(0, 0, 0, 0.6) !important;
        transform: translateX(-50%) scale(1.08) !important;
      }
      .majoor-omnicam .key.editing {
        opacity: 1 !important;
        z-index: 6 !important;
        background: var(--oc-danger) !important;
        border-color: #fff !important;
        color: #ffffff !important;
        box-shadow: 0 0 0 2px #fff, 0 2px 6px rgba(0, 0, 0, 0.6) !important;
        animation: keyEditGlow 1.2s infinite alternate !important;
      }
      @keyframes keyEditGlow {
        0% { opacity: 0.85; }
        100% { opacity: 1; }
      }
      
      .majoor-omnicam .key::before {
        content: "";
        position: absolute;
        left: 10px;
        top: 5px;
        width: 10px;
        height: 10px;
        transform: rotate(45deg);
        border: 1.5px solid rgba(255, 255, 255, 0.45);
        background: var(--oc-type-camera, #5B7CFF);
        border-radius: 2px;
        transition: transform 0.12s ease, filter 0.12s ease, border-color 0.12s ease, outline 0.12s ease;
      }
      .majoor-omnicam .key[data-interp="smooth"]::before { border-radius: 50%; transform: none; }
      .majoor-omnicam .key[data-interp="linear"]::before { border-radius: 0; transform: none; }
      .majoor-omnicam .key[data-interp="hold"]::before { border-radius: 0; transform: none; border-left-width: 3.5px; }
      
      .majoor-omnicam .key:hover::before { border-color: #ffffff; filter: brightness(1.2); }
      .majoor-omnicam .key.at-playhead::before { outline: 2px solid rgba(255, 255, 255, 0.6); outline-offset: 1px; }
      .majoor-omnicam .key.selected::before { border-color: #ffffff; outline: 2px solid #ffffff; outline-offset: 1.5px; filter: brightness(1.3); }
      .majoor-omnicam .key.editing::before { border-color: #ffffff; outline: 2px solid var(--oc-accent, #5B7CFF); outline-offset: 1.5px; filter: brightness(1.25); }
      
      .majoor-omnicam .key-label {
        position: absolute;
        top: 24px;
        left: 0;
        width: 32px;
        text-align: center;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 10px;
        font-weight: 700;
        color: var(--oc-text);
        line-height: 1;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
        pointer-events: none;
      }
      .majoor-omnicam .key.selected .key-label { font-weight: 700; color: #ffffff; text-shadow: 0 1px 3px rgba(0,0,0,0.9); }
      .majoor-omnicam .key.editing .key-label { font-weight: 700; color: #ffffff; text-shadow: 0 1px 3px rgba(0,0,0,0.9); }
      
      /* Curve Editor: superseded by the Director modal audit Lot 3 unified
         mode block (template/styles/lower-deck.js) -- kept the channel-filter
         highlight colors below since curve-editor/channel-list.js still uses
         them, dropped the rest (a stale pre-"plain section" .curve-editor,
         once a <details>, plus duplicate .curve-toolbar/.curve-mode/
         .curve-canvas rules long overridden by lower-deck.js's newer ones). */
      .majoor-omnicam [data-tangent-mode].active{background:var(--oc-accent-soft);border-color:var(--oc-accent)}.majoor-omnicam [data-channel-filter="0"].active{background:#4d1d1d;border-color:#ef5350;color:#ffc7c7}.majoor-omnicam [data-channel-filter="1"].active{background:#1a4223;border-color:#53d86a;color:#c7ffd2}.majoor-omnicam [data-channel-filter="2"].active{background:#1d354d;border-color:#4aa3ef;color:#c7e6ff}.majoor-omnicam .ch-dot{display:inline-block;width:7px;height:7px;border-radius:50%}

      /* Context Menu & Panels */
      .majoor-omnicam .context-menu, .context-menu.majoor-omnicam{position:fixed;z-index:100000;display:flex;min-width:210px;max-width:320px;flex-direction:column;gap:2px;padding:6px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:8px;box-shadow:0 16px 36px rgba(0,0,0,0.4);color:var(--oc-text);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;user-select:none}.majoor-omnicam .context-menu[hidden],.context-menu.majoor-omnicam[hidden]{display:none}.majoor-omnicam .context-menu button,.context-menu.majoor-omnicam button{display:flex;align-items:center;gap:8px;width:100%;min-height:28px;text-align:left;border-color:transparent;background:transparent;color:var(--oc-text);font-size:12px;cursor:pointer;border-radius:5px;padding:4px 8px;border:1px solid transparent;transition:background .1s ease,color .1s ease}.majoor-omnicam .context-menu button:hover,.majoor-omnicam .context-menu button:focus-visible,.majoor-omnicam .context-menu button.active,.context-menu.majoor-omnicam button:hover,.context-menu.majoor-omnicam button:focus-visible,.context-menu.majoor-omnicam button.active{background:rgba(255,255,255,0.09);border-color:rgba(255,255,255,0.08);color:#fff}.majoor-omnicam .context-menu button:disabled,.context-menu.majoor-omnicam button:disabled{opacity:.35;cursor:not-allowed;background:transparent}.majoor-omnicam .context-menu .danger,.context-menu.majoor-omnicam .danger{color:var(--oc-danger)}.majoor-omnicam .context-menu .danger:hover,.context-menu.majoor-omnicam .danger:hover{background:var(--oc-danger-bg);border-color:var(--oc-danger-line);color:var(--oc-danger-text)}.majoor-omnicam .context-menu kbd.shortcut,.context-menu.majoor-omnicam kbd.shortcut,.majoor-omnicam .context-menu .shortcut,.context-menu.majoor-omnicam .shortcut{margin-left:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;padding:1px 5px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:4px;color:var(--oc-text-dim)}.majoor-omnicam .context-menu-separator,.context-menu.majoor-omnicam .context-menu-separator{height:1px;margin:4px 2px;background:rgba(255,255,255,0.09)}.majoor-omnicam .context-menu-title,.context-menu.majoor-omnicam .context-menu-title{padding:4px 8px;color:var(--oc-text-dim);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.majoor-omnicam .oc-menu-icon-svg{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;flex-shrink:0}
      .majoor-omnicam .compact-panel{margin-top:6px;border:1px solid var(--oc-line);border-radius:6px;background:var(--oc-panel-2)}.majoor-omnicam .compact-panel>summary{display:flex;align-items:center;gap:6px;min-height:28px;padding:4px 7px;cursor:pointer;color:var(--oc-text-dim);list-style:none}.majoor-omnicam .compact-panel>summary::-webkit-details-marker{display:none}.majoor-omnicam .compact-panel>summary::after{content:"›";margin-left:auto;transform:rotate(90deg);color:var(--oc-text-faint)}.majoor-omnicam .compact-panel[open]>summary::after{transform:rotate(-90deg)}.majoor-omnicam .panel-body{padding:0 7px 7px}
      .majoor-omnicam .key-editor-header{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:6px}.majoor-omnicam .key-editor-grid,.majoor-omnicam .inspector-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:5px}.majoor-omnicam .key-editor-grid label,.majoor-omnicam .inspector-grid label{display:flex;align-items:center;justify-content:space-between;gap:4px;color:var(--oc-text-dim)}.majoor-omnicam .key-editor-grid input,.majoor-omnicam .key-editor-grid select,.majoor-omnicam .inspector-grid input,.majoor-omnicam .inspector-grid select{min-width:0;width:70px}.majoor-omnicam .key-editor[data-empty="true"] .key-editor-grid{opacity:.45}
      .majoor-omnicam .status{margin-left:auto;color:var(--oc-text-dim)}.majoor-omnicam .hint{color:var(--oc-text-dim);font-size:11px}
      .majoor-omnicam details.help{padding:7px 10px;background:var(--oc-panel);color:var(--oc-text-dim)}.majoor-omnicam details.help summary{cursor:pointer;color:var(--oc-warn)}.majoor-omnicam details.help p{margin:6px 0}
      /* Left panel Scene/Assets tabs + Asset Browser grid */
      .majoor-omnicam .oc-left-tabs{display:flex;gap:2px;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);border-radius:6px;padding:2px}
      .majoor-omnicam .oc-left-tab{flex:1 1 auto;min-width:0;padding:1px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-height:24px;font-size:11px;font-weight:600;color:var(--oc-text-dim);background:transparent;border:1px solid transparent;border-radius:4px;cursor:pointer}
      .majoor-omnicam .oc-left-tab.active{color:var(--oc-text);background:var(--oc-panel-2);border-color:var(--oc-line)}
      /* AGENT gets its own violet identity (flat, no gradient/glow per the
         design-system guardrail) so it reads as a distinct, AI-flavoured
         surface next to the neutral Scene/Assets tabs. */
      .majoor-omnicam .oc-left-tab[data-asset-view="agent"]{color:var(--oc-lens-text)}
      .majoor-omnicam .oc-left-tab[data-asset-view="agent"]:hover{color:var(--oc-text)}
      /* !important: the generic button.active rule above (shared by every
         toolbar toggle, also !important) otherwise wins regardless of this
         selector's higher specificity -- !important vs !important then
         falls back to specificity, where this rule is higher. */
      .majoor-omnicam .oc-left-tab[data-asset-view="agent"].active{color:var(--oc-bright-ink) !important;background:var(--oc-type-lens) !important;border-color:transparent !important;box-shadow:none !important}
      .majoor-omnicam .oc-left-body{display:flex;flex-direction:column;gap:7px;flex:1 1 auto;min-height:0}
      .majoor-omnicam .oc-asset-panel{display:flex;flex-direction:column;gap:6px;flex:1 1 auto;min-height:0}
      .majoor-omnicam .oc-asset-toolbar{display:flex;gap:4px;align-items:center}
      .majoor-omnicam .oc-asset-local{display:flex;flex-direction:column;gap:4px;padding:6px;background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:6px}
      .majoor-omnicam .oc-asset-local input{font-size:11px}
      .majoor-omnicam .oc-asset-local-actions{display:flex;gap:4px}
      .majoor-omnicam .oc-asset-local-actions .oc-btn{flex:1;font-size:11px;padding:4px 6px}
      .majoor-omnicam .oc-btn--primary{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:var(--oc-text)}
      .majoor-omnicam .oc-asset-kinds{display:flex;flex-wrap:wrap;gap:3px}
      .majoor-omnicam .oc-asset-kind{font-size:11px;padding:3px 7px;height:24px;color:var(--oc-text-dim);background:var(--oc-sunken);border:1px solid var(--oc-line);border-radius:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
      .majoor-omnicam .oc-asset-kind.active{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:var(--oc-text)}
      .majoor-omnicam .oc-asset-kind-n{opacity:.6;font-size:11px}
      .majoor-omnicam .oc-asset-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:120px;background:var(--oc-sunken);border:1px solid var(--oc-line-soft);border-radius:5px;padding:6px;align-content:start}
      .majoor-omnicam .oc-asset-card{position:relative;min-width:0;display:flex;flex-direction:column;gap:3px;padding:5px;background:var(--oc-panel-2);border:1px solid var(--oc-line);border-radius:6px;cursor:pointer;text-align:left}
      .majoor-omnicam .oc-asset-card:hover{border-color:var(--oc-text-faint)}
      .majoor-omnicam .oc-asset-card.selected{border-color:var(--oc-accent);box-shadow:0 0 0 1px var(--oc-accent)}
      .majoor-omnicam .oc-asset-thumb{width:100%;aspect-ratio:1;object-fit:cover;border-radius:4px;background:var(--oc-sunken);display:flex;align-items:center;justify-content:center}
      .majoor-omnicam .oc-asset-thumb--glyph i{font-size:22px;color:var(--oc-text-faint)}
      .majoor-omnicam .oc-asset-name{max-width:100%;font-size:11px;color:var(--oc-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .majoor-omnicam .oc-asset-kind-tag{font-size:11px;letter-spacing:.06em;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-asset-badge{position:absolute;top:4px;right:4px;font-size:10px;font-weight:700;letter-spacing:.05em;padding:1px 4px;background:var(--oc-ok-bg);border:1px solid var(--oc-ok-line);border-radius:3px;color:var(--oc-ok-text)}
      .majoor-omnicam .oc-asset-empty{grid-column:1/-1;color:var(--oc-text-dim);font-size:11px;text-align:center;padding:16px 4px}
      .majoor-omnicam .oc-asset-foot{display:flex;align-items:center;gap:6px}
      .majoor-omnicam .oc-asset-foot .oc-btn{font-size:11px;padding:4px 10px}
      /* Agent panel accent: a violet->magenta top stripe plus matching
         primary-button/select-focus colour, scoped to the Agent tab only so
         Scene/Assets keep the neutral palette. Styled via the dedicated
         .oc-agent-panel CSS class, deliberately not the data-role attribute
         that DOM code uses to look this element up -- that attribute is
         checked for uniqueness across every template and style source by
         scripts/check_template_contract.mjs, so repeating it as a raw CSS
         attribute selector here would misread as duplicate declarations. */
      .majoor-omnicam .oc-agent-panel{border-top:2px solid var(--oc-type-lens);padding-top:6px}
      .majoor-omnicam .oc-agent-panel select.oc-search:focus-visible,
      .majoor-omnicam .oc-agent-panel .oc-agent-describe:focus-visible{outline:none;border-color:var(--oc-type-lens);box-shadow:0 0 0 2px rgba(167,139,250,.28)}
      .majoor-omnicam .oc-agent-panel .oc-btn--primary{background:var(--oc-type-lens);border-color:transparent;color:var(--oc-bright-ink)}
      .majoor-omnicam .oc-agent-panel .oc-btn--primary:not(:disabled):hover{filter:brightness(1.1)}
      .majoor-omnicam .oc-agent-panel .oc-btn--primary:disabled{background:var(--oc-panel-2);border-color:var(--oc-line);color:var(--oc-text-faint)}
      .majoor-omnicam .oc-asset-status{flex:1;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      /* Viewport label overlay (pooled DOM above the WebGL canvas) */
      .majoor-omnicam .oc-label-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:6}
      .majoor-omnicam .oc-label{position:absolute;top:0;left:0;will-change:transform;padding:1px 6px;border-radius:4px;font-size:11px;font-weight:700;letter-spacing:.04em;line-height:1.5;color:#f4f4f6;background:rgba(11,16,24,0.85);border:1px solid rgba(255,255,255,0.14);white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,0.8)}
      .majoor-omnicam .oc-label.is-annotation{border-color:var(--oc-label-accent,var(--oc-type-lens));box-shadow:0 0 0 1px var(--oc-label-accent,var(--oc-type-lens)) inset}
      /* Outliner tag chips + inspector label rows */
      .majoor-omnicam .scene-item-tags{display:inline-flex;gap:3px;margin-left:5px;flex-shrink:1;overflow:hidden}
      .majoor-omnicam .scene-item-tag{font-size:11px;font-weight:700;letter-spacing:.03em;padding:0 4px;border-radius:8px;background:var(--oc-panel-2);border:1px solid var(--oc-line);color:var(--oc-text-dim);white-space:nowrap;text-transform:uppercase}
      .majoor-omnicam .scene-item-tag-more{background:transparent;border-color:transparent;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-labels-row select{height:24px;font-size:11px}
      /* Rig Mapper */
      .majoor-omnicam .oc-rig-status{margin-left:auto;font-size:11px;font-weight:700;letter-spacing:.03em}
      .majoor-omnicam .oc-rig-status[data-state="ok"]{color:var(--oc-ok-text)}
      .majoor-omnicam .oc-rig-status[data-state="warn"]{color:var(--oc-warn-text)}
      .majoor-omnicam .oc-rig-actions{display:flex;gap:4px;margin-bottom:6px}
      .majoor-omnicam .oc-rig-actions .oc-btn{font-size:11px;padding:3px 8px}
      .majoor-omnicam .oc-rig-grid{display:flex;flex-direction:column;gap:2px;max-height:220px;overflow-y:auto;overscroll-behavior:contain}
      .majoor-omnicam .oc-rig-row{display:grid;grid-template-columns:78px 1fr 12px;align-items:center;gap:5px;font-size:11px}
      .majoor-omnicam .oc-rig-joint{color:var(--oc-text-dim)}
      .majoor-omnicam .oc-rig-row select{height:24px;font-size:11px;min-width:0}
      .majoor-omnicam .oc-rig-row.ok .oc-rig-joint{color:var(--oc-text)}
      .majoor-omnicam .oc-rig-tick{color:var(--oc-ok-text);font-weight:700;text-align:center}
      /* FK Pose editor + canonical-joint overlay */
      .majoor-omnicam .oc-pose-editor{margin-top:6px;padding-top:6px;border-top:1px solid var(--oc-line-soft)}
      .majoor-omnicam [data-pose-act="edit"].active{background:var(--oc-accent-soft);border-color:var(--oc-accent);color:var(--oc-text)}
      .majoor-omnicam .oc-pose-joint .oc-field-label{font-size:11px;letter-spacing:.03em;color:var(--oc-accent-hover);text-transform:uppercase}
      .majoor-omnicam .oc-rig-overlay{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:7}
      .majoor-omnicam .oc-rig-dot{position:absolute;top:0;left:0;width:11px;height:11px;padding:0;border-radius:50%;background:var(--oc-accent-soft);border:1.5px solid var(--oc-accent-hover);cursor:pointer;pointer-events:auto;will-change:transform}
      .majoor-omnicam .oc-rig-dot:hover{background:rgba(91,124,255,0.5)}
      .majoor-omnicam .oc-rig-dot.selected{background:var(--oc-warn);border-color:#fff;box-shadow:0 0 0 2px #fff}
      /* Character motion clip */
      .majoor-omnicam .oc-motion-editor{margin-top:6px;padding-top:6px;border-top:1px solid var(--oc-line-soft)}
      .majoor-omnicam .oc-motion-timing{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .majoor-omnicam .oc-motion-num{display:flex;flex-direction:column;font-size:11px;color:var(--oc-text-dim);gap:2px}
      .majoor-omnicam .oc-motion-num input{width:52px}
      .majoor-omnicam .oc-motion-check{display:flex;align-items:center;gap:4px;font-size:11px;color:var(--oc-text-dim)}
      .majoor-omnicam .oc-motion-editor .oc-btn{font-size:11px;padding:3px 8px}
      @container (max-width:700px){.majoor-omnicam .top{overflow-x:auto;overflow-y:hidden}.majoor-omnicam .viewport-quick-bar{right:10px;max-width:calc(100% - 20px)}.majoor-omnicam .selection-mode-group button span{display:none}.majoor-omnicam .viewport-tally-banner{top:82px;max-width:calc(100% - 24px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.majoor-omnicam .hud{top:108px;right:10px;max-width:calc(100% - 20px);overflow:hidden;text-overflow:ellipsis}.majoor-omnicam .viewport-inspector{top:auto;bottom:10px;width:min(250px,calc(100% - 20px));max-height:42%}.majoor-omnicam .timeline-toolbar{overflow-x:auto;flex-wrap:nowrap}.majoor-omnicam .timeline-summary{display:none}}
      @container (max-width:460px){.majoor-omnicam .viewport-wrap{min-height:360px}.majoor-omnicam .camera-preview-strip[data-layout="2"],.majoor-omnicam .camera-preview-strip[data-layout="4"]{grid-auto-flow:row;grid-template-columns:1fr;grid-auto-columns:100%}.majoor-omnicam .menu-panel{width:min(240px,calc(100cqw - 24px))}}
`, Sd = kl + kd + vd + Zc + yd + xd + wd;
function jd() {
  return `
    <div class="oc-header">
      ${Sl("OmniCam Director")}
      <span class="oc-header-spacer"></span>
      <details class="toolbar-menu oc-overflow" data-menu="output">
        <summary title="${r("Output & diagnostics")}"><i class="pi pi-ellipsis-h"></i></summary>
        <div class="menu-panel right">
          <div class="menu-title">${r("Output")}</div>
          <label>${r("Playblast camera")} <select data-role="playblast-camera"></select></label>
          <div class="menu-section" data-density-min="animation">
            <label>${r("Encoder")} <select data-role="encoder">
              <option value="auto">${r("WebCodecs")}</option>
              <option value="realtime">${r("Realtime fallback")}</option>
            </select></label>
          </div>
          <div class="menu-section" data-density-min="advanced">
            <div class="menu-divider"></div>
            <div class="menu-title">${r("Maintenance")}</div>
            <button data-act="clear-caches" title="${r("Clear WebGL textures, temporary files and memory caches")}"><i class="pi pi-trash"></i> ${r("Clear Caches & Clean")}</button>
            <button data-act="open-preferences" title="${r("Configure OmniCam preferences")}"><span aria-hidden="true">🔘</span> ${r("Preferences…")}</button>
          </div>
          <div class="menu-divider"></div>
          <div class="setup-badge" data-role="setup-badge" hidden></div>
          <div data-role="setup-issues"></div>
        </div>
      </details>
      <span class="oc-status-pill" data-role="status" role="status" aria-live="polite" aria-atomic="true"><span class="oc-status-dot"></span>${r("Ready")}</span>
    </div>`;
}
function Cd() {
  return `
    <div class="oc-footer">
      <span class="oc-status-badge" data-role="status-indicator">
        <span class="oc-status-dot"></span>
        <span data-role="engine-state">${r("READY")}</span>
      </span>
      <span class="oc-footer-sep">│</span>
      <span class="oc-footer-hints" data-role="mouse-hints">
        <span class="oc-key-hint">LMB</span> ${r("Select")} · 
        <span class="oc-key-hint">MMB</span> ${r("Orbit")} · 
        <span class="oc-key-hint">Shift+MMB</span> ${r("Pan")} · 
        <span class="oc-key-hint">Wheel</span> ${r("Dolly")} · 
        <span class="oc-key-hint">I</span> ${r("Key")}
      </span>
      <span class="oc-footer-spacer"></span>
      <details class="help oc-help">
        <summary><i class="pi pi-question-circle"></i> ${r("OmniCam Help")}</summary>
        <div class="oc-help-body">
          <p>${r("Compose a frame, press I, scrub, move the camera and press I again. Space previews the move; Playblast records the neutral motion reference.")}</p>
          <p>${r("The proxy communicates camera motion, not final appearance. Delivery profiles and model targets are compiled in OmniCam Monitor.")}</p>
        </div>
      </details>
    </div>`;
}
const $d = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>', _d = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 16-9 5-9-5V8l9-5 9 5v8z"/><path d="m3.27 6.96 8.73 4.84 8.73-4.84"/><path d="M12 22V12"/></svg>', Ed = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 20h20L12 2z"/><path d="M12 2v18"/></svg>', Md = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>', Td = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5"/></svg>', Ad = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 8-4 4-8-8 4-4z"/><path d="M7 11L2 16l6 6 5-5"/><path d="M18 19l4 2"/><path d="M21 16l2 2"/></svg>', Pd = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8z"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>', Id = '<svg class="oc-add-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6H4z"/><circle cx="17" cy="7" r="3"/><path d="m6 3 4 7H2z"/></svg>';
function zd() {
  return `
    <div class="oc-left-body oc-assets" data-role="agent-tab" hidden>
      <div class="oc-asset-panel oc-agent-panel" data-role="agent-panel">
        <p class="oc-asset-status hint" data-role="agent-hint">${r("Runs the language model connected to the Director's clip input.")}</p>
        <textarea class="oc-search oc-agent-describe" data-role="agent-describe" rows="5"
                  placeholder="${r('Describe the shot... ex: "the camera slowly orbits the character while zooming in on the face"')}"
                  aria-label="${r("Describe the shot")}"></textarea>
        <pre class="oc-agent-live" data-role="agent-live" aria-label="${r("What the model is writing")}" hidden></pre>
        <div class="oc-asset-toolbar">
          <strong>${r("Planned changes")}</strong>
        </div>
        <ul class="oc-asset-status hint oc-agent-plan-list" data-role="agent-plan" style="list-style:none;padding:0;margin:0"></ul>
        <div class="oc-resize-v" data-role="agent-resize" role="separator" aria-orientation="horizontal" tabindex="0"
             title="${r("Drag to resize the Agent panel — double-click to reset")}" aria-label="${r("Resize the Agent panel")}"></div>
        <div class="oc-asset-foot">
          <button type="button" class="oc-btn" data-agent-act="preview">${r("Preview")}</button>
          <button type="button" class="oc-btn oc-btn--primary" data-agent-act="apply" disabled>${r("Apply")}</button>
          <button type="button" class="oc-btn" data-agent-act="cancel" disabled>${r("Cancel")}</button>
        </div>
      </div>
    </div>`;
}
function Fd() {
  return `
    <div class="oc-left-body oc-assets" data-role="assets-tab" hidden>
      <div class="oc-asset-panel" data-role="assets-panel">
        <div class="oc-asset-toolbar">
          <input class="oc-search" data-role="asset-search" type="search"
                 placeholder="${r("Search assets...")}" aria-label="${r("Search assets")}">
          <button type="button" class="icon-button" data-asset-act="asset-import"
                  title="${r("Import 3D Model (+)")}"><i class="pi pi-upload"></i></button>
        </div>
        <button type="button" class="oc-btn oc-asset-cleanup" data-asset-act="asset-cleanup" hidden>${r("Remove entries without a model file")}</button>
        <div class="oc-asset-kinds" data-role="asset-kinds"></div>
        <div class="oc-asset-grid" data-role="asset-grid"></div>
        <div class="oc-resize-v" data-role="assets-resize" role="separator" aria-orientation="horizontal" tabindex="0"
             title="${r("Drag to resize the assets grid — double-click to reset")}" aria-label="${r("Resize the assets grid")}"></div>
        <div class="oc-asset-details" data-role="asset-details"></div>
        <div class="oc-asset-foot">
          <button type="button" class="oc-btn" data-asset-act="asset-add">${r("Add to scene")}</button>
          <span class="oc-asset-status hint" data-role="asset-status"></span>
        </div>
        <input type="file" data-role="asset-import-file" accept=".glb,.fbx" multiple hidden>
      </div>
    </div>`;
}
function Ld() {
  return `
    <aside class="oc-left" data-role="scene-panel" aria-label="${r("Scene")}">
      <div class="oc-left-tabs" data-role="left-tabs" role="tablist">
        <button type="button" class="oc-left-tab active" data-asset-view="scene" role="tab"><i class="pi pi-sitemap" style="font-size:11px"></i> ${r("Outliner")}</button>
        <button type="button" class="oc-left-tab" data-asset-view="assets" role="tab"><i class="pi pi-box" style="font-size:11px"></i> ${r("Assets")}</button>
        <button type="button" class="oc-left-tab oc-tab-subtle" data-asset-view="agent" role="tab" hidden>${r("Agent")}</button>
      </div>
      <div class="oc-left-body" data-role="scene-tab">
      <div class="oc-panel-head">
        <strong>${r("Scene")}</strong>
        <span class="oc-panel-spacer"></span>
        <button class="icon-button" data-act="add-camera" title="${r("Create camera from current view")}"><i class="pi pi-video"></i></button>
        <button class="icon-button" data-act="load-model" title="${r("Import 3D Model (+)")}"><i class="pi pi-plus"></i></button>
      </div>
      <input class="oc-search" data-role="outliner-search" type="search" placeholder="${r("Search")}" aria-label="${r("Filter the outliner")}">
      <div class="oc-outliner-add-bar">
        <details class="toolbar-menu oc-add-menu" data-menu="add-object">
          <summary class="oc-add-summary-btn" title="${r("Add object (+)")}">
            <i class="pi pi-plus" style="font-size:11px"></i>
            <span>${r("Add object")}</span>
            <i class="pi pi-chevron-down" style="font-size:9px;margin-left:auto;opacity:0.7"></i>
          </summary>
          <div class="menu-panel oc-add-menu-panel">
            <div class="oc-add-header">${r("Add object")}</div>
            <button type="button" class="oc-add-menu-item" data-object-type="sphere">
              ${$d} <span>${r("Sphere")}</span>
            </button>
            <button type="button" class="oc-add-menu-item" data-object-type="cube">
              ${_d} <span>${r("Cube")}</span>
            </button>
            <button type="button" class="oc-add-menu-item" data-object-type="pyramid">
              ${Ed} <span>${r("Pyramide")}</span>
            </button>
            <button type="button" class="oc-add-menu-item" data-object-type="sun_light">
              ${Md} <span>${r("Sun light")}</span>
            </button>
            <button type="button" class="oc-add-menu-item" data-object-type="point_light">
              ${Td} <span>${r("Point light")}</span>
            </button>
            <button type="button" class="oc-add-menu-item" data-object-type="spot_light">
              ${Ad} <span>${r("Spot light")}</span>
            </button>
            <button type="button" class="oc-add-menu-item" data-act="add-camera">
              ${Pd} <span>${r("Camera")}</span>
            </button>
            <div class="oc-add-menu-item oc-has-submenu" tabindex="0">
              ${Id} <span>${r("Assets")}</span>
              <i class="pi pi-chevron-right oc-submenu-arrow"></i>
              <div class="oc-add-submenu">
                <button type="button" class="oc-add-menu-item" data-object-type="card"><i class="pi pi-image"></i> <span>${r("Card")}</span></button>
                <button type="button" class="oc-add-menu-item" data-object-type="cylinder"><i class="pi pi-database"></i> <span>${r("Cylinder")}</span></button>
                <button type="button" class="oc-add-menu-item" data-object-type="torus"><i class="pi pi-circle"></i> <span>${r("Torus")}</span></button>
                <button type="button" class="oc-add-menu-item" data-object-type="human"><i class="pi pi-user"></i> <span>${r("Human")}</span></button>
                <button type="button" class="oc-add-menu-item" data-object-type="null"><i class="pi pi-plus"></i> <span>${r("Null")}</span></button>
                <div class="menu-divider"></div>
                <button type="button" class="oc-add-menu-item" data-act="load-model"><i class="pi pi-box"></i> <span>${r("Import 3D Model (+)")}</span></button>
              </div>
            </div>
          </div>
        </details>
      </div>
      <div class="outliner-filter-chips" data-role="outliner-filter-chips">
        <button type="button" class="oc-chip active" data-filter="all">${r("All")}</button>
        <button type="button" class="oc-chip" data-filter="cameras">${r("Cameras")}</button>
        <button type="button" class="oc-chip" data-filter="objects">${r("Objects")}</button>
        <button type="button" class="oc-chip" data-filter="lights">${r("Lights")}</button>
        <button type="button" class="oc-chip" data-filter="hidden">${r("Hidden")}</button>
      </div>
      <div class="oc-batch-toolbar" data-role="outliner-batch-bar" hidden>
        <span class="oc-batch-badge" data-role="batch-count">0 ${r("selected")}</span>
        <div class="oc-batch-actions">
          <button type="button" class="icon-button" data-act="batch-toggle-visibility" title="${r("Toggle visibility (H)")}"><i class="pi pi-eye"></i></button>
          <button type="button" class="icon-button" data-act="batch-toggle-lock" title="${r("Toggle lock (L)")}"><i class="pi pi-lock"></i></button>
          <button type="button" class="icon-button" data-act="batch-duplicate" title="${r("Duplicate selection (Shift+D)")}"><i class="pi pi-copy"></i></button>
          <button type="button" class="icon-button danger" data-act="batch-delete" title="${r("Delete selection (Del)")}"><i class="pi pi-trash"></i></button>
          <button type="button" class="icon-button" data-act="batch-deselect" title="${r("Deselect all (Alt+A)")}"><i class="pi pi-times"></i></button>
        </div>
      </div>
      <div class="scene-tree" data-role="objects"></div>
      <div class="oc-resize-v" data-role="outliner-resize" role="separator" aria-orientation="horizontal" tabindex="0"
           title="${r("Drag to resize the outliner — double-click to reset")}" aria-label="${r("Resize the outliner")}"></div>
      </div>
      ${Fd()}
      ${zd()}
    </aside>`;
}
function Od() {
  return `
    <div class="inspector-tab-content oc-side-body" data-tab-panel="scene">
      <div class="oc-card" data-role="object-panel">
        <div class="oc-card-title" style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <span data-role="selected-name">${r("Object Transform")}</span>
          <div style="display:flex;align-items:center;gap:4px">
            <span class="oc-recon-badge" data-role="object-recon-badge" hidden></span>
            <button class="icon-button oc-lock-btn" type="button" data-act="toggle-object-lock" data-role="object-lock-toggle" title="${r("Lock / unlock object")}"><i class="pi pi-lock-open"></i></button>
          </div>
        </div>
        <div class="oc-field-row" data-role="material-row">
          <span class="oc-field-label">${r("Material")}</span>
          <select data-role="object-material" title="${r("Viewport material")}">
            <option value="textured">${r("Textures")}</option>
            <option value="wireframe_texture">${r("Wireframe + Texture")}</option>
            <option value="checker">${r("Checker")}</option>
            <option value="neutral">${r("Neutral")}</option>
            <option value="wireframe_neutral">${r("Wireframe + Clay")}</option>
            <option value="wireframe">${r("Wireframe")}</option>
            <option value="matte">${r("Matte Dark")}</option>
          </select>
          <input data-role="object-color" type="color" value="#8c929b" title="${r("Object Color")}">
        </div>
        <div class="oc-field-row" data-role="light-props-row" hidden>
          <span class="oc-field-label">${r("Light")}</span>
          <input data-role="object-light-color" type="color" value="#ffffff" title="${r("Light Color")}">
          <select data-role="object-light-role" title="${r("Lighting role")}"
            ><option value="auto">${r("Auto")}</option><option value="key">${r("Key")}</option><option value="fill">${r("Fill")}</option><option value="rim">${r("Rim")}</option><option value="background">${r("Background")}</option><option value="practical">${r("Practical")}</option><option value="environment">${r("Environment")}</option></select>
          <label style="display:flex;align-items:center;gap:3px;font-size:11px;color:var(--oc-text-dim,#94a3b8)">
            ${r("Intensity")}
            <input data-role="object-intensity" type="number" min="0" max="100" step="0.1" value="2.2" style="width:52px">
          </label>
          <label style="display:flex;align-items:center;gap:3px;font-size:11px;color:var(--oc-text-dim,#94a3b8)">
            <input data-role="object-cast-shadow" type="checkbox" checked>
            ${r("Shadow")}
          </label>
        </div>
        <div class="oc-field-row" data-role="spot-props-row" hidden>
          <span class="oc-field-label">${r("Spot Cone")}</span>
          <label style="display:flex;align-items:center;gap:3px;font-size:11px;color:var(--oc-text-dim,#94a3b8)">
            ${r("Angle")}
            <input data-role="object-cone-angle" type="number" min="1" max="90" step="1" value="45" style="width:48px">°
          </label>
          <label style="display:flex;align-items:center;gap:3px;font-size:11px;color:var(--oc-text-dim,#94a3b8)">
            ${r("Soft")}
            <input data-role="object-penumbra" type="number" min="0" max="1" step="0.05" value="0.25" style="width:48px">
          </label>
        </div>
        <div class="oc-field-row">
          <span class="oc-field-label">${r("Parent")}</span>
          <select data-role="object-parent" title="${r("Parent object")}"><option value="">${r("No parent")}</option></select>
        </div>
        <div class="oc-vec-row">
          <span class="oc-channel-key" data-channel="obj-pos" title="${r("Object position key indicator")}">◆</span>
          <span class="oc-field-label">${r("Position")}</span>
          <label class="oc-axis x" title="${r("Scrub X (Shift: 0.01x, Ctrl: 1.0x)")}"><span class="oc-axis-tag">X</span><input data-role="object-x" type="number" step="0.1" aria-label="X"></label>
          <label class="oc-axis y" title="${r("Scrub Y (Shift: 0.01x, Ctrl: 1.0x)")}"><span class="oc-axis-tag">Y</span><input data-role="object-y" type="number" step="0.1" aria-label="Y"></label>
          <label class="oc-axis z" title="${r("Scrub Z (Shift: 0.01x, Ctrl: 1.0x)")}"><span class="oc-axis-tag">Z</span><input data-role="object-z" type="number" step="0.1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="position" title="${r("Reset Position")}">⟲</button>
        </div>
        <div class="oc-vec-row" data-role="rotation-row">
          <span class="oc-channel-key" data-channel="obj-rot" title="${r("Object rotation key indicator")}">◆</span>
          <span class="oc-field-label">${r("Rotation")}</span>
          <label class="oc-axis x" title="${r("Scrub Rot X")}"><span class="oc-axis-tag">X</span><input data-role="object-rx" type="number" step="1" aria-label="X"></label>
          <label class="oc-axis y" title="${r("Scrub Rot Y")}"><span class="oc-axis-tag">Y</span><input data-role="object-ry" type="number" step="1" aria-label="Y"></label>
          <label class="oc-axis z" title="${r("Scrub Rot Z")}"><span class="oc-axis-tag">Z</span><input data-role="object-rz" type="number" step="1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="rotation" title="${r("Reset Rotation")}">⟲</button>
        </div>
        <div class="oc-vec-row" data-role="scale-row">
          <span class="oc-channel-key" data-channel="obj-scale" title="${r("Object scale key indicator")}">◆</span>
          <span class="oc-field-label">${r("Scale")}</span>
          <label class="oc-axis x" title="${r("Scrub Scale X")}"><span class="oc-axis-tag">X</span><input data-role="object-sx" type="number" min="0.01" step="0.1" aria-label="X"></label>
          <label class="oc-axis y" title="${r("Scrub Scale Y")}"><span class="oc-axis-tag">Y</span><input data-role="object-sy" type="number" min="0.01" step="0.1" aria-label="Y"></label>
          <label class="oc-axis z" title="${r("Scrub Scale Z")}"><span class="oc-axis-tag">Z</span><input data-role="object-sz" type="number" min="0.01" step="0.1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="scale" title="${r("Reset Scale")}">⟲</button>
        </div>
        <div class="animation-row" data-role="animation-row" hidden><i class="pi pi-play-circle"></i><select data-role="animation-select" title="${r("Animation clip")}"></select></div>
        <div class="oc-field-row oc-labels-row">
          <span class="oc-field-label">${r("Tags")}</span>
          <input data-role="object-tags" type="text" placeholder="${r("hero, subject")}" title="${r("Machine-semantic tags, comma separated")}" style="flex:1;min-width:0">
        </div>
        <div class="oc-field-row oc-labels-row">
          <span class="oc-field-label">${r("Label")}</span>
          <input data-role="object-annotation" type="text" maxlength="128" placeholder="${r("Visible viewport label")}" style="flex:1;min-width:0">
          <input data-role="object-annotation-color" type="color" value="#8d7ee8" title="${r("Label colour")}">
          <select data-role="object-annotation-anchor" title="${r("Label anchor")}">
            <option value="top">${r("Top")}</option>
            <option value="center">${r("Center")}</option>
            <option value="bottom">${r("Bottom")}</option>
          </select>
        </div>
        <details class="compact-panel oc-rig-mapper" data-role="rig-mapper" hidden>
          <summary><i class="pi pi-sitemap"></i> ${r("Rig Mapper")} <span class="oc-rig-status" data-role="rig-mapper-status"></span></summary>
          <div class="panel-body">
            <div class="oc-rig-actions">
              <button type="button" class="oc-btn" data-rig-act="auto">${r("Auto Map")}</button>
              <button type="button" class="oc-btn" data-rig-act="validate">${r("Validate")}</button>
              <button type="button" class="oc-btn" data-rig-act="save">${r("Save Mapping")}</button>
            </div>
            <div class="oc-rig-grid" data-role="rig-mapper-grid"></div>
          </div>
        </details>
        <div class="oc-pose-editor" data-role="pose-editor" hidden>
          <div class="oc-field-row">
            <span class="oc-field-label">${r("Pose")}</span>
            <select data-role="pose-preset" title="${r("Pose preset")}" style="flex:1;min-width:0"></select>
            <button type="button" class="oc-btn" data-pose-act="edit" title="${r("Toggle FK pose editing")}">${r("Edit Pose")}</button>
            <button type="button" class="oc-btn" data-pose-act="save" title="${r("Save the current pose")}">${r("Save Pose…")}</button>
          </div>
          <div class="oc-vec-row oc-pose-joint" data-role="pose-joint-row" hidden>
            <span class="oc-field-label"><span data-role="pose-joint-name">joint</span></span>
            <label class="oc-axis x"><span class="oc-axis-tag">X</span><input data-role="pose-rot-x" type="number" step="1" aria-label="X"></label>
            <label class="oc-axis y"><span class="oc-axis-tag">Y</span><input data-role="pose-rot-y" type="number" step="1" aria-label="Y"></label>
            <label class="oc-axis z"><span class="oc-axis-tag">Z</span><input data-role="pose-rot-z" type="number" step="1" aria-label="Z"></label>
          </div>
        </div>
        <div class="oc-motion-editor" data-role="motion-editor" hidden>
          <div class="oc-field-row">
            <span class="oc-field-label">${r("Motion")}</span>
            <select data-role="motion-clip" title="${r("Animation clip")}" style="flex:1;min-width:0"></select>
          </div>
          <div class="oc-field-row oc-motion-timing">
            <label class="oc-motion-num">${r("Start")}<input data-role="motion-start" type="number" step="1" min="0"></label>
            <label class="oc-motion-num">${r("End")}<input data-role="motion-end" type="number" step="1" min="0"></label>
            <label class="oc-motion-num">${r("Speed")}<input data-role="motion-speed" type="number" step="0.05" min="0.05" max="8"></label>
            <label class="oc-motion-check"><input data-role="motion-loop" type="checkbox" checked> ${r("Loop")}</label>
          </div>
          <div class="oc-field-row">
            <button type="button" class="oc-btn" data-motion-act="bake">${r("Bake current frame to pose")}</button>
          </div>
        </div>
      </div>
      <div class="oc-field-row"><span class="oc-field-label">${r("Upstream reference")}</span>
        <select data-role="reference-select"><option value="0">${r("Upstream 1")}</option></select>
      </div>
    </div>`;
}
function Kd() {
  return `
    <div class="inspector-tab-content oc-side-body motion-panel" data-tab-panel="motion" hidden>

      <div class="oc-section">${r("Create Motion")} <span class="motion-badge experimental">EXPERIMENTAL</span></div>
      <p class="motion-experimental-note">${r("Motion Tracks are experimental and may change before a stable release.")}</p>
      <div class="motion-create-grid">
        <button type="button" class="motion-create-btn" data-motion-create="draw">
          <i class="pi pi-pencil"></i><b>${r("Draw Path")}</b><small>${r("Draw movement onscreen")}</small>
        </button>
        <button type="button" class="motion-create-btn" data-motion-create="object">
          <i class="pi pi-bullseye"></i><b>${r("Track Object")}</b><small>${r("Follow a scene object")}</small>
        </button>
        <button type="button" class="motion-create-btn" data-motion-create="world">
          <i class="pi pi-plus-circle"></i><b>${r("World Point")}</b><small>${r("Track a fixed 3D point")}</small>
        </button>
        <button type="button" class="motion-create-btn" data-motion-create="anchor">
          <i class="pi pi-map-marker"></i><b>${r("Screen Anchor")}</b><small>${r("Fixed screen position")}</small>
        </button>
      </div>

      <div class="motion-creating" data-role="motion-creating" hidden>
        <span data-role="motion-creating-label">${r("Drawing motion")}</span>
        <button type="button" class="icon-button" data-motion-create-cancel title="${r("Cancel (Esc)")}"><i class="pi pi-times"></i></button>
      </div>

      <div class="oc-section">${r("Tracks")}</div>
      <div class="motion-empty" data-role="motion-layers-empty">
        ${r("No motion tracks yet. Control subject movement independently from the camera.")}
      </div>
      <div class="motion-layer-list" data-role="motion-layers"></div>

      <div class="oc-section">${r("Path Preview")}</div>
      <div class="motion-preview-wrap" title="${r("Motion paths in screen space. Click a path to select it.")}">
        <canvas class="motion-preview" data-role="motion-preview"></canvas>
        <div class="motion-preview-empty" data-role="motion-preview-empty">${r("Motion paths appear here in screen space.")}</div>
      </div>

      <div class="oc-card motion-selected" data-role="motion-selected" hidden>
        <div class="oc-card-title">
          <span data-role="motion-sel-name">${r("Selected Track")}</span>
          <span class="motion-badge" data-role="motion-sel-type">DRAW</span>
        </div>
        <div class="motion-sel-warn" data-role="motion-sel-warn" hidden></div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Binding")}</span>
          <span data-role="motion-sel-binding" class="oc-field-value">${r("Screen")}</span>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Timing")}</span>
          <span class="oc-field-value"><span data-role="motion-sel-start">0</span> &ndash; <span data-role="motion-sel-end">0</span></span>
        </div>
        <div class="motion-layer-controls">
          <select data-role="motion-interpolation" title="${r("Motion interpolation")}">
            <option value="linear">${r("Linear")}</option><option value="smooth">${r("Smooth")}</option><option value="hold">${r("Hold")}</option>
          </select>
          <label title="${r("Motion key visibility")}"><input data-role="motion-key-visible" type="checkbox" checked> ${r("Visible")}</label>
          <button class="icon-button" data-motion-layer-action="toggle" title="${r("Enable or disable motion layer")}"><i class="pi pi-eye"></i></button>
          <button class="icon-button" data-motion-layer-action="delete" title="${r("Delete motion layer")}"><i class="pi pi-trash"></i></button>
        </div>
        <button type="button" class="motion-fit-btn" data-motion-layer-action="retime" title="${r("Remap keys onto the current playback range")}">
          <i class="pi pi-clock"></i> ${r("Fit to Playback Range")}
        </button>
      </div>

      <details class="oc-more motion-advanced">
        <summary>${r("Advanced")} &middot; ${r("Camera Motion Field")} <span class="motion-badge experimental">EXPERIMENTAL</span></summary>
        <div class="motion-preset-bar" aria-label="${r("Camera field presets")}">
          <button data-motion-preset="balanced" title="${r("Balanced camera field")}">${r("Balanced")}</button>
          <button data-motion-preset="foreground" title="${r("Foreground camera field")}">${r("Foreground")}</button>
          <button data-motion-preset="subject" title="${r("Subject camera field")}">${r("Subject")}</button>
          <button data-motion-preset="ground_parallax" title="${r("Ground parallax camera field")}">${r("Ground")}</button>
          <button data-motion-preset="depth_layers" title="${r("Depth layers camera field")}">${r("Depth")}</button>
        </div>
      </details>

      <div class="oc-section">${r("Model Compatibility")}</div>
      <div class="motion-compat">
        <div><i class="pi pi-check"></i> Wan Move</div>
        <div><i class="pi pi-check"></i> Wan Track</div>
        <div><i class="pi pi-check"></i> ATI</div>
        <div><i class="pi pi-check"></i> LTX Motion</div>
        <p>${r("Motion Tracks are consumed by screen-track profiles. Generic video does not use them directly.")}</p>
      </div>
    </div>`;
}
function Dd() {
  const e = Jc.map((t) => `<button data-lens="${t}">${t}mm</button>`).join("");
  return `
    <div class="inspector-tab-content oc-side-body" data-tab-panel="camera" hidden>
      <div class="oc-card">
        <div class="oc-card-title"><i class="pi pi-video"></i> <span data-role="inspector-camera-name">${r("Camera")}</span>
          <input data-role="camera-color" type="color" value="#4aa3ef" title="${r("Camera Color")}">
        </div>

        <div class="oc-section">${r("Lens")}</div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Sensor / Gate")}</span>
          <select data-role="camera-sensor-preset">
            <option value="custom">${r("Custom")}</option>
            <option value="full_frame">${r("Full Frame 35mm (36×24)")}</option>
            <option value="super_35">${r("Super 35 (24.89×18.66)")}</option>
            <option value="m43">${r("Micro 4/3 (17.3×13)")}</option>
            <option value="cinema_16_9">${r("16:9 Digital Cinema")}</option>
            <option value="mobile_9_16">${r("Mobile 9:16 Vertical")}</option>
          </select>
        </div>
        <div class="oc-field-row oc-scrub-field">
          <span class="oc-channel-key" data-channel="focal" title="${r("Animated channel key indicator")}">◆</span>
          <span class="oc-field-label" title="${r("Click and drag to scrub Focal Length")}">${r("Focal Length")}</span>
          <input data-role="camera-focal" type="number" min="4" max="800" step="0.5"><span class="oc-unit">mm</span>
        </div>
        <div class="oc-field-row oc-scrub-field">
          <span class="oc-field-label" title="${r("Field of View")}">${r("FOV")}</span>
          <input data-role="camera-fov" type="number" min="5" max="150" step="0.1"><span class="oc-unit">°</span>
        </div>
        <div class="oc-lens-presets">${e}</div>
        <details class="oc-quick-camera" data-role="quick-camera">
          <summary>${r("Quick Camera")}</summary>
          <div class="oc-lens-presets">
            <button type="button" data-camera-preset="front">${r("Front")}</button>
            <button type="button" data-camera-preset="front_left_three_quarter">${r("Front 3/4 L")}</button>
            <button type="button" data-camera-preset="front_right_three_quarter">${r("Front 3/4 R")}</button>
            <button type="button" data-camera-preset="left_profile">${r("Profile L")}</button>
            <button type="button" data-camera-preset="right_profile">${r("Profile R")}</button>
            <button type="button" data-camera-preset="back">${r("Back")}</button>
            <button type="button" data-camera-preset="top">${r("Top")}</button>
            <button type="button" data-camera-preset="low">${r("Low")}</button>
          </div>
        </details>

        <div class="oc-section">${r("Transform")}</div>
        <div class="oc-vec-row">
          <span class="oc-channel-key" data-channel="pos" title="${r("Position key indicator")}">◆</span>
          <span class="oc-field-label">${r("Position")}</span>
          <label class="oc-axis x" title="${r("Scrub X (Shift: 0.01x, Ctrl: 1.0x)")}"><span class="oc-axis-tag">X</span><input data-role="camera-px" type="number" step="0.1" aria-label="X"></label>
          <label class="oc-axis y" title="${r("Scrub Y (Shift: 0.01x, Ctrl: 1.0x)")}"><span class="oc-axis-tag">Y</span><input data-role="camera-py" type="number" step="0.1" aria-label="Y"></label>
          <label class="oc-axis z" title="${r("Scrub Z (Shift: 0.01x, Ctrl: 1.0x)")}"><span class="oc-axis-tag">Z</span><input data-role="camera-pz" type="number" step="0.1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="camera-pos" title="${r("Reset Position")}">⟲</button>
        </div>
        <div class="oc-vec-row">
          <span class="oc-channel-key" data-channel="target" title="${r("Target key indicator")}">◆</span>
          <span class="oc-field-label">${r("Target XYZ")}</span>
          <label class="oc-axis x" title="${r("Scrub Target X")}"><span class="oc-axis-tag">X</span><input data-role="camera-tx" type="number" step="0.1" aria-label="X"></label>
          <label class="oc-axis y" title="${r("Scrub Target Y")}"><span class="oc-axis-tag">Y</span><input data-role="camera-ty" type="number" step="0.1" aria-label="Y"></label>
          <label class="oc-axis z" title="${r("Scrub Target Z")}"><span class="oc-axis-tag">Z</span><input data-role="camera-tz" type="number" step="0.1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="camera-target" title="${r("Reset Target")}">⟲</button>
        </div>
        <div class="oc-vec-row" title="${r("Pitch/Yaw/Roll: an alternative to Target XYZ, aiming the camera directly like a Maya/Blender rotate channel. Editing either one keeps the other in sync.")}">
          <span class="oc-channel-key" data-channel="rot" title="${r("Rotation key indicator")}">◆</span>
          <span class="oc-field-label">${r("Rotation")}</span>
          <label class="oc-axis x" title="${r("Scrub Pitch X")}"><span class="oc-axis-tag">X</span><input data-role="camera-rx" type="number" min="-90" max="90" step="1" aria-label="X"></label>
          <label class="oc-axis y" title="${r("Scrub Yaw Y")}"><span class="oc-axis-tag">Y</span><input data-role="camera-ry" type="number" step="1" aria-label="Y"></label>
          <label class="oc-axis z" title="${r("Scrub Roll Z")}"><span class="oc-axis-tag">Z</span><input data-role="camera-rz" type="number" min="-180" max="180" step="1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="rotation" title="${r("Reset Rotation")}">⟲</button>
        </div>
        <div class="oc-field-row oc-scrub-field">
          <span class="oc-channel-key" data-channel="roll" title="${r("Roll key indicator")}">◆</span>
          <span class="oc-field-label" title="${r("Click and drag to scrub Roll")}">${r("Roll")}</span>
          <input data-role="camera-roll" type="number" min="-180" max="180" step="0.1"><span class="oc-unit">°</span>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Look At")}</span>
          <select data-role="camera-target-object" title="${r("Track / Follow Moving Target Object")}">
            <option value="">${r("Manual Target (No Tracking)")}</option>
          </select>
        </div>
        <div class="oc-field-row" data-role="camera-aim-bone-row" hidden><span class="oc-field-label">${r("Aim Bone")}</span>
          <select data-role="camera-aim-bone" title="${r("Aim at a bone inside the tracked rig instead of its origin")}">
            <option value="">${r("Whole object")}</option>
          </select>
        </div>

        <div class="oc-section">${r("Motion")}</div>
        <div class="oc-field-row oc-slider-row"><span class="oc-field-label">${r("Path Smoothing")}</span>
          <input data-role="path-smoothing" type="range" min="0" max="100" step="1" value="0">
          <span class="oc-slider-value" data-role="path-smoothing-value">0%</span>
        </div>
        <div class="oc-field-row oc-slider-row"><span class="oc-field-label">${r("Simplify Keys")}</span>
          <input data-role="key-simplify" type="range" min="0" max="100" step="1" value="0" title="${r("Drop keys that barely change the motion. Replayed from the pre-simplify keys, so 0% restores them.")}">
          <span class="oc-slider-value" data-role="key-simplify-value">${r("Off")}</span>
        </div>
        <div class="oc-field-row">
          <span class="oc-field-label">${r("Keys")} <span data-role="key-count">0</span></span>
          <select data-role="key-op-scope" title="${r("Which tracks the key operations act on")}">
            <option value="camera">${r("Active camera")}</option>
            <option value="all_cameras">${r("All cameras")}</option>
            <option value="object">${r("Active object")}</option>
          </select>
          <button data-act="keys-reduce" title="${r("Decimate down to a target key count")}"><i class="pi pi-minus-circle"></i> ${r("Reduce…")}</button>
          <button data-act="keys-clean" title="${r("Remove duplicate, too-close and redundant keys")}"><i class="pi pi-filter"></i> ${r("Clean")}</button>
        </div>

        <div class="oc-card-actions">
          <button class="primary" data-act="key" title="${r("Insert / Update Keyframe at Playhead (I)")}"><i class="pi pi-key"></i> ${r("Insert Key (I)")}</button>
          <button data-act="reset-camera" title="${r("Reset active camera")}"><i class="pi pi-refresh"></i> ${r("Reset Cam")}</button>
        </div>
      </div>

      <details class="oc-more" data-density-min="advanced"><summary>${r("Projection & Clipping")}</summary>
        <div class="oc-field-row"><span class="oc-field-label">${r("Projection")}</span>
          <select data-role="camera-type"><option value="perspective">${r("Perspective")}</option><option value="orthographic">${r("Orthographic")}</option></select>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Near Clip")}</span><input data-role="camera-near" type="number" min="0.0001" step="0.001"></div>
        <div class="oc-field-row oc-chip-row"><span class="oc-field-label">${r("Near Presets")}</span>
          <div class="oc-chip-group">
            <button type="button" class="oc-chip-btn" data-act="set-near-preset" data-near="0.001" title="${r("Interior (0.001)")}">0.001</button>
            <button type="button" class="oc-chip-btn" data-act="set-near-preset" data-near="0.01" title="${r("Standard (0.01)")}">0.01</button>
            <button type="button" class="oc-chip-btn" data-act="set-near-preset" data-near="0.1" title="${r("Large (0.1)")}">0.1</button>
          </div>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Far Clip")}</span><input data-role="camera-far" type="number" min="0.0002" step="1"></div>
      </details>
    </div>`;
}
function Rd() {
  return `
    <div class="inspector-tab-content oc-side-body" data-tab-panel="display" hidden>
      <div class="oc-card key-editor" data-role="key-editor" data-empty="true">
        <div class="oc-card-title"><i class="pi pi-key"></i> <span data-role="selected-key-label">${r("Key @ 0")}</span></div>
        <div class="oc-card-actions oc-key-actions">
          <button class="icon-button" data-act="update-key" title="${r("Update key from current 3D view")}"><i class="pi pi-refresh"></i></button>
          <button class="icon-button" data-act="view-key" title="${r("Jump Playhead & View to Key")}"><i class="pi pi-eye"></i></button>
          <button class="icon-button" data-act="copy-key" title="${r("Copy Keyframe (Ctrl+C)")}"><i class="pi pi-copy"></i></button>
          <button class="icon-button" data-act="paste-key" title="${r("Paste Keyframe at Playhead (Ctrl+V)")}"><i class="pi pi-clipboard"></i></button>
          <button class="icon-button" data-act="delete-key" title="${r("Delete Selected Keyframe (Del / Backspace)")}"><i class="pi pi-trash"></i></button>
        </div>
        <div class="key-nav-row" style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin:6px 0">
          <button type="button" class="icon-button" data-act="shot-prev-key" title="${r("Previous Keyframe")}"><i class="pi pi-step-backward"></i></button>
          <button type="button" class="icon-button" data-act="shot-prev-frame" title="${r("Previous Frame (-1f)")}"><i class="pi pi-chevron-left"></i></button>
          <span class="key-timecode-badge" data-role="key-timecode" style="font:10.5px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--oc-text-dim)">00:00:00:00 (0f)</span>
          <button type="button" class="icon-button" data-act="shot-next-frame" title="${r("Next Frame (+1f)")}"><i class="pi pi-chevron-right"></i></button>
          <button type="button" class="icon-button" data-act="shot-next-key" title="${r("Next Keyframe")}"><i class="pi pi-step-forward"></i></button>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Frame")}</span><input data-role="key-frame" type="number" min="0" value="0"></div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Interpolation")}</span>
          <select data-role="key-interp">
            <option value="ease">${r("Ease")}</option><option value="smooth">${r("Smooth")}</option>
            <option value="bezier">${r("Bezier")}</option><option value="linear">${r("Linear")}</option>
            <option value="ease_in">${r("Ease In")}</option><option value="ease_out">${r("Ease Out")}</option>
            <option value="hold">${r("Hold")}</option>
            <option value="sine">${r("Sine")}</option><option value="cubic">${r("Cubic")}</option>
            <option value="quintic">${r("Quintic")}</option><option value="expo">${r("Expo")}</option>
            <option value="back">${r("Back")}</option>
          </select>
        </div>
        <div class="key-interp-buttons">
          <button type="button" class="key-interp-btn active" data-interp="ease">${r("Ease")}</button>
          <button type="button" class="key-interp-btn" data-interp="smooth">${r("Smooth")}</button>
          <button type="button" class="key-interp-btn" data-interp="bezier">${r("Bezier")}</button>
          <button type="button" class="key-interp-btn" data-interp="linear">${r("Linear")}</button>
          <button type="button" class="key-interp-btn" data-interp="ease_in">${r("Ease In")}</button>
          <button type="button" class="key-interp-btn" data-interp="ease_out">${r("Ease Out")}</button>
          <button type="button" class="key-interp-btn" data-interp="hold">${r("Hold")}</button>
          <button type="button" class="key-interp-btn" data-interp="sine">${r("Sine")}</button>
          <button type="button" class="key-interp-btn" data-interp="cubic">${r("Cubic")}</button>
          <button type="button" class="key-interp-btn" data-interp="quintic">${r("Quintic")}</button>
          <button type="button" class="key-interp-btn" data-interp="expo">${r("Expo")}</button>
          <button type="button" class="key-interp-btn" data-interp="back">${r("Back")}</button>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Tangents")}</span>
          <select data-role="key-tangent-mode" title="${r("Tangent mode for Bezier curves")}">
            <option value="auto">${r("Auto")}</option>
            <option value="clamped">${r("Clamped")}</option>
            <option value="vector">${r("Vector")}</option>
            <option value="free">${r("Free")}</option>
            <option value="aligned">${r("Aligned")}</option>
            <option value="flat">${r("Flat")}</option>
          </select>
        </div>
        <div class="key-tangent-buttons" style="display:flex;flex-wrap:wrap;gap:3px;margin:3px 0 6px">
          <button type="button" class="key-tangent-btn active" data-tangent="auto">${r("Auto")}</button>
          <button type="button" class="key-tangent-btn" data-tangent="clamped">${r("Clamped")}</button>
          <button type="button" class="key-tangent-btn" data-tangent="vector">${r("Vector")}</button>
          <button type="button" class="key-tangent-btn" data-tangent="free">${r("Free")}</button>
          <button type="button" class="key-tangent-btn" data-tangent="aligned">${r("Aligned")}</button>
          <button type="button" class="key-tangent-btn" data-tangent="flat">${r("Flat")}</button>
        </div>
        <div class="oc-vec-row"><span class="oc-field-label">${r("Position")}</span>
          <label class="oc-axis x"><span class="oc-axis-tag">X</span><input data-role="key-px" type="number" step="0.1" aria-label="X"></label>
          <label class="oc-axis y"><span class="oc-axis-tag">Y</span><input data-role="key-py" type="number" step="0.1" aria-label="Y"></label>
          <label class="oc-axis z"><span class="oc-axis-tag">Z</span><input data-role="key-pz" type="number" step="0.1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="camera-pos" title="${r("Reset Position")}">⟲</button>
        </div>
        <div class="oc-vec-row"><span class="oc-field-label">${r("Target XYZ")}</span>
          <label class="oc-axis x"><span class="oc-axis-tag">X</span><input data-role="key-tx" type="number" step="0.1" aria-label="X"></label>
          <label class="oc-axis y"><span class="oc-axis-tag">Y</span><input data-role="key-ty" type="number" step="0.1" aria-label="Y"></label>
          <label class="oc-axis z"><span class="oc-axis-tag">Z</span><input data-role="key-tz" type="number" step="0.1" aria-label="Z"></label>
          <button type="button" class="oc-axis-reset" data-act="reset-vector" data-target="camera-target" title="${r("Reset Target")}">⟲</button>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("FOV")}</span><input data-role="key-fov" type="number" min="5" max="150" step="0.1"></div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Roll")}</span><input data-role="key-roll" type="number" min="-180" max="180" step="0.1"></div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Zoom")}</span><input data-role="key-zoom" type="number" min="0.01" step="0.05"></div>
        <div class="oc-field-row" data-role="key-timing-weight-row" title="${r("Authoring preference used by Redistribute Timing; does not change playback speed by itself")}">
          <span class="oc-field-label">${r("Timing Weight")}</span><input data-role="key-timing-weight" type="number" min="0.1" max="10" step="0.1">
        </div>
        <div class="oc-card-actions">
          <button type="button" class="icon-button" data-act="redistribute-key-timing" title="${r("Redistribute this camera's key timing across its current frame range using each key's Timing Weight")}">
            <i class="pi pi-sliders-h"></i> ${r("Redistribute Timing")}
          </button>
        </div>
        <div class="oc-path-diagnostics" data-role="path-diagnostics-list" hidden></div>
        <details class="oc-more" data-density-min="advanced"><summary>${r("Projection & Clipping")}</summary>
          <div class="oc-field-row"><span class="oc-field-label">${r("Camera")}</span>
            <select data-role="key-camera-type"><option value="perspective">${r("Perspective")}</option><option value="orthographic">${r("Orthographic")}</option></select>
          </div>
          <div class="oc-field-row"><span class="oc-field-label">${r("Near Clip")}</span><input data-role="key-near" type="number" min="0.0001" step="0.001"></div>
          <div class="oc-field-row"><span class="oc-field-label">${r("Far Clip")}</span><input data-role="key-far" type="number" min="0.0002" step="1"></div>
        </details>
      </div>
    </div>`;
}
function Nd() {
  return `
    <div class="inspector-tab-content oc-side-body" data-tab-panel="health" data-density-min="animation" hidden>
      <div class="oc-card oc-health">
        <div class="oc-card-title"><i class="pi pi-heart"></i> ${r("Camera Health")}
          <div class="oc-health-header-badges" style="display:flex;align-items:center;gap:5px;margin-left:auto">
            <span class="oc-health-score-badge" data-role="health-score-badge">100% (A)</span>
            <span class="oc-health-badge" data-role="health-badge">${r("Checking")}</span>
          </div>
        </div>
        <div class="oc-field-row"><span class="oc-field-label">${r("Target model")}</span>
          <select data-role="health-profile" title="${r("Grade the shot against this model's recommended limits")}"></select>
        </div>
        <div data-role="health-body"></div>
      </div>
    </div>`;
}
function qd() {
  return `
    <div class="viewport-inspector oc-side" data-role="viewport-inspector">
      <div class="oc-inspector-head oc-side-tabs">
        <strong class="oc-inspector-title" data-role="inspector-title">${r("Inspector")}</strong>
        <span class="oc-panel-spacer"></span>
        <button class="oc-mode-btn inspector-tab" data-inspector-mode="motion" data-tab="motion" aria-pressed="false">${r("Motion")}</button>
        <button class="oc-mode-btn inspector-tab" data-inspector-mode="shot" data-tab="display" aria-pressed="false">${r("Shot")}</button>
        <button class="oc-mode-btn inspector-tab" data-inspector-mode="health" data-tab="health" data-density-min="animation" aria-pressed="false">${r("Health")}</button>
      </div>
      ${Od()}
      ${Kd()}
      ${Dd()}
      ${Rd()}
      ${Nd()}
    </div>`;
}
function Bd() {
  return `
    <div class="oc-preview camera-view-row" data-role="camera-view-row">
      <div class="oc-preview-head">
        <span data-role="preview-title">${r("Camera")}</span>
        <button class="camera-strip-close" data-act="toggle-camera-view" title="${r("Hide camera previews")}"><i class="pi pi-times"></i></button>
      </div>
      <div class="camera-preview-strip" data-role="camera-previews"></div>
    </div>`;
}
function Wd() {
  return `
    <div class="row timeline-toolbar oc-transport">
      <div class="timeline-group" title="${r("Playback Transport")}">
        <button class="icon-button" data-act="key-first" title="${r("First Frame (Home)")}" aria-label="${r("Go to first frame")}"><i class="pi pi-step-backward-alt"></i></button>
        <button class="icon-button" data-act="previous-key" title="${r("Previous Keyframe (, / Up Arrow)")}" aria-label="${r("Previous keyframe")}"><i class="pi pi-fast-backward"></i></button>
        <button class="icon-button" data-act="previous-frame" title="${r("Previous Frame (Left Arrow)")}" aria-label="${r("Previous frame")}"><i class="pi pi-step-backward"></i></button>
        <button class="icon-button primary-play oc-play" data-act="play" title="${r("Play / Stop (Space)")}" aria-label="${r("Play timeline")}"><i class="pi pi-play"></i></button>
        <button class="icon-button" data-act="next-frame" title="${r("Next Frame (Right Arrow)")}" aria-label="${r("Next frame")}"><i class="pi pi-step-forward"></i></button>
        <button class="icon-button" data-act="next-key" title="${r("Next Keyframe (. / Down Arrow)")}" aria-label="${r("Next keyframe")}"><i class="pi pi-fast-forward"></i></button>
        <button class="icon-button" data-act="key-last" title="${r("Last Frame (End)")}" aria-label="${r("Go to last frame")}"><i class="pi pi-step-forward-alt"></i></button>
        <button class="icon-button" data-act="loop" title="${r("Toggle Loop Playback")}" aria-label="${r("Loop playback")}" aria-pressed="false"><i class="pi pi-replay"></i></button>
      </div>

      <span class="oc-frame-counter">
        <input data-role="frame" type="number" min="0" value="0" aria-label="${r("Frame")}">
        <span class="oc-frame-total" data-role="frame-total">/ 120</span>
      </span>
      <button class="oc-timecode" data-role="time" data-act="toggle-timecode" title="${r("Click to toggle Time / Timecode")}">00:00.000</button>

      <span class="oc-transport-spacer"></span>

      <div class="timeline-group" title="${r("Keyframe Tools")}">
        <button class="icon-button primary-key oc-key" data-act="key" title="${r("Insert / Update Keyframe at Playhead (I)")}" aria-label="${r("Insert or update key")}"><span class="oc-diamond"></span> ${r("Key")}</button>
        <button class="icon-button auto-key-btn" data-act="auto-key" title="${r("Auto-Key: Records moves live while scrubbing/navigating")}" aria-label="${r("Toggle Auto Key")}" aria-pressed="false"><i class="pi pi-circle-fill"></i></button>
      </div>
      <label class="oc-fps">${r("FPS")} <input data-role="timeline-fps" type="number" min="1" max="120" step="1" value="24"></label>

      <details class="toolbar-menu oc-overflow" data-menu="timeline">
        <summary title="${r("Timeline options")}"><i class="pi pi-ellipsis-h"></i></summary>
        <div class="menu-panel right">
          <div class="menu-title">${r("Range & Duration")}</div>
          <label>${r("Dur")} <input data-role="duration-seconds" type="number" min="0.25" max="120" step="0.25" value="5"></label>
          <div class="menu-row">
            <button data-act="range-start" title="${r("Set In Point at Playhead ([)")}">[</button>
            <button data-act="range-end" title="${r("Set Out Point at Playhead (])")}">]</button>
            <button data-act="range-clear" title="${r("Clear Playback Range")}"><i class="pi pi-times"></i></button>
          </div>
          <div class="menu-divider"></div><div class="menu-title">${r("Snapping")}</div>
          <div class="menu-row">
            <button data-act="toggle-snap" title="${r("Toggle Snapping")}" aria-pressed="true"><i class="pi pi-thumbtack"></i> ${r("Snap")}</button>
            <input data-role="snap-frames" type="number" min="1" max="24" step="1" value="1">
          </div>
          <div class="menu-divider"></div>
          <button data-act="fit-timeline" title="${r("Fit Timeline to View (F)")}"><i class="pi pi-arrows-alt"></i> ${r("Fit Timeline to View (F)")}</button>
          <span class="timeline-summary" data-role="timeline-summary">${r("1 key")}</span>
        </div>
      </details>
    </div>`;
}
function Vd() {
  return `
    <div class="oc-dope">
      <div class="oc-dope-body">
        <div class="oc-dope-labels">${zs.map((t) => `
          <label class="oc-dope-label" style="--channel-color:${t.color}">
            <input type="checkbox" data-dope-channel="${t.id}" checked>
            <span>${r(t.label)}</span>
          </label>`).join("")}</div>
        <div class="oc-dope-tracks" data-role="dope-tracks" tabindex="-1">
          <div class="oc-ruler" data-role="ruler" title="${r("Drag to scrub the timeline")}"></div>
          <div class="keys" data-role="keys" tabindex="0" aria-label="${r("Camera keyframe timeline")}"></div>
          <div class="oc-dope-rows" data-role="dope-rows"></div>
          <span class="oc-playhead-line" data-role="dope-playhead"></span>
        </div>
      </div>
      <input class="oc-scrub oc-sr-only" data-role="scrub" type="range" min="0" max="119" value="0" aria-label="${r("Scrub the timeline")}">
    </div>`;
}
function Hd() {
  return `
    <div class="oc-graph-head">
      <span class="oc-graph-tabs" data-role="graph-tabs">
        <button class="oc-graph-tab active" data-graph-tab="dope" aria-pressed="true" title="${r("Per-object/camera keyframe sheet")}">${r("Timeline")}</button>
        <button class="oc-graph-tab" data-graph-tab="curves" aria-pressed="false" data-density-min="animation" title="${r("Edit animation curves")}"><strong>${r("Graph")}</strong></button>
        <button class="oc-graph-tab" data-graph-tab="sequence" aria-pressed="false" data-density-min="animation" title="${r("Cut the timeline into shots, one camera per range")}">${r("Sequence")}</button>
      </span>
      <span class="hint">${r("MMB/Alt-drag: Pan · Scroll: Zoom · Box Select: Drag · Drag Point: Retime/Value · Right-click: Menu")}</span>
    </div>`;
}
function Ud() {
  return `
    <div class="curve-toolbar oc-graph-toolbar" data-role="graph-toolbar" data-density-min="animation" hidden>
      <select data-role="curve-group" title="${r("Choose the animated channels displayed in the graph")}">
        <option value="camera">${r("Camera (Position, Focal, Roll)")}</option>
        <option value="position">${r("Position XYZ")}</option>
        <option value="target">${r("Target XYZ")}</option>
        <option value="lens">${r("FOV / Roll / Zoom")}</option>
        <option value="timing">${r("Timing / Speed")}</option>
      </select>
      <span class="oc-graph-spacer"></span>
      <span data-role="time-remap-controls" hidden style="align-items:center;gap:5px">
        <select data-role="time-remap-preset" title="${r("Timing preset")}">
          <option value="custom">${r("Custom")}</option>
          <option value="constant">${r("Constant")}</option>
          <option value="ease_in">${r("Ease In")}</option>
          <option value="ease_out">${r("Ease Out")}</option>
          <option value="ease_in_out">${r("Ease In/Out")}</option>
        </select>
        <label title="${r("Blend the timing preset with the currently authored weights")}">${r("Strength")}
          <input data-role="time-remap-strength" type="range" min="0" max="100" step="1" value="100">
        </label>
        <output data-role="time-remap-strength-out">100%</output>
        <button type="button" data-act="time-remap-apply" title="${r("Bake Timing Weights into camera keyframe times")}">${r("Apply Remap")}</button>
      </span>
      <span class="oc-graph-spacer"></span>
      <div class="oc-graph-modes" data-role="curve-modes">
        <button class="curve-mode" data-tangent-mode="auto" title="${r("Automatic smooth tangents")}">${r("Auto")}</button>
        <button class="curve-mode" data-curve-mode="smooth" title="${r("Smooth interpolation after the selected key")}">${r("Smooth")}</button>
        <button class="curve-mode" data-curve-mode="linear" title="${r("Straight interpolation after the selected key")}">${r("Linear")}</button>
      </div>
      <button class="curve-mode" data-act="curve-zoom-in" disabled title="${r("Zoom in curve editor (Mouse wheel)")}"><i class="pi pi-search-plus"></i></button>
      <button class="curve-mode" data-act="curve-zoom-out" disabled title="${r("Zoom out curve editor")}"><i class="pi pi-search-minus"></i></button>
      <button class="curve-mode" data-act="curve-fit" disabled title="${r("Fit curves to view")}"><i class="pi pi-arrows-alt"></i></button>
      <button class="curve-mode active" data-act="curve-handles" disabled aria-pressed="true" title="${r("Show or hide Bézier tangent handles")}"><i class="pi pi-share-alt"></i></button>
      <details class="toolbar-menu oc-overflow" data-menu="curve">
        <summary title="${r("Interpolation & tangents")}"><i class="pi pi-ellipsis-h"></i></summary>
        <div class="menu-panel right">
          <div class="menu-title">${r("Interpolation")}</div>
          <div class="menu-grid">
            <button class="curve-mode" data-curve-mode="bezier">${r("Bezier")}</button>
            <button class="curve-mode" data-curve-mode="ease">${r("Ease In/Out")}</button>
            <button class="curve-mode" data-curve-mode="ease_in">${r("Ease In")}</button>
            <button class="curve-mode" data-curve-mode="ease_out">${r("Ease Out")}</button>
            <button class="curve-mode" data-curve-mode="sine">${r("Sine")}</button>
            <button class="curve-mode" data-curve-mode="cubic">${r("Cubic")}</button>
            <button class="curve-mode" data-curve-mode="quintic">${r("Quintic")}</button>
            <button class="curve-mode" data-curve-mode="expo">${r("Expo")}</button>
            <button class="curve-mode" data-curve-mode="back">${r("Back")}</button>
            <button class="curve-mode" data-curve-mode="hold">${r("Hold / Step")}</button>
          </div>
          <div class="menu-divider"></div><div class="menu-title">${r("Tangents")}</div>
          <div class="menu-grid">
            <button class="curve-mode" data-tangent-mode="clamped">${r("Clamped")}</button>
            <button class="curve-mode" data-tangent-mode="vector">${r("Vector")}</button>
            <button class="curve-mode" data-tangent-mode="free">${r("Free")}</button>
            <button class="curve-mode" data-tangent-mode="aligned">${r("Aligned")}</button>
            <button class="curve-mode" data-tangent-mode="flat">${r("Flat")}</button>
          </div>
        </div>
      </details>
    </div>`;
}
function Gd() {
  return `
    <div class="oc-lower">
      ${Bd()}
      <div class="oc-resize-h" data-role="preview-resize" role="separator" aria-orientation="vertical" tabindex="0"
           title="${r("Drag to resize the camera view — double-click to reset")}" aria-label="${r("Resize the camera view")}"></div>
      <div class="timeline oc-timeline">
        ${Wd()}
        <div class="curve-editor">
          ${Hd()}
          ${Ud()}
          <div class="oc-graph-body">
            <div class="oc-graph-legend" data-role="curve-legend" hidden></div>
            <div class="oc-graph-stage">
              <div class="oc-dope-stage" data-role="dope-stage">
                ${Vd()}
                <div class="motion-timeline" data-role="motion-timeline" aria-label="${r("Motion track timeline")}"></div>
              </div>
              <canvas class="curve-canvas" data-role="curve-canvas" tabindex="-1" hidden title="${r("Drag a key point vertically or drag tangent handles on either side. Scroll to zoom. Right-click for curve actions.")}"></canvas>
              <div class="oc-gsequence" data-role="graph-sequence" tabindex="0" hidden></div>
            </div>
          </div>
          <div class="oc-resize-v oc-graph-resize" data-role="graph-resize" role="separator" aria-orientation="horizontal" tabindex="0"
               title="${r("Drag to resize the Timeline/Graph/Sequence area — double-click to reset")}" aria-label="${r("Resize the Timeline/Graph/Sequence area")}"></div>
        </div>
      </div>
    </div>`;
}
function Xd() {
  return `
    <details class="toolbar-menu" data-menu="file"><summary><i class="pi pi-folder"></i> ${r("Scene")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${r("Scene Library")}</div>
      <button data-act="scene-new"><i class="pi pi-file"></i> ${r("New Scene")}</button>
      <button data-act="scene-open"><i class="pi pi-folder-open"></i> ${r("Open Scene…")}</button>
      <button data-act="scene-save" class="primary"><i class="pi pi-save"></i> ${r("Save Scene")}</button>
      <div class="menu-divider"></div>
      <button data-act="scene-reset"><i class="pi pi-undo"></i> ${r("Reset Scene")}</button>
      <span class="hint">${r("Reset reverts to the last saved or opened scene.")}</span>
      <div class="menu-divider"></div>
      <div class="menu-title">${r("Stills")}</div>
      <button data-act="storyboard" title="${r("A sheet with the first, last and key frames plus a top-down plan, saved as PNG")}"><i class="pi pi-table"></i> ${r("Storyboard Sheet")}</button>
      <button data-act="first-last-frames" title="${r("Saves both frames to the ComfyUI input folder, ready for Load Image and first/last-frame models")}"><i class="pi pi-images"></i> ${r("First & Last Frames")}</button>
    </div></details>`;
}
function Yd() {
  return `
    <details class="toolbar-menu" data-menu="scene"><summary><i class="pi pi-box"></i> ${r("Viewport")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${r("Upstream Sync & Imports")}</div>
      <button data-act="sync-inputs" class="primary"><i class="pi pi-sync"></i> ${r("Sync Upstream Inputs")}</button>
      <div class="menu-grid">
        <button data-act="load-card"><i class="pi pi-image"></i> ${r("Set Subject Card")}</button>
        <button data-act="add-card"><i class="pi pi-images"></i> ${r("Add Media Card")}</button>
        <button data-act="load-model"><i class="pi pi-box"></i> ${r("Import 3D Scene")}</button>
        <button data-act="load-audio"><i class="pi pi-volume-up"></i> ${r("Load Audio Track")}</button>
      </div>
      <span class="hint">${r("GLB, OBJ, FBX, STL, PLY. Audio WAV/MP3/OGG.")}</span>
      <div class="menu-divider"></div>
      <div class="menu-pack">
        <div class="menu-pack-header"><span>${r("Objects & Primitives")}</span><span class="menu-pack-badge">7</span></div>
        <div class="menu-grid">
          <button data-object-type="cube"><i class="pi pi-stop"></i> ${r("Cube")}</button>
          <button data-object-type="sphere"><i class="pi pi-circle"></i> ${r("Sphere")}</button>
          <button data-object-type="cylinder"><i class="pi pi-database"></i> ${r("Cylinder")}</button>
          <button data-object-type="torus"><i class="pi pi-circle"></i> ${r("Torus")}</button>
          <button data-object-type="card"><i class="pi pi-image"></i> ${r("Card")}</button>
          <button data-object-type="human"><i class="pi pi-user"></i> ${r("Human Proxy")}</button>
          <button data-object-type="null" class="span-2"><i class="pi pi-plus"></i> ${r("Null Locator")}</button>
        </div>
      </div>
      <div class="menu-section" data-density-min="animation">
        <div class="menu-divider"></div><div class="menu-title">${r("Camera Interchange")}</div>
        <button data-act="import-camera"><i class="pi pi-download"></i> ${r("Import Camera…")}</button>
        <span class="hint">${r("glTF, GLB, FBX, .chan or an OmniCam JSON track.")}</span>
        <label>${r("Export format")} <select data-role="export-format"></select></label>
        <button data-act="export-camera"><i class="pi pi-upload"></i> ${r("Export Camera")}</button>
        <span class="hint" data-role="export-note"></span>
        <input data-role="camera-file" type="file" accept=".gltf,.glb,.fbx,.chan,.json" hidden>
      </div>
      <div class="menu-section" data-density-min="advanced">
        <div class="menu-divider"></div>
        <div class="menu-pack">
          <div class="menu-pack-header"><span>${r("Blocking Scene Sets (Parallax / Occlusion)")}</span><span class="menu-pack-badge">5</span></div>
          <div class="menu-grid">
            <button data-blocking-scene="foreground_reveal" title="${r("Foreground pillar sweep reveal")}">${r("FG Reveal")}</button>
            <button data-blocking-scene="doorway_pass" title="${r("Push-in through doorway opening")}">${r("Doorway Pass")}</button>
            <button data-blocking-scene="over_the_shoulder" title="${r("Over the shoulder frame")}">${r("OTS Frame")}</button>
            <button data-blocking-scene="perspective_corridor" title="${r("Perspective depth colonnade")}">${r("Corridor")}</button>
            <button data-blocking-scene="tabletop_orbit" class="span-2" title="${r("Product pedestal 360 orbit")}">${r("Tabletop 360° Orbit")}</button>
          </div>
        </div>
      </div>
    </div></details>`;
}
function Zd() {
  return `
    <details class="toolbar-menu" data-menu="camera"><summary><i class="pi pi-video"></i> <span data-role="camera-summary">${r("Cameras")}</span> <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${r("Animated cameras")}</div>
      <div class="camera-menu-list" data-role="camera-menu-list"></div>
      <button data-act="add-camera"><i class="pi pi-plus"></i> ${r("Add Camera")}</button>
      <div class="menu-divider"></div><div class="menu-title">${r("Targeting")}</div>
      <button data-act="aim-at-object" class="primary"><i class="pi pi-compass"></i> ${r("Aim at Target Subject")}</button>
      <button data-act="focus-target"><i class="pi pi-expand"></i> ${r("Frame Camera Target")}</button>
      <div class="menu-title">${r("Shot Size")}</div>
      <div class="menu-grid" title="${r("Moves the camera so the selected object, or the subject, fills the frame at this size. Direction and lens are kept.")}">
        <button data-shot="extreme_close_up">${r("Extreme Close-Up")}</button>
        <button data-shot="close_up">${r("Close-Up")}</button>
        <button data-shot="medium_close_up">${r("Medium Close-Up")}</button>
        <button data-shot="medium_shot">${r("Medium Shot")}</button>
        <button data-shot="medium_long_shot">${r("Medium Long Shot")}</button>
        <button data-shot="full_shot">${r("Full Shot")}</button>
        <button data-shot="wide_shot">${r("Wide Shot")}</button>
        <button data-shot="extreme_wide_shot">${r("Extreme Wide Shot")}</button>
      </div>
      <div class="menu-section" data-density-min="animation">
        <div class="menu-grid">
          <button data-act="bake-aim-keys"><i class="pi pi-check-square"></i> ${r("Bake")}</button>
          <button data-act="bake-aim-per-frame" title="${r("One camera key per frame, so an exported track matches the viewport exactly")}"><i class="pi pi-list-check"></i> ${r("Bake Per Frame")}</button>
        </div>
      </div>
      <div class="menu-divider"></div>
      <div class="menu-pack">
        <div class="menu-pack-header"><span>${r("Motion Presets & Shake")}</span><span class="menu-pack-badge">9</span></div>
        <div class="menu-title" style="margin-top:2px">${r("Camera Path Presets")}</div>
        <div class="menu-grid">
          <button data-preset="orbit_360">${r("Orbit 360°")}</button>
          <button data-preset="push_in">${r("Push In")}</button>
          <button data-preset="pull_out">${r("Pull Out")}</button>
          <button data-preset="dolly_zoom">${r("Dolly Zoom (Vertigo)")}</button>
        </div>
        <div class="menu-title" style="margin-top:5px">${r("Camera Shake")}</div>
        <div class="menu-grid">
          <button data-shake="handheld">${r("Handheld")}</button>
          <button data-shake="subtle">${r("Subtle")}</button>
          <button data-shake="handheld_subtle">${r("Handheld Shake")}</button>
          <button data-shake="turbulence">${r("Turbulence Shake")}</button>
          <button data-shake="crash" class="span-2">${r("Crash")}</button>
        </div>
      </div>
      <div class="menu-divider"></div>
      <label>${r("New key interpolation")} <select data-role="interp">
        <option value="ease">${r("Ease")}</option><option value="smooth">${r("Smooth")}</option>
        <option value="bezier">${r("Bezier")}</option><option value="linear">${r("Linear")}</option>
        <option value="ease_in">${r("Ease In")}</option><option value="ease_out">${r("Ease Out")}</option>
      </select></label>
      <button data-act="reset-camera"><i class="pi pi-refresh"></i> ${r("Reset Camera")}</button>
    </div></details>`;
}
function Jd() {
  return `
    <details class="toolbar-menu" data-menu="view"><summary><i class="pi pi-compass"></i> ${r("View")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${r("Navigation & Selection")}</div>
      <label title="${r("Middle drag orbits, Shift+middle pans, Ctrl+middle dollies -- no Alt needed anywhere. Alt+left/middle/right are aliases for orbit/pan/dolly; with no middle button, Ctrl+drag over empty space orbits and Ctrl+Shift+drag pans. Maya vs Blender only decides whether Alt+right dollies (Maya) or does nothing (Blender). Simple is mouse-only: left drag orbits, right drag pans, wheel zooms -- no modifiers, no middle button, no viewport marquee or right-click menu.")}">${r("Navigation profile")} <select data-role="navigation-profile"><option value="maya">Maya</option><option value="blender">Blender</option><option value="simple">${r("Simple")}</option></select></label>
      <div class="menu-section" data-density-min="advanced">
        <label>${r("Select mode")} <select data-role="select-mode">
          <option value="object" selected>${r("Object (4)")}</option>
          <option value="vertex">${r("Vertex (1)")}</option>
          <option value="edge">${r("Edge (2)")}</option>
          <option value="face">${r("Face (3)")}</option>
        </select></label>
        <label title="${r("Applies to Move only. Scale and Rotate always use the object's own axes, as Maya's manipulators do: a size triple and an XYZ euler only exist in the object's own frame, so a world-axis scale would shear it and a world-axis rotation cannot be expressed at all.")}">${r("Transform space")} <select data-role="gizmo-space"><option value="world">${r("World")}</option><option value="local">${r("Local")}</option></select></label>
        <label>${r("Spatial snapping")} <select data-role="spatial-snap-mode"><option value="none">${r("No Snap")}</option><option value="grid">${r("Grid")}</option><option value="vertex">${r("Vertex")}</option></select></label>
        <label>${r("Spatial grid size")} <input data-role="spatial-grid-size" type="number" min="0.01" max="100" step="0.01" value="0.5"></label>
      </div>
      <label>${r("Move speed")} <input data-role="speed" type="number" min="0.05" max="5" step="0.05" value="1"></label>
      <div class="menu-divider"></div><div class="menu-title">${r("Depth cues")}</div>
      <label title="${r("Adds points and a floor grid to the recorded layout, for a scene that is nearly empty")}"><span>${r("Record depth cues")}</span><input data-role="guide-depth-cues" type="checkbox"></label>
      <label>${r("Point density")} <select data-role="point-density">
        <option value="none">${r("None (0)")}</option><option value="sparse">${r("Sparse (300)")}</option>
        <option value="balanced" selected>${r("Balanced (800)")}</option><option value="dense">${r("Dense (1800)")}</option>
        <option value="ultra">${r("Ultra (3500)")}</option>
      </select></label>
      <label>${r("Point spread")} <select data-role="point-spread">
        <option value="all_views" selected>${r("All Views (Full 3D)")}</option>
        <option value="ground_focus">${r("Ground + Low Angle")}</option>
        <option value="dome">${r("Spherical Dome")}</option>
      </select></label>
      <label>${r("Point color")} <input data-role="point-color" type="color" value="#cbd5e1"></label>
      <label>${r("Card fit")} <select data-role="card-fit"><option value="contain">${r("Fit")}</option><option value="cover">${r("Fill")}</option><option value="stretch">${r("Stretch")}</option></select></label>
      <label>${r("Interface")} <select data-role="ui-density"><option value="basic">${r("Basic")}</option><option value="animation">${r("Animation")}</option><option value="advanced" selected>${r("Advanced")}</option></select></label>
      <div class="menu-divider"></div>
      <button data-act="reset-layout" title="${r("Restore every resizable panel to its default size")}"><i class="pi pi-table"></i> ${r("Reset Layout")}</button>
    </div></details>`;
}
function Qd() {
  return `
    <details class="toolbar-menu" data-menu="display"><summary><i class="pi pi-eye"></i> ${r("Display")} <i class="pi pi-chevron-down"></i></summary><div class="menu-panel">
      <div class="menu-title">${r("Composition Guides & Mini-Map")}</div>
      <label><span>${r("Rule of Thirds")}</span><input data-role="guides" type="checkbox" checked></label>
      <div class="menu-section" data-density-min="advanced">
        <label><span>${r("2D Radar Mini-Map")}</span><input data-role="show-radar" type="checkbox"></label>
      </div>
      <label><span>${r("Safe Areas (90%/80%)")}</span><input data-role="safe-areas" type="checkbox"></label>
      <div class="menu-section" data-density-min="animation">
        <label title="${r("Mask the viewport down to the node's output width x height")}"><span>${r("Resolution Gate")}</span><input data-role="resolution-gate" type="checkbox"></label>
        <label>${r("Aspect Ratio")} <select data-role="aspect-ratio">
          <option value="auto">${r("Auto (node output)")}</option><option value="16:9">16:9</option><option value="4:3">4:3</option>
          <option value="1:1">1:1</option><option value="9:16">9:16</option><option value="2.39:1">2.39:1</option>
        </select></label>
      </div>
      <div class="menu-divider"></div><div class="menu-title">${r("Scene Display")}</div>
      <label><span>${r("Floor Grid")}</span><input data-role="show-grid" type="checkbox" checked></label>
      <label><span>${r("Camera Paths")}</span><input data-role="show-camera-paths" type="checkbox" checked></label>
      <label><span>${r("Camera Gizmos (body / frustum)")}</span><input data-role="show-camera-gizmos" type="checkbox" checked></label>
      <label><span>${r("Look-At Targets")}</span><input data-role="show-look-at" type="checkbox" checked></label>
      <label><span>${r("Helper Axes (nulls)")}</span><input data-role="show-helper-axes" type="checkbox" checked></label>
      <label><span>${r("Burn labels / annotations into the playblast")}</span><input data-role="playblast-labels" type="checkbox"></label>
      <label>${r("Reconstruction Appearance")} <select data-role="reconstruction-appearance">
        <option value="neutral">${r("Neutral")}</option>
        <option value="source_texture">${r("Source Texture")}</option>
      </select></label>
      <div class="menu-section" data-density-min="advanced">
        <label title="${r("Resolution of the recorded playblast video")}">${r("Playblast Resolution")} <select data-role="playblast-resolution">
          <option value="viewport">${r("Viewport (fast)")}</option>
          <option value="half">${r("½ x node output")}</option>
          <option value="output">${r("Match node output")}</option>
          <option value="double">${r("2x node output (sharp)")}</option>
        </select></label>
      </div>
      <div class="menu-section" data-density-min="advanced">
        <label><span>${r("Wireframe / Edges")}</span><input data-role="show-wireframe" type="checkbox"></label>
        <label><span>${r("Mesh Vertices")}</span><input data-role="show-vertices" type="checkbox"></label>
        <label><span>${r("Backface Culling")}</span><input data-role="backface-culling" type="checkbox"></label>
        <label><span>${r("Burn-in Data")}</span><input data-role="burn-in" type="checkbox"></label>
        <label><span>${r("Speed Map")}</span><input data-role="speed-heatmap" type="checkbox"></label>
      </div>
      <div class="menu-divider"></div><div class="menu-title">${r("Environment & Background")}</div>
      <label>${r("BG Color")} <input data-role="viewport-bg-color" type="color" value="#121212"></label>
      <button data-act="reset-bg-color" title="${r("Restore the studio sky")}"><i class="pi pi-undo"></i> ${r("Reset BG Color")}</button>
      <div class="menu-row" data-density-min="advanced">
        <button data-act="upload-viewport-bg"><i class="pi pi-image"></i> ${r("BG Image")}</button>
        <button data-act="upload-viewport-bg-seq"><i class="pi pi-images"></i> ${r("BG Sequence")}</button>
        <button data-act="clear-viewport-bg" class="icon-button" title="${r("Clear Background")}"><i class="pi pi-trash"></i></button>
      </div>
      <div class="menu-divider"></div><div class="menu-title">${r("Previews")}</div>
      <label>${r("Layout")} <select data-role="preview-layout">
        <option value="auto">${r("Auto strip")}</option><option value="1">${r("Single")}</option>
        <option value="2">${r("Side by side")}</option><option value="4">${r("Quad")}</option>
      </select></label>
    </div></details>`;
}
function em() {
  return `
    <div class="top">
      <button class="icon-button oc-drawer-toggle" data-act="toggle-scene-panel" title="${r("Outliner")}" aria-pressed="false"><i class="pi pi-bars"></i></button>
      <div class="oc-dcc-menubar">
        ${Xd()}
        ${Yd()}
        ${Zd()}
        ${Jd()}
        ${Qd()}
      </div>
      <input data-role="file" type="file" accept="image/*,video/*" hidden>
      <input data-role="model-file" type="file" accept=".glb,.obj,.fbx,.stl,.ply" hidden>
      <input data-role="audio-file" type="file" accept="audio/*,.wav,.mp3,.ogg,.flac" hidden>
      <input data-role="viewport-bg-file" type="file" accept="image/*" hidden>
      <input data-role="viewport-bg-seq-file" type="file" accept="image/*" multiple hidden>
      <span class="oc-toolbar-spacer"></span>
      <div class="oc-shelf-modes">
        <button class="icon-button oc-strip-toggle" data-act="toggle-camera-view" title="${r("Toggle Camera Previews Strip")}"><i class="pi pi-video"></i></button>
        <button class="icon-button oc-drawer-toggle" data-act="toggle-inspector-panel" title="${r("Inspector")}" aria-pressed="false"><i class="pi pi-sliders-h"></i></button>
      </div>
      <label class="oc-model-video" title="${r("Video for the model: what the playblast records, whatever the view shows")}"><span>${r("Video")}</span>
        <select data-role="guide-capture-style" aria-label="${r("Video for the model")}">
          <option value="clay">${r("Grey layout")}</option>
          <option value="depth_map">${r("Depth (near = white)")}</option>
          <option value="edges">${r("Contours")}</option>
          <option value="beauty_reference">${r("Lit render")}</option>
          <optgroup label="${r("Advanced")}">
            <option value="normal_map">${r("Normals")}</option>
          </optgroup>
        </select>
      </label>
      <button class="oc-model-preview" data-act="toggle-model-preview" aria-pressed="false" title="${r("Show exactly what the playblast will record")}"><i class="pi pi-eye"></i> ${r("Model preview")}</button>
      <button class="oc-playblast" data-act="record" title="${r("Record the video for the model")}"><span class="oc-playblast-dot"></span>${r("Playblast")}</button>
    </div>`;
}
const tm = [
  ["front", "Front"],
  ["front_left_three_quarter", "Front 3/4 L"],
  ["front_right_three_quarter", "Front 3/4 R"],
  ["left_profile", "Profile L"],
  ["right_profile", "Profile R"],
  ["back", "Back"],
  ["top", "Top"],
  ["low", "Low"]
];
function am() {
  const e = tm.map(([t, a]) => `<button type="button" data-camera-preset="${t}">${r(a)}</button>`).join("");
  return `
    <div class="oc-inline-bar" role="toolbar" aria-label="${r("Quick camera controls")}">
      <details class="oc-inline-angles" data-role="quick-camera">
        <summary title="${r("Quick Camera")}"><i class="pi pi-video"></i> ${r("Angle")}</summary>
        <div class="oc-inline-angle-grid">${e}</div>
      </details>
      <label class="oc-inline-aim" title="${r("Track / Follow Moving Target Object")}">
        <i class="pi pi-bullseye"></i>
        <select data-role="camera-target-object" aria-label="${r("Look At")}">
          <option value="">${r("Manual Target (No Tracking)")}</option>
        </select>
      </label>
      <label class="oc-inline-toggle" title="${r("Camera Paths")}">
        <input type="checkbox" data-role="show-camera-paths" checked> ${r("Path")}
      </label>
    </div>`;
}
function om() {
  return `
    <div class="vp-rail" role="toolbar" aria-label="${r("Viewport tools")}">
      <button class="vp-tool" data-act="clear-selection" title="${r("Select Object Tool (Q)")}"><i class="pi pi-arrow-up-left"></i></button>
      <button class="vp-tool" data-transform-mode="translate" title="${r("Translation gizmo (click)")}"><i class="pi pi-arrows-alt"></i></button>
      <button class="vp-tool" data-transform-mode="rotate" title="${r("Rotation gizmo (click)")}"><i class="pi pi-replay"></i></button>
      <button class="vp-tool" data-transform-mode="scale" title="${r("Scale gizmo (click)")}"><i class="pi pi-stop"></i></button>
      <button class="vp-tool" data-act="draw-camera-path" aria-pressed="false"
              title="${r("Draw Camera Path (perspective or top / front / side view)")}" aria-label="${r("Draw Camera Path")}">
        <i class="pi pi-pencil"></i>
      </button>
      <button class="vp-tool" data-act="draw-camera-path-extend" aria-pressed="false"
              title="${r("Continue Camera Path — draw a new segment from the active camera's last key")}" aria-label="${r("Continue Camera Path")}">
        <i class="pi pi-arrow-right"></i>
      </button>
      <button class="vp-tool" data-act="camera-path-presets"
              title="${r("Camera Path Presets — generate an editable path (Orbit, Dolly, Arc, ...)")}" aria-label="${r("Camera Path Presets")}">
        <i class="pi pi-compass"></i>
      </button>
      <button class="vp-tool" data-act="toggle-gizmo-space" data-role="gizmo-space-toggle"
              title="${r("Toggle Transform Space (World / Local)")}">
        <span class="vp-space-badge" data-role="gizmo-space-badge">W</span>
      </button>
      <button class="vp-tool" data-act="toggle-spatial-snap" data-role="spatial-snap-toggle" aria-pressed="false"
              title="${r("Toggle Snapping (Grid / None)")}" aria-label="${r("Toggle Snapping (Grid / None)")}">
        <i class="pi pi-thumbtack"></i>
      </button>
      <span class="vp-rail-divider"></span>
      <button class="vp-tool" data-select-mode="vertex" data-density-min="advanced" title="${r("Vertex Selection Mode (1)")}"><i class="pi pi-circle"></i></button>
      <button class="vp-tool" data-select-mode="edge" data-density-min="advanced" title="${r("Edge Selection Mode (2)")}"><i class="pi pi-minus"></i></button>
      <button class="vp-tool" data-select-mode="face" data-density-min="advanced" title="${r("Face / Polygon Selection Mode (3)")}"><i class="pi pi-table"></i></button>
      <button class="vp-tool active" data-select-mode="object" title="${r("Object Selection Mode (4)")}"><i class="pi pi-box"></i></button>
      <span class="vp-rail-divider"></span>
      <button class="vp-tool" data-act="frame-target" title="${r("Frame Subject Target (F)")}"><i class="pi pi-expand"></i></button>
      <button class="vp-tool" data-act="select-look-at" data-density-min="advanced" title="${r("Select camera Look-At target")}"><i class="pi pi-bullseye"></i></button>
      <button class="vp-tool" data-act="toggle-inspector" title="${r("Toggle Inspector Panel (N)")}"><i class="pi pi-ellipsis-h"></i></button>
    </div>`;
}
function rm() {
  return `
    <div class="vp-pills" role="group" aria-label="${r("Quick viewport views")}">
      <div class="vp-quick-views">
        <button type="button" class="vp-view" data-view="perspective" aria-pressed="false" title="${r("Perspective View")}">${r("Perspective")}</button>
        <button type="button" class="vp-view" data-view="top" aria-pressed="false" title="${r("Top View")}">${r("Top")}</button>
        <button type="button" class="vp-view" data-view="front" aria-pressed="false" title="${r("Front View")}">${r("Front")}</button>
        <button type="button" class="vp-view" data-view="right" aria-pressed="false" title="${r("Right View")}">${r("Right")}</button>
        <button type="button" class="vp-view active" data-view="camera" aria-pressed="true" title="${r("Camera View")}">${r("Camera")}</button>
        <button type="button" class="vp-view" data-view="iso" aria-pressed="false" title="${r("Isometric View")}">${r("ISO")}</button>
      </div>
      <select class="vp-pill vp-pill-select" data-role="view-mode" aria-label="${r("More viewport views")}" title="${r("View mode: Camera (Numpad 0), Front/Back (1), Top/Bottom (7), Right/Left (3)")}">
        <option value="camera">${r("Camera View")}</option>
        <option value="perspective">${r("Perspective")}</option>
        <option value="iso">${r("Isometric View")}</option>
        <option value="front">${r("Front View")}</option>
        <option value="back">${r("Back View")}</option>
        <option value="top">${r("Top View")}</option>
        <option value="bottom">${r("Bottom View")}</option>
        <option value="right">${r("Right Side")}</option>
        <option value="left">${r("Left Side")}</option>
      </select>
      <select class="vp-pill vp-pill-select" data-role="active-camera-select" title="${r("Switch Active Camera")}"></select>
    </div>`;
}
function nm() {
  return `
    <div class="motion-tools" role="toolbar" aria-label="${r("Motion track tools")}">
      <button class="active" data-motion-tool="select" aria-pressed="true" title="${r("Select motion track")}"><i class="pi pi-arrow-up-left"></i></button>
      <button data-motion-tool="track" aria-pressed="false" title="${r("Draw motion track")}"><i class="pi pi-pencil"></i></button>
      <button data-motion-tool="anchor" aria-pressed="false" title="${r("Add static screen anchor")}"><i class="pi pi-map-marker"></i></button>
      <button data-motion-tool="project" aria-pressed="false" title="${r("Project selected object or world point")}"><i class="pi pi-bullseye"></i></button>
      <button data-motion-tool="erase" aria-pressed="false" title="${r("Erase motion track")}"><i class="pi pi-eraser"></i></button>
    </div>`;
}
function sm() {
  return `
    <div class="viewport-wrap">
      <canvas tabindex="0" role="img" aria-label="${r("3D scene viewport. Drag to orbit, scroll to zoom, F to frame the selection, right-click for the context menu.")}"></canvas>

      <div class="viewport-tally-banner" data-role="tally-banner" hidden>
        <span class="tally-dot"></span>
        <span class="tally-text" data-role="tally-text">REC KEY @ F0</span>
      </div>

      <div class="vp-camera-hud" data-role="camera-hud" hidden>
        <button type="button" class="hud-cam-lock" data-act="toggle-camera-lock" title="${r("Lock Camera View (prevent accidental navigation)")}">
          <i class="pi pi-lock-open" data-role="cam-lock-icon"></i>
        </button>
        <span class="hud-cam-name" data-role="hud-cam-name">Camera</span>
        <span class="hud-divider">·</span>
        <span class="hud-cam-lens" data-role="hud-cam-lens">35mm</span>
        <span class="hud-cam-fov" data-role="hud-cam-fov">54.4°</span>
        <span class="hud-divider">·</span>
        <span class="hud-cam-dist" data-role="hud-cam-dist">Target: 4.2m</span>
        <button type="button" class="hud-roll-reset" data-act="reset-camera-roll" data-role="hud-roll-reset" title="${r("Reset roll to 0°")}" hidden>
          <i class="pi pi-undo"></i> <span data-role="hud-roll-val">0°</span>
        </button>
      </div>

      <div class="extractor-import-banner" data-role="extractor-import-banner" hidden>
        <i class="pi pi-video"></i>
        <span data-role="extractor-import-text"></span>
        <button type="button" class="ei-import" data-act="import-extractor-camera">${r("Import as Camera")}</button>
        <button type="button" class="ei-dismiss" data-act="dismiss-extractor-camera" title="${r("Dismiss")}" aria-label="${r("Dismiss")}"><i class="pi pi-times"></i></button>
      </div>

      ${rm()}
      ${nm()}

      <div class="vp-corner">
        <div class="vp-overlay-group" role="group" aria-label="${r("Quick Overlays")}">
          <button type="button" class="vp-overlay-btn" data-act="toggle-grid-overlay" data-role="overlay-grid-btn" title="${r("Toggle Floor Grid")}"><i class="pi pi-th-large"></i></button>
          <button type="button" class="vp-overlay-btn" data-act="toggle-wireframe-overlay" data-role="overlay-wireframe-btn" title="${r("Toggle Wireframe on Shaded / Mesh Edges")}"><i class="pi pi-box"></i></button>
          <button type="button" class="vp-overlay-btn" data-act="toggle-cull-overlay" data-role="overlay-cull-btn" title="${r("Toggle Backface Culling (Solid Interior / Single-Sided)")}"><i class="pi pi-clone"></i></button>
          <button type="button" class="vp-overlay-btn" data-act="toggle-gizmo-overlay" data-role="overlay-gizmo-btn" title="${r("Toggle Transform Gizmos")}"><i class="pi pi-arrows-alt"></i></button>
          <button type="button" class="vp-overlay-btn" data-act="toggle-guides-overlay" data-role="overlay-guides-btn" title="${r("Toggle Composition Guides (Rule of Thirds)")}"><i class="pi pi-hashtag"></i></button>
          <button type="button" class="vp-overlay-btn" data-act="toggle-safe-areas-overlay" data-role="overlay-safe-btn" title="${r("Toggle Safe Areas")}"><i class="pi pi-stop"></i></button>
          <button type="button" class="vp-overlay-btn" data-act="toggle-radar-overlay" data-role="overlay-radar-btn" title="${r("Toggle 2D Radar Mini-Map")}"><i class="pi pi-compass"></i></button>
        </div>
        <select class="vp-pill vp-pill-select vp-shading-select" data-role="shading-mode-select" title="${r("View: how the viewport is drawn. It never changes the recorded video")}">
          <option value="solid">${r("Solid")}</option>
          <option value="textured">${r("Textured")}</option>
          <option value="wireframe">${r("Wireframe")}</option>
          <option value="lit">${r("Lit")}</option>
        </select>
        <select class="vp-pill vp-pill-select" data-role="label-mode" title="${r("Viewport Labels")}">
          <option value="off">${r("Labels: Off")}</option>
          <option value="selected">${r("Labels: Selected")}</option>
          <option value="all">${r("Labels: All")}</option>
        </select>
        <select class="vp-pill vp-pill-select" data-role="label-content" title="${r("Label content")}">
          <option value="annotation">${r("Annotation")}</option>
          <option value="name">${r("Object Name")}</option>
          <option value="tag">${r("Primary Tag")}</option>
        </select>
        <span class="vp-zoom" data-role="viewport-zoom" title="${r("Viewport zoom")}">1.00x</span>
        <button class="vp-tool" data-act="toggle-fullscreen" title="${r("Toggle Fullscreen Viewport")}"><i class="pi pi-window-maximize"></i></button>
      </div>

      ${om()}
      ${am()}

      <svg class="vp-axis" data-role="viewport-axis" viewBox="0 0 52 52" width="52" height="52"
           aria-label="${r("World axis navigation")}" role="group">
        <circle data-axis-center cx="26" cy="26" r="4" tabindex="0" role="button" aria-label="${r("Frame selection")}"></circle>
      </svg>

      <span class="vp-state" data-role="viewport-state"></span>
      <div class="vp-floating-transport" data-role="floating-transport" hidden>
        <button type="button" class="ft-btn" data-act="ft-step-back" title="${r("Previous Keyframe")}"><i class="pi pi-step-backward"></i></button>
        <button type="button" class="ft-btn ft-play" data-act="ft-toggle-play" title="${r("Play / Pause (Space)")}"><i class="pi pi-play" data-role="ft-play-icon"></i></button>
        <button type="button" class="ft-btn" data-act="ft-step-forward" title="${r("Next Keyframe")}"><i class="pi pi-step-forward"></i></button>
        <span class="ft-time" data-role="ft-timecode">00:00:00:00</span>
        <span class="ft-frame" data-role="ft-frame">F0</span>
        <button type="button" class="ft-btn" data-act="ft-add-key" title="${r("Add Keyframe (I)")}"><i class="pi pi-key"></i></button>
      </div>
      <div class="vp-hint">${r("Orbit: MMB · Pan: Shift+MMB · Dolly: Scroll · Fly: WASD / QE")}</div>
    </div>`;
}
function Hn() {
  const e = document.createElement("div");
  e.className = "majoor-omnicam oc-director", e.innerHTML = `
    <style>${Sd}</style>
    ${jd()}
    ${em()}
    <div class="oc-body">
      ${Ld()}
      <div class="oc-resize-h oc-left-resize" data-role="left-resize" role="separator" aria-orientation="vertical" tabindex="0"
           title="${r("Drag to resize the scene panel — double-click to reset")}" aria-label="${r("Resize scene panel")}"></div>
      <div class="oc-stage">${sm()}</div>
      <div class="oc-resize-h oc-side-resize" data-role="side-resize" role="separator" aria-orientation="vertical" tabindex="0"
           title="${r("Drag to resize the side panel — double-click to reset")}" aria-label="${r("Resize side panel")}"></div>
      ${qd()}
    </div>
    <div class="oc-dock">
      ${Gd()}
    </div>
    ${Cd()}`;
  const t = document.createElement("div");
  return t.className = "context-menu", t.dataset.role = "context-menu", t.setAttribute("role", "menu"), t.hidden = !0, e.appendChild(t), e;
}
const mo = Object.freeze(["all", "character", "animal", "prop", "environment", "vehicle"]);
function Lr(e = {}) {
  const t = String(e.kind || "all").toLowerCase();
  return {
    kind: mo.includes(t) ? t : "all",
    tag: String(e.tag || "").trim().toLowerCase(),
    search: String(e.search || "").trim().toLowerCase()
  };
}
const im = 120;
function cm(e) {
  const t = /* @__PURE__ */ new Set(), a = {
    items: [],
    byId: /* @__PURE__ */ new Map(),
    kinds: {},
    total: 0,
    missing: 0,
    offset: 0,
    limit: im,
    filter: Lr({}),
    loading: !1,
    error: null,
    loaded: !1
  }, o = () => {
    for (const i of t) i(a);
  }, n = () => {
    a.byId = new Map(a.items.map((i) => [i.id, i]));
  };
  async function s(i) {
    a.loading = !0, a.error = null, o();
    try {
      await i();
    } catch (c) {
      a.error = { code: c.code || "REQUEST_FAILED", message: c.message || String(c) };
    } finally {
      a.loading = !1, o();
    }
  }
  return {
    get state() {
      return a;
    },
    subscribe(i) {
      return t.add(i), () => t.delete(i);
    },
    get(i) {
      return a.byId.get(i) || null;
    },
    setFilter(i) {
      return a.filter = Lr({ ...a.filter, ...i }), a.offset = 0, this.refresh();
    },
    refresh() {
      return s(async () => {
        const i = await e.list({ ...a.filter, offset: 0, limit: a.limit });
        a.items = Array.isArray(i.items) ? i.items : [], a.total = Number(i.total) || a.items.length, a.kinds = i.kinds || {}, a.missing = Number(i.missing) || 0, a.offset = a.items.length, a.loaded = !0, n();
      });
    },
    loadMore() {
      return a.loading || a.items.length >= a.total ? Promise.resolve() : s(async () => {
        const i = await e.list({ ...a.filter, offset: a.offset, limit: a.limit }), c = Array.isArray(i.items) ? i.items : [];
        a.items = [...a.items, ...c], a.total = Number(i.total) || a.items.length, a.offset = a.items.length, n();
      });
    },
    /** The named rows, whatever the current filter shows. */
    async resolve(i) {
      const c = await Promise.all(i.map((l) => a.byId.get(l) || e.get(l).then((d) => d.asset)));
      return new Map(c.map((l) => [l.id, l]));
    },
    /** Reflect a register/patch result locally without a full refetch. */
    upsert(i) {
      if (!i || !i.id) return;
      const c = a.items.findIndex((l) => l.id === i.id);
      c >= 0 ? a.items[c] = i : a.items = [i, ...a.items], a.total = Math.max(a.total, a.items.length), n(), o();
    },
    removeLocal(i) {
      const c = a.items.length;
      a.items = a.items.filter((l) => l.id !== i), a.items.length !== c && (a.total = Math.max(0, a.total - 1), a.offset = Math.max(0, a.offset - 1), n(), o());
    }
  };
}
function Fe(e) {
  return String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
}
function rr(e) {
  switch (e) {
    case "all":
      return r("All");
    case "set":
      return r("Sets");
    case "character":
      return r("Characters");
    case "animal":
      return r("Animals");
    case "prop":
      return r("Props");
    case "environment":
      return r("Decor");
    case "vehicle":
      return r("Vehicles");
    case "helper":
      return r("Helpers");
    default:
      return e;
  }
}
const lm = (e) => e >= 10 ? e.toFixed(0) : e.toFixed(e >= 1 ? 1 : 2);
function dm(e) {
  if (e.kind === "set") return r("{n} objects, placed as one group").replace("{n}", e.pieces);
  if (e.available === !1) return r("The model file is missing");
  const t = e.base_size || [1, 1, 1], o = t.some((s) => Number(s) !== 1) ? `${t.map((s) => lm(Number(s))).join(" × ")} m` : r("Size unknown"), n = (e.animations || []).map((s) => s.name).join(", ");
  return n ? `${o} · ${n}` : o;
}
function mm(e) {
  if (!e) return "";
  const t = `<p class="oc-asset-facts hint">${Fe(dm(e))}</p>`;
  if (e.source !== "user") return `<strong class="oc-asset-title">${Fe(e.name)}</strong>${t}`;
  const a = mo.filter((o) => o !== "all").map((o) => `<option value="${o}"${o === e.kind ? " selected" : ""}>${Fe(rr(o))}</option>`).join("");
  return `<div class="oc-asset-edit">
      <input type="text" data-asset-field="name" maxlength="80" value="${Fe(e.name)}" aria-label="${r("Asset name")}">
      <select data-asset-field="kind" aria-label="${r("Asset type")}">${a}</select>
      <button type="button" class="icon-button" data-asset-act="asset-remove" title="${r("Remove from the library")}" aria-label="${r("Remove from the library")}"><i class="pi pi-trash"></i></button>
    </div>${t}`;
}
function pm({ max: e = 2e3 } = {}) {
  const t = /* @__PURE__ */ new Map();
  return {
    get size() {
      return t.size;
    },
    has(a) {
      return t.has(a);
    },
    get(a) {
      if (!t.has(a)) return null;
      const o = t.get(a);
      return t.delete(a), t.set(a, o), o;
    },
    set(a, o) {
      if (!(!a || !o))
        for (t.has(a) && t.delete(a), t.set(a, o); t.size > e; ) {
          const n = t.keys().next().value;
          t.delete(n);
        }
    },
    delete(a) {
      return t.delete(a);
    },
    clear() {
      t.clear();
    },
    keys() {
      return [...t.keys()];
    }
  };
}
function fm() {
  const e = /* @__PURE__ */ new Map();
  let t = Promise.resolve(), a = 0;
  return {
    get pendingCount() {
      return e.size;
    },
    get active() {
      return a;
    },
    enqueue(o, n) {
      if (e.has(o)) return e.get(o);
      const s = t.then(async () => {
        a += 1;
        try {
          return await n();
        } finally {
          a -= 1, e.delete(o);
        }
      });
      return e.set(o, s), t = s.catch(() => {
      }), s;
    },
    clear() {
      e.clear();
    }
  };
}
const hm = 256;
function Or(e = {}) {
  const { THREE: t, GLTFLoader: a, FBXLoader: o, size: n = hm } = e;
  if (!t || !a)
    return { render: async () => null, dispose() {
    } };
  let s = null, i = null, c = null;
  const l = () => {
    if (s) return;
    s = new t.WebGLRenderer({ antialias: !0, alpha: !0, preserveDrawingBuffer: !0 }), s.setSize(n, n, !1), s.setClearColor(0, 0), i = new t.Scene();
    const m = new t.DirectionalLight(16777215, 2.4);
    m.position.set(3, 5, 4);
    const h = new t.HemisphereLight(14673919, 2106412, 1.1);
    i.add(m, h), c = new t.PerspectiveCamera(35, 1, 0.01, 500);
  }, d = (m) => {
    const h = new t.Box3().setFromObject(m);
    if (h.isEmpty()) return;
    const v = h.getCenter(new t.Vector3()), u = h.getSize(new t.Vector3()), g = Math.max(u.length() / 2, 1e-3) / Math.sin(c.fov * Math.PI / 360);
    c.position.set(v.x + g * 0.7, v.y + g * 0.55, v.z + g), c.near = g / 100, c.far = g * 10, c.updateProjectionMatrix(), c.lookAt(v);
  }, p = (m, h) => new Promise((v, u) => {
    const w = h === "fbx" && o ? o : a;
    new w().load(
      m,
      (g) => v({ model: g.scene || g, clips: g.animations || [] }),
      void 0,
      (g) => u(g)
    );
  }), f = (m) => {
    i.add(m), d(m), s.render(i, c);
    const h = s.domElement.toDataURL("image/webp", 0.82);
    return i.remove(m), m.traverse?.((v) => {
      v.geometry?.dispose?.();
      const u = v.material;
      Array.isArray(u) ? u.forEach((w) => w.dispose?.()) : u?.dispose?.();
    }), h;
  }, b = async ({ url: m, format: h, position: v, rotation: u, size: w, clip: g }) => {
    const { model: x, clips: y } = await p(m, h), _ = new t.Box3().setFromObject(x), C = _.getSize(new t.Vector3()), T = _.getCenter(new t.Vector3()), M = Pc / Math.max(C.x, C.y, C.z, 1e-6);
    x.scale.multiplyScalar(M), x.position.set(-T.x * M, -_.min.y * M, -T.z * M);
    const L = y.find((A) => A.name === g);
    if (L) {
      const A = new t.AnimationMixer(x);
      A.clipAction(L).play(), A.setTime(0);
    }
    const D = new t.Group();
    return D.add(x), D.position.set(...v), D.rotation.set(...u.map((A) => A * Math.PI / 180)), D.scale.set(...w), D;
  };
  return {
    async render(m, h = "glb") {
      if (!m) return null;
      try {
        return l(), f((await p(m, h)).model);
      } catch {
        return null;
      }
    },
    /** One picture of several placed models: `[{url, format, position, rotation, size, clip}]`. */
    async renderGroup(m) {
      try {
        l();
        const h = new t.Group();
        return h.add(...await Promise.all(m.map(b))), f(h);
      } catch {
        return null;
      }
    },
    dispose() {
      s?.dispose?.(), s = i = c = null;
    }
  };
}
async function um() {
  const [e, t, a] = await Promise.all([
    import("./chunk-DU_f5RIJ.js").then((o) => o.T),
    import("./vendor-three-CzrtpTBu.js").then((o) => o.as),
    import("./vendor-three-CzrtpTBu.js").then((o) => o.at)
  ]);
  return { THREE: e, GLTFLoader: t.GLTFLoader, FBXLoader: a.FBXLoader };
}
function bm(e) {
  const [t, a] = String(e).split(","), o = /:(.*?);/.exec(t)?.[1] || "image/webp", n = atob(a || ""), s = new Uint8Array(n.length);
  for (let i = 0; i < n.length; i += 1) s[i] = n.charCodeAt(i);
  return new Blob([s], { type: o });
}
const gm = Object.freeze({
  character: "pi-user",
  prop: "pi-box",
  environment: "pi-building",
  vehicle: "pi-car",
  animal: "pi-heart",
  helper: "pi-compass",
  set: "pi-images"
});
function vm(e, t = {}) {
  return ["all", "set", ...mo.slice(1)].map((a) => {
    const o = rr(a), n = a === "all" || a === "set" ? "" : ` <span class="oc-asset-kind-n">${Number(t[a] || 0)}</span>`;
    return `<button type="button" class="oc-asset-kind${a === (e || "all") ? " active" : ""}" data-asset-kind="${a}">${Fe(o)}${n}</button>`;
  }).join("");
}
function ym(e, { selected: t = !1, thumbUrl: a = "" } = {}) {
  const o = gm[e.kind] || "pi-box", n = e.kind === "character" && un(e.rig) === "rigged" ? `<span class="oc-asset-badge">${r("RIGGED")}</span>` : "", s = e.available === !1, i = a ? `<img class="oc-asset-thumb" src="${Fe(a)}" alt="" loading="lazy">` : `<span class="oc-asset-thumb oc-asset-thumb--glyph"><i class="pi ${o}"></i></span>`;
  return `<button type="button" class="oc-asset-card${t ? " selected" : ""}${s ? " missing" : ""}" data-asset-id="${Fe(e.id)}" title="${Fe(e.name)}">
    ${i}
    <span class="oc-asset-name">${Fe(e.name)}</span>
    <span class="oc-asset-kind-tag">${s ? r("File missing") : Fe(rr(e.kind))}</span>
    ${n}
  </button>`;
}
function xm(e, { selectedId: t = "", thumbUrls: a = {} } = {}) {
  return !e || !e.length ? `<p class="oc-asset-empty">${r("No assets match this filter.")}</p>` : e.map((o) => ym(o, {
    selected: o.id === t,
    thumbUrl: a[o.id] || ""
  })).join("");
}
function Kr(e) {
  if (!e || !e.closest) return null;
  const t = e.closest("[data-asset-kind]");
  if (t) return { action: "filter-kind", kind: t.dataset.assetKind };
  const a = e.closest("[data-asset-view]");
  if (a) return { action: "switch-view", view: a.dataset.assetView };
  const o = e.closest("[data-asset-act]");
  if (o) return { action: o.dataset.assetAct };
  const n = e.closest("[data-asset-id]");
  return n ? { action: "card", assetId: n.dataset.assetId } : null;
}
function wm(e, t = {}) {
  const a = e.root, o = t.fetchApi || ((z, N) => (e.api || e.app?.api).fetchApi(z, N)), n = t.apiClient || Jo({ fetchApi: o }), s = t.store || cm(n), i = pm(), c = t.previewQueue || fm(), l = e.api || e.app?.api || null;
  let d = t.thumbnailRenderer || null, p = null;
  const f = /* @__PURE__ */ new Set();
  function b() {
    return d ? Promise.resolve(d) : (p || (p = um().then((z) => d = Or(z)).catch(() => d = Or({}))), p);
  }
  function m(z) {
    return gr(l, zc(z));
  }
  function h(z) {
    return z.thumbnail ? gr(l, `omnicam/library/${z.thumbnail} [input]`) : "";
  }
  function v() {
    for (const z of s.state.items) {
      if (z.kind === "helper" || !z.file || z.available === !1 || i.get(z.id) || z.thumbnail || f.has(z.id)) continue;
      const N = m(z);
      N && c.enqueue(z.id, async () => {
        const fe = await (await b()).render(N, z.format || "glb");
        if (!fe) {
          f.add(z.id);
          return;
        }
        if (i.set(z.id, fe), ce(), !(z.source && z.source !== "user"))
          try {
            const $e = await n.uploadThumbnail(z.id, bm(fe));
            $e?.asset && s.upsert($e.asset);
          } catch {
          }
      });
    }
  }
  function u() {
    for (const z of jr())
      i.get(z.id) || f.has(z.id) || c.enqueue(z.id, async () => {
        f.add(z.id);
        const N = await b(), se = await s.resolve(Cr(z.id)), fe = await N.renderGroup($r(z, se, { seed: "preview" }).slice(1).map(($e) => {
          const { position: at, rotation: ct, size: ot, format: lt } = Ic($e.asset, { ...$e, idSeed: $e.id });
          return { url: m($e.asset), format: lt, position: at, rotation: ct, size: ot, clip: $e.motion?.clip_id };
        }));
        i.set(z.id, fe), ce();
      }).catch(() => {
      });
  }
  const w = (z) => a.querySelector(`[data-role="${z}"]`), g = w("assets-panel"), x = w("asset-grid"), y = w("asset-kinds"), _ = w("asset-search"), C = w("asset-status"), T = w("asset-import-file"), M = w("asset-details"), L = a.querySelector('[data-asset-act="asset-cleanup"]'), D = w("scene-tab"), A = w("assets-tab"), P = w("agent-tab"), S = a.querySelector('[data-asset-view="agent"]'), E = { assets: A, agent: P };
  let K = "", W = !1, R = null, I = !0, U = !0, $ = "scene", V = 0;
  function H(z, { sticky: N = !1 } = {}) {
    C && (!N && V > Date.now() || (C.textContent = z || "", V = N ? Date.now() + 9e3 : 0));
  }
  const J = () => W ? jr(_?.value) : s.state.items, re = () => J().find((z) => z.id === K) || null;
  function ee() {
    M && !M.contains(document.activeElement) && (M.innerHTML = mm(re()));
  }
  function ie(z) {
    if (K = z, ee(), !!x)
      for (const N of x.querySelectorAll(".oc-asset-card"))
        N.classList.toggle("selected", N.dataset.assetId === z);
  }
  let pe = !1;
  function ce() {
    y && (y.innerHTML = vm(W ? "set" : s.state.filter.kind, s.state.kinds));
    const z = J();
    if (x) {
      const N = {};
      for (const se of z) {
        const fe = i.get(se.id) || h(se);
        fe && (N[se.id] = fe);
      }
      x.innerHTML = xm(z, { selectedId: K, thumbUrls: N });
    }
    if (ee(), L && (L.hidden = !s.state.missing), !pe) {
      pe = !0;
      try {
        W ? u() : v();
      } finally {
        pe = !1;
      }
    }
    s.state.error ? H(s.state.error.message) : s.state.loading ? H(r("Loading assets...")) : H(W ? r("{n} sets").replace("{n}", z.length) : r("{n} of {total} assets").replace("{n}", s.state.items.length).replace("{total}", s.state.total)), ge();
  }
  function ge() {
    W || s.state.error || !x?.clientHeight || x.scrollTop + x.clientHeight > x.scrollHeight - 240 && s.loadMore();
  }
  async function xe(z) {
    H(r("Loading assets..."), { sticky: !0 });
    try {
      const N = await s.resolve(Cr(z.id)), se = e.webgl?.getOrbitTarget?.() || e.camera?.target, fe = $r(z, N, {
        point: _r({ orbitTarget: se }),
        yaw: Fc(e.camera?.position, e.camera?.target),
        seed: Date.now().toString(36)
      });
      Ee(z.name, [...fe, ...Lc(e, fe)]);
    } catch (N) {
      e.setStatus?.(N.message || r("Could not add the asset"));
    }
    V = 0, ce();
  }
  function he(z) {
    if (!z) return;
    if (z.kind === "set") return void xe(z);
    if (z.available === !1) return void H(r("The model file is missing"), { sticky: !0 });
    const N = _r({
      groundHit: e.webgl?.orbitGroundHit?.(),
      orbitTarget: e.webgl?.getOrbitTarget?.() || e.camera?.target
    });
    Ee(z.name, [{ type: "asset.instantiate", asset: z, point: N }]);
  }
  function Ee(z, N) {
    const se = e.directorApi?.execute({
      version: 1,
      id: `tx_instantiate_${Date.now().toString(36)}`,
      description: r("Add asset"),
      operations: N
    });
    if (!se?.ok) {
      e.setStatus?.(se?.error?.message || r("Could not add the asset"));
      return;
    }
    const fe = se.outcomes?.[0]?.objectId;
    fe && (e.selectedEntity = "object", e.selectedObjectId = fe, e.selectedObjectIds = /* @__PURE__ */ new Set([fe]), e.selectedKeyFrame = null), e.restoreAssets?.(), e.refreshObjects?.(), e.refreshInspector?.(), e.render?.(), e.setStatus?.(r("{name} added").replace("{name}", z));
  }
  async function we(z) {
    for (const N of z) await ke(N);
  }
  async function ke(z) {
    H(r("Importing {name}...").replace("{name}", z.name));
    try {
      const N = await n.importModel(z, { kind: mo.slice(1).includes(s.state.filter.kind) ? s.state.filter.kind : "prop", name: z.name.replace(/\.[^.]+$/, "") });
      N.asset && s.upsert(N.asset), H(r("Imported {name}").replace("{name}", N.asset?.name || z.name), { sticky: !0 });
    } catch (N) {
      H(`${z.name}: ${N.message || r("Import failed")}`, { sticky: !0 });
    }
  }
  async function ue(z) {
    try {
      const { asset: N } = await n.patch(K, z);
      s.upsert(N), z.kind && s.refresh();
    } catch (N) {
      H(N.message, { sticky: !0 });
    }
  }
  async function ae() {
    const z = re();
    if (!(!z || !await xt(
      e,
      r("Remove from the library"),
      r("Remove {name} from the library? Its model file stays on disk, so scenes that use it still open.").replace("{name}", z.name)
    )))
      try {
        await n.remove(z.id), ie(""), await s.refresh();
      } catch (se) {
        H(se.message, { sticky: !0 });
      }
  }
  async function Ce() {
    try {
      const { removed: z } = await n.cleanup();
      await s.refresh(), H(r("{n} entries without a model file removed").replace("{n}", z.length), { sticky: !0 });
    } catch (z) {
      H(z.message, { sticky: !0 });
    }
  }
  function We(z) {
    z === "agent" && !Io() && (z = "scene"), $ = z, D && (D.hidden = z !== "scene");
    for (const [N, se] of Object.entries(E))
      se && (se.hidden = N !== z);
    for (const N of a.querySelectorAll("[data-asset-view]"))
      N.classList.toggle("active", N.dataset.assetView === z);
    z === "assets" && I && (I = !1, s.refresh()), z === "agent" && U && (U = !1, t.onAgentFirstOpen?.());
  }
  function Ve() {
    const z = Io();
    S && (S.hidden = !z), !z && $ === "agent" && We("scene");
  }
  function Pe(z) {
    const N = Kr(z.target);
    if (N) {
      if (N.action === "switch-view") return We(N.view);
      if (N.action === "filter-kind")
        return W = N.kind === "set", x.scrollTop = 0, W ? ce() : void s.setFilter({ kind: N.kind });
      if (N.action === "asset-add") return he(re());
      if (N.action === "asset-remove") return void ae();
      if (N.action === "asset-cleanup") return void Ce();
      if (N.action === "asset-import")
        return T?.click();
      N.action === "card" && ie(N.assetId);
    }
  }
  function He(z) {
    const N = Kr(z.target);
    N?.action === "card" && he(J().find((se) => se.id === N.assetId));
  }
  function Ue() {
    clearTimeout(R), R = setTimeout(() => s.setFilter({ search: _.value }), 200);
  }
  function et(z) {
    const N = z.target.dataset?.assetField, se = z.target.value.trim();
    N && se && ue({ [N]: se });
  }
  function tt(z) {
    const N = [...z.target.files || []];
    z.target.value = "", we(N);
  }
  const it = s.subscribe(ce);
  return g?.addEventListener("click", Pe), g?.addEventListener("dblclick", He), a.querySelector('[data-role="left-tabs"]')?.addEventListener("click", Pe), _?.addEventListener("input", Ue), T?.addEventListener("change", tt), M?.addEventListener("change", et), x?.addEventListener("scroll", ge, { passive: !0 }), ce(), Ve(), {
    store: s,
    switchView: We,
    syncAgentAvailability: Ve,
    refresh: () => s.refresh(),
    dispose() {
      it(), clearTimeout(R), g?.removeEventListener("click", Pe), g?.removeEventListener("dblclick", He), a.querySelector('[data-role="left-tabs"]')?.removeEventListener("click", Pe), _?.removeEventListener("input", Ue), T?.removeEventListener("change", tt), M?.removeEventListener("change", et), x?.removeEventListener("scroll", ge), c.clear(), d?.dispose?.(), i.clear();
    }
  };
}
function km(e, t = {}) {
  const a = t.container || e.root?.querySelector(".viewport-wrap") || e.root, o = document.createElement("div");
  o.className = "oc-label-layer", o.setAttribute("aria-hidden", "true"), a?.appendChild(o);
  const n = [];
  let s = zo(e.state?.metadata?.viewport_labels);
  function i(p) {
    if (!n[p]) {
      const f = document.createElement("div");
      f.className = "oc-label", o.appendChild(f), n[p] = f;
    }
    return n[p];
  }
  function c() {
    return e.selectedObjectIds instanceof Set && e.selectedObjectIds.size ? e.selectedObjectIds : new Set([e.selectedObjectId].filter(Boolean));
  }
  function l() {
    const p = e.webgl?.projectWorldToScreen;
    if (s.mode === "off" || yt(e) || e.capturingClean || !p) {
      o.hidden = !0;
      return;
    }
    o.hidden = !1;
    const b = e.webgl.canvas, m = b && (b.clientWidth || b.getBoundingClientRect?.().width) || 1, h = b && (b.clientHeight || b.getBoundingClientRect?.().height) || 1, v = c(), u = Number(e.frame) || 0, w = Array.isArray(e.state?.objects) ? e.state.objects : [];
    let g = 0;
    for (const x of w) {
      if (!bn(x, { mode: s.mode, selectedIds: v })) continue;
      const y = gn(x, s.content);
      if (!y) continue;
      const _ = lo(w, x, u) || {
        position: x.position,
        size: x.size
      }, C = e.webgl.projectWorldToScreen(
        vn(_, x.type, x.annotation?.anchor),
        m,
        h
      );
      if (!C || C.behind) continue;
      const T = i(g);
      g += 1, T.hidden = !1, T.textContent = y, T.style.transform = `translate(-50%, -100%) translate(${Math.round(C.x)}px, ${Math.round(C.y)}px)`;
      const M = s.content === "annotation" ? x.annotation?.color : "";
      T.style.setProperty("--oc-label-accent", M || ""), T.classList.toggle("is-annotation", s.content === "annotation" && !!M);
    }
    for (let x = g; x < n.length; x += 1) n[x].hidden = !0;
  }
  function d(p) {
    s = zo({ ...s, ...p }), e.state.metadata = { ...e.state.metadata || {}, viewport_labels: { ...s } }, e.serialize?.(), l();
  }
  return l(), {
    update: l,
    get settings() {
      return { ...s };
    },
    setMode(p) {
      d({ mode: p });
    },
    setContent(p) {
      d({ content: p });
    },
    dispose() {
      o.remove(), n.length = 0;
    }
  };
}
function Sm(e) {
  const t = (a) => e.webgl?.getModelBoneNames?.(a) || [];
  return {
    /** Bones + a best-effort auto-map + completeness for one object. */
    getRigInfo(a) {
      const o = e.state?.objects?.find((i) => i.id === a) || null, n = t(a), s = Fo(n);
      return {
        objectId: a,
        assetId: o?.asset_id || null,
        isCharacter: o?.asset_kind === "character",
        rigProfile: o?.character?.rig_profile || null,
        boneNames: n,
        autoMap: s,
        autoMapStatus: un({ bone_map: s })
      };
    },
    /** The source bone name a canonical joint maps to, per the supplied map. */
    resolveJoint(a, o, n) {
      const s = (n || {})[o];
      return s && t(a).includes(s) ? s : null;
    },
    /** World position of a canonical joint's bone, or null. */
    getJointWorldTransform(a, o, n) {
      const s = this.resolveJoint(a, o, n);
      return s && e.webgl?.resolveModelBone?.(a, s) || null;
    },
    /** Run the auto-mapper on whatever is loaded for this object now. */
    autoMap(a) {
      return Fo(t(a));
    },
    /** Preview a motion clip on the loaded model (viewport only -- the durable
     * state write goes through the Semantic API). */
    setMotion(a, o) {
      const n = yn(o);
      return n ? !!(e.webgl?.applyMotionClip?.(a, n) ?? !0) : !1;
    },
    /** Sample the live bone rotations at the current frame, mapped to canonical
     * joints -- the input to "Bake current frame to pose". */
    sampleCanonicalPose(a, o) {
      return e.webgl?.sampleCharacterBonePose?.(a, o) || {};
    }
  };
}
function Dr(e) {
  return String(e ?? "").replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
}
function jm(e, t) {
  const a = (o) => [`<option value="">${r("— unmapped —")}</option>`].concat(
    e.map(
      (n) => `<option value="${Dr(n)}"${n === o ? " selected" : ""}>${Dr(n)}</option>`
    )
  ).join("");
  return xn.map((o) => {
    const n = t[o] || "", s = n && e.includes(n);
    return `<label class="oc-rig-row${s ? " ok" : ""}" data-joint="${o}">
      <span class="oc-rig-joint">${o}</span>
      <select data-rig-joint="${o}">${a(n)}</select>
      <span class="oc-rig-tick">${s ? "✓" : ""}</span>
    </label>`;
  }).join("");
}
function Cm(e, t = {}) {
  const a = e.root, o = t.apiClient || Jo({
    fetchApi: (w, g) => (e.api || e.app?.api).fetchApi(w, g)
  }), n = a.querySelector('[data-role="rig-mapper"]');
  if (!n) return { sync() {
  }, dispose() {
  } };
  const s = n.querySelector('[data-role="rig-mapper-grid"]'), i = n.querySelector('[data-role="rig-mapper-status"]');
  let c = null, l = {};
  const d = () => e.state?.objects?.find((w) => w.id === c) || null, p = () => e.webgl?.getModelBoneNames?.(c) || [];
  function f() {
    if (!i) return;
    const w = vr(l);
    vo(l) ? (i.textContent = r("Humanoid v1 ✓ — all 22 joints mapped"), i.dataset.state = "ok") : (i.textContent = r("Incomplete — {n} joint(s) unmapped").replace("{n}", w.length), i.dataset.state = "warn");
  }
  function b() {
    s && (s.innerHTML = jm(p(), l)), f();
  }
  function m() {
    const w = e.selectedObject?.(), g = w?.asset_kind === "character";
    if (n.hidden = !g, !g) {
      c = null;
      return;
    }
    w.id !== c && (c = w.id, n.open = !0, l = {}, w.asset_id ? o.get(w.asset_id).then((x) => {
      c === w.id && (l = { ...x?.asset?.rig?.bone_map || {} }, b());
    }).catch(() => b()) : b());
  }
  function h(w) {
    const g = w.target.closest("[data-rig-joint]");
    if (!g) return;
    const x = g.dataset.rigJoint;
    g.value ? l[x] = g.value : delete l[x], b();
  }
  function v(w) {
    const g = w.target.closest("[data-rig-act]")?.dataset.rigAct;
    g === "auto" ? (l = Fo(p()), b()) : g === "validate" ? (b(), e.setStatus?.(vo(l) ? r("Rig is complete") : r("Rig still missing: {list}").replace("{list}", vr(l).join(", ")))) : g === "save" && u();
  }
  async function u() {
    const w = d();
    if (!w?.asset_id) {
      e.setStatus?.(r("Instantiate this asset from the Asset Browser before mapping its rig"));
      return;
    }
    try {
      const g = await o.patch(w.asset_id, {
        rig: { profile: yr, bone_map: l }
      });
      w.character = {
        ...w.character || {},
        rig_profile: vo(l) ? yr : null
      }, e.assetBrowser?.store?.upsert?.(g.asset), e.checkpoint?.("Save rig mapping"), e.serialize?.(), e.refreshObjects?.(), e.refreshInspector?.(), e.setStatus?.(r("Rig mapping saved"));
    } catch (g) {
      e.setStatus?.(g.message || r("Could not save the rig mapping"));
    }
  }
  return s?.addEventListener("change", h), n.addEventListener("click", v), m(), {
    sync: m,
    get boneMap() {
      return { ...l };
    },
    dispose() {
      s?.removeEventListener("change", h), n.removeEventListener("click", v);
    }
  };
}
function $m(e, t = {}) {
  const a = t.container || e.root?.querySelector(".viewport-wrap") || e.root, o = document.createElement("div");
  o.className = "oc-rig-overlay", a?.appendChild(o);
  const n = /* @__PURE__ */ new Map();
  function s(c) {
    let l = n.get(c);
    return l || (l = document.createElement("button"), l.type = "button", l.className = "oc-rig-dot", l.dataset.joint = c, l.title = c, l.addEventListener("click", (d) => {
      d.stopPropagation(), t.onPick?.(c);
    }), o.appendChild(l), n.set(c, l)), l;
  }
  function i() {
    const c = t.isActive?.();
    if (!c || !e.webgl?.projectWorldToScreen) {
      o.hidden = !0;
      return;
    }
    o.hidden = !1;
    const { objectId: l, boneMap: d, selectedJoint: p } = c, f = e.characterRuntime, b = /* @__PURE__ */ new Set(), m = e.webgl.canvas, h = m && (m.clientWidth || m.getBoundingClientRect?.().width) || 1, v = m && (m.clientHeight || m.getBoundingClientRect?.().height) || 1;
    for (const u of xn) {
      const w = d?.[u];
      if (!w) continue;
      const g = f?.getJointWorldTransform?.(l, u, d) || e.webgl.resolveModelBone?.(l, w);
      if (!g?.world) continue;
      const x = e.webgl.projectWorldToScreen(g.world, h, v);
      if (!x || x.behind) continue;
      const y = s(u);
      y.hidden = !1, y.classList.toggle("selected", u === p), y.style.transform = `translate(-50%, -50%) translate(${Math.round(x.x)}px, ${Math.round(x.y)}px)`, b.add(u);
    }
    for (const [u, w] of n) b.has(u) || (w.hidden = !0);
  }
  return i(), {
    update: i,
    dispose() {
      o.remove(), n.clear();
    }
  };
}
const _m = /[^a-z0-9_-]+/g;
function Em(e, t = {}) {
  const a = e.root, o = t.apiClient || Jo({
    fetchApi: (S, E) => (e.api || e.app?.api).fetchApi(S, E)
  }), n = a.querySelector('[data-role="pose-editor"]');
  if (!n) return { sync() {
  }, update() {
  }, dispose() {
  } };
  const s = n.querySelector('[data-role="pose-preset"]'), i = n.querySelector('[data-pose-act="edit"]'), c = n.querySelector('[data-role="pose-joint-row"]'), l = n.querySelector('[data-role="pose-joint-name"]'), d = ["x", "y", "z"].map((S) => n.querySelector(`[data-role="pose-rot-${S}"]`));
  let p = null, f = !1, b = /* @__PURE__ */ new Map();
  const m = () => e.state?.objects?.find((S) => S.id === p) || null, h = () => e.rigMapper?.boneMap && Object.keys(e.rigMapper.boneMap).length ? e.rigMapper.boneMap : null, v = () => e.subSelection?.type === "character_joint" && e.subSelection.objectId === p ? e.subSelection.jointId : null;
  function u(S) {
    const E = xr({ ...S, preset_id: S.id });
    return { id: S.id, name: S.name || S.id, root_offset: E.root_offset, joints: E.joints };
  }
  function w(S) {
    const E = b.get(S?.pose?.preset_id) || null;
    return Ls({ preset: E, overrides: S?.pose }).joints;
  }
  function g() {
    const S = m();
    !S?.character || !h() || e.webgl?.applyCharacterPose?.(p, h(), f || S.character.pose?.joints ? w(S.character) : {});
  }
  function x() {
    const S = v(), E = f && !!S;
    if (c && (c.hidden = !E), !E) return;
    l && (l.textContent = S);
    const K = m(), W = w(K?.character)[S] || [0, 0, 0, 1], R = Os(W);
    d.forEach((I, U) => {
      I && document.activeElement !== I && (I.value = String(Math.round(R[U] * 100) / 100));
    });
  }
  function y() {
    const S = m(), E = !!S?.character?.motion;
    if (i && (i.classList.toggle("active", f), i.disabled = E, i.title = E ? r("Clear the motion clip to edit the pose") : r("Toggle FK pose editing")), s) {
      const K = [["neutral", r("Standing Neutral")]].concat([...b.values()].filter((R) => R.id !== "neutral").map((R) => [R.id, R.name || R.id])), W = K.map((R) => R.join(":")).join("|");
      s.dataset.sig !== W && (s.dataset.sig = W, s.replaceChildren(...K.map(([R, I]) => {
        const U = document.createElement("option");
        return U.value = R, U.textContent = I, U;
      }))), document.activeElement !== s && (s.value = S?.character?.pose?.preset_id || "neutral");
    }
    x(), g();
  }
  async function _() {
    try {
      const S = await o.listPoses();
      b = new Map((S.poses || []).filter((E) => E?.id).map((E) => [E.id, u(E)]));
    } catch {
      b = /* @__PURE__ */ new Map();
    }
    b.has("neutral") || b.set("neutral", u({ id: "neutral", name: "Standing Neutral" })), y();
  }
  function C() {
    const S = v();
    if (!S) return;
    const E = d.map((R) => Number(R?.value) || 0), K = Fs(E), W = e.directorApi?.execute({
      version: 1,
      id: `tx_pose_${Date.now().toString(36)}`,
      description: "Pose joint",
      operations: [{ type: "character.set_joint_rotation", objectId: p, joint: S, rotation: K }]
    });
    W && !W.ok && e.setStatus?.(W.error?.message || r("Could not set the joint")), y();
  }
  function T() {
    const S = s?.value || "neutral", E = b.get(S) || xr({ preset_id: S });
    e.directorApi?.execute({
      version: 1,
      id: `tx_preset_${Date.now().toString(36)}`,
      description: "Pose preset",
      operations: [{ type: "character.set_pose", objectId: p, pose: { preset_id: S, root_offset: E.root_offset, joints: {} } }]
    }), y();
  }
  async function M() {
    const S = m();
    if (!S?.character) return;
    const E = (await zt(e, r("Save Pose"), r("Pose name"), ""))?.trim();
    if (!E || e.disposed) return;
    const K = E.toLowerCase().replace(_m, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "pose";
    try {
      const W = await o.savePose({
        id: K,
        name: E,
        profile: "omnicam_humanoid_v1",
        root_offset: S.character.pose?.root_offset || [0, 0, 0],
        joints: w(S.character)
      });
      b.set(W.pose.id, u(W.pose)), e.setStatus?.(r("Pose saved: {name}").replace("{name}", E)), y();
    } catch (W) {
      e.setStatus?.(W.message || r("Could not save the pose"));
    }
  }
  function L() {
    const S = m();
    !S?.character || S.character.motion || (f = !f, !f && e.subSelection?.type === "character_joint" && (e.subSelection = null), y(), e.rigOverlay?.update?.());
  }
  function D(S) {
    f && (e.subSelection = { type: "character_joint", objectId: p, jointId: S }, y(), e.rigOverlay?.update?.());
  }
  const A = $m(e, {
    onPick: D,
    isActive: () => f && p && h() ? { objectId: p, boneMap: h(), selectedJoint: v() } : null
  });
  e.rigOverlay = A;
  function P() {
    const S = e.selectedObject?.(), E = S?.asset_kind === "character";
    if (n.hidden = !E, !E) {
      f && (f = !1), p = null, A.update();
      return;
    }
    S.id !== p && (p = S.id, f = !1, e.subSelection?.type === "character_joint" && (e.subSelection = null), b.size || _()), y(), A.update();
  }
  s?.addEventListener("change", T), i?.addEventListener("click", L), n.querySelector('[data-pose-act="save"]')?.addEventListener("click", M);
  for (const S of d)
    S?.addEventListener("change", C), S?.addEventListener("input", C);
  return _(), {
    sync: P,
    update() {
      A.update(), g();
    },
    get editing() {
      return f;
    },
    dispose() {
      A.dispose(), s?.removeEventListener("change", T), i?.removeEventListener("click", L);
      for (const S of d)
        S?.removeEventListener("change", C), S?.removeEventListener("input", C);
    }
  };
}
function Rr(e, t) {
  const a = document.createElement("option");
  return a.value = e, a.textContent = t, a;
}
function ko(e, t) {
  e && document.activeElement !== e && (e.value = String(t));
}
function Mm(e) {
  const t = e.root?.querySelector('[data-role="motion-editor"]');
  if (!t) return { sync() {
  }, dispose() {
  } };
  const a = (g) => t.querySelector(`[data-role="${g}"]`), o = a("motion-clip"), n = a("motion-start"), s = a("motion-end"), i = a("motion-speed"), c = a("motion-loop"), l = t.querySelector('[data-motion-act="bake"]');
  let d = null, p = 0;
  const f = () => e.state?.objects?.find((g) => g.id === d) || null, b = () => e.modelInfoById?.get(d)?.animationNames || [];
  function m() {
    const g = o?.value || "";
    return g ? yn({
      clip_id: g,
      start_frame: Number(n?.value) || 0,
      end_frame: Number(s?.value) || 0,
      speed: Number(i?.value) || 1,
      loop: c?.checked !== !1,
      offset_seconds: 0
    }) : null;
  }
  function h() {
    const g = m(), x = wr(f()?.character?.motion);
    g ? x[p] = g : x.splice(p, 1);
    const [y, ..._] = x, C = y ? { ...y, then: _ } : null, T = C ? { type: "character.set_motion", objectId: d, motion: C } : { type: "character.clear_motion", objectId: d }, M = e.directorApi?.execute({
      version: 1,
      id: `tx_motion_${Date.now().toString(36)}`,
      description: "Character motion",
      operations: [T]
    });
    M && !M.ok && e.setStatus?.(M.error?.message || r("Could not set the motion")), e.poseEditor?.sync?.(), v();
  }
  function v() {
    const g = f(), x = b();
    p = Ks(g?.character?.motion, e.frame || 0);
    const y = wr(g?.character?.motion)[p] || null;
    if (o) {
      const C = x.join("|");
      o.dataset.sig !== C && (o.dataset.sig = C, o.replaceChildren(
        Rr("", x.length ? r("No motion (static)") : r("No clips in this model")),
        ...x.map((T) => Rr(T, T))
      )), document.activeElement !== o && (o.value = y?.clip_id || ""), o.disabled = !x.length;
    }
    ko(n, y?.start_frame ?? 0), ko(s, y?.end_frame ?? 0), ko(i, y?.speed ?? 1), c && document.activeElement !== c && (c.checked = y ? y.loop !== !1 : !0);
    const _ = !!y;
    for (const C of [n, s, i, c]) C && (C.disabled = !_);
    l && (l.disabled = !_);
  }
  function u() {
    const g = f(), x = e.rigMapper?.boneMap;
    if (!g?.character || !x || !Object.keys(x).length) {
      e.setStatus?.(r("Map the rig before baking a pose"));
      return;
    }
    const y = e.characterRuntime?.sampleCanonicalPose?.(d, x) || {};
    e.directorApi?.execute({
      version: 1,
      id: `tx_bake_${Date.now().toString(36)}`,
      description: "Bake frame to pose",
      operations: [
        { type: "character.clear_motion", objectId: d },
        {
          type: "character.set_pose",
          objectId: d,
          pose: { preset_id: "neutral", root_offset: g.character.pose?.root_offset || [0, 0, 0], joints: y }
        }
      ]
    }), e.setStatus?.(r("Baked current frame to pose")), v(), e.poseEditor?.sync?.();
  }
  function w() {
    const g = e.selectedObject?.(), x = ["character", "animal"].includes(g?.asset_kind);
    if (t.hidden = !x, !x) {
      d = null;
      return;
    }
    d = g.id, v();
  }
  o?.addEventListener("change", h);
  for (const g of [n, s, i, c]) g?.addEventListener("change", h);
  return l?.addEventListener("click", u), {
    sync: w,
    dispose() {
      o?.removeEventListener("change", h);
      for (const g of [n, s, i, c]) g?.removeEventListener("change", h);
      l?.removeEventListener("click", u);
    }
  };
}
function Ke(e, t) {
  return [...e.querySelectorAll(`[data-role="${t}"]`)];
}
function Un(e) {
  return {
    status: e.querySelector('[data-role="status"]'),
    time: e.querySelector('[data-role="time"]'),
    frames: Ke(e, "frame"),
    scrubs: Ke(e, "scrub"),
    cameraFov: Ke(e, "camera-fov"),
    cameraRoll: Ke(e, "camera-roll"),
    cameraFocal: Ke(e, "camera-focal"),
    viewportZoom: Ke(e, "viewport-zoom"),
    cameraType: Ke(e, "camera-type"),
    cameraNear: Ke(e, "camera-near"),
    cameraFar: Ke(e, "camera-far")
  };
}
const Tm = /* @__PURE__ */ new Set(["translate", "rotate", "scale"]), Am = /* @__PURE__ */ new Set(["world", "local"]), De = 180 / Math.PI;
function Nr(e) {
  return [e.x, e.y, e.z];
}
function Pm(e) {
  return [e.x * De, e.y * De, e.z * De];
}
function Im({
  THREE: e,
  camera: t,
  domElement: a,
  scene: o,
  onDragStart: n,
  onTransform: s,
  onDragEnd: i,
  onDraggingChanged: c,
  controlsFactory: l,
  anchorFactory: d
} = {}) {
  const p = d ? d() : new e.Object3D(), f = l ? l(t, a) : new _l(t, a);
  let b = null;
  o?.add && (b = typeof f.getHelper == "function" ? f.getHelper() : f, o.add(b), o.add(p));
  let m = null, h = null, v = !1, u = null, w = [0, 0, 0];
  function g() {
    return {
      position: Nr(p.position),
      rotationDeg: Pm(p.rotation),
      scale: Nr(p.scale)
    };
  }
  function x($) {
    p.position.set(...$.position), p.rotation.set(
      $.rotationDeg[0] / De,
      $.rotationDeg[1] / De,
      $.rotationDeg[2] / De
    ), p.scale.set(...$.scale);
  }
  function y($) {
    return (($ + 180) % 360 + 360) % 360 - 180;
  }
  function _($) {
    if (!h) return { position: [0, 0, 0], rotationDeg: [0, 0, 0], scaleFactors: [1, 1, 1] };
    const V = $.rotationDeg.map((H, J) => {
      const re = u ? u[J] : h.rotationDeg[J];
      return w[J] += y(H - re), w[J];
    });
    return u = $.rotationDeg, {
      position: $.position.map((H, J) => H - h.position[J]),
      rotationDeg: V,
      scaleFactors: $.scale.map((H, J) => h.scale[J] === 0 ? 1 : H / h.scale[J])
    };
  }
  function C() {
    h = g(), u = null, w = [0, 0, 0], n?.({ targetSpec: m });
  }
  function T() {
    if (!h) return;
    const $ = g();
    s?.({
      targetSpec: m,
      position: $.position,
      rotationDeg: $.rotationDeg,
      scale: $.scale,
      delta: _($)
    });
  }
  function M() {
    if (!h) return;
    const $ = g();
    i?.({
      targetSpec: m,
      position: $.position,
      rotationDeg: $.rotationDeg,
      scale: $.scale,
      delta: _($),
      cancelled: !1
    }), h = null;
  }
  function L($) {
    v = !!$?.value, c?.(v);
  }
  f.addEventListener?.("mouseDown", C), f.addEventListener?.("objectChange", T), f.addEventListener?.("mouseUp", M), f.addEventListener?.("dragging-changed", L);
  function D($) {
    m = $, p.position.set(...$.position || [0, 0, 0]);
    const V = $.rotation || [0, 0, 0];
    p.rotation.set(V[0] / De, V[1] / De, V[2] / De), p.scale.set(...$.scale || [1, 1, 1]), f.attach(p), f.visible = !0;
  }
  function A() {
    m = null, h = null, f.detach(), f.visible = !1;
  }
  function P($) {
    "camera" in f && (f.camera = $);
  }
  function S($) {
    if (!Tm.has($)) throw new Error(`createTransformControlsAdapter: unknown mode "${$}"`);
    f.setMode ? f.setMode($) : f.mode = $;
  }
  function E($) {
    if (!Am.has($)) throw new Error(`createTransformControlsAdapter: unknown space "${$}"`);
    f.space = $;
  }
  function K($) {
    f.setTranslationSnap ? f.setTranslationSnap($) : f.translationSnap = $;
  }
  function W($) {
    f.setRotationSnap ? f.setRotationSnap($) : f.rotationSnap = $;
  }
  function R($) {
    f.setScaleSnap ? f.setScaleSnap($) : f.scaleSnap = $;
  }
  function I() {
    if (!h) return;
    const $ = h;
    h = null, u = null, w = [0, 0, 0], x($), s?.({
      targetSpec: m,
      position: $.position,
      rotationDeg: $.rotationDeg,
      scale: $.scale,
      delta: { position: [0, 0, 0], rotationDeg: [0, 0, 0], scaleFactors: [1, 1, 1] }
    }), i?.({
      targetSpec: m,
      position: $.position,
      rotationDeg: $.rotationDeg,
      scale: $.scale,
      delta: { position: [0, 0, 0], rotationDeg: [0, 0, 0], scaleFactors: [1, 1, 1] },
      cancelled: !0
    }), f.pointerUp?.(null);
  }
  function U() {
    f.removeEventListener?.("mouseDown", C), f.removeEventListener?.("objectChange", T), f.removeEventListener?.("mouseUp", M), f.removeEventListener?.("dragging-changed", L), o?.remove && b && o.remove(b), o?.remove && o.remove(p), f.dispose?.(), m = null, h = null;
  }
  return {
    attach: D,
    detach: A,
    setCamera: P,
    setMode: S,
    setSpace: E,
    setTranslationSnap: K,
    setRotationSnap: W,
    setScaleSnap: R,
    cancelDrag: I,
    dispose: U,
    isDragging: () => v,
    // True whenever the pointer currently hovers (or is dragging) a visible
    // handle -- `controls.axis` is kept live by TransformControls' own
    // continuous pointermove hover listener, independent of whether a drag
    // has actually started. Callers use this to detect "the next pointerdown
    // belongs to this gizmo" before TransformControls' own listener runs.
    isHoveringHandle: () => !!f.axis
  };
}
const zm = /* @__PURE__ */ new Set([
  "object",
  "camera",
  "camera_target",
  "path_point",
  "path_group",
  "camera_path",
  "path_point_target"
]);
function Fm(e, { controlsFactory: t, anchorFactory: a } = {}) {
  let o = null, n = null, s = !1, i = null, c = !1;
  function l(S) {
    if (!o) return;
    const E = S || e.state.spatial_snap_mode === "grid";
    o.setTranslationSnap(E ? Math.max(0.01, Number(e.state.spatial_grid_size) || 0.5) : null), o.setRotationSnap(E ? Math.PI / 12 : null), o.setScaleSnap(E ? 0.1 : null);
  }
  function d(S) {
    c = !!(S.ctrlKey || S.metaKey), o?.isDragging?.() && l(c);
  }
  function p() {
    s || typeof window > "u" || (s = !0, window.addEventListener("keydown", d, !0), window.addEventListener("keyup", d, !0));
  }
  function f() {
    s && (s = !1, window.removeEventListener("keydown", d, !0), window.removeEventListener("keyup", d, !0));
  }
  function b() {
    return o || (!e.webgl || !e.interactionElement ? null : (o = Im({
      THREE: $l,
      camera: e.webgl.activeCamera,
      domElement: e.interactionElement,
      scene: e.webgl.scene,
      controlsFactory: t,
      anchorFactory: a,
      onDragStart: m,
      onTransform: x,
      onDragEnd: T,
      onDraggingChanged: (S) => {
        e.transformControlsDragging = S;
      }
    }), p(), o));
  }
  function m({ targetSpec: S }) {
    if (S) {
      if (l(c), S.type === "object") {
        e.checkpoint("Transform object");
        const E = Rs(e), K = (E.length ? E : [S.object]).map((R) => ({
          object: R,
          transform: qe(R)
        }));
        for (const R of K) e.beginObjectEdit(R.object);
        const W = K.reduce((R, I) => je(R, I.transform.position), [0, 0, 0]).map((R) => R / K.length);
        n = { type: "object", group: K, pivot: W };
        return;
      }
      if (S.type === "camera") {
        e.checkpoint("Transform camera"), e.beginCameraEdit(), n = { type: "camera", position: [...e.camera.position], target: [...e.camera.target] };
        return;
      }
      if (S.type === "camera_target") {
        e.checkpoint("Move camera target"), e.beginCameraEdit();
        const E = e.activeCameraTrack?.(), K = !!E?.target_object_id;
        n = {
          type: "camera_target",
          tracking: K,
          base: K ? [...E.target_offset || [0, 0, 0]] : [...e.camera.target]
        };
        return;
      }
      if (S.type === "camera_path") {
        const E = S.track;
        if (!E || E.locked || !(E.keyframes?.length >= 1)) return;
        e.checkpoint("Transform camera path"), n = {
          type: "camera_path",
          trackId: E.id,
          origin: wn(E.keyframes),
          baseKeys: E.keyframes.map((K) => ({ ...K, camera: me(K.camera) }))
        };
        return;
      }
      if (S.type === "path_point" || S.type === "path_group") {
        const E = S.track;
        if (!E || E.locked) return;
        const K = S.type === "path_point" ? [S.frame] : S.frames;
        e.checkpoint(S.type === "path_point" ? "Transform path point" : "Transform path selection"), n = {
          type: S.type,
          trackId: E.id,
          origin: S.position,
          selectedFrames: new Set(K),
          baseKeys: E.keyframes.map((W) => ({ ...W, camera: me(W.camera) })),
          lookAtActive: kn(E, e.state.objects)
        };
        return;
      }
      if (S.type === "path_point_target") {
        const E = S.track;
        if (!E || E.locked || S.readOnly) return;
        e.checkpoint("Move camera path target"), n = {
          type: "path_point_target",
          trackId: E.id,
          frame: S.frame,
          baseKeys: E.keyframes.map((K) => ({ ...K, camera: me(K.camera) }))
        };
      }
    }
  }
  function h(S) {
    const E = e.state.gizmo_mode;
    return E === "translate" ? { mode: E, delta: S.position } : E === "scale" ? { mode: E, origin: n.origin, factors: S.scaleFactors } : { mode: E, origin: n.origin, rotationDeg: S.rotationDeg };
  }
  function v(S) {
    S.id === e.state.active_camera_id && (e.state.keyframes = S.keyframes), e.camera = _e(S, e.frame, e.state.objects), S.camera = me(e.camera), e.refreshKeys();
  }
  function u(S) {
    const E = e.state.cameras.find((K) => K.id === n.trackId);
    E && (E.keyframes = Sn(n.baseKeys, h(S)), v(E));
  }
  function w(S) {
    const E = e.state.cameras.find((W) => W.id === n.trackId);
    if (!E) return;
    const K = { ...h(S), lookAtActive: n.lookAtActive };
    E.keyframes = qs(n.baseKeys, n.selectedFrames, K), v(E);
  }
  function g(S) {
    const E = e.state.cameras.find((K) => K.id === n.trackId);
    E && (E.keyframes = Bs(n.baseKeys, [n.frame], { delta: S.position }), v(E));
  }
  function x({ delta: S }) {
    n && (n.type === "object" ? y(S) : n.type === "camera" ? _(S) : n.type === "camera_target" ? C(S) : n.type === "camera_path" ? u(S) : n.type === "path_point" || n.type === "path_group" ? w(S) : n.type === "path_point_target" && g(S), e.render());
  }
  function y(S) {
    const { group: E, pivot: K } = n, W = e.state.gizmo_mode;
    for (const R of E)
      if (W === "translate")
        R.object.position = je(R.transform.position, S.position);
      else if (W === "rotate")
        R.object.position = je(K, kr(Le(R.transform.position, K), S.rotationDeg)), R.object.rotation = je(R.transform.rotation, S.rotationDeg);
      else if (W === "scale") {
        const I = Le(R.transform.position, K);
        R.object.position = je(K, I.map((U, $) => U * S.scaleFactors[$])), R.object.size = R.transform.size.map((U, $) => Math.max(0.01, U * S.scaleFactors[$]));
      }
    for (const R of E) e.commitObjectEdit(R.object);
  }
  function _(S) {
    if (e.state.gizmo_mode === "translate")
      e.camera.position = je(n.position, S.position);
    else {
      const E = Le(n.target, n.position);
      e.camera.target = je(n.position, kr(E, S.rotationDeg));
    }
    e.commitCameraEdit();
  }
  function C(S) {
    const E = je(n.base, S.position);
    n.tracking ? Ns(e, E) : e.camera.target = E, e.commitCameraEdit();
  }
  function T({ cancelled: S }) {
    if (!n) return;
    const E = n.type;
    S ? (e.undo(), (E === "camera" || E === "camera_target") && e.finishCameraEdit()) : E === "camera" || E === "camera_target" ? e.finishCameraEdit() : (e.editingKeyFrame = null, e.updateKeyVisualState?.(), e.drawCurveEditor?.()), n = null, e.refreshInspector(), e.render();
  }
  function M() {
    if (!e.webgl || !e.interactionElement) return;
    const S = yt(e) ? null : Ds(e), E = e.state.gizmo_mode || "translate", K = !!S && !S.readOnly && zm.has(S.type) && S.allowedModes.includes(E);
    if (i = K ? S.type : null, !K) {
      o?.detach();
      return;
    }
    b() && (o.isDragging() || (o.setCamera(e.webgl.activeCamera), o.setMode(E), o.setSpace(e.state.gizmo_space === "local" ? "local" : "world"), o.attach(S)));
  }
  function L() {
    return !!o?.isHoveringHandle?.();
  }
  function D() {
    o?.cancelDrag();
  }
  function A() {
    return i;
  }
  function P() {
    f(), o?.dispose(), o = null, n = null, i = null;
  }
  return { sync: M, isPointerOverHandle: L, cancelDrag: D, currentLiveType: A, dispose: P };
}
function Lm(e, t) {
  e.checkpoint(`Apply preset: ${t}`);
  const a = e.activeCameraTrack(), o = Ll(t, {
    duration_frames: e.state.duration_frames,
    target: e.camera.target || [0, 1.5, 0]
  });
  a.keyframes = o, a.id === e.state.active_camera_id && (e.state.keyframes = o), e.serialize(), e.refreshKeys(), e.setFrame(0, !0), e.render(), e.setStatus(`Preset applied: ${t}`);
}
function Om(e, t) {
  e.checkpoint(`Apply camera shake: ${t}`);
  const a = e.activeCameraTrack();
  (!a.keyframes || a.keyframes.length === 0) && (a.keyframes = [
    { frame: 0, camera: me(e.camera), interpolation: "smooth" },
    { frame: e.state.duration_frames - 1, camera: me(e.camera), interpolation: "smooth" }
  ]);
  const o = e.resolveSelectedFrames ? e.resolveSelectedFrames() : [...e.selectedKeyFrames || []].sort((s, i) => s - i);
  let n;
  if (o.length >= 2) {
    const s = o[0], i = o.at(-1), c = (a.keyframes || []).filter((f) => f.frame < s), l = (a.keyframes || []).filter((f) => f.frame > i), d = (a.keyframes || []).filter((f) => f.frame >= s && f.frame <= i), p = Ar({ keyframes: d, duration_frames: i + 1 }, { type: t, intensity: 1, duration_frames: i + 1 });
    n = [...c, ...p, ...l].sort((f, b) => f.frame - b.frame);
  } else
    n = Ar(a, { type: t, intensity: 1, duration_frames: e.state.duration_frames });
  a.keyframes = n, a.id === e.state.active_camera_id && (e.state.keyframes = n), e.serialize(), e.refreshKeys(), e.render(), e.setStatus(o.length >= 2 ? `Camera shake applied on selection: ${t}` : `Camera shake applied: ${t}`);
}
function Km(e, t) {
  e.checkpoint(`Apply blocking scene: ${t}`);
  const a = e.state.duration_frames || 120, o = e.activeCameraTrack();
  t === "foreground_reveal" ? (e.state.objects = [
    { id: "fg_pillar", name: "Foreground Pillar", type: "cube", transform: { position: [-1.4, 1.5, 2.2], rotation: [0, 0, 0], scale: [0.4, 3.2, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "subject_card", name: "Subject Card", type: "card", transform: { position: [0.2, 1.5, 0], rotation: [0, 0, 0], scale: [2, 2, 1] }, material_mode: "original", enabled: !0 },
    { id: "bg_wall", name: "Background Wall", type: "cube", transform: { position: [0, 2, -5], rotation: [0, 0, 0], scale: [10, 4, 0.2] }, material_mode: "neutral", enabled: !0 }
  ], o.keyframes = [
    { frame: 0, camera: { position: [-3.2, 1.5, 4.2], target: [0.2, 1.5, 0], fov: 32, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: a - 1, camera: { position: [1.8, 1.5, 3.8], target: [0.2, 1.5, 0], fov: 32, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" }
  ]) : t === "doorway_pass" ? (e.state.objects = [
    { id: "wall_left", name: "Wall Left", type: "cube", transform: { position: [-2.2, 1.5, 2], rotation: [0, 0, 0], scale: [2.8, 3.2, 0.3] }, material_mode: "neutral", enabled: !0 },
    { id: "wall_right", name: "Wall Right", type: "cube", transform: { position: [2.2, 1.5, 2], rotation: [0, 0, 0], scale: [2.8, 3.2, 0.3] }, material_mode: "neutral", enabled: !0 },
    { id: "door_lintel", name: "Door Lintel", type: "cube", transform: { position: [0, 2.9, 2], rotation: [0, 0, 0], scale: [1.6, 0.5, 0.3] }, material_mode: "neutral", enabled: !0 },
    { id: "room_subject", name: "Subject", type: "sphere", transform: { position: [0, 1.2, -2.5], rotation: [0, 0, 0], scale: [1, 1, 1] }, material_mode: "original", enabled: !0 }
  ], o.keyframes = [
    { frame: 0, camera: { position: [0, 1.6, 6.5], target: [0, 1.2, -2.5], fov: 40, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: a - 1, camera: { position: [0, 1.4, -0.5], target: [0, 1.2, -2.5], fov: 40, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" }
  ]) : t === "over_the_shoulder" ? (e.state.objects = [
    { id: "fg_human", name: "Foreground OTS", type: "human", transform: { position: [-0.6, 0, 1.4], rotation: [0, 25, 0], scale: [1, 1, 1] }, material_mode: "wireframe", enabled: !0 },
    { id: "main_subject", name: "Primary Subject", type: "cube", transform: { position: [0.6, 1.2, -1.2], rotation: [0, -15, 0], scale: [1, 1.5, 0.8] }, material_mode: "original", enabled: !0 }
  ], o.keyframes = [
    { frame: 0, camera: { position: [-1.1, 1.7, 2.6], target: [0.6, 1.4, -1.2], fov: 30, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: a - 1, camera: { position: [-0.9, 1.65, 2.2], target: [0.6, 1.4, -1.2], fov: 30, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" }
  ]) : t === "perspective_corridor" ? (e.state.objects = [
    { id: "col_l1", name: "Column L1", type: "cube", transform: { position: [-1.8, 1.5, 4], rotation: [0, 0, 0], scale: [0.4, 3, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "col_r1", name: "Column R1", type: "cube", transform: { position: [1.8, 1.5, 4], rotation: [0, 0, 0], scale: [0.4, 3, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "col_l2", name: "Column L2", type: "cube", transform: { position: [-1.8, 1.5, 1.5], rotation: [0, 0, 0], scale: [0.4, 3, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "col_r2", name: "Column R2", type: "cube", transform: { position: [1.8, 1.5, 1.5], rotation: [0, 0, 0], scale: [0.4, 3, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "col_l3", name: "Column L3", type: "cube", transform: { position: [-1.8, 1.5, -1], rotation: [0, 0, 0], scale: [0.4, 3, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "col_r3", name: "Column R3", type: "cube", transform: { position: [1.8, 1.5, -1], rotation: [0, 0, 0], scale: [0.4, 3, 0.4] }, material_mode: "neutral", enabled: !0 },
    { id: "center_focus", name: "Corridor Target", type: "sphere", transform: { position: [0, 1.5, -4], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8] }, material_mode: "original", enabled: !0 }
  ], o.keyframes = [
    { frame: 0, camera: { position: [0, 1.6, 6], target: [0, 1.5, -4], fov: 45, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: a - 1, camera: { position: [0, 1.6, 0.5], target: [0, 1.5, -4], fov: 45, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" }
  ]) : t === "tabletop_orbit" && (e.state.objects = [
    { id: "pedestal", name: "Pedestal Table", type: "cube", transform: { position: [0, 0.4, 0], rotation: [0, 0, 0], scale: [2, 0.8, 2] }, material_mode: "neutral", enabled: !0 },
    { id: "product", name: "Product Hero", type: "sphere", transform: { position: [0, 1.2, 0], rotation: [0, 0, 0], scale: [0.7, 0.7, 0.7] }, material_mode: "original", enabled: !0 }
  ], o.keyframes = [
    { frame: 0, camera: { position: [0, 1.4, 3.2], target: [0, 1, 0], fov: 35, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: Math.round(a * 0.25), camera: { position: [3.2, 1.4, 0], target: [0, 1, 0], fov: 35, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: Math.round(a * 0.5), camera: { position: [0, 1.4, -3.2], target: [0, 1, 0], fov: 35, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: Math.round(a * 0.75), camera: { position: [-3.2, 1.4, 0], target: [0, 1, 0], fov: 35, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" },
    { frame: a - 1, camera: { position: [0, 1.4, 3.2], target: [0, 1, 0], fov: 35, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 1e4 }, interpolation: "smooth" }
  ]), o.id === e.state.active_camera_id && (e.state.keyframes = o.keyframes), e.serialize(), e.refreshObjects(), e.refreshKeys(), e.setFrame(0, !0), e.render(), e.setStatus(`Blocking scene set: ${t.replace("_", " ")}`);
}
const Dm = Object.freeze([
  "custom",
  "constant",
  "ease_in",
  "ease_out",
  "ease_in_out"
]);
function Gn(e) {
  return (e || []).map((t) => ({
    ...t,
    camera: t.camera ? {
      ...t.camera,
      position: [...t.camera.position || []],
      target: [...t.camera.target || []]
    } : t.camera,
    ...t.timing ? { timing: { ...t.timing } } : {},
    ...t.tangents ? { tangents: structuredClone(t.tangents) } : {},
    ...t.references ? { references: structuredClone(t.references) } : {}
  }));
}
function Rm(e, t) {
  const a = e?.camera?.position || [0, 0, 0], o = t?.camera?.position || [0, 0, 0];
  return Math.hypot(
    Number(o[0] || 0) - Number(a[0] || 0),
    Number(o[1] || 0) - Number(a[1] || 0),
    Number(o[2] || 0) - Number(a[2] || 0)
  );
}
function Nm(e) {
  const t = [...e || []].sort((n, s) => n.frame - s.frame);
  if (!t.length) return [];
  const a = [0];
  for (let n = 1; n < t.length; n += 1)
    a.push(a[n - 1] + Rm(t[n - 1], t[n]));
  const o = a.at(-1) || 0;
  return o <= 1e-9 ? t.map((n, s) => t.length <= 1 ? 0 : s / (t.length - 1)) : a.map((n) => n / o);
}
function qm(e, t) {
  const a = Math.max(0, Math.min(1, Number(e) || 0));
  return t === "ease_in" ? 1.75 - 1.5 * a : t === "ease_out" ? 0.25 + 1.5 * a : t === "ease_in_out" ? 0.25 + 1.5 * Math.abs(2 * a - 1) : 1;
}
function Bm(e, { preset: t = "constant", strength: a = 1 } = {}) {
  const o = Gn(e).sort((i, c) => i.frame - c.frame);
  if (t === "custom" || !Dm.includes(t)) return o;
  const n = Math.max(0, Math.min(1, Number(a) || 0)), s = Nm(o);
  return o.map((i, c) => {
    const l = Xe(i), d = qm(s[c], t), p = l + (d - l) * n;
    return Ho(i, p);
  });
}
function Wm(e, {
  preset: t = "custom",
  strength: a = 1,
  startFrame: o = null,
  endFrame: n = null
} = {}) {
  const s = Gn(e).sort((f, b) => f.frame - b.frame);
  if (s.length < 2) return { ok: !1, reason: "not_enough_keys" };
  const i = Math.max(0, Math.min(1, Number(a) || 0));
  if (t !== "custom" && i <= 0) return { ok: !0, keys: s };
  if (!["custom", "constant"].includes(t) && s.length < 3)
    return { ok: !1, reason: "needs_timing_anchor" };
  const c = t === "custom" ? s : Bm(s, { preset: t, strength: i }), l = o == null ? c[0].frame : Number(o), d = n == null ? c.at(-1).frame : Number(n), p = jn(c, { startFrame: l, endFrame: d });
  return p.ok ? { ok: !0, keys: p.keys } : p;
}
function po(e) {
  return {
    group: e.root.querySelector('[data-role="curve-group"]'),
    wrap: e.root.querySelector('[data-role="time-remap-controls"]'),
    preset: e.root.querySelector('[data-role="time-remap-preset"]'),
    strength: e.root.querySelector('[data-role="time-remap-strength"]'),
    strengthOut: e.root.querySelector('[data-role="time-remap-strength-out"]'),
    apply: e.root.querySelector('[data-act="time-remap-apply"]')
  };
}
function Mt(e) {
  const t = po(e);
  if (!t.group || !t.wrap) return;
  t.group.value === "timing" && e.timelineObject?.() && (t.group.value = "position", e.setStatus?.(r("Timing remap is camera-only.")));
  const a = t.group.value === "timing" && !e.timelineObject?.();
  t.wrap.hidden = !a, t.wrap.style.display = a ? "inline-flex" : "none";
  for (const o of e.root.querySelectorAll(
    '[data-curve-mode],[data-tangent-mode],[data-act="curve-handles"]'
  ))
    o.disabled = a;
  t.strengthOut && t.strength && (t.strengthOut.textContent = `${t.strength.value}%`), t.strength && t.preset && (t.strength.disabled = t.preset.value === "custom");
}
function Vm(e) {
  const t = po(e), a = e.activeCameraTrack?.();
  if (!a || a.locked)
    return e.setStatus?.(a?.locked ? r("Camera is locked") : r("No active camera")), !1;
  const o = a.keyframes || [], n = Wm(o, {
    preset: t.preset?.value || "custom",
    strength: (Number(t.strength?.value) || 0) / 100
  });
  if (!n.ok) {
    const s = n.reason === "needs_timing_anchor" ? r("Add an interior camera key for a speed ramp; a two-key move uses segment interpolation.") : n.reason === "insufficient_frame_slots" ? r("Not enough frame slots to redistribute these keys.") : r("Time remap could not be applied.");
    return e.setStatus?.(s), !1;
  }
  return e.checkpoint?.("Camera time remap"), a.keyframes = n.keys, e.state.keyframes = n.keys, e.smoothingBaseline = null, e.keySimplifyBaseline = null, e.syncActiveCameraTrack?.(), e.serialize?.(), e.refreshKeys?.(), e.refreshKeyEditor?.(), e.drawCurveEditor?.(), e.setFrame?.(e.frame, !1, !1), e.setStatus?.(r("Camera time remap applied.")), !0;
}
function Hm(e, t) {
  const a = po(e);
  a.wrap && (a.preset?.addEventListener("change", () => Mt(e), { signal: t }), a.strength?.addEventListener("input", () => Mt(e), { signal: t }), a.apply?.addEventListener("click", () => Vm(e), { signal: t }), Mt(e));
}
function Um(e) {
  const t = po(e);
  return t.group ? e.timelineObject?.() ? (e.setStatus?.(r("Timing remap is camera-only.")), !1) : (Ko(e, "curves"), t.group.value = "timing", t.group.dispatchEvent(new Event("change", { bubbles: !0 })), ar(e), Mt(e), e.drawCurveEditor?.(), e.setStatus?.(r("Inspecting camera timing.")), !0) : !1;
}
const qr = ["#4aa3ef", "#f2a93b", "#48c774", "#b565d8", "#ec4899"], Ye = [4, 8, 12, 20, 35, 60, 100];
function kt(e) {
  return e._minimapState || (e._minimapState = {
    rangeIndex: -1,
    // -1 means auto
    centerMode: "origin",
    // "origin" | "camera"
    expanded: !1,
    hover: null,
    drag: null
  }), e._minimapState;
}
function Gm(e) {
  return e <= -1 ? "#38bdf8" : e <= 0.2 ? "#2dd4bf" : e <= 2.2 ? "#4ade80" : e <= 5 ? "#facc15" : e <= 10 ? "#fb923c" : "#f43f5e";
}
function Xm(e) {
  return `${e > 0 ? "+" : ""}${e.toFixed(1)}m`;
}
function fo(e, t, a) {
  if (!t || !a || t < 80 || a < 80) return null;
  const o = kt(e), n = o.expanded ? 220 : 138, s = Math.min(n, Math.max(80, Math.min(t, a) - 20));
  if (s * 2 > Math.min(t, a)) return null;
  const i = 10, c = Math.max(0, t - s - i), l = Math.max(0, a - s - i), d = e.viewportCamera(), p = d?.position || [0, 1.5, 5], f = d?.target || [0, 0, 0], b = e.activeCameraTrack?.(), m = e.state.cameras?.length ? e.state.cameras : b ? [b] : [], h = m.flatMap(
    (_) => (_.keyframes || []).map((C) => C.camera?.position).filter(Boolean)
  );
  let v = 12;
  if (o.rangeIndex >= 0 && o.rangeIndex < Ye.length)
    v = Ye[o.rangeIndex];
  else {
    const _ = Math.max(
      Math.abs(p[0] || 0),
      Math.abs(p[2] || 0),
      Math.abs(f[0] || 0),
      Math.abs(f[2] || 0),
      ...h.flatMap((C) => [Math.abs(C[0] || 0), Math.abs(C[2] || 0)]),
      4
    );
    v = Math.max(6, Math.ceil((_ + 1.5) / 4) * 4);
  }
  const u = c + s / 2, w = l + s / 2, g = s / 2 - 12, x = g / v, y = o.centerMode === "camera" ? [p[0] || 0, p[2] || 0] : [0, 0];
  return {
    rx: c,
    ry: l,
    radarSize: s,
    margin: i,
    cx: u,
    cy: w,
    innerRadius: g,
    range: v,
    scale: x,
    worldCenterX: y[0],
    worldCenterZ: y[1],
    camPos: p,
    camTgt: f,
    cameras: m,
    activeTrack: b
  };
}
function Xn(e, t, a) {
  const o = t - e.worldCenterX, n = a - e.worldCenterZ;
  return [e.cx + o * e.scale, e.cy + n * e.scale];
}
function Do(e, t, a) {
  const o = (t - e.cx) / e.scale, n = (a - e.cy) / e.scale;
  return [e.worldCenterX + o, e.worldCenterZ + n];
}
function Ym(e, t, a, o) {
  const n = fo(e, a, o);
  if (!n) return;
  const { rx: s, ry: i, radarSize: c, cx: l, cy: d, innerRadius: p, range: f, scale: b, camPos: m, camTgt: h, cameras: v, activeTrack: u } = n, w = kt(e), g = e.state.active_camera_id || u?.id, x = (ee, ie) => Xn(n, ee, ie);
  t.save(), t.beginPath(), typeof t.roundRect == "function" ? t.roundRect(s, i, c, c, 10) : t.rect(s, i, c, c), t.clip(), t.fillStyle = "rgba(11, 15, 25, 0.90)", t.fillRect(s, i, c, c);
  const y = t.createRadialGradient(l, d, 2, l, d, p);
  y.addColorStop(0, "rgba(0, 210, 211, 0.06)"), y.addColorStop(1, "rgba(0, 0, 0, 0)"), t.fillStyle = y, t.fillRect(s, i, c, c), t.strokeStyle = "rgba(0, 210, 211, 0.38)", t.lineWidth = 1.2, t.strokeRect(s, i, c, c);
  const _ = [0.33, 0.66, 1];
  t.strokeStyle = "rgba(0, 210, 211, 0.12)", t.lineWidth = 1;
  for (const ee of _) {
    const ie = p * ee;
    t.beginPath(), t.arc(l, d, ie, 0, Math.PI * 2), t.stroke(), c >= 120 && (t.font = "8px monospace", t.fillStyle = "rgba(0, 210, 211, 0.35)", t.textAlign = "left", t.fillText(`${Math.round(f * ee)}m`, l + ie + 2, d - 2));
  }
  t.strokeStyle = "rgba(255, 255, 255, 0.10)", t.beginPath(), t.moveTo(s + 6, d), t.lineTo(s + c - 6, d), t.moveTo(l, i + 6), t.lineTo(l, i + c - 6), t.stroke(), t.font = "bold 9px sans-serif", t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = "#f43f5e", t.fillText("N", l, i + 9), t.fillStyle = "rgba(255, 255, 255, 0.4)", t.fillText("S", l, i + c - 9), t.fillText("W", s + 9, d), t.fillText("E", s + c - 9, d);
  for (const ee of e.state.objects || []) {
    if (ee.enabled === !1) continue;
    const ie = Uo(e.state.objects, ee).position || [0, 0, 0], [pe, ce] = x(ie[0], ie[2]);
    if (pe < s + 3 || pe > s + c - 3 || ce < i + 3 || ce > i + c - 3) continue;
    const ge = e.selectedObjectId === ee.id || e.selectedObjectIds?.has?.(ee.id);
    if (t.save(), t.translate(pe, ce), ee.type === "card") {
      const xe = (ee.rotation?.[1] || 0) * Math.PI / 180;
      t.rotate(-xe), t.fillStyle = ge ? "#a855f7" : "#38bdf8", t.fillRect(-4, -1.2, 8, 2.4), t.strokeStyle = ge ? "#ffffff" : "rgba(255,255,255,0.6)", t.lineWidth = 1, t.strokeRect(-4, -1.2, 8, 2.4);
    } else if (ee.type === "light") {
      t.fillStyle = ge ? "#a855f7" : "#fbbf24", t.beginPath(), t.arc(0, 0, 3, 0, Math.PI * 2), t.fill(), t.strokeStyle = "#fbbf24", t.lineWidth = 1;
      for (let xe = 0; xe < 4; xe++) {
        const he = xe * Math.PI / 2;
        t.beginPath(), t.moveTo(Math.cos(he) * 4, Math.sin(he) * 4), t.lineTo(Math.cos(he) * 6, Math.sin(he) * 6), t.stroke();
      }
    } else
      t.fillStyle = ge ? "#a855f7" : ee.type === "human" ? "#ec4899" : "#f59e0b", t.beginPath(), t.arc(0, 0, 2.8, 0, Math.PI * 2), t.fill();
    ge && (t.strokeStyle = "#a855f7", t.lineWidth = 1.2, t.beginPath(), t.arc(0, 0, 6, 0, Math.PI * 2), t.stroke()), t.restore();
  }
  for (let ee = 0; ee < v.length; ee++) {
    const ie = v[ee], pe = ie.keyframes || [], ce = ie.id === g, ge = ie.color || qr[ee % qr.length];
    t.save(), t.strokeStyle = ge, t.globalAlpha = ce ? 0.95 : 0.4, t.lineWidth = ce ? 2 : 1, t.setLineDash(ce ? [] : [2, 2]), t.beginPath();
    let xe = !1;
    const he = pe[0]?.frame, Ee = pe[pe.length - 1]?.frame;
    for (let we = he; Number.isFinite(we) && we <= Ee; we++) {
      const ke = _e(ie, we, e.state.objects)?.position;
      if (!Array.isArray(ke)) continue;
      const [ue, ae] = x(ke[0], ke[2]);
      xe ? t.lineTo(ue, ae) : (t.moveTo(ue, ae), xe = !0);
    }
    xe && t.stroke(), t.restore(), t.save();
    for (const we of pe) {
      const ke = we.camera?.position;
      if (!ke) continue;
      const [ue, ae] = x(ke[0], ke[2]);
      if (ue < s + 4 || ue > s + c - 4 || ae < i + 4 || ae > i + c - 4) continue;
      const Ce = we.frame === e.frame && ce;
      t.fillStyle = Ce ? "#ffffff" : ge, t.globalAlpha = ce ? 0.95 : 0.6, t.beginPath(), t.moveTo(ue, ae - 3), t.lineTo(ue + 3, ae), t.lineTo(ue, ae + 3), t.lineTo(ue - 3, ae), t.closePath(), t.fill(), Ce && (t.strokeStyle = "#00d2d3", t.lineWidth = 1.2, t.stroke());
    }
    t.restore();
  }
  const [C, T] = x(m[0] || 0, m[2] || 0), [M, L] = x(h[0] || 0, h[2] || 0), D = 8, A = G(C, s + D, s + c - D), P = G(T, i + D, i + c - D), S = G(M, s + D, s + c - D), E = G(L, i + D, i + c - D), K = m[1] || 0, W = Gm(K), R = Xm(K);
  t.strokeStyle = "rgba(255, 255, 255, 0.40)", t.lineWidth = 1, t.setLineDash([3, 3]), t.beginPath(), t.moveTo(A, P), t.lineTo(S, E), t.stroke(), t.setLineDash([]), t.fillStyle = "#ffffff", t.beginPath(), t.arc(S, E, 2.5, 0, Math.PI * 2), t.fill(), t.strokeStyle = "rgba(255, 255, 255, 0.7)", t.lineWidth = 1, t.beginPath(), t.arc(S, E, 4.5, 0, Math.PI * 2), t.stroke();
  const I = h[0] - m[0], U = h[2] - m[2], $ = Math.atan2(U, I), H = (e.viewportCamera().fov || 35) * Math.PI / 360, J = G(24 * (b / (p / 8)), 16, 38), re = t.createRadialGradient(A, P, 2, A, P, J);
  re.addColorStop(0, W + "55"), re.addColorStop(1, W + "08"), t.fillStyle = re, t.strokeStyle = W, t.lineWidth = 1.2, t.beginPath(), t.moveTo(A, P), t.lineTo(A + Math.cos($ - H) * J, P + Math.sin($ - H) * J), t.arc(A, P, J, $ - H, $ + H), t.closePath(), t.fill(), t.stroke(), t.fillStyle = W + "44", t.beginPath(), t.arc(A, P, 6.5, 0, Math.PI * 2), t.fill(), t.fillStyle = W, t.beginPath(), t.arc(A, P, 3.5, 0, Math.PI * 2), t.fill(), t.strokeStyle = "#ffffff", t.lineWidth = 1.5, t.beginPath(), t.moveTo(A, P), t.lineTo(A + Math.cos($) * 7, P + Math.sin($) * 7), t.stroke(), Zm(e, t, n, W, R, $, Math.hypot(I, U)), w.hover && Jm(t, n, w.hover), t.restore();
}
function Zm(e, t, a, o, n, s, i) {
  const { rx: c, ry: l, radarSize: d } = a, p = kt(e);
  t.fillStyle = "rgba(15, 23, 42, 0.75)", t.fillRect(c, l, d, 18), t.strokeStyle = "rgba(0, 210, 211, 0.2)", t.lineWidth = 1, t.beginPath(), t.moveTo(c, l + 18), t.lineTo(c + d, l + 18), t.stroke(), t.font = "bold 9px sans-serif", t.fillStyle = "#00d2d3", t.textAlign = "left", t.textBaseline = "middle", t.fillText("RADAR", c + 6, l + 9);
  const f = l + 3, b = 12;
  Ua(t, c + 44, f, 12, b, "−", p.hover?.button === "zoom_out"), Ua(t, c + 58, f, 12, b, "+", p.hover?.button === "zoom_in");
  const m = p.centerMode === "camera" ? "CAM" : "CTR";
  Ua(t, c + 72, f, 22, b, m, p.hover?.button === "center");
  const h = p.expanded ? "⤡" : "⤢";
  Ua(t, c + 96, f, 14, b, h, p.hover?.button === "size"), t.font = "bold 8.5px monospace", t.fillStyle = o, t.textAlign = "right", t.fillText(`Y:${n}`, c + d - 5, l + 9), t.fillStyle = "rgba(15, 23, 42, 0.70)", t.fillRect(c, l + d - 15, d, 15), t.strokeStyle = "rgba(0, 210, 211, 0.15)", t.beginPath(), t.moveTo(c, l + d - 15), t.lineTo(c + d, l + d - 15), t.stroke();
  const v = Math.round((s * 180 / Math.PI + 360) % 360);
  t.font = "8px monospace", t.fillStyle = "rgba(255, 255, 255, 0.55)", t.textAlign = "left", t.fillText(`HDG:${v}°`, c + 5, l + d - 7), t.textAlign = "right", t.fillText(`DIST:${i.toFixed(1)}m`, c + d - 5, l + d - 7);
}
function Ua(e, t, a, o, n, s, i) {
  e.fillStyle = i ? "rgba(0, 210, 211, 0.35)" : "rgba(255, 255, 255, 0.10)", e.fillRect(t, a, o, n), e.strokeStyle = i ? "#00d2d3" : "rgba(255, 255, 255, 0.20)", e.lineWidth = 1, e.strokeRect(t, a, o, n), e.font = "bold 8px sans-serif", e.fillStyle = i ? "#ffffff" : "rgba(255, 255, 255, 0.75)", e.textAlign = "center", e.textBaseline = "middle", e.fillText(s, t + o / 2, a + n / 2);
}
function Jm(e, t, a) {
  if (!a || !a.text) return;
  const { rx: o, ry: n, radarSize: s } = t;
  e.font = "9px sans-serif";
  const i = e.measureText(a.text).width + 12, c = 16, l = G(a.px - i / 2, o + 4, o + s - i - 4), d = a.pz > t.cy ? a.pz - 22 : a.pz + 8;
  e.fillStyle = "rgba(15, 23, 42, 0.94)", e.fillRect(l, d, i, c), e.strokeStyle = "#00d2d3", e.lineWidth = 1, e.strokeRect(l, d, i, c), e.fillStyle = "#ffffff", e.textAlign = "center", e.textBaseline = "middle", e.fillText(a.text, l + i / 2, d + c / 2);
}
function Yn(e, t, a) {
  const { rx: o, ry: n } = e, s = n + 3;
  return a < s || a > s + 12 ? null : t >= o + 44 && t <= o + 56 ? "zoom_out" : t >= o + 58 && t <= o + 70 ? "zoom_in" : t >= o + 72 && t <= o + 94 ? "center" : t >= o + 96 && t <= o + 110 ? "size" : null;
}
function Zn(e, t, a, o) {
  const { camPos: n, camTgt: s, cameras: i, rx: c, ry: l, radarSize: d } = t, p = (u, w) => Xn(t, u, w), [f, b] = p(n[0] || 0, n[2] || 0);
  if (Math.hypot(a - f, o - b) <= 8)
    return { type: "camera", pos: n };
  const [m, h] = p(s[0] || 0, s[2] || 0);
  if (Math.hypot(a - m, o - h) <= 8)
    return { type: "target", pos: s };
  const v = e.activeCameraTrack?.();
  if (v)
    for (const u of v.keyframes || []) {
      const w = u.camera?.position;
      if (!w) continue;
      const [g, x] = p(w[0], w[2]);
      if (Math.hypot(a - g, o - x) <= 6)
        return { type: "keyframe", key: u, frame: u.frame };
    }
  for (const u of e.state.objects || []) {
    if (u.enabled === !1) continue;
    const w = Uo(e.state.objects, u).position || [0, 0, 0], [g, x] = p(w[0], w[2]);
    if (Math.hypot(a - g, o - x) <= 7)
      return { type: "object", object: u, id: u.id };
  }
  return null;
}
function Qm(e, t, a, o) {
  if (!e.state.show_radar || t.button != null && t.button !== 0 || t.altKey || t.ctrlKey || t.metaKey || e.isNavigatingFly || e.cameraPathDraw) return !1;
  const n = fo(e, e.canvas.width, e.canvas.height);
  if (!n) return !1;
  const { rx: s, ry: i, radarSize: c } = n;
  if (a < s || a > s + c || o < i || o > i + c)
    return !1;
  t.preventDefault?.(), t.stopPropagation?.();
  const l = kt(e), d = Yn(n, a, o);
  if (d)
    return d === "zoom_in" ? (l.rangeIndex === -1 && (l.rangeIndex = Ye.findIndex((m) => m >= n.range), l.rangeIndex < 0 && (l.rangeIndex = Ye.length - 1)), l.rangeIndex = Math.max(0, (l.rangeIndex === -1 ? 2 : l.rangeIndex) - 1)) : d === "zoom_out" ? (l.rangeIndex === -1 && (l.rangeIndex = Ye.findIndex((m) => m >= n.range), l.rangeIndex < 0 && (l.rangeIndex = 0)), l.rangeIndex = Math.min(Ye.length - 1, l.rangeIndex + 1)) : d === "center" ? l.centerMode = l.centerMode === "camera" ? "origin" : "camera" : d === "size" && (l.expanded = !l.expanded), e.render?.(), !0;
  const p = Zn(e, n, a, o);
  if (p) {
    if (p.type === "camera")
      return e.checkpoint?.("Move camera via radar"), e.beginCameraEdit?.(), l.drag = { type: "camera", startWorld: [n.camPos[0], n.camPos[2]] }, !0;
    if (p.type === "target")
      return e.checkpoint?.("Move look-at target via radar"), e.beginCameraEdit?.(), l.drag = { type: "target", startWorld: [n.camTgt[0], n.camTgt[2]] }, !0;
    if (p.type === "keyframe")
      return e.seekFrame?.(p.frame), e.render?.(), !0;
    if (p.type === "object")
      return e.selectObject?.(p.id), e.render?.(), !0;
  }
  const [f, b] = Do(n, a, o);
  if (t.shiftKey) {
    e.checkpoint?.("Set target via radar"), e.beginCameraEdit?.();
    const m = e.viewportCamera();
    m.target = [f, m.target?.[1] || 0, b], e.commitCameraEdit?.();
  } else {
    e.checkpoint?.("Set camera via radar"), e.beginCameraEdit?.();
    const m = e.viewportCamera();
    m.position = [f, m.position?.[1] || 1.5, b], e.commitCameraEdit?.();
  }
  return e.setFrame?.(e.frame, !1, !1), e.render?.(), !0;
}
function ep(e, t, a, o) {
  if (!e.state.show_radar || e.drag || e.boxSelection || e.gizmoDrag || e.keyDrag || e.cameraPathDraw || e.pathDrag || e.timelineDrag || e.curveDrag)
    return !1;
  const n = fo(e, e.canvas.width, e.canvas.height);
  if (!n) return !1;
  const s = kt(e), { rx: i, ry: c, radarSize: l } = n, d = a >= i && a <= i + l && o >= c && o <= c + l;
  if (s.drag) {
    const [v, u] = Do(n, a, o), w = e.viewportCamera();
    return s.drag.type === "camera" ? w.position = [v, w.position?.[1] || 1.5, u] : s.drag.type === "target" && (w.target = [v, w.target?.[1] || 0, u]), e.setFrame?.(e.frame, !1, !1), e.render?.(), !0;
  }
  if (!d)
    return s.hover && (s.hover = null, e.render?.()), !1;
  const p = Yn(n, a, o), f = Zn(e, n, a, o), [b, m] = Do(n, a, o);
  let h = `[${b.toFixed(1)}m, ${m.toFixed(1)}m]`;
  return p === "zoom_in" ? h = r("Zoom in (+)") : p === "zoom_out" ? h = r("Zoom out (−)") : p === "center" ? h = s.centerMode === "camera" ? r("Center: Cam") : r("Center: World") : p === "size" ? h = s.expanded ? r("Compact mode") : r("Expand radar") : f?.type === "camera" ? h = r("Camera (drag to move)") : f?.type === "target" ? h = r("Look-At Target (drag to move)") : f?.type === "keyframe" ? h = `${r("Keyframe")} F${f.frame}` : f?.type === "object" && (h = f.object.name || f.object.type || r("Object")), s.hover = {
    button: p,
    hit: f,
    px: a,
    pz: o,
    text: h
  }, e.interactionElement?.style && (e.interactionElement.style.cursor = p || f ? "pointer" : "crosshair"), e.render?.(), !0;
}
function So(e, t) {
  const a = e._minimapState;
  return !a || !a.drag ? !1 : (e.commitCameraEdit?.(), a.drag = null, e.interactionElement?.style && (e.interactionElement.style.cursor = "default"), e.render?.(), !0);
}
function tp(e, t, a, o) {
  if (!e.state.show_radar) return !1;
  const n = fo(e, e.canvas.width, e.canvas.height);
  if (!n) return !1;
  const { rx: s, ry: i, radarSize: c } = n;
  if (a < s || a > s + c || o < i || o > i + c)
    return !1;
  t.preventDefault?.(), t.stopPropagation?.();
  const l = kt(e), d = Math.sign(t.deltaY || 0);
  return l.rangeIndex === -1 && (l.rangeIndex = Ye.findIndex((p) => p >= n.range), l.rangeIndex < 0 && (l.rangeIndex = 2)), d > 0 ? l.rangeIndex = Math.min(Ye.length - 1, l.rangeIndex + 1) : d < 0 && (l.rangeIndex = Math.max(0, l.rangeIndex - 1)), e.render?.(), !0;
}
function ap(e, t = {}) {
  if (!e) return () => {
  };
  const a = e.tagName === "INPUT" ? e : e.querySelector("input[type='number']");
  if (!a) return () => {
  };
  const o = t.step || parseFloat(a.step) || 0.1, n = t.shiftMultiplier ?? 0.1, s = t.ctrlMultiplier ?? 10;
  let i = !1, c = 0, l = 0, d = !1;
  const p = (m) => {
    m.button === 0 && (m.target === a && document.activeElement === a || (c = m.clientX, l = parseFloat(a.value) || 0, d = !1, window.addEventListener("mousemove", f), window.addEventListener("mouseup", b)));
  }, f = (m) => {
    const h = m.clientX - c;
    if (!d && Math.abs(h) < 3)
      return;
    d || (d = !0, i = !0, document.body.style.cursor = "ew-resize", a.blur()), m.preventDefault();
    let v = 1;
    m.shiftKey ? v = n : (m.ctrlKey || m.metaKey) && (v = s);
    const u = h * o * v;
    let w = l + u;
    const g = Math.max(1, (o * v).toString().split(".")[1]?.length || 1);
    w = parseFloat(w.toFixed(g));
    const x = parseFloat(a.min), y = parseFloat(a.max);
    isNaN(x) || (w = Math.max(x, w)), isNaN(y) || (w = Math.min(y, w)), parseFloat(a.value) !== w && (a.value = w, a.dispatchEvent(new Event("input", { bubbles: !0 })));
  }, b = () => {
    window.removeEventListener("mousemove", f), window.removeEventListener("mouseup", b), i && (i = !1, document.body.style.cursor = "", a.dispatchEvent(new Event("change", { bubbles: !0 })));
  };
  return e.addEventListener("mousedown", p), () => {
    e.removeEventListener("mousedown", p), window.removeEventListener("mousemove", f), window.removeEventListener("mouseup", b), i && (document.body.style.cursor = "");
  };
}
function op(e) {
  if (!e) return [];
  const t = [], a = e.querySelectorAll(".oc-axis, .oc-scrub-field, .oc-field-row.is-scrub");
  for (const o of a)
    t.push(ap(o));
  return t;
}
function Br(e) {
  const t = e.querySelector(":scope > .menu-panel");
  if (!t) return;
  const a = e.getBoundingClientRect(), o = t.offsetWidth || 240;
  let s = t.classList.contains("right") ? a.right - o : a.left;
  s = Math.min(Math.max(s, 4), window.innerWidth - o - 4);
  const i = Math.min(a.bottom + 5, window.innerHeight - 4);
  Object.assign(t.style, { position: "fixed", top: `${i}px`, left: `${s}px`, right: "auto" });
}
function rp(e) {
  const t = e.querySelector(":scope > .menu-panel");
  t && (t.style.position = "", t.style.top = "", t.style.left = "", t.style.right = "");
}
function np(e, t, a) {
  for (const m of ["object-x", "object-y", "object-z", "object-px", "object-py", "object-pz", "object-rx", "object-ry", "object-rz", "object-sx", "object-sy", "object-sz", "object-intensity", "object-cone-angle", "object-penumbra", "object-cast-shadow"])
    for (const h of e.root.querySelectorAll(`[data-role="${m}"]`))
      h.addEventListener("input", () => e.updateSelectedObject(), { signal: a }), h.addEventListener("change", () => e.updateSelectedObject(), { signal: a });
  for (const m of ["camera-px", "camera-py", "camera-pz", "camera-tx", "camera-ty", "camera-tz", "camera-fov", "camera-roll", "camera-near", "camera-far"])
    for (const h of e.root.querySelectorAll(`[data-role="${m}"]`))
      h.addEventListener("input", () => e.updateCameraFromHud(), { signal: a }), h.addEventListener("change", () => e.updateCameraFromHud(), { signal: a });
  for (const m of ["camera-rx", "camera-ry", "camera-rz"])
    for (const h of e.root.querySelectorAll(`[data-role="${m}"]`))
      h.addEventListener("input", () => e.updateCameraRotationFromHud(), { signal: a }), h.addEventListener("change", () => e.updateCameraRotationFromHud(), { signal: a });
  t('[data-role="animation-select"]')?.addEventListener("change", (m) => e.selectObjectAnimation(Number(m.target.value)), { signal: a }), t('[data-role="object-parent"]')?.addEventListener("change", (m) => e.setObjectParent(m.target.value || null), { signal: a });
  const o = () => {
    const m = e.selectedObject?.();
    if (!m || m.locked) return;
    e.checkpoint?.("Edit labels");
    const h = Vs(t('[data-role="object-tags"]')?.value || "");
    h.length ? m.tags = h : delete m.tags;
    const v = String(t('[data-role="object-annotation"]')?.value || "").trim(), u = v ? Hs({
      text: v,
      color: t('[data-role="object-annotation-color"]')?.value,
      anchor: t('[data-role="object-annotation-anchor"]')?.value,
      visible: !0
    }) : null;
    u ? m.annotation = u : delete m.annotation, e.serialize?.(), e.refreshObjects?.(), e.refreshInspector?.(), e.labelOverlay?.update?.(), e.render?.();
  };
  for (const m of ["object-tags", "object-annotation", "object-annotation-color", "object-annotation-anchor"])
    t(`[data-role="${m}"]`)?.addEventListener("change", o, { signal: a });
  t('[data-role="duration-seconds"]')?.addEventListener("change", (m) => {
    e.durationWidget && Number(e.durationWidget.value) !== Number(m.target.value) && e.checkpoint("Change duration"), e.durationWidget && (e.durationWidget.value = Number(m.target.value)), e.durationManuallySet = !0, e.syncFromWidgets();
  }, { signal: a }), t('[data-role="timeline-fps"]')?.addEventListener("change", (m) => {
    e.fpsWidget && Number(e.fpsWidget.value) !== Number(m.target.value) && e.checkpoint("Change FPS"), e.fpsWidget && (e.fpsWidget.value = Number(m.target.value)), e.syncFromWidgets();
  }, { signal: a }), Bl(e, a), bd(e, a), Hm(e, a), t('[data-role="curve-group"]')?.addEventListener("change", () => {
    e.setChannelFilter("all"), ar(e), Mt(e), e.drawCurveEditor();
  }, { signal: a }), t('[data-act="curve-handles"]')?.addEventListener("click", () => e.toggleCurveHandles(), { signal: a });
  for (const m of e.root.querySelectorAll("[data-curve-mode]"))
    m.addEventListener("click", () => e.setCurveInterpolation(m.dataset.curveMode), { signal: a });
  for (const m of e.root.querySelectorAll("[data-tangent-mode]"))
    m.addEventListener("click", () => e.setTangentMode(m.dataset.tangentMode), { signal: a });
  for (const m of e.root.querySelectorAll("[data-channel-filter]"))
    m.addEventListener("click", () => e.setChannelFilter(m.dataset.channelFilter), { signal: a });
  const n = t('[data-role="curve-canvas"]');
  n && (n.addEventListener("pointerdown", (m) => e.onCurvePointerDown(m), { signal: a }), n.addEventListener("pointermove", (m) => e.onCurvePointerMove(m), { signal: a }), n.addEventListener("pointerup", (m) => e.onCurvePointerUp(m), { signal: a }), n.addEventListener("pointercancel", (m) => e.onCurvePointerUp(m), { signal: a }), n.addEventListener("pointerleave", () => {
    e.curveHover = null, e.drawCurveEditor();
  }, { signal: a }), n.addEventListener("dblclick", (m) => e.onCurveDoubleClick?.(m), { signal: a }), n.addEventListener("wheel", (m) => ad(e, m), { passive: !1, signal: a })), t('[data-act="curve-zoom-in"]')?.addEventListener("click", () => e.zoomCurve(1.25), { signal: a }), t('[data-act="curve-zoom-out"]')?.addEventListener("click", () => e.zoomCurve(0.8), { signal: a }), t('[data-act="curve-fit"]')?.addEventListener("click", () => e.resetCurveZoom(), { signal: a }), t('[data-role="key-frame"]')?.addEventListener("change", (m) => e.retimeSelectedKey(Number(m.target.value)), { signal: a });
  for (const m of ["key-interp", "key-px", "key-py", "key-pz", "key-tx", "key-ty", "key-tz", "key-fov", "key-roll", "key-zoom", "key-near", "key-far", "key-camera-type", "key-timing-weight"])
    t(`[data-role="${m}"]`)?.addEventListener("change", () => e.updateSelectedKey(), { signal: a });
  t('[data-act="redistribute-key-timing"]')?.addEventListener("click", () => e.redistributeActiveCameraTiming(), { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="ui-density"]'))
    m.addEventListener("change", (h) => e.setDensity(h.target.value), { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="preview-layout"]'))
    m.addEventListener("change", (h) => {
      e.state.preview_layout = h.target.value, e.scheduleSerialize(), e.refreshCameraPreviews(), e.renderCameraView(), e.setStatus(`Preview layout: ${h.target.value}`);
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-act="aim-at-object"]'))
    m.addEventListener("click", () => {
      e.aimAtSelectedObject(), e.closeMenus();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-act="bake-aim-keys"]'))
    m.addEventListener("click", () => {
      e.bakeAimConstraint({ perFrame: !1 }), e.closeMenus();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-act="bake-aim-per-frame"]'))
    m.addEventListener("click", () => {
      e.bakeAimConstraint({ perFrame: !0 }), e.closeMenus();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="camera-target-object"]'))
    m.addEventListener("change", (h) => {
      e.setCameraTrackingTarget(h.target.value);
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="camera-aim-bone"]'))
    m.addEventListener("change", (h) => {
      e.setAimBone(h.target.value);
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-act="focus-target"]'))
    m.addEventListener("click", () => {
      e.focusCameraTarget(), e.closeMenus();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="gizmo-space"]'))
    m.addEventListener("change", (h) => {
      e.state.gizmo_space = h.target.value;
      for (const v of e.root.querySelectorAll('[data-role="gizmo-space"]')) v.value = h.target.value;
      e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="navigation-profile"]'))
    m.addEventListener("change", (h) => {
      e.state.navigation_profile = ["blender", "simple"].includes(h.target.value) ? h.target.value : "maya", e.scheduleSerialize(), e.setStatus(`Navigation: ${e.state.navigation_profile}`);
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="spatial-snap-mode"]'))
    m.addEventListener("change", (h) => {
      e.state.spatial_snap_mode = ["grid", "vertex"].includes(h.target.value) ? h.target.value : "none", e.scheduleSerialize(), e.setStatus(`Spatial Snap: ${e.state.spatial_snap_mode}`);
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="spatial-grid-size"]'))
    m.addEventListener("change", (h) => {
      e.state.spatial_grid_size = Math.max(0.01, Math.min(100, Number(h.target.value) || 0.5)), h.target.value = String(e.state.spatial_grid_size), e.scheduleSerialize();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="view-mode"]'))
    m.addEventListener("change", (h) => e.setViewMode(h.target.value), { signal: a });
  const s = t('[data-role="label-mode"]'), i = t('[data-role="label-content"]');
  s && (s.value = e.labelOverlay?.settings?.mode || "selected", s.addEventListener("change", (m) => e.labelOverlay?.setMode(m.target.value), { signal: a })), i && (i.value = e.labelOverlay?.settings?.content || "annotation", i.addEventListener("change", (m) => e.labelOverlay?.setContent(m.target.value), { signal: a }));
  for (const m of e.root.querySelectorAll('[data-act="toggle-inspector"]'))
    m.addEventListener("click", () => e.toggleInspector(), { signal: a });
  for (const m of e.root.querySelectorAll('[data-act="clear-selection"]'))
    m.addEventListener("click", () => {
      e.selectedEntity = "camera", e.selectedObjectId = null, e.selectedKeyFrame = null, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render();
    }, { signal: a });
  for (const m of e.root.querySelectorAll('[data-role="timeline-summary"]'))
    m.addEventListener("click", () => {
      e.selectedEntity === "object" && (e.selectedEntity = "camera", e.selectedObjectId = null, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Editing: {value1}", { value1: e.activeCameraTrack().name })));
    }, { signal: a });
  for (const m of e.root.querySelectorAll(".toolbar-menu"))
    m.addEventListener("toggle", () => {
      m.open ? (e.closeMenus(m), Br(m)) : rp(m);
    }, { signal: a });
  document.addEventListener("scroll", () => {
    for (const m of e.root.querySelectorAll(".toolbar-menu[open]")) Br(m);
  }, { capture: !0, signal: a });
  const c = (m, h) => {
    const v = m instanceof HTMLElement ? m.closest(".scene-item") : null;
    if (!(!v || h.button === 2 || m.closest(".scene-action-btn")))
      if (v.dataset.objectId) {
        const u = e.state.objects.find((g) => g.id === v.dataset.objectId);
        if (!u) return;
        if (e.finishCameraEdit(), e.selectedObjectIds ||= /* @__PURE__ */ new Set(), h.ctrlKey || h.metaKey)
          e.selectedObjectIds.has(u.id) ? e.selectedObjectIds.delete(u.id) : e.selectedObjectIds.add(u.id), e.outlinerAnchorId = u.id;
        else if (h.shiftKey && e.outlinerAnchorId && e.state.objects.some((g) => g.id === e.outlinerAnchorId)) {
          const g = e.state.objects.map((_) => _.id), x = g.indexOf(e.outlinerAnchorId), y = g.indexOf(u.id);
          e.selectedObjectIds = new Set(g.slice(Math.min(x, y), Math.max(x, y) + 1));
        } else
          e.selectedObjectIds = /* @__PURE__ */ new Set([u.id]), e.outlinerAnchorId = u.id;
        e.selectedObjectId = e.selectedObjectIds.has(u.id) ? u.id : [...e.selectedObjectIds].at(-1) || null, e.selectedEntity = e.selectedObjectIds.size ? "object" : "camera", e.selectedKeyFrame = e.selectedObjectId ? u.keyframes?.find((g) => g.frame === e.frame)?.frame ?? null : null, e.editingKeyFrame = null;
        for (const g of e.root.querySelectorAll(".scene-item")) {
          const x = !!(g.dataset.objectId && e.selectedObjectIds.has(g.dataset.objectId)), y = !!(g.dataset.objectId && g.dataset.objectId === e.selectedObjectId);
          g.classList.toggle("selected", x), g.classList.toggle("primary", y), g.setAttribute("aria-selected", String(x));
        }
        const w = e.root.querySelector('[data-role="outliner-batch-bar"]');
        if (w) {
          const g = e.selectedObjectIds?.size || 0;
          w.hidden = g < 2;
          const x = w.querySelector('[data-role="batch-count"]');
          x && (x.textContent = `${g} ${r("selected")}`);
        }
        e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Selected: {value1}", { value1: u.name || u.type }));
      } else v.dataset.cameraId && e.activateCamera(v.dataset.cameraId);
  };
  e.root.addEventListener("pointerdown", (m) => {
    c(m.composedPath?.()[0] || m.target, m);
  }, { capture: !0, signal: a }), e.root.addEventListener("pointerdown", (m) => {
    const h = m.composedPath?.()[0] || m.target;
    h instanceof HTMLElement && h.closest(".context-menu, [data-role='context-menu']") || (m.stopPropagation(), h instanceof HTMLElement && !h.closest(".toolbar-menu") && e.closeMenus(), h instanceof HTMLElement && !h.closest(".key,.key-editor,canvas") && e.exitKeyEdit(!0), (!(h instanceof HTMLElement) || !h.closest("input,select,textarea,button,[contenteditable=true]")) && e.root.focus({ preventScroll: !0 }));
  }, { signal: a }), document.addEventListener("pointerdown", (m) => {
    const h = m.composedPath?.()[0] || m.target;
    h instanceof HTMLElement && h.closest(".context-menu, [data-role='context-menu']") || (!(h instanceof Node) || !e.root.contains(h)) && (e.closeMenus(), e.exitKeyEdit(!0));
  }, { capture: !0, signal: a }), e.root.addEventListener("mousedown", (m) => m.stopPropagation(), { signal: a }), e.root.addEventListener("contextmenu", (m) => e.onContextMenu(m), { signal: a }), e.interactionElement?.addEventListener("pointerdown", (m) => {
    const h = e.interactionElement.getBoundingClientRect(), v = (m.clientX - h.left) * e.canvas.width / Math.max(1, h.width), u = (m.clientY - h.top) * e.canvas.height / Math.max(1, h.height);
    Qm(e, m, v, u) || e.onPointerDown(m);
  }, { signal: a }), e.interactionElement?.addEventListener("pointermove", (m) => {
    const h = e.interactionElement.getBoundingClientRect(), v = (m.clientX - h.left) * e.canvas.width / Math.max(1, h.width), u = (m.clientY - h.top) * e.canvas.height / Math.max(1, h.height);
    ep(e, m, v, u) || e.onPointerMove(m);
  }, { signal: a }), e.interactionElement?.addEventListener("pointerup", (m) => {
    So(e) || e.onPointerUp(m);
  }, { signal: a }), e.interactionElement?.addEventListener("pointercancel", (m) => {
    So(e), e.onPointerUp(m);
  }, { signal: a }), e.interactionElement?.addEventListener("lostpointercapture", (m) => {
    So(e), e.onPointerUp(m);
  }, { signal: a }), e.interactionElement?.addEventListener("dblclick", (m) => {
    e.insertPathKeyAtCursor?.(m) || e.setTargetAtCursor(m);
  }, { signal: a }), e.interactionElement?.addEventListener("wheel", (m) => {
    const h = e.interactionElement.getBoundingClientRect(), v = (m.clientX - h.left) * e.canvas.width / Math.max(1, h.width), u = (m.clientY - h.top) * e.canvas.height / Math.max(1, h.height);
    tp(e, m, v, u) || e.onWheel(m);
  }, { passive: !1, signal: a }), e.root.addEventListener("wheel", jl(e.root), { signal: a }), window.addEventListener("pointermove", (m) => {
    e.keyDrag && e.onPointerMove(m);
  }, { capture: !0, signal: a }), window.addEventListener("pointerup", (m) => {
    e.keyDrag && e.onPointerUp(m);
  }, { capture: !0, signal: a }), window.addEventListener("pointercancel", (m) => {
    e.keyDrag && e.onPointerUp(m);
  }, { capture: !0, signal: a });
  const l = t('[data-role="dope-tracks"]');
  l && (l.addEventListener("pointerdown", (m) => e.onTimelinePointerDown(m), { signal: a }), l.addEventListener("pointermove", (m) => e.onTimelinePointerMove(m), { signal: a }), l.addEventListener("pointerup", (m) => e.onTimelinePointerUp(m), { signal: a }), l.addEventListener("pointercancel", (m) => e.onTimelinePointerUp(m), { signal: a }), l.addEventListener("wheel", (m) => fn(e, m), { passive: !1, signal: a }));
  const d = (m) => {
    const h = Us(m.composedPath?.()[0] || m.target);
    h && (e.lastKeyZone = h);
  };
  e.root.addEventListener("focusin", d, { signal: a }), e.root.addEventListener("pointerdown", d, { capture: !0, signal: a }), e.root.addEventListener("focusout", (m) => {
    e.modalTransform && !e.root.contains(m.relatedTarget) && (Ws(e), e.render());
  }, { signal: a });
  const p = new ResizeObserver(() => {
    e.scheduleResizeAndRender();
  }), f = e.root.querySelector(".viewport-wrap");
  f && p.observe(f), e.resizeObserver = p;
  const b = op(e.root);
  a && a.addEventListener("abort", () => {
    for (const m of b) m();
  }), e.updateEditState();
}
const sp = "🔘", Wr = [
  { id: "nav", label: () => r("Navigation & Controls"), icon: "pi-compass" },
  { id: "view", label: () => r("Display & Viewport"), icon: "pi-eye" },
  { id: "time", label: () => r("Timeline & Keys"), icon: "pi-clock" },
  { id: "defaults", label: () => r("Defaults & Pipeline"), icon: "pi-sliders-h" }
];
function ip(e, t) {
  Go.find((o) => o.id === e)?.onChange?.(t);
}
function cp(e) {
  const t = Ki(e.id, e.defaultValue), a = `pref_${e.id.replace(/[^a-zA-Z0-9]/g, "_")}`;
  if (e.type === "boolean")
    return `
      <div class="oc-pref-row toggle-row" title="${e.tooltip || ""}">
        <label for="${a}" class="oc-pref-label">${r(e.name)}</label>
        <input type="checkbox" id="${a}" data-setting-id="${e.id}" ${t ? "checked" : ""}>
      </div>`;
  if (e.type === "combo") {
    const o = (e.options || []).map((n) => {
      const s = typeof n == "object" ? n.value : n, i = typeof n == "object" ? n.text : n, c = String(t) === String(s) ? "selected" : "";
      return `<option value="${s}" ${c}>${r(i)}</option>`;
    }).join("");
    return `
      <div class="oc-pref-row" title="${e.tooltip || ""}">
        <label for="${a}" class="oc-pref-label">${r(e.name)}</label>
        <select id="${a}" data-setting-id="${e.id}">${o}</select>
      </div>`;
  }
  if (e.type === "slider") {
    const o = e.attrs?.min ?? 0, n = e.attrs?.max ?? 100, s = e.attrs?.step ?? 1;
    return `
      <div class="oc-pref-row slider-row" title="${e.tooltip || ""}">
        <label for="${a}" class="oc-pref-label">${r(e.name)}</label>
        <div class="oc-pref-slider-group">
          <input type="range" id="${a}" data-setting-id="${e.id}" min="${o}" max="${n}" step="${s}" value="${t}">
          <span class="oc-pref-val" data-val-for="${e.id}">${t}</span>
        </div>
      </div>`;
  }
  if (e.type === "color") {
    const o = String(t || "121212").startsWith("#") ? String(t) : `#${t}`;
    return `
      <div class="oc-pref-row" title="${e.tooltip || ""}">
        <label for="${a}" class="oc-pref-label">${r(e.name)}</label>
        <input type="color" id="${a}" data-setting-id="${e.id}" value="${o}">
      </div>`;
  }
  return "";
}
function lp(e) {
  const t = new Map(Go.map((o) => [o.id, o]));
  return ({
    nav: [
      Mi,
      Ti,
      Ai,
      Pi,
      Ii,
      zi,
      Fi,
      Li,
      Oi
    ],
    view: [
      fi,
      hi,
      ui,
      bi,
      gi,
      vi,
      yi,
      xi,
      wi,
      ki,
      Si,
      ji,
      Ci,
      $i,
      _i,
      Ei
    ],
    time: [
      si,
      ii,
      ci,
      li,
      di,
      mi,
      pi
    ],
    defaults: [
      Ys,
      Zs,
      Js,
      Qs,
      ei,
      ti,
      ai,
      oi,
      ri,
      ni
    ]
  }[e] || []).map((o) => t.get(o)).filter(Boolean);
}
function dp() {
  return `<span class="oc-pref-emoji" aria-hidden="true">${sp}</span> ${r("OmniCam Preferences")}`;
}
function mp(e) {
  const t = e.root.querySelector(".oc-modal-backdrop");
  if (t) {
    t.querySelector(".oc-pref-dialog")?.focus();
    return;
  }
  const a = document.createElement("div");
  a.className = "oc-modal-backdrop", a.setAttribute("role", "dialog"), a.setAttribute("aria-modal", "true"), a.setAttribute("aria-label", r("OmniCam Preferences")), a.innerHTML = `
    <div class="oc-modal-dialog oc-pref-dialog" tabindex="-1">
      <div class="oc-pref-header">
        <div class="oc-pref-title">${dp()}</div>
        <button type="button" class="icon-button oc-pref-close" title="${r("Close")}"><i class="pi pi-times"></i></button>
      </div>
      <div class="oc-pref-tabs">
        ${Wr.map((n, s) => `
          <button type="button" class="oc-pref-tab ${s === 0 ? "active" : ""}" data-tab="${n.id}">
            <i class="pi ${n.icon}"></i> <span>${n.label()}</span>
          </button>
        `).join("")}
      </div>
      <div class="oc-pref-content">
        ${Wr.map((n, s) => `
          <div class="oc-pref-pane ${s === 0 ? "active" : ""}" data-pane="${n.id}">
            ${lp(n.id).map(cp).join("")}
          </div>
        `).join("")}
      </div>
      <div class="oc-pref-footer">
        <button type="button" class="secondary" data-pref-act="reset-defaults">
          <i class="pi pi-undo"></i> ${r("Reset to Defaults")}
        </button>
        <span class="oc-pref-spacer"></span>
        <button type="button" class="primary" data-pref-act="close-dialog">${r("Done")}</button>
      </div>
    </div>
  `;
  const o = () => {
    a.remove(), e.root.focus?.();
  };
  a.addEventListener("click", (n) => {
    (n.target === a || n.target.closest(".oc-pref-close, [data-pref-act='close-dialog']")) && o();
  }), a.addEventListener("keydown", (n) => {
    n.key === "Escape" && (n.stopPropagation(), o());
  }), a.querySelectorAll(".oc-pref-tab").forEach((n) => {
    n.addEventListener("click", () => {
      const s = n.dataset.tab;
      a.querySelectorAll(".oc-pref-tab").forEach((i) => i.classList.toggle("active", i === n)), a.querySelectorAll(".oc-pref-pane").forEach((i) => i.classList.toggle("active", i.dataset.pane === s));
    });
  }), a.addEventListener("input", (n) => {
    const s = n.target, i = s.dataset.settingId;
    if (!i) return;
    let c;
    if (s.type === "checkbox")
      c = s.checked;
    else if (s.type === "range" || s.type === "number") {
      c = Number(s.value);
      const l = a.querySelector(`[data-val-for="${i}"]`);
      l && (l.textContent = String(c));
    } else
      c = s.value;
    Gs(i, c), ip(i, c);
  }), a.querySelector('[data-pref-act="reset-defaults"]')?.addEventListener("click", () => {
    Xs();
    for (const n of Go) {
      const s = a.querySelector(`[data-setting-id="${n.id}"]`);
      if (!s) continue;
      const i = n.defaultValue;
      if (s.type === "checkbox")
        s.checked = !!i;
      else {
        s.value = String(i);
        const c = a.querySelector(`[data-val-for="${n.id}"]`);
        c && (c.textContent = String(i));
      }
    }
    e.setStatus?.(r("Preferences reset to defaults"));
  }), e.root.appendChild(a), a.querySelector(".oc-modal-dialog")?.focus();
}
function pp(e, t, a) {
  for (const o of e.root.querySelectorAll('[data-act="play"]'))
    o.addEventListener("click", () => e.togglePlay(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="key"]'))
    o.addEventListener("click", () => e.insertKeyframe(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="auto-key"]'))
    o.addEventListener("click", () => e.toggleAutoKey(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="delete-key"]'))
    o.addEventListener("click", () => e.deleteKeyframe(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="copy-key"]'))
    o.addEventListener("click", () => e.copyKeyframe(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="paste-key"]'))
    o.addEventListener("click", () => e.pasteKeyframe(), { signal: a });
  t('[data-act="key-first"]')?.addEventListener("click", () => e.setFrame(0), { signal: a }), t('[data-act="key-last"]')?.addEventListener("click", () => e.setFrame(e.state.duration_frames - 1), { signal: a }), t('[data-act="previous-key"]')?.addEventListener("click", () => e.goToAdjacentKey(-1), { signal: a }), t('[data-act="next-key"]')?.addEventListener("click", () => e.goToAdjacentKey(1), { signal: a }), t('[data-act="previous-frame"]')?.addEventListener("click", () => e.setFrame(e.frame - 1), { signal: a }), t('[data-act="next-frame"]')?.addEventListener("click", () => e.setFrame(e.frame + 1), { signal: a }), t('[data-act="update-key"]')?.addEventListener("click", () => e.updateKeyFromView(), { signal: a }), t('[data-act="view-key"]')?.addEventListener("click", () => e.loadSelectedKeyView(), { signal: a });
  for (const o of e.root.querySelectorAll('select[data-role="encoder"]'))
    o.addEventListener("change", (n) => {
      e.state.encoder = n.target.value, e.serialize(), e.setStatus(`Encoder: ${n.target.value}`);
    }, { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="fit-timeline"]'))
    o.addEventListener("click", () => e.resetTimelineZoom(), { signal: a });
  for (const o of e.root.querySelectorAll(".key-interp-buttons [data-interp]"))
    o.addEventListener("click", () => e.setKeyInterpolation(o.dataset.interp), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="reset-camera"]'))
    o.addEventListener("click", () => e.resetCamera(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="loop"]'))
    o.addEventListener("click", () => e.toggleLoop(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="range-start"]'))
    o.addEventListener("click", () => e.setPlaybackRange("start"), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="range-end"]'))
    o.addEventListener("click", () => e.setPlaybackRange("end"), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="range-clear"]'))
    o.addEventListener("click", () => e.clearPlaybackRange(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="toggle-timecode"]'))
    o.addEventListener("click", () => e.toggleTimecode(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-role="time"]'))
    o.addEventListener("click", () => e.toggleTimecode(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="toggle-snap"]'))
    o.addEventListener("click", () => e.toggleSnap(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-role="snap-frames"]'))
    o.addEventListener("change", (n) => {
      e.state.snap_frames = Math.max(1, Math.round(Number(n.target.value) || 1)), e.serialize(), e.setStatus(`Snap: ${e.state.snap_frames} frame${e.state.snap_frames === 1 ? "" : "s"}`);
    }, { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="add-camera"]'))
    o.addEventListener("click", () => {
      e.addCamera(), e.closeMenus();
    }, { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="record"]'))
    o.addEventListener("click", () => e.makePlayblast(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="sync-inputs"]'))
    o.addEventListener("click", () => {
      e.syncUpstreamInputs(), e.closeMenus();
    }, { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="load-card"]'))
    o.addEventListener("click", () => t('[data-role="file"]')?.click(), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="add-card"]'))
    o.addEventListener("click", () => e.addMediaCard(), { signal: a });
  t('[data-role="file"]')?.addEventListener("change", (o) => e.loadCardFile(o.target.files?.[0]), { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="load-model"]'))
    o.addEventListener("click", () => {
      e.closeMenus(), t('[data-role="model-file"]')?.click();
    }, { signal: a });
  t('[data-role="model-file"]')?.addEventListener("change", (o) => {
    e.loadModelFile(o.target.files?.[0]), o.target.value = "";
  }, { signal: a }), t('[data-act="load-audio"]')?.addEventListener("click", () => {
    e.closeMenus(), t('[data-role="audio-file"]')?.click();
  }, { signal: a }), t('[data-role="audio-file"]')?.addEventListener("change", (o) => {
    e.loadAudioFile(o.target.files?.[0]), o.target.value = "";
  }, { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="clear-caches"]'))
    o.addEventListener("click", () => {
      e.clearCaches(), e.closeMenus();
    }, { signal: a });
  for (const o of e.root.querySelectorAll('[data-act="open-preferences"]'))
    o.addEventListener("click", () => {
      e.closeMenus(), mp(e);
    }, { signal: a });
  for (const o of e.root.querySelectorAll("[data-object-type]"))
    o.addEventListener("click", () => {
      e.addPrimitive(o.dataset.objectType), e.closeMenus();
    }, { signal: a });
  for (const o of e.root.querySelectorAll("[data-preset]"))
    o.addEventListener("click", () => {
      e.applyCameraPreset(o.dataset.preset), e.closeMenus();
    }, { signal: a });
  for (const o of e.root.querySelectorAll("[data-shake]"))
    o.addEventListener("click", () => {
      e.applyCameraShake(o.dataset.shake), e.closeMenus();
    }, { signal: a });
}
const fp = ["position", "target"], hp = ["fov", "zoom"], up = ["roll"], bp = ["position", "size"], gp = ["rotation"];
function Ro(e) {
  return ((e + 540) % 360 + 360) % 360 - 180;
}
function Vr(e, t, a, o) {
  const n = [0, 1, 2].map((s) => Number(e[s] || 0) + (Number(a[s] || 0) - Number(e[s] || 0)) * o);
  return Array.isArray(t) ? [0, 1, 2].map((s) => (2 * n[s] + Number(t[s] || 0)) / 3) : n;
}
function vp(e, t, a, o) {
  const n = Number(e || 0) + (Number(a || 0) - Number(e || 0)) * o;
  return t == null ? n : (2 * n + Number(t || 0)) / 3;
}
function Hr(e, t, a, o) {
  const n = Ro(Number(a || 0) - Number(e || 0)), s = Number(e || 0) + n * o;
  if (t == null) return s;
  const i = Ro(Number(t || 0) - s);
  return s + i / 3;
}
function Ur(e, t, a) {
  return e.map((o, n) => o + (t[n] - o) * a);
}
function yp(e, t, a) {
  return e + (t - e) * a;
}
function Gr(e, t, a) {
  return e + Ro(t - e) * a;
}
function xp(e, t) {
  const a = (e || []).map((n) => ({
    ...n,
    ...n.camera ? { camera: { ...n.camera } } : {}
  })), o = Math.min(1, Math.max(0, Number(t) || 0));
  if (o === 0 || a.length < 3) return a;
  for (let n = 1; n < a.length - 1; n++) {
    const s = e[n - 1], i = e[n], c = e[n + 1], l = c.frame - s.frame, d = l !== 0 ? (i.frame - s.frame) / l : 0.5;
    if (i.camera) {
      for (const p of fp) {
        const f = s.camera?.[p], b = i.camera?.[p], m = c.camera?.[p];
        if (Array.isArray(f) && Array.isArray(m) && Array.isArray(b)) {
          const h = Vr(f, b, m, d);
          a[n].camera[p] = Ur(b.map(Number), h, o);
        }
      }
      for (const p of hp) {
        const f = s.camera?.[p], b = i.camera?.[p], m = c.camera?.[p];
        if (f != null && m != null && b != null) {
          const h = vp(f, b, m, d);
          a[n].camera[p] = yp(Number(b), h, o);
        }
      }
      for (const p of up) {
        const f = s.camera?.[p], b = i.camera?.[p], m = c.camera?.[p];
        if (f != null && m != null && b != null) {
          const h = Hr(f, b, m, d);
          a[n].camera[p] = Gr(Number(b), h, o);
        }
      }
    }
    if (Array.isArray(i.position) && Array.isArray(s.position) && Array.isArray(c.position)) {
      for (const p of bp) {
        const f = s[p], b = i[p], m = c[p];
        if (Array.isArray(f) && Array.isArray(m) && Array.isArray(b)) {
          const h = Vr(f, b, m, d);
          a[n][p] = Ur(b.map(Number), h, o);
        }
      }
      for (const p of gp) {
        const f = s[p], b = i[p], m = c[p];
        if (Array.isArray(f) && Array.isArray(m) && Array.isArray(b)) {
          const h = [0, 1, 2].map((v) => Hr(f[v], b[v], m[v], d));
          a[n][p] = b.map((v, u) => Gr(Number(v), h[u], o));
        }
      }
    }
  }
  return a;
}
function wp(e) {
  return (e || []).map((t) => ({
    ...t,
    ...t.camera ? {
      camera: {
        ...t.camera,
        position: [...t.camera.position || []],
        target: [...t.camera.target || []]
      }
    } : {},
    ...Array.isArray(t.position) ? { position: [...t.position] } : {},
    ...Array.isArray(t.rotation) ? { rotation: [...t.rotation] } : {},
    ...Array.isArray(t.size) ? { size: [...t.size] } : {}
  }));
}
const kp = 0.05, Sp = 5e-3, jp = 0.5;
function Cp(e, t) {
  const a = e.root;
  if (!a) return;
  const o = (n) => {
    if (n.button !== 0 || n.target.tagName === "INPUT" || n.target.tagName === "SELECT") return;
    const s = n.target.closest(".oc-axis");
    if (!s) return;
    const i = s.querySelector("input[type=number]");
    if (!i || i.disabled || i.readOnly) return;
    n.preventDefault(), n.stopPropagation();
    const c = n.clientX, l = parseFloat(i.value) || 0, d = parseFloat(i.getAttribute("step")) || 0.1, p = i.hasAttribute("min") ? parseFloat(i.getAttribute("min")) : -1 / 0, f = i.hasAttribute("max") ? parseFloat(i.getAttribute("max")) : 1 / 0;
    let b = !1, m = !1;
    if (s.classList.add("scrubbing"), document.body.style.cursor = "ew-resize", s.setPointerCapture)
      try {
        s.setPointerCapture(n.pointerId);
      } catch {
      }
    const h = (u) => {
      const w = u.clientX - c;
      if (Math.abs(w) > 2 && (b = !0), !b) return;
      m || (e.checkpoint?.("Scrub axis"), m = !0);
      let g = kp;
      u.shiftKey ? g = Sp : (u.ctrlKey || u.metaKey) && (g = jp);
      const x = d * g * 20;
      let y = l + w * x;
      y = Math.max(p, Math.min(f, y));
      const _ = d >= 1 ? 0 : d >= 0.1 ? 1 : 2;
      i.value = y.toFixed(_), i.dispatchEvent(new Event("input", { bubbles: !0 })), i.dispatchEvent(new Event("change", { bubbles: !0 }));
    }, v = (u) => {
      if (s.classList.remove("scrubbing"), document.body.style.cursor = "", s.removeEventListener("pointermove", h), s.removeEventListener("pointerup", v), s.removeEventListener("pointercancel", v), s.releasePointerCapture)
        try {
          s.releasePointerCapture(u.pointerId);
        } catch {
        }
      b && (e.serialize?.(), e.render?.());
    };
    s.addEventListener("pointermove", h), s.addEventListener("pointerup", v), s.addEventListener("pointercancel", v);
  };
  a.addEventListener("pointerdown", o, { signal: t });
}
function $p(e, t) {
  const a = e.root;
  a && a.addEventListener("click", (o) => {
    const n = o.target.closest('[data-act="reset-vector"]');
    if (!n) return;
    o.preventDefault(), o.stopPropagation();
    const s = n.dataset.target, i = n.closest(".oc-vec-row");
    if (!i) return;
    const c = [...i.querySelectorAll("input[type=number]")];
    if (!c.length) return;
    e.checkpoint?.(r("Reset {target}").replace("{target}", s || "vector"));
    let l = [0, 0, 0];
    s === "position" || s === "pos" ? l = [0, 1.5, 0] : s === "camera-pos" ? l = [6, 4, 6] : s === "camera-target" || s === "target" ? l = [0, 1.5, 0] : s === "scale" ? l = [1, 1, 1] : (s === "rotation" || s === "rot") && (l = [0, 0, 0]), c.forEach((d, p) => {
      const f = l[p] !== void 0 ? l[p] : 0;
      d.value = String(f), d.dispatchEvent(new Event("input", { bubbles: !0 })), d.dispatchEvent(new Event("change", { bubbles: !0 }));
    }), e.serialize?.(), e.render?.(), e.setStatus?.(r("Reset {target}").replace("{target}", s || "vector"));
  }, { signal: t });
}
function Jn(e) {
  const t = e.root.querySelector('[data-role="camera-hud"]');
  if (!t) return;
  const a = e.state.view_mode === "camera";
  if (t.hidden = !a, !a) return;
  const o = e.viewportCamera ? e.viewportCamera() : e.camera, n = e.activeCameraTrack ? e.activeCameraTrack() : null, s = t.querySelector('[data-role="hud-cam-name"]');
  s && (s.textContent = n?.name || "Camera");
  const i = t.querySelector('[data-role="cam-lock-icon"]'), c = !!e.state.camera_lock;
  if (i) {
    i.className = c ? "pi pi-lock" : "pi pi-lock-open";
    const h = i.closest('[data-act="toggle-camera-lock"]');
    h && (h.classList.toggle("locked", c), h.title = c ? r("Camera View is locked (click to unlock)") : r("Lock Camera View (prevent accidental navigation)"));
  }
  const l = t.querySelector('[data-role="hud-cam-lens"]');
  l && o?.fov != null && (l.textContent = `${er(o.fov)}mm`);
  const d = t.querySelector('[data-role="hud-cam-fov"]');
  d && o?.fov != null && (d.textContent = Qc(o.fov));
  const p = t.querySelector('[data-role="hud-cam-dist"]');
  if (p)
    if (o?.target && Array.isArray(o.target) && Array.isArray(o.position)) {
      const h = nt(Le(o.position, o.target));
      p.textContent = `Tgt: ${h.toFixed(2)}m`;
    } else
      p.textContent = "Free";
  const f = t.querySelector('[data-role="hud-roll-reset"]'), b = t.querySelector('[data-role="hud-roll-val"]'), m = Number(o?.roll || 0);
  f && (Math.abs(m) > 0.05 ? (f.hidden = !1, b && (b.textContent = `${m > 0 ? "+" : ""}${m.toFixed(1)}°`)) : f.hidden = !0);
}
function _p(e) {
  const t = e.root.querySelector('[data-role="floating-transport"]');
  if (!t) return;
  const a = e.root.classList.contains("oc-fullscreen");
  if (t.hidden = !a, !a) return;
  const o = t.querySelector('[data-role="ft-play-icon"]');
  o && (o.className = e.playing ? "pi pi-pause" : "pi pi-play");
  const n = t.querySelector('[data-role="ft-timecode"]');
  if (n) {
    const i = Math.max(1, Math.round(e.state.fps || 24)), c = Math.floor(e.frame / i), l = e.frame % i;
    n.textContent = `${String(Math.floor(c / 3600)).padStart(2, "0")}:${String(Math.floor(c / 60) % 60).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}:${String(l).padStart(2, "0")}`;
  }
  const s = t.querySelector('[data-role="ft-frame"]');
  s && (s.textContent = `F${e.frame}`);
}
function ze(e) {
  const t = e.root.querySelector('[data-role="gizmo-space-badge"]');
  if (t) {
    const b = e.state.gizmo_space === "local";
    t.textContent = b ? "L" : "W";
    const m = t.closest('[data-role="gizmo-space-toggle"]');
    m && (m.classList.toggle("active", b), m.title = b ? r("Transform Space: Local (click for World)") : r("Transform Space: World (click for Local)"));
  }
  const a = e.root.querySelector('[data-role="spatial-snap-toggle"]');
  if (a) {
    const b = !!(e.state.spatial_snap_mode && e.state.spatial_snap_mode !== "none");
    a.classList.toggle("active", b), a.setAttribute?.("aria-pressed", String(b)), a.title = b ? r("Snapping: {mode} (click to disable)").replace("{mode}", e.state.spatial_snap_mode) : r("Toggle Snapping (Grid / None)");
  }
  const o = e.root.querySelector('[data-role="overlay-grid-btn"]');
  o && o.classList.toggle("active", e.state.show_grid !== !1);
  const n = e.root.querySelector('[data-role="overlay-wireframe-btn"]');
  n && n.classList.toggle("active", !!e.state.show_wireframe);
  const s = e.root.querySelector('[data-role="overlay-cull-btn"]');
  s && (s.classList.toggle("active", !!e.state.backface_culling), s.title = e.state.backface_culling ? r("Backface culling: On (Single-Sided)") : r("Backface culling: Off (Double-Sided Interior)"));
  const i = e.root.querySelector('[data-role="overlay-gizmo-btn"]');
  i && i.classList.toggle("active", e.state.show_gizmo !== !1);
  const c = e.root.querySelector('[data-role="overlay-guides-btn"]');
  c && c.classList.toggle("active", e.state.guides !== !1);
  const l = e.root.querySelector('[data-role="overlay-safe-btn"]');
  l && l.classList.toggle("active", !!e.state.safe_areas);
  const d = e.root.querySelector('[data-role="overlay-radar-btn"]');
  d && d.classList.toggle("active", !!e.state.show_radar);
  const p = e.root.querySelector('[data-role="shading-mode-select"]'), f = typeof document < "u" && document.activeElement === p;
  p && !f && (p.value = e.state.render_mode);
}
function Ep(e, t) {
  for (const o of e.root.querySelectorAll('[data-act="toggle-camera-lock"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle camera lock"), e.state.camera_lock = !e.state.camera_lock, e.serialize?.(), Jn(e), e.setStatus?.(e.state.camera_lock ? r("Camera View locked") : r("Camera View unlocked"));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="reset-camera-roll"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Reset camera roll"), e.camera.roll = 0;
      const s = e.activeCameraTrack?.();
      if (s) {
        const i = s.keyframes?.find((c) => c.frame === e.frame);
        i && i.camera && (i.camera.roll = 0);
      }
      e.serialize?.(), e.updateEditState?.(), e.requestRender?.(), e.setStatus?.(r("Camera roll reset to 0°"));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-gizmo-space"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle transform space"), e.state.gizmo_space = e.state.gizmo_space === "local" ? "world" : "local";
      for (const s of e.root.querySelectorAll('[data-role="gizmo-space"]'))
        s.value = e.state.gizmo_space;
      e.serialize?.(), ze(e), e.requestRender?.(), e.setStatus?.(r("Transform space: {space}").replace("{space}", e.state.gizmo_space));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-spatial-snap"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle snapping");
      const s = e.state.spatial_snap_mode || "none";
      e.state.spatial_snap_mode = s === "none" ? "grid" : "none";
      for (const i of e.root.querySelectorAll('[data-role="spatial-snap-mode"]'))
        i.value = e.state.spatial_snap_mode;
      e.serialize?.(), ze(e), e.setStatus?.(r("Snapping: {mode}").replace("{mode}", e.state.spatial_snap_mode));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-grid-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle grid overlay"), e.state.show_grid = e.state.show_grid === !1, e.serialize?.(), ze(e), e.requestRender?.();
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-wireframe-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle wireframe overlay"), e.state.show_wireframe = !e.state.show_wireframe;
      for (const s of e.root.querySelectorAll('[data-role="show-wireframe"]')) s.checked = !!e.state.show_wireframe;
      e.serialize?.(), ze(e), e.requestRender?.(), e.setStatus?.(e.state.show_wireframe ? r("Wireframe overlay: On") : r("Wireframe overlay: Off"));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-cull-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle backface culling"), e.state.backface_culling = !e.state.backface_culling;
      for (const s of e.root.querySelectorAll('[data-role="backface-culling"]')) s.checked = !!e.state.backface_culling;
      e.serialize?.(), ze(e), e.webgl && (e.webgl.sceneKey = ""), e.requestRender?.(), e.setStatus?.(e.state.backface_culling ? r("Backface culling: On (Single-Sided)") : r("Backface culling: Off (Double-Sided)"));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-gizmo-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle gizmo overlay"), e.state.show_gizmo = e.state.show_gizmo === !1, e.serialize?.(), ze(e), e.requestRender?.();
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-guides-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle guides overlay"), e.state.guides = e.state.guides === !1, e.serialize?.(), ze(e), e.requestRender?.();
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-safe-areas-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle safe areas overlay"), e.state.safe_areas = !e.state.safe_areas, e.serialize?.(), ze(e), e.requestRender?.();
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="toggle-radar-overlay"]'))
    o.addEventListener("click", (n) => {
      n.stopPropagation(), e.checkpoint?.("Toggle radar overlay"), e.state.show_radar = !e.state.show_radar, e.serialize?.(), ze(e), e.requestRender?.();
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-role="shading-mode-select"]'))
    o.addEventListener("change", (n) => {
      e.state.render_mode !== n.target.value && e.checkpoint?.("Change view"), e.state.render_mode = n.target.value, e.modeWidget && (e.modeWidget.value = n.target.value), e.serialize?.(), e.render ? e.render() : e.requestRender?.(), e.setStatus?.(r("View: {mode}").replace("{mode}", n.target.selectedOptions?.[0]?.textContent || n.target.value));
    }, { signal: t });
  const a = () => !!e.timelineKeyframes?.().length;
  for (const o of e.root.querySelectorAll('[data-act="ft-step-back"]'))
    o.addEventListener("click", () => {
      a() ? e.goToAdjacentKey?.(-1) : e.setFrame?.(Math.max(0, e.frame - 1));
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="ft-toggle-play"]'))
    o.addEventListener("click", () => e.togglePlay?.(), { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="ft-step-forward"]'))
    o.addEventListener("click", () => {
      a() ? e.goToAdjacentKey?.(1) : e.setFrame?.(e.frame + 1);
    }, { signal: t });
  for (const o of e.root.querySelectorAll('[data-act="ft-add-key"]'))
    o.addEventListener("click", () => e.insertKeyframe?.(), { signal: t });
}
const Xr = Math.PI / 180, Yr = 180 / Math.PI;
function Mp(e) {
  const [t, a, o] = e.position, [n, s, i] = e.target, c = t - n, l = a - s, d = o - i, p = Math.max(1e-6, Math.hypot(c, l, d));
  return {
    azimuth: Math.atan2(c, d) * Yr,
    elevation: Math.asin(l / p) * Yr,
    distance: p
  };
}
function Tp(e, t) {
  const a = Number(t.azimuth) * Xr, o = Number(t.elevation) * Xr, n = Math.max(1e-3, Number(t.distance)), s = [...e.target], i = Math.cos(o);
  return {
    ...e,
    target: s,
    position: [
      s[0] + n * Math.sin(a) * i,
      s[1] + n * Math.sin(o),
      s[2] + n * Math.cos(a) * i
    ]
  };
}
const Ap = Object.freeze({
  front: { azimuth: 0 },
  front_right_three_quarter: { azimuth: 45 },
  right_profile: { azimuth: 90 },
  rear_right_three_quarter: { azimuth: 135 },
  back: { azimuth: 180 },
  rear_left_three_quarter: { azimuth: -135 },
  left_profile: { azimuth: -90 },
  front_left_three_quarter: { azimuth: -45 },
  top: { elevation: 75 },
  low: { elevation: -20 }
});
function Pp(e, t) {
  const a = e.root.querySelector('[data-role="camera-focal"]'), o = e.root.querySelector('[data-role="camera-fov"]'), n = e.root.querySelector('[data-role="camera-sensor-preset"]');
  !a || !o || (n && n.addEventListener("change", () => {
    const s = el[n.value];
    if (s && a) {
      const i = Mr(a.value, s.height);
      o.value = String(Math.round(i * 100) / 100), o.dispatchEvent(new Event("input", { bubbles: !0 }));
    }
  }, { signal: t }), a.addEventListener("input", () => {
    const s = Mr(a.value);
    o.value = String(Math.round(s * 100) / 100), o.dispatchEvent(new Event("input", { bubbles: !0 }));
  }, { signal: t }), o.addEventListener("input", () => {
    document.activeElement !== a && (a.value = er(o.value));
  }, { signal: t }));
}
function Ip(e, t) {
  for (const a of e.root.querySelectorAll('[data-role="quick-camera"]')) zp(e, a, t);
}
function zp(e, t, a) {
  t.addEventListener("click", (o) => {
    const n = o.target.closest("[data-camera-preset]");
    if (!n) return;
    const s = Ap[n.dataset.cameraPreset];
    if (!s || !e.camera) return;
    const i = Tp(e.camera, { ...Mp(e.camera), ...s });
    e.checkpoint(`Camera preset: ${n.dataset.cameraPreset}`), e.beginCameraEdit() && (e.camera.position = [...i.position], e.camera.target = [...i.target], e.commitCameraEdit(), e.finishCameraEdit(), e.refreshInspector(), e.render());
  }, { signal: a });
}
function Fp(e, t) {
  const a = e.root.querySelector('[data-role="path-smoothing"]'), o = e.root.querySelector('[data-role="path-smoothing-value"]');
  if (!a) return;
  const n = () => {
    o && (o.textContent = `${a.value}%`);
  }, s = (i) => (e.smoothingBaseline?.cameraId !== i.id && (e.smoothingBaseline = { cameraId: i.id, keys: wp(i.keyframes) }), e.smoothingBaseline.keys);
  a.addEventListener("input", n, { signal: t }), a.addEventListener("change", () => {
    const i = e.activeCameraTrack();
    if (!i) return;
    e.checkpoint("Path smoothing");
    const c = Number(a.value) / 100, l = xp(s(i), c);
    i.keyframes = l, e.state.keyframes = l, e.state.path_smoothing = c, e.syncActiveCameraTrack(), e.refreshKeys(), e.setFrame(e.frame, !1, !1), e.setStatus(c > 0 ? r("Path smoothing set to {percent}%").replace("{percent}", String(a.value)) : r("Path smoothing cleared"));
  }, { signal: t }), n();
}
function Lp(e, t) {
  const a = e.root.querySelector('[data-role="key-simplify"]'), o = e.root.querySelector('[data-role="key-simplify-value"]'), n = e.root.querySelector('[data-role="key-op-scope"]'), s = () => e.selectedEntity === "object" && e.selectedObjectId ? "object" : "camera", i = () => s() === "object" ? e.selectedObjectId : e.state.active_camera_id, c = () => s() === "object" ? e.state.objects.find((l) => l.id === e.selectedObjectId)?.keyframes || [] : e.activeCameraTrack().keyframes || [];
  if (a) {
    const l = () => {
      o && (o.textContent = Number(a.value) > 0 ? `${a.value}%` : r("Off"));
    }, d = () => {
      const p = `${s()}:${i()}`;
      return e.keySimplifyBaseline?.signature !== p && (e.keySimplifyBaseline = { signature: p, keys: JSON.parse(JSON.stringify(c())) }), e.keySimplifyBaseline.keys;
    };
    a.addEventListener("input", l, { signal: t }), a.addEventListener("change", () => {
      const p = s();
      e.simplifyActiveKeys({
        mode: "simplify",
        tolerance: Number(a.value) / 100,
        scope: p,
        fromKeys: d().map((f) => JSON.parse(JSON.stringify(f)))
      }), Number(a.value) === 0 && (e.keySimplifyBaseline = null);
    }, { signal: t }), l();
  }
  e.root.querySelector('[data-act="keys-reduce"]')?.addEventListener("click", async () => {
    const l = await zt(e, r("Reduce keys"), r("Target number of keys"), "8"), d = Math.round(Number(l));
    Number.isFinite(d) && d >= 2 && (e.simplifyActiveKeys({ mode: "reduce", target: d, scope: n?.value || "camera" }), e.keySimplifyBaseline = null);
  }, { signal: t }), e.root.querySelector('[data-act="keys-clean"]')?.addEventListener("click", () => {
    e.simplifyActiveKeys({ mode: "clean", scope: n?.value || "camera" }), e.keySimplifyBaseline = null;
  }, { signal: t });
}
function Op(e, t) {
  const a = e.root.querySelector('[data-role="outliner-search"]');
  a && a.addEventListener("input", () => {
    e.outlinerFilter = a.value.trim().toLowerCase(), e.refreshObjects();
  }, { signal: t });
}
function Kp(e, t) {
  const a = [...e.root.querySelectorAll("[data-dope-channel]")];
  if (a.length) {
    e.dopeChannels = new Set(a.filter((o) => o.checked).map((o) => o.dataset.dopeChannel));
    for (const o of a)
      o.addEventListener("change", () => {
        e.dopeChannels = new Set(a.filter((n) => n.checked).map((n) => n.dataset.dopeChannel)), Ln(e);
      }, { signal: t });
  }
}
function Dp(e, t) {
  e.root.querySelector('[data-act="import-extractor-camera"]')?.addEventListener("click", () => {
    tl(e);
  }, { signal: t }), e.root.querySelector('[data-act="dismiss-extractor-camera"]')?.addEventListener("click", () => {
    al(e);
  }, { signal: t });
}
function Rp(e, t) {
  e.root.querySelector('[data-act="toggle-fullscreen"]')?.addEventListener("click", () => {
    const a = e.root.classList.toggle("oc-fullscreen");
    e.node?.setDirtyCanvas?.(!0, !0), e.scheduleResizeAndRender?.(), e.setStatus(a ? r("Viewport maximized") : r("Viewport restored"));
  }, { signal: t });
  for (const [a, o] of [
    ["toggle-scene-panel", "oc-scene-open"],
    ["toggle-inspector-panel", "oc-inspector-open"]
  ])
    e.root.querySelector(`[data-act="${a}"]`)?.addEventListener("click", (n) => {
      const s = e.root.classList.toggle(o);
      n.currentTarget.setAttribute("aria-pressed", String(s));
    }, { signal: t });
}
const Ga = () => import("./chunk-CXymey57.js");
function Np(e, t) {
  Ga().then(({ loadExchangeFormats: o }) => o(e, t)), e.root.querySelector('[data-act="import-camera"]')?.addEventListener("click", async () => {
    (await Ga()).pickCameraFile(e);
  }, { signal: t }), e.root.querySelector('[data-act="export-camera"]')?.addEventListener("click", async () => {
    (await Ga()).exportCamera(e);
  }, { signal: t }), e.root.querySelector('[data-role="camera-file"]')?.addEventListener("change", async (o) => {
    const n = o.target.files?.[0];
    o.target.value = "", await (await Ga()).importCameraFile(e, n);
  }, { signal: t });
}
function qp(e, t) {
  const a = e.root.querySelector('[data-role="health-profile"]');
  if (!a) return;
  const o = () => {
    yo(e), e.refreshKeys();
  };
  Di().then((n) => {
    if (e.abortController?.signal.aborted) return;
    if (!Array.isArray(n?.profiles) || n.profiles.length === 0) {
      e.motionProfiles = null, yo(e);
      return;
    }
    e.motionProfiles = n;
    const s = e.state.health_profile;
    a.innerHTML = n.profiles.map((i) => `<option value="${i.id}">${i.display_name}</option>`).join(""), a.value = n.profiles.some((i) => i.id === s) ? s : n.default, o();
  }), a.addEventListener("change", () => {
    e.state.health_profile = a.value, e.serialize(), o();
  }, { signal: t }), e.root.querySelector('[data-role="health-body"]')?.addEventListener("click", (n) => {
    const s = n.target.closest('[data-act="health-smooth-zone"]');
    if (s) {
      const l = Number(s.dataset.zoneStart), d = Number(s.dataset.zoneEnd);
      Ri(e, l, d);
      return;
    }
    const i = n.target.closest("[data-zone-start]");
    if (i) {
      e.setFrame(Number(i.dataset.zoneStart), !1, !1);
      return;
    }
    const c = n.target.closest("[data-act]")?.dataset.act;
    c === "health-slow" ? Ni(e) : c === "health-smooth" ? qi(e) : c === "health-recenter" ? Bi(e) : c === "health-timing" && Um(e);
  }, { signal: t });
  for (const n of e.root.querySelectorAll('[data-tab="health"]'))
    n.addEventListener("click", () => yo(e), { signal: t });
}
function Bp(e, t) {
  const a = e.root.querySelector('[data-role="outliner-filter-chips"]');
  a && a.addEventListener("click", (o) => {
    const n = o.target.closest(".oc-chip");
    n && (e.outlinerCategoryFilter = n.dataset.filter || "all", e.refreshObjects());
  }, { signal: t });
}
function Wp(e, t) {
  const a = e.root.querySelector('[data-role="key-editor"]');
  if (!a) return;
  a.addEventListener("click", (n) => {
    const s = n.target.closest("[data-tangent]");
    if (s) {
      e.setKeyTangentMode(s.dataset.tangent);
      return;
    }
    const i = n.target.closest("[data-act]");
    i && (i.dataset.act === "shot-prev-frame" ? e.setFrame(Math.max(0, e.frame - 1)) : i.dataset.act === "shot-next-frame" ? e.setFrame(Math.min(e.state.duration_frames - 1, e.frame + 1)) : i.dataset.act === "shot-prev-key" ? e.goToAdjacentKey?.(-1) : i.dataset.act === "shot-next-key" && e.goToAdjacentKey?.(1));
  }, { signal: t });
  const o = a.querySelector('[data-role="key-tangent-mode"]');
  o && o.addEventListener("change", () => {
    e.setKeyTangentMode(o.value);
  }, { signal: t });
}
function Vp(e, t) {
  const a = e.root.querySelector('[data-role="outliner-batch-bar"]');
  a && a.addEventListener("click", (o) => {
    const n = o.target.closest("[data-act]");
    n && (n.dataset.act === "batch-toggle-visibility" ? e.toggleSelectedObjects?.() : n.dataset.act === "batch-toggle-lock" ? e.lockSelectedObjects?.() : n.dataset.act === "batch-duplicate" ? e.duplicateSelectedObjects?.() : n.dataset.act === "batch-delete" ? e.deleteSelectedObjects?.() : n.dataset.act === "batch-deselect" && e.deselectAll?.());
  }, { signal: t });
}
function Hp(e, t) {
  Np(e, t), Pp(e, t), Ip(e, t), Fp(e, t), Lp(e, t), Op(e, t), Bp(e, t), Vp(e, t), Wp(e, t), Cp(e, t), $p(e, t), Kp(e, t), Rp(e, t), Ep(e, t), Dp(e, t), qp(e, t);
}
const Zr = {
  low: { shadows: !0, shadowSize: 1024, toneExposure: 0.9, renderScale: 1 },
  balanced: { shadows: !0, shadowSize: 2048, toneExposure: 0.95, renderScale: 1.25 },
  high: { shadows: !0, shadowSize: 4096, toneExposure: 1, renderScale: 1.5 }
}, Qn = "balanced", jo = "#121212";
function nr(e) {
  return Zr[e] || Zr[Qn];
}
function Up(e, t = "#1b1f2b", a = "#151822", o = "#1e2330", n = "#161922", s = "#111319") {
  const i = document.createElement("canvas");
  i.width = 8, i.height = 256;
  const c = i.getContext("2d"), l = c.createLinearGradient(0, 0, 0, i.height);
  l.addColorStop(0, t), l.addColorStop(0.35, a), l.addColorStop(0.48, o), l.addColorStop(0.52, o), l.addColorStop(0.72, n), l.addColorStop(1, s), c.fillStyle = l, c.fillRect(0, 0, i.width, i.height);
  const d = new e.CanvasTexture(i);
  return d.mapping = e.EquirectangularReflectionMapping, d.colorSpace = e.SRGBColorSpace, d.needsUpdate = !0, d;
}
function Gp(e) {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const a = t.getContext("2d"), o = a.createRadialGradient(128, 128, 0, 128, 128, 128);
  o.addColorStop(0, "rgba(255,255,255,0.22)"), o.addColorStop(0.3, "rgba(255,255,255,0.13)"), o.addColorStop(0.65, "rgba(255,255,255,0.035)"), o.addColorStop(1, "rgba(255,255,255,0)"), a.fillStyle = o, a.fillRect(0, 0, 256, 256);
  const n = new e.CanvasTexture(t);
  return n.colorSpace = e.SRGBColorSpace, n.needsUpdate = !0, n;
}
function Vb(e, t, a = Qn) {
  const o = nr(a), n = new e.Group();
  n.name = "omnicam-studio";
  const s = new e.DirectionalLight(16774892, 2.2);
  s.position.set(5, 8.5, 4), s.castShadow = !0, s.shadow.mapSize.set(o.shadowSize, o.shadowSize), s.shadow.bias = -8e-4, s.shadow.normalBias = 0.02, s.shadow.radius = 2.4;
  const i = s.shadow.camera;
  i.near = 0.5, i.far = 70, i.left = i.bottom = -14, i.right = i.top = 14, n.add(s, s.target);
  const c = new e.DirectionalLight(10533112, 0.75);
  c.position.set(-6, 4, 3), n.add(c);
  const l = new e.DirectionalLight(14477567, 1.35);
  l.position.set(-3, 6, -8), n.add(l);
  const d = new e.HemisphereLight(2633792, 1184794, 0.55);
  n.add(d);
  const p = Gp(e), f = new e.Mesh(
    new e.PlaneGeometry(180, 180),
    new e.MeshStandardMaterial({
      color: 1447970,
      roughness: 0.98,
      metalness: 0,
      alphaMap: p,
      transparent: !0,
      depthWrite: !1
    })
  );
  f.rotation.x = -Math.PI / 2, f.position.y = -3e-3, f.name = "omnicam-studio-floor", n.add(f);
  const b = new e.Mesh(
    new e.PlaneGeometry(180, 180),
    new e.ShadowMaterial({ opacity: 0.38, transparent: !0, depthWrite: !1 })
  );
  b.rotation.x = -Math.PI / 2, b.position.y = -1e-3, b.receiveShadow = !0, b.name = "omnicam-shadow-catcher", n.add(b);
  const m = new e.FogExp2(1250588, 8e-3), h = Up(e), v = new e.PMREMGenerator(t);
  v.compileEquirectangularShader();
  const u = new El(), w = v.fromScene(u, 0.04).texture;
  return u.traverse((g) => {
    g.geometry?.dispose?.();
    const x = Array.isArray(g.material) ? g.material : [g.material];
    for (const y of x) y?.dispose?.();
  }), {
    group: n,
    key: s,
    fill: c,
    rim: l,
    bounce: d,
    catcher: f,
    shadowCatcher: b,
    floorMap: p,
    sky: h,
    environment: w,
    pmrem: v,
    fog: m,
    quality: a,
    dispose() {
      f.geometry.dispose(), f.material.dispose(), b.geometry.dispose(), b.material.dispose(), p.dispose(), h.dispose(), w.dispose(), v.dispose();
      for (const g of [s, c, l, d]) g.dispose?.();
    }
  };
}
function Hb(e, t, a) {
  const o = nr(a);
  return e.quality = a, e.key.shadow.mapSize.set(o.shadowSize, o.shadowSize), e.key.shadow.map?.dispose(), e.key.shadow.map = null, t.toneMappingExposure = o.toneExposure, o;
}
function Ub(e, t, a, o, n) {
  o.group.visible = n, t.environment = n ? o.environment : null, t.background = n ? o.sky : new e.Color(1184274), t.fog = n ? o.fog : null, a.toneMapping = n ? e.ACESFilmicToneMapping : e.NoToneMapping, a.toneMappingExposure = n ? nr(o.quality).toneExposure : 1, t.traverse((s) => {
    s.material && (s.material.needsUpdate = !0);
  });
}
const Xp = 7368816, Yp = 0.4;
function Gb(e, t, a, o, n) {
  if (n && (t.background = new e.Color(Xp)), t.fog = o && !n ? a.fog : null, t.environmentIntensity = n ? Yp : 1, a.clay === n) return;
  a.clay = n;
  const s = [a.key.color, a.fill.color, a.rim.color, a.bounce.color, a.bounce.groundColor, a.catcher.material.color];
  a.colors ||= s.map((i) => i.getHex()), s.forEach((i, c) => {
    i.setHex(a.colors[c]), n && i.setScalar((i.r + i.g + i.b) / 3);
  });
}
function sr(e, t) {
  t && (e.checkpoint?.("Toggle object lock"), t.locked = !t.locked, e.serialize?.(), e.refreshObjects?.(), e.refreshInspector?.(), e.render?.());
}
function Zp(e) {
  if (!e?.reconstruction) return null;
  const t = e.reconstruction.confidence != null ? Number(e.reconstruction.confidence) : 1;
  let a = "low", o = "Low";
  t >= 0.75 ? (a = "high", o = "High") : t >= 0.45 && (a = "medium", o = "Medium");
  const n = e.reconstruction, s = n.provider || "Reconstructed", i = Math.round(t * 100), c = ol(e), l = c.length ? `
` + c.map(([p, f]) => `${p}: ${f}`).join(`
`) : "", d = `${s} • ${o} (${i}%)${l}`;
  return {
    label: o,
    band: a,
    title: d,
    confidence: t,
    semantic: String(n.semantic || ""),
    role: String(n.role || "")
  };
}
function Jp(e) {
  return e?.reconstruction_appearance || "source_texture";
}
function Xb(e, t) {
  return e?.reconstruction ? Jp(t) === "source_texture" ? "textured" : "neutral" : null;
}
function Qp(e, t) {
  e && (e.state || (e.state = {}), e.state.reconstruction_appearance = t === "source_texture" ? "source_texture" : "neutral", e.serialize?.(), e.render?.());
}
function Xa(e, t, a, o = 300) {
  const n = globalThis.performance?.now?.() ?? Date.now();
  e._groupedCheckpointAt ||= {}, (!Number.isFinite(e._groupedCheckpointAt[t]) || n - e._groupedCheckpointAt[t] > o) && e.checkpoint(a), e._groupedCheckpointAt[t] = n;
}
function ef(e, t, a) {
  const o = e.root.querySelector('[data-role="viewport-axis"]');
  if (o) {
    const s = (i) => {
      const c = i.target.closest?.("[data-axis], [data-axis-center]") || i.target, l = c.getAttribute("data-axis"), d = Hi(l?.toLowerCase(), e.state.view_mode);
      d ? (i.preventDefault(), e.setViewMode(d)) : c.hasAttribute("data-axis-center") && (i.preventDefault(), e.frameTarget());
    };
    o.addEventListener("click", s, { signal: a }), o.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && s(i);
    }, { signal: a });
  }
  for (const s of e.root.querySelectorAll('[data-role="guide-capture-style"]'))
    s.addEventListener("change", (i) => {
      e.state.guide_capture_style !== i.target.value && e.checkpoint("Change model video"), e.state.guide_capture_style = i.target.value, e.serialize(), Wi(e);
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="toggle-model-preview"]'))
    s.addEventListener("click", () => Vi(e), { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="frame"]'))
    s.addEventListener("change", (i) => e.setFrame(Number(i.target.value)), { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="scrub"]'))
    s.addEventListener("input", (i) => e.setFrame(Number(i.target.value)), { signal: a });
  for (const s of e.root.querySelectorAll("[data-view]"))
    s.addEventListener("click", () => e.setViewMode(s.dataset.view), { signal: a });
  for (const s of e.root.querySelectorAll("[data-select-mode]"))
    s.addEventListener("click", () => e.setSelectMode(s.dataset.selectMode), { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="select-mode"]'))
    s.addEventListener("change", (i) => e.setSelectMode(i.target.value), { signal: a });
  for (const s of e.root.querySelectorAll("[data-transform-mode]"))
    s.addEventListener("click", () => e.setTransformMode(s.dataset.transformMode), { signal: a });
  t('[data-act="frame-target"]')?.addEventListener("click", () => e.frameTarget(), { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="toggle-camera-view"]'))
    s.addEventListener("click", () => e.toggleCameraView(), { signal: a });
  for (const s of e.root.querySelectorAll("[data-inspector-mode]"))
    s.addEventListener("click", () => {
      const i = s.dataset.inspectorMode;
      e.setInspectorMode(e.inspectorMode === i ? "entity" : i);
    }, { signal: a });
  const n = e.root.querySelector(".inspector-tabs, .oc-side-tabs");
  n && n.addEventListener("keydown", (s) => {
    if (s.key === "ArrowLeft" || s.key === "ArrowRight") {
      s.preventDefault();
      const i = [...n.querySelectorAll(".inspector-tab")].filter((l) => l.offsetParent !== null), c = i.findIndex((l) => l.classList.contains("active"));
      if (c >= 0 && i.length > 1) {
        const l = s.key === "ArrowRight" ? (c + 1) % i.length : (c - 1 + i.length) % i.length;
        i[l].click(), i[l].focus();
      }
    }
  }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="active-camera-select"]'))
    s.addEventListener("change", (i) => e.activateCamera(i.target.value), { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="camera-color"]'))
    s.addEventListener("input", (i) => {
      const c = e.activeCameraTrack();
      c && (c.color = i.target.value, e.scheduleSerialize(), e.render());
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="playblast-camera"]'))
    s.addEventListener("change", (i) => e.setPlayblastCamera(i.target.value), { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="camera-type"]'))
    s.addEventListener("change", (i) => {
      e.camera.camera_type !== i.target.value && e.checkpoint("Change camera type"), e.camera.camera_type = i.target.value, Se(e.root, "camera-type", i.target), e.beginCameraEdit(), e.commitCameraEdit(), e.finishCameraEdit(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="speed"]')) {
    const i = (c) => {
      const l = G(Number(c.target.value), 0.05, 5);
      if (Number.isFinite(l)) {
        e.cameraSpeed = l;
        for (const d of e.root.querySelectorAll('[data-role="speed"]'))
          d !== c.target && (d.value = String(l));
      }
    };
    s.addEventListener("input", i, { signal: a }), s.addEventListener("change", i, { signal: a });
  }
  for (const s of e.root.querySelectorAll('[data-role="interp"]'))
    s.addEventListener("change", (i) => {
      e.activeKeyframe() && (e.activeKeyframe().interpolation !== i.target.value && e.checkpoint("Change interpolation"), e.activeKeyframe().interpolation = i.target.value, e.scheduleSerialize(), e.render());
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="point-density"]'))
    s.addEventListener("change", (i) => {
      e.state.point_density !== i.target.value && e.checkpoint("Change point density"), e.state.point_density = i.target.value, e.scheduleSerialize(), e.render(), e.setStatus(`Point density: ${i.target.value}`);
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="point-color"]'))
    s.addEventListener("input", (i) => {
      e.state.point_color !== i.target.value && Xa(e, "point_color", "Change point color"), e.state.point_color = i.target.value, e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="point-spread"]'))
    s.addEventListener("change", (i) => {
      e.state.point_spread !== i.target.value && e.checkpoint("Change point spread"), e.state.point_spread = i.target.value, e.scheduleSerialize(), e.render(), e.setStatus(`Point spread: ${i.target.value}`);
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="card-fit"]'))
    s.addEventListener("change", (i) => {
      e.state.card_fit !== i.target.value && e.checkpoint("Change card fit"), e.state.card_fit = i.target.value, e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="speed-heatmap"]'))
    s.addEventListener("change", (i) => {
      e.state.speed_heatmap !== i.target.checked && e.checkpoint("Toggle speed heatmap"), e.state.speed_heatmap = i.target.checked, Se(e.root, "speed-heatmap", i.target, "checked"), e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="guide-depth-cues"]'))
    s.addEventListener("change", (i) => {
      e.state.guide_depth_cues !== i.target.checked && e.checkpoint("Toggle depth cues"), e.state.guide_depth_cues = i.target.checked, Se(e.root, "guide-depth-cues", i.target, "checked"), e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="playblast-labels"]'))
    s.addEventListener("change", (i) => {
      e.state.playblast_labels !== i.target.checked && e.checkpoint("Toggle playblast labels"), e.state.playblast_labels = i.target.checked, Se(e.root, "playblast-labels", i.target, "checked"), e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="playblast-resolution"]'))
    s.addEventListener("change", (i) => {
      e.state.playblast_resolution !== i.target.value && e.checkpoint("Change playblast resolution"), e.state.playblast_resolution = i.target.value, Se(e.root, "playblast-resolution", i.target), e.scheduleSerialize();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="reset-bg-color"]'))
    s.addEventListener("click", () => {
      e.state.viewport_bg_color !== jo && e.checkpoint("Reset background colour"), e.state.viewport_bg_color = jo;
      for (const i of e.root.querySelectorAll('[data-role="viewport-bg-color"]')) i.value = jo;
      e.scheduleSerialize(), e.render(), e.setStatus(r("Background colour reset"));
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="show-grid"]'))
    s.addEventListener("change", (i) => {
      e.state.show_grid = i.target.checked, Se(e.root, "show-grid", i.target, "checked"), e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const [s, i] of [
    ["show-camera-paths", "show_camera_paths"],
    ["show-camera-gizmos", "show_camera_gizmos"],
    ["show-look-at", "show_look_at"],
    ["show-helper-axes", "show_helper_axes"]
  ])
    for (const c of e.root.querySelectorAll(`[data-role="${s}"]`))
      c.addEventListener("change", (l) => {
        e.state[i] !== l.target.checked && e.checkpoint("Toggle viewport helper"), e.state[i] = l.target.checked, Se(e.root, s, l.target, "checked"), e.scheduleSerialize(), e.render();
      }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="select-look-at"]'))
    s.addEventListener("click", () => {
      const i = e.selectedEntity !== "camera_target";
      e.selectedEntity = i ? "camera_target" : "camera", e.selectedObjectId = null, e.selectedObjectIds?.clear?.();
      for (const c of e.root.querySelectorAll('[data-act="select-look-at"]'))
        c.classList.toggle("active", i), c.setAttribute("aria-pressed", String(i));
      e.refreshInspector?.(), e.render(), e.setStatus?.(i ? r("Look-At target selected") : r("Camera selected"));
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="show-wireframe"]'))
    s.addEventListener("change", (i) => {
      e.state.show_wireframe !== i.target.checked && e.checkpoint("Toggle wireframe"), e.state.show_wireframe = i.target.checked, Se(e.root, "show-wireframe", i.target, "checked"), e.scheduleSerialize(), e.webgl && (e.webgl.sceneKey = ""), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="show-vertices"]'))
    s.addEventListener("change", (i) => {
      e.state.show_vertices !== i.target.checked && e.checkpoint("Toggle vertices"), e.state.show_vertices = i.target.checked, Se(e.root, "show-vertices", i.target, "checked"), e.scheduleSerialize(), e.webgl && (e.webgl.sceneKey = ""), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="backface-culling"]'))
    s.addEventListener("change", (i) => {
      !!e.state.backface_culling !== i.target.checked && e.checkpoint("Toggle backface culling"), e.state.backface_culling = i.target.checked, Se(e.root, "backface-culling", i.target, "checked"), e.scheduleSerialize(), e.webgl && (e.webgl.sceneKey = ""), e.render(), e.setStatus(e.state.backface_culling ? r("Backface culling: On (Single-Sided)") : r("Backface culling: Off (Double-Sided)"));
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="set-near-preset"]'))
    s.addEventListener("click", (i) => {
      i.stopPropagation();
      const c = Number(s.dataset.near || 0.01);
      e.checkpoint("Set camera near clip"), e.camera.near = c, e.camera.far <= e.camera.near && (e.camera.far = e.camera.near + 100);
      const l = e.activeCameraTrack?.();
      if (l) {
        l.camera.near = c;
        const d = l.keyframes?.find((p) => p.frame === e.frame);
        d && d.camera && (d.camera.near = c);
      }
      for (const d of e.root.querySelectorAll('[data-role="camera-near"]')) d.value = String(c);
      e.scheduleSerialize(), e.render(), e.setStatus(r("Near clip set to {val}m").replace("{val}", String(c)));
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="burn-in"]'))
    s.addEventListener("change", (i) => {
      e.state.burn_in !== i.target.checked && e.checkpoint("Toggle burn-in"), e.state.burn_in = i.target.checked, Se(e.root, "burn-in", i.target, "checked"), e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="guides"]'))
    s.addEventListener("change", (i) => {
      e.state.guides !== i.target.checked && e.checkpoint("Toggle guides"), e.state.guides = i.target.checked, Se(e.root, "guides", i.target, "checked"), e.scheduleSerialize(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="safe-areas"]'))
    s.addEventListener("change", (i) => {
      e.state.safe_areas !== i.target.checked && e.checkpoint("Toggle safe areas"), e.state.safe_areas = i.target.checked, Se(e.root, "safe-areas", i.target, "checked"), e.scheduleSerialize(), e.renderCameraView(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="resolution-gate"]'))
    s.addEventListener("change", (i) => {
      e.state.resolution_gate !== i.target.checked && e.checkpoint("Toggle resolution gate"), e.state.resolution_gate = i.target.checked, Se(e.root, "resolution-gate", i.target, "checked"), e.scheduleSerialize(), e.renderCameraView(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="aspect-ratio"]'))
    s.addEventListener("change", (i) => {
      e.state.aspect_ratio !== i.target.value && e.checkpoint("Change aspect ratio"), e.state.aspect_ratio = i.target.value, Se(e.root, "aspect-ratio", i.target), e.scheduleSerialize(), e.renderCameraView(), e.render();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="viewport-bg-color"]')) {
    const i = (c) => {
      e.state.viewport_bg_color !== c.target.value && Xa(e, "viewport_bg_color", "Change background colour"), e.state.viewport_bg_color = c.target.value, Se(e.root, "viewport-bg-color", c.target), e.scheduleSerialize(), e.render();
    };
    s.addEventListener("input", i, { signal: a }), s.addEventListener("change", i, { signal: a });
  }
  for (const s of e.root.querySelectorAll('[data-act="upload-viewport-bg"]'))
    s.addEventListener("click", () => {
      e.closeMenus(), t('[data-role="viewport-bg-file"]')?.click();
    }, { signal: a });
  t('[data-role="viewport-bg-file"]')?.addEventListener("change", (s) => {
    e.loadViewportBgFile(s.target.files?.[0]), s.target.value = "";
  }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="upload-viewport-bg-seq"]'))
    s.addEventListener("click", () => {
      e.closeMenus(), t('[data-role="viewport-bg-seq-file"]')?.click();
    }, { signal: a });
  t('[data-role="viewport-bg-seq-file"]')?.addEventListener("change", (s) => {
    e.loadViewportBgSequence(Array.from(s.target.files || [])), s.target.value = "";
  }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="clear-viewport-bg"]'))
    s.addEventListener("click", () => {
      e.clearViewportBgImage(), e.closeMenus();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="object-material"]'))
    s.addEventListener("change", (i) => {
      const c = e.selectedObject();
      c && (c.material_mode !== i.target.value && e.checkpoint("Change object material"), c.material_mode = i.target.value, e.serialize(), e.render());
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-act="toggle-object-lock"]'))
    s.addEventListener("click", () => {
      const i = e.selectedObject?.();
      i && sr(e, i);
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="reconstruction-appearance"]'))
    s.addEventListener("change", (i) => {
      Qp(e, i.target.value);
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="object-color"]'))
    s.addEventListener("input", (i) => {
      const c = e.selectedObject();
      c && (c.color !== i.target.value && Xa(e, `object_color:${c.id}`, "Change object color"), c.color = i.target.value, e.scheduleSerialize(), e.render());
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="object-light-color"]'))
    s.addEventListener("input", (i) => {
      const c = e.selectedObject();
      c && (c.color !== i.target.value && Xa(e, `object_color:${c.id}`, "Change light color"), c.color = i.target.value, e.scheduleSerialize(), e.render());
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="object-light-role"]'))
    s.addEventListener("change", (i) => {
      const c = e.selectedObject?.();
      c && (c.light_role !== i.target.value && e.checkpoint("Change light role"), c.light_role = i.target.value, e.scheduleSerialize(), e.render());
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="reference-select"]'))
    s.addEventListener("change", (i) => {
      e.state.reference_index !== Number(i.target.value) && e.checkpoint("Change reference"), e.state.reference_index = Number(i.target.value), e.serialize(), e.loadSelectedReference();
    }, { signal: a });
  for (const s of e.root.querySelectorAll("[data-lens]"))
    s.addEventListener("click", () => {
      rl(e, Number(s.dataset.lens));
    }, { signal: a });
  for (const s of e.root.querySelectorAll("[data-blocking-scene]"))
    s.addEventListener("click", () => {
      Km(e, s.dataset.blockingScene), e.closeMenus();
    }, { signal: a });
  for (const s of e.root.querySelectorAll('[data-role="show-radar"]'))
    s.addEventListener("change", (i) => {
      e.state.show_radar !== i.target.checked && e.checkpoint("Toggle radar"), e.state.show_radar = i.target.checked, e.scheduleSerialize(), e.render(), e.setStatus(`Radar Mini-Map: ${i.target.checked ? "ON" : "OFF"}`);
    }, { signal: a });
}
const tf = 32, af = 0.025, of = 0.05, to = 1e-6, rf = ["top", "bottom", "front", "back", "left", "right"], nf = {
  top: "y",
  bottom: "y",
  front: "z",
  back: "z",
  left: "x",
  right: "x"
}, ao = { x: 0, y: 1, z: 2 };
function No(e, t, a) {
  return Math.max(t, Math.min(a, e));
}
function ir(e, t) {
  return Math.hypot(
    (t[0] || 0) - (e[0] || 0),
    (t[1] || 0) - (e[1] || 0),
    (t[2] || 0) - (e[2] || 0)
  );
}
function sf(e) {
  let t = 0;
  for (let a = 1; a < e.length; a++) t += ir(e[a - 1], e[a]);
  return t;
}
function qo(e) {
  const t = Math.max(0, Math.round(Number(e?.duration_frames) || 1) - 1), a = Array.isArray(e?.playback_range) ? e.playback_range : [0, t], o = No(Math.round(Number(a[0]) || 0), 0, t), n = No(Math.round(Number(a[1]) || t), 0, t);
  return o <= n ? [o, n] : [n, o];
}
function cf(e, t) {
  if (t <= 2) return [e[0], e.at(-1)].map((i) => [...i]);
  const a = [0];
  for (let i = 1; i < e.length; i++)
    a[i] = a[i - 1] + ir(e[i - 1], e[i]);
  const o = a.at(-1) || 0;
  if (o < to) return [];
  const n = [];
  let s = 1;
  for (let i = 0; i < t; i++) {
    const c = o * i / (t - 1);
    for (; s < a.length - 1 && a[s] < c; ) s += 1;
    const l = a[s - 1], d = a[s], p = No((c - l) / Math.max(to, d - l), 0, 1), f = e[s - 1], b = e[s];
    n.push([
      f[0] + (b[0] - f[0]) * p,
      f[1] + (b[1] - f[1]) * p,
      f[2] + (b[2] - f[2]) * p
    ]);
  }
  return n;
}
function es(e, t = [0, 0, -1]) {
  const a = Math.hypot(e?.[0] || 0, e?.[2] || 0);
  return a < to ? [...t] : [(e[0] || 0) / a, 0, (e[2] || 0) / a];
}
function ts(e, t) {
  const a = Math.hypot(e[0] || 0, e[1] || 0, e[2] || 0);
  return a < to ? [...t] : [e[0] / a, e[1] / a, e[2] / a];
}
function lf(e, t, a, o) {
  const n = e[Math.max(0, t - 1)], s = e[Math.min(e.length - 1, t + 1)], i = [s[0] - n[0], s[1] - n[1], s[2] - n[2]];
  return o === "y" ? es(i, a) : ts(i, a);
}
function df(e, t, a, o) {
  if (o === "y") {
    const s = Math.max(
      0.25,
      Math.hypot(a[0], a[2]) || Math.hypot(...a) || 1
    );
    return [
      e[0] + t[0] * s,
      e[1] + (a[1] || 0),
      e[2] + t[2] * s
    ];
  }
  const n = Math.max(0.25, Math.hypot(...a) || 1);
  return [
    e[0] + t[0] * n,
    e[1] + t[1] * n,
    e[2] + t[2] * n
  ];
}
function mf(e) {
  const [t, a] = e.range, o = a - t;
  if (o < 1) return [];
  const n = e.seedPoint ? [e.seedPoint, ...e.points] : e.points;
  if (n.length < 2) return [];
  const s = Math.min(tf, n.length, o + 1);
  if (s < 2) return [];
  const i = cf(n, s);
  if (i.length < 2) return [];
  const c = e.sourceCamera, l = [
    c.target[0] - c.position[0],
    c.target[1] - c.position[1],
    c.target[2] - c.position[2]
  ], d = e.planeAxis === "y" ? es(l) : ts(l, [0, 0, -1]), p = e.seedPoint ? 1 : 0, f = [];
  for (let m = p; m < i.length; m++) {
    const h = i[m], v = lf(i, m, d, e.planeAxis), u = me(c);
    u.position = [...h], u.target = df(h, v, l, e.planeAxis), f.push({
      frame: Math.round(t + o * m / (i.length - 1)),
      camera: u,
      interpolation: "smooth"
    });
  }
  const b = f.filter((m, h, v) => h === 0 || m.frame > v[h - 1].frame);
  return b.length < 3 ? b : Qo(b, b.map((m) => m.frame), "camera");
}
function pf(e) {
  const t = new Set((e.cameras || []).map((o) => o.name));
  let a = 1;
  for (; t.has(`Drawn Camera ${a}`); ) a += 1;
  return `Drawn Camera ${a}`;
}
function as(e, t = e.cameraPathDraw) {
  const a = t?.pointerId;
  if (a != null)
    try {
      e.interactionElement?.hasPointerCapture?.(a) && e.interactionElement.releasePointerCapture(a);
    } catch {
    }
}
function Pt(e) {
  const t = e.cameraPathDraw, a = !!t?.active, o = a && t.mode === "extend";
  for (const s of e.root?.querySelectorAll?.('[data-act="draw-camera-path"]') || [])
    s.classList.toggle("active", a && !o), s.setAttribute("aria-pressed", String(a && !o));
  for (const s of e.root?.querySelectorAll?.('[data-act="draw-camera-path-extend"]') || [])
    s.classList.toggle("active", o), s.setAttribute("aria-pressed", String(o));
  const n = e.interactionElement;
  n?.style && (a ? (n.dataset.cameraPathDraw = "true", n.style.cursor = "crosshair") : n.dataset?.cameraPathDraw && (delete n.dataset.cameraPathDraw, n.style.cursor = ""));
}
function Jr(e, t = {}) {
  if (e.cameraPathDraw?.active) return !0;
  const a = t.mode === "extend" ? "extend" : "new", o = e.activeCameraTrack?.(), n = me(e.camera || o?.camera);
  if (!n?.position || !n?.target) return !1;
  let s = null, i = null, c, l = null, d = null;
  if (a === "extend") {
    const b = o?.keyframes;
    if (!o || !Array.isArray(b) || b.length < 1)
      return e.setStatus?.(r("Draw Camera Path: the active camera has no path to continue")), !1;
    e.state.view_mode === "camera" && e.setViewMode?.("top");
    const m = b[b.length - 1];
    s = [...m.camera.position], i = o.id;
    const h = Math.max(0, Math.round(Number(e.state.duration_frames) || 1) - 1), [, v] = qo(e.state), u = b.length > 1 ? b[b.length - 1].frame - b[0].frame : 24;
    let w = Math.max(v, m.frame + Math.max(6, Math.min(u, 240)));
    w <= m.frame && (w = m.frame + 24), w > h && (l = w + 1), w > v && (d = w), c = [m.frame, w];
  } else
    rf.includes(e.state.view_mode) || e.setViewMode?.("top"), c = qo(e.state);
  const p = nf[e.state.view_mode] ?? null, f = s ? [...s] : [...n.position];
  return e.cameraPathDraw = {
    active: !0,
    drawing: !1,
    pointerId: null,
    mode: a,
    appendTrackId: i,
    planeAxis: p,
    anchor: f,
    seedPoint: s,
    range: c,
    wantDuration: l,
    wantRangeEnd: d,
    sourceCamera: n,
    points: []
  }, Pt(e), e.setStatus?.(a === "extend" ? r("Continue Camera Path: LMB draw from the last key · RMB or Esc cancel") : r("Draw Camera Path: LMB draw · RMB or Esc cancel")), e.render?.(), !0;
}
function cr(e, t) {
  const a = e.cameraPathDraw;
  if (!a?.active || !Array.isArray(t) || t.length < 3) return !1;
  const o = [Number(t[0]), Number(t[1]), Number(t[2])];
  if (!o.every(Number.isFinite)) return !1;
  a.planeAxis && (o[ao[a.planeAxis]] = a.anchor[ao[a.planeAxis]]);
  const n = a.points.at(-1);
  return n && ir(n, o) < af ? !1 : (a.points.push(o), !0);
}
function Re(e) {
  const t = e.cameraPathDraw;
  return t?.active ? (as(e, t), e.cameraPathDraw = null, Pt(e), e.setStatus?.(r("Draw Camera Path cancelled")), e.render?.(), !0) : !1;
}
function ff(e) {
  const t = e.cameraPathDraw;
  if (!t?.active) return null;
  as(e, t);
  const a = t.seedPoint ? [t.seedPoint, ...t.points] : t.points;
  if (a.length < 2 || sf(a) < of || t.range[1] <= t.range[0])
    return Re(e), e.setStatus?.(r("Camera path needs at least two distinct points")), null;
  const o = mf(t);
  if (o.length < (t.mode === "extend" ? 1 : 2))
    return Re(e), null;
  if (t.mode === "extend") {
    const c = e.state.cameras.find((p) => p.id === t.appendTrackId);
    if (!c)
      return Re(e), null;
    e.checkpoint?.("Extend camera path"), t.wantDuration && (e.state.duration_frames = Math.max(Number(e.state.duration_frames) || 0, t.wantDuration)), t.wantRangeEnd != null && Array.isArray(e.state.playback_range) && (e.state.playback_range = [e.state.playback_range[0], Math.max(e.state.playback_range[1], t.wantRangeEnd)]);
    const l = new Map((c.keyframes || []).map((p) => [p.frame, p]));
    for (const p of o) l.set(p.frame, p);
    const d = [...l.values()].sort((p, f) => p.frame - f.frame);
    return c.keyframes = d, c.id === e.state.active_camera_id && (e.state.keyframes = d), e.cameraPreviewSignature = "", e.cameraPathDraw = null, Pt(e), e.activateCamera?.(c.id), e.setFrame?.(o[0].frame), e.serialize?.(), e.refreshKeys?.(), e.render?.(), e.setStatus?.(r("Camera path extended")), c.id;
  }
  e.checkpoint?.("Draw camera path");
  const n = nl(e.state), s = e.state.cameras.length, i = {
    id: n,
    name: pf(e.state),
    color: Tr[s % Tr.length],
    camera: me(o[0].camera),
    keyframes: o,
    target_object_id: null,
    target_offset: [0, 0, 0]
  };
  return e.state.cameras.push(i), e.cameraPreviewSignature = "", e.cameraPathDraw = null, Pt(e), e.activateCamera?.(n), e.setFrame?.(t.range[0]), e.setStatus?.(r("Camera path created")), n;
}
function oo(e) {
  e.preventDefault?.(), e.stopPropagation?.(), e.stopImmediatePropagation?.();
}
function hf(e, t) {
  const a = e.interactionElement.getBoundingClientRect();
  return [
    (t.clientX - a.left) * e.canvas.width / Math.max(1, a.width),
    (t.clientY - a.top) * e.canvas.height / Math.max(1, a.height)
  ];
}
function lr(e, t) {
  const a = e.cameraPathDraw, o = e.viewportCamera?.();
  if (!a || !o) return null;
  const n = Ui(
    hf(e, t),
    o,
    a.anchor,
    e.canvas.width,
    e.canvas.height
  );
  return n?.every(Number.isFinite) ? (a.planeAxis && (n[ao[a.planeAxis]] = a.anchor[ao[a.planeAxis]]), n) : null;
}
function uf(e, t) {
  const a = e.cameraPathDraw;
  return a?.active ? t.button === 2 && !t.altKey ? (oo(t), e.cameraPathSuppressContextMenuUntil = Date.now() + 1e3, Re(e), !0) : t.button !== 0 || t.altKey || t.ctrlKey || t.metaKey || t.shiftKey ? !1 : (oo(t), e.closeMenus?.(), e.interactionElement.focus?.({ preventScroll: !0 }), e.interactionElement.setPointerCapture?.(t.pointerId), a.drawing = !0, a.pointerId = t.pointerId, a.points = [], cr(e, lr(e, t)), Pt(e), e.requestRender?.("camera-path-draw"), !0) : !1;
}
function bf(e, t) {
  const a = e.cameraPathDraw;
  return !a?.active || !a.drawing || a.pointerId !== t.pointerId ? !1 : (oo(t), cr(e, lr(e, t)) && e.requestRender?.("camera-path-draw"), !0);
}
function gf(e, t) {
  const a = e.cameraPathDraw;
  return !a?.active || !a.drawing || a.pointerId !== t.pointerId ? !1 : (oo(t), t.type === "pointercancel" || t.type === "lostpointercapture" ? (Re(e), !0) : (cr(e, lr(e, t)), a.drawing = !1, ff(e), !0));
}
function vf(e) {
  const t = e.cameraPathDraw;
  if (!t?.active || e.recording) return;
  const a = e.viewportCamera?.();
  if (!a || !e.ctx) return;
  const o = t.seedPoint && t.points[0] !== t.seedPoint ? [t.seedPoint, ...t.points] : t.points;
  if (!o.length) return;
  const n = o.map((c) => Ne(c, a, e.canvas.width, e.canvas.height)).filter((c) => c && Number.isFinite(c[0]) && Number.isFinite(c[1]));
  if (!n.length) return;
  const s = globalThis.getComputedStyle?.(e.root)?.getPropertyValue("--oc-accent")?.trim() || "#8b7de3", i = e.ctx;
  i.save(), i.strokeStyle = s, i.fillStyle = s, i.lineWidth = 2, i.setLineDash([7, 5]), i.beginPath(), i.moveTo(n[0][0], n[0][1]);
  for (const c of n.slice(1)) i.lineTo(c[0], c[1]);
  i.stroke(), i.setLineDash([]);
  for (const c of [n[0], n.at(-1)])
    i.beginPath(), i.arc(c[0], c[1], 4, 0, Math.PI * 2), i.fill();
  i.restore();
}
function yf(e, t) {
  for (const a of e.root.querySelectorAll('[data-act="draw-camera-path"]'))
    a.addEventListener("click", () => {
      e.cameraPathDraw?.active ? Re(e) : Jr(e);
    }, { signal: t });
  for (const a of e.root.querySelectorAll('[data-act="draw-camera-path-extend"]'))
    a.addEventListener("click", () => {
      e.cameraPathDraw?.active ? Re(e) : Jr(e, { mode: "extend" });
    }, { signal: t });
  for (const a of e.root.querySelectorAll('[data-act="camera-path-presets"]'))
    a.addEventListener("click", () => e.openCameraPathPresetPicker(), { signal: t });
  e.root.addEventListener("contextmenu", (a) => {
    !(Date.now() <= Number(e.cameraPathSuppressContextMenuUntil || 0)) && !e.cameraPathDraw?.active || (a.preventDefault(), a.stopPropagation(), a.stopImmediatePropagation?.(), e.cameraPathSuppressContextMenuUntil = 0, e.cameraPathDraw?.active && Re(e));
  }, { capture: !0, signal: t });
}
const Ja = "/majoor/omnicam/scenes";
function os(e) {
  return e.sceneName || e.state?.metadata?.scene_name || "";
}
function Qa(e, t, a) {
  const o = e.api || (typeof window < "u" ? window.app?.api : null);
  if (!o?.fetchApi) throw new Error("ComfyUI API is unavailable");
  return o.fetchApi(t, a);
}
function dr(e, t, { name: a = "", status: o } = {}) {
  const n = t && typeof t == "object" ? t : Cn(), s = { ...n, metadata: { ...n.metadata || {}, scene_name: a || "" } };
  e.stateWidget && (e.stateWidget.value = JSON.stringify(s)), e.widthWidget && s.width != null && (e.widthWidget.value = s.width), e.heightWidget && s.height != null && (e.heightWidget.value = s.height), e.fpsWidget && s.fps != null && (e.fpsWidget.value = s.fps), e.durationWidget && s.fps && s.duration_frames != null && (e.durationWidget.value = s.duration_frames / s.fps), e.modeWidget && s.render_mode != null && (e.modeWidget.value = Gi(s.render_mode)), e.cardWidget && (e.cardWidget.value = s.card_asset || ""), e.restoreFromWidgets(), e.sceneName = a || "", e.state && (e.state.metadata = { ...e.state.metadata, scene_name: e.sceneName }), e.serialize?.(), e.sceneBaseline = e.stateWidget?.value ?? JSON.stringify(s), e.refreshCameraPreviews?.(), e.syncUpstreamInputs?.(), e.setStatus?.(o || r("Scene loaded"));
}
async function xf(e) {
  await xt(e, r("New Scene"), r("Start a new scene? Unsaved changes will be lost.")) && dr(e, Cn(), { name: "", status: r("New scene") });
}
async function wf(e) {
  if (!e.sceneBaseline) {
    e.setStatus?.(r("Nothing to revert to"));
    return;
  }
  if (!await xt(
    e,
    r("Reset Scene"),
    r("Revert to the last saved or opened scene? Unsaved changes will be lost.")
  )) return;
  let a;
  try {
    a = JSON.parse(e.sceneBaseline);
  } catch {
    e.setStatus?.(r("The saved scene could not be read"));
    return;
  }
  const o = a?.metadata?.scene_name || os(e);
  dr(e, a, { name: o, status: r("Scene reset to last save") });
}
async function kf(e) {
  const t = os(e) || r("Untitled"), a = await zt(e, r("Save Scene"), r("Scene name"), t);
  if (a == null) return;
  const o = String(a).trim();
  if (!o) {
    e.setStatus?.(r("The scene name cannot be empty"));
    return;
  }
  e.serialize?.();
  let n;
  try {
    n = JSON.parse(e.stateWidget?.value || "null") || e.state;
  } catch {
    n = e.state;
  }
  const s = JSON.parse(JSON.stringify(n));
  e.setStatus?.(r("Saving scene…"));
  try {
    const i = await Qa(e, Ja, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: o, state: s })
    });
    if (!i.ok) throw new Error(await i.text());
    const c = await i.json();
    e.sceneName = c.name || o, e.state && (e.state.metadata = { ...e.state.metadata, scene_name: e.sceneName }), s.metadata = { ...s.metadata || {}, scene_name: e.sceneName }, e.sceneBaseline = JSON.stringify(s), e.setStatus?.(r("Scene saved: {name}").replace("{name}", e.sceneName));
  } catch (i) {
    console.error("[OmniCam] scene save failed", i), e.setStatus?.(r("Scene save failed: {error}").replace("{error}", String(i?.message || i).slice(0, 120)));
  }
}
async function Sf(e) {
  let t;
  try {
    const n = await Qa(e, Ja);
    if (!n.ok) throw new Error(await n.text());
    t = (await n.json()).scenes || [];
  } catch (n) {
    console.error("[OmniCam] scene list failed", n), e.setStatus?.(r("The scenes could not be listed: {error}").replace("{error}", String(n?.message || n).slice(0, 120)));
    return;
  }
  if (!t.length) {
    e.setStatus?.(r("No saved scenes yet"));
    return;
  }
  const a = await Pn({
    title: r("Open Scene"),
    owner: e,
    items: t.map((n) => ({
      id: n.slug,
      label: n.name || n.slug,
      sublabel: jf(n.modified)
    })),
    onDelete: async (n) => {
      const s = await Qa(e, `${Ja}/${encodeURIComponent(n)}`, { method: "DELETE" });
      if (!s.ok) throw new Error(await s.text());
    }
  });
  if (!(!a || !await xt(e, r("Open Scene"), r("Open this scene? Unsaved changes will be lost."))))
    try {
      const n = await Qa(e, `${Ja}/${encodeURIComponent(a)}`);
      if (!n.ok) throw new Error(await n.text());
      const s = await n.json();
      dr(e, s.state, {
        name: s.name || a,
        status: r("Scene opened: {name}").replace("{name}", s.name || a)
      });
    } catch (n) {
      console.error("[OmniCam] scene open failed", n), e.setStatus?.(r("Scene open failed: {error}").replace("{error}", String(n?.message || n).slice(0, 120)));
    }
}
function jf(e) {
  if (!Number.isFinite(e)) return "";
  try {
    return new Date(e * 1e3).toLocaleString();
  } catch {
    return "";
  }
}
function Ya(e, t, a, o) {
  for (const n of a)
    n.addEventListener("click", () => {
      e.closeMenus?.(), Promise.resolve(o()).catch((s) => {
        console.error("[OmniCam] scene action failed", s), e.setStatus?.(String(s?.message || s).slice(0, 160));
      });
    }, { signal: t });
}
function Cf(e, t) {
  Ya(e, t, e.root.querySelectorAll('[data-act="scene-new"]'), () => xf(e)), Ya(e, t, e.root.querySelectorAll('[data-act="scene-open"]'), () => Sf(e)), Ya(e, t, e.root.querySelectorAll('[data-act="scene-save"]'), () => kf(e)), Ya(e, t, e.root.querySelectorAll('[data-act="scene-reset"]'), () => wf(e));
}
const $f = 11, _f = 3, ft = 16, Ef = 30, Bo = "#e6e8ec", Mf = "#9aa1ac";
function Tf({ durationFrames: e, keyframes: t = [], cuts: a = [], limit: o = $f }) {
  const n = Math.max(0, Math.round(e) - 1), s = [0, n, ...t.map((c) => c.frame), ...a.map((c) => c.start)].map(Math.round).filter((c) => c >= 0 && c <= n), i = [...new Set(s)].sort((c, l) => c - l);
  return i.length <= o ? i : Array.from({ length: o }, (c, l) => i[Math.round(l * (i.length - 1) / (o - 1))]);
}
function Af(e, t, a) {
  const o = e + 1, n = Math.min(_f, o), s = Math.ceil(o / n), i = [t + ft, a + Ef + ft];
  return {
    width: ft + n * i[0],
    height: ft + s * i[1],
    cells: Array.from({ length: o }, (c, l) => ({
      x: ft + l % n * i[0],
      y: ft + Math.floor(l / n) * i[1]
    }))
  };
}
function Pf(e, t, a) {
  const { position: o, size: n, rotation: s } = lo(e, t, a), i = (s?.[1] || 0) * Math.PI / 180, [c, l] = [Math.cos(i), Math.sin(i)];
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([d, p]) => {
    const f = d * Math.abs(n[0]) / 2, b = p * Math.abs(n[2]) / 2;
    return [o[0] + f * c + b * l, o[2] - f * l + b * c];
  });
}
function If(e, t, a, o = 28) {
  const n = e.map((f) => f[0]), s = e.map((f) => f[1]), [i, c, l, d] = [Math.min(...n), Math.max(...n), Math.min(...s), Math.max(...s)], p = Math.min(
    (t - 2 * o) / Math.max(1, c - i),
    (a - 2 * o) / Math.max(1, d - l)
  );
  return ([f, b]) => [
    t / 2 + (f - (i + c) / 2) * p,
    a / 2 + (b - (l + d) / 2) * p
  ];
}
function zf(e, { objects: t, stills: a, path: o, width: n, height: s }) {
  const i = t.filter((m) => m.enabled !== !1 && !["null", "ground", "sun_light", "point_light", "spot_light"].includes(m.type)), c = a[0]?.frame || 0, l = i.map((m) => ({ object: m, corners: Pf(t, m, c) })), d = (m) => [m[0], m[2]], p = a.map((m) => d(m.camera.position)), f = If([...p, ...o.map(d), ...l.flatMap((m) => m.corners), [0, 0]], n, s), b = (m) => m.forEach((h, v) => {
    const [u, w] = f(h);
    v ? e.lineTo(u, w) : e.moveTo(u, w);
  });
  e.save(), e.fillStyle = "#1b1e24", e.fillRect(0, 0, n, s), e.lineWidth = 1.5, e.font = "12px system-ui, sans-serif", e.textAlign = "center", e.textBaseline = "middle";
  for (const { object: m, corners: h } of l) {
    e.beginPath(), b(h), e.closePath(), e.fillStyle = "#3a404b", e.strokeStyle = Mf, e.fill(), e.stroke();
    const [v, u] = f(d(lo(t, m, c).position));
    e.fillStyle = Bo, e.fillText(String(m.name || m.id).slice(0, 18), v, u);
  }
  e.strokeStyle = "#4aa3ef", e.beginPath(), b(o.map(d)), e.stroke(), a.forEach((m, h) => {
    const [v, u] = f(p[h]), [w, g] = f(d(m.camera.target)), x = Math.max(1, Math.hypot(w - v, g - u));
    e.beginPath(), e.moveTo(v, u), e.lineTo(v + (w - v) / x * 24, u + (g - u) / x * 24), e.stroke(), e.beginPath(), e.arc(v, u, 9, 0, Math.PI * 2), e.fillStyle = "#4aa3ef", e.fill(), e.fillStyle = "#0d1117", e.fillText(String(h + 1), v, u);
  }), e.restore();
}
function Ff(e, { layout: t, stills: a, objects: o, path: n, cellWidth: s, cellHeight: i, planLabel: c }) {
  e.fillStyle = "#101216", e.fillRect(0, 0, t.width, t.height), e.font = "14px system-ui, sans-serif", e.textBaseline = "top", a.forEach((p, f) => {
    const { x: b, y: m } = t.cells[f];
    e.drawImage(p.image, b, m, s, i), e.fillStyle = Bo, e.fillText(`${f + 1}  ${p.caption}`, b, m + i + 8);
  });
  const { x: l, y: d } = t.cells[a.length];
  e.save(), e.translate(l, d), zf(e, { objects: o, stills: a, path: n, width: s, height: i }), e.restore(), e.fillStyle = Bo, e.fillText(c, l, d + i + 8);
}
function mr(e, { inline: t = !1 } = {}) {
  const a = { width: e.canvas.width, height: e.canvas.height }, o = e.state.playblast_resolution || "output", n = t && o === "viewport" ? "output" : o;
  if (n === "viewport") return a;
  const s = n === "half" ? 0.5 : n === "double" ? 2 : 1, i = Math.max(16, Math.round(Number(e.state.width) || a.width)), c = Math.max(16, Math.round(Number(e.state.height) || a.height)), d = Math.min(s, 3840 / Math.max(i * s, c * s)), p = (f) => Math.max(2, Math.round(f * d / 2) * 2);
  return { width: p(i), height: p(c) };
}
const Co = 480, Qr = 48;
async function pr(e, t) {
  e.stopPlay(), $n(e);
  const a = e.frame, o = [e.canvas.width, e.canvas.height], n = mr(e, { inline: !0 });
  e.recording = !0, e.root.classList.add("recording");
  try {
    e.canvas.width = n.width, e.canvas.height = n.height, await _n(e, () => e.waitForMediaFrame());
    const s = [];
    for (const i of t) {
      e.setFrame(i, !0), await e.waitForMediaFrame(), await new Promise((l) => requestAnimationFrame(l)), e.render();
      const c = document.createElement("canvas");
      c.width = n.width, c.height = n.height, c.getContext("2d").drawImage(e.canvas, 0, 0), s.push({ frame: i, image: c, camera: e.viewportCamera() });
    }
    return s;
  } finally {
    e.recording = !1, e.root.classList.remove("recording"), [e.canvas.width, e.canvas.height] = o, e.resizeCanvas?.(), e.setFrame(a);
  }
}
function rs(e) {
  return new Promise((t, a) => {
    e.toBlob((o) => o ? t(o) : a(new Error("PNG encoding failed")), "image/png");
  });
}
async function Lf(e, t, a) {
  const o = new FormData();
  o.append("image", await rs(t), a), o.append("type", "input");
  const n = await e.fetchApi("/upload/image", { method: "POST", body: o });
  if (!n.ok) throw new Error(`HTTP ${n.status}`);
  return (await n.json()).name;
}
function Of(e, t) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(e), a.download = t, a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
}
async function Kf(e) {
  const t = e.state.duration_frames - 1, a = await pr(e, t > 0 ? [0, t] : [0]), o = [];
  for (const [n, s] of a.entries())
    o.push(await Lf(e.api, s.image, n ? "omnicam_last_frame.png" : "omnicam_first_frame.png"));
  return e.setStatus(r("Saved to the ComfyUI input folder: {value1}", { value1: o.join(", ") })), o;
}
async function ns(e) {
  const t = e.state.playblast_camera_id === Xo, a = e.activeCameraTrack(), o = Tf({
    durationFrames: e.state.duration_frames,
    keyframes: t ? [] : a.keyframes,
    cuts: t ? co(e.state) : []
  }), n = await pr(e, o);
  for (const d of n)
    d.caption = `F${d.frame} · ${(d.frame / e.state.fps).toFixed(2)} s · ${Math.round(sl(d.camera.fov))} mm`;
  const s = t ? n.map((d) => d.camera.position) : Df(e, a), i = Math.round(Co * n[0].image.height / n[0].image.width), c = Af(n.length, Co, i), l = document.createElement("canvas");
  return l.width = c.width, l.height = c.height, Ff(l.getContext("2d"), {
    layout: c,
    stills: n,
    path: s,
    objects: e.state.objects,
    cellWidth: Co,
    cellHeight: i,
    planLabel: r("Top-down plan")
  }), { sheet: l, stills: n };
}
function Df(e, t) {
  const a = Math.max(1, e.state.duration_frames - 1);
  return Array.from({ length: Qr }, (o, n) => _e(t, n * a / (Qr - 1), e.state.objects).position);
}
async function Rf(e) {
  const { sheet: t, stills: a } = await ns(e);
  Of(await rs(t), "omnicam_storyboard.png"), e.setStatus(r("Storyboard ready: {value1} stills", { value1: a.length }));
}
function Nf(e, t) {
  for (const a of e.root.querySelectorAll("[data-shot]"))
    a.addEventListener("click", () => {
      const o = Oc(e, a.dataset.shot);
      e.closeMenus(), o.error === "locked" ? e.setStatus(r("{value1} is locked", { value1: o.name })) : o.error ? e.setStatus(r("Add or select an object to frame first")) : e.setStatus(r("{shot} on {name}", { shot: a.textContent.trim(), name: o.subject.name || o.subject.id }));
    }, { signal: t });
  for (const [a, o] of [['[data-act="storyboard"]', Rf], ['[data-act="first-last-frames"]', Kf]])
    for (const n of e.root.querySelectorAll(a))
      n.addEventListener("click", async () => {
        if (e.closeMenus(), !e.recording)
          try {
            e.setStatus(r("Rendering stills…")), await o(e);
          } catch (s) {
            console.error("[OmniCam] still export failed", s), e.setStatus(r("Still export failed: {value1}", { value1: s.message || s }));
          }
      }, { signal: t });
}
const qf = ["world_point", "object_point", "camera_field"], en = 40;
function Bf(e) {
  return (e.keys || []).map((t) => ({ x: t.x, y: t.y, t: t.time_seconds }));
}
function Wf(e, t, a) {
  const o = Math.max(1, Number(e.fps) || 24), n = e.width || 1280, s = e.height || 720, i = [];
  for (let c = 0; c <= en; c += 1) {
    const l = a * c / en, d = Yo(e, t.source, l * o, n, s);
    d && i.push({ x: d.x, y: d.y, t: l });
  }
  return i;
}
function Vf(e, t) {
  if (!e.length) return null;
  if (t <= e[0].t) return e[0];
  if (t >= e[e.length - 1].t) return e[e.length - 1];
  for (let a = 1; a < e.length; a += 1)
    if (e[a].t >= t) {
      const o = e[a - 1], n = e[a], s = (t - o.t) / Math.max(1e-6, n.t - o.t);
      return { x: o.x + (n.x - o.x) * s, y: o.y + (n.y - o.y) * s };
    }
  return e[e.length - 1];
}
function ss(e, t, a) {
  const o = t / Math.max(1, a), n = e.width / Math.max(1, e.height);
  let s = e.width, i = e.height;
  return n > o ? s = i * o : i = s / o, { x: (e.width - s) / 2, y: (e.height - i) / 2, w: s, h: i };
}
function Hf(e) {
  const t = e.root.querySelector('[data-role="motion-preview"]');
  if (!t || t.closest("[data-tab-panel]")?.hidden) return;
  const o = t.getBoundingClientRect();
  if (!o.width || !o.height) return;
  const n = Math.min(2, window.devicePixelRatio || 1), s = Math.round(o.width * n), i = Math.round(o.height * n);
  t.width !== s && (t.width = s), t.height !== i && (t.height = i);
  const c = t.getContext("2d");
  if (!c) return;
  const l = ss(t, e.state.width || 1280, e.state.height || 720), d = (u) => l.x + u * l.w, p = (u) => l.y + u * l.h;
  c.save(), c.clearRect(0, 0, t.width, t.height), c.fillStyle = "#0b0b0f", c.fillRect(0, 0, t.width, t.height), c.fillStyle = "#0f0f14", c.fillRect(l.x, l.y, l.w, l.h), c.strokeStyle = "rgba(255,255,255,0.06)", c.lineWidth = 1;
  for (let u = 1; u < 3; u += 1)
    c.beginPath(), c.moveTo(d(u / 3), l.y), c.lineTo(d(u / 3), l.y + l.h), c.stroke(), c.beginPath(), c.moveTo(l.x, p(u / 3)), c.lineTo(l.x + l.w, p(u / 3)), c.stroke();
  const f = Math.max(1, Number(e.state.fps) || 24), b = Math.max(1 / f, (e.state.duration_frames || 120) / f), m = (e.frame || 0) / f;
  let h = 0;
  for (const u of e.state.motion_layers || []) {
    if (u.enabled === !1) continue;
    const w = qf.includes(u.source_kind), g = w ? Wf(e.state, u, b) : Bf(u);
    if (!g.length) continue;
    h += 1;
    const x = u.id === e.state.selected_motion_layer_id;
    if (c.strokeStyle = x ? "#ffcc4d" : "rgba(65,217,197,0.6)", c.lineWidth = (x ? 2.4 : 1.5) * n, c.beginPath(), g.forEach((_, C) => {
      const T = d(_.x), M = p(_.y);
      C ? c.lineTo(T, M) : c.moveTo(T, M);
    }), c.stroke(), !w) {
      c.fillStyle = x ? "#ffcc4d" : "#41d9c5";
      for (const _ of g)
        c.beginPath(), c.arc(d(_.x), p(_.y), (x ? 3.4 : 2.4) * n, 0, Math.PI * 2), c.fill();
    }
    const y = Vf(g, m);
    y && (c.fillStyle = x ? "#ffcc4d" : "#41d9c5", c.strokeStyle = "#fff", c.lineWidth = 1.4 * n, c.beginPath(), c.arc(d(y.x), p(y.y), 4.4 * n, 0, Math.PI * 2), c.fill(), c.stroke());
  }
  c.strokeStyle = "rgba(255,255,255,0.16)", c.lineWidth = 1, c.strokeRect(l.x + 0.5, l.y + 0.5, l.w - 1, l.h - 1), c.restore();
  const v = e.root.querySelector('[data-role="motion-preview-empty"]');
  v && (v.hidden = h > 0);
}
function Uf(e, t) {
  const a = e.root.querySelector('[data-role="motion-preview"]');
  a && a.addEventListener("click", (o) => {
    const n = a.getBoundingClientRect();
    if (!n.width || !n.height) return;
    const s = ss(a, e.state.width || 1280, e.state.height || 720), i = a.width / n.width, c = {
      x: ((o.clientX - n.left) * i - s.x) / Math.max(1, s.w),
      y: ((o.clientY - n.top) * i - s.y) / Math.max(1, s.h)
    }, l = Xi(e.state.motion_layers, c, 0.09);
    l && (e.state.selected_motion_layer_id = l.id, e.render());
  }, { signal: t });
}
function Se(e, t, a, o = "value") {
  for (const n of e.querySelectorAll(`[data-role="${t}"]`))
    n !== a && (n[o] = a[o]);
}
function Gf(e) {
  e.abortController = new AbortController();
  const t = e.abortController.signal, a = (o) => e.root.querySelector(o);
  Yi(e, t), Zi(e, t), Uf(e, t), pp(e, a, t), ef(e, a, t), Ml(e, t), yf(e, t), Cf(e, t), Nf(e, t), np(e, a, t), Hp(e, t);
}
function Xf(e, t) {
  return Object.defineProperty(e, "omnicamMetrics", { value: Object.freeze({ ...t }), enumerable: !0 }), e;
}
function Yf(e, t) {
  const a = t?.omnicamMetrics || {}, o = Number(a.fps) || Number(e.state.fps), n = Number(a.requestedFrames) || Number(e.state.duration_frames), s = Number(a.width) || Number(e.canvas.width), i = Number(a.height) || Number(e.canvas.height), c = e.state.playblast_camera_id === Xo ? co(e.state).map((l) => ({ camera_id: l.camera_id, start_frame: l.start, end_frame: l.end })) : [];
  return {
    format: "majoor.omnicam.playblast.v1",
    encoder: String(a.encoder || "unknown"),
    mime_type: String(t?.type || "video/webm"),
    fps: o,
    frame_count: n,
    duration_seconds: n / o,
    width: s,
    height: i,
    aspect_ratio: s / i,
    clean_capture: !0,
    drift_ms: Number(a.driftMs) || 0,
    cuts: c,
    // What Monitor compares its own live recompute against to warn when the
    // edit has moved on since this file was recorded. Computed from `ui.state`
    // as it stands right now -- recording holds the panel locked, so this is
    // the state that produced the pixels above.
    motion_scene_fingerprint: Ji(e.state),
    // The material/lighting recipe these pixels were actually recorded with
    // (Guide Capture Style, decoupled from Viewport Shading / render_mode).
    // "auto" is stored as-is: Monitor is the one place "auto" resolution is
    // actually specified (the compiled prompt's semantics), not the Director.
    guide_style: e.state.guide_capture_style
  };
}
function Zf(e, t) {
  const a = Yf(e, t);
  return e.state.metadata = { ...e.state.metadata || {}, playblast: a }, a;
}
let $o = null, _o = null;
function Je(e, t) {
  if (!e || !t) return !1;
  const a = Number(t.videoWidth || t.naturalWidth || t.width) || 0, o = Number(t.videoHeight || t.naturalHeight || t.height) || 0;
  if (!a || !o) return !1;
  const n = a / o, s = Number(e.size?.[1]) || 3, i = Math.round(s * n * 1e3) / 1e3, c = Number(e.size?.[0]) || 2;
  return Math.abs(c - i) > 1e-3 ? (e.size = [i, s, Number(e.size?.[2]) || 0.01], !0) : !1;
}
function Jf(e = 512, t = 768) {
  if (typeof document > "u" || !document.createElement)
    return null;
  const a = document.createElement("canvas");
  a.width = e, a.height = t;
  const o = a.getContext("2d");
  if (!o) return a;
  const n = (A, P, S, E, K) => {
    typeof o.roundRect == "function" ? (o.beginPath(), o.roundRect(A, P, S, E, K)) : (o.beginPath(), o.moveTo(A + K, P), o.lineTo(A + S - K, P), o.quadraticCurveTo(A + S, P, A + S, P + K), o.lineTo(A + S, P + E - K), o.quadraticCurveTo(A + S, P + E, A + S - K, P + E), o.lineTo(A + K, P + E), o.quadraticCurveTo(A, P + E, A, P + E - K), o.lineTo(A, P + K), o.quadraticCurveTo(A, P, A + K, P), o.closePath());
  }, s = o.createLinearGradient(0, 0, e, t);
  s.addColorStop(0, "#0b0f17"), s.addColorStop(0.5, "#141b27"), s.addColorStop(1, "#0a0e16"), o.fillStyle = s, o.fillRect(0, 0, e, t);
  const i = e / 2, c = t * 0.42, l = o.createRadialGradient(i, c, 20, i, c, e * 0.65);
  l.addColorStop(0, "rgba(56, 189, 248, 0.16)"), l.addColorStop(0.45, "rgba(30, 41, 59, 0.35)"), l.addColorStop(1, "rgba(10, 14, 22, 0)"), o.fillStyle = l, o.fillRect(0, 0, e, t), o.save(), o.strokeStyle = "rgba(148, 163, 184, 0.07)", o.lineWidth = 1;
  const d = 32;
  for (let A = d; A < e; A += d)
    o.beginPath(), o.moveTo(A, 0), o.lineTo(A, t), o.stroke();
  for (let A = d; A < t; A += d)
    o.beginPath(), o.moveTo(0, A), o.lineTo(e, A), o.stroke();
  typeof o.setLineDash == "function" && o.setLineDash([4, 6]), o.strokeStyle = "rgba(56, 189, 248, 0.12)", o.beginPath(), o.moveTo(e / 3, 0), o.lineTo(e / 3, t), o.moveTo(e * 2 / 3, 0), o.lineTo(e * 2 / 3, t), o.moveTo(0, t / 3), o.lineTo(e, t / 3), o.moveTo(0, t * 2 / 3), o.lineTo(e, t * 2 / 3), o.stroke(), typeof o.setLineDash == "function" && o.setLineDash([]), o.restore(), o.save(), o.strokeStyle = "#38bdf8", o.lineWidth = 2.5;
  const p = 24, f = 28;
  o.beginPath(), o.moveTo(p, p + f), o.lineTo(p, p), o.lineTo(p + f, p), o.stroke(), o.beginPath(), o.moveTo(e - p - f, p), o.lineTo(e - p, p), o.lineTo(e - p, p + f), o.stroke(), o.beginPath(), o.moveTo(p, t - p - f), o.lineTo(p, t - p), o.lineTo(p + f, t - p), o.stroke(), o.beginPath(), o.moveTo(e - p - f, t - p), o.lineTo(e - p, t - p), o.lineTo(e - p, t - p - f), o.stroke(), o.restore();
  const b = t * 0.44;
  o.save(), o.strokeStyle = "rgba(56, 189, 248, 0.35)", o.lineWidth = 1.5, o.beginPath(), o.arc(i, b, 56, 0, Math.PI * 2), o.stroke(), o.strokeStyle = "rgba(56, 189, 248, 0.18)", o.beginPath(), o.arc(i, b, 82, 0, Math.PI * 2), o.stroke(), o.strokeStyle = "rgba(56, 189, 248, 0.55)", o.beginPath(), o.moveTo(i - 16, b), o.lineTo(i + 16, b), o.moveTo(i, b - 16), o.lineTo(i, b + 16), o.stroke(), o.restore(), o.save();
  const m = t * 0.31, h = 34;
  o.fillStyle = "#182234", o.strokeStyle = "rgba(56, 189, 248, 0.85)", o.lineWidth = 2, o.beginPath(), o.ellipse(i, m, h * 0.82, h, 0, 0, Math.PI * 2), o.fill(), o.stroke(), o.strokeStyle = "rgba(56, 189, 248, 0.4)", o.lineWidth = 1.2, o.beginPath(), o.moveTo(i - 14, m - 2), o.lineTo(i + 14, m - 2), o.stroke();
  const v = m + h, u = v + 22, w = t * 0.63;
  o.fillStyle = "#182234", o.strokeStyle = "rgba(56, 189, 248, 0.85)", o.lineWidth = 2, o.beginPath(), o.moveTo(i - 11, v), o.bezierCurveTo(i - 18, u - 8, i - 60, u, i - 88, u + 24), o.bezierCurveTo(i - 96, u + 50, i - 82, w - 20, i - 66, w), o.lineTo(i + 66, w), o.bezierCurveTo(i + 82, w - 20, i + 96, u + 50, i + 88, u + 24), o.bezierCurveTo(i + 60, u, i + 18, u - 8, i + 11, v), o.closePath(), o.fill(), o.stroke(), o.strokeStyle = "rgba(56, 189, 248, 0.28)", o.lineWidth = 1.2, o.beginPath(), o.moveTo(i, v + 12), o.lineTo(i, w - 10), o.stroke(), o.beginPath(), o.ellipse(i, u + 36, 44, 18, 0, 0, Math.PI), o.stroke(), o.restore(), o.save(), o.fillStyle = "rgba(148, 163, 184, 0.55)", o.font = "10px monospace", o.textAlign = "right";
  const g = e - p - 6, x = [
    { label: "1.8m", y: m - h },
    { label: "1.5m", y: b },
    { label: "1.0m", y: w },
    { label: "0.5m", y: t * 0.82 }
  ];
  for (const A of x)
    o.fillText(A.label, g - 12, A.y + 3), o.strokeStyle = "rgba(148, 163, 184, 0.35)", o.lineWidth = 1, o.beginPath(), o.moveTo(g - 8, A.y), o.lineTo(g, A.y), o.stroke();
  o.restore(), o.save();
  const y = 180, _ = 28, C = i - y / 2, T = p + 10;
  n(C, T, y, _, 14), o.fillStyle = "rgba(15, 23, 42, 0.9)", o.fill(), o.strokeStyle = "rgba(56, 189, 248, 0.45)", o.lineWidth = 1.2, o.stroke(), o.fillStyle = "#38bdf8", o.beginPath(), o.arc(C + 18, T + _ / 2, 4, 0, Math.PI * 2), o.fill(), o.fillStyle = "#f1f5f9", o.font = "bold 11px system-ui, -apple-system, sans-serif", o.textAlign = "left", o.fillText("SUBJECT PROXY", C + 30, T + 18), o.restore(), o.save(), o.textAlign = "center", o.fillStyle = "#f8fafc", o.font = "bold 22px system-ui, -apple-system, sans-serif", o.fillText("SUBJECT CARD", i, t * 0.73), o.fillStyle = "#94a3b8", o.font = "italic 13px system-ui, -apple-system, sans-serif", o.fillText("No input image connected", i, t * 0.775);
  const M = t * 0.85, L = 250, D = 32;
  return n(i - L / 2, M - D / 2, L, D, 6), o.fillStyle = "rgba(30, 41, 59, 0.75)", o.fill(), o.strokeStyle = "rgba(56, 189, 248, 0.3)", o.lineWidth = 1, o.stroke(), o.fillStyle = "#38bdf8", o.font = "12px system-ui, -apple-system, sans-serif", o.fillText("Connect IMAGE node or load file", i, M + 4), o.strokeStyle = "rgba(56, 189, 248, 0.3)", o.lineWidth = 1.5, o.strokeRect(1, 1, e - 2, t - 2), o.restore(), a;
}
function is(e = 512, t = 768) {
  return $o || ($o = Jf(e, t)), $o;
}
function Yb(e) {
  if (!e) return null;
  if (_o) return _o;
  const t = is();
  if (!t) return null;
  const a = new e.CanvasTexture(t);
  return a.colorSpace = e.SRGBColorSpace, a.needsUpdate = !0, a.userData.omnicamSharedResource = !0, _o = a, a;
}
function tn(e, t, { frameCount: a = 0, fps: o = 0 } = {}) {
  const n = Math.round(Number(t?.videoWidth || t?.naturalWidth) || 0), s = Math.round(Number(t?.videoHeight || t?.naturalHeight) || 0), i = Math.round(Number(o) || Number(e.state?.fps) || Number(e.fpsWidget?.value) || 24), c = Number(t?.duration) > 0 ? Math.round(Number(t.duration) * i) : 0, l = Math.round(Number(a) || c || 0);
  if (!n || !s) return !1;
  const d = t?.currentSrc || t?.src || t;
  e.__lastUpstreamMediaKey !== d && (e.__lastUpstreamMediaKey = d, e.durationManuallySet = !1), e.widthWidget && (e.widthWidget.value = n), e.heightWidget && (e.heightWidget.value = s), i && e.fpsWidget && (e.fpsWidget.value = i), !e.durationManuallySet && l && i && e.durationWidget && (e.durationWidget.value = Math.max(0.25, l / i)), e.syncFromWidgets();
  const p = e.state?.objects?.find((f) => f.id === "subject");
  return p && Je(p, t), !0;
}
const rt = 1024 * 1024, Qf = Object.freeze({
  card: 128 * rt,
  // MAX_CARD_BYTES
  model: 256 * rt,
  // MAX_MODEL_BYTES
  fbx: 64 * rt,
  // MAX_FBX_MODEL_BYTES
  image: 128 * rt,
  // background stills go through the card/asset route
  audio: 128 * rt
  // no upload, but decodeAudioData still buffers it all
}), an = 2e3;
function on(e) {
  return `${(e / rt).toFixed(e >= 10 * rt ? 0 : 1)} MB`;
}
function Ft(e, t) {
  const a = Qf[t];
  if (!e || !a) return null;
  const o = Number(e.size);
  return !Number.isFinite(o) || o <= a ? null : `${e.name || "File"} is ${on(o)}; the maximum is ${on(a)}.`;
}
function eh(e) {
  return Number(e) <= an ? null : `${e} frames selected; a background sequence is limited to ${an}.`;
}
function th(e) {
  const t = e.audioElement;
  return !t || t.paused || !Number.isFinite(t.currentTime) ? null : Math.round(t.currentTime * Math.max(1, e.state.fps));
}
function Eo(e, t) {
  const a = e.audioElement;
  if (!a) return;
  const o = Math.max(0, t / Math.max(1, e.state.fps));
  if (!(o >= (e.audioDuration || 0)))
    try {
      a.currentTime = o;
    } catch {
    }
}
function ah(e) {
  if (e.playing) return eo(e);
  e.playing = !0;
  for (const p of e.root.querySelectorAll('[data-act="play"]')) {
    p.classList.add("playing");
    const f = p.querySelector("i");
    f && (f.className = "pi pi-pause");
  }
  const t = e.state.playback_range, a = t ? t[0] : 0, o = t ? t[1] : e.state.duration_frames - 1;
  let n = e.frame >= o || e.frame < a ? a : e.frame, s = null;
  e.audioElement && (Eo(e, n), Promise.resolve(e.audioElement.play()).catch(() => {
  }));
  const i = 1e3 / e.state.fps;
  let c = performance.now(), l = 0;
  const d = (p) => {
    if (!e.playing) return;
    const f = th(e);
    if (f === null) {
      for (l += p - c, c = p; l >= i; )
        if (l -= i, n += 1, n > o) {
          if (!e.state.loop_playback) return void eo(e);
          n = a;
        }
    } else if (c = p, l = 0, n = f, n > o) {
      if (!e.state.loop_playback) return void eo(e);
      n = a, Eo(e, a);
    } else n < a && (n = a, Eo(e, a));
    n !== s && (s = n, e.setFrame(n, !0, !1)), e.playTimer = requestAnimationFrame(d);
  };
  e.playTimer = requestAnimationFrame(d);
}
function eo(e) {
  e.playing = !1, e.playTimer && cancelAnimationFrame(e.playTimer), e.playTimer = null;
  for (const t of e.root.querySelectorAll('[data-act="play"]')) {
    t.classList.remove("playing");
    const a = t.querySelector("i");
    a && (a.className = "pi pi-play");
  }
  try {
    e.audioElement?.pause();
  } catch {
  }
}
function ro(e) {
  const t = e.audioElement;
  if (t) {
    try {
      t.pause();
    } catch {
    }
    try {
      t.removeAttribute("src"), t.load();
    } catch {
    }
  }
  if (e.audioObjectUrl) {
    try {
      URL.revokeObjectURL(e.audioObjectUrl);
    } catch {
    }
    e.audioObjectUrl = null;
  }
  e.audioElement = null, e.audioDuration = 0, e.audioSamples = null, e.audioWaveformPeaks = null;
}
function cs(e) {
  const t = e.audioSamples;
  if (!t || !t.data?.length) {
    e.audioWaveformPeaks = null;
    return;
  }
  const { data: a, sampleRate: o } = t, n = e.state.duration_frames / Math.max(1, e.state.fps), s = Math.min(a.length, Math.floor(n * o)), i = Math.min(600, Math.max(100, e.state.duration_frames * 4)), c = Math.max(1, Math.floor(s / i)), l = [];
  for (let d = 0; d < i; d++) {
    let p = 0;
    const f = d * c, b = Math.min(s, f + c);
    for (let m = f; m < b; m++) {
      const h = Math.abs(a[m] || 0);
      h > p && (p = h);
    }
    l.push(p);
  }
  e.audioWaveformPeaks = l, e.refreshKeys();
}
async function oh(e, { load: t = () => import("./vendor-mediabunny-CZ5VNE-V.js") } = {}) {
  const { ALL_FORMATS: a, AudioSampleSink: o, BlobSource: n, Input: s } = await t(), c = await new s({ formats: a, source: new n(e) }).getPrimaryAudioTrack();
  if (!c) return null;
  const l = [];
  let d = 0, p = 0;
  for await (const m of new o(c).samples())
    try {
      p = p || m.sampleRate;
      const h = { planeIndex: 0, format: "f32-planar" }, v = new Float32Array(m.allocationSize(h) / Float32Array.BYTES_PER_ELEMENT);
      m.copyTo(v, h), l.push(v), d += v.length;
    } finally {
      m.close();
    }
  if (!d || !p) return null;
  const f = new Float32Array(d);
  let b = 0;
  for (const m of l)
    f.set(m, b), b += m.length;
  return { data: f, sampleRate: p };
}
function rh(e) {
  return Number.isFinite(e.duration) && e.duration > 0 ? Promise.resolve() : new Promise((t) => {
    const a = () => {
      e.removeEventListener("loadedmetadata", a), e.removeEventListener("error", a), t();
    };
    e.addEventListener("loadedmetadata", a), e.addEventListener("error", a);
  });
}
async function nh(e, t, { decode: a = oh } = {}) {
  if (!t) return;
  const o = Ft(t, "audio");
  if (o) {
    e.setStatus(o);
    return;
  }
  ro(e);
  try {
    const n = URL.createObjectURL(t), s = new Audio();
    s.preload = "auto", s.src = n, e.audioObjectUrl = n, e.audioElement = s, await rh(s), e.audioDuration = Number.isFinite(s.duration) ? s.duration : 0;
    try {
      e.audioSamples = await a(t);
    } catch {
      e.audioSamples = null;
    }
    cs(e), e.setStatus(`Audio loaded: ${t.name || "track"}`);
  } catch (n) {
    ro(e), e.setStatus(`Failed to load audio: ${n.message || n}`);
  }
}
let vt = null;
function ls({ api: e }) {
  vt = e;
}
const ds = /* @__PURE__ */ new WeakSet(), Tt = /* @__PURE__ */ new WeakMap();
function no(e) {
  if (!(typeof HTMLVideoElement > "u" || !(e instanceof HTMLVideoElement)))
    try {
      e.pause(), e.removeAttribute("src"), e.srcObject = null, e.load();
    } catch {
    }
}
function sh(e) {
  e && typeof e == "object" && Tt.set(e, (Tt.get(e) || 0) + 1);
}
function ih(e) {
  if (!e || typeof e != "object") return;
  const t = Tt.get(e) || 0;
  if (t > 1) {
    Tt.set(e, t - 1);
    return;
  }
  Tt.delete(e), ds.has(e) && no(e);
}
function Lt(e, t) {
  const a = e.cardMediaById.get(t);
  a && (e.cardMediaById.delete(t), e.cardMediaAssetById?.delete?.(t), t === "subject" && e.cardMedia === a && (e.cardMedia = null), ih(a));
}
function ch(e) {
  for (const t of [...e.cardMediaById?.keys?.() || []]) Lt(e, t);
}
function Qe(e, t, a, o = !1, n = "") {
  const s = e.cardMediaById.get(t);
  if (s === a) {
    e.cardMediaAssetById ||= /* @__PURE__ */ new Map(), e.cardMediaAssetById.set(t, n || a?.__omnicamAsset || "");
    try {
      a.__omnicamAsset = n || a.__omnicamAsset || "";
    } catch {
    }
    t === "subject" && (e.cardMedia = a);
    return;
  }
  s && s !== a && Lt(e, t), o && ds.add(a), sh(a), e.cardMediaAssetById ||= /* @__PURE__ */ new Map(), e.cardMediaById.set(t, a), e.cardMediaAssetById.set(t, n || a?.__omnicamAsset || "");
  try {
    a.__omnicamAsset = n || a.__omnicamAsset || "";
  } catch {
  }
  t === "subject" && (e.cardMedia = a);
}
function ms(e, t, { signal: a, timeout: o = 15e3 } = {}) {
  return new Promise((n, s) => {
    if (a?.aborted) return s(new DOMException("Operation cancelled", "AbortError"));
    let i = null;
    const c = () => {
      i !== null && clearTimeout(i), a?.removeEventListener?.("abort", l);
      for (const p of t) e.removeEventListener?.(p, d);
    }, l = () => {
      c(), s(new DOMException("Operation cancelled", "AbortError"));
    }, d = (p) => {
      c(), n(p);
    };
    for (const p of t) e.addEventListener?.(p, d, { once: !0 });
    a?.addEventListener?.("abort", l, { once: !0 }), o > 0 && (i = setTimeout(() => {
      c(), s(new Error(`Timed out waiting for ${t.join("/")}`));
    }, o));
  });
}
async function ps(e, t, a, o = () => !0, n = null) {
  if (!t || !a) return;
  const s = () => !e.disposed && o(), i = String(t.asset || a).toLowerCase();
  if (n ?? /\.(mp4|mov|webm|mkv|m4v|avi)(?:\s|$)/.test(i)) {
    const l = document.createElement("video");
    if (l.src = a, l.loop = !0, l.muted = !0, l.playsInline = !0, await ms(l, ["loadeddata", "error"], { signal: e.abortController?.signal }).catch(() => {
    }), !s()) {
      no(l);
      return;
    }
    if (await l.play().catch(() => {
    }), !s()) {
      no(l);
      return;
    }
    Qe(e, t.id, l, !0, t.asset || a), Je(t, l);
  } else {
    const l = new Image();
    if (l.src = a, await l.decode().catch(() => {
    }), !s()) {
      l.src = "";
      return;
    }
    Qe(e, t.id, l, !0, t.asset || a), Je(t, l);
  }
  return e.disposed ? null : (e.render(), e.cardMediaById.get(t.id) || null);
}
async function lh(e, t) {
  if (!vt?.fetchApi || !/\.(mp4|mov|webm|mkv|m4v|avi)(?:\s|$)/i.test(e)) return null;
  const a = await vt.fetchApi("/majoor/omnicam/extractor/source", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ source: { kind: "annotated_input", value: e } }),
    signal: t
  });
  return a.ok && (await a.json())?.info || null;
}
function ht(e, t = "") {
  const a = String(e || ""), o = a.match(/\s+\[(input|output|temp)\]$/), n = o ? a.slice(0, o.index) : a, s = o?.[1] || "input";
  return `${t && !n.includes("/") && !n.includes("\\") ? `${t}/${n}` : n} [${s}]`;
}
function dh(e) {
  const t = (e.assetRestoreGeneration || 0) + 1;
  e.assetRestoreGeneration = t;
  const a = () => !e.disposed && e.assetRestoreGeneration === t;
  if (e.state.viewport_bg_image) {
    const o = new Image();
    o.src = Ze(e.state.viewport_bg_image), o.decode().catch(() => {
    }), e.viewportBgImage = o;
  }
  e.viewportBgSequenceImages = (e.state.viewport_bg_sequence || []).map((o) => {
    const n = new Image();
    return n.src = Ze(o), n.decode().catch(() => {
    }), n;
  });
  for (const o of e.state.objects) {
    if (!o.asset) {
      (o.type === "model" || o.type === "glb") && (o.load_error = r("Not saved to the ComfyUI input folder: this model will be missing after a reload.")), o.type === "card" && Lt(e, o.id);
      continue;
    }
    const n = Ze(o.asset);
    o.type === "glb" || o.type === "model" ? e.modelUrlsById.set(o.id, n) : o.type === "card" && e.cardMediaAssetById?.get?.(o.id) !== o.asset && e.loadMediaUrl(o, n, a);
  }
}
function mh(e, t) {
  e.modelInfoById.set(t.id, t);
  const a = e.state.objects.find((o) => o.id === t.id);
  if (t.error) {
    a && (a.load_error = t.error), e.setStatus(`⚠️ ${t.error}`), e.refreshObjects(), t.id === e.selectedObjectId && e.refreshInspector();
    return;
  }
  a && (a.load_error = null), a?.animation_index && e.webgl?.selectAnimation(t.id, a.animation_index), t.id === e.selectedObjectId && e.refreshInspector(), !t.meshes && !t.points && t.bones ? e.setStatus(r("{value1} animation only: {value2} bones, no mesh · skeleton preview", { value1: t.format.toUpperCase(), value2: t.bones })) : e.setStatus(r("{value1} loaded: {value2} mesh{value3}, {value4} vertices", { value1: t.format.toUpperCase(), value2: t.meshes, value3: t.meshes === 1 ? "" : "es", value4: t.vertices }));
}
async function ph(e, t) {
  if (!t) return;
  const a = t.name.split(".").pop()?.toLowerCase();
  if (!["glb", "obj", "fbx", "stl", "ply"].includes(a)) return e.setStatus(r("Supported scenes: GLB, OBJ, FBX, STL, PLY. Convert ABC first."));
  const o = Ft(t, a === "fbx" ? "fbx" : "model");
  if (o) return e.setStatus(o);
  e.checkpoint?.("Import model");
  const n = `model_${Date.now().toString(36)}`, s = {
    id: n,
    type: "model",
    format: a,
    name: t.name.replace(/\.[^.]+$/i, ""),
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    size: [1, 1, 1],
    material_mode: "textured",
    keyframes: [],
    enabled: !0,
    asset: ""
  };
  e.state.objects.push(s), e.selectedEntity = "object", e.selectedObjectId = n, e.selectedObjectIds = /* @__PURE__ */ new Set([n]), e.selectedKeyFrame = null;
  const i = e.objectUrls.replace(n, t);
  e.modelUrlsById.set(n, i), e.serialize(), e.refreshObjects(), e.refreshKeys(), e.render(), e.setStatus(r("Uploading {format}…").replace("{format}", a.toUpperCase()));
  try {
    const c = await or(vt, { route: "/majoor/omnicam/upload_model", field: "asset", file: t });
    if (e.disposed || !e.state.objects.includes(s)) return;
    if (!c?.path) throw new Error("upload returned no managed path");
    s.asset = c.path, s.load_error = null, e.serialize();
    const l = e.modelInfoById.get(n);
    l ? e.onModelLoaded(l) : e.setStatus(r("{format} imported: {name}").replace("{format}", a.toUpperCase()).replace("{name}", c.name || s.name));
  } catch (c) {
    if (e.disposed || !e.state.objects.includes(s)) return;
    console.error("[OmniCam] model upload failed", c), s.load_error = r("Not saved to the ComfyUI input folder: this model will be missing after a reload."), e.serialize(), e.refreshObjects(), e.setStatus(r("{format} shown locally, but the upload failed — it will not survive a reload.").replace("{format}", a.toUpperCase()));
  }
}
async function fh(e, t) {
  if (!t) return;
  const a = Ft(t, "card");
  if (a) return e.setStatus(a);
  const o = e.selectedObject()?.type === "card" ? e.selectedObject() : e.state.objects.find((n) => n.id === "subject");
  if (o) {
    if (e.checkpoint?.("Replace card media"), e.cardUrl = e.objectUrls.replace(o.id, t), t.type.startsWith("video/")) {
      const n = document.createElement("video");
      if (n.src = e.cardUrl, n.loop = !0, n.muted = !0, n.playsInline = !0, await n.play().catch(() => {
      }), e.disposed) {
        no(n);
        return;
      }
      Qe(e, o.id, n, !0, e.cardUrl), Je(o, n);
    } else {
      const n = new Image();
      if (n.src = e.cardUrl, await n.decode().catch(() => {
      }), e.disposed) {
        n.src = "";
        return;
      }
      Qe(e, o.id, n, !0, e.cardUrl), Je(o, n);
    }
    e.render(), e.setStatus(r("Uploading card…"));
    try {
      const n = await or(vt, { route: "/majoor/omnicam/upload_asset", field: "asset", file: t });
      if (e.disposed || !e.state.objects.includes(o)) return;
      o.asset = n.path, e.cardMediaAssetById?.set?.(o.id, n.path), o.id === "subject" && (e.state.card_asset = n.path, e.cardWidget && (e.cardWidget.value = n.path)), e.serialize(), e.setStatus(r("Card: {value1}", { value1: n.name }));
    } catch (n) {
      if (e.disposed || !e.state.objects.includes(o)) return;
      console.error(n), e.setStatus(r("Card loaded locally; backend upload failed"));
    }
  }
}
function hh(e, t) {
  e.executionReferences = Array.isArray(t?.images) ? t.images : [];
  const a = e.root.querySelector('[data-role="reference-select"]');
  if (a.innerHTML = "", e.executionReferences.forEach((o, n) => {
    const s = document.createElement("option");
    s.value = String(n), s.textContent = o.filename || r("Upstream {value1}", { value1: n + 1 }), a.appendChild(s);
  }), !e.executionReferences.length) {
    const o = document.createElement("option");
    o.value = "0", o.textContent = r("No upstream reference"), a.appendChild(o);
    return;
  }
  e.state.reference_index = G(e.state.reference_index || 0, 0, e.executionReferences.length - 1), a.value = String(e.state.reference_index), e.serialize(), e.loadSelectedReference();
}
function uh(e) {
  const t = e.executionReferences[e.state.reference_index];
  if (!t) return;
  const a = new Image();
  a.onload = () => {
    if (e.disposed) return;
    Qe(e, "subject", a, !1, a.src);
    const o = e.state.objects.find((n) => n.id === "subject");
    o && Je(o, a), e.render(), e.setStatus(r("Upstream media refreshed"));
  }, a.src = vt.apiURL(`/view?${new URLSearchParams(t).toString()}`);
}
async function bh(e) {
  if (!e.node || !e.node.graph) return;
  const a = (e.upstreamSyncId || 0) + 1;
  e.upstreamSyncId = a, e.upstreamFetchController?.abort();
  const o = new AbortController();
  e.upstreamFetchController = o;
  const n = () => !e.disposed && e.upstreamSyncId === a;
  let s = !1;
  const i = e.node.inputs || [];
  let c = !1, l = !1;
  const d = /* @__PURE__ */ new Set();
  for (const [f, b] of i.entries()) {
    const m = String(b.name || "").toLowerCase(), h = Fl(e.node, f);
    if (h) {
      if (m === "image" || m === "video") {
        c = !0;
        const v = h.widgets?.find(
          (u) => ["image", "image_path", "upload", "file", "filename", "video", "video_path"].includes(String(u.name).toLowerCase())
        );
        if (v && v.value) {
          const u = String(v.value), w = /\.(mp4|mov|webm|mkv|m4v|avi)(?:\s|$)/i.test(u), g = h.widgets?.find((_) => String(_.name).toLowerCase() === "subfolder")?.value || "", x = Ze(ht(u, g)), y = e.state.objects.find((_) => _.id === "subject");
          if (y) {
            const _ = await ps(e, y, x, n, w);
            if (!n()) return;
            y.asset = ht(u, g);
            let C = null;
            if (w)
              try {
                C = await lh(u, o.signal);
              } catch (T) {
                if (T?.name === "AbortError") return;
                console.warn("Failed to describe upstream video:", T);
              }
            n() && tn(e, _, {
              fps: C?.fps,
              frameCount: w ? C?.frame_count : 1
            }), e.upstreamImageConnected = !0, s = !0, e.setStatus(r("Upstream {value1}: {value2}", { value1: w ? "video" : "image", value2: u }));
          }
        } else {
          const u = Cl(h);
          if (u) {
            u instanceof HTMLVideoElement && u.paused && u.play().catch(() => {
            }), Qe(e, "subject", u, !1, u.currentSrc || u.src || ""), tn(e, u, { frameCount: u instanceof HTMLVideoElement ? 0 : 1 });
            const w = e.state.objects.find((g) => g.id === "subject");
            w && Je(w, u), e.upstreamImageConnected = !0, s = !0, e.render(), e.setStatus(u instanceof HTMLVideoElement ? r("Upstream video preview synced") : r("Upstream image preview synced"));
          }
        }
      }
      if (m === "audio") {
        l = !0;
        const v = h.widgets?.find(
          (u) => ["audio", "audio_path", "audio_file", "file", "filename"].includes(String(u.name).toLowerCase())
        );
        if (v && v.value) {
          const u = String(v.value), w = h.widgets?.find((x) => String(x.name).toLowerCase() === "subfolder")?.value || "", g = Ze(ht(u, w));
          try {
            const x = await fetch(g, { signal: o.signal });
            if (x.ok) {
              const y = await x.blob();
              if (!n()) return;
              const _ = new File([y], u, { type: y.type || "audio/wav" });
              await e.loadAudioFile(_), e.upstreamAudioConnected = !0, s = !0, e.setStatus(r("Upstream audio: {value1}", { value1: u }));
            }
          } catch (x) {
            if (x?.name === "AbortError") return;
            console.warn("Failed to fetch upstream audio:", x);
          }
        }
      }
      if (m === "scene_3d" || m === "model" || m === "mesh") {
        const v = h.widgets?.find(
          (u) => ["model_file", "model", "file", "filename", "filepath", "mesh", "scene", "3d_file"].includes(String(u.name).toLowerCase())
        );
        if (v && v.value) {
          const u = String(v.value), w = u.split(".").pop()?.toLowerCase();
          if (["glb", "gltf", "obj", "fbx", "stl", "ply"].includes(w)) {
            const g = h.widgets?.find((C) => String(C.name).toLowerCase() === "subfolder")?.value || "", x = Ze(ht(u, g)), y = `upstream_scene_${h.id}`;
            d.add(y);
            let _ = e.state.objects.find((C) => C.id === y);
            _ ? (_.asset = ht(u, g), _.format = w === "gltf" ? "glb" : w) : (_ = {
              id: y,
              type: "model",
              format: w === "gltf" ? "glb" : w,
              name: `Upstream: ${u.replace(/\.[^.]+$/i, "")}`,
              position: [0, 0, 0],
              rotation: [0, 0, 0],
              size: [1, 1, 1],
              material_mode: "textured",
              keyframes: [],
              enabled: !0,
              asset: ht(u, g)
            }, e.state.objects.push(_)), e.modelUrlsById.set(y, x), e.serialize(), e.refreshObjects(), e.render(), s = !0, e.setStatus(r("Upstream 3D model: {value1}", { value1: u }));
          }
        }
      }
    }
  }
  if (!c && e.upstreamImageConnected) {
    Lt(e, "subject");
    const f = e.state.objects.find((b) => b.id === "subject");
    f && (f.asset = "", f.size = [2, 3, f.size?.[2] || 0.01]), e.upstreamImageConnected = !1, s = !0, e.setStatus(r("Upstream image disconnected · card reset"));
  }
  !l && e.upstreamAudioConnected && (ro(e), e.upstreamAudioConnected = !1, e.refreshKeys(), s = !0, e.setStatus(r("Upstream audio disconnected · audio track cleared")));
  const p = e.state.objects.filter(
    (f) => f.id.startsWith("upstream_scene_") && !d.has(f.id)
  );
  if (p.length > 0) {
    for (const f of p)
      e.modelUrlsById.delete(f.id), e.modelInfoById.delete(f.id), e.webgl?.removeModel(f.id);
    e.state.objects = e.state.objects.filter(
      (f) => !p.some((b) => b.id === f.id)
    ), e.refreshObjects(), s = !0, e.setStatus(r("Upstream 3D scene disconnected · model removed"));
  }
  il(e) && (s = !0), s && (e.serialize(), e.render());
}
const gh = ["video/mp4;codecs=avc1.42E01E", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"], rn = { low: 3e6, balanced: 6e6, high: 12e6 };
function vh(e) {
  return rn[e] || rn.balanced;
}
async function yh({
  canvas: e,
  fps: t,
  frameCount: a,
  renderFrame: o,
  quality: n = "balanced",
  mediaRecorder: s = globalThis.MediaRecorder,
  signal: i,
  now: c = () => globalThis.performance?.now?.() ?? Date.now(),
  sleep: l = (p) => new Promise((f) => setTimeout(f, p)),
  onMetrics: d
}) {
  if (!s || !e.captureStream) throw new Error("MediaRecorder unsupported in this browser");
  const p = e.captureStream(t);
  let f;
  try {
    for (const x of gh)
      if (!(s.isTypeSupported && !s.isTypeSupported(x)))
        try {
          f = new s(p, { mimeType: x, videoBitsPerSecond: vh(n) });
          break;
        } catch {
        }
    if (!f) throw new Error("Cannot create MediaRecorder");
    const b = [];
    f.ondataavailable = (x) => {
      x.data.size && b.push(x.data);
    };
    const m = new Promise((x, y) => {
      f.addEventListener("stop", x, { once: !0 }), f.addEventListener("error", () => y(f.error || new Error("MediaRecorder failed")), { once: !0 });
    });
    f.start(100);
    const h = c();
    for (let x = 0; x < a; x++) {
      if (i?.aborted) throw new DOMException("Playblast cancelled", "AbortError");
      await o(x), await l(1e3 / t);
    }
    f.stop(), await m;
    const v = Math.max(0, c() - h), u = a / t * 1e3, w = {
      encoder: "media_recorder",
      requestedFrames: a,
      expectedDurationMs: u,
      recordedDurationMs: v,
      driftMs: v - u,
      fps: t,
      width: e.width,
      height: e.height
    };
    d?.(w);
    const g = new Blob(b, { type: f.mimeType || "video/webm" });
    return Xf(g, w);
  } finally {
    f?.state === "recording" && f.stop(), p.getTracks().forEach((b) => b.stop());
  }
}
async function xh(e, t) {
  const a = t.type.startsWith("video/mp4") ? "mp4" : "webm", o = new FormData();
  o.append("video", t, `omnicam_playblast.${a}`);
  const n = await e.fetchApi("/majoor/omnicam/upload_playblast", { method: "POST", body: o });
  if (!n.ok) throw new Error(await n.text());
  return n.json();
}
async function wh(e) {
  await Promise.all([...e].filter((t) => t instanceof HTMLVideoElement && t.seeking).map((t) => ms(t, ["seeked", "error"], { timeout: 5e3 }).catch(() => {
  })));
}
async function Wo(e) {
  await wh(e.cardMediaById.values());
}
async function fs(e) {
  return yh({
    canvas: e.canvas,
    fps: e.state.fps,
    frameCount: e.state.duration_frames,
    quality: e.state.playblast_quality,
    renderFrame: (t) => e.setFrame(t, !0),
    signal: e.abortController?.signal
  });
}
async function hs(e, t) {
  const a = await xh(st, t);
  if (Zf(e, t), e.state.playblast_camera_id === Xo)
    e.state.sequence = { ...e.state.sequence || {}, recording_path: a.path };
  else {
    const n = e.state.cameras.find((s) => s.id === e.state.playblast_camera_id);
    n && (n.recording_path = a.path);
  }
  e.recordingWidget && (e.recordingWidget.value = a.path), e.serialize();
  const o = r("Playblast ready: {value1}", { value1: a.name });
  return e.setStatus(o), o;
}
async function kh(e, { inline: t = !1 } = {}) {
  if (e.recording) return { ok: !1, message: "" };
  e.stopPlay(), $n(e), e.recording = !0, e.root.classList.add("recording"), e.setStatus(r("Encoding the video…"));
  const a = e.frame, o = e.canvas.width, n = e.canvas.height, s = mr(e, { inline: t });
  (s.width !== e.canvas.width || s.height !== e.canvas.height) && (e.canvas.width = s.width, e.canvas.height = s.height, e.render());
  let i = { ok: !1, message: "" };
  try {
    await _n(e, Wo);
    let c = null;
    const l = e.root.querySelector('[data-role="encoder"]').value, { encodeDeterministicPlayblast: d, supportsDeterministicEncoding: p } = await import("./chunk-DWdMD4T0.js");
    l !== "realtime" && await p(e.canvas.width, e.canvas.height) && (c = await d(e.canvas, e.state.duration_frames, e.state.fps, async (f) => {
      e.setFrame(f, !0), e.setStatus(r("Encoding frame {value1}/{value2}…", { value1: f + 1, value2: e.state.duration_frames })), e.runtime?.dispatchEvent(new CustomEvent("playblastprogress", { detail: { frame: f + 1, total: e.state.duration_frames } })), await Wo(e), await new Promise((b) => requestAnimationFrame(b));
    }, e.abortController?.signal, e.state.playblast_quality)), c || (e.setStatus(r("WebCodecs unavailable; recording realtime fallback…")), c = await fs(e)), e.setFrame(a), i = { ok: !0, message: await hs(e, c) };
  } catch (c) {
    console.error(c), i = { ok: !1, message: r("Playblast failed: {value1}", { value1: c.message || c }) }, e.setStatus(i.message);
  } finally {
    e.recording = !1, e.root.classList.remove("recording"), (e.canvas.width !== o || e.canvas.height !== n) && (e.canvas.width = o, e.canvas.height = n), e.resizeCanvas?.(), e.setFrame(a);
  }
  return i;
}
let It = null;
function Sh({ api: e }) {
  It = e;
}
async function us(e) {
  if (!It) throw new Error("ComfyUI API is unavailable");
  return or(It, { route: "/majoor/omnicam/upload_asset", field: "asset", file: e });
}
async function so(e) {
  const t = e.map((a) => String(a.relative || "").replace(/^omnicam\//, "")).filter(Boolean);
  if (!(!t.length || !It))
    try {
      await It.fetchApi("/majoor/omnicam/cleanup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ files: t })
      });
    } catch {
    }
}
function fr(e) {
  return e.backgroundRequestId = (e.backgroundRequestId || 0) + 1, e.backgroundRequestId;
}
async function jh(e, t) {
  if (!t) return;
  const a = Ft(t, "image");
  if (a) {
    e.setStatus(a);
    return;
  }
  const o = fr(e);
  let n = null;
  try {
    if (e.setStatus(`Uploading background: ${t.name}`), n = await us(t), o !== e.backgroundRequestId || e.disposed) {
      await so([n]);
      return;
    }
    const s = Ze(n.path);
    e.checkpoint?.("Set background image"), e.state.viewport_bg_image = n.path, e.state.viewport_bg_sequence = [];
    const i = new Image();
    i.src = s, await i.decode().catch(() => {
    }), e.viewportBgImage = i, e.serialize(), e.render(), e.setStatus(`Background image set: ${t.name}`);
  } catch (s) {
    if (n && await so([n]), o !== e.backgroundRequestId || e.disposed) return;
    e.setStatus(`Failed to load BG image: ${s.message || s}`);
  }
}
async function Ch(e, t) {
  if (!t || !t.length) return;
  const a = eh(t.length);
  if (a) {
    e.setStatus(a);
    return;
  }
  const o = Array.from(t).map((i) => Ft(i, "image")).find(Boolean);
  if (o) {
    e.setStatus(o);
    return;
  }
  const n = fr(e);
  t.sort((i, c) => i.name.localeCompare(c.name, void 0, { numeric: !0, sensitivity: "base" }));
  const s = [];
  try {
    e.setStatus(`Uploading background sequence: ${t.length} frames`);
    for (const c of t)
      if (s.push(await us(c)), n !== e.backgroundRequestId || e.disposed) {
        await so(s);
        return;
      }
    const i = s.map((c) => c.path);
    e.checkpoint?.("Set background sequence"), e.state.viewport_bg_sequence = i, e.state.viewport_bg_image = "", e.viewportBgImage = null, e.viewportBgSequenceImages = i.map((c) => {
      const l = new Image();
      return l.src = Ze(c), l.decode().catch(() => {
      }), l;
    }), e.serialize(), e.render(), e.setStatus(`Background sequence loaded: ${t.length} frames`);
  } catch (i) {
    if (await so(s), n !== e.backgroundRequestId || e.disposed) return;
    e.setStatus(`Failed to load BG sequence: ${i.message || i}`);
  }
}
function $h(e) {
  fr(e), e.checkpoint?.("Clear background"), e.state.viewport_bg_image = "", e.state.viewport_bg_sequence = [], e.viewportBgImage = null, e.viewportBgSequenceImages = [], e.serialize(), e.render(), e.setStatus("Background cleared");
}
function _h(e) {
  const t = zo(e.state?.metadata?.viewport_labels);
  if (t.mode === "off") return;
  const a = Array.isArray(e.state?.objects) ? e.state.objects : [], o = e.viewportCamera(), n = e.ctx, s = e.canvas.width, i = e.canvas.height, c = G(i / 720, 0.75, 4), l = Number(e.frame) || 0, d = e.selectedObjectIds instanceof Set && e.selectedObjectIds.size ? e.selectedObjectIds : new Set([e.selectedObjectId].filter(Boolean));
  n.save(), n.font = `${Math.round(12 * c)}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`, n.textBaseline = "alphabetic";
  for (const p of a) {
    if (p.enabled === !1 || !bn(p, { mode: t.mode, selectedIds: d })) continue;
    const f = gn(p, t.content);
    if (!f) continue;
    const b = lo(a, p, l) || { position: p.position, size: p.size }, m = p.annotation?.anchor || "top", h = vn(b, p.type, m);
    let v, u;
    if (e.webgl?.projectWorldToScreen && e.webgl.activeCamera) {
      const L = e.webgl.projectWorldToScreen(h, s, i);
      if (!L || L.behind) continue;
      v = L.x, u = L.y;
    } else {
      const L = Ne(h, o, s, i);
      if (!L) continue;
      v = L[0], u = L[1];
    }
    const w = t.content === "annotation" && p.annotation?.color || "", g = 6 * c, x = 4 * c, _ = n.measureText(f).width + g * 2, C = 12 * c + x * 2, T = Math.round(v - _ / 2), M = Math.round(u - C - 6 * c);
    n.fillStyle = "rgba(16,17,22,0.88)", Eh(n, T, M, _, C, 4 * c), n.fill(), w && (n.strokeStyle = w, n.lineWidth = Math.max(1, 1.5 * c), n.stroke()), n.fillStyle = w ? "#f3f4f6" : "#e6e6ec", n.fillText(f, T + g, M + C - x - 2 * c);
  }
  n.restore();
}
function Eh(e, t, a, o, n, s) {
  if (typeof e.roundRect == "function") {
    e.beginPath(), e.roundRect(t, a, o, n, s);
    return;
  }
  const i = Math.min(s, o / 2, n / 2);
  e.beginPath(), e.moveTo(t + i, a), e.arcTo(t + o, a, t + o, a + n, i), e.arcTo(t + o, a + n, t, a + n, i), e.arcTo(t, a + n, t, a, i), e.arcTo(t, a, t + o, a, i), e.closePath();
}
function ne(e, t, a, o = "#5a5a5a", n = 1) {
  const s = e.viewportCamera(), i = Ne(t, s, e.canvas.width, e.canvas.height), c = Ne(a, s, e.canvas.width, e.canvas.height);
  !i || !c || (e.ctx.strokeStyle = o, e.ctx.lineWidth = n, e.ctx.beginPath(), e.ctx.moveTo(i[0], i[1]), e.ctx.lineTo(c[0], c[1]), e.ctx.stroke());
}
function Mh(e) {
  for (let t = -60; t <= 60; t += 1) {
    const a = t === 0, o = a ? "#6f6f6f" : "#353535";
    ne(e, [t, 0, -60], [t, 0, 60], o, a ? 1.6 : 1), ne(e, [-60, 0, t], [60, 0, t], o, a ? 1.6 : 1);
  }
}
function Th(e) {
  const t = e.state.point_density || "balanced", a = e.state.point_spread || "all_views", o = e.state.point_color || null, n = `${t}|${a}|${o}`;
  return e._pointFieldCache?.key !== n && (e._pointFieldCache = { key: n, ...Qi(t, a, o) }), e._pointFieldCache;
}
const Ah = 600;
function Ph(e) {
  const { points: t, colors: a } = Th(e);
  if (!t.length) return;
  const o = e.viewportCamera(), n = e.canvas.width, s = e.canvas.height, i = t.length / 3, c = 3 * Math.max(1, Math.ceil(i / Ah)), l = /* @__PURE__ */ new Map();
  for (let d = 0; d < t.length; d += c) {
    const p = Ne([t[d], t[d + 1], t[d + 2]], o, n, s);
    if (!p) continue;
    const f = G(Math.round(5 / Math.sqrt(p[2])), 1, 4), b = `${Math.round(a[d] * 255)},${Math.round(a[d + 1] * 255)},${Math.round(a[d + 2] * 255)}|${f}`;
    let m = l.get(b);
    m || (m = { fill: `rgb(${b.slice(0, b.indexOf("|"))})`, radius: f, xs: [], ys: [] }, l.set(b, m)), m.xs.push(p[0]), m.ys.push(p[1]);
  }
  for (const d of l.values()) {
    e.ctx.fillStyle = d.fill, e.ctx.beginPath();
    for (let p = 0; p < d.xs.length; p += 1)
      e.ctx.moveTo(d.xs[p] + d.radius, d.ys[p]), e.ctx.arc(d.xs[p], d.ys[p], d.radius, 0, Math.PI * 2);
    e.ctx.fill();
  }
}
function Ih(e, t) {
  const [a, o, n] = t.size || [1, 1, 1], [s, i, c] = t.position || [0, 0, 0], l = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1]
  ].map((p) => [s + p[0] * a / 2, i + p[1] * o / 2, c + p[2] * n / 2]), d = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7]
  ];
  for (const [p, f] of d) ne(e, l[p], l[f], "#a0a0a0", 1.4);
}
function zh(e, t) {
  const [a] = t.size || [1.5], [o, n, s] = t.position || [0, 1, 0], i = a / 2;
  for (let c = 0; c < 3; c++) {
    let l = null;
    for (let d = 0; d <= 32; d++) {
      const p = d / 32 * Math.PI * 2;
      let f;
      c === 0 ? f = [o + Math.cos(p) * i, n + Math.sin(p) * i, s] : c === 1 ? f = [o + Math.cos(p) * i, n, s + Math.sin(p) * i] : f = [o, n + Math.cos(p) * i, s + Math.sin(p) * i], l && ne(e, l, f, "#999", 1), l = f;
    }
  }
}
function Fh(e, t) {
  const [a, o, n] = t.position || [0, 0, 0], s = t.size?.[1] || 1.8, i = (t.size?.[0] || 0.7) * 0.5, c = [a, o + s * 0.88, n], l = [a, o + s * 0.76, n], d = [a - i * 0.55, o + s * 0.73, n], p = [a + i * 0.55, o + s * 0.73, n], f = [a - i * 0.72, o + s * 0.52, n], b = [a + i * 0.72, o + s * 0.52, n], m = [a - i * 0.82, o + s * 0.34, n], h = [a + i * 0.82, o + s * 0.34, n], v = [a, o + s * 0.44, n], u = [a - i * 0.28, o + s * 0.44, n], w = [a + i * 0.28, o + s * 0.44, n], g = [a - i * 0.28, o + s * 0.22, n], x = [a + i * 0.28, o + s * 0.22, n], y = [a - i * 0.28, o, n + 0.05], _ = [a + i * 0.28, o, n + 0.05];
  ne(e, c, l, "#aaa", 2), ne(e, l, v, "#aaa", 2), ne(e, d, p, "#aaa", 2), ne(e, d, f, "#aaa", 2), ne(e, f, m, "#aaa", 2), ne(e, p, b, "#aaa", 2), ne(e, b, h, "#aaa", 2), ne(e, u, w, "#aaa", 2), ne(e, u, g, "#aaa", 2), ne(e, g, y, "#aaa", 2), ne(e, w, x, "#aaa", 2), ne(e, x, _, "#aaa", 2);
  const C = Ne(c, e.viewportCamera(), e.canvas.width, e.canvas.height);
  C && (e.ctx.strokeStyle = "#aaa", e.ctx.beginPath(), e.ctx.arc(C[0], C[1], G(28 / C[2], 3, 12), 0, Math.PI * 2), e.ctx.stroke());
}
function Lh(e, t) {
  const [a, o, n] = t.position || [0, 0, 0], [s, i, c] = t.size || [1.5, 1.5, 1.5], l = s * 0.5, d = (c || s) * 0.5, p = i * 0.5, f = 12, b = [], m = [];
  for (let h = 0; h < f; h++) {
    const v = h / f * Math.PI * 2, u = Math.cos(v) * l, w = Math.sin(v) * d;
    b.push([a + u, o + p, n + w]), m.push([a + u, o - p, n + w]);
  }
  for (let h = 0; h < f; h++) {
    const v = (h + 1) % f;
    ne(e, b[h], b[v], "#aaa", 1.5), ne(e, m[h], m[v], "#aaa", 1.5);
  }
  for (let h = 0; h < f; h += 3)
    ne(e, b[h], m[h], "#aaa", 1.5);
}
function Oh(e, t) {
  const [a, o, n] = t.position || [0, 0, 0], [s, i, c] = t.size || [1.5, 1.5, 1.5], l = s * 0.5, d = s * 0.18, p = 16, f = [], b = [];
  for (let m = 0; m < p; m++) {
    const h = m / p * Math.PI * 2, v = Math.cos(h), u = Math.sin(h);
    f.push([a + v * (l + d), o, n + u * (l + d)]), b.push([a + v * (l - d), o, n + u * (l - d)]);
  }
  for (let m = 0; m < p; m++) {
    const h = (m + 1) % p;
    ne(e, f[m], f[h], "#aaa", 1.5), ne(e, b[m], b[h], "#aaa", 1.5), m % 4 === 0 && ne(e, f[m], b[m], "#888", 1);
  }
}
function Kh(e, t) {
  const a = t.position || [0, 1, 0], o = 0.25;
  ne(e, je(a, [-o, 0, 0]), je(a, [o, 0, 0]), "#bbb", 2), ne(e, je(a, [0, -o, 0]), je(a, [0, o, 0]), "#bbb", 2), ne(e, je(a, [0, 0, -o]), je(a, [0, 0, o]), "#bbb", 2);
}
function Dh(e, t) {
  const a = e.cardMediaById.get(t.id) || (t.id === "subject" ? e.cardMedia : null);
  a && Je(t, a);
  const [o, n, s] = t.position || [0, 1.5, 0], [i, c] = t.size || [2, 3], l = e.viewportCamera(), d = [
    [o - i / 2, n - c / 2, s],
    [o + i / 2, n - c / 2, s],
    [o + i / 2, n + c / 2, s],
    [o - i / 2, n + c / 2, s]
  ].map((u) => Ne(u, l, e.canvas.width, e.canvas.height));
  if (d.some((u) => !u)) return;
  const p = d.map((u) => u[0]), f = d.map((u) => u[1]), b = Math.min(...p), m = Math.max(...p), h = Math.min(...f), v = Math.max(...f);
  if (e.ctx.save(), e.ctx.beginPath(), e.ctx.moveTo(d[0][0], d[0][1]), e.ctx.closePath(), e.ctx.clip(), e.state.render_mode === "solid" || yt(e)) {
    e.ctx.fillStyle = "#3f4654", e.ctx.fill(), e.ctx.restore(), e.ctx.strokeStyle = "#64748b", e.ctx.lineWidth = 1.5, e.ctx.beginPath(), e.ctx.moveTo(d[0][0], d[0][1]);
    for (let u = 1; u < 4; u++) e.ctx.lineTo(d[u][0], d[u][1]);
    e.ctx.closePath(), e.ctx.stroke();
    return;
  }
  if (e.state.render_mode === "wireframe") {
    e.ctx.restore(), e.ctx.strokeStyle = "#8ab4f8", e.ctx.lineWidth = 1.5, e.ctx.beginPath(), e.ctx.moveTo(d[0][0], d[0][1]);
    for (let u = 1; u < 4; u++) e.ctx.lineTo(d[u][0], d[u][1]);
    e.ctx.closePath(), e.ctx.moveTo(d[0][0], d[0][1]), e.ctx.lineTo(d[2][0], d[2][1]), e.ctx.moveTo(d[1][0], d[1][1]), e.ctx.lineTo(d[3][0], d[3][1]), e.ctx.stroke();
    return;
  }
  if (a)
    try {
      const u = Math.max(1, m - b), w = Math.max(1, v - h), g = a.videoWidth || a.naturalWidth || a.width, x = a.videoHeight || a.naturalHeight || a.height, y = e.state.card_fit || "contain";
      if (e.ctx.fillStyle = "#111", e.ctx.fillRect(b, h, u, w), y === "stretch" || !g || !x)
        e.ctx.drawImage(a, b, h, u, w);
      else if (y === "contain") {
        const _ = Math.min(u / g, w / x), C = g * _, T = x * _;
        e.ctx.drawImage(a, b + (u - C) / 2, h + (w - T) / 2, C, T);
      } else {
        const _ = Math.max(u / g, w / x), C = u / _, T = w / _;
        e.ctx.drawImage(a, (g - C) / 2, (x - T) / 2, C, T, b, h, u, w);
      }
    } catch {
    }
  else {
    const u = is();
    u ? e.ctx.drawImage(u, b, h, m - b, v - h) : (e.ctx.fillStyle = "#1e293b", e.ctx.fillRect(b, h, m - b, v - h), e.ctx.fillStyle = "#d8d8d8", e.ctx.textAlign = "center", e.ctx.font = `${Math.max(12, Math.min(28, (m - b) * 0.08))}px system-ui`, e.ctx.fillText("SUBJECT CARD", (b + m) / 2, (h + v) / 2));
  }
  e.ctx.restore(), e.ctx.strokeStyle = a ? "#b3b8c1" : "#38bdf8", e.ctx.lineWidth = 1.5, e.ctx.beginPath(), e.ctx.moveTo(d[0][0], d[0][1]);
  for (let u = 1; u < 4; u++) e.ctx.lineTo(d[u][0], d[u][1]);
  e.ctx.closePath(), e.ctx.stroke();
}
function Rh(e) {
  const t = ["#4aa3ef", "#f2a93b", "#48c774", "#b565d8", "#ec4899"];
  (e.state.cameras || []).forEach((a, o) => {
    const n = a.keyframes || [], s = a.color || t[o % t.length], i = a.id === e.state.active_camera_id;
    if (!(i && e.state.view_mode === "camera")) {
      if (n.length >= 2)
        for (let c = 0; c < n.length - 1; c++)
          ne(e, n[c].camera.position, n[c + 1].camera.position, s, i ? 2.2 : 1.2);
      for (const c of n) {
        const l = Ne(c.camera.position, e.viewportCamera(), e.canvas.width, e.canvas.height);
        l && (e.ctx.fillStyle = c.frame === e.frame ? "#f2d06b" : s, e.ctx.beginPath(), e.ctx.arc(l[0], l[1], i ? 4.5 : 3.5, 0, Math.PI * 2), e.ctx.fill());
      }
      if (e.state.view_mode !== "camera") {
        const c = _e(a, e.frame, e.state.objects), l = Ne(c.position, e.viewportCamera(), e.canvas.width, e.canvas.height);
        l && (e.ctx.fillStyle = i ? "#f2d06b" : s, e.ctx.beginPath(), e.ctx.arc(l[0], l[1], i ? 6.5 : 4.5, 0, Math.PI * 2), e.ctx.fill()), c.target && ne(e, c.position, c.target, `${s}88`, 1);
      }
    }
  });
}
function Nh(e) {
  if (e.state.keyframes.length < 2) return;
  const t = [];
  for (let o = 0; o < e.state.keyframes.length - 1; o++) {
    const n = e.state.keyframes[o], s = e.state.keyframes[o + 1];
    t.push(nt(Le(s.camera.position, n.camera.position)) * e.state.fps / Math.max(1, s.frame - n.frame));
  }
  const a = Math.max(...t, 1e-6);
  for (let o = 0; o < t.length; o++) {
    const n = 120 * (1 - t[o] / a);
    ne(e, e.state.keyframes[o].camera.position, e.state.keyframes[o + 1].camera.position, `hsl(${n} 85% 55%)`, 5);
  }
}
function qh(e) {
  const t = e.ctx, a = e.canvas.width, o = e.canvas.height, n = yt(e);
  if (!n && e.state.view_mode === "camera" && e.state.guides !== !1) {
    t.save(), t.strokeStyle = "#ffffff33", t.lineWidth = 1, t.beginPath();
    for (const s of [a / 3, 2 * a / 3])
      t.moveTo(s, 0), t.lineTo(s, o);
    for (const s of [o / 3, 2 * o / 3])
      t.moveTo(0, s), t.lineTo(a, s);
    t.moveTo(a / 2 - 14, o / 2), t.lineTo(a / 2 + 14, o / 2), t.moveTo(a / 2, o / 2 - 14), t.lineTo(a / 2, o / 2 + 14), t.stroke(), t.restore();
  }
  if (!n && e.state.view_mode === "camera" && e.state.safe_areas && (t.save(), t.strokeStyle = "#00d2d388", t.lineWidth = 1, t.setLineDash([4, 4]), t.strokeRect(a * 0.05, o * 0.05, a * 0.9, o * 0.9), t.strokeStyle = "#feca5788", t.strokeRect(a * 0.1, o * 0.1, a * 0.8, o * 0.8), t.restore()), !n && e.state.view_mode === "camera" && cl(t, e.state, a, o), !n && e.state.show_gizmo)
    try {
      e.drawTransformGizmo();
    } catch (s) {
      console.warn("[OmniCam Gizmo Error]", s);
    }
  if (!n && e.boxSelection) {
    const { start: s, current: i } = e.boxSelection;
    t.save(), t.fillStyle = "rgba(74,163,239,.14)", t.strokeStyle = "#4aa3ef", t.lineWidth = 1.5, t.setLineDash([6, 4]), t.fillRect(s[0], s[1], i[0] - s[0], i[1] - s[1]), t.strokeRect(s[0], s[1], i[0] - s[0], i[1] - s[1]), t.restore();
  }
  if (!n && e.state.show_radar)
    try {
      Ym(e, t, a, o);
    } catch (s) {
      console.error("[OmniCam] radar overlay failed", s), e.radarError = String(s?.message || s);
    }
  if (!n && e.state.view_mode !== "camera" && a > 1 && o > 1) {
    const s = Math.hypot(a, o) / 2, i = t.createRadialGradient(a / 2, o / 2, s * 0.62, a / 2, o / 2, s);
    i.addColorStop(0, "rgba(0,0,0,0)"), i.addColorStop(1, "rgba(0,0,0,0.28)"), t.save(), t.fillStyle = i, t.fillRect(0, 0, a, o), t.restore();
  }
  if (!(n && En(e.state.guide_capture_style))) {
    if (e.state.burn_in) {
      const s = e.viewportCamera();
      t.save(), t.fillStyle = "#000b", t.fillRect(0, o - 34, a, 34), t.fillStyle = "#fff", t.font = `${Math.max(12, Math.round(o * 0.025))}px monospace`, t.fillText(`F ${e.frame}/${e.state.duration_frames - 1}  ${e.state.fps}fps  FOV ${s.fov.toFixed(1)}`, 12, o - 12), t.restore();
    }
    n && e.state.playblast_labels && _h(e);
  }
}
async function Bh(e, { signal: t } = {}) {
  if (!e?.fetchApi) throw new TypeError("A ComfyUI API client is required");
  const a = await e.fetchApi("/majoor/omnicam/capabilities", { signal: t });
  if (!a.ok) throw new Error(`Capabilities request failed (${a.status || "unknown"})`);
  return a.json();
}
function Wh(e) {
  const t = Array.isArray(e) ? e : [];
  if (!t.length) return { tone: "ok", label: "Core ready" };
  const a = t.length;
  return {
    tone: t.some((o) => o?.severity === "error") ? "error" : "warn",
    label: a === 1 ? "1 optional adapter issue" : `${a} optional adapter issues`
  };
}
async function Vh(e) {
  const t = e.root.querySelector('[data-role="setup-badge"]'), a = e.root.querySelector('[data-role="setup-issues"]');
  if (!t || !a) return;
  let o;
  try {
    o = await Bh(st);
  } catch {
    return;
  }
  e.adapterCapabilities = o;
  const n = o.diagnostic?.issues || [], s = Wh(n);
  if (t.hidden = !1, !n.length) {
    t.className = `setup-badge ${s.tone}`, t.textContent = r("Core ready"), a.innerHTML = "";
    return;
  }
  t.className = `setup-badge ${s.tone}`, t.textContent = n.length === 1 ? r("1 optional adapter issue") : r("{count} optional adapter issues").replace("{count}", String(n.length)), a.innerHTML = "";
  for (const i of n) {
    const c = document.createElement("div");
    c.className = "setup-issue";
    const l = document.createElement("span");
    if (l.textContent = `• ${i.message} `, c.appendChild(l), i.docs) {
      const d = document.createElement("a");
      d.href = i.docs, d.target = "_blank", d.rel = "noopener noreferrer", d.textContent = r("Setup docs"), c.appendChild(d);
    }
    a.appendChild(c);
  }
}
const Hh = 1, nn = 0.01, Uh = 0.4, Gh = 3, Xh = 120, Yh = 20, Zh = 4, Jh = 0.25, Qh = 0.5;
function eu(e, t, a) {
  const o = nt(Le(t.camera.position, e.camera.position)), n = t.frame - e.frame, s = n / a, i = s > 1e-9 ? o / s : 1 / 0;
  return { distance: o, frames: n, duration: s, speed: i };
}
function tu(e, t = 24) {
  const a = Array.isArray(e) ? [...e].sort((n, s) => n.frame - s.frame) : [], o = [];
  for (let n = 1; n < a.length; n += 1) {
    const s = eu(a[n - 1], a[n], t);
    o.push({ frameStart: a[n - 1].frame, frameEnd: a[n].frame, ...s });
  }
  return o;
}
function sn(e, t, a) {
  return Math.atan2(e[2] - a, e[0] - t) * 180 / Math.PI;
}
function au({ keys: e, fps: t = 24, objects: a = [] } = {}) {
  const o = Array.isArray(e) ? [...e].sort((c, l) => c.frame - l.frame) : [], n = [];
  if (o.length < 2) return n;
  const s = tu(o, t);
  for (const c of s)
    c.frames <= Hh && n.push({
      code: "NEAR_ZERO_DURATION",
      severity: "warning",
      frameStart: c.frameStart,
      frameEnd: c.frameEnd,
      message: `Keys at F${c.frameStart} and F${c.frameEnd} are only ${c.frames} frame(s) apart`
    }), c.distance < nn && c.duration >= Uh && n.push({
      code: "STATIC_SEGMENT",
      severity: "info",
      frameStart: c.frameStart,
      frameEnd: c.frameEnd,
      message: `Camera barely moves from F${c.frameStart} to F${c.frameEnd}`
    });
  const i = s.map((c) => c.speed).filter((c) => Number.isFinite(c));
  if (i.length) {
    const c = i.reduce((l, d) => l + d, 0) / i.length;
    if (c > 1e-6)
      for (const l of s)
        Number.isFinite(l.speed) && l.speed > c * Gh && n.push({
          code: "SPEED_SPIKE",
          severity: "warning",
          frameStart: l.frameStart,
          frameEnd: l.frameEnd,
          message: `Speed spike F${l.frameStart}-F${l.frameEnd}`
        });
  }
  for (let c = 1; c < o.length - 1; c += 1) {
    const l = Le(o[c].camera.position, o[c - 1].camera.position), d = Le(o[c + 1].camera.position, o[c].camera.position), p = nt(l), f = nt(d);
    if (p < 1e-6 || f < 1e-6) continue;
    const b = Math.max(-1, Math.min(1, ec(l, d) / (p * f))), m = Math.acos(b) * 180 / Math.PI;
    m >= Xh && n.push({
      code: "HARD_DIRECTION_CHANGE",
      severity: "notice",
      frameStart: o[c - 1].frame,
      frameEnd: o[c + 1].frame,
      message: `Sharp direction change at F${o[c].frame} (${Math.round(m)}°)`
    });
  }
  if (o.length >= Zh) {
    const c = o.reduce((m, h) => m + h.camera.position[0], 0) / o.length, l = o.reduce((m, h) => m + h.camera.position[2], 0) / o.length, d = o[0].camera.position, p = o[o.length - 1].camera.position;
    let f = Math.abs(sn(p, c, l) - sn(d, c, l)) % 360;
    f > 180 && (f = 360 - f);
    const b = nt(Le(p, d));
    f <= Yh && b > nn && n.push({
      code: "ORBIT_NOT_CLOSED",
      severity: "notice",
      frameStart: o[0].frame,
      frameEnd: o[o.length - 1].frame,
      message: `Path nearly returns to its start but does not close (gap ${b.toFixed(2)}m)`
    });
  }
  if (Array.isArray(a) && a.length)
    for (const c of o)
      for (const l of a) {
        if (!l || !Array.isArray(l.position)) continue;
        const d = Number.isFinite(Number(l.radius)) ? Number(l.radius) : Qh;
        nt(Le(c.camera.position, l.position)) < d + Jh && n.push({
          code: "CAMERA_NEAR_OBJECT",
          severity: "warning",
          frameStart: c.frame,
          frameEnd: c.frame,
          message: `Camera passes near ${l.name || l.id || "an object"} at F${c.frame}`
        });
      }
  return n.sort((c, l) => c.frameStart - l.frameStart);
}
function bs(e, t, a = null, o = null) {
  const n = Array.isArray(e) ? e : [];
  return n.find((s) => s.frame === t) || (a !== null ? n.find((s) => s.frame === a) : null) || (o !== null ? n.find((s) => s.frame === o) : null) || null;
}
function hr(e, t) {
  return (t || e.activeCameraTrack?.())?.target_object_id || e.state.target_object_id || null;
}
function ur(e, t) {
  const a = t || e.activeCameraTrack?.(), o = a?.aim_bone ?? (a?.id === e.state.active_camera_id ? e.state.aim_bone : null);
  return typeof o == "string" && o ? o : null;
}
function ou(e, t = hr(e)) {
  if (!t) return [];
  const a = e.state.objects.find((o) => o.id === t);
  return !a || a.type !== "model" && a.type !== "glb" ? [] : e.webgl?.listObjectBones?.(t) || [];
}
function gs(e, t, a) {
  const o = hr(e, t), n = ur(e, t);
  if (!o || !n) return null;
  const s = e.state.objects.find((d) => d.id === o);
  if (!s || s.enabled === !1) return null;
  const i = e.webgl?.sampleModelPoint?.(o, n, a, e.state.fps || 24);
  if (!i) return null;
  const l = (t || e.activeCameraTrack?.())?.target_offset || e.state.target_offset || [0, 0, 0];
  return [i[0] + (l[0] || 0), i[1] + (l[1] || 0), i[2] + (l[2] || 0)];
}
function ru(e, t, a) {
  const o = t.type === "model" || t.type === "glb" ? e.webgl?.sampleModelPoint?.(t.id, null, a, e.state.fps || 24) : null;
  return o || (t.keyframes?.length ? io(t, a).position : t.position || [0, 1.5, 0]);
}
function At(e, t, a, o) {
  if (!a) return a;
  const n = gs(e, t, o);
  return n && (a.target = n), a;
}
function nu(e, t) {
  const a = t || null;
  e.checkpoint("Change aim bone");
  const o = e.activeCameraTrack();
  o.aim_bone = a, o.id === e.state.active_camera_id && (e.state.aim_bone = a), e.setFrame(e.frame), e.serialize(), e.refreshInspector(), e.render(), e.setStatus(a ? r("Aiming at bone {bone}").replace("{bone}", a) : r("Aiming at the whole object"));
}
function su(e, { perFrame: t = !1 } = {}) {
  const a = e.activeCameraTrack(), o = hr(e, a), n = ur(e, a);
  if (!o || !n) return e.bakeAimToKeyframes();
  const s = e.state.objects.find((c) => c.id === o);
  if (!s || !a.keyframes?.length) return;
  e.checkpoint(t ? "Bake aim per frame" : "Bake aim to keyframes");
  const i = (c) => gs(e, a, c) || ru(e, s, c);
  if (t) {
    const c = a.keyframes[0].frame, l = a.keyframes[a.keyframes.length - 1].frame, d = new Map(a.keyframes.map((p) => [p.frame, p]));
    for (let p = c; p <= l; p++) {
      const b = d.get(p) || { frame: p, camera: _e(a, p, e.state.objects), interpolation: "linear" };
      b.camera.target = [...i(p)], d.set(p, b);
    }
    a.keyframes = [...d.values()].sort((p, f) => p.frame - f.frame);
  } else
    for (const c of a.keyframes) c.camera.target = [...i(c.frame)];
  a.id === e.state.active_camera_id && (e.state.keyframes = a.keyframes), e.setFrame(e.frame), e.serialize(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Aim baked on bone {bone} ({count} keys)").replace("{bone}", n).replace("{count}", String(a.keyframes.length)));
}
function iu(e) {
  const t = e.root?.querySelector('[data-role="camera-aim-bone-row"]'), a = e.root?.querySelector('[data-role="camera-aim-bone"]');
  if (!a) return;
  const o = ou(e);
  t && (t.hidden = o.length === 0);
  const n = ur(e) || "";
  a.innerHTML = "";
  const s = document.createElement("option");
  s.value = "", s.textContent = r("Whole object"), a.appendChild(s);
  for (const i of o) {
    const c = document.createElement("option");
    c.value = i, c.textContent = i, a.appendChild(c);
  }
  if (n && !o.includes(n)) {
    const i = document.createElement("option");
    i.value = n, i.textContent = `${n} — ${r("missing")}`, a.appendChild(i);
  }
  a.value = n;
}
function cu(e, t, a) {
  if (a.querySelector("input")) return;
  const o = document.createElement("input");
  o.type = "text", o.className = "oc-inline-rename", o.value = t.name || t.type, o.style.cssText = "width:100%;font:inherit;padding:0 2px;box-sizing:border-box";
  const n = a.textContent;
  a.textContent = "", a.appendChild(o), o.focus(), o.select();
  let s = !1;
  const i = (l) => {
    if (s) return;
    s = !0, o.removeEventListener("blur", c);
    const d = o.value.trim().slice(0, 80);
    l && d && d !== t.name ? (e.checkpoint("Rename object"), t.name = d, e.serialize(), e.refreshObjects(), e.refreshKeys?.(), e.setStatus(r("Object renamed: {name}").replace("{name}", t.name))) : a.textContent = n;
  }, c = () => i(!0);
  o.addEventListener("blur", c), o.addEventListener("keydown", (l) => {
    l.stopPropagation(), l.key === "Enter" ? (l.preventDefault(), i(!0)) : l.key === "Escape" && (l.preventDefault(), i(!1));
  }), o.addEventListener("pointerdown", (l) => l.stopPropagation()), o.addEventListener("dblclick", (l) => l.stopPropagation());
}
function vs(e) {
  const t = e.root.querySelector('[data-role="objects"]');
  if (!t) return;
  t.innerHTML = "", t.onkeydown = (b) => {
    if (b.key === "ArrowUp" || b.key === "ArrowDown") {
      const m = [...t.querySelectorAll('.scene-item[role="button"]')], h = m.indexOf(document.activeElement);
      if (h >= 0) {
        b.preventDefault();
        const v = b.key === "ArrowDown" ? Math.min(m.length - 1, h + 1) : Math.max(0, h - 1);
        v !== h && (m[v].focus(), m[v].click(), m[v].scrollIntoView?.({ block: "nearest", behavior: "smooth" }));
      }
    }
  };
  const a = e.outlinerCategoryFilter || "all", o = e.root.querySelectorAll('[data-role="outliner-filter-chips"] .oc-chip');
  for (const b of o)
    b.classList.toggle("active", (b.dataset.filter || "all") === a);
  const n = (b, m, h, v, u = "") => {
    const w = document.createElement("button");
    return w.type = "button", w.className = h ? "scene-action-btn is-on" : "scene-action-btn", h && (w.style.cssText = u || `color:${oe.warning};border-color:${oe.warning};background:${oe.warningSoft}`), w.title = r(m), w.innerHTML = `<i class="pi ${b}" style="font-size:10px"></i>`, w.addEventListener("click", (g) => {
      g.stopPropagation(), v(g);
    }), w;
  }, s = (e.outlinerFilter || "").trim().toLowerCase(), i = (b) => !s || String(b || "").toLowerCase().includes(s), c = (b, m, h) => {
    const v = !!(e.outlinerCollapsedSections?.has(h) && !s), u = document.createElement("div");
    return u.className = "scene-section-header", u.dataset.section = h, u.innerHTML = `
      <i class="pi ${v ? "pi-chevron-right" : "pi-chevron-down"}" style="font-size:9px;color:var(--oc-text-dim)"></i>
      <span class="scene-section-title">${b}</span>
      <span class="scene-section-count">(${m})</span>
    `, u.addEventListener("click", () => {
      e.outlinerCollapsedSections ||= /* @__PURE__ */ new Set(), e.outlinerCollapsedSections.has(h) ? e.outlinerCollapsedSections.delete(h) : e.outlinerCollapsedSections.add(h), vs(e);
    }), { header: u, isCollapsed: v };
  }, l = (b) => ["sun_light", "point_light", "spot_light"].includes(b), d = a === "all" || a === "cameras" || a === "hidden" && e.state.cameras.some((b) => b.muted), p = a === "all" || a === "objects" || a === "lights" || a === "hidden" && e.state.objects.some((b) => b.enabled === !1);
  if (d) {
    const b = e.state.cameras.filter((v) => !(!i(v.name) || a === "hidden" && !v.muted)), { header: m, isCollapsed: h } = c(r("Cameras"), b.length, "cameras");
    if (t.appendChild(m), !h)
      for (const v of b) {
        const u = document.createElement("div");
        u.role = "button", u.tabIndex = 0, u.dataset.cameraId = v.id;
        const w = v.id === e.state.active_camera_id, g = v.id === e.state.playblast_camera_id, x = e.selectedEntity === "camera" && w;
        u.setAttribute("aria-selected", String(x)), u.className = `scene-item${x ? " selected" : ""}${w && !x ? " active-view" : ""}`;
        const y = document.createElement("i");
        y.className = "pi pi-video", y.style.cssText = `color:${oe.typeCamera}`;
        const _ = document.createElement("span");
        if (_.className = "scene-item-label", x || w) {
          const M = document.createElement("span");
          M.style.cssText = `color:var(${x ? "--oc-warn-text" : "--oc-ok-text"});font-weight:700`, M.textContent = x ? "● " : "○ ", _.appendChild(M);
        }
        if (_.appendChild(document.createTextNode(v.name)), g) {
          const M = document.createElement("span");
          M.style.cssText = "color:var(--oc-warn-text)", M.title = "Playblast Output", M.textContent = " ★", _.appendChild(M);
        }
        if (v.muted) {
          const M = document.createElement("span");
          M.style.opacity = ".6", M.textContent = " (muted)", _.appendChild(M);
        }
        const C = document.createElement("div");
        C.className = "scene-item-actions", C.appendChild(n("pi-star", "Solo track", v.solo, () => {
          e.checkpoint("Solo track"), v.solo = !v.solo, e.serialize(), e.refreshObjects(), e.renderCameraView();
        }, `color:${oe.warning};border-color:${oe.warning};background:${oe.warningSoft}`)), C.appendChild(n("pi-volume-off", "Mute track", v.muted, () => {
          e.checkpoint("Mute track"), v.muted = !v.muted, e.serialize(), e.refreshObjects(), e.renderCameraView();
        }, `color:${oe.error};border-color:${oe.error};background:${oe.errorSoft}`)), C.appendChild(n("pi-lock", "Lock track", v.locked, () => {
          e.checkpoint("Lock track"), v.locked = !v.locked, e.serialize(), e.refreshObjects(), e.renderCameraView();
        })), (v.keyframes || []).length >= 1 && C.appendChild(n(
          "pi-arrows-alt",
          "Select whole path (move / scale / rotate)",
          e.selectedEntity === "camera_path" && w,
          () => {
            e.activateCamera(v.id), e.selectCameraPath();
          }
        )), C.appendChild(n("pi-ellipsis-v", "Camera actions", !1, (M) => e.openCameraContext(M, v.id, !1))), u.append(y, _, C), u.title = x ? r("Currently selected for editing") : g ? r("Active playblast camera") : r("Click to select & activate this camera");
        const T = () => {
          e.finishCameraEdit(), e.selectedEntity = "camera", e.selectedObjectId = null, e.editingKeyFrame = null, e.activateCamera(v.id), e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Camera: {value1}", { value1: v.name }));
        };
        u.addEventListener("contextmenu", (M) => {
          M.preventDefault(), M.stopPropagation(), e.openCameraContext(M, v.id, !1);
        }), u.addEventListener("keydown", (M) => {
          (M.key === "Enter" || M.key === " ") && (M.preventDefault(), T());
        }), t.appendChild(u);
      }
  }
  if (p) {
    const b = new Map(e.state.objects.map((y) => [y.id, y])), m = /* @__PURE__ */ new Map(), h = [];
    for (const y of e.state.objects)
      y.parent_id && b.has(y.parent_id) ? (m.has(y.parent_id) || m.set(y.parent_id, []), m.get(y.parent_id).push(y)) : h.push(y);
    const v = [], u = (y, _) => {
      v.push({ object: y, level: _ });
      const C = m.get(y.id) || [];
      for (const T of C) u(T, _ + 1);
    };
    for (const y of h) u(y, 0);
    const w = v.filter(({ object: y }) => {
      const _ = [y.name, y.type, ...y.tags || [], y.asset_kind, y.asset_id].filter(Boolean).join(" ");
      return !(!i(_) || a === "lights" && !l(y.type) || a === "objects" && l(y.type) || a === "hidden" && y.enabled !== !1);
    }), { header: g, isCollapsed: x } = c(a === "lights" ? r("Lights") : r("Objects"), w.length, "objects");
    if (t.appendChild(g), !x)
      for (const { object: y, level: _ } of w) {
        const C = document.createElement("div");
        C.role = "button", C.tabIndex = 0, C.dataset.objectId = y.id;
        const T = e.selectedEntity === "object" && (y.id === e.selectedObjectId || e.selectedObjectIds?.has?.(y.id)), M = e.selectedEntity === "object" && y.id === e.selectedObjectId;
        C.setAttribute("aria-selected", String(T)), C.className = `scene-item${T ? " selected" : ""}${M ? " primary" : ""}${_ > 0 && !s ? " scene-item-child" : ""}`, _ > 0 && !s && (C.style.paddingLeft = `${_ * 16 + 6}px`);
        const L = y.type === "card" ? { icon: "pi-image", color: oe.typeReferenceCard } : y.type === "model" || y.type === "glb" ? { icon: "pi-box", color: oe.typePointCloud } : y.type === "ground" ? { icon: "pi-minus", color: oe.typeGroundPlane } : y.type === "sun_light" ? { icon: "pi-sun", color: oe.typeLight } : y.type === "point_light" ? { icon: "pi-bolt", color: oe.typeLight } : y.type === "spot_light" ? { icon: "pi-compass", color: oe.typeLight } : y.type === "human" ? { icon: "pi-user", color: oe.success } : y.type === "cube" ? { icon: "pi-stop", color: oe.typeGeometry } : y.type === "sphere" ? { icon: "pi-circle", color: oe.typeGeometry } : y.type === "cylinder" ? { icon: "pi-database", color: oe.typeGeometry } : y.type === "torus" ? { icon: "pi-circle", color: oe.typeGeometry } : y.type === "pyramid" ? { icon: "pi-play", color: oe.typeGeometry } : { icon: "pi-plus", color: oe.typeGeometry }, D = y.enabled !== !1, A = !!y.load_error, P = document.createElement("i");
        P.className = `pi ${A ? "pi-exclamation-triangle" : L.icon}`, P.style.cssText = A ? "color:var(--oc-danger-text)" : D ? `color:${L.color}` : "opacity:.4";
        const S = document.createElement("span");
        S.className = "scene-item-label";
        const E = document.createElement("span");
        E.style.cssText = A ? `color:${oe.error}` : D ? "" : "opacity:.5;text-decoration:line-through", E.textContent = y.name || y.type, E.title = r("Double-click to rename"), E.addEventListener("dblclick", (I) => {
          I.preventDefault(), I.stopPropagation(), cu(e, y, E);
        }), S.appendChild(E);
        const K = Array.isArray(y.tags) ? y.tags : [];
        if (K.length) {
          const I = document.createElement("span");
          I.className = "scene-item-tags";
          for (const U of K.slice(0, 2)) {
            const $ = document.createElement("span");
            $.className = "scene-item-tag", $.textContent = U, I.appendChild($);
          }
          if (K.length > 2) {
            const U = document.createElement("span");
            U.className = "scene-item-tag scene-item-tag-more", U.textContent = `+${K.length - 2}`, I.appendChild(U);
          }
          S.appendChild(I);
        }
        if (A) {
          const I = document.createElement("span");
          I.style.cssText = "color:var(--oc-danger-text);font-weight:700", I.textContent = " [Format!]", S.appendChild(I);
        }
        const W = document.createElement("div");
        W.className = "scene-item-actions", W.appendChild(n(D ? "pi-eye" : "pi-eye-slash", D ? "Hide object (Alt+Click to Isolate)" : "Show object (Alt+Click to Isolate)", !D, (I) => {
          if (I?.altKey) {
            if (e.checkpoint("Isolate object"), e._isolatedObjectId === y.id) {
              e._isolatedObjectId = null;
              const $ = e._isolationSnapshot;
              for (const V of e.state.objects)
                V.enabled = $ && Object.prototype.hasOwnProperty.call($, V.id) ? $[V.id] : !0;
              e._isolationSnapshot = null, e.setStatus?.(r("Isolation cleared"));
            } else {
              e._isolationSnapshot || (e._isolationSnapshot = Object.fromEntries(e.state.objects.map(($) => [$.id, $.enabled !== !1]))), e._isolatedObjectId = y.id;
              for (const $ of e.state.objects) $.enabled = $.id === y.id;
              e.setStatus?.(r("Isolated: {name}").replace("{name}", y.name || y.type));
            }
            e.serialize(), e.refreshObjects(), e.requestRender?.();
          } else
            e.toggleObject(y.id);
        }, `color:${oe.error};opacity:.7`)), W.appendChild(n(y.locked ? "pi-lock" : "pi-lock-open", "Lock object", y.locked, () => sr(e, y))), W.appendChild(n("pi-copy", "Duplicate object", !1, () => e.duplicateObject?.(y.id))), y.id !== "subject" && W.appendChild(n("pi-trash", "Delete object", !1, () => e.deleteObject?.(y.id))), W.appendChild(n("pi-ellipsis-v", "Object actions", !1, (I) => e.openObjectContext(I, y.id))), C.append(P, S, W), C.title = r("Click to select · Double-click to toggle visibility · Right-click for actions");
        const R = (I = {}) => {
          if (I.altKey && y.id !== "subject") return void e.deleteObject(y.id);
          if (e.finishCameraEdit(), e.selectedEntity = "object", e.selectedObjectIds ||= /* @__PURE__ */ new Set(), I.ctrlKey || I.metaKey)
            e.selectedObjectIds.has(y.id) ? e.selectedObjectIds.delete(y.id) : e.selectedObjectIds.add(y.id), e.outlinerAnchorId = y.id;
          else if (I.shiftKey && e.outlinerAnchorId && e.state.objects.some(($) => $.id === e.outlinerAnchorId)) {
            const $ = e.state.objects.map((J) => J.id), V = $.indexOf(e.outlinerAnchorId), H = $.indexOf(y.id);
            e.selectedObjectIds = new Set($.slice(Math.min(V, H), Math.max(V, H) + 1));
          } else
            e.selectedObjectIds = /* @__PURE__ */ new Set([y.id]), e.outlinerAnchorId = y.id;
          e.selectedObjectId = e.selectedObjectIds.has(y.id) ? y.id : [...e.selectedObjectIds].at(-1) || null, e.selectedEntity = e.selectedObjectIds.size ? "object" : "camera", e.selectedKeyFrame = e.selectedObjectId ? y.keyframes?.find(($) => $.frame === e.frame)?.frame ?? null : null, e.editingKeyFrame = null;
          for (const $ of t.querySelectorAll(".scene-item")) {
            const V = !!($.dataset.objectId && e.selectedObjectIds.has($.dataset.objectId)), H = !!($.dataset.objectId && $.dataset.objectId === e.selectedObjectId);
            $.classList.toggle("selected", V), $.classList.toggle("primary", H), $.dataset.objectId && $.setAttribute("aria-selected", String(V));
          }
          const U = e.root.querySelector('[data-role="outliner-batch-bar"]');
          if (U) {
            const $ = e.selectedObjectIds?.size || 0;
            U.hidden = $ < 2;
            const V = U.querySelector('[data-role="batch-count"]');
            V && (V.textContent = `${$} ${r("selected")}`);
          }
          e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Selected: {value1}", { value1: y.name || y.type }));
        };
        C.addEventListener("dblclick", () => e.toggleObject(y.id)), C.addEventListener("contextmenu", (I) => {
          I.preventDefault(), I.stopPropagation(), e.openObjectContext(I, y.id);
        }), C.addEventListener("keydown", (I) => {
          (I.key === "Enter" || I.key === " ") && (I.preventDefault(), R(I));
        }), t.appendChild(C);
      }
  }
  const f = e.root.querySelector('[data-role="outliner-batch-bar"]');
  if (f) {
    const b = e.selectedObjectIds?.size || 0;
    f.hidden = b < 2;
    const m = f.querySelector('[data-role="batch-count"]');
    m && (m.textContent = `${b} ${r("selected")}`);
  }
  e.refreshInspector();
}
function Mo(e, t, a, o) {
  e && document.activeElement !== e && (e.__omnicamOptionSig !== t && (e.__omnicamOptionSig = t, e.replaceChildren(...a())), e.value = o);
}
function Et(e, t) {
  const a = document.createElement("option");
  return a.value = e, a.textContent = t, a;
}
function lu(e, t) {
  e.checkpoint("Create object");
  const a = `${t}_${Date.now().toString(36)}`, o = t === "ground", n = t === "human", s = t === "card", i = t === "cylinder", c = t === "torus", l = t === "pyramid", d = t === "sun_light", p = t === "point_light", f = t === "spot_light";
  let b;
  n ? b = r("Human Proxy") : s ? b = r("Card") : i ? b = r("Cylinder") : c ? b = r("Torus") : l ? b = r("Pyramide") : d ? b = r("Sun light") : p ? b = r("Point light") : f ? b = r("Spot light") : b = t[0].toUpperCase() + t.slice(1);
  let m;
  o ? m = [12, 0.1, 12] : n ? m = [0.7, 1.8, 0.4] : s ? m = [2, 3] : m = [1.5, 1.5, 1.5];
  let h = [0, 0, 0], v = [0, 0, 0], u = "#8c929b", w, g, x, y;
  d ? (h = [5, 8.5, 4], v = [-55, 35, 0], u = "#fff6ec", w = 2.2, g = !0) : p ? (h = [0, 3, 0], u = "#ffffff", w = 2, g = !1) : f && (h = [0, 4, 0], v = [-60, 0, 0], u = "#ffffff", w = 3, x = 45, y = 0.25, g = !0);
  const _ = {
    id: a,
    type: t,
    name: b,
    position: h,
    rotation: v,
    size: m,
    color: u,
    material_mode: o ? "checker" : "textured",
    ...w !== void 0 ? { intensity: w } : {},
    ...g !== void 0 ? { cast_shadow: g } : {},
    ...x !== void 0 ? { cone_angle: x } : {},
    ...y !== void 0 ? { penumbra: y } : {},
    keyframes: [],
    enabled: !0
  };
  e.state.objects.push(_), e.selectedEntity = "object", e.selectedObjectId = a, e.selectedObjectIds = /* @__PURE__ */ new Set([a]), e.selectedKeyFrame = null, e.serialize(), e.refreshObjects(), e.refreshKeys(), e.render();
}
async function du(e, t) {
  const a = e.state.objects.find((n) => n.id === t);
  if (!a) return;
  const o = (await zt(e, r("Rename object"), r("Object name"), a.name || a.type))?.trim();
  e.disposed || !e.state.objects.includes(a) || !o || o === a.name || (e.checkpoint("Rename object"), a.name = o.slice(0, 80), e.serialize(), e.refreshObjects(), e.refreshKeys(), e.setStatus(r("Object renamed: {value1}", { value1: a.name })));
}
function ys(e, t) {
  const a = e.state.objects.find((n) => n.id === t);
  if (!a) return;
  e.checkpoint("Duplicate object");
  const o = JSON.parse(JSON.stringify(a));
  o.id = `${a.type}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`, o.name = `${a.name || a.type} Copy`, o.position = je(o.position || [0, 0, 0], [0.35, 0, 0.35]), (o.type === "model" || o.type === "glb") && e.modelUrlsById.has(a.id) ? e.modelUrlsById.set(o.id, e.modelUrlsById.get(a.id)) : o.type === "card" && e.cardMediaById.has(a.id) && Qe(e, o.id, e.cardMediaById.get(a.id), !1, o.asset || e.cardMediaAssetById?.get?.(a.id) || ""), e.state.objects.push(o), e.selectedEntity = "object", e.selectedObjectId = o.id, e.selectedObjectIds = /* @__PURE__ */ new Set([o.id]), e.serialize(), e.refreshObjects(), e.refreshKeys(), e.render(), e.setStatus(r("{value1} added", { value1: o.name }));
}
function mu(e, t) {
  const a = e.state.objects.find((o) => o.id === t);
  a && (e.checkpoint(a.enabled === !1 ? "Show object" : "Hide object"), a.enabled = a.enabled === !1, e.serialize(), e.refreshObjects(), e.render(), e.setStatus(r("{value1} {value2}", { value1: a.name || a.type, value2: a.enabled ? "shown" : "hidden" })));
}
async function xs(e, t) {
  if (t === "subject") return e.setStatus(r("The subject card cannot be deleted"));
  const a = e.state.objects.find((o) => o.id === t);
  if (a && await xt(e, r("Delete object"), r("Delete {value1} and its {value2} keyframe(s)?", { value1: a.name || a.type, value2: (a.keyframes || []).length })) && !(e.disposed || !e.state.objects.includes(a))) {
    e.checkpoint("Delete object");
    for (const o of e.state.objects) o.parent_id === t && (o.parent_id = null);
    e.state.objects = e.state.objects.filter((o) => o.id !== t), e.selectedObjectIds?.delete(t), e.removeObjectResources(t), e.selectedObjectId === t && (e.selectedEntity = "camera", e.selectedObjectId = null, e.selectedKeyFrame = e.state.keyframes.find((o) => o.frame === e.frame)?.frame ?? null), e.serialize(), e.refreshObjects(), e.refreshKeys(), e.render(), e.setStatus(r("{value1} deleted", { value1: a.name || a.type }));
  }
}
async function pu(e) {
  const t = [...e.selectedObjectIds?.size ? e.selectedObjectIds : [e.selectedObjectId]].filter((n) => n && n !== "subject" && e.state.objects.some((s) => s.id === n));
  if (!t.length) {
    e.selectedObjectId === "subject" && e.setStatus(r("The subject card cannot be deleted"));
    return;
  }
  if (t.length === 1) return xs(e, t[0]);
  const a = r("Delete {count} objects and their keyframes?").replace("{count}", String(t.length));
  if (!await xt(e, r("Delete objects"), a) || e.disposed) return;
  e.checkpoint("Delete objects");
  const o = new Set(t);
  for (const n of e.state.objects) n.parent_id && o.has(n.parent_id) && (n.parent_id = null);
  e.state.objects = e.state.objects.filter((n) => !o.has(n.id));
  for (const n of t) e.removeObjectResources(n);
  e.selectedObjectIds?.clear?.(), e.selectedObjectId = null, e.selectedEntity = "camera", e.selectedKeyFrame = e.state.keyframes.find((n) => n.frame === e.frame)?.frame ?? null, e.serialize(), e.refreshObjects(), e.refreshKeys(), e.render(), e.setStatus(r("{count} objects deleted").replace("{count}", String(t.length)));
}
function fu(e) {
  e.checkpoint("Create media card");
  const t = `card_${Date.now().toString(36)}`;
  e.state.objects.push({
    id: t,
    type: "card",
    name: `Media Card ${e.state.objects.filter((a) => a.type === "card").length + 1}`,
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    size: [2, 3],
    material_mode: "textured",
    keyframes: [],
    enabled: !0,
    asset: ""
  }), e.selectedEntity = "object", e.selectedObjectId = t, e.selectedObjectIds = /* @__PURE__ */ new Set([t]), e.selectedKeyFrame = null, e.serialize(), e.refreshObjects(), e.refreshKeys(), e.render(), e.root.querySelector('[data-role="file"]').click();
}
function Ot(e) {
  return e.selectedEntity === "object" && e.state.objects.find((t) => t.id === e.selectedObjectId) || null;
}
function cn(e, t) {
  const a = e('[data-role="curve-group"]');
  if (a)
    for (const o of a.options) {
      const n = t[o.value];
      n && (o.textContent = n);
    }
}
function hu(e) {
  const t = Ot(e), a = e.root.querySelector('[data-role="object-panel"]');
  a && (a.hidden = !t);
  const o = (P) => e.root.querySelector(P), n = e.activeCameraTrack();
  for (const P of e.root.querySelectorAll('[data-role="camera-target-object"]')) {
    const S = n.target_object_id || e.state.target_object_id || "", E = `T${Sr()}${e.state.objects.map((K) => `${K.id}\0${K.name || K.type}`).join("|")}`;
    Mo(P, E, () => [
      Et("", r("Manual Target (No Tracking)")),
      ...e.state.objects.map((K) => Et(K.id, `${r("Track:")} ${K.name || K.type}`))
    ], S);
  }
  iu(e);
  const s = [...e.camera.position, ...e.camera.target, e.camera.fov, e.camera.roll || 0, e.camera.near, e.camera.far, ...Zo(e.camera)];
  ["camera-px", "camera-py", "camera-pz", "camera-tx", "camera-ty", "camera-tz", "camera-fov", "camera-roll", "camera-near", "camera-far", "camera-rx", "camera-ry", "camera-rz"].forEach((P, S) => {
    for (const E of e.root.querySelectorAll(`[data-role="${P}"]`))
      document.activeElement !== E && (E.value = String(Math.round(s[S] * 1e4) / 1e4));
  });
  for (const P of e.root.querySelectorAll('[data-role="camera-type"]'))
    document.activeElement !== P && (P.value = e.camera.camera_type || "perspective");
  for (const P of e.root.querySelectorAll('[data-role="speed"]'))
    document.activeElement !== P && (P.value = String(e.cameraSpeed || 1));
  for (const P of e.root.querySelectorAll('[data-role="active-camera-select"]'))
    document.activeElement !== P && (P.value = e.state.active_camera_id);
  for (const P of e.root.querySelectorAll('[data-role="camera-color"]'))
    document.activeElement !== P && (P.value = n?.color || "#4aa3ef");
  if (!t) {
    const P = o('[data-role="object-recon-badge"]');
    P && (P.hidden = !0);
    const S = o('[data-role="selected-name"]');
    S && (S.textContent = `${n.name} · F${e.frame}`), cn(o, {
      camera: r("Camera (Position, Focal, Roll)"),
      position: r("Position XYZ"),
      target: r("Target XYZ"),
      lens: r("FOV / Roll / Zoom")
    }), e.rigMapper?.sync(), e.poseEditor?.sync(), e.motionEditor?.sync();
    return;
  }
  const i = o('[data-role="object-recon-badge"]');
  if (i) {
    const P = Zp(t);
    if (P) {
      i.hidden = !1;
      const S = P.semantic ? `${P.semantic} · ` : "";
      i.textContent = `${S}${P.label} (${Math.round(P.confidence * 100)}%)`, i.title = P.title, i.className = `oc-recon-badge oc-badge-${P.band}`;
    } else
      i.hidden = !0;
  }
  const c = o('[data-role="object-lock-toggle"]');
  if (c) {
    c.classList.toggle("locked", !!t.locked), c.title = t.locked ? r("Unlock object") : r("Lock object");
    const P = c.querySelector("i");
    P && (P.className = `pi ${t.locked ? "pi-lock" : "pi-lock-open"}`);
  }
  const l = t.position || [0, 0, 0], d = o('[data-role="selected-name"]');
  d && (d.textContent = t.name || t.type), cn(o, {
    camera: r("Position XYZ"),
    position: r("Position XYZ"),
    target: r("Rotation XYZ"),
    lens: r("Scale XYZ")
  });
  const p = t.rotation || [0, 0, 0], f = t.size || [1, 1, 1], b = {
    "object-x": l[0],
    "object-y": l[1],
    "object-z": l[2],
    "object-rx": p[0],
    "object-ry": p[1],
    "object-rz": p[2],
    "object-sx": f[0] ?? 1,
    "object-sy": f[1] ?? 1,
    "object-sz": f[2] ?? 1
  };
  for (const [P, S] of Object.entries(b))
    for (const E of e.root.querySelectorAll(`[data-role="${P}"]`))
      document.activeElement !== E && (E.value = String(Math.round(S * 1e4) / 1e4));
  for (const P of e.root.querySelectorAll('[data-role="object-material"]'))
    document.activeElement !== P && (P.value = t.material_mode || "textured");
  for (const P of e.root.querySelectorAll('[data-role="object-color"]'))
    document.activeElement !== P && (P.value = t.color || "#8c929b");
  for (const P of e.root.querySelectorAll('[data-role="object-light-color"]'))
    document.activeElement !== P && (P.value = t.color || "#ffffff");
  for (const P of e.root.querySelectorAll("[data-transform-mode]")) P.classList.toggle("active", P.dataset.transformMode === (e.state.gizmo_mode || "translate"));
  const m = o('[data-role="animation-row"]'), h = o('[data-role="animation-select"]'), v = o('[data-role="object-parent"]');
  if (v) {
    const P = t.id, S = /* @__PURE__ */ new Set([P]);
    let E = !0;
    for (; E; ) {
      E = !1;
      for (const R of e.state.objects)
        !S.has(R.id) && R.parent_id && S.has(R.parent_id) && (S.add(R.id), E = !0);
    }
    const K = e.state.objects.filter((R) => !S.has(R.id)), W = `P${Sr()}${P}${K.map((R) => `${R.id} ${R.name || R.type}`).join("|")}`;
    Mo(v, W, () => [
      Et("", r("No parent")),
      ...K.map((R) => Et(R.id, R.name || R.type))
    ], t.parent_id || "");
  }
  const u = ["sun_light", "point_light", "spot_light"].includes(t.type), w = t.type === "spot_light", g = o('[data-role="light-props-row"]');
  g && (g.hidden = !u);
  const x = o('[data-role="spot-props-row"]');
  x && (x.hidden = !w);
  const y = o('[data-role="material-row"]');
  y && (y.hidden = u);
  const _ = o('[data-role="scale-row"]');
  _ && (_.hidden = u);
  const C = o('[data-role="rotation-row"]');
  if (C && (C.hidden = t.type === "point_light"), u) {
    const P = o('[data-role="object-intensity"]');
    P && document.activeElement !== P && (P.value = String(t.intensity ?? (t.type === "sun_light" ? 2.2 : t.type === "spot_light" ? 3 : 2)));
    const S = o('[data-role="object-cast-shadow"]');
    if (S && (S.checked = t.cast_shadow !== !1), w) {
      const E = o('[data-role="object-cone-angle"]');
      E && document.activeElement !== E && (E.value = String(t.cone_angle ?? 45));
      const K = o('[data-role="object-penumbra"]');
      K && document.activeElement !== K && (K.value = String(t.penumbra ?? 0.25));
    }
  }
  const T = e.modelInfoById.get(t.id);
  if (m && (m.hidden = !T?.animations), h) {
    const P = T?.animationNames || [];
    Mo(h, `A${P.join("|")}`, () => P.map((S, E) => Et(String(E), S)), String(t.animation_index || 0));
  }
  const M = o('[data-role="object-tags"]');
  M && document.activeElement !== M && (M.value = (t.tags || []).join(", "));
  const L = o('[data-role="object-annotation"]');
  L && document.activeElement !== L && (L.value = t.annotation?.text || "");
  const D = o('[data-role="object-annotation-color"]');
  D && document.activeElement !== D && (D.value = t.annotation?.color || "#8d7ee8");
  const A = o('[data-role="object-annotation-anchor"]');
  A && document.activeElement !== A && (A.value = t.annotation?.anchor || "top"), e.rigMapper?.sync(), e.poseEditor?.sync(), e.motionEditor?.sync();
}
function uu(e) {
  const t = Ot(e);
  if (!t) return;
  if (t.locked) {
    e.setStatus?.(r("Object is locked"));
    return;
  }
  const a = (c, l) => {
    const d = e.root.querySelector(`[data-role="${c}"]`);
    if (!d || d.value === "") return l;
    const p = Number(d.value);
    return Number.isFinite(p) ? p : l;
  }, o = t.position || [0, 0, 0], n = t.rotation || [0, 0, 0], s = t.size || [1, 1, 1], i = globalThis.performance?.now?.() ?? Date.now();
  if ((e.lastObjectNumericEditId !== t.id || !Number.isFinite(e.lastObjectNumericEditAt) || i - e.lastObjectNumericEditAt > 300) && e.checkpoint?.("Edit object"), e.lastObjectNumericEditId = t.id, e.lastObjectNumericEditAt = i, t.position = [a("object-x", o[0]), a("object-y", o[1]), a("object-z", o[2])], t.rotation = [a("object-rx", n[0]), a("object-ry", n[1]), a("object-rz", n[2])], t.size = [Math.max(0.01, a("object-sx", s[0])), Math.max(0.01, a("object-sy", s[1])), Math.max(0.01, a("object-sz", s[2]))], ["sun_light", "point_light", "spot_light"].includes(t.type)) {
    const c = e.root.querySelector('[data-role="object-intensity"]');
    c && c.value !== "" && (t.intensity = Math.max(0, Number(c.value) || 0));
    const l = e.root.querySelector('[data-role="object-cast-shadow"]');
    if (l && (t.cast_shadow = l.checked), t.type === "spot_light") {
      const d = e.root.querySelector('[data-role="object-cone-angle"]');
      d && d.value !== "" && (t.cone_angle = G(Number(d.value) || 45, 1, 90));
      const p = e.root.querySelector('[data-role="object-penumbra"]');
      p && p.value !== "" && (t.penumbra = G(Number(p.value) || 0.25, 0, 1));
    }
  }
  e.commitObjectEdit(t), e.refreshObjects(), e.render();
}
function ws(e, t) {
  if (!t) return null;
  if (t.locked)
    return e.setStatus(r("{value1} is locked", { value1: t.name || t.type })), null;
  t.keyframes ||= [];
  let a = bs(
    t.keyframes,
    e.frame,
    e.state.auto_key ? null : e.selectedKeyFrame,
    e.state.auto_key ? null : e.editingKeyFrame
  );
  return e.state.auto_key ? (a || (a = { frame: e.frame, transform: qe(t), interpolation: e.root.querySelector('[data-role="interp"]')?.value || "ease" }, t.keyframes.push(a), t.keyframes.sort((o, n) => o.frame - n.frame), e.refreshKeys()), e.selectedKeyFrame = a.frame, e.editingKeyFrame = a.frame, e.updateKeyVisualState()) : a && (e.selectedKeyFrame = a.frame, e.updateKeyVisualState()), a;
}
function bu(e, t) {
  const a = ws(e, t);
  a && (a.transform = qe(t)), e.scheduleSerialize(), e.refreshKeyEditor(), e.updateKeyVisualState(), e.drawCurveEditor();
}
function ks(e) {
  const t = Zo(e.camera);
  ["camera-rx", "camera-ry", "camera-rz"].forEach((a, o) => {
    for (const n of e.root.querySelectorAll(`[data-role="${a}"]`))
      document.activeElement !== n && (n.value = String(Math.round(t[o] * 1e4) / 1e4));
  });
}
function gu(e) {
  ["camera-tx", "camera-ty", "camera-tz"].forEach((t, a) => {
    for (const o of e.root.querySelectorAll(`[data-role="${t}"]`))
      document.activeElement !== o && (o.value = String(Math.round(e.camera.target[a] * 1e4) / 1e4));
  });
}
function vu(e) {
  const t = globalThis.performance?.now?.() ?? Date.now();
  (!Number.isFinite(e.lastCameraHudEditAt) || t - e.lastCameraHudEditAt > 300) && e.checkpoint("Edit camera"), e.lastCameraHudEditAt = t;
  const a = (s, i) => {
    const c = e.root.querySelector(`[data-role="${s}"]`);
    if (!c || c.value === "") return i;
    const l = Number(c.value);
    return Number.isFinite(l) ? l : i;
  }, o = Zo(e.camera), n = [
    G(a("camera-rx", o[0]), -90, 90),
    a("camera-ry", o[1]),
    G(a("camera-rz", o[2]), -180, 180)
  ];
  e.beginCameraEdit(), tc(e.camera, n), e.commitCameraEdit(), e.finishCameraEdit(), ks(e), gu(e), e.render();
}
function yu(e) {
  const t = globalThis.performance?.now?.() ?? Date.now();
  (!Number.isFinite(e.lastCameraHudEditAt) || t - e.lastCameraHudEditAt > 300) && e.checkpoint("Edit camera"), e.lastCameraHudEditAt = t;
  const a = (o, n) => {
    const s = e.root.querySelector(`[data-role="${o}"]`);
    if (!s || s.value === "") return n;
    const i = Number(s.value);
    return Number.isFinite(i) ? i : n;
  };
  e.camera.position = [a("camera-px", e.camera.position[0]), a("camera-py", e.camera.position[1]), a("camera-pz", e.camera.position[2])], e.camera.target = [a("camera-tx", e.camera.target[0]), a("camera-ty", e.camera.target[1]), a("camera-tz", e.camera.target[2])], e.camera.fov = G(a("camera-fov", e.camera.fov), 5, 150), e.camera.roll = G(a("camera-roll", e.camera.roll || 0), -180, 180), e.camera.near = Math.max(1e-4, a("camera-near", e.camera.near)), e.camera.far = Math.max(e.camera.near + 1e-4, a("camera-far", e.camera.far)), e.beginCameraEdit(), e.commitCameraEdit(), e.finishCameraEdit(), ks(e), e.render();
}
function xu(e, t) {
  const a = Ot(e);
  if (!a) return;
  e.checkpoint("Set parent"), a.parent_id = t || null, e.serialize(), e.refreshObjects(), e.render();
  const o = e.state.objects.find((n) => n.id === t);
  e.setStatus(o ? r("{value1} parented to {value2}", { value1: a.name || a.type, value2: o.name || o.type }) : r("{value1} unparented", { value1: a.name || a.type }));
}
function wu(e, t) {
  const a = Ot(e);
  a && (e.checkpoint("Select animation"), a.animation_index = Math.max(0, t || 0), e.serialize(), e.webgl?.selectAnimation(a.id, t), e.setStatus(r("Animation: {value1}", { value1: e.modelInfoById.get(a.id)?.animationNames?.[t] || t + 1 })));
}
function ku(e, t) {
  e.objectUrls.revoke(t), Lt(e, t), e.modelUrlsById.delete(t), e.modelInfoById.delete(t), e.webgl?.removeModel(t);
}
function Su(e) {
  const t = [...e.selectedObjectIds?.size ? e.selectedObjectIds : [e.selectedObjectId]].filter((o) => o && e.state.objects.some((n) => n.id === o));
  if (!t.length) return [];
  if (t.length === 1)
    return ys(e, t[0]), e.selectedObjectId ? [e.selectedObjectId] : [];
  e.checkpoint("Duplicate objects");
  const a = [];
  return t.forEach((o, n) => {
    const s = e.state.objects.find((l) => l.id === o);
    if (!s) return;
    const i = JSON.parse(JSON.stringify(s));
    i.id = `${s.type}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`, i.name = `${s.name || s.type} Copy`;
    const c = 0.35 + n * 0.15;
    i.position = je(i.position || [0, 0, 0], [c, 0, c]), (i.type === "model" || i.type === "glb") && e.modelUrlsById.has(s.id) ? e.modelUrlsById.set(i.id, e.modelUrlsById.get(s.id)) : i.type === "card" && e.cardMediaById.has(s.id) && Qe(e, i.id, e.cardMediaById.get(s.id), !1, i.asset || e.cardMediaAssetById?.get?.(s.id) || ""), e.state.objects.push(i), a.push(i.id);
  }), a.length && (e.selectedEntity = "object", e.selectedObjectIds = new Set(a), e.selectedObjectId = a[a.length - 1], e.serialize(), e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Duplicated {count} objects").replace("{count}", String(a.length)))), a;
}
function ju(e, t = null) {
  const a = [...e.selectedObjectIds?.size ? e.selectedObjectIds : [e.selectedObjectId]].filter((s) => s && e.state.objects.some((i) => i.id === s));
  if (!a.length) return;
  const o = e.state.objects.find((s) => s.id === (e.selectedObjectId || a[0])), n = typeof t == "boolean" ? t : !(o?.enabled ?? !0);
  e.checkpoint("Toggle objects visibility");
  for (const s of a) {
    const i = e.state.objects.find((c) => c.id === s);
    i && (i.enabled = n);
  }
  e.serialize(), e.refreshObjects(), e.render(), e.setStatus(
    n ? r("Show {count} objects").replace("{count}", String(a.length)) : r("Hide {count} objects").replace("{count}", String(a.length))
  );
}
function Cu(e, t = null) {
  const a = [...e.selectedObjectIds?.size ? e.selectedObjectIds : [e.selectedObjectId]].filter((s) => s && e.state.objects.some((i) => i.id === s));
  if (!a.length) return;
  const o = e.state.objects.find((s) => s.id === (e.selectedObjectId || a[0])), n = typeof t == "boolean" ? t : !(o?.locked ?? !1);
  e.checkpoint("Lock objects");
  for (const s of a) {
    const i = e.state.objects.find((c) => c.id === s);
    i && (i.locked = n);
  }
  e.serialize(), e.refreshObjects(), e.refreshInspector(), e.render(), e.setStatus(
    n ? r("Locked {count} objects").replace("{count}", String(a.length)) : r("Unlocked {count} objects").replace("{count}", String(a.length))
  );
}
function $u(e) {
  const t = (e.state.objects || []).filter((a) => a.id);
  t.length && (e.finishCameraEdit?.(), e.selectedEntity = "object", e.selectedObjectIds = new Set(t.map((a) => a.id)), e.selectedObjectId = t[t.length - 1].id, e.outlinerAnchorId = e.selectedObjectId, e.selectedKeyFrame = null, e.editingKeyFrame = null, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Selected all {count} objects").replace("{count}", String(t.length))));
}
function Ss(e) {
  e.selectedObjectIds?.clear?.(), e.selectedObjectId = null, e.selectedEntity = "camera", e.outlinerAnchorId = null, e.selectedKeyFrame = e.state.keyframes.find((t) => t.frame === e.frame)?.frame ?? null, e.editingKeyFrame = null, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Selection cleared"));
}
function _u(e) {
  const t = e.selectedObjectIds || new Set(e.selectedObjectId ? [e.selectedObjectId] : []), a = (e.state.objects || []).map((o) => o.id).filter((o) => o && !t.has(o));
  if (!a.length) {
    Ss(e);
    return;
  }
  e.finishCameraEdit?.(), e.selectedEntity = "object", e.selectedObjectIds = new Set(a), e.selectedObjectId = a[a.length - 1], e.outlinerAnchorId = e.selectedObjectId, e.refreshObjects(), e.refreshKeys(), e.refreshInspector(), e.render(), e.setStatus(r("Inverted selection ({count} objects)").replace("{count}", String(a.length)));
}
function Eu(e, t) {
  return t(zn(e), e.frame);
}
function Me(e) {
  return e.selectedEntity === "object" && e.state.objects.find((t) => t.id === e.selectedObjectId) || null;
}
function ye(e) {
  const t = Me(e);
  return t ? (Array.isArray(t.keyframes) || (t.keyframes = []), t.keyframes) : (e.activeCameraTrack ? e.activeCameraTrack() : null)?.keyframes || e.state.keyframes;
}
function Mu(e, t) {
  for (const a of e.state.objects) {
    if (!a.keyframes?.length) continue;
    const o = t(a, e.frame);
    a.position = o.position, a.rotation = o.rotation, a.size = o.size;
  }
}
function Tu(e) {
  e.checkpoint("Set keyframe");
  const t = e.root.querySelector('[data-role="key-interp"]')?.value || e.root.querySelector('[data-role="interp"]')?.value || "ease", a = Me(e);
  a && !Array.isArray(a.keyframes) && (a.keyframes = []);
  const o = ye(e), n = a ? { frame: e.frame, transform: qe(a), interpolation: t } : { frame: e.frame, camera: me(e.camera), interpolation: t }, s = o.findIndex((l) => l.frame === e.frame);
  s >= 0 ? o[s] = n : o.push(n), o.sort((l, d) => l.frame - d.frame);
  const i = o.findIndex((l) => l.frame === e.frame), c = [o[i - 1]?.frame, e.frame, o[i + 1]?.frame].filter((l) => l != null);
  if (c.length >= 2) {
    const l = Qo(o, c, a ? "object" : "camera");
    o.length = 0, o.push(...l);
  }
  !a && e.syncActiveCameraTrack && e.syncActiveCameraTrack(), e.selectedKeyFrame = e.frame, e.selectedKeyFrames = /* @__PURE__ */ new Set([e.frame]), e.editingKeyFrame = null, e.serialize(), e.refreshKeys(), e.refreshKeyEditor(), e.updateKeyVisualState(), e.drawCurveEditor(), e.setStatus(r("{value1} {value2} @ {value3}", { value1: a?.name || "Camera", value2: s >= 0 ? "key updated" : "key inserted", value3: e.frame }));
}
function Au(e, t) {
  const a = ye(e), o = e.selectedKeyFrames && e.selectedKeyFrames.size >= 2 ? e.selectedKeyFrames : null, n = o ? a.filter((i) => o.has(i.frame)) : [Be(e)].filter(Boolean);
  if (!n.length) return;
  e.checkpoint(n.length > 1 ? r("Interpolation on {n} keys").replace("{n}", n.length) : "Change key interpolation");
  for (const i of n)
    i.interpolation = t;
  const s = e.root.querySelector('[data-role="key-interp"]');
  s && (s.value = t);
  for (const i of e.root.querySelectorAll(".key-interp-buttons [data-interp]"))
    i.classList.toggle("active", i.dataset.interp === t);
  for (const i of e.root.querySelectorAll("[data-curve-mode]")) {
    const c = i.dataset.curveMode === t;
    i.classList.toggle("active", c), i.setAttribute("aria-pressed", String(c));
  }
  e.serialize(), e.refreshKeys(), e.refreshKeyEditor(), e.drawCurveEditor(), e.setStatus(n.length > 1 ? r("{mode} interpolation on {n} keys").replace("{mode}", t.replace(/_/g, " ")).replace("{n}", n.length) : r("Key @ {value1} interpolation set to {value2}", { value1: n[0].frame, value2: t }));
}
function Pu(e) {
  const t = Me(e), a = ye(e);
  if (!t && a.length <= 1) return e.setStatus(r("Keep at least one camera keyframe"));
  const o = Be(e) || a.find((i) => i.frame === e.frame);
  if (!o) return e.setStatus(r("Select a keyframe to delete"));
  e.checkpoint("Delete keyframe"), t ? t.keyframes = a.filter((i) => i !== o) : e.state.keyframes = a.filter((i) => i !== o);
  const n = ye(e), s = o.frame;
  e.editingKeyFrame === s && (e.editingKeyFrame = null), e.selectedKeyFrame = n.length ? n.reduce((i, c) => Math.abs(c.frame - s) < Math.abs(i.frame - s) ? c : i).frame : null, e.camera = _e(e.state, e.frame), e.applyObjectAnimationFrame(), e.serialize(), e.refreshKeys(), e.render(), e.setStatus(r("{value1} key deleted @ {value2}", { value1: t?.name || "Camera", value2: s }));
}
function Iu(e) {
  const t = Me(e), a = Be(e) || ye(e).find((o) => o.frame === e.frame);
  e.copiedKeyframe = t ? { kind: "object", transform: qe(a?.transform || t), interpolation: a?.interpolation || e.root.querySelector('[data-role="interp"]')?.value || "ease" } : { kind: "camera", camera: me(a?.camera || e.camera), interpolation: a?.interpolation || e.root.querySelector('[data-role="interp"]')?.value || "ease" }, e.setStatus(r("Keyframe copied @ {value1}", { value1: a?.frame ?? e.frame }));
}
function zu(e) {
  if (!e.copiedKeyframe) return e.setStatus(r("Copy a keyframe first"));
  const t = Me(e), a = t ? "object" : "camera";
  if (e.copiedKeyframe.kind !== a) return e.setStatus(r("Copy a {value1} keyframe first", { value1: a }));
  e.checkpoint("Paste keyframe");
  const o = t ? { frame: e.frame, transform: qe(e.copiedKeyframe.transform), interpolation: e.copiedKeyframe.interpolation } : { frame: e.frame, camera: me(e.copiedKeyframe.camera), interpolation: e.copiedKeyframe.interpolation }, n = ye(e), s = n.findIndex((i) => i.frame === e.frame);
  s >= 0 ? n[s] = o : n.push(o), n.sort((i, c) => i.frame - c.frame), e.selectedKeyFrame = o.frame, e.selectedKeyFrames = /* @__PURE__ */ new Set([o.frame]), e.editingKeyFrame = null, t ? (t.position = [...o.transform.position], t.rotation = [...o.transform.rotation], t.size = [...o.transform.size]) : e.camera = me(o.camera), e.serialize(), e.refreshKeys(), e.render(), e.setStatus(r("Keyframe pasted @ {value1}", { value1: o.frame }));
}
function Be(e) {
  return ye(e).find((t) => t.frame === e.selectedKeyFrame) || null;
}
function Fu(e, t) {
  t && (e.selectedKeyFrame = t.frame, e.selectedKeyFrames = /* @__PURE__ */ new Set([t.frame]), e.editingKeyFrame = null, Me(e) || (e.pathSelection = ac(e.pathSelection, { cameraId: e.state.active_camera_id, frame: t.frame, additive: !1 })), e.setFrame(t.frame));
}
function Lu(e) {
  const t = e.activeCameraTrack();
  if (t?.locked)
    return e.setStatus(r("{value1} is locked", { value1: t.name })), null;
  let a = bs(
    e.state.keyframes,
    e.frame,
    !e.state.auto_key && e.selectedEntity === "camera" ? e.selectedKeyFrame : null,
    e.state.auto_key ? null : e.editingKeyFrame
  );
  return e.state.auto_key ? (a || (a = { frame: e.frame, camera: me(e.camera), interpolation: e.root.querySelector('[data-role="key-interp"]')?.value || "ease" }, e.state.keyframes.push(a), e.state.keyframes.sort((o, n) => o.frame - n.frame), e.refreshKeys()), e.selectedKeyFrame = a.frame, e.editingKeyFrame = a.frame) : a && (e.selectedKeyFrame = a.frame), e.cameraEditKey = a || null, e.cameraEditActive = !0, e.updateKeyVisualState(), a;
}
function Ou(e) {
  const t = e.cameraEditKey;
  t && (t.camera = me(e.camera), e.frame = t.frame, e.selectedKeyFrame = t.frame), e.scheduleSerialize(), e.refreshKeyEditor(), e.updateKeyVisualState(), e.render();
}
function Ku(e) {
  if (e.cameraEditActive) {
    if (e.cameraEditActive = !1, e.cameraEditKey = null, e.editingKeyFrame = null, e.selectedKeyFrame === null) {
      const t = e.state.keyframes.find((a) => a.frame === e.frame);
      t && (e.selectedKeyFrame = t.frame);
    }
    e.refreshKeys();
  }
}
function Du(e, t = !1) {
  e.editingKeyFrame === null && (!t || e.selectedKeyFrame === null && !e.selectedKeyFrames?.size) || (e.cameraEditActive = !1, e.cameraEditKey = null, e.editingKeyFrame = null, t && (e.selectedKeyFrame = null, e.selectedKeyFrames = null), e.refreshKeys());
}
function Ru(e) {
  e.state.auto_key = !e.state.auto_key, e.state.auto_key || e.exitKeyEdit(!1), e.serialize(), e.updateEditState(), e.setStatus(r("Auto Key {value1}", { value1: e.state.auto_key ? "on" : "off" }));
}
const Nu = ["guides", "safe-areas", "resolution-gate", "aspect-ratio"];
function qu(e) {
  const t = e.root.querySelector(".viewport-wrap"), a = e.editingKeyFrame !== null, o = !!e.state.auto_key;
  t && (t.classList.toggle("edit-mode", a), t.classList.toggle("auto-key", o));
  for (const p of e.root.querySelectorAll('[data-act="auto-key"]'))
    p.classList.toggle("active", o), p.setAttribute("aria-pressed", String(o)), p.title = r("Auto Key {value1}", { value1: o ? "on" : "off" });
  const n = e.state.view_mode === "camera";
  for (const p of Nu)
    for (const f of e.root.querySelectorAll(`[data-role="${p}"]`)) {
      f.disabled = !n;
      const b = f.closest("label");
      b && b.classList.toggle("oc-disabled", !n), f.title = n ? "" : r("Available in Camera View only");
    }
  const s = e.activeCameraTrack(), i = e.selectedObject(), c = e.root.querySelector('[data-role="tally-banner"]'), l = e.root.querySelector('[data-role="tally-text"]');
  if (c && l)
    if (a) {
      c.hidden = !1;
      const p = i ? i.name || i.type : s.name;
      l.textContent = `REC KEY @ F${e.editingKeyFrame} (${p})`;
    } else o ? (c.hidden = !1, l.textContent = `● AUTO-KEY ON (F${e.frame})`) : c.hidden = !0;
  const d = e.root.querySelector('[data-role="viewport-state"]');
  d && (a ? d.textContent = i ? `● EDITING ${i.name || i.type} @ F${e.editingKeyFrame}${o ? " · AUTO KEY" : ""}` : `● EDITING ${s.name} @ F${e.editingKeyFrame}${o ? " · AUTO KEY" : ""}` : o ? d.textContent = i ? `● AUTO KEY · ${i.name || i.type}` : `● AUTO KEY · ${s.name}` : i ? d.textContent = `SELECTED: ${i.name || i.type}` : d.textContent = e.state.view_mode === "camera" ? `CAMERA: ${s.name}` : `VIEW: ${e.state.view_mode.toUpperCase()}`), Jn(e), _p(e), ze(e);
}
function Bu(e) {
  const t = e.selectedKeyFrames || (e.selectedKeyFrame === null ? /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set([e.selectedKeyFrame]));
  for (const a of e.root.querySelectorAll("[data-key-frame]")) {
    const o = Number(a.dataset.keyFrame);
    a.classList.toggle("selected", t.has(o)), a.classList.toggle("editing", o === e.editingKeyFrame), a.classList.toggle("at-playhead", o === e.frame);
  }
  e.updateEditState();
}
function Wu(e, t) {
  const a = ye(e), o = e.selectedKeyFrames && e.selectedKeyFrames.size >= 2 ? e.selectedKeyFrames : null, n = o ? a.filter((i) => o.has(i.frame)) : [Be(e)].filter(Boolean);
  if (!n.length) return;
  e.checkpoint(n.length > 1 ? r("Tangents on {n} keys").replace("{n}", n.length) : "Change key tangent mode");
  for (const i of n)
    i.tangents = i.tangents && typeof i.tangents == "object" ? i.tangents : {}, i.tangents.mode = t, i.tangent_mode = t, t !== "auto" && i.interpolation !== "bezier" && (i.interpolation = "bezier");
  const s = e.root.querySelector('[data-role="key-tangent-mode"]');
  s && (s.value = t);
  for (const i of e.root.querySelectorAll("[data-tangent]"))
    i.classList.toggle("active", i.dataset.tangent === t);
  for (const i of e.root.querySelectorAll("[data-tangent-mode]")) {
    const c = i.dataset.tangentMode === t;
    i.classList.toggle("active", c), i.setAttribute("aria-pressed", String(c));
  }
  e.serialize(), e.refreshKeys(), e.refreshKeyEditor(), e.drawCurveEditor(), e.setStatus(n.length > 1 ? r("{mode} tangents on {n} keys").replace("{mode}", t).replace("{n}", n.length) : r("Key @ {frame} tangent mode set to {mode}").replace("{frame}", String(n[0].frame)).replace("{mode}", t));
}
function Vu(e) {
  const t = e.root.querySelector('[data-role="path-diagnostics-list"]');
  if (!t) return;
  t.innerHTML = "";
  const a = e.activeCameraTrack?.()?.keyframes || [];
  if (a.length < 2) {
    t.hidden = !0;
    return;
  }
  t.hidden = !1;
  const o = au({ keys: a, fps: e.state?.fps || 24, objects: e.state?.objects || [] });
  if (!o.length) {
    const n = document.createElement("div");
    n.className = "oc-diagnostic-ok", n.textContent = r("No path issues detected"), t.appendChild(n);
    return;
  }
  for (const n of o.slice(0, 8)) {
    const s = document.createElement("div");
    s.className = `oc-diagnostic oc-diagnostic-${n.severity}`, s.textContent = `⚠ ${n.message}`, t.appendChild(s);
  }
}
function Hu(e) {
  const t = Me(e), a = Be(e), o = e.root.querySelector('[data-role="key-editor"]');
  o && (o.dataset.empty = String(!a));
  const n = e.root.querySelector('[data-role="selected-key-label"]');
  n && (n.textContent = a ? r("{value1} Key @ {value2}", { value1: t?.name || "Camera", value2: a.frame }) : r("No {value1} key selected", { value1: t ? "object" : "camera" }));
  const s = ["key-frame", "key-interp", "key-tangent-mode", "key-px", "key-py", "key-pz", "key-tx", "key-ty", "key-tz", "key-fov", "key-roll", "key-zoom", "key-near", "key-far", "key-camera-type", "key-timing-weight"];
  for (const m of s) {
    const h = e.root.querySelector(`[data-role="${m}"]`);
    h && (h.disabled = !a || !!(t && !["key-frame", "key-interp", "key-tangent-mode"].includes(m)));
  }
  const i = e.root.querySelector('[data-act="update-key"]');
  i && (i.disabled = !a || !!t);
  const c = e.root.querySelector('[data-act="view-key"]');
  c && (c.disabled = !a || !!t);
  const l = e.root.querySelector('[data-act="redistribute-key-timing"]');
  l && (l.disabled = !!t || (e.activeCameraTrack?.()?.keyframes?.length || 0) < 2);
  for (const m of e.root.querySelectorAll(".key-interp-buttons [data-interp]"))
    m.classList.toggle("active", !!(a && m.dataset.interp === a.interpolation)), m.disabled = !a;
  const d = a?.tangents?.mode || a?.tangent_mode || "auto", p = e.root.querySelector('[data-role="key-tangent-mode"]');
  p && document.activeElement !== p && (p.value = d);
  for (const m of e.root.querySelectorAll("[data-tangent]"))
    m.classList.toggle("active", !!(a && m.dataset.tangent === d)), m.disabled = !a;
  const f = e.root.querySelector('[data-role="key-timecode"]');
  if (f) {
    const m = Math.max(1, e.state?.fps || 24), h = a ? a.frame : e.frame, v = Math.floor(h / m), u = h % Math.round(m), w = String(Math.floor(v / 3600)).padStart(2, "0"), g = String(Math.floor(v % 3600 / 60)).padStart(2, "0"), x = String(v % 60).padStart(2, "0"), y = String(u).padStart(2, "0");
    f.textContent = `${w}:${g}:${x}:${y} (${h}f)`;
  }
  if (Vu(e), !a) return;
  if (t) {
    const m = e.root.querySelector('[data-role="key-frame"]');
    m && document.activeElement !== m && (m.value = String(a.frame));
    const h = e.root.querySelector('[data-role="key-interp"]');
    h && document.activeElement !== h && (h.value = a.interpolation);
    return;
  }
  const b = {
    "key-frame": a.frame,
    "key-interp": a.interpolation,
    "key-tangent-mode": d,
    "key-px": a.camera.position[0],
    "key-py": a.camera.position[1],
    "key-pz": a.camera.position[2],
    "key-tx": a.camera.target[0],
    "key-ty": a.camera.target[1],
    "key-tz": a.camera.target[2],
    "key-fov": a.camera.fov,
    "key-roll": a.camera.roll || 0,
    "key-zoom": a.camera.zoom || 1,
    "key-near": a.camera.near,
    "key-far": a.camera.far,
    "key-camera-type": a.camera.camera_type,
    "key-timing-weight": Xe(a)
  };
  for (const [m, h] of Object.entries(b)) {
    const v = e.root.querySelector(`[data-role="${m}"]`);
    v && document.activeElement !== v && (v.value = String(h));
  }
}
function Uu(e, t, a = !1, o = {}) {
  const n = Be(e);
  if (!n) return;
  const s = ye(e);
  let i = G(Math.round(t), 0, e.state.duration_frames - 1);
  const c = (d) => s.some((p) => p !== n && p.frame === d);
  if (c(i) && a)
    for (let d = 1; d < e.state.duration_frames; d++) {
      const p = [i - d, i + d].filter((f) => f >= 0 && f < e.state.duration_frames).find((f) => !c(f));
      if (p !== void 0) {
        i = p;
        break;
      }
    }
  if (c(i))
    return e.refreshKeyEditor(), e.setStatus(r("Frame {value1} already has a keyframe", { value1: i }));
  if (i === n.frame) return;
  o.checkpoint !== !1 && e.checkpoint("Move keyframe");
  const l = e.editingKeyFrame === n.frame;
  n.frame = i, e.selectedKeyFrame = i, e.editingKeyFrame = l ? i : null, e.frame = i, s.sort((d, p) => d.frame - p.frame), e.serialize(), e.setFrame(i), e.setStatus(r("Keyframe moved to {value1}", { value1: i }));
}
function Gu(e) {
  const t = Be(e);
  if (!t) return;
  if (e.checkpoint("Edit keyframe"), e.editingKeyFrame = t.frame, Me(e)) {
    t.interpolation = e.root.querySelector('[data-role="key-interp"]').value, t.transform = qe(Me(e)), e.serialize(), e.setFrame(t.frame), e.setStatus(r("Object keyframe updated @ {value1}", { value1: t.frame }));
    return;
  }
  const a = (n, s) => {
    const i = Number(e.root.querySelector(`[data-role="${n}"]`).value);
    return Number.isFinite(i) ? i : s;
  };
  if (t.interpolation = e.root.querySelector('[data-role="key-interp"]').value, t.camera.position = [a("key-px", t.camera.position[0]), a("key-py", t.camera.position[1]), a("key-pz", t.camera.position[2])], t.camera.target = [a("key-tx", t.camera.target[0]), a("key-ty", t.camera.target[1]), a("key-tz", t.camera.target[2])], t.camera.fov = G(a("key-fov", t.camera.fov), 5, 150), t.camera.roll = G(a("key-roll", t.camera.roll || 0), -180, 180), t.camera.zoom = Math.max(0.01, a("key-zoom", t.camera.zoom || 1)), t.camera.near = Math.max(1e-4, a("key-near", t.camera.near)), t.camera.far = Math.max(t.camera.near + 1e-4, a("key-far", t.camera.far)), t.camera.camera_type = e.root.querySelector('[data-role="key-camera-type"]').value, e.root.querySelector('[data-role="key-timing-weight"]')) {
    const n = Ho(t, a("key-timing-weight", Xe(t)));
    n.timing ? t.timing = n.timing : delete t.timing;
  }
  e.camera = me(t.camera), e.frame = t.frame, e.serialize(), e.setFrame(t.frame), e.setStatus(r("Keyframe updated @ {value1}", { value1: t.frame }));
}
function Xu(e) {
  const t = Be(e);
  t && (e.setFrame(t.frame), e.setStatus(r("Loaded keyframe @ {value1}", { value1: t.frame })));
}
function Yu(e, t) {
  const a = ye(e);
  if (!a.length) return;
  const o = t < 0 ? [...a].reverse().find((n) => n.frame < e.frame) || a[a.length - 1] : a.find((n) => n.frame > e.frame) || a[0];
  e.selectKeyframe(o);
}
function Zu(e) {
  switch (e) {
    case "auto":
      return r("Auto Smooth");
    case "aligned":
      return r("Aligned");
    case "free":
      return r("Free");
    case "corner":
      return r("Corner");
    default:
      return e;
  }
}
function To(e, t, a, o) {
  const n = e.selectedEntity === "object" && o(e) ? "object" : "camera", s = (e.selectedKeyFrames?.size || 0) >= 2 ? ` (${r("Selection")})` : "";
  return [
    { label: `${r("Smooth keys")}${s}`, icon: "pi-wave-pulse", help: r("Smooth motion across selected keys"), run: () => e.smoothSelectedKeyframes() },
    { label: `${r("Simplify keys")}${s}`, icon: "pi-chart-line", help: r("Drop keys that barely change the motion"), run: () => e.simplifyActiveKeys({ mode: "simplify", tolerance: 0.35, scope: n }) },
    {
      label: `${r("Reduce keys…")}${s}`,
      icon: "pi-minus-circle",
      help: r("Decimate down to a target key count"),
      run: async () => {
        const i = await t(a, r("Reduce keys"), r("Target number of keys"), "8"), c = Math.round(Number(i));
        Number.isFinite(c) && c >= 2 && e.simplifyActiveKeys({ mode: "reduce", target: c, scope: n });
      }
    },
    { label: `${r("Clean keys")}${s}`, icon: "pi-filter", help: r("Remove duplicate, too-close and redundant keys"), run: () => e.simplifyActiveKeys({ mode: "clean", scope: n }) }
  ];
}
function Ao(e) {
  const t = (e.selectedKeyFrames?.size || 0) >= 2 ? ` (${r("Selection")})` : "";
  return [
    { label: `${r("Handheld")}${t}`, icon: "pi-camera", run: () => e.applyCameraShake("handheld") },
    { label: `${r("Subtle")}${t}`, icon: "pi-compass", run: () => e.applyCameraShake("subtle") },
    { label: `${r("Handheld Shake")}${t}`, icon: "pi-arrows-v", run: () => e.applyCameraShake("handheld_subtle") },
    { label: `${r("Turbulence Shake")}${t}`, icon: "pi-bolt", run: () => e.applyCameraShake("turbulence") },
    { label: `${r("Crash")}${t}`, icon: "pi-exclamation-circle", run: () => e.applyCameraShake("crash") }
  ];
}
function Ju(e) {
  const { app: t, promptText: a, timelineObject: o, resetTimelineZoom: n, resetCurveZoom: s, initializeTooltips: i } = e;
  return {
    closeMenus(c = null) {
      for (const l of this.root.querySelectorAll(".toolbar-menu")) l !== c && (l.open = !1);
      this.hideContextMenu();
    },
    initializeTooltips() {
      i(this.root, this.interactionElement);
    },
    hideContextMenu() {
      this.contextMenu?.hide();
    },
    showContextMenu(c, l, d) {
      return this.contextMenu.show(c, l, d);
    },
    onContextMenu(c) {
      if (c.preventDefault(), c.stopPropagation(), c.stopImmediatePropagation?.(), c.altKey) return;
      if (this.state.navigation_profile === "simple" && c.target?.closest?.(".viewport-wrap")) {
        if (this.lastRightClickWasDrag && !c.shiftKey) {
          this.lastRightClickWasDrag = !1;
          return;
        }
        this.lastRightClickWasDrag = !1;
      }
      const l = c.target, d = l.closest?.(".camera-preview-tile"), p = l.closest?.(".scene-item"), f = l.closest?.(".key"), b = l.closest?.(".oc-dope-key");
      if (d) return this.openCameraContext(c, d.dataset.cameraId, !0);
      if (p?.dataset.cameraId) return this.openCameraContext(c, p.dataset.cameraId, !1);
      if (p?.dataset.objectId) return this.openObjectContext(c, p.dataset.objectId);
      if (f || b) {
        const m = Number((f || b).dataset.keyFrame ?? (f || b).dataset.frame), h = this.timelineKeyframes().find((u) => u.frame === m), v = this.selectedKeyFrames?.has(m) && (this.selectedKeyFrames?.size || 0) >= 2;
        return !v && h ? this.selectKeyframe(h) : v && (this.selectedKeyFrame = m), this.openTimelineContext(c, !0);
      }
      if (l.closest?.('[data-role="keys"]'))
        return this.setFrame(this.timelineFrameFromEvent(c, l.closest('[data-role="keys"]'))), this.openTimelineContext(c, !1);
      if (l.closest?.('[data-role="dope-stage"]')) return this.openTimelineContext(c, !1);
      if (l.closest?.(".curve-editor")) {
        const m = l.closest?.("canvas");
        if (m && this.curveHitPoints) {
          const h = m.getBoundingClientRect(), v = c.clientX - h.left, u = c.clientY - h.top, w = this.curveHitPoints.map((g) => ({ point: g, distance: Math.hypot(v - g.x, u - g.y) })).sort((g, x) => g.distance - x.distance)[0];
          if (w && w.distance <= 14) {
            const g = w.point.frame;
            if (this.selectedKeyFrames?.has(g) && (this.selectedKeyFrames?.size || 0) >= 2)
              this.selectedKeyFrame = g;
            else {
              const y = this.timelineKeyframes().find((_) => _.frame === g);
              y && this.selectKeyframe(y);
            }
          }
        }
        return this.openCurveContext(c);
      }
      if (l.closest?.(".viewport-wrap")) {
        const m = this.interactionElement.getBoundingClientRect(), h = (c.clientX - m.left) * this.canvas.width / Math.max(1, m.width), v = (c.clientY - m.top) * this.canvas.height / Math.max(1, m.height), u = this.pickSceneObject([h, v]);
        if (u) {
          if ((u.type === "object" || u.type === "object_keyframe") && u.object)
            return this.selectedEntity = "object", this.selectedObjectId = u.object.id, u.keyframe ? (this.setFrame(u.keyframe.frame), this.selectedKeyFrame = u.keyframe.frame) : this.selectedKeyFrame = u.object.keyframes?.find((w) => w.frame === this.frame)?.frame ?? null, this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render(), this.openObjectContext(c, u.object.id);
          if (["camera", "camera_target", "camera_keyframe"].includes(u.type) && u.camera)
            return this.selectedEntity = u.type === "camera_target" ? "camera_target" : "camera", this.selectedObjectId = null, this.activateCamera(u.camera.id), u.keyframe && (this.setFrame(u.keyframe.frame), this.selectedKeyFrame = u.keyframe.frame), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render(), u.type === "camera_keyframe" && u.keyframe ? this.openPathKeyContext(c, u.camera.id, u.keyframe.frame) : this.openCameraContext(c, u.camera.id, !1);
        }
        return this.openViewportContext(c);
      }
    },
    openViewportContext(c) {
      const l = this.selectedObject();
      this.showContextMenu(c, r("Viewport"), [
        {
          label: l ? `${r("Set key")} · ${l.name || l.type}` : `${r("Set key")} · ${this.activeCameraTrack().name}`,
          icon: "pi-key",
          shortcut: "I",
          run: () => this.insertKeyframe()
        },
        { label: r("Frame subject"), icon: "pi-search", shortcut: "F", run: () => this.frameTarget() },
        { label: r("Set camera target here"), icon: "pi-bullseye", help: r("Set camera Look-At target to this 3D point in the scene"), run: () => this.setTargetAtCursor(c) },
        null,
        {
          label: r("Add object"),
          icon: "pi-plus-circle",
          items: [
            { label: r("Sphere"), icon: "pi-circle", run: () => this.addPrimitive("sphere") },
            { label: r("Cube"), icon: "pi-stop", run: () => this.addPrimitive("cube") },
            { label: r("Pyramide"), icon: "pi-caret-up", run: () => this.addPrimitive("pyramid") },
            { label: r("Sun light"), icon: "pi-sun", run: () => this.addPrimitive("sun_light") },
            { label: r("Point light"), icon: "pi-bolt", run: () => this.addPrimitive("point_light") },
            { label: r("Spot light"), icon: "pi-forward", run: () => this.addPrimitive("spot_light") },
            { label: r("Camera"), icon: "pi-video", run: () => this.addCamera() },
            null,
            {
              label: r("Assets"),
              icon: "pi-box",
              items: [
                { label: r("Card"), icon: "pi-image", run: () => this.addPrimitive("card") },
                { label: r("Cylinder"), icon: "pi-database", run: () => this.addPrimitive("cylinder") },
                { label: r("Torus"), icon: "pi-circle", run: () => this.addPrimitive("torus") },
                { label: r("Human"), icon: "pi-user", run: () => this.addPrimitive("human") },
                { label: r("Null"), icon: "pi-plus", run: () => this.addPrimitive("null") },
                null,
                { label: r("Import 3D Model (+)"), icon: "pi-upload", run: () => this.root.querySelector('[data-act="load-model"]')?.click() }
              ]
            }
          ]
        },
        {
          label: r("Selection"),
          icon: "pi-check-square",
          items: [
            { label: r("Select all"), icon: "pi-check-square", shortcut: "Ctrl+A", run: () => this.selectAllObjects() },
            { label: r("Deselect all"), icon: "pi-times", shortcut: "Alt+A", run: () => this.deselectAll() },
            { label: r("Invert selection"), icon: "pi-sync", shortcut: "Ctrl+I", run: () => this.invertSelection() },
            null,
            {
              label: r("Box selection tool"),
              icon: "pi-stop",
              shortcut: "B",
              run: () => {
                this.boxSelectMode = !0, this.interactionElement?.style && (this.interactionElement.style.cursor = "crosshair"), this.setStatus(r("Box select mode (drag over objects in viewport)"));
              }
            }
          ]
        },
        {
          label: r("Camera & Views"),
          icon: "pi-eye",
          items: [
            { label: r("Camera View (Active)"), icon: "pi-video", checked: this.state.view_mode === "camera", run: () => this.setViewMode("camera") },
            { label: r("Perspective View"), icon: "pi-compass", checked: this.state.view_mode === "perspective", run: () => this.setViewMode("perspective") },
            { label: r("Top"), icon: "pi-arrow-up", checked: this.state.view_mode === "top", run: () => this.setViewMode("top") },
            { label: r("Front"), icon: "pi-arrow-circle-up", checked: this.state.view_mode === "front", run: () => this.setViewMode("front") },
            { label: r("Right"), icon: "pi-arrow-right", checked: this.state.view_mode === "right", run: () => this.setViewMode("right") },
            { label: r("ISO"), icon: "pi-box", checked: this.state.view_mode === "iso", run: () => this.setViewMode("iso") },
            null,
            { label: r("Show / hide camera previews"), icon: "pi-images", run: () => this.toggleCameraView() }
          ]
        },
        null,
        {
          label: r("Tools & Playblast"),
          icon: "pi-cog",
          items: [
            { label: r("Record primary preview"), icon: "pi-video", run: () => this.makePlayblast() },
            null,
            { label: r("Clear caches & clean memory"), icon: "pi-trash", danger: !0, run: () => this.clearCaches() }
          ]
        }
      ]);
    },
    openObjectContext(c, l) {
      const d = this.state.objects.find((b) => b.id === l);
      if (!d) return;
      this.selectedEntity = "object", this.selectedObjectId = l, this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render();
      const p = ["sun_light", "point_light", "spot_light"].includes(d.type), f = this.selectedObjectIds?.size || 0;
      if (f >= 2 && this.selectedObjectIds.has(l)) {
        this.showContextMenu(c, `${f} ${r("objects selected")}`, [
          { label: r("Duplicate {count} objects").replace("{count}", String(f)), icon: "pi-copy", shortcut: "Shift+D", run: () => this.duplicateSelectedObjects() },
          { label: r("Toggle visibility"), icon: "pi-eye", shortcut: "H", run: () => this.toggleSelectedObjects() },
          { label: r("Toggle lock"), icon: "pi-lock", shortcut: "L", run: () => this.lockSelectedObjects() },
          null,
          {
            label: r("Transform mode"),
            icon: "pi-arrows-alt",
            items: [
              { label: r("Translate"), icon: "pi-arrows-alt", shortcut: "W", checked: (this.state.gizmo_mode || "translate") === "translate", run: () => this.setTransformMode("translate") },
              { label: r("Rotate"), icon: "pi-refresh", shortcut: "E", checked: this.state.gizmo_mode === "rotate", run: () => this.setTransformMode("rotate") },
              { label: r("Scale"), icon: "pi-expand", shortcut: "R", checked: this.state.gizmo_mode === "scale", run: () => this.setTransformMode("scale") }
            ]
          },
          null,
          {
            label: r("Reset entire animation"),
            icon: "pi-replay",
            danger: !0,
            run: () => {
              for (const b of this.selectedObjectIds) this.resetObjectAnimation(b);
            }
          },
          { label: r("Delete {count} objects").replace("{count}", String(f)), icon: "pi-trash", danger: !0, shortcut: "Del", run: () => this.deleteSelectedObjects() },
          null,
          { label: r("Deselect all"), icon: "pi-times", shortcut: "Alt+A", run: () => this.deselectAll() }
        ]);
        return;
      }
      this.showContextMenu(c, d.name || d.type, [
        { label: r("Set key"), icon: "pi-key", shortcut: "I", run: () => this.insertKeyframe() },
        { label: r("Frame subject"), icon: "pi-search", shortcut: "F", run: () => this.frameTarget() },
        { label: r("Rename object…"), icon: "pi-pencil", run: () => this.renameObject(l) },
        { label: r("Duplicate object"), icon: "pi-copy", run: () => this.duplicateObject(l) },
        { label: d.enabled === !1 ? r("Show object") : r("Hide object"), icon: d.enabled === !1 ? "pi-eye" : "pi-eye-slash", run: () => this.toggleObject(l) },
        { label: d.locked ? r("Unlock object") : r("Lock object"), icon: d.locked ? "pi-lock" : "pi-lock-open", run: () => sr(this, d) },
        null,
        {
          label: r("Transform mode"),
          icon: "pi-arrows-alt",
          items: [
            { label: r("Translate"), icon: "pi-arrows-alt", shortcut: "W", checked: (this.state.gizmo_mode || "translate") === "translate", run: () => this.setTransformMode("translate") },
            { label: r("Rotate"), icon: "pi-refresh", shortcut: "E", checked: this.state.gizmo_mode === "rotate", run: () => this.setTransformMode("rotate") },
            { label: r("Scale"), icon: "pi-expand", shortcut: "R", disabled: p, checked: this.state.gizmo_mode === "scale", run: () => this.setTransformMode("scale") }
          ]
        },
        {
          label: r("Tracking & Constraints"),
          icon: "pi-bullseye",
          items: [
            { label: r("Camera tracks this object (Look-At)"), icon: "pi-bullseye", help: r("Lock camera live look-at tracking to this moving object"), run: () => this.aimAtSelectedObject(l) },
            { label: r("Bake tracking to all camera keys"), icon: "pi-check-square", help: r("Write this object's motion into camera target keyframes"), run: () => this.bakeAimToKeyframes() },
            null,
            { label: r("Select hierarchy"), icon: "pi-sitemap", shortcut: "Shift+G", help: r("Select this object and all descendants"), run: () => this.selectHierarchy(l) }
          ]
        },
        ...p ? [
          {
            label: r("Light"),
            icon: "pi-sun",
            items: [
              {
                label: r("Shadow"),
                icon: "pi-circle-fill",
                checked: d.cast_shadow !== !1,
                run: () => {
                  this.checkpoint("Toggle light shadow"), d.cast_shadow = d.cast_shadow === !1, this.serialize(), this.refreshInspector(), this.render();
                }
              }
            ]
          }
        ] : [],
        null,
        { label: r("Reset entire animation"), icon: "pi-replay", danger: !0, help: r("Delete every animation key and return position/rotation to zero"), run: () => this.resetObjectAnimation(l) },
        null,
        { label: r("Delete object"), icon: "pi-trash", danger: !0, disabled: l === "subject", help: l === "subject" ? r("The canonical subject card cannot be deleted") : r("Delete this object and its animation keys"), run: () => this.deleteObject(l) }
      ]);
    },
    openCameraContext(c, l, d = !1) {
      const p = this.state.cameras.find((f) => f.id === l);
      p && (this.selectedEntity = "camera", this.selectedObjectId = null, this.activateCamera(l), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render(), this.showContextMenu(c, `${p.name}${d ? " preview" : ""}`, [
        { label: r("Edit this camera"), icon: "pi-video", run: () => this.activateCamera(l) },
        {
          label: r("Select whole path — move / scale / rotate"),
          icon: "pi-arrows-alt",
          disabled: (p.keyframes || []).length < 1,
          run: () => {
            this.activateCamera(l), this.selectCameraPath() && this.setStatus(`${p.name} · ${r("whole path selected — move / scale / rotate")}`);
          }
        },
        { label: r("Set as primary / playblast"), icon: "pi-star", disabled: l === this.state.playblast_camera_id, run: () => this.setPlayblastCamera(l) },
        { label: r("Set key at playhead"), icon: "pi-key", shortcut: "I", run: () => {
          this.activateCamera(l), this.insertKeyframe();
        } },
        { label: r("Record this preview"), icon: "pi-circle-fill", run: () => {
          this.setPlayblastCamera(l), this.makePlayblast();
        } },
        { label: this.state.maximized_camera_id === l ? r("Restore preview size") : r("Maximize preview"), icon: "pi-window-maximize", run: () => this.maximizeCameraPreview(l) },
        null,
        {
          label: r("Shot order & handles"),
          icon: "pi-sliders-h",
          items: [
            { label: r("Shot: move earlier"), icon: "pi-arrow-up", disabled: this.state.cameras.findIndex((f) => f.id === l) <= 0, run: () => this.moveShot(l, -1) },
            { label: r("Shot: move later"), icon: "pi-arrow-down", disabled: this.state.cameras.findIndex((f) => f.id === l) >= this.state.cameras.length - 1, run: () => this.moveShot(l, 1) },
            null,
            { label: r("Shot handles…"), icon: "pi-sliders-h", run: () => this.editShotHandles(l) }
          ]
        },
        null,
        { label: r("Rename camera…"), icon: "pi-pencil", run: () => this.renameCamera(l) },
        { label: r("Duplicate camera"), icon: "pi-copy", run: () => this.duplicateCamera(l) },
        { label: r("Create camera from current view"), icon: "pi-plus", run: () => this.addCamera() },
        null,
        { label: r("Reset entire animation"), icon: "pi-replay", danger: !0, help: r("Delete every camera key and return to a static zero pose at frame 0"), run: () => this.resetCameraAnimation(l) },
        null,
        { label: r("Delete camera"), icon: "pi-trash", danger: !0, disabled: this.state.cameras.length <= 1, run: () => this.deleteCamera(l) }
      ]));
    },
    openPathKeyContext(c, l, d) {
      const p = this.state.cameras.find((g) => g.id === l);
      if (!p) return;
      this.selectedEntity = "camera", this.selectedObjectId = null, this.activateCamera(l);
      const f = (p.keyframes || []).find((g) => g.frame === d) || null, b = this.selectedKeyFrames?.has(d) && (this.selectedKeyFrames?.size || 0) >= 2;
      !b && f ? this.selectKeyframe(f) : b && (this.selectedKeyFrame = d), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render();
      const m = f ? xo(f) : "auto", h = this.selectedKeyFrames?.size || 0, v = this.pathSelection?.component === "target", u = kn(p, this.state.objects), w = h >= 2 ? `${r("Path key")} (${r("{count} keys selected").replace("{count}", String(h))})` : `Path key F${d}`;
      this.showContextMenu(c, w, [
        { label: r("Set key at playhead"), icon: "pi-key", shortcut: "I", run: () => this.insertKeyframe() },
        { label: r("Frame subject"), icon: "pi-search", shortcut: "F", run: () => this.frameTarget() },
        null,
        {
          label: r("Path Component"),
          icon: "pi-bullseye",
          help: u ? r("Driven by Look At -- target editing is disabled") : void 0,
          items: [
            { label: r("Position"), checked: !v, run: () => this.setPathSelectionComponent("position") },
            {
              label: r("Target"),
              checked: v,
              disabled: u,
              help: u ? r("Driven by Look At -- target editing is disabled") : void 0,
              run: () => this.setPathSelectionComponent("target")
            }
          ]
        },
        {
          label: r("Handle Type"),
          icon: "pi-share-alt",
          items: An.map((g) => ({
            label: Zu(g),
            checked: m === g,
            run: () => this.setSpatialHandleMode(g)
          }))
        },
        {
          label: r("Keyframe operations"),
          icon: "pi-sliders-v",
          items: To(this, a, t, o)
        },
        {
          label: r("Camera Shake"),
          icon: "pi-sparkles",
          items: Ao(this)
        },
        null,
        {
          label: h >= 2 ? r("Delete {count} keys").replace("{count}", String(h)) : r("Delete key"),
          icon: "pi-trash",
          danger: !0,
          disabled: (p.keyframes || []).length <= 1,
          run: () => this.deleteSelectedKeyframes()
        }
      ]);
    },
    moveShot(c, l) {
      const d = this.state.cameras.findIndex((b) => b.id === c), p = d + l;
      if (d < 0 || p < 0 || p >= this.state.cameras.length) return;
      this.checkpoint("Reorder shot");
      const [f] = this.state.cameras.splice(d, 1);
      this.state.cameras.splice(p, 0, f), this.cameraPreviewSignature = "", this.serialize(), this.refreshObjects(), this.refreshKeys(), this.renderCameraView(), this.setStatus(`Shot order: ${f.name} → #${p + 1}`);
    },
    async editShotHandles(c) {
      const l = this.state.cameras.find((b) => b.id === c);
      if (!l) return;
      const d = l.handles || { in: 0, out: 0 }, p = await a(t, r("Shot handles…"), "Handle frames: in,out", `${d.in},${d.out}`);
      if (p == null) return;
      const f = String(p).match(/^\s*(\d+)\s*[,;\s]\s*(\d+)\s*$/);
      if (!f) return this.setStatus("Handles must be two integers: in,out");
      this.checkpoint("Shot handles"), l.handles = { in: Math.min(600, Number(f[1])), out: Math.min(600, Number(f[2])) }, this.serialize(), this.setStatus(`${l.name} handles: ${l.handles.in} / ${l.handles.out}`);
    },
    openTimelineContext(c, l) {
      const d = this.selectedKeyFrames?.size || 0, p = this.selectedKeyframe(), f = p?.interpolation || "ease", b = p && xo(p) || "auto", m = ["ease", "linear", "bezier", "smooth", "ease_in", "ease_out", "sine", "cubic", "quintic", "expo", "back"], h = ["auto", "clamped", "vector", "free", "aligned", "flat"], v = d >= 2 ? r("{count} keys selected").replace("{count}", String(d)) : l ? `Keyframe F${this.selectedKeyFrame}` : `Timeline F${this.frame}`;
      this.showContextMenu(c, v, [
        { label: r("Fit timeline view (F)"), icon: "pi-arrows-alt", shortcut: "F", run: () => n(this) },
        { label: r("Set / replace key"), icon: "pi-key", shortcut: "I", run: () => this.insertKeyframe() },
        { label: r("Copy selected key"), icon: "pi-copy", shortcut: "Ctrl+C", disabled: !p, run: () => this.copyKeyframe() },
        { label: r("Paste key at playhead"), icon: "pi-clipboard", shortcut: "Ctrl+V", disabled: !this.copiedKeyframe, run: () => this.pasteKeyframe() },
        null,
        {
          label: r("Interpolation"),
          icon: "pi-chart-line",
          disabled: !p && d < 2,
          items: m.map((u) => ({
            label: u.replaceAll("_", " "),
            checked: f === u,
            run: () => this.setSelectedKeysInterpolation(u)
          }))
        },
        {
          label: r("Tangents"),
          icon: "pi-share-alt",
          disabled: !p && d < 2,
          items: h.map((u) => ({
            label: u[0].toUpperCase() + u.slice(1),
            checked: b === u,
            run: () => this.setSelectedKeysTangentMode(u)
          }))
        },
        {
          label: r("Markers"),
          icon: "pi-bookmark",
          items: [
            { label: r("Add marker at playhead"), icon: "pi-bookmark", run: () => this.addMarker() },
            { label: r("Remove nearest marker"), icon: "pi-bookmark-fill", danger: !0, disabled: !(this.state.markers || []).length, run: () => this.removeNearestMarker() }
          ]
        },
        null,
        { label: r("Previous key"), icon: "pi-fast-backward", shortcut: ",", run: () => this.goToAdjacentKey(-1) },
        { label: r("Next key"), icon: "pi-fast-forward", shortcut: ".", run: () => this.goToAdjacentKey(1) },
        { label: this.state.auto_key ? r("Disable Auto Key") : r("Enable Auto Key"), icon: "pi-circle-fill", checked: !!this.state.auto_key, run: () => this.toggleAutoKey() },
        null,
        {
          label: r("Keyframe operations"),
          icon: "pi-sliders-v",
          items: To(this, a, t, o)
        },
        {
          label: r("Camera Shake"),
          icon: "pi-sparkles",
          items: Ao(this)
        },
        null,
        {
          label: d >= 2 ? r("Delete {count} keys").replace("{count}", String(d)) : r("Delete selected key"),
          icon: "pi-trash",
          shortcut: "Delete",
          danger: !0,
          disabled: d < 2 && !p,
          run: () => this.deleteSelectedKeyframes()
        }
      ]);
    },
    addMarker() {
      if ((this.state.markers || []).find((l) => l.frame === this.frame)) return this.setStatus(`Marker already at F${this.frame}`);
      this.checkpoint("Add marker"), this.state.markers = [...this.state.markers || [], { frame: this.frame, name: `Marker ${(this.state.markers || []).length + 1}`, color: "#f2d06b" }].sort((l, d) => l.frame - d.frame), this.serialize(), this.refreshKeys(), this.setStatus(`Marker @ F${this.frame}`);
    },
    removeNearestMarker() {
      const c = this.state.markers || [];
      if (!c.length) return;
      const l = c.reduce((d, p) => Math.abs(p.frame - this.frame) < Math.abs(d.frame - this.frame) ? p : d);
      this.checkpoint("Remove marker"), this.state.markers = c.filter((d) => d !== l), this.serialize(), this.refreshKeys(), this.setStatus(`Marker removed @ F${l.frame}`);
    },
    openCurveContext(c) {
      const l = this.selectedKeyFrames?.size || 0, d = l < 2 && !this.selectedKeyframe(), p = this.selectedKeyframe(), f = p?.interpolation || "ease", b = p && xo(p) || "auto", m = ["bezier", "smooth", "linear", "ease_in", "ease_out", "ease", "sine", "cubic", "quintic", "expo", "back"], h = ["auto", "clamped", "vector", "free", "aligned", "flat"], v = l >= 2 ? `${r("Curve editor")} (${r("{count} keys selected").replace("{count}", String(l))})` : r("Curve editor");
      this.showContextMenu(c, v, [
        { label: r("Fit all curves (Framing)"), icon: "pi-arrows-alt", shortcut: "F", run: () => s(this) },
        { label: r("Set key at playhead"), icon: "pi-key", shortcut: "I", run: () => this.insertKeyframe() },
        { label: this.showCurveHandles ? r("Hide Bézier handles") : r("Show Bézier handles"), icon: "pi-share-alt", run: () => this.toggleCurveHandles() },
        null,
        {
          label: r("Interpolation"),
          icon: "pi-chart-line",
          disabled: d,
          items: m.map((u) => ({
            label: u.replaceAll("_", " "),
            checked: f === u,
            run: () => this.setSelectedKeysInterpolation(u)
          }))
        },
        {
          label: r("Tangents"),
          icon: "pi-share-alt",
          disabled: d,
          items: h.map((u) => ({
            label: u[0].toUpperCase() + u.slice(1),
            checked: b === u,
            run: () => this.setSelectedKeysTangentMode(u)
          }))
        },
        null,
        {
          label: r("Keyframe operations"),
          icon: "pi-sliders-v",
          items: To(this, a, t, o)
        },
        {
          label: r("Camera Shake"),
          icon: "pi-sparkles",
          items: Ao(this)
        },
        null,
        { label: l >= 2 ? r("Delete {count} keys").replace("{count}", String(l)) : r("Delete selected key"), icon: "pi-trash", danger: !0, disabled: d, run: () => this.deleteSelectedKeyframes() }
      ]);
    }
  };
}
const Qu = 220;
function ln(e) {
  return JSON.stringify({
    background: e.viewport_bg_image || "",
    sequence: e.viewport_bg_sequence || [],
    objects: (e.objects || []).map((t) => [t.id, t.type, t.asset || ""])
  });
}
function eb(e) {
  const { app: t, api: a, EditorHistory: o, ContextMenuController: n, initializeTooltips: s, promptText: i, ObjectUrlRegistry: c, buildRoot: l, dispatchDirectorKey: d, activeCameraTrack: p, bindWidgetCallbacks: f, playblastCameraTrack: b, restoreFromWidgets: m, serializeEditorState: h, syncActiveCameraTrack: v, syncFromWidgets: u, bindEditorEvents: w, activateCamera: g, addCamera: x, deleteCamera: y, drawPreviewOverlays: _, duplicateCamera: C, maximizeCameraPreview: T, refreshCameraPreviews: M, refreshCameraSelectors: L, renameCamera: D, setPlayblastCamera: A, toggleCameraView: P, captureRealtime: S, makePlayblast: E, uploadDirectorPlayblast: K, waitForMediaFrame: W, computeAudioPeaks: R, loadAudioFile: I, releaseAudio: U, stopPlay: $, togglePlay: V, applyCameraPreset: H, applyCameraShake: J, clearViewportBgImage: re, loadViewportBgFile: ee, loadViewportBgSequence: ie, drawCameraPath: pe, drawCard: ce, drawCube: ge, drawGrid: xe, drawHuman: he, drawLine3D: Ee, drawNull: we, drawOverlays: ke, drawPointField: ue, drawSpeedHeatmap: ae, drawSphere: Ce, curveChannels: We, drawCurveEditor: Ve, onCurvePointerDown: Pe, onCurvePointerMove: He, onCurvePointerUp: Ue, onTimelinePointerDown: et, onTimelinePointerMove: tt, onTimelinePointerUp: it, refreshKeys: z, resetCurveZoom: N, resetTimelineZoom: se, setChannelFilter: fe, setCurveInterpolation: $e, setTangentMode: at, timelineFrameFromEvent: ct, toggleCurveHandles: ot, zoomCurve: lt, drawTransformGizmo: Kt, frameTarget: Dt, gizmoAxes: Rt, gizmoGeometry: Nt, onPointerDown: qt, onPointerMove: Bt, onPointerUp: Wt, onWheel: Vt, pickGizmo: Ht, pickSceneObject: Ut, resetCamera: St, setTransformMode: jt, setViewMode: Gt, viewportCamera: Xt, loadCardFile: ho, loadExecutionPreview: uo, loadMediaUrl: Yt, loadModelFile: Zt, loadSelectedReference: Jt, onModelLoaded: Qt, restoreAssets: ea, syncUpstreamInputs: ta, configureDomMedia: aa, refreshSetupDiagnostic: Ct, addMediaCard: oa, addPrimitive: ra, applyObjectAnimationFrame: na, beginCameraEdit: sa, beginObjectEdit: ia, commitCameraEdit: ca, commitObjectEdit: la, copyKeyframe: da, deleteKeyframe: ma, deleteObject: pa, duplicateObject: fa, exitKeyEdit: ha, finishCameraEdit: ua, goToAdjacentKey: ba, insertKeyframe: ga, loadSelectedKeyView: va, pasteKeyframe: ya, playblastCameraAtFrame: xa, refreshInspector: wa, refreshKeyEditor: ka, refreshObjects: Sa, removeObjectResources: ja, renameObject: Ca, retimeSelectedKey: $a, selectKeyframe: _a, selectedKeyframe: Ea, selectedObject: Ma, selectObjectAnimation: Ta, setKeyInterpolation: Aa, setObjectParent: Pa, timelineKeyframes: Ia, timelineObject: za, toggleAutoKey: Fa, toggleObject: La, updateCameraFromHud: Oa, updateEditState: Ka, updateKeyVisualState: Da, updateSelectedKey: Ra, updateSelectedObject: Na, clamp: $t, cloneCamera: qa, configureCore: Ba, defaultCamera: Wa, sampleCamera: Ge, sampleObjectTransform: bo, sanitizeState: dt, worldTransform: Te } = e;
  return {
    ...Ju(e),
    setSelectMode(X) {
      if (["object", "vertex", "edge", "face"].includes(X)) {
        this.state.select_mode = X, this.subSelection = null;
        for (const j of this.root.querySelectorAll("[data-select-mode]")) {
          const k = j.dataset.selectMode === X;
          j.classList.toggle("active", k), j.setAttribute("aria-pressed", String(k));
        }
        for (const j of this.root.querySelectorAll('[data-role="select-mode"]'))
          j.value = X;
        this.serialize(), this.syncFromWidgets(), this.render(), this.setStatus(`Select Mode: ${X.toUpperCase()}`);
      }
    },
    refreshSetupDiagnostic() {
      Ct(this);
    },
    hideInternalWidgets() {
      for (const X of ["state_json", "recording_path", "card_asset", "agent_request", "scene_edit"]) {
        const j = this.node.widgets?.find((k) => k.name === X);
        j && (j.computeSize = () => [0, -4], j.draw = () => {
        }, j.hidden = !0, j.options = { ...j.options || {}, hideInVueNodes: !0 });
      }
    },
    restoreFromWidgets() {
      m(this);
    },
    // Director modal audit Lot 5: extracted from the old inline `capture`
    // closure passed to `new EditorHistory(...)` in director.js, so the
    // persistent runtime (which now owns the EditorHistory instance -- see
    // DirectorRuntime.history) can call it whenever a workbench is attached.
    captureHistorySnapshot() {
      return JSON.stringify({
        state: this.state,
        frame: this.frame,
        selectedEntity: this.selectedEntity,
        selectedObjectId: this.selectedObjectId,
        selectedObjectIds: [...this.selectedObjectIds || []],
        selectedKeyFrame: this.selectedKeyFrame,
        selectedKeyFrames: [...this.selectedKeyFrames || []],
        subSelection: this.subSelection
      });
    },
    restoreHistorySnapshot(X) {
      const j = JSON.parse(X);
      if (this.keyDrag?.badge?.remove?.(), this.boxSelect?.overlay?.remove?.(), this.drag = null, this.gizmoDrag = null, this.targetFreeDrag = null, this.pathDrag = null, this.boxSelection = null, this.keyDrag = null, this.curveDrag = null, this.curvePanDrag = null, this.curveScrub = null, this.curveBoxSelect = null, this.timelineDrag = null, this.timelinePanDrag = null, this.boxSelect = null, this.modalTransform = null, this.activePointerId != null) {
        try {
          this.interactionElement?.releasePointerCapture?.(this.activePointerId);
        } catch {
        }
        this.activePointerId = null;
      }
      const k = ln(this.state), F = new Set(this.state.objects.map((te) => te.id));
      this.state = dt(j.state);
      const O = new Set(this.state.objects.map((te) => te.id));
      for (const te of F) O.has(te) || this.removeObjectResources(te);
      this.frame = $t(j.frame, 0, this.state.duration_frames - 1);
      const B = new Set(this.state.objects.map((te) => te.id)), Y = Array.isArray(j.selectedObjectIds) ? j.selectedObjectIds : [j.selectedObjectId].filter(Boolean);
      this.selectedObjectIds = new Set(Y.filter((te) => B.has(te))), this.selectedObjectId = this.selectedObjectIds.has(j.selectedObjectId) ? j.selectedObjectId : [...this.selectedObjectIds].at(-1) || null, this.selectedEntity = this.selectedObjectIds.size ? "object" : j.selectedEntity || "camera";
      const Q = new Set(this.timelineKeyframes().map((te) => te.frame)), ve = Array.isArray(j.selectedKeyFrames) ? j.selectedKeyFrames : [j.selectedKeyFrame].filter((te) => te != null);
      this.selectedKeyFrames = new Set(ve.filter((te) => Q.has(te))), this.selectedKeyFrame = this.selectedKeyFrames.has(j.selectedKeyFrame) ? j.selectedKeyFrame : [...this.selectedKeyFrames].at(-1) ?? null, this.pathSelection = oc(this.pathSelection, this.activeCameraTrack()), this.subSelection = j.subSelection || null, this.camera = Ge(this.state, this.frame), At(this, this.activeCameraTrack(), this.camera, this.frame), this.cameraPreviewSignature = "", this.serialize(), k !== ln(this.state) && this.restoreAssets(), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render();
    },
    checkpoint(X) {
      this.history.checkpoint(X);
    },
    undo() {
      const X = this.history.undo();
      X && this.setStatus(`Undo: ${X}`);
    },
    redo() {
      const X = this.history.redo();
      X && this.setStatus(`Redo: ${X}`);
    },
    bindEditorEvents() {
      w(this);
    },
    bindWidgetCallbacks() {
      f(this);
    },
    syncFromWidgets(X = !0) {
      u(this, X);
    },
    serialize() {
      h(this);
    },
    activeCameraTrack() {
      return p(this);
    },
    playblastCameraTrack() {
      return b(this);
    },
    syncActiveCameraTrack() {
      v(this);
    },
    refreshCameraSelectors() {
      L(this);
    },
    refreshCameraPreviews() {
      M(this);
    },
    addCamera() {
      x(this);
    },
    async renameCamera(X) {
      return D(this, X);
    },
    duplicateCamera(X) {
      C(this, X);
    },
    async deleteCamera(X) {
      return y(this, X);
    },
    activateCamera(X) {
      g(this, X);
    },
    setPlayblastCamera(X) {
      A(this, X);
    },
    scheduleResizeAndRender() {
      this.resizeScheduled || (this.resizeScheduled = !0, this.resizeFrame = requestAnimationFrame(() => {
        this.resizeScheduled = !1, !this.disposed && (this.resizeCanvas(), this.render());
      }));
    },
    // Re-fit the LiteGraph node to the DOM widget's current content height. The
    // DOM widget reports Math.max(700, root.scrollHeight) from getHeight(), but
    // ComfyUI only re-reads that on a layout pass -- so a resizable panel that
    // just grew (the Outliner list, the camera-preview strip) needs to ask for
    // one explicitly or the node clips the taller content behind a scrollbar.
    //
    // Hosted in the WorkbenchHost modal, growing the underlying graph node is a
    // pure side effect (the modal's box is independent of node.size) that used
    // to silently resize the saved node from dragging an internal splitter.
    // Skip that part there; the .viewport-wrap ResizeObserver (editor-global.js)
    // already repaints the viewport/canvas for both paths (Lot 4).
    refitNode() {
      if (this.disposed) return;
      const X = this.node;
      if (!this.root?.closest?.(".oc-workbench-content"))
        try {
          if (X && typeof X.computeSize == "function" && typeof X.setSize == "function") {
            const j = X.computeSize();
            Array.isArray(j) && X.setSize([X.size?.[0] ?? j[0], j[1]]);
          }
          X?.graph?.setDirtyCanvas?.(!0, !0);
        } catch {
        }
      this.scheduleResizeAndRender();
    },
    resizeCanvas() {
      const X = this.root.querySelector(".viewport-wrap");
      if (!X) return;
      const j = Math.min(2, window.devicePixelRatio || 1), k = X.clientWidth || 320, F = X.clientHeight || 180, O = Math.max(320, Math.round(k * j)), B = Math.max(180, Math.round(F * j));
      this.modelPreview && !this.recording ? Object.assign(this.canvas, mr(this)) : !this.recording && (this.canvas.width !== O || this.canvas.height !== B) && (this.canvas.width = O, this.canvas.height = B);
      for (const Y of this.cameraPreviewCanvases.values()) {
        const Q = Y.clientWidth || 220, ve = Y.clientHeight || 124, te = Math.max(j, Qu / Math.max(1, Q)), Oe = Math.max(1, Math.round(Q * te)), Ie = Math.max(1, Math.round(ve * te));
        (Y.width !== Oe || Y.height !== Ie) && (Y.width = Oe, Y.height = Ie);
      }
      this.drawCurveEditor();
    }
  };
}
function js(e) {
  e.serialize(), e.refreshObjects(), e.refreshKeys(), e.refreshKeyEditor(), e.refreshInspector(), e.drawCurveEditor(), e.render();
}
function tb(e, t) {
  const a = e.state.cameras.find((n) => n.id === t);
  if (!a) return;
  e.checkpoint("Reset camera animation"), e.finishCameraEdit();
  const o = Mn();
  o.position = [0, 0, 0], o.target = [0, 0, -1], a.camera = me(o), a.keyframes = [{ frame: 0, camera: me(o), interpolation: "ease" }], e.state.active_camera_id = a.id, e.state.camera = me(o), e.state.keyframes = a.keyframes, e.camera = me(o), e.frame = 0, e.selectedEntity = "camera", e.selectedObjectId = null, e.selectedKeyFrame = 0, e.editingKeyFrame = null, e.cameraEditKey = null, e.cameraEditActive = !1, e.cameraPreviewSignature = "", js(e), e.refreshCameraSelectors(), e.setStatus(r("{value1} animation reset", { value1: a.name }));
}
function ab(e, t) {
  const a = e.state.objects.find((o) => o.id === t);
  a && (e.checkpoint("Reset object animation"), a.keyframes = [], a.position = [0, 0, 0], a.rotation = [0, 0, 0], e.frame = 0, e.selectedEntity = "object", e.selectedObjectId = a.id, e.selectedKeyFrame = null, e.editingKeyFrame = null, js(e), e.setStatus(r("{value1} animation reset", { value1: a.name || a.type })));
}
const dn = { motion: "motion", shot: "display", health: "health" }, ob = {
  object: "Object",
  camera: "Camera",
  camera_target: "Look-At Target",
  camera_path: "Camera Path"
}, rb = { motion: "Motion", shot: "Shot", health: "Health" }, nb = ["entity", "motion", "shot", "health"];
function Cs(e) {
  return e.inspectorMode && e.inspectorMode !== "entity" ? e.inspectorMode : "entity";
}
function sb(e) {
  const t = Cs(e);
  return dn[t] ? dn[t] : e.selectedEntity === "object" ? "scene" : "camera";
}
function ib(e) {
  return [
    e.selectedEntity || "",
    e.selectedObjectId || "",
    e.selectedKeyFrame ?? "",
    [...e.selectedObjectIds || []].sort().join(",")
  ].join("|");
}
function cb(e) {
  const t = ib(e);
  e._lastInspectorSelKey !== void 0 && e._lastInspectorSelKey !== t && (e.inspectorMode = "entity"), e._lastInspectorSelKey = t, $s(e);
}
function $s(e) {
  const t = sb(e);
  for (const s of e.root.querySelectorAll("[data-tab-panel]"))
    s.hidden = s.dataset.tabPanel !== t;
  const a = t === "motion";
  e.root.classList.toggle("oc-motion-mode", a), !a && (e.state?.motion_tool || "select") !== "select" && (e.state.motion_tool = "select", e.motionTrackDraft = null);
  const o = Cs(e);
  for (const s of e.root.querySelectorAll("[data-inspector-mode]")) {
    const i = s.dataset.inspectorMode === o;
    s.classList.toggle("active", i), s.setAttribute("aria-pressed", String(i));
  }
  const n = e.root.querySelector('[data-role="inspector-title"]');
  n && (n.textContent = o === "entity" ? r(ob[e.selectedEntity] || "Inspector") : r(rb[o] || "Inspector"));
}
function lb(e, t) {
  e.inspectorMode = nb.includes(t) ? t : "entity", $s(e), e.render?.(), e.refitNode?.();
}
function db(e) {
  const { app: t, api: a, EditorHistory: o, ContextMenuController: n, initializeTooltips: s, promptText: i, ObjectUrlRegistry: c, buildRoot: l, dispatchDirectorKey: d, activeCameraTrack: p, bindWidgetCallbacks: f, playblastCameraTrack: b, restoreFromWidgets: m, serializeEditorState: h, syncActiveCameraTrack: v, syncFromWidgets: u, bindEditorEvents: w, activateCamera: g, addCamera: x, deleteCamera: y, drawPreviewOverlays: _, duplicateCamera: C, maximizeCameraPreview: T, refreshCameraPreviews: M, refreshCameraSelectors: L, renameCamera: D, setPlayblastCamera: A, toggleCameraView: P, captureRealtime: S, makePlayblast: E, uploadDirectorPlayblast: K, waitForMediaFrame: W, computeAudioPeaks: R, loadAudioFile: I, releaseAudio: U, stopPlay: $, togglePlay: V, applyCameraPreset: H, applyCameraShake: J, clearViewportBgImage: re, loadViewportBgFile: ee, loadViewportBgSequence: ie, drawCameraPath: pe, drawCard: ce, drawCube: ge, drawGrid: xe, drawHuman: he, drawLine3D: Ee, drawNull: we, drawOverlays: ke, drawPointField: ue, drawSpeedHeatmap: ae, drawSphere: Ce, curveChannels: We, drawCurveEditor: Ve, onCurvePointerDown: Pe, onCurvePointerMove: He, onCurvePointerUp: Ue, onTimelinePointerDown: et, onTimelinePointerMove: tt, onTimelinePointerUp: it, refreshKeys: z, resetCurveZoom: N, resetTimelineZoom: se, setChannelFilter: fe, setCurveInterpolation: $e, setTangentMode: at, timelineFrameFromEvent: ct, toggleCurveHandles: ot, zoomCurve: lt, drawTransformGizmo: Kt, frameTarget: Dt, gizmoAxes: Rt, gizmoGeometry: Nt, onPointerDown: qt, onPointerMove: Bt, onPointerUp: Wt, onWheel: Vt, pickGizmo: Ht, pickSceneObject: Ut, resetCamera: St, setTransformMode: jt, setViewMode: Gt, viewportCamera: Xt, loadCardFile: ho, loadExecutionPreview: uo, loadMediaUrl: Yt, loadModelFile: Zt, loadSelectedReference: Jt, onModelLoaded: Qt, restoreAssets: ea, syncUpstreamInputs: ta, configureDomMedia: aa, refreshSetupDiagnostic: Ct, addMediaCard: oa, addPrimitive: ra, applyObjectAnimationFrame: na, beginCameraEdit: sa, beginObjectEdit: ia, commitCameraEdit: ca, commitObjectEdit: la, copyKeyframe: da, deleteKeyframe: ma, deleteObject: pa, deleteSelectedObjects: fa, duplicateObject: ha, exitKeyEdit: ua, finishCameraEdit: ba, goToAdjacentKey: ga, insertKeyframe: va, loadSelectedKeyView: ya, pasteKeyframe: xa, playblastCameraAtFrame: wa, refreshInspector: ka, refreshKeyEditor: Sa, refreshObjects: ja, removeObjectResources: Ca, renameObject: $a, retimeSelectedKey: _a, selectKeyframe: Ea, selectedKeyframe: Ma, selectedObject: Ta, selectObjectAnimation: Aa, setKeyInterpolation: Pa, setKeyTangentMode: Ia, setObjectParent: za, timelineKeyframes: Fa, timelineObject: La, toggleAutoKey: Oa, toggleObject: Ka, updateCameraFromHud: Da, updateCameraRotationFromHud: Ra, updateEditState: Na, updateKeyVisualState: $t, updateSelectedKey: qa, updateSelectedObject: Ba, clamp: Wa, cloneCamera: Ge, configureCore: bo, defaultCamera: dt, sampleCamera: Te, sampleObjectTransform: mt, sanitizeState: X, worldTransform: j } = e;
  return {
    setChannelFilter(k) {
      fe(this, k);
    },
    setFrame(k, F = !1, O = !0) {
      this.frame = Wa(Math.round(k), 0, this.state.duration_frames - 1), this.editingKeyFrame !== this.frame && (this.editingKeyFrame = null), this.camera = Te(this.activeCameraTrack(), this.frame, this.state.objects), At(this, this.activeCameraTrack(), this.camera, this.frame), this.applyObjectAnimationFrame();
      const B = this.dom ||= Un(this.root);
      for (const Z of B.frames) document.activeElement !== Z && (Z.value = String(this.frame));
      for (const Z of B.scrubs) Z.value = String(this.frame);
      for (const Z of B.cameraFov) document.activeElement !== Z && (Z.value = String(Math.round(this.camera.fov * 100) / 100));
      for (const Z of B.cameraRoll) document.activeElement !== Z && (Z.value = String(Math.round((this.camera.roll || 0) * 100) / 100));
      for (const Z of B.cameraFocal) document.activeElement !== Z && (Z.value = er(this.camera.fov));
      for (const Z of B.viewportZoom) Z.textContent = `${(Number(this.camera.zoom) || 1).toFixed(2)}x`;
      for (const Z of B.cameraType) document.activeElement !== Z && (Z.value = this.camera.camera_type || "perspective");
      for (const Z of B.cameraNear) document.activeElement !== Z && (Z.value = String(this.camera.near ?? 0.01));
      for (const Z of B.cameraFar) document.activeElement !== Z && (Z.value = String(this.camera.far ?? 1e4));
      const Y = this.frame / this.state.fps;
      for (const Z of this.cardMediaById.values()) Z instanceof HTMLVideoElement && Number.isFinite(Z.duration) && Z.duration > 0 && (Z.currentTime = Y % Z.duration);
      const Q = Math.floor(Y / 60), ve = Math.floor(Y % 60), te = Math.floor(Y % 1 * 1e3), Oe = this.frame % Math.max(1, Math.round(this.state.fps)), Ie = Math.floor(this.frame / this.state.fps);
      if ((B.time || this.root.querySelector('[data-role="time"]')).textContent = this.state.timecode_mode === "timecode" ? `${String(Math.floor(Ie / 3600)).padStart(2, "0")}:${String(Math.floor(Ie / 60) % 60).padStart(2, "0")}:${String(Ie % 60).padStart(2, "0")}:${String(Oe).padStart(2, "0")}` : `${String(Q).padStart(2, "0")}:${String(ve).padStart(2, "0")}.${String(te).padStart(3, "0")}`, O) this.refreshKeys();
      else {
        Fn(this);
        for (const Z of this.root.querySelectorAll("[data-key-frame]")) {
          const le = Number(Z.dataset.keyFrame);
          Z.classList.toggle("at-playhead", le === this.frame), Z.classList.toggle("selected", le === this.selectedKeyFrame), Z.classList.toggle("editing", le === this.editingKeyFrame);
        }
        this.refreshKeyEditor(), this.drawCurveEditor();
      }
      F || this.serialize(), this.refreshInspector(), F && this.playing && !this.recording ? this.requestRender("frame") : this.render();
    },
    timelineObject() {
      return La(this);
    },
    timelineKeyframes() {
      return Fa(this);
    },
    // The camera key the playhead is parked on, or null when between keys.
    // The new-key interpolation select branches on this directly; other camera
    // edits go through beginCameraEdit(), which resolves the same auto-key vs.
    // transient-preview question consistently (and always checkpoints/serializes).
    activeKeyframe() {
      return (this.activeCameraTrack()?.keyframes || []).find((F) => F.frame === this.frame) || null;
    },
    applyObjectAnimationFrame() {
      na(this, mt);
    },
    insertKeyframe() {
      for (const k of this.root.querySelectorAll('[data-act="key"]'))
        k.classList.remove("key-pulse"), k.offsetWidth, k.classList.add("key-pulse");
      va(this);
    },
    setKeyInterpolation(k) {
      Pa(this, k);
    },
    setKeyTangentMode(k) {
      Ia(this, k);
    },
    deleteKeyframe() {
      ma(this);
    },
    copyKeyframe() {
      da(this);
    },
    pasteKeyframe() {
      xa(this);
    },
    resetCamera() {
      St(this, dt);
    },
    resetCameraAnimation(k) {
      tb(this, k);
    },
    resetObjectAnimation(k) {
      ab(this, k);
    },
    selectedKeyframe() {
      return Ma(this);
    },
    selectKeyframe(k) {
      Ea(this, k);
    },
    beginCameraEdit() {
      return sa(this);
    },
    commitCameraEdit() {
      ca(this);
    },
    finishCameraEdit() {
      ba(this);
    },
    exitKeyEdit(k = !1) {
      ua(this, k);
    },
    toggleAutoKey() {
      Oa(this);
    },
    updateEditState() {
      Na(this);
    },
    updateKeyVisualState() {
      $t(this);
    },
    curveChannels() {
      return We(this);
    },
    drawCurveEditor() {
      Ve(this);
    },
    onCurvePointerDown(k) {
      Pe(this, k);
    },
    onCurvePointerMove(k) {
      He(this, k);
    },
    onCurvePointerUp(k) {
      Ue(this, k);
    },
    setCurveInterpolation(k) {
      $e(this, k);
    },
    setTangentMode(k) {
      at(this, k);
    },
    // Spatial Bézier handle mode (Auto Smooth / Aligned / Free / Corner) for the
    // selected camera keyframe -- the viewport curve, not the timeline F-curve.
    setSpatialHandleMode(k) {
      if (!An.includes(k)) return;
      const O = this.activeCameraTrack()?.keyframes || [], B = O.findIndex((Y) => Y.frame === this.selectedKeyFrame);
      if (B < 0) {
        this.setStatus(r("Select a camera keyframe first"));
        return;
      }
      this.checkpoint(r("Camera path handle: {mode}").replace("{mode}", k)), qc(O[B], k, {
        prevKey: O[B - 1] || null,
        nextKey: O[B + 1] || null
      }), this.webgl && (this.webgl.pathKey = ""), this.serialize(), this.refreshKeys(), this.setFrame(this.frame, !1, !1), this.render(), this.setStatus(r("Curve handle updated"));
    },
    // Called from the viewport drag loop (viewport-controls/interactions.js) so
    // that eagerly-loaded module needs no static import of the curve maths.
    dragCurveHandle(k, F, O, B) {
      Nc(k, F, O, B || {});
    },
    // Position/Target component toggle for the primary selected path key (plan
    // section 12.1). Only ever changes which point a translate gizmo attaches
    // to (see transform-target.js's path_point_target); it never mutates a
    // keyframe, so no checkpoint/undo entry is needed here.
    setPathSelectionComponent(k) {
      this.pathSelection = nc(this.pathSelection, k), this.refreshInspector(), this.render();
    },
    // Double-click on the rendered path between two keys inserts a new camera
    // key there (plan section 26 Task 8). Returns false (and does nothing) when
    // the cursor isn't over a path segment, so the caller can fall back to its
    // other double-click behaviour (setTargetAtCursor).
    insertPathKeyAtCursor(k) {
      if (!k || !this.webgl?.pickPathSegment) return !1;
      const F = this.interactionElement.getBoundingClientRect(), O = (k.clientX - F.left) * this.canvas.width / Math.max(1, F.width), B = (k.clientY - F.top) * this.canvas.height / Math.max(1, F.height), Y = this.webgl.pickPathSegment([O, B]);
      if (!Y) return !1;
      const Q = (this.state.cameras || []).find((te) => te.id === Y.cameraId);
      if (!Q || Q.locked) return !1;
      const ve = Rc(Q.keyframes || [], {
        leftFrame: Y.leftFrame,
        rightFrame: Y.rightFrame,
        t: Y.t
      });
      return ve.ok ? (this.checkpoint(r("Insert camera path key")), Q.id !== this.state.active_camera_id && this.activateCamera(Q.id), Q.keyframes = ve.keys, this.state.keyframes = ve.keys, this.camera = Te(Q, this.frame, this.state.objects), Q.camera = Ge(this.camera), rc(this, { cameraId: Q.id, frame: ve.frame, additive: !1 }), this.serialize(), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render(), this.setStatus(r("Camera path key inserted at frame {frame}").replace("{frame}", String(ve.frame))), !0) : (this.setStatus(ve.reason === "no_free_frame" ? r("No free frame here to insert a key") : r("Could not insert a key here")), !0);
    },
    // Select the active camera's whole path as one transform target. The gizmo
    // only draws in an editor view, so a shot-camera view drops to perspective.
    selectCameraPath() {
      return this.activeCameraTrack()?.keyframes?.length >= 1 ? (this.finishCameraEdit(), this.selectedEntity = "camera_path", this.selectedObjectId = null, this.selectedObjectIds = /* @__PURE__ */ new Set(), this.editingKeyFrame = null, this.state.view_mode === "camera" && this.setViewMode("perspective"), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render(), !0) : !1;
    },
    // One affine transform applied to every keyframe of the active path at once
    // (options: { mode, delta | factors | rotationDeg }; origin defaults to the
    // path centroid). Backs the path gizmo's numeric / keyboard entry.
    transformCameraPath(k) {
      const F = this.activeCameraTrack();
      if (!F || F.locked || !(F.keyframes?.length >= 1)) return !1;
      this.checkpoint("Transform camera path");
      const O = Sn(F.keyframes, { origin: wn(F.keyframes), ...k });
      return F.keyframes = O, F.id === this.state.active_camera_id && (this.state.keyframes = O), this.camera = Te(F, this.frame, this.state.objects), F.camera = Ge(this.camera), this.serialize(), this.refreshKeys(), this.refreshInspector(), this.render(), this.renderCameraView?.(), !0;
    },
    // "Redistribute Timing" (plan section 26 Task 10 / spec section 14.3):
    // reflows the active camera's own existing key range using each key's
    // authoring Timing Weight, never touching any other camera or object.
    redistributeActiveCameraTiming() {
      const k = this.activeCameraTrack();
      if (!k || k.locked || !(k.keyframes?.length >= 2))
        return k?.keyframes?.length < 2 && this.setStatus(r("Need at least two keys to redistribute timing")), !1;
      const F = [...k.keyframes].sort((B, Y) => B.frame - Y.frame), O = jn(F, {
        startFrame: F[0].frame,
        endFrame: F[F.length - 1].frame
      });
      return O.ok ? (this.checkpoint(r("Redistribute camera path timing")), k.keyframes = O.keys, k.id === this.state.active_camera_id && (this.state.keyframes = O.keys), this.camera = Te(k, this.frame, this.state.objects), k.camera = Ge(this.camera), this.serialize(), this.refreshKeys(), this.refreshKeyEditor(), this.refreshInspector(), this.render(), this.setStatus(r("Camera path timing redistributed")), !0) : (this.setStatus(O.reason === "insufficient_frame_slots" ? r("Not enough frame slots to redistribute this many keys") : r("Could not redistribute timing")), !1);
    },
    // Camera Path Presets (plan section 26 Task 11 / spec section 17): a
    // single compact picker over every preset type instead of one toolbar
    // button per preset. Generated keys are ordinary camera keyframes -- fully
    // editable afterward by the regular point/curve/timing tools -- covering
    // the active camera's current playback range by default.
    async openCameraPathPresetPicker() {
      const k = this.activeCameraTrack();
      if (!k || k.locked)
        return this.setStatus(r("{name} is locked").replace("{name}", k?.name || r("Camera"))), !1;
      const F = Dc.map((B) => ({ id: B, label: r(Er[B] || B) })), O = await Pn({ title: r("Camera Path Preset"), items: F, owner: this });
      return O ? this.applyCameraPathPreset(O) : !1;
    },
    applyCameraPathPreset(k, F = {}) {
      const O = this.activeCameraTrack();
      if (!O || O.locked)
        return this.setStatus(r("{name} is locked").replace("{name}", O?.name || r("Camera"))), !1;
      const [B, Y] = qo(this.state), Q = Kc({ type: k, camera: this.camera, startFrame: B, endFrame: Y, params: F });
      return Q.ok ? (this.checkpoint(r("Apply camera path preset")), O.keyframes = Q.keyframes, O.id === this.state.active_camera_id && (this.state.keyframes = Q.keyframes), this.camera = Te(O, this.frame, this.state.objects), O.camera = Ge(this.camera), this.serialize(), this.refreshObjects(), this.refreshKeys(), this.refreshInspector(), this.render(), this.setStatus(r("{preset} camera path generated").replace("{preset}", r(Er[k] || k))), !0) : (this.setStatus(Q.reason === "insufficient_frame_slots" ? r("Not enough frames in the playback range for this preset") : r("Could not generate that camera path preset")), !1);
    },
    toggleCurveHandles() {
      ot(this);
    },
    onTimelineWheel(k) {
      onTimelineWheel(this, k);
    },
    resetTimelineZoom() {
      se(this);
    },
    toggleInspector(k) {
      const F = this.root.querySelector('[data-role="viewport-inspector"]');
      if (!F) return;
      const O = k !== void 0 ? k : F.dataset.collapsed !== "true";
      F.dataset.collapsed = String(O);
      for (const B of this.root.querySelectorAll('[data-act="toggle-inspector"]'))
        B.classList.toggle("active", !O), B.setAttribute("aria-pressed", String(!O));
      this.setStatus(O ? "Inspector hidden (N)" : "Inspector shown");
    },
    refreshKeys() {
      z(this);
    },
    refreshKeyEditor() {
      Sa(this);
    },
    retimeSelectedKey(k, F = !1) {
      _a(this, k, F);
    },
    updateSelectedKey() {
      qa(this);
    },
    updateKeyFromView() {
      updateKeyFromView(this);
    },
    loadSelectedKeyView() {
      ya(this);
    },
    goToAdjacentKey(k) {
      ga(this, k);
    },
    addPrimitive(k) {
      ra(this, k);
    },
    async renameObject(k) {
      return $a(this, k);
    },
    duplicateObject(k) {
      ha(this, k);
    },
    toggleObject(k) {
      Ka(this, k);
    },
    showAllObjects() {
      const k = this.state.objects.filter((F) => F.enabled === !1);
      if (k.length) {
        this.checkpoint("Show all objects");
        for (const F of k) F.enabled = !0;
        this.serialize(), this.refreshObjects(), this.render(), this.setStatus("All objects shown");
      }
    },
    selectHierarchy(k = this.selectedObjectId) {
      if (!k) return;
      const F = /* @__PURE__ */ new Set([k]);
      let O = !0;
      for (; O; ) {
        O = !1;
        for (const B of this.state.objects)
          B.parent_id && F.has(B.parent_id) && !F.has(B.id) && (F.add(B.id), O = !0);
      }
      this.selectedObjectIds = F, this.selectedObjectId = k, this.selectedEntity = "object", this.refreshObjects(), this.refreshInspector(), this.render(), this.setStatus(`Hierarchy selected: ${F.size} object(s)`);
    },
    async deleteObject(k) {
      return pa(this, k);
    },
    async deleteSelectedObjects() {
      return fa(this);
    },
    duplicateSelectedObjects() {
      return Su(this);
    },
    toggleSelectedObjects(k = null) {
      return ju(this, k);
    },
    lockSelectedObjects(k = null) {
      return Cu(this, k);
    },
    selectAllObjects() {
      return $u(this);
    },
    deselectAll() {
      return Ss(this);
    },
    invertSelection() {
      return _u(this);
    },
    addMediaCard() {
      oa(this);
    },
    selectedObject() {
      return Ta(this);
    },
    playblastCameraAtFrame() {
      return At(this, b(this), wa(this, Te), this.frame);
    },
    viewportCamera() {
      return Xt(this);
    },
    setViewMode(k) {
      Gt(this, k);
    },
    toggleCameraView() {
      P(this);
    },
    setDensity(k) {
      ["basic", "animation", "advanced"].includes(k) || (k = "advanced"), this.state.ui_density = k, this.root.dataset.density = k, this.root.querySelector('[data-role="ui-density"]').value = k;
      const F = this.root.querySelector("[data-inspector-mode].active");
      F && getComputedStyle(F).display === "none" && this.setInspectorMode("entity"), this.serialize(), requestAnimationFrame(() => {
        this.resizeCanvas(), this.render();
      }), this.setStatus(`Interface: ${k}`);
    },
    lookAtObject(k) {
      const F = this.state.objects.find((O) => O.id === k);
      if (F) {
        this.checkpoint("Look-at constraint");
        for (const O of this.state.cameras)
          for (const B of O.keyframes) B.camera.target = [...F.position || [0, 1.5, 0]];
        this.camera = Te(this.state, this.frame), this.serialize(), this.refreshKeys(), this.render(), this.setStatus(`Cameras look at ${F.name || F.type}`);
      }
    },
    setTransformMode(k) {
      jt(this, k);
    },
    refreshInspector() {
      this.perf && (this.perf.inspectorRefreshCount = (this.perf.inspectorRefreshCount || 0) + 1), ka(this), cb(this);
    },
    setInspectorMode(k) {
      lb(this, k);
    },
    updateSelectedObject() {
      Ba(this);
    },
    beginObjectEdit(k) {
      return ia(this, k);
    },
    commitObjectEdit(k) {
      la(this, k);
    },
    updateCameraFromHud() {
      Da(this);
    },
    updateCameraRotationFromHud() {
      Ra(this);
    },
    selectObjectAnimation(k) {
      Aa(this, k);
    },
    setObjectParent(k) {
      za(this, k);
    },
    refreshObjects() {
      ja(this);
    },
    removeObjectResources(k) {
      Ca(this, k);
    },
    aimAtSelectedObject(k) {
      this.checkpoint("Aim & track subject");
      const F = this.activeCameraTrack(), O = k && this.state.objects.find((Q) => Q.id === k) || this.selectedObject() || this.state.objects.find((Q) => Q.id === "subject") || this.state.objects[0];
      if (!O) return;
      F.target_object_id !== O.id && (F.aim_bone = null), F.target_object_id = O.id, F.id === this.state.active_camera_id && (this.state.target_object_id = O.id, this.state.aim_bone = F.aim_bone);
      const Y = (O.type === "model" || O.type === "glb" ? this.webgl?.getObjectWorldCenter?.(O.id) : null) || (O.keyframes?.length ? mt(O, this.frame).position : O.position || [0, 1.5, 0]);
      this.camera.target = [...Y], this.beginCameraEdit(), this.commitCameraEdit(), this.finishCameraEdit(), this.serialize(), this.refreshInspector(), this.updateHudCamera(), this.render(), this.setStatus(`Camera tracking locked to ${O.name || O.id}`);
    },
    setAimBone(k) {
      nu(this, k);
    },
    bakeAimConstraint(k) {
      su(this, k);
    },
    setCameraTrackingTarget(k) {
      this.checkpoint("Change camera tracking target");
      const F = this.activeCameraTrack();
      F.target_object_id !== (k || null) && (F.aim_bone = null), F.target_object_id = k || null, F.id === this.state.active_camera_id && (this.state.target_object_id = k || null, this.state.aim_bone = F.aim_bone), this.camera = Te(F, this.frame, this.state.objects), At(this, F, this.camera, this.frame), this.serialize(), this.refreshInspector(), this.render(), this.setStatus(k ? `Camera tracking: ${k}` : "Camera tracking disabled (manual target)");
    },
    bakeAimToKeyframes() {
      this.checkpoint("Bake aim to keyframes");
      const k = this.activeCameraTrack(), F = k.target_object_id || this.state.target_object_id || "subject", O = this.state.objects.find((Y) => Y.id === F) || this.state.objects[0];
      if (!O || !k.keyframes?.length) return;
      const B = O.type === "model" || O.type === "glb" ? this.webgl?.getObjectWorldCenter?.(O.id) : null;
      for (const Y of k.keyframes) {
        const Q = (O.type === "model" || O.type === "glb") && B && !O.keyframes?.length ? B : O.keyframes?.length ? mt(O, Y.frame).position : O.position || [0, 1.5, 0];
        Y.camera.target = [...Q];
      }
      k.id === this.state.active_camera_id && (this.state.keyframes = k.keyframes), this.serialize(), this.refreshKeys(), this.refreshInspector(), this.render(), this.setStatus(`Aim baked across all keyframes following ${O.name || O.id}`);
    }
  };
}
function mb(e) {
  const { app: t, api: a, EditorHistory: o, ContextMenuController: n, initializeTooltips: s, promptText: i, ObjectUrlRegistry: c, buildRoot: l, dispatchDirectorKey: d, activeCameraTrack: p, bindWidgetCallbacks: f, playblastCameraTrack: b, restoreFromWidgets: m, serializeEditorState: h, syncActiveCameraTrack: v, syncFromWidgets: u, bindEditorEvents: w, activateCamera: g, addCamera: x, deleteCamera: y, drawPreviewOverlays: _, duplicateCamera: C, maximizeCameraPreview: T, refreshCameraPreviews: M, refreshCameraSelectors: L, renameCamera: D, setPlayblastCamera: A, toggleCameraView: P, captureRealtime: S, makePlayblast: E, uploadDirectorPlayblast: K, waitForMediaFrame: W, computeAudioPeaks: R, loadAudioFile: I, releaseAudio: U, stopPlay: $, togglePlay: V, applyCameraPreset: H, applyCameraShake: J, clearViewportBgImage: re, loadViewportBgFile: ee, loadViewportBgSequence: ie, drawCameraPath: pe, drawCard: ce, drawCube: ge, drawGrid: xe, drawHuman: he, drawLine3D: Ee, drawNull: we, drawOverlays: ke, drawPointField: ue, drawSpeedHeatmap: ae, drawSphere: Ce, curveChannels: We, drawCurveEditor: Ve, fitCurveView: Pe, onCurveDoubleClick: He, onCurvePointerDown: Ue, onCurvePointerMove: et, onCurvePointerUp: tt, onTimelinePointerDown: it, onTimelinePointerMove: z, onTimelinePointerUp: N, refreshKeys: se, resetCurveZoom: fe, resetTimelineZoom: $e, setChannelFilter: at, setCurveInterpolation: ct, setTangentMode: ot, timelineFrameFromEvent: lt, toggleCurveHandles: Kt, zoomCurve: Dt, drawTransformGizmo: Rt, frameTarget: Nt, gizmoAxes: qt, gizmoGeometry: Bt, onPointerDown: Wt, onPointerMove: Vt, onPointerUp: Ht, onWheel: Ut, pickGizmo: St, pickSceneObject: jt, resetCamera: Gt, setTransformMode: Xt, setViewMode: ho, viewportCamera: uo, loadCardFile: Yt, loadExecutionPreview: Zt, loadMediaUrl: Jt, loadModelFile: Qt, loadSelectedReference: ea, onModelLoaded: ta, restoreAssets: aa, syncUpstreamInputs: Ct, configureDomMedia: oa, refreshSetupDiagnostic: ra, addMediaCard: na, addPrimitive: sa, applyObjectAnimationFrame: ia, beginCameraEdit: ca, beginObjectEdit: la, commitCameraEdit: da, commitObjectEdit: ma, copyKeyframe: pa, deleteKeyframe: fa, deleteObject: ha, duplicateObject: ua, exitKeyEdit: ba, finishCameraEdit: ga, goToAdjacentKey: va, insertKeyframe: ya, loadSelectedKeyView: xa, pasteKeyframe: wa, playblastCameraAtFrame: ka, refreshInspector: Sa, refreshKeyEditor: ja, refreshObjects: Ca, removeObjectResources: $a, renameObject: _a, retimeSelectedKey: Ea, selectKeyframe: Ma, selectedKeyframe: Ta, selectedObject: Aa, selectObjectAnimation: Pa, setKeyInterpolation: Ia, setObjectParent: za, timelineKeyframes: Fa, timelineObject: La, toggleAutoKey: Oa, toggleObject: Ka, updateCameraFromHud: Da, updateEditState: Ra, updateKeyVisualState: Na, updateSelectedKey: $t, updateSelectedObject: qa, clamp: Ba, cloneCamera: Wa, configureCore: Ge, defaultCamera: bo, sampleCamera: dt, sampleObjectTransform: Te, sanitizeState: mt, worldTransform: X } = e;
  return {
    setTargetAtCursor(j) {
      if (!j) return;
      const k = this.interactionElement.getBoundingClientRect(), F = (j.clientX - k.left) * this.canvas.width / Math.max(1, k.width), O = (j.clientY - k.top) * this.canvas.height / Math.max(1, k.height), B = this.webgl?.intersectScenePoint?.(F, O, this.canvas.width, this.canvas.height);
      B && (this.checkpoint("Set camera target"), this.beginCameraEdit(), this.camera.target = [
        Math.round(B[0] * 1e3) / 1e3,
        Math.round(B[1] * 1e3) / 1e3,
        Math.round(B[2] * 1e3) / 1e3
      ], this.commitCameraEdit(), this.finishCameraEdit(), this.updateHudCamera(), this.refreshInspector(), this.render(), this.setStatus(`Target set to [${this.camera.target.join(", ")}]`));
    },
    focusCameraTarget() {
      this.frameTarget();
    },
    updateHudCamera() {
      this.refreshInspector();
    },
    togglePlay() {
      V(this);
    },
    stopPlay() {
      $(this);
    },
    computeAudioPeaks() {
      R(this);
    },
    async loadAudioFile(j) {
      return I(this, j);
    },
    applyCameraPreset(j) {
      H(this, j);
    },
    applyCameraShake(j) {
      J(this, j);
    },
    clearCaches() {
      if (this.checkpoint("Clear caches"), this.objectUrls?.clear(), U(this), this.webgl) {
        for (const j of this.webgl.models.values())
          try {
            j.scene && disposeObject(j.scene, !0);
          } catch {
          }
        this.webgl.models.clear(), this.webgl.modelLoads.clear(), this.webgl.sceneKey = "", this.webgl.mediaSignature = "", this.webgl.modelSignature = "", this.webgl.pathKey = "", this.webgl.bgLoadGeneration += 1, this.webgl.bgTextureLoads?.clear();
        for (const j of new Set(this.webgl.bgTextureCache?.values() || []))
          try {
            j.dispose();
          } catch {
          }
        this.webgl.bgTextureCache?.clear(), this.webgl.bgTexture = null, this.webgl.bgImageUrl = "";
      }
      if (this.cameraWebgl) {
        for (const j of this.cameraWebgl.models.values())
          try {
            j.scene && disposeObject(j.scene, !0);
          } catch {
          }
        this.cameraWebgl.models.clear(), this.cameraWebgl.modelLoads.clear(), this.cameraWebgl.sceneKey = "", this.cameraWebgl.mediaSignature = "", this.cameraWebgl.modelSignature = "", this.cameraWebgl.pathKey = "", this.cameraWebgl.bgLoadGeneration += 1, this.cameraWebgl.bgTextureLoads?.clear();
        for (const j of new Set(this.cameraWebgl.bgTextureCache?.values() || []))
          try {
            j.dispose();
          } catch {
          }
        this.cameraWebgl.bgTextureCache?.clear(), this.cameraWebgl.bgTexture = null, this.cameraWebgl.bgImageUrl = "";
      }
      this.upstreamSignature = "", this.cameraPreviewSignature = "", this.cardMediaById.clear(), this.cardMedia = null, this.restoreAssets(), this.syncUpstreamInputs(), this.refreshObjects(), this.refreshKeys(), this.refreshCameraSelectors(), this.renderCameraView(), this.render(), this.setStatus("Caches cleared & memory freed");
    },
    snapFrame(j) {
      return !this.state.snap_enabled || this.state.snap_frames <= 1 ? Math.round(j) : Math.round(Math.round(j) / this.state.snap_frames) * this.state.snap_frames;
    },
    toggleLoop() {
      this.state.loop_playback = !this.state.loop_playback, this.serialize();
      const j = this.root.querySelector('[data-act="loop"]');
      j.classList.toggle("active", this.state.loop_playback), j.setAttribute("aria-pressed", String(this.state.loop_playback)), this.setStatus(`Loop ${this.state.loop_playback ? "on" : "off"}`);
    },
    setPlaybackRange(j) {
      const k = this.state.playback_range || [0, this.state.duration_frames - 1];
      j === "start" ? k[0] = Math.min(this.frame, k[1]) : j === "end" && (k[1] = Math.max(this.frame, k[0])), this.state.playback_range = k, this.serialize(), this.refreshKeys(), this.setStatus(`Range: F${k[0]}–F${k[1]}`);
    },
    clearPlaybackRange() {
      this.state.playback_range = null, this.serialize(), this.refreshKeys(), this.setStatus("Playback range cleared");
    },
    toggleTimecode() {
      this.state.timecode_mode = this.state.timecode_mode === "timecode" ? "time" : "timecode", this.serialize(), this.setFrame(this.frame, !0), this.setStatus(`Time display: ${this.state.timecode_mode}`);
    },
    toggleSnap() {
      this.state.snap_enabled = !this.state.snap_enabled, this.serialize();
      const j = this.root.querySelector('[data-act="toggle-snap"]');
      j.classList.toggle("active", this.state.snap_enabled), j.setAttribute("aria-pressed", String(this.state.snap_enabled)), this.setStatus(`Snap ${this.state.snap_enabled ? "on" : "off"}`);
    },
    scheduleSerialize() {
      this.serializeScheduled || (this.serializeScheduled = !0, this.serializeFrame = requestAnimationFrame(() => {
        this.serializeScheduled = !1, this.disposed || this.serialize();
      }));
    },
    gizmoAxes(j) {
      return qt(this, j);
    },
    gizmoGeometry(j) {
      return Bt(this, j);
    },
    pickGizmo(j) {
      return St(this, j);
    },
    pickSceneObject(j) {
      return jt(this, j);
    },
    drawTransformGizmo() {
      Rt(this);
    },
    // Routed through the facade so the eagerly-loaded key interceptor
    // (web-src/commands.js) keeps no static import of the Director-only
    // camera-path-draw module -- that edge dragged cameras.js and the panel
    // template string onto ComfyUI's startup path. See production-bundle test.
    cancelCameraPathDraw() {
      return Re(this);
    },
    onPointerDown(j) {
      uf(this, j) || Wt(this, j);
    },
    onPointerMove(j) {
      bf(this, j) || Vt(this, j);
    },
    onPointerUp(j) {
      gf(this, j) || Ht(this, j);
    },
    onWheel(j) {
      Ut(this, j);
    },
    timelineFrameFromEvent(j, k) {
      return lt(this, j, k);
    },
    onTimelinePointerDown(j) {
      it(this, j);
    },
    onTimelinePointerMove(j) {
      z(this, j);
    },
    onTimelinePointerUp(j) {
      N(this, j);
    },
    resetTimelineZoom() {
      $e(this);
    },
    refreshKeys() {
      se(this);
    },
    drawCurveEditor() {
      Ve(this);
    },
    toggleCurveHandles() {
      Kt(this);
    },
    setCurveInterpolation(j) {
      ct(this, j);
    },
    setTangentMode(j) {
      ot(this, j);
    },
    setChannelFilter(j) {
      at(this, j);
    },
    onCurvePointerDown(j) {
      Ue(this, j);
    },
    onCurvePointerMove(j) {
      et(this, j);
    },
    onCurvePointerUp(j) {
      tt(this, j);
    },
    zoomCurve(j) {
      Dt(this, j);
    },
    resetCurveZoom() {
      fe(this);
    },
    fitCurveView(j) {
      Pe(this, j);
    },
    onCurveDoubleClick(j) {
      He(this, j);
    },
    onKey(j) {
      return d(this, j);
    },
    frameTarget(j) {
      Nt(this, j);
    },
    async loadMediaUrl(j, k, F, O) {
      return Jt(this, j, k, F, O);
    },
    restoreAssets() {
      aa(this);
    },
    onModelLoaded(j) {
      ta(this, j);
    },
    async loadModelFile(j) {
      return Qt(this, j);
    },
    async loadCardFile(j) {
      return Yt(this, j);
    },
    loadExecutionPreview(j) {
      Zt(this, j);
    },
    loadSelectedReference() {
      ea(this);
    },
    drawLine3D(j, k, F = "#5a5a5a", O = 1) {
      Ee(this, j, k, F, O);
    },
    drawGrid() {
      xe(this);
    },
    drawPointField() {
      ue(this);
    },
    drawCube(j) {
      ge(this, j);
    },
    drawSphere(j) {
      Ce(this, j);
    },
    drawHuman(j) {
      he(this, j);
    },
    drawNull(j) {
      we(this, j);
    },
    drawCard(j) {
      ce(this, j);
    },
    drawCameraPath() {
      pe(this);
    },
    drawSpeedHeatmap() {
      ae(this);
    },
    drawOverlays() {
      ke(this);
    },
    async loadViewportBgFile(j) {
      return ee(this, j);
    },
    async loadViewportBgSequence(j) {
      return ie(this, j);
    },
    clearViewportBgImage() {
      re(this);
    }
  };
}
const pb = [
  { id: "x", label: "X", vector: [1, 0, 0], color: "#e5484d" },
  { id: "y", label: "Y", vector: [0, 1, 0], color: "#46a758" },
  { id: "z", label: "Z", vector: [0, 0, 1], color: "#4a8fe7" }
];
function fb(e) {
  const { right: t, up: a, forward: o } = sc(e || {});
  return pb.map((n) => {
    const [s, i, c] = n.vector, l = s * t[0] + i * t[1] + c * t[2], d = s * a[0] + i * a[1] + c * a[2], p = -(s * o[0] + i * o[1] + c * o[2]);
    return { id: n.id, label: n.label, color: n.color, x: l, y: -d, depth: p };
  });
}
function hb(e) {
  return [...e].sort((t, a) => t.depth - a.depth);
}
function ub(e) {
  return 0.45 + 0.55 * ((Math.max(-1, Math.min(1, e)) + 1) / 2);
}
const bb = "http://www.w3.org/2000/svg", ut = 26, mn = 17, gb = 5.4;
function bt(e, t) {
  const a = document.createElementNS(bb, e);
  for (const [o, n] of Object.entries(t)) a.setAttribute(o, String(n));
  return a;
}
function vb(e) {
  const t = e.root?.querySelector('[data-role="viewport-axis"]');
  if (!t) return;
  const a = e.viewportCamera ? e.viewportCamera() : e.camera;
  if (!a) return;
  t.replaceChildren();
  const o = bt("circle", {
    "data-axis-center": "",
    cx: ut,
    cy: ut,
    r: 4,
    fill: "#A78BFA",
    tabindex: "0",
    role: "button",
    "pointer-events": "auto",
    "aria-label": r("Frame selection")
  }), n = bt("title", {});
  n.textContent = r("Frame selection"), o.appendChild(n), t.appendChild(o);
  for (const s of hb(fb(a))) {
    const i = ut + s.x * mn, c = ut + s.y * mn, l = ub(s.depth);
    t.appendChild(bt("line", {
      x1: ut,
      y1: ut,
      x2: i,
      y2: c,
      stroke: s.color,
      "stroke-width": 1.8,
      "stroke-linecap": "round",
      opacity: l
    }));
    const d = s.depth >= 0, p = bt("circle", {
      cx: i,
      cy: c,
      r: gb,
      fill: d ? s.color : "transparent",
      stroke: s.color,
      "stroke-width": 1.4,
      opacity: l,
      "data-axis": s.label.toLowerCase(),
      tabindex: "0",
      role: "button",
      "aria-label": r("View: {axis} axis").replace("{axis}", s.label),
      "pointer-events": "auto"
    }), f = bt("title", {});
    if (f.textContent = r("View: {axis} axis").replace("{axis}", s.label), p.appendChild(f), t.appendChild(p), d) {
      const b = bt("text", {
        x: i,
        y: c,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "font-size": 7,
        "font-weight": 700,
        fill: "#101014"
      });
      b.textContent = s.label, t.appendChild(b);
    }
  }
}
function yb(e, t, a, o, n) {
  if (["world_point", "object_point", "camera_field"].includes(t.source_kind)) {
    const s = Yo(e, t.source, a, o, n);
    return s ? [s] : [];
  }
  return (t.keys || []).map((s) => ({ ...s }));
}
function xb(e) {
  if (yt(e)) return;
  const t = e.ctx, a = e.canvas.width, o = e.canvas.height;
  t.save();
  for (const n of e.state.motion_layers || []) {
    if (!n.enabled) continue;
    const s = yb(e.state, n, e.frame, a, o);
    if (s.length) {
      t.strokeStyle = n.id === e.state.selected_motion_layer_id ? "#ffcc4d" : "#41d9c5", t.fillStyle = t.strokeStyle, t.lineWidth = n.id === e.state.selected_motion_layer_id ? 3 : 2, t.beginPath(), s.forEach((i, c) => {
        const l = i.x * a, d = i.y * o;
        c ? t.lineTo(l, d) : t.moveTo(l, d);
      }), t.stroke();
      for (const i of s)
        i.visible !== !1 && (t.beginPath(), t.arc(i.x * a, i.y * o, 5, 0, Math.PI * 2), t.fill());
    }
  }
  t.restore();
}
const wb = ["world_point", "object_point", "camera_field"], _s = {
  manual_2d: "DRAW",
  object_point: "OBJECT",
  world_point: "WORLD",
  static_anchor: "SCREEN",
  camera_field: "FIELD"
};
function kb(e, t) {
  const a = t.source || {};
  if (t.source_kind === "object_point" && a.object_id) {
    const o = (e.objects || []).find((n) => n.id === a.object_id);
    return o ? o.name || o.id : `${a.object_id} (missing)`;
  }
  return t.source_kind === "world_point" ? "World point" : t.source_kind === "camera_field" ? a.preset ? `${a.preset} field` : "Camera field" : "Screen";
}
function Sb(e, t) {
  if (wb.includes(t.source_kind)) {
    const a = Yo(e, t.source, 0, e.width || 1280, e.height || 720);
    return a ? a.visible !== !1 : !1;
  }
  return t.keys?.[0]?.visible !== !1;
}
function jb(e, t) {
  return (e.keys || []).reduce(
    (a, o) => a && Math.abs(a.time_seconds - t) <= Math.abs(o.time_seconds - t) ? a : o,
    null
  );
}
function Cb(e) {
  const t = e.root.querySelector('[data-role="motion-layers"]');
  if (!t) return;
  const a = e.state.motion_layers || [], o = e.state.selected_motion_layer_id;
  t.replaceChildren();
  for (const s of a) {
    const i = document.createElement("button");
    i.type = "button", i.className = "motion-layer-row", i.dataset.motionLayerId = s.id, i.classList.toggle("active", s.id === o), i.innerHTML = `<i class="pi ${s.enabled ? "pi-eye" : "pi-eye-slash"}"></i><span></span><small class="motion-badge"></small>`, i.querySelector("span").textContent = s.label, i.querySelector("small").textContent = _s[s.source_kind] || "TRACK", i.addEventListener("click", () => {
      e.state.selected_motion_layer_id = s.id, e.render();
    }), t.appendChild(i);
  }
  const n = e.root.querySelector('[data-role="motion-layers-empty"]');
  n && (n.hidden = !!a.length), $b(e), _b(e);
}
function $b(e) {
  const t = e.root.querySelector('[data-role="motion-selected"]');
  if (!t) return;
  const a = (e.state.motion_layers || []).find((b) => b.id === e.state.selected_motion_layer_id) || null;
  if (t.hidden = !a, !a) return;
  const o = Math.max(1, Number(e.state.fps) || 24), n = (a.keys || []).map((b) => Math.round(b.time_seconds * o)), s = (b, m) => {
    const h = t.querySelector(`[data-role="${b}"]`);
    h && (h.textContent = m);
  };
  s("motion-sel-name", a.label), s("motion-sel-type", _s[a.source_kind] || "TRACK"), s("motion-sel-binding", kb(e.state, a)), s("motion-sel-start", n.length ? Math.min(...n) : 0), s("motion-sel-end", n.length ? Math.max(...n) : 0);
  const i = a.source_kind === "object_point" && a.source?.object_id && !(e.state.objects || []).some((b) => b.id === a.source.object_id);
  t.classList.toggle("motion-invalid", !!i);
  const c = !i && !Sb(e.state, a);
  t.classList.toggle("motion-warn", c);
  const l = t.querySelector('[data-role="motion-sel-warn"]');
  l && (l.hidden = !c, l.textContent = c ? r("Not visible on the first frame — ATI, Wan Track and LTX Motion drop tracks hidden at frame 0. Move the point into frame at frame 0 or switch to Screen Anchor.") : "");
  const d = t.querySelector('[data-role="motion-interpolation"]');
  d && (d.value = a.keys?.[0]?.interpolation || "linear");
  const p = t.querySelector('[data-role="motion-key-visible"]');
  if (p) {
    const b = jb(a, (e.frame || 0) / o);
    p.checked = b ? b.visible !== !1 : !0;
  }
  const f = t.querySelector('[data-motion-layer-action="toggle"] i');
  f && (f.className = `pi ${a.enabled ? "pi-eye" : "pi-eye-slash"}`);
}
function _b(e) {
  const t = e.root.querySelector('[data-role="motion-creating"]');
  if (!t) return;
  const a = e.state.motion_tool && e.state.motion_tool !== "select";
  if (t.hidden = !a, !a) return;
  const o = t.querySelector('[data-role="motion-creating-label"]');
  o && (o.textContent = e.motionCreatingLabel || "Creating motion track");
}
function Eb(e) {
  const t = e.root.querySelector('[data-role="motion-timeline"]');
  if (!t) return;
  t.replaceChildren();
  const a = Math.max(1, e.state.duration_frames / e.state.fps);
  for (const o of e.state.motion_layers || []) {
    const n = document.createElement("div");
    n.className = "motion-timeline-rail", n.dataset.motionTimelineId = o.id, n.title = o.label;
    const s = document.createElement("button");
    s.type = "button", s.className = "motion-timeline-label", s.textContent = o.label, s.addEventListener("click", () => {
      e.state.selected_motion_layer_id = o.id, e.render();
    });
    const i = document.createElement("div");
    i.className = "motion-timeline-track";
    for (const c of o.keys || []) {
      const l = document.createElement("button");
      l.type = "button", l.className = "motion-key", l.style.left = `${Math.max(0, Math.min(100, c.time_seconds / a * 100))}%`, l.title = `${o.label} @ ${c.time_seconds.toFixed(2)}s`, l.addEventListener("click", () => {
        e.state.selected_motion_layer_id = o.id, e.setFrame(Math.round(c.time_seconds * e.state.fps));
      }), i.appendChild(l);
    }
    n.append(s, i), t.appendChild(n);
  }
}
function Mb(e) {
  const { app: t, api: a, EditorHistory: o, ContextMenuController: n, initializeTooltips: s, promptText: i, ObjectUrlRegistry: c, buildRoot: l, dispatchDirectorKey: d, activeCameraTrack: p, bindWidgetCallbacks: f, playblastCameraTrack: b, restoreFromWidgets: m, serializeEditorState: h, syncActiveCameraTrack: v, syncFromWidgets: u, bindEditorEvents: w, activateCamera: g, addCamera: x, deleteCamera: y, drawPreviewOverlays: _, duplicateCamera: C, maximizeCameraPreview: T, refreshCameraPreviews: M, refreshCameraSelectors: L, renameCamera: D, setPlayblastCamera: A, toggleCameraView: P, captureRealtime: S, makePlayblast: E, uploadDirectorPlayblast: K, waitForMediaFrame: W, computeAudioPeaks: R, loadAudioFile: I, releaseAudio: U, stopPlay: $, togglePlay: V, applyCameraPreset: H, applyCameraShake: J, clearViewportBgImage: re, loadViewportBgFile: ee, loadViewportBgSequence: ie, drawCameraPath: pe, drawCard: ce, drawCube: ge, drawCylinder: xe, drawGrid: he, drawHuman: Ee, drawLine3D: we, drawNull: ke, drawOverlays: ue, drawPointField: ae, drawSpeedHeatmap: Ce, drawSphere: We, drawTorus: Ve, curveChannels: Pe, drawCurveEditor: He, onCurvePointerDown: Ue, onCurvePointerMove: et, onCurvePointerUp: tt, onTimelinePointerDown: it, onTimelinePointerMove: z, onTimelinePointerUp: N, refreshKeys: se, resetCurveZoom: fe, resetTimelineZoom: $e, setChannelFilter: at, setCurveInterpolation: ct, setTangentMode: ot, timelineFrameFromEvent: lt, toggleCurveHandles: Kt, zoomCurve: Dt, drawTransformGizmo: Rt, frameTarget: Nt, gizmoAxes: qt, gizmoGeometry: Bt, onPointerDown: Wt, onPointerMove: Vt, onPointerUp: Ht, onWheel: Ut, pickGizmo: St, pickSceneObject: jt, resetCamera: Gt, setTransformMode: Xt, setViewMode: ho, viewportCamera: uo, loadCardFile: Yt, loadExecutionPreview: Zt, loadMediaUrl: Jt, loadModelFile: Qt, loadSelectedReference: ea, onModelLoaded: ta, restoreAssets: aa, syncUpstreamInputs: Ct, configureDomMedia: oa, refreshSetupDiagnostic: ra, addMediaCard: na, addPrimitive: sa, applyObjectAnimationFrame: ia, beginCameraEdit: ca, beginObjectEdit: la, commitCameraEdit: da, commitObjectEdit: ma, copyKeyframe: pa, deleteKeyframe: fa, deleteObject: ha, duplicateObject: ua, exitKeyEdit: ba, finishCameraEdit: ga, goToAdjacentKey: va, insertKeyframe: ya, loadSelectedKeyView: xa, pasteKeyframe: wa, playblastCameraAtFrame: ka, refreshInspector: Sa, refreshKeyEditor: ja, refreshObjects: Ca, removeObjectResources: $a, renameObject: _a, retimeSelectedKey: Ea, selectKeyframe: Ma, selectedKeyframe: Ta, selectedObject: Aa, selectObjectAnimation: Pa, setKeyInterpolation: Ia, setObjectParent: za, timelineKeyframes: Fa, timelineObject: La, toggleAutoKey: Oa, toggleObject: Ka, updateCameraFromHud: Da, updateEditState: Ra, updateKeyVisualState: Na, updateSelectedKey: $t, updateSelectedObject: qa, clamp: Ba, cloneCamera: Wa, configureCore: Ge, defaultCamera: bo, sampleCamera: dt, sampleObjectTransform: Te, sanitizeState: mt, worldTransform: X } = e;
  return {
    // Immediate, full repaint -- the compatibility path every discrete one-shot
    // action still uses. High-frequency sources go through requestUiUpdate()
    // instead so a burst of events between animation frames only touches the
    // domains that actually changed.
    render() {
      this.renderViewportOnly(), this.renderMotionUiOnly(), this.renderCameraView();
    },
    // The three Motion-workspace paints, split out so a viewport-only
    // invalidation (an orbit, a wheel) does not re-run them.
    renderMotionUiOnly() {
      Cb(this), Hf(this), Eb(this);
    },
    // The main viewport canvas: WebGL (or the 2D fallback), the overlays and the
    // DOM axis gizmo. No motion panels, no camera preview strip.
    renderViewportOnly() {
      const j = this.ctx, k = this.canvas.width, F = this.canvas.height;
      if (j.fillStyle = this.state.viewport_bg_color || "#121212", j.fillRect(0, 0, k, F), this.viewportBgSequenceImages && this.viewportBgSequenceImages.length) {
        const le = this.frame % this.viewportBgSequenceImages.length, de = this.viewportBgSequenceImages[le];
        if (de?.complete && de.naturalWidth)
          try {
            j.drawImage(de, 0, 0, k, F);
          } catch {
          }
      } else if (this.viewportBgImage)
        try {
          j.drawImage(this.viewportBgImage, 0, 0, k, F);
        } catch {
        }
      const O = yt(this), B = this.viewportCamera(), Y = this.state.objects.some((le) => le.parent_id) ? this.state.objects.map((le) => le.parent_id ? { ...le, ...X(this.state.objects, le) } : le) : this.state.objects, Q = (this.viewportBgSequenceImages || []).map((le) => le.src), ve = this.viewportBgImage?.src || "", te = this.pendingExtractorImport, Oe = te ? [...this.state.cameras, {
        id: "__extractor_preview__",
        name: te.label,
        color: "#9ca3af",
        camera: te.track.keyframes[0]?.camera,
        keyframes: te.track.keyframes
      }] : this.state.cameras, Ie = {
        ...this.state,
        cameras: Oe,
        objects: Y,
        viewport_bg_image: ve,
        viewport_bg_sequence: Q,
        __selectedObjectIds: [...this.selectedObjectIds || []],
        __omnicamRevision: `${this.renderRevision || 0}:${te?.fingerprint || ""}`
      };
      let Z = !1;
      if (this.webgl) {
        try {
          const le = O ? 1 : this.webgl.supersampleFactor?.() ?? 1, de = le > 1 ? Math.min(le, 4096 / Math.max(1, k, F)) : 1, Va = de > 1 ? Math.round(k * de) : k, go = de > 1 ? Math.round(F * de) : F;
          this.webgl.activeCamera && this.transformControlsWiring?.sync(), this.webgl.render(Ie, B, this.cardMediaById, Va, go, this.modelUrlsById, this.frame, O, this.selectedEntity, this.selectedObjectId, this.subSelection, this.selectedKeyFrame ?? null, this.selectedKeyFrames ? [...this.selectedKeyFrames] : null, O ? this.state.guide_capture_style : ""), j.imageSmoothingEnabled = !0, j.imageSmoothingQuality = "high", Va !== k || go !== F ? j.drawImage(this.webgl.canvas, 0, 0, Va, go, 0, 0, k, F) : j.drawImage(this.webgl.canvas, 0, 0, k, F), Z = !0;
        } catch (le) {
          if (O && En(this.state.guide_capture_style)) throw le;
          console.error("[OmniCam WebGL Render Error]", le);
        }
        this.transformControlsWiring?.sync();
      }
      if (!Z) {
        const le = O && this.state.guide_depth_cues;
        (O ? le : this.state.show_grid !== !1) && this.drawGrid(), le && this.drawPointField();
        for (const de of Y)
          de.enabled !== !1 && (de.type === "card" ? this.drawCard(de) : ["cube", "ground", "glb", "model"].includes(de.type) ? this.drawCube(de) : de.type === "sphere" ? this.drawSphere(de) : de.type === "cylinder" ? this.drawCylinder(de) : de.type === "torus" ? this.drawTorus(de) : de.type === "human" ? this.drawHuman(de) : de.type === "null" && this.drawNull(de));
        !O && this.state.show_camera_paths && this.drawCameraPath();
      }
      !O && this.state.speed_heatmap && this.drawSpeedHeatmap(), !O && vf(this), this.drawOverlays(), xb(this), this.state.show_gizmo && vb(this), this.labelOverlay?.update(), this.rigOverlay?.update(), this.perf && (this.perf.viewportRenderCount = (this.perf.viewportRenderCount || 0) + 1);
    },
    // The single "something changed, repaint soon" entry point. Every
    // high-frequency source (playback tick, viewport drags, wheel/keyboard
    // navigation) funnels through here so at most one render() runs per frame
    // no matter how many events landed between paints. Discrete one-shot
    // actions can still call render() directly for an immediate repaint.
    requestRender(j = "unknown") {
      return this.requestUiUpdate(Ae.viewport | Ae.previews | Ae.motion, j);
    },
    // Targeted invalidation on top of the existing one-RAF coalescing. Each
    // caller marks only the domains it changed; the animation-frame callback
    // repaints just those, once, however many calls landed between frames.
    requestUiUpdate(j = Ae.viewport, k = "unknown") {
      (this.renderReasons ||= /* @__PURE__ */ new Set()).add(k), this.uiDirtyMask = Tl(this.uiDirtyMask, j), this.renderInvalidations = (this.renderInvalidations || 0) + 1, !this.renderScheduled && (this.renderScheduled = !0, this.renderFrame = requestAnimationFrame(() => {
        if (this.renderScheduled = !1, this.disposed) return;
        const F = this.uiDirtyMask || Ae.viewport;
        this.uiDirtyMask = 0, this.lastRenderReasons = [...this.renderReasons || []], this.renderReasons?.clear(), this.rendersCoalesced = (this.rendersCoalesced || 0) + 1, this.perf && (this.perf.renderCount = (this.perf.renderCount || 0) + 1), pt(F, Ae.outliner) && this.refreshObjects(), pt(F, Ae.timeline) && this.refreshKeys(), pt(F, Ae.inspector) && this.refreshInspector(), pt(F, Ae.viewport) && this.renderViewportOnly(), pt(F, Ae.previews) && this.renderCameraView(), pt(F, Ae.motion) && this.renderMotionUiOnly();
      }));
    },
    renderCameraView() {
      if (this.perf && (this.perf.previewRenderCount = (this.perf.previewRenderCount || 0) + 1), this.state.camera_view_visible) {
        if (this.root.querySelector('[data-role="camera-view-row"]')?.hidden) return;
        this.refreshCameraPreviews(), this.cameraPreviewTick = (this.cameraPreviewTick || 0) + 1;
        const k = this.state.cameras, F = !!this.playing && !this.recording && k.length > 2;
        let O = null;
        if (F) {
          const B = this.state.active_camera_id, Y = k.filter((Q) => Q.id !== B);
          O = Y.length ? Y[this.cameraPreviewTick % Y.length] : null;
        }
        for (const B of k) {
          const Y = this.cameraPreviewCanvases.get(B.id), Q = this.cameraPreviewContexts.get(B.id);
          if (!Y?.width || !Q) continue;
          const ve = Y.width, te = Y.height, Oe = this.root.querySelector(`[data-camera-frame="${B.id}"]`);
          if (Oe && (Oe.textContent = `F${this.frame}`), F && B.id !== this.state.active_camera_id && B !== O) continue;
          const Ie = At(this, B, dt(B, this.frame, this.state.objects), this.frame);
          if (Q.fillStyle = "#111", Q.fillRect(0, 0, ve, te), this.cameraWebgl)
            try {
              this.cameraWebgl.render({ ...this.state, keyframes: [], viewport_bg_image: this.viewportBgImage?.src || "", viewport_bg_sequence: (this.viewportBgSequenceImages || []).map((Z) => Z.src), __omnicamRevision: this.renderRevision || 0 }, Ie, this.cardMediaById, ve, te, this.modelUrlsById, this.frame, !0), Q.drawImage(this.cameraWebgl.canvas, 0, 0, ve, te);
            } catch (Z) {
              console.error("[OmniCam Preview Render Error]", Z);
            }
          _(this, Q, ve, te);
        }
      }
    },
    drawPreviewOverlays(j, k, F) {
      _(this, j, k, F);
    },
    maximizeCameraPreview(j) {
      T(this, j);
    },
    setStatus(j) {
      (this.dom?.status || this.root.querySelector('[data-role="status"]')).textContent = j;
    },
    async makePlayblast(j) {
      return E(this, j);
    },
    async captureStills(j) {
      return pr(this, j);
    },
    async buildStoryboard() {
      return ns(this);
    },
    async waitForMediaFrame() {
      return W(this);
    },
    async captureRealtimePlayblast() {
      return S(this);
    },
    async uploadPlayblast(j) {
      return K(this, j);
    },
    async syncUpstreamInputs() {
      return Ct(this);
    },
    dispose() {
      this.disposed || (this.disposed = !0, this.agentBridge?.dispose?.(), this.transformControlsWiring?.dispose(), ic(this), cc(), ll(this), this.backgroundRequestId = (this.backgroundRequestId || 0) + 1, this.upstreamSyncId = (this.upstreamSyncId || 0) + 1, this.stopPlay(), clearTimeout(this.previewClickTimer), clearTimeout(this.connectionTimer), cancelAnimationFrame(this.restoreFrame), cancelAnimationFrame(this.serializeFrame), cancelAnimationFrame(this.resizeFrame), cancelAnimationFrame(this.renderFrame), this.abortController?.abort(), this.upstreamFetchController?.abort(), this.resizeObserver?.disconnect(), this.contextMenu?.dispose(), this.webgl?.dispose(), this.cameraWebgl?.dispose(), U(this), ch(this), this.objectUrls.clear(), this.cardMediaById.clear(), this.cardMediaAssetById?.clear?.(), this.modelUrlsById.clear(), this.modelInfoById.clear());
    }
  };
}
const Tb = 0.12;
function Ab() {
  return {
    /** Selected key frames that still exist on the active track, sorted. */
    resolveSelectedFrames() {
      const e = new Set(ye(this).map((a) => a.frame));
      return (this.selectedKeyFrames?.size ? [...this.selectedKeyFrames] : this.selectedKeyFrame != null ? [this.selectedKeyFrame] : []).filter((a) => e.has(a)).sort((a, o) => a - o);
    },
    _activeTrack() {
      const e = Me(this);
      if (e) return { kind: "object", write: (a) => {
        e.keyframes = a;
      } };
      const t = Lo(this);
      return {
        kind: "camera",
        write: (a) => {
          t.keyframes = a, this.state.keyframes = a, Oo(this);
        }
      };
    },
    deleteSelectedKeyframes() {
      let e = this.resolveSelectedFrames();
      if (!e.length) {
        const l = ye(this).find((d) => d.frame === this.frame);
        l && (e = [l.frame]);
      }
      if (!e.length) return this.setStatus(r("Select a keyframe to delete"));
      const t = this._activeTrack(), a = ye(this), o = t.kind === "camera" ? 1 : 0, { keys: n, removed: s } = Hc(a, e, { minKeys: o });
      if (!s) return this.setStatus(r("Keep at least one camera keyframe"));
      this.checkpoint(s > 1 ? r("Delete {n} keyframes").replace("{n}", s) : "Delete keyframe"), t.write(n);
      const i = ye(this), c = e[0];
      this.selectedKeyFrame = i.length ? i.reduce((l, d) => Math.abs(d.frame - c) < Math.abs(l.frame - c) ? d : l).frame : null, this.selectedKeyFrames = this.selectedKeyFrame != null ? /* @__PURE__ */ new Set([this.selectedKeyFrame]) : /* @__PURE__ */ new Set(), e.includes(this.editingKeyFrame) && (this.editingKeyFrame = null), this.camera = _e(this.state, this.frame), this.applyObjectAnimationFrame(), this.serialize(), this.refreshKeys(), this.render(), this.setStatus(s > 1 ? r("{n} keyframes deleted").replace("{n}", s) : r("Keyframe deleted"));
    },
    /** Move every selected key by `delta` frames. Returns false when nothing is selected. */
    nudgeSelectedKeyframes(e) {
      const t = this.resolveSelectedFrames();
      if (!t.length || !e) return !1;
      const a = this._activeTrack(), o = Math.max(0, this.state.duration_frames - 1), n = Vc(ye(this), t, e, { lastFrame: o });
      return n.moved ? (this.checkpoint(r("Nudge {n} keyframes").replace("{n}", t.length)), a.write(n.keys), this.selectedKeyFrames = new Set(n.frames), this.selectedKeyFrame = n.frames.at(-1) ?? null, this.editingKeyFrame = null, this.serialize(), this.refreshKeys(), this.setFrame(this.selectedKeyFrame ?? this.frame, !1, !1), this.render(), !0) : (this.setStatus(r("Selected keys cannot move further")), !0);
    },
    setSelectedKeysInterpolation(e) {
      const t = this.resolveSelectedFrames();
      if (t.length < 2) return this.setCurveInterpolation(e);
      const a = this._activeTrack();
      this.checkpoint(r("Interpolation on {n} keys").replace("{n}", t.length)), a.write(Wc(ye(this), t, e)), this.serialize(), this.refreshKeys(), this.refreshKeyEditor(), this.render(), this.drawCurveEditor(), this.setStatus(r("{mode} interpolation on {n} keys").replace("{mode}", e.replace(/_/g, " ")).replace("{n}", t.length));
    },
    setSelectedKeysTangentMode(e) {
      const t = this.resolveSelectedFrames();
      if (t.length < 2) return this.setTangentMode(e);
      const a = this._activeTrack(), o = wt(this).map((n) => n.id);
      this.checkpoint(r("Tangents on {n} keys").replace("{n}", t.length)), a.write(Bc(ye(this), t, e, o)), this.serialize(), this.refreshKeys(), this.render(), this.drawCurveEditor(), this.setStatus(r("{mode} tangents on {n} keys").replace("{mode}", e).replace("{n}", t.length));
    },
    smoothSelectedKeyframes() {
      const e = this.resolveSelectedFrames();
      if (e.length < 2) return this.setStatus(r("Select at least 2 keyframes to smooth"));
      const t = this._activeTrack();
      this.checkpoint(r("Smooth {n} keys").replace("{n}", e.length)), t.write(Qo(ye(this), e, t.kind)), this.serialize(), this.refreshKeys(), this.refreshKeyEditor(), this.render(), this.drawCurveEditor(), this.setStatus(r("Smoothed {n} keyframes").replace("{n}", e.length));
    },
    /**
     * mode: "simplify" (tolerance 0..1) | "reduce" (target key count) | "clean".
     * scope: "camera" | "all_cameras" | "object". When >= 2 keys are selected on
     * a single-track scope the op is confined to that frame range.
     */
    simplifyActiveKeys({ mode: e = "simplify", tolerance: t = 0, target: a = 0, scope: o = "camera", fromKeys: n = null, silent: s = !1 } = {}) {
      const i = o === "object" ? "object" : "camera";
      let c;
      if (o === "object") {
        const h = Me(this);
        if (!h) return this.setStatus(r("Select an animated object first"));
        c = [{ get: () => h.keyframes || [], set: (v) => {
          h.keyframes = v;
        }, primary: !0 }];
      } else if (o === "all_cameras")
        c = this.state.cameras.map((h) => ({
          get: () => h.keyframes || [],
          set: (v) => {
            h.keyframes = v, h.id === this.state.active_camera_id && (this.state.keyframes = v);
          },
          primary: h.id === this.state.active_camera_id
        }));
      else {
        const h = Lo(this);
        c = [{
          get: () => h.keyframes || [],
          set: (v) => {
            h.keyframes = v, this.state.keyframes = v;
          },
          primary: !0
        }];
      }
      if (e === "simplify" && t <= 0 && !n) return 0;
      const l = this.resolveSelectedFrames(), d = o !== "all_cameras" && l.length >= 2 ? [l[0], l.at(-1)] : null, p = d ? [] : l, f = (h) => {
        const v = [...h].sort((T, M) => T.frame - M.frame), u = d ? d[0] : -1 / 0, w = d ? d[1] : 1 / 0, g = v.filter((T) => T.frame < u), x = v.filter((T) => T.frame >= u && T.frame <= w), y = v.filter((T) => T.frame > w);
        let _ = x, C = 0;
        if (x.length > 2) {
          const T = e === "reduce" ? Uc(x, i, { target: a || Math.ceil(x.length / 2), keepFrames: p }) : e === "clean" ? Gc(x, i, { keepFrames: p }) : Xc(x, i, { tolerance: t * Tb, keepFrames: p });
          _ = T.keys, C = T.removed;
        }
        return { keys: [...g, ..._, ...y].sort((T, M) => T.frame - M.frame), removed: C };
      };
      let b = 0;
      const m = c.map((h) => {
        const v = n && h.primary ? n : h.get(), { keys: u, removed: w } = f(v);
        return b += w, { track: h, keys: u };
      });
      s || this.checkpoint(r("Simplify keyframes"));
      for (const { track: h, keys: v } of m) h.set(v);
      return Oo(this), this.selectedKeyFrame = null, this.selectedKeyFrames = /* @__PURE__ */ new Set(), this.camera = _e(this.state, this.frame), this.applyObjectAnimationFrame(), this.serialize(), this.refreshKeys(), this.setFrame(this.frame, !1, !1), this.render(), s || this.setStatus(b ? r("Removed {n} keyframes").replace("{n}", b) : r("No keyframes to remove")), b;
    },
    keySimplifyToleranceFor(e) {
      return G(Number(e) || 0, 0, 100) / 100;
    }
  };
}
Tn({ api: st });
ls({ api: st });
Sh({ api: st });
class br {
  // `runtime` is the persistent DirectorRuntime (web-src/director/runtime.js)
  // this workbench renders: it already owns canonical state, widgets and
  // serialization, constructed once by attachDirectorShell() and reused
  // across every open/close cycle. See RUNTIME_ALIASED_FIELDS below for how
  // `this.state`/`this.frame`/etc. read and write through to it.
  constructor(t) {
    this.runtime = t;
    const a = t.node;
    this.disposed = !1, this.app = pn, this.api = st, this.node = a, this.root = Hn(), this.root.tabIndex = -1, this.dom = Un(this.root), this.canvas = this.root.querySelector(".viewport-wrap > canvas"), this.cameraPreviewCanvases = /* @__PURE__ */ new Map(), this.cameraPreviewContexts = /* @__PURE__ */ new Map(), this.cameraPreviewSignature = "", this.interactionElement = this.canvas, this.interactionElement.tabIndex = 0, this.interactionElement.dataset.captureWheel = "true", this.ctx = this.canvas.getContext("2d", { alpha: !1 }), this.webgl = null, this.cameraWebgl = null, this.webglReady = this.loadWebGLViewports(), this.transformControlsWiring = Fm(this), this.camera = _e(this.state, this.frame), this.playing = !1, this.drag = null, this.cameraEditActive = !1, this.cameraEditKey = null, this.keyDrag = null, this.timelineDrag = null, this.curveDrag = null, this.selectedKeyFrame = this.state.keyframes[0]?.frame ?? null, this.pathSelection = dc(), this.editingKeyFrame = null, this.copiedKeyframe = null, this.cameraSpeed = 1, this.cardMedia = null, this.cardMediaById = /* @__PURE__ */ new Map(), this.cardMediaAssetById = /* @__PURE__ */ new Map(), this.objectUrls = new Vn(), this.cardUrlsById = this.objectUrls.urls, this.modelUrlsById = /* @__PURE__ */ new Map(), this.modelInfoById = /* @__PURE__ */ new Map(), this.executionReferences = [], this.selectedObjectId = null, this.selectedEntity = "camera", this.subSelection = null, this.cardUrl = null, this.recording = !1, this.gizmoDrag = null, this.playTimer = null, this.previewClickTimer = null, this.showCurveHandles = !0, this.uiDirtyMask = 0, this.perf = globalThis.__omnicamPerf === !0 ? { renderCount: 0, viewportRenderCount: 0, previewRenderCount: 0, timelineRefreshCount: 0, inspectorRefreshCount: 0, lastFrameMs: 0 } : null, this.contextMenu = new In(this.root), this.refreshCameraPreviews(), this.initializeTooltips(), this.bindEditorEvents(), this.bindWidgetCallbacks(), this.syncFromWidgets(), this.resizeCanvas(), this.render(), this.refreshKeys(), this.refreshObjects(), this.restoreAssets(), this.syncUpstreamInputs(), this.refreshSetupDiagnostic(), // Seed every frame-derived readout (timecode, lens millimetres, viewport
    // zoom, dope rows) instead of waiting for the first scrub.
    this.setFrame(this.frame, !1, !0);
  }
  /** Load the WebGL viewports, then repaint with them. Never rejects. */
  async loadWebGLViewports() {
    let t;
    try {
      ({ OmniWebGLViewport: t } = await import("./chunk-DWdMD4T0.js"));
    } catch (a) {
      console.warn("OmniCam WebGL unavailable; using Canvas fallback", a);
      return;
    }
    if (!this.disposed) {
      try {
        this.webgl = new t(() => this.render(), (a) => this.onModelLoaded(a));
      } catch (a) {
        console.warn("OmniCam WebGL unavailable; using Canvas fallback", a), this.webgl = null;
      }
      try {
        this.cameraWebgl = new t(() => this.renderCameraView(), () => {
        });
      } catch (a) {
        console.warn("OmniCam Camera View unavailable", a), this.cameraWebgl = null;
      }
      if (this.disposed) {
        this.webgl?.dispose(), this.cameraWebgl?.dispose(), this.webgl = this.cameraWebgl = null;
        return;
      }
      mc(this), this.resizeCanvas(), this.render(), this.renderCameraView();
    }
  }
}
const Pb = [
  "state",
  "frame",
  "camera",
  "directorRevision",
  "renderRevision",
  "sceneBaseline",
  "sceneName",
  "stateWidget",
  "recordingWidget",
  "cardWidget",
  "widthWidget",
  "heightWidget",
  "fpsWidget",
  "durationWidget",
  "modeWidget",
  "directorApi",
  "agentBridge",
  "assetBrowser",
  // Director modal audit Lot 5: the undo/redo stack now lives on the
  // persistent runtime (constructed once, outliving every workbench
  // open/close) rather than being recreated empty each time a workbench
  // mounts, so closing and reopening no longer silently drops the user's
  // undo history even though the document itself was always preserved. See
  // DirectorRuntime.history in director/runtime.js.
  "history"
];
for (const e of Pb)
  Object.defineProperty(br.prototype, e, {
    configurable: !0,
    enumerable: !0,
    get() {
      return this.runtime[e];
    },
    set(t) {
      this.runtime[e] = t;
    }
  });
const Za = { app: pn, api: st, EditorHistory: Yc, ContextMenuController: In, initializeTooltips: dl, promptText: zt, ObjectUrlRegistry: Vn, buildRoot: Hn, dispatchDirectorKey: pc, activeCameraTrack: Lo, bindWidgetCallbacks: Al, playblastCameraTrack: zn, restoreFromWidgets: Pl, serializeEditorState: Il, syncActiveCameraTrack: Oo, syncFromWidgets: zl, bindEditorEvents: Gf, activateCamera: ml, addCamera: pl, deleteCamera: fl, drawPreviewOverlays: hl, duplicateCamera: ul, maximizeCameraPreview: bl, refreshCameraPreviews: gl, refreshCameraSelectors: vl, renameCamera: yl, setPlayblastCamera: xl, toggleCameraView: wl, captureRealtime: fs, makePlayblast: kh, uploadDirectorPlayblast: hs, waitForMediaFrame: Wo, computeAudioPeaks: cs, loadAudioFile: nh, releaseAudio: ro, stopPlay: eo, togglePlay: ah, applyCameraPreset: Lm, applyCameraShake: Om, clearViewportBgImage: $h, loadViewportBgFile: jh, loadViewportBgSequence: Ch, drawCameraPath: Rh, drawCard: Dh, drawCube: Ih, drawCylinder: Lh, drawGrid: Mh, drawHuman: Fh, drawLine3D: ne, drawNull: Kh, drawOverlays: qh, drawPointField: Ph, drawSpeedHeatmap: Nh, drawSphere: zh, drawTorus: Oh, curveChannels: wt, drawCurveEditor: sd, fitCurveView: Nn, onCurveDoubleClick: rd, onCurvePointerDown: Xl, onCurvePointerMove: Yl, onCurvePointerUp: Zl, onTimelinePointerDown: fc, onTimelinePointerMove: hc, onTimelinePointerUp: uc, refreshKeys: gd, resetCurveZoom: nd, resetTimelineZoom: bc, setChannelFilter: Ql, setCurveInterpolation: Jl, setTangentMode: ed, timelineFrameFromEvent: Vo, toggleCurveHandles: td, zoomCurve: od, drawTransformGizmo: gc, frameTarget: vc, gizmoAxes: yc, gizmoGeometry: xc, onPointerDown: wc, onPointerMove: kc, onPointerUp: Sc, onWheel: jc, pickGizmo: Cc, pickSceneObject: $c, resetCamera: _c, setTransformMode: Ec, setViewMode: Mc, viewportCamera: Tc, loadCardFile: fh, loadExecutionPreview: hh, loadMediaUrl: ps, loadModelFile: ph, loadSelectedReference: uh, onModelLoaded: mh, restoreAssets: dh, syncUpstreamInputs: bh, configureDomMedia: ls, refreshSetupDiagnostic: Vh, addMediaCard: fu, addPrimitive: lu, applyObjectAnimationFrame: Mu, beginCameraEdit: Lu, beginObjectEdit: ws, commitCameraEdit: Ou, commitObjectEdit: bu, copyKeyframe: Iu, deleteKeyframe: Pu, deleteObject: xs, deleteSelectedObjects: pu, duplicateObject: ys, exitKeyEdit: Du, finishCameraEdit: Ku, goToAdjacentKey: Yu, insertKeyframe: Tu, loadSelectedKeyView: Xu, pasteKeyframe: zu, playblastCameraAtFrame: Eu, refreshInspector: hu, refreshKeyEditor: Hu, refreshObjects: vs, removeObjectResources: ku, renameObject: du, retimeSelectedKey: Uu, selectKeyframe: Fu, selectedKeyframe: Be, selectedObject: Ot, selectObjectAnimation: wu, setKeyInterpolation: Au, setKeyTangentMode: Wu, setObjectParent: xu, timelineKeyframes: ye, timelineObject: Me, toggleAutoKey: Ru, toggleObject: mu, updateCameraFromHud: yu, updateCameraRotationFromHud: vu, updateEditState: qu, updateKeyVisualState: Bu, updateSelectedKey: Gu, updateSelectedObject: uu, clamp: G, cloneCamera: me, configureCore: Tn, defaultCamera: Mn, sampleCamera: _e, sampleObjectTransform: io, sanitizeState: Ac, worldTransform: Uo };
Object.assign(
  br.prototype,
  eb(Za),
  db(Za),
  mb(Za),
  Mb(Za),
  Ab()
);
function Po(e, t) {
  const a = globalThis.__majoorOmniCamCiTrace;
  Array.isArray(a) && a.push({ stage: e, nodeId: t?.id ?? null, nodeClass: t?.comfyClass ?? t?.type ?? null });
}
function Ib(e) {
  const t = e.node;
  Po("director:workbench:constructor:start", t);
  const a = new br(e);
  Po("director:workbench:constructor:complete", t), e.attachWorkbench(a), t.__majoorOmniCam = a, lc(a);
  try {
    a.assetBrowser = wm(a, {
      // Keeps the Agent module out of the eager chunk (design spec section
      // 32): nothing under web-src/agent/panel.js loads until the AGENT tab
      // is actually opened.
      onAgentFirstOpen: async () => {
        if (Io())
          try {
            const { createDirectorAgentPanel: o } = await import("./chunk-Bcvn4tdG.js");
            a.agentPanel = o(a);
          } catch (o) {
            console.warn("[OmniCam] Agent panel unavailable", o);
          }
      }
    });
  } catch (o) {
    console.warn("[OmniCam] Asset Browser unavailable", o);
  }
  try {
    a.labelOverlay = km(a);
    const o = a.root.querySelector('[data-role="label-mode"]'), n = a.root.querySelector('[data-role="label-content"]');
    o && (o.value = a.labelOverlay.settings.mode), n && (n.value = a.labelOverlay.settings.content);
  } catch (o) {
    console.warn("[OmniCam] Label overlay unavailable", o);
  }
  try {
    a.characterRuntime = Sm(a), a.rigMapper = Cm(a), a.poseEditor = Em(a), a.motionEditor = Mm(a);
  } catch (o) {
    console.warn("[OmniCam] Character tools unavailable", o);
  }
  return Po("director:workbench:ready", t), a;
}
function zb(e) {
  e.assetBrowser?.dispose?.(), e.agentPanel?.dispose?.(), e.labelOverlay?.dispose?.(), e.rigMapper?.dispose?.(), e.poseEditor?.dispose?.(), e.motionEditor?.dispose?.(), e.dispose(), e.runtime.detachWorkbench(e), e.node.__majoorOmniCam === e && delete e.node.__majoorOmniCam;
}
const Zb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  closeDirectorWorkbench: zb,
  openDirectorWorkbench: Ib
}, Symbol.toStringTag, { value: "Module" }));
export {
  jo as D,
  Hb as a,
  Gb as b,
  Vb as c,
  Xf as d,
  Qn as e,
  Je as f,
  Yb as g,
  Ft as h,
  Zb as i,
  nr as q,
  Xb as r,
  Ub as s
};
