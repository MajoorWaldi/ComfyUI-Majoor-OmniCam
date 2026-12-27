import { T as de } from "./chunk-DU_f5RIJ.js";
import { ag as Ie, ak as Je, al as Ee, am as et, an as tt, W as ot, s as ve, a1 as rt, i as st, u as ae, H as nt, l as at, G as ne, k as it, a0 as ct, a6 as lt, ao as Ne, ap as Ue, M as fe, aq as Re, n as Ce, ar as qe, P as dt, c as ut, e as Xe, D as re, aa as mt, d as ht, V as De, v as ft, f as xe, K as Be, m as _e, z as pt, a5 as gt, a7 as wt, ah as yt, ad as Mt } from "./vendor-three-CzrtpTBu.js";
import { bt as $e, c3 as xt, c4 as bt, T as ye, c5 as vt, c6 as Ct, c7 as Se, bu as Bt, a as Lt, f as Pt } from "./chunk-CYENgzTi.js";
import { r as Gt, q as Dt, a as Ae, s as Ke, D as Ve, b as _t, c as St, d as At, e as Vt, f as Ot, g as kt } from "./chunk-CO7jxZ4P.js";
import { c as Tt } from "./chunk-a2yd8Eqb.js";
import { z as Ft } from "./chunk-DGnf6Qrx.js";
import { Output as zt, BufferTarget as Wt, WebMOutputFormat as jt, CanvasSource as It, QUALITY_HIGH as Nt, QUALITY_MEDIUM as Ut, QUALITY_LOW as Rt, canEncodeVideo as qt } from "./vendor-mediabunny-CZ5VNE-V.js";
function Oe(r, e) {
  const u = r && e != null;
  return {
    editing: u,
    pointRadius: u ? 0.065 : 0.17,
    pathOpacity: u ? 0.45 : r ? 1 : 0.55,
    showGlow: r && !u
  };
}
function Xt(r, { position: e, color: u = 15903035, radius: M = 0.28, bold: P = !1 }) {
  const w = new r.Group(), v = P ? 16773544 : u, B = new r.LineBasicMaterial({ color: v, transparent: !0, opacity: P ? 1 : 0.95, depthTest: !1 }), N = (I) => {
    const W = [];
    for (let Q = 0; Q <= 48; Q++) {
      const H = Q / 48 * Math.PI * 2;
      W.push(new r.Vector3(Math.cos(H) * I, Math.sin(H) * I, 0));
    }
    const E = new r.Line(new r.BufferGeometry().setFromPoints(W), B);
    return E.renderOrder = 915, E;
  };
  if (w.add(N(M)), P) {
    w.add(N(M * 1.18));
    const I = new r.Mesh(
      new r.RingGeometry(0, M * 0.3, 16),
      new r.MeshBasicMaterial({ color: v, transparent: !0, opacity: 1, depthTest: !1 })
    );
    I.renderOrder = 916, w.add(I);
  }
  const F = M * 1.55, $ = new r.LineSegments(
    new r.BufferGeometry().setFromPoints([
      new r.Vector3(-F, 0, 0),
      new r.Vector3(-M * 0.45, 0, 0),
      new r.Vector3(M * 0.45, 0, 0),
      new r.Vector3(F, 0, 0),
      new r.Vector3(0, -F, 0),
      new r.Vector3(0, -M * 0.45, 0),
      new r.Vector3(0, M * 0.45, 0),
      new r.Vector3(0, F, 0)
    ]),
    B
  );
  return $.renderOrder = 915, w.add($), w.position.copy(e), w.userData.omnicamBillboard = !0, w;
}
const Ye = 3718648, $t = 12e3;
function pe(r) {
  return !!(r.isSkinnedMesh && r.skeleton);
}
function Qe(r, e) {
  r.position.copy(e.position), r.quaternion.copy(e.quaternion), r.scale.copy(e.scale);
}
function ge(r) {
  return r.frustumCulled = !1, r.raycast = () => {
  }, r.userData.omnicamHelper = !0, r;
}
function Kt(r, e, { color: u = null, opacity: M = null } = {}) {
  const P = u ?? Ye, w = M ?? 0.65;
  if (pe(e)) {
    const B = new r.SkinnedMesh(e.geometry.clone(), new r.MeshBasicMaterial({
      color: P,
      wireframe: !0,
      transparent: !0,
      opacity: w,
      depthWrite: !1
    }));
    return B.bindMode = e.bindMode, B.bind(e.skeleton, e.bindMatrix), Qe(B, e), { overlay: ge(B), parent: e.parent || e };
  }
  const v = new r.LineSegments(
    new r.WireframeGeometry(e.geometry),
    new r.LineBasicMaterial({ color: P, opacity: w, transparent: !0, depthTest: !0 })
  );
  return { overlay: ge(v), parent: e };
}
function Yt(r, e) {
  const u = new r.PointsMaterial({ color: Ye, size: 0.05, sizeAttenuation: !0 });
  if (!pe(e)) {
    const I = new r.Points(e.geometry, u);
    return { overlay: ge(I), parent: e };
  }
  const M = e.geometry.getAttribute("position")?.count || 0, P = Math.max(1, Math.ceil(M / $t)), w = Math.ceil(M / P), v = new Float32Array(w * 3), B = new r.BufferGeometry();
  B.setAttribute("position", new r.Float32BufferAttribute(v, 3));
  const N = new r.Points(B, u);
  Qe(N, e);
  const F = new r.Vector3(), $ = B.getAttribute("position");
  return N.onBeforeRender = () => {
    for (let I = 0; I < w; I++)
      e.getVertexPosition(I * P, F), $.setXYZ(I, F.x, F.y, F.z);
    $.needsUpdate = !0;
  }, { overlay: ge(N), parent: e.parent || e };
}
function Qt(r, e, u) {
  const M = pe(e) ? new r.SkinnedMesh(e.geometry.clone(), u) : new r.Mesh(e.geometry.clone(), u);
  return pe(e) && (M.bindMode = e.bindMode, M.bind(e.skeleton, e.bindMatrix)), M.matrixAutoUpdate = !1, M.matrix.copy(e.matrixWorld), M.frustumCulled = !1, M;
}
function Zt(r, e, { wireframe: u = !1, vertices: M = !1, wireframeColor: P = null, wireframeOpacity: w = null } = {}) {
  if (!u && !M) return;
  const v = [];
  e.traverse((B) => {
    B.isMesh && B.geometry && !B.userData.omnicamHelper && v.push(B);
  });
  for (const B of v) {
    if (u) {
      const { overlay: N, parent: F } = Kt(r, B, { color: P, opacity: w });
      F.add(N);
    }
    if (M) {
      const { overlay: N, parent: F } = Yt(r, B);
      F.add(N);
    }
  }
}
const Ht = 16777215, ke = 0.17, Te = 3593923, Jt = 0.06;
function Et(r) {
  const e = new r.Group();
  e.userData.omnicamCaptureGuide = !0;
  const u = new r.GridHelper(120, 24, 4081496, 3291463);
  u.userData.omnicamCaptureGuide = !0, u.frustumCulled = !1, u.position.y = 5e-4, e.add(u);
  const M = new r.GridHelper(120, 120, 2238001, 1909035);
  M.userData.omnicamCaptureGuide = !0, M.frustumCulled = !1, e.add(M);
  const P = new r.LineBasicMaterial({ color: 15680580, linewidth: 2, transparent: !0, opacity: 0.85 }), w = new r.BufferGeometry().setFromPoints([new r.Vector3(-60, 1e-3, 0), new r.Vector3(60, 1e-3, 0)]), v = new r.Line(w, P);
  v.userData.omnicamCaptureGuide = !0, e.add(v);
  const B = new r.LineBasicMaterial({ color: 3900150, linewidth: 2, transparent: !0, opacity: 0.85 }), N = new r.BufferGeometry().setFromPoints([new r.Vector3(0, 1e-3, -60), new r.Vector3(0, 1e-3, 60)]), F = new r.Line(N, B);
  return F.userData.omnicamCaptureGuide = !0, e.add(F), e;
}
const Fe = 10526880;
function eo(r) {
  const { THREE: e, FBXLoader: u, GLTFLoader: M, OBJLoader: P, PLYLoader: w, STLLoader: v, neutral: B, wire: N, checkerMaterial: F, objectMaterial: $, applyModelMaterial: I, disposeObject: W, textureFor: te, cardMesh: E, generatePointField: Q, sampleCamera: H, sampleObjectTransform: se } = r;
  return {
    removeModel(G) {
      const h = this.models.get(G);
      h && W(h.scene, !0), this.models.delete(G), this.modelLoads.delete(G), this.sceneKey = "";
    },
    selectAnimation(G, h) {
      const t = this.models.get(G);
      !t?.mixer || !t.clips.length || (t.selectedClip = Math.max(0, Math.min(t.clips.length - 1, Number(h) || 0)), t.duration = t.clips[t.selectedClip].duration || 0, t.motionClipId = null, t.mixer.stopAllAction(), t.mixer.clipAction(t.clips[t.selectedClip]).setEffectiveWeight(1).play(), this.invalidate());
    },
    /** The clip a motion names: by name, else index, else a longer name holding it,
     * else the first clip. */
    findClip(G, h) {
      const t = h.toLowerCase(), n = G.clips.map((l) => (l.name || "").toLowerCase()), c = n.indexOf(t);
      return c >= 0 ? c : /^\d+$/.test(h) && Number(h) < n.length ? Number(h) : Math.max(0, n.findIndex((l) => l.includes(t)));
    },
    /** Pose a character at a Director frame, blending where one clip follows another. */
    poseMotion(G, h, t, n) {
      const c = this.models.get(G);
      if (!c?.mixer || !c.clips.length) return;
      const l = xt(h, t, n);
      this.applyMotionClip(G, l.at(-1).clip), Object.assign(c, { motion: h, motionFrame: t });
      const s = /* @__PURE__ */ new Map();
      for (const { clip: i, weight: x } of l) {
        const f = c.clips[this.findClip(c, i.clip_id)], m = s.get(f);
        s.set(f, { time: bt(i, t, n, f.duration), weight: x + (m?.weight || 0) });
      }
      for (const i of c.clips) {
        const x = c.mixer.existingAction(i);
        if (!s.has(i)) {
          x?.stop();
          continue;
        }
        const f = c.mixer.clipAction(i);
        f.play(), f.time = s.get(i).time, f.setEffectiveWeight(s.get(i).weight);
      }
      c.mixer.update(0);
    },
    /** Select the clip a character motion names. Idempotent -- re-selecting the same clip is a no-op so the
     * per-frame render loop can call it freely (design spec section 27). */
    applyMotionClip(G, h) {
      const t = this.models.get(G);
      if (!t?.mixer || !t.clips.length) return;
      const n = String(h?.clip_id ?? "");
      if (t.motionClipId === n) return;
      const c = this.findClip(t, n);
      t.selectedClip = c, t.motionClipId = n, t.duration = t.clips[c].duration || 0, t.mixer.stopAllAction();
      const l = t.mixer.clipAction(t.clips[c]);
      l.reset(), l.play(), this.invalidate();
    },
    rebuild(G, h, t, n = !1, c = "") {
      const l = this.content.children.filter((o) => o.userData?.omnicamPersistent);
      for (const o of l) this.content.remove(o);
      this.content.traverse((o) => {
        for (const a of [...o.children])
          a.userData.omnicamHelper && (o.remove(a), W(a, !0));
      }), W(this.content), this.content.clear();
      for (const o of l) this.content.add(o);
      this.objectNodes.clear(), this.selectionKey = "";
      const s = c ? c === "beauty_reference" ? "lit" : "clay" : G.render_mode, i = s === "clay" || s === "solid", x = (o, a) => {
        const y = B.clone();
        return y.side = a ? e.FrontSide : e.DoubleSide, s === "clay" ? y.color.set(Fe) : o.color && y.color.set(o.color), y;
      }, f = (o) => s === "clay" ? 16777215 : o.color, m = (o) => i ? x(o, !!G.backface_culling) : $(o, s, !!G.backface_culling);
      if (c && !$e(c) && G.guide_depth_cues) {
        const o = !G.point_density || G.point_density === "none" ? "sparse" : G.point_density, { points: a, colors: y } = Q(o, G.point_spread || "all_views", G.point_color || null);
        if (a.length > 0) {
          const _ = new e.BufferGeometry();
          _.setAttribute("position", new e.Float32BufferAttribute(a, 3)), _.setAttribute("color", new e.Float32BufferAttribute(y, 3));
          const g = new e.PointsMaterial({
            vertexColors: !0,
            size: 0.065,
            sizeAttenuation: !0
          }), d = new e.Points(_, g);
          d.frustumCulled = !1, this.content.add(d);
        }
      }
      for (const o of G.objects) {
        if (o.enabled === !1) continue;
        const a = o.size || [1, 1, 1];
        let y;
        if (o.type === "glb" || o.type === "model") {
          const g = t.get(o.id), d = this.models.get(o.id), b = o.format || (o.type === "glb" ? "glb" : "");
          g && (d?.url !== g || d?.format !== b) && this.loadModel(o.id, g, b);
          const L = !!G.backface_culling, V = i ? "neutral" : s === "wireframe" ? "wireframe" : (c ? null : Gt(o, G)) ?? (o.material_mode || "textured");
          d?.url === g && (y = d.scene, I(y, V, s === "clay" ? { color: Fe } : o, L));
        } else if (o.type === "sphere")
          y = new e.Mesh(new e.SphereGeometry(0.5, 24, 16), m(o));
        else if (o.type === "cylinder")
          y = new e.Mesh(new e.CylinderGeometry(0.5, 0.5, 1, 24), m(o));
        else if (o.type === "torus") {
          const g = new e.TorusGeometry(0.5, 0.2, 16, 32);
          g.rotateX(Math.PI / 2), y = new e.Mesh(g, m(o));
        } else if (o.type === "pyramid") {
          const g = new e.ConeGeometry(0.7, 1, 4);
          g.rotateY(Math.PI / 4), y = new e.Mesh(g, m(o));
        } else if (o.type === "sun_light") {
          const g = new e.Group(), d = new e.DirectionalLight(f(o) || 16774892, o.intensity ?? 2.2);
          d.castShadow = o.cast_shadow !== !1, d.castShadow && (d.shadow.mapSize.set(1024, 1024), d.shadow.bias = -8e-4, d.shadow.normalBias = 0.02, d.shadow.radius = 2.4, d.shadow.camera.near = 0.5, d.shadow.camera.far = 70, d.shadow.camera.left = d.shadow.camera.bottom = -14, d.shadow.camera.right = d.shadow.camera.top = 14);
          const b = (o.rotation || [0, 0, 0]).map(e.MathUtils.degToRad), L = new e.Vector3(0, 0, -1).applyEuler(new e.Euler(b[0], b[1], b[2], "YXZ"));
          d.target.position.copy(d.position).add(L.multiplyScalar(10)), g.add(d, d.target);
          const V = new e.Mesh(
            new e.SphereGeometry(0.28, 12, 8),
            new e.MeshBasicMaterial({ color: o.color || 16096779, wireframe: !0 })
          );
          V.userData.omnicamLightHelper = !0, V.visible = !n, g.add(V), y = g;
        } else if (o.type === "point_light") {
          const g = new e.Group(), d = new e.PointLight(f(o) || 16777215, o.intensity ?? 2, 0, 2);
          g.add(d);
          const b = new e.Mesh(
            new e.SphereGeometry(0.2, 12, 8),
            new e.MeshBasicMaterial({ color: o.color || 16498468, wireframe: !0 })
          );
          b.userData.omnicamLightHelper = !0, b.visible = !n, g.add(b), y = g;
        } else if (o.type === "spot_light") {
          const g = new e.Group(), d = (o.cone_angle ?? 45) * Math.PI / 180, b = o.penumbra ?? 0.25, L = new e.SpotLight(f(o) || 16777215, o.intensity ?? 3, 0, d, b, 2), V = (o.rotation || [0, 0, 0]).map(e.MathUtils.degToRad), O = new e.Vector3(0, 0, -1).applyEuler(new e.Euler(V[0], V[1], V[2], "YXZ"));
          L.target.position.copy(L.position).add(O.multiplyScalar(10)), g.add(L, L.target);
          const A = new e.Mesh(
            new e.ConeGeometry(0.25, 0.5, 8),
            new e.MeshBasicMaterial({ color: o.color || 3718648, wireframe: !0 })
          );
          A.userData.omnicamLightHelper = !0, A.visible = !n, g.add(A), y = g;
        } else if (o.type === "human")
          y = new e.Mesh(Tt(e), m(o));
        else if (o.type === "ground") y = new e.Mesh(new e.BoxGeometry(1, 1, 1), m(o));
        else if (o.type === "card")
          if (!["clay", "wireframe"].includes(s) && (!o.material_mode || ["textured", "wireframe_texture"].includes(o.material_mode)))
            y = E(o, h.get(o.id), G.card_fit || "contain");
          else {
            const d = s === "wireframe" ? new e.PlaneGeometry(a[0], a[1], 4, 4) : new e.PlaneGeometry(a[0], a[1]);
            y = new e.Mesh(d, m(o));
          }
        else if (o.type === "null") {
          const g = new e.AxesHelper(0.5);
          g.position.fromArray(o.position || [0, 0, 0]), g.userData.omnicamId = o.id, g.frustumCulled = !1, this.objectNodes.set(o.id, g), this.content.add(g);
          continue;
        } else
          y = new e.Mesh(new e.BoxGeometry(1, 1, 1), m(o));
        if (!y) continue;
        y.position.fromArray(o.position || [0, 0, 0]), y.rotation.set(...(o.rotation || [0, 0, 0]).map(e.MathUtils.degToRad));
        const _ = ["sun_light", "point_light", "spot_light"].includes(o.type);
        if (o.type !== "card" && !_ && y.scale.fromArray(a), y.userData.omnicamId = o.id, y.frustumCulled = !1, y.traverse((g) => {
          g.frustumCulled = !1, g.userData.omnicamId = o.id;
        }), !_) {
          const g = !!(!c && G.show_wireframe || s === "wireframe" || s !== "clay" && o.material_mode === "wireframe_texture" || s !== "clay" && o.material_mode === "wireframe_neutral");
          Zt(e, y, { wireframe: g, vertices: !c && G.show_vertices });
        }
        this.objectNodes.set(o.id, y), this.content.add(y);
      }
    },
    rebuildPath(G, h = "camera", t = null, n = "", c = null) {
      const l = Array.isArray(c) ? new Set(c) : null;
      W(this.path), this.path.clear();
      const s = n === "camera" ? G.active_camera_id : null, i = [
        { line: 4891631, marker: 9090296, frustum: 4025246 },
        // Camera 1 - Blue/Cyan
        { line: 15903035, marker: 16638023, frustum: 9200158 },
        // Camera 2 - Amber/Gold
        { line: 4769652, marker: 8843180, frustum: 2255676 },
        // Camera 3 - Emerald
        { line: 11888088, marker: 15235577, frustum: 7221132 },
        // Camera 4 - Purple
        { line: 15485081, marker: 16020150, frustum: 9183579 }
        // Camera 5 - Pink
      ];
      (G.cameras || [{ id: "camera_1", name: "Camera 1", keyframes: G.keyframes || [] }]).forEach((m, o) => {
        const a = m.keyframes || [];
        if (a.length === 0 || m.id === s) return;
        const y = m.color ? { line: new e.Color(m.color), marker: new e.Color(m.color), frustum: new e.Color(m.color) } : i[o % i.length], _ = m.id === G.active_camera_id, g = _ && h === "camera";
        if (a.length >= 2) {
          const d = a[0].frame, b = a[a.length - 1].frame, L = Math.max(32, Math.min(256, b - d + 1)), V = { ...m, keyframes: a, objects: G.objects }, O = Array.from({ length: L }, (D, T) => {
            const R = d + (b - d) * T / Math.max(1, L - 1);
            return new e.Vector3().fromArray(H(V, R, G.objects).position);
          }), A = new e.CatmullRomCurve3(O, !1, "centripetal"), j = Oe(_, t), X = g ? 0.06 : _ ? 0.045 : 0.025, k = new e.MeshBasicMaterial({
            color: y.line,
            transparent: !0,
            opacity: j.pathOpacity,
            depthTest: !1
          }), K = new e.Mesh(new e.TubeGeometry(A, Math.max(48, L), X, 8, !1), k);
          if (K.renderOrder = 900, K.userData.omnicamWidget = "path", _ && !m.locked && (K.userData.omnicamPathSegments = {
            cameraId: m.id,
            firstFrame: d,
            lastFrame: b,
            frames: a.map((D) => D.frame),
            points: O.map((D) => [D.x, D.y, D.z])
          }), this.path.add(K), j.showGlow) {
            const D = new e.Mesh(
              new e.TubeGeometry(A, Math.max(48, L), X * (g ? 3 : 2.4), 8, !1),
              new e.MeshBasicMaterial({ color: y.line, transparent: !0, opacity: g ? 0.3 : 0.18, depthTest: !1 })
            );
            if (D.renderOrder = 899, D.userData.omnicamWidget = "path", this.path.add(D), O.length >= 8) {
              const T = Math.max(6, Math.floor(L / 8));
              for (let R = Math.floor(T / 2); R < L - 1; R += T) {
                const Y = O[R], q = O[R + 1].clone().sub(Y).normalize(), J = new e.ConeGeometry(X * 1.5, X * 3, 8);
                J.rotateX(Math.PI / 2);
                const Z = new e.Quaternion().setFromUnitVectors(new e.Vector3(0, 0, 1), q), p = new e.Mesh(J, new e.MeshBasicMaterial({ color: y.marker, transparent: !0, opacity: 0.85, depthTest: !1 }));
                p.quaternion.copy(Z), p.position.copy(Y), p.renderOrder = 901, p.userData.omnicamWidget = "path", this.path.add(p);
              }
            }
          }
        }
        for (const d of a) {
          const b = a.indexOf(d), L = _, V = L ? Oe(_, t).pointRadius : 0.085, O = new e.Mesh(
            new e.SphereGeometry(V, 16, 12),
            new e.MeshBasicMaterial({ color: L ? Ht : y.marker, depthTest: !1 })
          );
          O.position.fromArray(d.camera.position), O.renderOrder = 910, O.userData.omnicamPathKey = { cameraId: m.id, frame: d.frame }, O.userData.omnicamWidget = "path", this.path.add(O);
          const A = new e.Mesh(
            new e.RingGeometry(V * 1.3, V * 1.7, 24),
            new e.MeshBasicMaterial({ color: L ? 16777215 : y.marker, side: e.DoubleSide, transparent: !0, opacity: 0.65, depthTest: !1 })
          );
          A.position.fromArray(d.camera.position), A.visible = !(_ && d.frame === t), A.renderOrder = 909, A.userData.omnicamBillboard = !0, A.userData.omnicamWidget = "path", this.path.add(A);
          const j = new e.Vector3().fromArray(d.camera.position), X = new e.Vector3().fromArray(d.camera.target || [0, 0, 0]), k = _ && t != null && d.frame === t, K = _ && !k && l?.has(d.frame);
          if (k) {
            const D = new e.Mesh(
              new e.RingGeometry(V * 1.5, V * 1.65, 24),
              new e.MeshBasicMaterial({ color: 16096779, side: e.DoubleSide, transparent: !0, opacity: 0.65, depthTest: !1 })
            );
            D.position.fromArray(d.camera.position), D.renderOrder = 911, D.userData.omnicamBillboard = !0, D.userData.omnicamWidget = "path", this.path.add(D);
          } else if (K) {
            const D = new e.Mesh(
              new e.RingGeometry(ke * 1.9, ke * 2.2, 24),
              new e.MeshBasicMaterial({ color: 3718648, side: e.DoubleSide, transparent: !0, opacity: 0.85, depthTest: !1 })
            );
            D.position.fromArray(d.camera.position), D.renderOrder = 911, D.userData.omnicamBillboard = !0, D.userData.omnicamWidget = "path", this.path.add(D);
          }
          if (k) {
            const D = X.clone().sub(j).normalize();
            let T = new e.Vector3().crossVectors(D, new e.Vector3(0, 1, 0));
            T.lengthSq() < 1e-8 ? T.set(1, 0, 0) : T.normalize();
            const R = new e.Vector3().crossVectors(T, D).normalize(), Y = e.MathUtils.clamp(j.distanceTo(X) * 0.08, 0.25, 0.8), q = d.camera.camera_type === "orthographic" ? Y * 0.55 : Y * Math.tan(e.MathUtils.degToRad(d.camera.fov || 35) * 0.5), J = q * (G.width || 16) / Math.max(1, G.height || 9), Z = j.clone().addScaledVector(D, Y), p = [
              Z.clone().addScaledVector(T, -J).addScaledVector(R, -q),
              Z.clone().addScaledVector(T, J).addScaledVector(R, -q),
              Z.clone().addScaledVector(T, J).addScaledVector(R, q),
              Z.clone().addScaledVector(T, -J).addScaledVector(R, q)
            ], C = [];
            for (const U of p) C.push(j, U);
            for (let U = 0; U < 4; U++) C.push(p[U], p[(U + 1) % 4]);
            const z = new e.BufferGeometry().setFromPoints(C), S = new e.LineSegments(z, new e.LineBasicMaterial({
              color: y.marker,
              transparent: !0,
              opacity: 0.25,
              depthTest: !0
            }));
            S.userData.omnicamWidget = "gizmo", this.path.add(S);
          }
          if (k) {
            const D = Xt(e, {
              position: X,
              radius: e.MathUtils.clamp(j.distanceTo(X) * 0.05, 0.16, 0.5) * 1.4,
              bold: !0
            });
            D.userData.omnicamWidget = "lookat", this.path.add(D);
            const T = new e.Line(
              new e.BufferGeometry().setFromPoints([j.clone(), X.clone()]),
              new e.LineBasicMaterial({ color: 16773544, transparent: !0, opacity: 0.35, depthTest: !0 })
            );
            T.renderOrder = 914, T.userData.omnicamWidget = "lookat", this.path.add(T);
          }
          if (k) {
            const D = Ft(d, a[b - 1] || null, a[b + 1] || null);
            for (const T of ["in", "out"]) {
              const R = new e.Vector3().fromArray(D[T]), Y = new e.Line(
                new e.BufferGeometry().setFromPoints([j.clone(), R.clone()]),
                new e.LineBasicMaterial({ color: Te, transparent: !0, opacity: 0.95, depthTest: !1 })
              );
              Y.renderOrder = 912, Y.userData.omnicamWidget = "gizmo", this.path.add(Y);
              const q = new e.Mesh(
                new e.SphereGeometry(Jt, 12, 8),
                new e.MeshBasicMaterial({ color: Te, depthTest: !1 })
              );
              q.position.copy(R), q.renderOrder = 913, q.userData.omnicamCurveHandle = { cameraId: m.id, frame: d.frame, side: T }, q.userData.omnicamWidget = "gizmo", this.path.add(q);
            }
          }
        }
      });
      const f = [16742005, 52937, 16632686, 7101671, 14774357];
      (G.objects || []).forEach((m, o) => {
        const a = m.keyframes || [];
        if (a.length < 2) return;
        const y = m.color ? new e.Color(m.color) : f[o % f.length], _ = a.map((b) => new e.Vector3().fromArray(b.transform?.position || [0, 0, 0])), g = new e.CatmullRomCurve3(_, !1, "centripetal"), d = new e.Mesh(
          new e.TubeGeometry(g, Math.max(32, a.length * 16), 0.035, 8, !1),
          new e.MeshBasicMaterial({ color: y, transparent: !0, opacity: 0.9, depthTest: !1 })
        );
        d.renderOrder = 900, d.userData.omnicamWidget = "path", this.path.add(d);
        for (const b of a) {
          const L = new e.Mesh(
            new e.BoxGeometry(0.14, 0.14, 0.14),
            new e.MeshBasicMaterial({ color: y, depthTest: !1 })
          );
          L.position.fromArray(b.transform?.position || [0, 0, 0]), L.renderOrder = 910, L.userData.omnicamWidget = "path", this.path.add(L);
        }
      });
    }
  };
}
function to(r) {
  const { THREE: e, FBXLoader: u, GLTFLoader: M, OBJLoader: P, PLYLoader: w, STLLoader: v, neutral: B, wire: N, checkerMaterial: F, objectMaterial: $, applyModelMaterial: I, disposeObject: W, textureFor: te, cardMesh: E, generatePointField: Q, sampleCamera: H, sampleObjectTransform: se, hasOutlineMesh: G } = r;
  return {
    updateLiveCameras(h, t, n, c, l = "camera", s = null) {
      if (W(this.liveCameras), this.liveCameras.clear(), n) return;
      const i = [
        { line: 4891631, marker: 9090296, frustum: 6269173, body: 2373198 },
        { line: 15903035, marker: 16638023, frustum: 16103247, body: 5127716 },
        { line: 4769652, marker: 8843180, frustum: 6084231, body: 2379314 },
        { line: 11888088, marker: 15235577, frustum: 13139944, body: 4596814 },
        { line: 15485081, marker: 16020150, frustum: 16084144, body: 5121081 }
      ];
      (h.cameras || [{ id: "camera_1", name: "Camera 1", keyframes: h.keyframes || [] }]).forEach((f, m) => {
        const o = f.color ? { line: new e.Color(f.color), marker: new e.Color(f.color), frustum: new e.Color(f.color), body: new e.Color(f.color).multiplyScalar(0.35) } : i[m % i.length], a = f.id === h.active_camera_id;
        if (a && s != null && c !== "camera") return;
        const y = a && l === "camera", _ = c === "camera" && a, g = H(f, t, h.objects), d = new e.Vector3().fromArray(g.position || [0, 0, 0]), b = new e.Vector3().fromArray(g.target || [0, 0, 0]), L = b.clone().sub(d), V = L.length();
        V < 1e-4 ? L.set(0, 0, -1) : L.normalize();
        let O = new e.Vector3(0, 1, 0), A = new e.Vector3().crossVectors(L, O);
        A.lengthSq() < 1e-6 && (O = new e.Vector3(0, 0, 1), A = new e.Vector3().crossVectors(L, O)), A.normalize();
        let j = new e.Vector3().crossVectors(A, L).normalize();
        if (g.roll) {
          const k = e.MathUtils.degToRad(g.roll);
          A.applyAxisAngle(L, k), j.applyAxisAngle(L, k);
        }
        const X = new e.MeshBasicMaterial({ transparent: !0, opacity: 0, depthWrite: !1 });
        if (!_) {
          const k = new e.Group(), K = new e.Mesh(
            new e.BoxGeometry(0.18, 0.12, 0.22),
            new e.MeshStandardMaterial({ color: o.body, roughness: 0.4, metalness: 0.8 })
          );
          K.position.set(0, 0, -0.11), k.add(K);
          const D = new e.CylinderGeometry(0.05, 0.055, 0.12, 16);
          D.rotateX(Math.PI / 2);
          const T = new e.Mesh(
            D,
            new e.MeshStandardMaterial({ color: o.marker, roughness: 0.2, metalness: 0.9 })
          );
          T.position.set(0, 0, 0.05), k.add(T);
          const R = new e.Mesh(
            new e.BoxGeometry(0.04, 0.03, 0.08),
            new e.MeshBasicMaterial({ color: a ? 16729156 : o.marker })
          );
          R.position.set(0, 0.07, -0.08), k.add(R);
          const Y = new e.Matrix4().makeBasis(A, j, L.clone().negate());
          k.quaternion.setFromRotationMatrix(Y), k.position.copy(d), k.userData.omnicamWidget = "gizmo", this.liveCameras.add(k);
          const q = new e.SphereGeometry(0.35, 8, 6), J = new e.Mesh(q, X);
          J.position.copy(d), J.userData = { omnicamType: "camera", omnicamId: f.id }, this.liveCameras.add(J);
          const Z = e.MathUtils.clamp(V * 0.25, 0.5, 2.5), p = g.camera_type === "orthographic" ? 5 / Math.max(0.01, g.zoom || 1) * 0.35 : Z * Math.tan(e.MathUtils.degToRad(g.fov || 35) * 0.5), C = p * (h.width || 16) / Math.max(1, h.height || 9), z = d.clone().addScaledVector(L, Z), S = [
            z.clone().addScaledVector(A, -C).addScaledVector(j, -p),
            z.clone().addScaledVector(A, C).addScaledVector(j, -p),
            z.clone().addScaledVector(A, C).addScaledVector(j, p),
            z.clone().addScaledVector(A, -C).addScaledVector(j, p)
          ], U = [];
          for (const ce of S) U.push(d, ce);
          for (let ce = 0; ce < 4; ce++) U.push(S[ce], S[(ce + 1) % 4]);
          const ie = S[2].clone().add(S[3]).multiplyScalar(0.5).clone().addScaledVector(j, p * 0.25);
          U.push(S[2], ie, ie, S[3]);
          const le = new e.BufferGeometry().setFromPoints(U), oe = new e.LineSegments(le, new e.LineBasicMaterial({
            color: y ? o.marker : o.frustum,
            linewidth: a ? 2 : 1,
            transparent: !0,
            opacity: a ? 1 : 0.6
          }));
          oe.userData.omnicamWidget = "gizmo", this.liveCameras.add(oe);
          const we = new e.BufferGeometry();
          we.setIndex([0, 1, 2, 0, 2, 3]), we.setAttribute("position", new e.Float32BufferAttribute([
            S[0].x,
            S[0].y,
            S[0].z,
            S[1].x,
            S[1].y,
            S[1].z,
            S[2].x,
            S[2].y,
            S[2].z,
            S[3].x,
            S[3].y,
            S[3].z
          ], 3));
          const Ge = new e.Mesh(we, new e.MeshBasicMaterial({
            color: y ? o.marker : o.frustum,
            transparent: !0,
            opacity: 0.12,
            depthTest: !1,
            side: e.DoubleSide
          }));
          Ge.userData.omnicamWidget = "gizmo", this.liveCameras.add(Ge);
        }
        if (V > 0.01) {
          const k = a && l === "camera_target", K = new e.BufferGeometry().setFromPoints([d, b]), D = new e.Line(K, new e.LineDashedMaterial({
            color: y || k ? 9133302 : o.marker,
            dashSize: 0.15,
            gapSize: 0.1,
            transparent: !0,
            opacity: y || k ? 1 : a ? 0.75 : 0.4
          }));
          D.userData.omnicamWidget = "lookat", this.liveCameras.add(D);
          const T = k ? 0.12 : y ? 0.11 : 0.08, R = [
            b.clone().add(new e.Vector3(-T, 0, 0)),
            b.clone().add(new e.Vector3(T, 0, 0)),
            b.clone().add(new e.Vector3(0, -T, 0)),
            b.clone().add(new e.Vector3(0, T, 0)),
            b.clone().add(new e.Vector3(0, 0, -T)),
            b.clone().add(new e.Vector3(0, 0, T))
          ], Y = new e.BufferGeometry().setFromPoints(R), q = new e.LineSegments(Y, new e.LineBasicMaterial({
            color: k || y ? 9133302 : o.marker,
            linewidth: k ? 3 : 1,
            transparent: !0,
            opacity: k || y ? 1 : a ? 0.9 : 0.5
          }));
          q.userData.omnicamWidget = "lookat", this.liveCameras.add(q);
          const J = new e.SphereGeometry(0.28, 8, 6), Z = new e.Mesh(J, X);
          if (Z.position.copy(b), Z.userData = { omnicamType: "camera_target", omnicamId: f.id }, this.liveCameras.add(Z), (k || y) && c !== "camera") {
            const p = new e.RingGeometry(0.14, 0.18, 24);
            p.rotateX(Math.PI / 2);
            const C = new e.MeshBasicMaterial({ color: ye.typeLookAt, side: e.DoubleSide, transparent: !0, opacity: 0.9 }), z = new e.Mesh(p, C);
            z.position.copy(b), z.userData.omnicamWidget = "lookat", this.liveCameras.add(z);
          }
        }
        if (a && c !== "camera" && l === "camera") {
          const k = new e.RingGeometry(0.19, 0.24, 32);
          k.rotateX(Math.PI / 2);
          const K = new e.MeshBasicMaterial({ color: ye.accent, side: e.DoubleSide, transparent: !0, opacity: 1 }), D = new e.Mesh(k, K);
          D.position.copy(d), D.userData.omnicamWidget = "gizmo", this.liveCameras.add(D);
          const T = new e.RingGeometry(0.28, 0.31, 32);
          T.rotateX(Math.PI / 2);
          const R = new e.Mesh(T, new e.MeshBasicMaterial({ color: ye.accent, side: e.DoubleSide, transparent: !0, opacity: 0.35 }));
          R.position.copy(d), R.userData.omnicamWidget = "gizmo", this.liveCameras.add(R);
        }
      });
    },
    updateSelection(h, t, n, c = null, l = "", s = !1) {
      const i = c ? `${c.mode || ""}:${c.objectId || ""}:${(c.point || []).join(",")}` : "", x = `${t}:${n || ""}:${(h.__selectedObjectIds || []).join(",")}:${l}:${i}:${s ? "ortho" : "persp"}`;
      if (x !== this.selectionKey) {
        if (this.selectionKey = x, W(this.selectionGroup), this.selectionGroup.clear(), t === "object" && n) {
          const f = this.objectNodes.get(n);
          if (f) {
            f.updateMatrixWorld(!0);
            try {
              const m = new e.Box3(), o = [];
              if (f.traverse((a) => {
                a.isBone && o.push(a);
              }), o.length > 0) {
                const a = new e.Vector3();
                for (const y of o)
                  y.getWorldPosition(a), m.expandByPoint(a);
                m.expandByScalar(0.2);
              } else
                m.setFromObject(f);
              if ((s || !G(f)) && !m.isEmpty() && Number.isFinite(m.min.x) && Number.isFinite(m.max.x) && Number.isFinite(m.min.y) && Number.isFinite(m.max.y) && Number.isFinite(m.min.z) && Number.isFinite(m.max.z)) {
                m.expandByScalar(0.04);
                const a = new e.Box3Helper(m, new e.Color(9133302));
                a.material.transparent = !0, a.material.opacity = 0.95, a.material.depthTest = !1, a.renderOrder = 9999, this.selectionGroup.add(a);
              }
            } catch {
            }
            if (h.show_wireframe) {
              let m = 0;
              f.traverse((o) => {
                if (!o.isMesh || !o.geometry || o.userData.omnicamHelper || m >= 64) return;
                const a = Qt(e, o, new e.MeshBasicMaterial({
                  color: 9133302,
                  transparent: !0,
                  opacity: 0.2,
                  depthTest: !0,
                  depthWrite: !1,
                  side: e.DoubleSide,
                  polygonOffset: !0,
                  polygonOffsetFactor: -1
                }));
                a.renderOrder = 9998, this.selectionGroup.add(a), m += 1;
              });
            }
            if (c && c.objectId === n && c.point) {
              if (c.mode === "vertex") {
                const m = new e.SphereGeometry(0.08, 16, 12), o = new e.MeshBasicMaterial({ color: 16096779, depthTest: !1 }), a = new e.Mesh(m, o);
                a.position.fromArray(c.point), a.renderOrder = 1e4, this.selectionGroup.add(a);
                const y = new e.RingGeometry(0.1, 0.15, 24), _ = new e.MeshBasicMaterial({ color: 9133302, side: e.DoubleSide, depthTest: !1 }), g = new e.Mesh(y, _);
                g.position.fromArray(c.point), this.activeCamera && g.quaternion.copy(this.activeCamera.quaternion), g.renderOrder = 1e4, this.selectionGroup.add(g);
              } else if (c.mode === "edge" && c.edge) {
                const [m, o] = c.edge, a = new e.BufferGeometry().setFromPoints([new e.Vector3(...m), new e.Vector3(...o)]), y = new e.LineBasicMaterial({ color: 16096779, linewidth: 5, depthTest: !1 }), _ = new e.Line(a, y);
                _.renderOrder = 1e4, this.selectionGroup.add(_);
              } else if (c.mode === "face" && c.vertices) {
                const [m, o, a] = c.vertices, y = new e.BufferGeometry().setFromPoints([
                  new e.Vector3(...m),
                  new e.Vector3(...o),
                  new e.Vector3(...a)
                ]);
                y.setIndex([0, 1, 2]), y.computeVertexNormals();
                const _ = new e.MeshBasicMaterial({
                  color: 9133302,
                  opacity: 0.75,
                  transparent: !0,
                  side: e.DoubleSide,
                  depthTest: !1
                }), g = new e.Mesh(y, _);
                g.renderOrder = 1e4, this.selectionGroup.add(g);
                const d = new e.BufferGeometry().setFromPoints([
                  new e.Vector3(...m),
                  new e.Vector3(...o),
                  new e.Vector3(...a),
                  new e.Vector3(...m)
                ]), b = new e.Line(d, new e.LineBasicMaterial({ color: 16096779, linewidth: 3, depthTest: !1 }));
                b.renderOrder = 10001, this.selectionGroup.add(b);
              }
            }
          }
        }
        if (t === "object")
          for (const f of h.__selectedObjectIds || []) {
            if (f === n) continue;
            const m = this.objectNodes.get(f);
            if (m) {
              m.updateMatrixWorld(!0);
              try {
                const o = new e.Box3().setFromObject(m);
                if ((s || !G(m)) && !o.isEmpty() && Number.isFinite(o.min.x)) {
                  o.expandByScalar(0.04);
                  const a = new e.Box3Helper(o, new e.Color(10980346));
                  a.material.transparent = !0, a.material.opacity = 0.6, a.material.depthTest = !1, a.renderOrder = 9997, this.selectionGroup.add(a);
                }
              } catch {
              }
            }
          }
      }
    },
    /** Bone names of a loaded model, for the aim-constraint picker. */
    listObjectBones(h) {
      const t = this.objectNodes.get(h);
      if (!t) return [];
      const n = [], c = /* @__PURE__ */ new Set();
      return t.traverse((l) => {
        const s = l.isBone ? l.name : "";
        !s || c.has(s) || n.length >= 256 || (c.add(s), n.push(s));
      }), n;
    },
    /**
     * World position of `boneName` (or the model's animated centre when no bone
     * is named) at an arbitrary frame.
     *
     * The mixer is the only thing that knows where a bone sits at a given time,
     * so the model is posed at `frame`, probed, then posed back: a probe for a
     * frame other than the playhead must not leave the viewport showing it.
     */
    sampleModelPoint(h, t, n, c = 24) {
      const l = this.objectNodes.get(h);
      if (!l) return null;
      const s = this.models.get(h), i = s?.mixer && s.duration > 0, x = i ? s.mixer.time : null, f = s?.motionFrame;
      i && s.motion ? (this.poseMotion(h, s.motion, n, c), l.updateMatrixWorld(!0)) : i && (s.mixer.setTime(Math.max(0, n) / Math.max(1, c) % s.duration), l.updateMatrixWorld(!0));
      let m = null;
      if (t) {
        let o = null;
        if (l.traverse((a) => {
          !o && a.isBone && a.name === t && (o = a);
        }), o) {
          const a = new e.Vector3().setFromMatrixPosition(o.matrixWorld);
          m = [a.x, a.y, a.z];
        }
      } else
        m = this.getObjectWorldCenter(h);
      return i && s.motion ? (this.poseMotion(h, s.motion, f, c), l.updateMatrixWorld(!0)) : i && Number.isFinite(x) && (s.mixer.setTime(x), l.updateMatrixWorld(!0)), m;
    },
    getObjectWorldBounds(h) {
      const t = this.objectNodes.get(h);
      if (!t) return null;
      t.updateWorldMatrix(!0, !0);
      const n = new e.Box3().setFromObject(t, !0), c = n.min.toArray(), l = n.max.toArray();
      return !n.isEmpty() && [...c, ...l].every(Number.isFinite) ? { min: c, max: l } : null;
    },
    getObjectWorldCenter(h) {
      const t = this.objectNodes.get(h);
      if (!t) return null;
      t.updateMatrixWorld(!0);
      const n = [];
      if (t.traverse((s) => {
        s.isBone && n.push(s);
      }), n.length > 0) {
        const s = new e.Vector3(), i = new e.Vector3();
        for (const x of n)
          x.getWorldPosition(i), s.add(i);
        return s.divideScalar(n.length), [s.x, s.y, s.z];
      }
      const c = new e.Box3().setFromObject(t);
      if (!c.isEmpty() && Number.isFinite(c.min.x)) {
        const s = c.getCenter(new e.Vector3());
        return [s.x, s.y, s.z];
      }
      const l = new e.Vector3();
      return t.getWorldPosition(l), [l.x, l.y, l.z];
    },
    /** Every bone name in a loaded model, for the Rig Mapper (design spec 23). */
    getModelBoneNames(h) {
      const t = this.objectNodes.get(h);
      if (!t) return [];
      const n = [];
      return t.traverse((c) => {
        c.isBone && c.name && n.push(c.name);
      }), n;
    },
    /** Resolve one loaded bone by name, plus its world position. */
    resolveModelBone(h, t) {
      const n = this.objectNodes.get(h);
      if (!n || !t) return null;
      let c = null;
      if (n.traverse((s) => {
        !c && s.isBone && s.name === t && (c = s);
      }), !c) return null;
      c.updateWorldMatrix(!0, !1);
      const l = new e.Vector3();
      return c.getWorldPosition(l), { name: t, world: [l.x, l.y, l.z] };
    },
    /**
     * Apply an FK pose to a loaded character (design spec section 29,
     * ui.characterRuntime.applyPose). `boneMap` is canonical joint -> bone name;
     * `joints` is canonical joint -> local quaternion [x,y,z,w]. Bones not named
     * by `joints` are left at their bind rotation, captured once per bone.
     */
    applyCharacterPose(h, t, n) {
      const c = this.objectNodes.get(h);
      if (!c) return !1;
      const l = /* @__PURE__ */ new Map();
      if (c.traverse((i) => {
        i.isBone && i.name && l.set(i.name, i);
      }), !l.size) return !1;
      for (const i of l.values())
        i.userData.omnicamBindQuat || (i.userData.omnicamBindQuat = i.quaternion.clone());
      const s = n && typeof n == "object" ? n : {};
      for (const [i, x] of Object.entries(t || {})) {
        const f = l.get(x);
        if (!f) continue;
        const m = s[i];
        Array.isArray(m) && m.length === 4 && m.every(Number.isFinite) ? f.quaternion.fromArray(m).normalize() : f.userData.omnicamBindQuat && f.quaternion.copy(f.userData.omnicamBindQuat), f.updateMatrixWorld(!0);
      }
      return this.invalidate(), !0;
    },
    /**
     * Read the current local rotation of every mapped canonical joint -- what
     * "Bake current frame to pose" samples off the live mixer (design spec
     * section 27). A joint still at its captured bind rotation is omitted.
     */
    sampleCharacterBonePose(h, t) {
      const n = this.objectNodes.get(h);
      if (!n || !t) return {};
      const c = /* @__PURE__ */ new Map();
      n.traverse((s) => {
        s.isBone && s.name && c.set(s.name, s);
      });
      const l = {};
      for (const [s, i] of Object.entries(t)) {
        const x = c.get(i);
        if (!x) continue;
        const f = x.userData.omnicamBindQuat;
        f && x.quaternion.angleTo(f) < 1e-4 || (l[s] = x.quaternion.toArray());
      }
      return l;
    }
  };
}
function oo(r) {
  const { THREE: e, FBXLoader: u, GLTFLoader: M, OBJLoader: P, PLYLoader: w, STLLoader: v, neutral: B, wire: N, checkerMaterial: F, objectMaterial: $, applyModelMaterial: I, disposeObject: W, textureFor: te, cardMesh: E, generatePointField: Q, sampleCamera: H, sampleObjectTransform: se } = r;
  function G(h) {
    const t = h.supersampleFactor?.() || 1;
    return { w: h.canvas.width / t, h: h.canvas.height / t };
  }
  return {
    /** The camera-path handle under the pointer, with its world position. */
    pickPathKey(h) {
      if (!this.path.visible || !this.activeCamera) return null;
      const { w: t, h: n } = G(this);
      this.pointer.set(h[0] / t * 2 - 1, -(h[1] / n) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      for (const i of this.raycaster.intersectObjects(this.path.children, !0)) {
        const x = Ct(i);
        if (x) return { ...x, position: i.object.position.toArray() };
      }
      const c = 16 * Math.min(2, window.devicePixelRatio || 1);
      let l = null;
      const s = new e.Vector3();
      for (const i of this.path.children) {
        const x = i.userData?.omnicamPathKey;
        if (!x || (s.copy(i.position).project(this.activeCamera), s.z < -1 || s.z > 1)) continue;
        const f = (s.x * 0.5 + 0.5) * t, m = (1 - (s.y * 0.5 + 0.5)) * n, o = Math.hypot(h[0] - f, h[1] - m);
        o <= c && (!l || o < l.distance) && (l = { key: x, position: i.position.toArray(), distance: o });
      }
      return l ? { ...l.key, position: l.position } : null;
    },
    /** The spatial-curve tangent handle knob under the pointer, with its world position. */
    pickCurveHandle(h) {
      if (!this.path.visible || !this.activeCamera) return null;
      const { w: t, h: n } = G(this);
      this.pointer.set(h[0] / t * 2 - 1, -(h[1] / n) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      for (const i of this.raycaster.intersectObjects(this.path.children, !0)) {
        const x = vt(i);
        if (x) return { ...x, position: i.object.position.toArray() };
      }
      const c = 14 * Math.min(2, window.devicePixelRatio || 1);
      let l = null;
      const s = new e.Vector3();
      for (const i of this.path.children) {
        const x = i.userData?.omnicamCurveHandle;
        if (!x || (s.copy(i.position).project(this.activeCamera), s.z < -1 || s.z > 1)) continue;
        const f = (s.x * 0.5 + 0.5) * t, m = (1 - (s.y * 0.5 + 0.5)) * n, o = Math.hypot(h[0] - f, h[1] - m);
        o <= c && (!l || o < l.distance) && (l = { handle: x, position: i.position.toArray(), distance: o });
      }
      return l ? { ...l.handle, position: l.position } : null;
    },
    /**
     * The active camera-path segment (two neighbouring real keyframes, plus
     * a `t` 0..1 between them) nearest the pointer, for double-click-to-
     * insert (Task 8). `null` when the pointer isn't over the path tube.
     */
    pickPathSegment(h) {
      if (!this.path.visible || !this.activeCamera) return null;
      const { w: t, h: n } = G(this);
      this.pointer.set(h[0] / t * 2 - 1, -(h[1] / n) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const c = this.raycaster.intersectObjects(this.path.children, !0).find((d) => d.object.userData?.omnicamPathSegments);
      if (!c) return null;
      const { cameraId: l, firstFrame: s, lastFrame: i, frames: x, points: f } = c.object.userData.omnicamPathSegments;
      if (!f?.length || x.length < 2) return null;
      let m = 0, o = 1 / 0;
      for (let d = 0; d < f.length; d += 1) {
        const [b, L, V] = f[d], O = b - c.point.x, A = L - c.point.y, j = V - c.point.z, X = O * O + A * A + j * j;
        X < o && (o = X, m = d);
      }
      const a = s + (i - s) * m / Math.max(1, f.length - 1);
      let y = x[0], _ = x[x.length - 1];
      for (let d = 0; d < x.length - 1; d += 1)
        if (x[d] <= a && a <= x[d + 1]) {
          y = x[d], _ = x[d + 1];
          break;
        }
      if (y === _) return null;
      const g = Math.min(1, Math.max(0, (a - y) / (_ - y)));
      return { cameraId: l, leftFrame: y, rightFrame: _, t: g };
    },
    configureCamera(h, t) {
      const n = h || defaultCamera(), c = Math.max(5e-4, Number(n.near) || 0.01), l = Math.max(c + 1, Number(n.far) || 1e4);
      let s;
      if (n.camera_type === "orthographic") {
        s = this.orthographic;
        const a = 5 / Math.max(0.01, n.zoom || 1);
        s.left = -a * t, s.right = a * t, s.top = a, s.bottom = -a, s.near = c, s.far = l, s.updateProjectionMatrix();
      } else
        s = this.perspective, s.fov = e.MathUtils.clamp(Number(n.fov) || 35, 1, 175), s.aspect = t, s.near = c, s.far = l, s.updateProjectionMatrix();
      const i = new e.Vector3().fromArray(n.position || [6, 4, 6]), x = new e.Vector3().fromArray(n.target || [0, 1.5, 0]), f = x.clone().sub(i);
      f.lengthSq() < 1e-6 ? f.set(0, 0, -1) : f.normalize();
      let m = n.up ? new e.Vector3().fromArray(n.up) : new e.Vector3(0, 1, 0), o = new e.Vector3().crossVectors(f, m);
      if (o.lengthSq() < 1e-6 && (m = Math.abs(f.y) > 0.9 ? new e.Vector3(0, 0, f.y > 0 ? -1 : 1) : new e.Vector3(0, 1, 0), o.crossVectors(f, m)), o.normalize(), m.crossVectors(o, f).normalize(), n.roll) {
        const a = e.MathUtils.degToRad(n.roll);
        o.applyAxisAngle(f, a), m.applyAxisAngle(f, a);
      }
      return s.position.copy(i), s.up.copy(m), s.lookAt(x), s.updateMatrixWorld(), s;
    },
    pick(h, t, n, c) {
      if (!this.activeCamera) return null;
      this.pointer.set(h / Math.max(1, n) * 2 - 1, 1 - t / Math.max(1, c) * 2), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const l = [];
      if (this.liveCameras && this.liveCameras.visible)
        for (const s of this.raycaster.intersectObjects(this.liveCameras.children, !0))
          s.object?.userData?.omnicamType && l.push({
            distance: s.distance,
            type: s.object.userData.omnicamType,
            id: s.object.userData.omnicamId
          });
      if (this.content && this.content.visible)
        for (const s of this.raycaster.intersectObjects(this.content.children, !0)) {
          if (s.object?.userData?.omnicamCaptureGuide || s.object?.userData?.omnicamHelper) continue;
          let i = s.object;
          for (; i && !i.userData?.omnicamId; ) i = i.parent;
          i?.userData?.omnicamId && l.push({
            distance: s.distance,
            type: "object",
            id: i.userData.omnicamId
          });
        }
      return l.length ? (l.sort((s, i) => s.distance - i.distance), { type: l[0].type, id: l[0].id }) : null;
    },
    /**
     * World point -> screen pixels, for the DOM label overlay and playblast
     * canvas (design spec section 14). `behind` is true when the point is
     * outside the near/far clip and the caller should hide its label.
     *
     * @param world   - [x, y, z] world-space position
     * @param width   - Optional explicit output width in the caller's pixel
     *                  space. When omitted, logicalSize(this) is used.
     * @param height  - Optional explicit output height in the caller's pixel
     *                  space. When omitted, logicalSize(this) is used.
     *
     * Pass the canvas' CSS clientWidth/clientHeight for DOM overlays so that
     * the returned coordinates are in CSS pixels and can be used directly for
     * element.style.transform positioning.  Pass the 2D canvas buffer width/
     * height for playblast canvas draws so that coordinates match the buffer.
     */
    projectWorldToScreen(h, t = null, n = null) {
      if (!this.activeCamera || !Array.isArray(h) || h.length < 3) return null;
      const { w: c, h: l } = G(this), s = t != null && n != null ? t : c, i = t != null && n != null ? n : l, x = new e.Vector3(Number(h[0]) || 0, Number(h[1]) || 0, Number(h[2]) || 0);
      return x.project(this.activeCamera), {
        x: (x.x * 0.5 + 0.5) * s,
        y: (1 - (x.y * 0.5 + 0.5)) * i,
        behind: x.z < -1 || x.z > 1,
        width: s,
        height: i
      };
    },
    pickSubElement(h, t, n, c, l = "vertex") {
      if (!this.activeCamera) return null;
      this.pointer.set(h / Math.max(1, n) * 2 - 1, 1 - t / Math.max(1, c) * 2), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const s = this.raycaster.intersectObjects(this.content.children, !0);
      for (const i of s) {
        let x = i.object, f = i.object;
        for (; x && !x.userData.omnicamId; ) x = x.parent;
        if (!x?.userData.omnicamId || !f.geometry) continue;
        const m = x.userData.omnicamId, a = f.geometry.getAttribute("position");
        if (!a) continue;
        f.updateMatrixWorld(!0);
        const y = f.matrixWorld;
        if (l === "vertex") {
          let _ = -1, g = 1 / 0, d = null;
          if (i.face) {
            const b = [i.face.a, i.face.b, i.face.c];
            for (const L of b) {
              const V = new e.Vector3(a.getX(L), a.getY(L), a.getZ(L)).applyMatrix4(y), O = V.distanceTo(i.point);
              O < g && (g = O, _ = L, d = [V.x, V.y, V.z]);
            }
          } else
            for (let b = 0; b < a.count; b++) {
              const L = new e.Vector3(a.getX(b), a.getY(b), a.getZ(b)).applyMatrix4(y), V = L.distanceTo(i.point);
              V < g && (g = V, _ = b, d = [L.x, L.y, L.z]);
            }
          if (d)
            return {
              type: "vertex",
              mode: "vertex",
              objectId: m,
              index: _,
              point: d
            };
        }
        if (l === "edge" && i.face) {
          const _ = new e.Vector3(a.getX(i.face.a), a.getY(i.face.a), a.getZ(i.face.a)).applyMatrix4(y), g = new e.Vector3(a.getX(i.face.b), a.getY(i.face.b), a.getZ(i.face.b)).applyMatrix4(y), d = new e.Vector3(a.getX(i.face.c), a.getY(i.face.c), a.getZ(i.face.c)).applyMatrix4(y), b = (j, X, k) => {
            const K = new e.Line3(X, k), D = new e.Vector3();
            return K.closestPointToPoint(j, !0, D), { dist: j.distanceTo(D), point: D, segment: [X, k] };
          }, L = b(i.point, _, g), V = b(i.point, g, d), O = b(i.point, d, _), A = [L, V, O].reduce((j, X) => X.dist < j.dist ? X : j);
          return {
            type: "edge",
            mode: "edge",
            objectId: m,
            point: [A.point.x, A.point.y, A.point.z],
            edge: [
              [A.segment[0].x, A.segment[0].y, A.segment[0].z],
              [A.segment[1].x, A.segment[1].y, A.segment[1].z]
            ]
          };
        }
        if (l === "face" && i.face) {
          const _ = new e.Vector3(a.getX(i.face.a), a.getY(i.face.a), a.getZ(i.face.a)).applyMatrix4(y), g = new e.Vector3(a.getX(i.face.b), a.getY(i.face.b), a.getZ(i.face.b)).applyMatrix4(y), d = new e.Vector3(a.getX(i.face.c), a.getY(i.face.c), a.getZ(i.face.c)).applyMatrix4(y), b = new e.Vector3().add(_).add(g).add(d).divideScalar(3), L = i.face.normal.clone().transformDirection(y);
          return {
            type: "face",
            mode: "face",
            objectId: m,
            faceIndex: i.faceIndex,
            point: [b.x, b.y, b.z],
            normal: [L.x, L.y, L.z],
            vertices: [
              [_.x, _.y, _.z],
              [g.x, g.y, g.z],
              [d.x, d.y, d.z]
            ]
          };
        }
      }
      return null;
    },
    intersectScenePoint(h, t, n, c) {
      if (!this.activeCamera) return null;
      this.pointer.set(h / Math.max(1, n) * 2 - 1, 1 - t / Math.max(1, c) * 2), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const l = this.raycaster.intersectObjects(this.content.children, !0);
      if (l.length > 0)
        return [l[0].point.x, l[0].point.y, l[0].point.z];
      const s = new e.Plane(new e.Vector3(0, 1, 0), 0), i = new e.Vector3();
      return this.raycaster.ray.intersectPlane(s, i) ? [i.x, i.y, i.z] : null;
    }
  };
}
const Me = ["high", "balanced", "low"], ro = 25, ze = 30, so = 0.6;
function We(r = "balanced") {
  return { quality: r, samples: [], downgraded: !1 };
}
function no(r) {
  const e = Me.indexOf(r);
  return e < 0 || e >= Me.length - 1 ? null : Me[e + 1];
}
function ao(r, e) {
  if (!Number.isFinite(e) || e < 0 || (r.samples.push(e), r.samples.length > ze && r.samples.shift(), r.samples.length < ze) || r.samples.filter((P) => P > ro).length / r.samples.length < so) return null;
  const M = no(r.quality);
  return M ? (r.quality = M, r.downgraded = !0, r.samples = [], M) : null;
}
function io(r, e) {
  return r.quality = e, r.samples = [], r.downgraded = !1, r;
}
function co(r) {
  const { THREE: e, FBXLoader: u, GLTFLoader: M, OBJLoader: P, PLYLoader: w, STLLoader: v, neutral: B, wire: N, checkerMaterial: F, objectMaterial: $, applyModelMaterial: I, disposeObject: W, textureFor: te, cardMesh: E, generatePointField: Q, sampleCamera: H, sampleObjectTransform: se, hasOutlineMesh: G, SelectionOutlineRenderer: h } = r;
  return {
    render(t, n, c, l, s, i = /* @__PURE__ */ new Map(), x = 0, f = !1, m = "camera", o = "subject", a = null, y = null, _ = null, g = "") {
      const d = $e(g), b = g ? !d : t.render_mode !== "textured";
      if (b !== this.studioEnabled) {
        this.studioEnabled = b, Ke(e, this.scene, this.renderer, this.studio, b);
        for (const p of this.flatLights || []) p.visible = !b;
      }
      const L = !!t.objects?.some((p) => p.type === "sun_light" && p.enabled !== !1);
      if (this.studio?.key && (this.studio.key.visible = !L && b), this.flatLights?.[1] && (this.flatLights[1].visible = !L && !b), this.disposed) return;
      (this.canvas.width !== l || this.canvas.height !== s) && this.renderer.setSize(l, s, !1);
      const V = (n && n.camera_type === "orthographic") === !0;
      this.renderer.setClearColor(0, 1);
      const O = t.viewport_bg_sequence && t.viewport_bg_sequence.length ? t.viewport_bg_sequence[x % t.viewport_bg_sequence.length] : t.viewport_bg_image || "";
      if (O) {
        this.bgImageUrl = O;
        const p = this.bgTextureCache.get(O);
        if (p)
          this.bgTextureCache.delete(O), this.bgTextureCache.set(O, p), this.bgTexture = p, this.scene.background = p;
        else if (!this.bgTextureLoads.has(O)) {
          const C = this.bgLoadGeneration;
          this.bgTextureLoads.set(O, C), new e.TextureLoader().load(O, (S) => {
            if (this.bgTextureLoads.delete(O), this.disposed || C !== this.bgLoadGeneration) {
              S.dispose();
              return;
            }
            for (S.colorSpace = e.SRGBColorSpace, this.bgTextureCache.set(O, S); this.bgTextureCache.size > 8; ) {
              const U = [...this.bgTextureCache.keys()].find((ie) => ie !== this.bgImageUrl);
              if (!U) break;
              const ee = this.bgTextureCache.get(U);
              this.bgTextureCache.delete(U), ee?.dispose?.();
            }
            this.bgImageUrl === O && (this.bgTexture = S, this.scene.background = S), this.invalidate();
          }, void 0, () => {
            this.bgTextureLoads.delete(O);
          });
        }
      } else {
        this.bgImageUrl = "", this.bgLoadGeneration += 1, this.bgTextureLoads.clear();
        for (const C of new Set(this.bgTextureCache.values())) C.dispose();
        this.bgTextureCache.clear(), this.bgTexture = null;
        const p = t.viewport_bg_color && t.viewport_bg_color !== Ve;
        this.scene.background = this.studioEnabled && !p && !V ? this.studio.sky : new e.Color(p ? t.viewport_bg_color : this.studioEnabled && V ? 1447709 : Ve);
      }
      _t(e, this.scene, this.studio, this.studioEnabled, g === "clay");
      const A = JSON.stringify([
        t.render_mode,
        t.card_fit,
        t.point_density,
        t.point_spread,
        !!t.show_wireframe,
        !!t.show_vertices,
        !!t.backface_culling,
        !!t.guide_depth_cues,
        t.reconstruction_appearance || "neutral",
        !!f,
        g,
        t.objects.map((p) => {
          const { position: C, rotation: z, keyframes: S, size: U, ...ee } = p;
          return p.type === "card" && (ee.size = U), ee;
        })
      ]), j = [...c.entries()].map(([p, C]) => `${p}:${C?.src || ""}`).join("|"), X = [...i.entries()].map(([p, C]) => `${p}:${C}`).join("|");
      (A !== this.sceneKey || j !== this.mediaSignature || X !== this.modelSignature) && (this.sceneKey = A, this.mediaSignature = j, this.modelSignature = X, this.rebuild(t, c, i, f, g));
      const k = Math.max(1, t.fps || 24), K = /* @__PURE__ */ new Map();
      for (const p of t.objects)
        p.character?.motion && this.models.has(p.id) && K.set(p.id, p.character.motion);
      for (const [p, C] of this.models) {
        if (!C.mixer || !(C.duration > 0)) continue;
        const z = K.get(p);
        z ? this.poseMotion(p, z, x, k) : (C.motion && (C.motion = null, this.selectAnimation(p, C.selectedClip)), C.mixer.setTime(x / k % C.duration));
      }
      for (const p of t.objects) {
        const C = this.objectNodes.get(p.id);
        if (!C) continue;
        const z = p.keyframes?.length ? se(p, x) : p;
        C.position.fromArray(z.position || [0, 0, 0]), C.rotation.set(...(z.rotation || [0, 0, 0]).map(e.MathUtils.degToRad)), p.type !== "card" && p.type !== "null" && C.scale.fromArray(z.size || [1, 1, 1]), p.type === "null" && (C.visible = !f && t.show_helper_axes !== !1);
      }
      this.path.visible = !f, this.gridGroup.visible = f ? !!(g && t.guide_depth_cues) && !d : t.show_grid !== !1;
      const D = t.view_mode || "camera", T = Array.isArray(_) ? [..._].sort((p, C) => p - C).join(",") : "", R = `${D}:${m}:${y ?? ""}:${T}:${t.__omnicamRevision ?? JSON.stringify([
        t.active_camera_id,
        (t.cameras || []).map((p) => [p.id, p.keyframes?.length, p.keyframes?.map((C) => [C.frame, C.camera?.position, C.camera?.target, C.interpolation, C.tangents])]),
        (t.objects || []).map((p) => [p.id, p.keyframes?.length, p.keyframes?.map((C) => [C.frame, C.transform?.position])])
      ])}`;
      if (R !== this.pathKey && (this.pathKey = R, this.rebuildPath(t, m, y, D, _)), this.updateLiveCameras(t, x, f, D, m, y), this.liveCameras.visible = !f, !f) {
        const p = t.show_camera_paths !== !1, C = t.show_camera_gizmos !== !1, z = t.show_look_at !== !1;
        for (const S of [this.path, this.liveCameras])
          S.traverse((U) => {
            const ee = U.userData.omnicamWidget;
            ee === "path" ? U.visible = p : ee === "gizmo" ? U.visible = C : ee === "lookat" && (U.visible = z);
          });
      }
      const Y = l / Math.max(1, s), q = this.configureCamera(n, Y);
      if (this.activeCamera = q, f ? this.selectionGroup.visible = !1 : (this.updateSelection(t, m, o, a, `${t.__omnicamRevision ?? "legacy"}:${x}`, V), this.selectionGroup.visible = !0), this.studioEnabled && this.contentShadowKey !== this.sceneKey) {
        this.contentShadowKey = this.sceneKey;
        const p = new e.Box3();
        this.content.traverse((z) => {
          if (!z.isMesh || z.userData.omnicamCaptureGuide) return;
          z.castShadow = !0, z.receiveShadow = !0, z.updateWorldMatrix(!0, !1);
          const S = new e.Box3().setFromObject(z);
          !S.isEmpty() && Number.isFinite(S.min.x) && p.union(S);
        });
        const C = this.studio?.key;
        if (C) {
          const z = p.isEmpty() ? new e.Vector3() : p.getCenter(new e.Vector3()), S = p.isEmpty() ? new e.Vector3(12, 12, 12) : p.getSize(new e.Vector3()), U = Math.max(1, 0.5 * Math.max(S.x, S.y, S.z) * Math.SQRT2), ee = U * 1.15 + 0.5, ie = new e.Vector3(4.5, 7.5, 3.5).normalize(), le = Math.max(12, U * 4);
          C.position.copy(z).addScaledVector(ie, le), C.target.position.copy(z), C.target.updateMatrixWorld(!0);
          const oe = C.shadow.camera;
          oe.left = -ee, oe.right = ee, oe.top = ee, oe.bottom = -ee, oe.near = Math.max(0.1, le - U - 1), oe.far = le + U + 1, oe.updateProjectionMatrix(), C.shadow.map?.dispose(), C.shadow.map = null;
        }
      }
      this.content.visible = !0, this.path.traverse((p) => {
        p.userData.omnicamBillboard && p.quaternion.copy(q.quaternion);
      }), this.renderer.setScissorTest(!1), this.renderer.setViewport(0, 0, l, s);
      const J = performance.now();
      let Z = !1;
      if (!f && !V && m === "object" && (o || t.__selectedObjectIds?.length) && !a) {
        const p = t.__selectedObjectIds?.length ? t.__selectedObjectIds : o ? [o] : [], C = [];
        for (const z of p) {
          const S = this.objectNodes.get(z);
          S && G(S) && C.push(S);
        }
        C.length && (this.outlineRenderer || (this.outlineRenderer = new h(this.renderer, this.scene, void 0, q)), this.outlineRenderer.render(q, l, s, C), Z = !0);
      }
      if (d ? (this.controlPass ||= new Se(e), this.measuringDepth && this.controlPass.measure(this.renderer, this.scene, q, Y), this.controlPass.render(this.renderer, this.scene, q, g, l, s)) : Z || this.renderer.render(this.scene, q), !f && this.adaptiveQuality !== !1) {
        this.qualityMonitor ||= We(this.studio?.quality);
        const p = ao(this.qualityMonitor, performance.now() - J);
        p && (Ae(this.studio, this.renderer, p), this.onQualityDowngrade?.(p));
      }
    },
    beginDepthRange() {
      this.controlPass ||= new Se(e), this.controlPass.range = null, this.measuringDepth = !0;
    },
    endDepthRange() {
      this.measuringDepth = !1;
    },
    setViewportQuality(t) {
      Ae(this.studio, this.renderer, t), this.qualityMonitor = io(this.qualityMonitor || We(t), t);
    },
    // Supersample multiple the host blit renders the interactive viewport at
    // before scaling it back down -- the cheapest edge antialiasing there is.
    // 1 while the studio look is off (a neutral capture), and 1 at "low" so a
    // struggling GPU is never asked to draw more pixels.
    supersampleFactor() {
      return this.studioEnabled && Dt(this.studio?.quality).renderScale || 1;
    },
    dispose() {
      if (!this.disposed) {
        this.disposed = !0, this.bgLoadGeneration += 1, this.bgTextureLoads.clear(), W(this.content), W(this.gridGroup), W(this.path), W(this.liveCameras), W(this.selectionGroup);
        for (const t of new Set(this.bgTextureCache.values())) t.dispose();
        this.bgTextureCache.clear(), this.bgTexture = null;
        for (const t of this.models.values()) W(t.scene, !0);
        this.models.clear(), this.modelLoads.clear(), this.studio?.dispose(), this.controlPass?.dispose(), this.outlineRenderer?.dispose(), this.renderer.dispose(), this.renderer.forceContextLoss(), this.canvas.width = 1, this.canvas.height = 1;
      }
    }
  };
}
const lo = {
  EffectComposer: tt,
  OutlinePass: et,
  OutputPass: Ee,
  RenderPass: Je,
  Vector2: Ie
};
function uo(r) {
  let e = !1;
  return r?.traverse?.((u) => {
    e || u.visible === !1 || !u.isMesh || u.userData?.omnicamHelper || u.userData?.omnicamCaptureGuide || (e = !!(u.geometry && u.material));
  }), e;
}
class mo {
  constructor(e, u, M = lo, P = null) {
    const { EffectComposer: w, RenderPass: v, OutlinePass: B, OutputPass: N, Vector2: F } = M;
    this.disposed = !1, this.width = 0, this.height = 0, this.composer = new w(e), this.renderPass = new v(u, P), this.outlinePass = new B(new F(1, 1), u, P, []), this.outlinePass.visibleEdgeColor.set(9133302), this.outlinePass.hiddenEdgeColor.set(3223169), this.outlinePass.edgeGlow = 0, this.outlinePass.edgeStrength = 4, this.outlinePass.edgeThickness = 1, this.outputPass = new N(), this.composer.addPass(this.renderPass), this.composer.addPass(this.outlinePass), this.composer.addPass(this.outputPass);
  }
  render(e, u, M, P) {
    this.disposed || ((u !== this.width || M !== this.height) && (this.width = u, this.height = M, this.composer.setSize(u, M)), this.renderPass.camera = e, this.outlinePass.renderCamera = e, this.outlinePass.selectedObjects = [...P], this.composer.render(0));
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.renderPass.dispose?.(), this.outlinePass.dispose?.(), this.outputPass.dispose?.(), this.composer.dispose());
  }
}
const je = { low: Rt, balanced: Ut, high: Nt }, ue = new Ce({ color: 10265519, roughness: 0.48, metalness: 0.06, side: re }), Ze = new Ce({ color: 2237998, roughness: 0.95, metalness: 0, side: re }), Le = new xe({ color: 11449792, wireframe: !0, side: re });
function Pe(r = !1) {
  const e = new Uint8Array([
    38,
    42,
    48,
    255,
    190,
    195,
    202,
    255,
    190,
    195,
    202,
    255,
    38,
    42,
    48,
    255
  ]), u = new pt(e, 2, 2, gt);
  return u.wrapS = u.wrapT = wt, u.repeat.set(8, 8), u.colorSpace = ve, u.needsUpdate = !0, new Ce({ map: u, roughness: 0.85, metalness: 0, side: r ? Be : re });
}
function ho(r, e, u = !1) {
  const M = e === "wireframe" ? "wireframe" : r.material_mode || "textured", P = u ? Be : re;
  if (M === "wireframe") {
    const v = Le.clone();
    return v.side = P, r.color && (v.color = new ae(r.color)), v;
  }
  if (M === "checker") return Pe(u);
  if (M === "matte") {
    const v = Ze.clone();
    return v.side = P, r.color && (v.color = new ae(r.color)), v;
  }
  const w = ue.clone();
  return w.side = P, r.color && (w.color = new ae(r.color)), w;
}
function fo(r, e, u = null, M = !1) {
  const P = M ? Be : re;
  r.traverse((w) => {
    if (w.isMesh) {
      if (w.userData.omnicamOriginalMaterial || (w.userData.omnicamOriginalMaterial = w.material), w.userData.omnicamOverrideMaterial) {
        const v = Array.isArray(w.material) ? w.material : [w.material];
        for (const B of v)
          B?.map?.dispose?.(), B?.dispose?.();
        w.userData.omnicamOverrideMaterial = !1;
      }
      if (e === "textured" || e === "wireframe_texture") {
        w.material = w.userData.omnicamOriginalMaterial;
        const v = Array.isArray(w.material) ? w.material : [w.material];
        for (const B of v)
          B && (B.side = P);
      } else if (e === "checker")
        w.material = Pe(M), w.userData.omnicamOverrideMaterial = !0;
      else if (e === "wireframe") {
        const v = Le.clone();
        v.side = P, u?.color && (v.color = new ae(u.color)), w.material = v, w.userData.omnicamOverrideMaterial = !0;
      } else if (e === "matte") {
        const v = Ze.clone();
        v.side = P, u?.color && (v.color = new ae(u.color)), w.material = v, w.userData.omnicamOverrideMaterial = !0;
      } else {
        const v = ue.clone();
        v.side = P, u?.color && (v.color = new ae(u.color)), w.material = v, w.userData.omnicamOverrideMaterial = !0;
      }
    }
  });
}
function be(r, e = !1) {
  r.traverse((u) => {
    if (u.userData.omnicamModelResource && !e) return;
    u.geometry?.dispose?.();
    const M = Array.isArray(u.material) ? u.material : [u.material];
    for (const P of M)
      P?.map?.userData?.omnicamSharedResource || P?.map?.dispose?.(), P?.dispose?.();
  });
}
function He(r) {
  if (!r) return null;
  const e = r instanceof HTMLVideoElement ? new yt(r) : new Mt(r);
  return e.colorSpace = ve, e.needsUpdate = !0, e;
}
function po(r, e, u) {
  e && Ot(r, e);
  const [M, P] = r.size || [2, 3], w = new ne(), v = new fe(new _e(M, P), new xe({ color: 1448482, side: re, transparent: !0, opacity: 0.85 }));
  v.frustumCulled = !1, w.add(v);
  let B = e ? He(e) : null;
  if (!B && (r.id === "subject" || !r.asset) && (B = kt(de)), !B) return w;
  const F = e?.videoWidth || e?.naturalWidth || e?.width || M, $ = e?.videoHeight || e?.naturalHeight || e?.height || P, I = F / Math.max(1, $), W = M / Math.max(0.01, P);
  let te = M, E = P;
  u === "contain" ? I > W ? E = M / I : te = P * I : u === "cover" && (I > W ? (B.repeat.x = W / I, B.offset.x = (1 - B.repeat.x) * 0.5) : (B.repeat.y = I / W, B.offset.y = (1 - B.repeat.y) * 0.5));
  const Q = new fe(
    new _e(te, E),
    new xe({
      color: 16777215,
      map: B,
      side: re,
      transparent: !0,
      alphaTest: 0.01,
      depthWrite: !0
    })
  );
  return Q.frustumCulled = !1, Q.position.z = 2e-3, w.add(Q), w.frustumCulled = !1, w;
}
class go {
  constructor(e = () => {
  }, u = () => {
  }) {
    this.canvas = document.createElement("canvas"), this.renderer = new ot({
      canvas: this.canvas,
      antialias: !0,
      alpha: !1,
      preserveDrawingBuffer: !0,
      // Off on purpose: three.js shadow mapping does not account for the
      // logarithmic depth encoding, so leaving this on silently produced no
      // shadows at all. A shot-layout scene spans a few units to a few hundred,
      // which the standard 24-bit depth buffer handles; the canonical near/far
      // stay exactly as authored so the viewport and the adapters still agree.
      logarithmicDepthBuffer: !1
    }), this.renderer.setPixelRatio(1), this.renderer.outputColorSpace = ve, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = rt, this.scene = new st(), this.scene.background = new ae(1184274), this.scene.add(new nt(16777215, 3159099, 2.2));
    const M = new at(16777215, 2.4);
    M.position.set(5, 8, 4), this.scene.add(M), this.flatLights = [this.scene.children.at(-2), M];
    for (const P of this.flatLights) P.visible = !1;
    this.studio = St(de, this.renderer, Vt), this.scene.add(this.studio.group), this.studioEnabled = !0, Ke(de, this.scene, this.renderer, this.studio, !0), this.content = new ne(), this.scene.add(this.content), this.gridGroup = Et(de), this.gridGroup.userData.omnicamPersistent = !0, this.content.add(this.gridGroup), this.path = new ne(), this.scene.add(this.path), this.liveCameras = new ne(), this.scene.add(this.liveCameras), this.selectionGroup = new ne(), this.scene.add(this.selectionGroup), this.selectionKey = "", this.perspective = new it(35, 16 / 9, 0.01, 1e4), this.orthographic = new ct(-5, 5, 2.8125, -2.8125, 0.01, 1e4), this.sceneKey = "", this.mediaSignature = "", this.bgImageUrl = "", this.bgTexture = null, this.bgTextureCache = /* @__PURE__ */ new Map(), this.bgTextureLoads = /* @__PURE__ */ new Map(), this.bgLoadGeneration = 0, this.disposed = !1, this.invalidate = e, this.onModelLoaded = u, this.modelUrls = /* @__PURE__ */ new Map(), this.models = /* @__PURE__ */ new Map(), this.modelLoads = /* @__PURE__ */ new Map(), this.objectNodes = /* @__PURE__ */ new Map(), this.raycaster = new lt(), this.pointer = new Ie(), this.activeCamera = this.perspective;
  }
  async loadModel(e, u, M = "glb") {
    const P = `${M}:${u}`;
    if (!(!u || this.modelLoads.get(e) === P)) {
      this.modelLoads.set(e, P);
      try {
        let w, v = [];
        if (M === "obj") w = await new Ne().loadAsync(u);
        else if (M === "fbx")
          w = await new Ue().loadAsync(u), v = w.animations || [];
        else if (M === "stl") w = new fe(await new Re().loadAsync(u), ue.clone());
        else if (M === "ply") {
          const n = await new qe().loadAsync(u);
          n.index ? (n.getAttribute("normal") || n.computeVertexNormals(), w = new fe(n, ue.clone())) : w = new dt(n, new ut({ color: 11449792, size: 0.025 }));
        } else {
          const n = await new Xe().loadAsync(u);
          w = n.scene, v = n.animations || [];
        }
        if (this.disposed || this.modelLoads.get(e) !== P) {
          be(w, !0);
          return;
        }
        const B = this.models.get(e);
        B && be(B.scene, !0), w.traverse((n) => {
          if (n.userData.omnicamModelResource = !0, n.frustumCulled = !1, n.isMesh && (n.frustumCulled = !1, n.material)) {
            const c = Array.isArray(n.material) ? n.material : [n.material];
            for (const l of c)
              l.side = re;
          }
          n.isPoints && (n.frustumCulled = !1), n.isSkinnedMesh && (n.frustumCulled = !1, n.computeBoundingBox?.(), n.computeBoundingSphere?.());
        });
        let N = 0, F = 0, $ = 0, I = 0;
        w.traverse((n) => {
          n.isMesh && (N += 1, I += n.geometry?.getAttribute?.("position")?.count || 0), n.isPoints && (F += 1), n.isBone && ($ += 1);
        });
        const W = new ne();
        if (W.frustumCulled = !1, W.add(w), !N && !F && $) {
          const n = new mt(w);
          n.material.depthTest = !1, n.material.opacity = 0.9, n.material.transparent = !0, n.renderOrder = 10, n.userData.omnicamModelResource = !0, W.add(n);
        }
        W.updateMatrixWorld(!0);
        const te = new ht().setFromObject(W), E = te.getSize(new De()), Q = Math.max(E.x, E.y, E.z), H = Number.isFinite(Q) && Q > 1e-6 ? 2.5 / Q : 1, se = te.getCenter(new De());
        W.scale.setScalar(H), W.position.set(-se.x * H, -te.min.y * H, -se.z * H);
        const G = new ne();
        G.frustumCulled = !1, G.add(W);
        const h = v.length ? new ft(w) : null;
        h && h.clipAction(v[0]).play();
        const t = { url: u, format: M, scene: G, mixer: h, clips: v, selectedClip: 0, duration: v[0]?.duration || 0, meshes: N, points: F, bones: $, vertices: I, animations: v.length, normalizationScale: H };
        this.models.set(e, t), this.onModelLoaded({ id: e, format: M, meshes: N, points: F, bones: $, vertices: I, animations: v.length, animationNames: v.map((n, c) => n.name || `Clip ${c + 1}`), duration: t.duration, normalizationScale: H }), this.sceneKey = "", this.invalidate();
      } catch (w) {
        this.modelLoads.get(e) === P && this.modelLoads.delete(e), console.warn(`OmniCam could not load ${M.toUpperCase()} ${e}`, w);
        const v = w?.message?.includes("FBX version not supported") || w?.message?.includes("6100") || w?.message?.includes("6000"), B = v ? "FBX Version 6.1 (Legacy) non supportée — Exportez en FBX 2014+ (7.4) ou GLB" : w?.message || "Erreur de format 3D";
        this.onModelLoaded({ id: e, format: M, error: B, isLegacyFBX: v });
      }
    }
  }
}
const me = { THREE: de, FBXLoader: Ue, GLTFLoader: Xe, OBJLoader: Ne, PLYLoader: qe, STLLoader: Re, neutral: ue, wire: Le, checkerMaterial: Pe, objectMaterial: ho, applyModelMaterial: fo, disposeObject: be, textureFor: He, cardMesh: po, generatePointField: Bt, sampleCamera: Lt, sampleObjectTransform: Pt, hasOutlineMesh: uo, SelectionOutlineRenderer: mo };
Object.assign(
  go.prototype,
  eo(me),
  to(me),
  oo(me),
  co(me)
);
async function wo(r, e) {
  if (!globalThis.VideoEncoder || !globalThis.VideoFrame) return null;
  for (const u of ["vp9", "vp8"])
    try {
      if (await he(qt(u, { width: r, height: e }), 5e3, `Checking ${u} support`)) return u;
    } catch {
    }
  return null;
}
function he(r, e, u) {
  let M;
  return Promise.race([
    r,
    new Promise((P, w) => {
      M = setTimeout(() => w(new Error(`${u} timed out`)), e);
    })
  ]).finally(() => clearTimeout(M));
}
async function Lo(r, e, u, M, P, w = "balanced") {
  const v = await wo(r.width, r.height);
  if (!v) throw new Error("No supported WebCodecs WebM encoder");
  const B = new zt({ format: new jt(), target: new Wt() }), N = new It(r, { codec: v, quality: je[w] || je.balanced, keyFrameInterval: 1 });
  B.addVideoTrack(N, { frameRate: u }), await he(B.start(), 1e4, "Starting deterministic encoder");
  try {
    const F = 1 / u;
    for (let $ = 0; $ < e; $++) {
      if (P?.aborted) throw new DOMException("Playblast cancelled", "AbortError");
      await M($), await he(N.add($ * F, F, { keyFrame: $ % u === 0 }), 1e4, `Encoding frame ${$ + 1}`);
    }
    await he(B.finalize(), 2e4, "Finalizing deterministic playblast");
  } catch (F) {
    throw B.state !== "finalized" && await B.cancel().catch(() => {
    }), F;
  }
  return At(new Blob([B.target.buffer], { type: await B.getMimeType() }), {
    encoder: "webcodecs",
    requestedFrames: e,
    expectedDurationMs: e / u * 1e3,
    recordedDurationMs: e / u * 1e3,
    driftMs: 0,
    fps: u,
    width: r.width,
    height: r.height
  });
}
export {
  go as OmniWebGLViewport,
  Lo as encodeDeterministicPlayblast,
  wo as supportsDeterministicEncoding
};
