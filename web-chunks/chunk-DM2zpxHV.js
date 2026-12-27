import { T as me } from "./chunk-JRso3Xyr.js";
import { ae as je, ai as He, aj as Je, ak as Ee, al as et, W as tt, s as Ce, $ as ot, i as rt, u as le, H as st, l as nt, G as ce, k as at, _ as it, a4 as ct, am as Ie, an as Ne, M as we, ao as Ue, n as Be, ap as Re, P as lt, c as dt, e as qe, D as ne, a8 as ut, d as mt, V as Ge, v as ht, f as be, K as _e, m as De, z as ft, a3 as pt, a5 as wt, af as gt, ab as yt } from "./vendor-three-DZLk4Q77.js";
import { bU as xt, bV as Mt, T as xe, bW as bt, bX as vt, bj as Ct, a as Bt, f as _t } from "./chunk-D2gGq0HQ.js";
import { i as Xe, r as Lt, q as Pt, a as Se, C as Ae, s as $e, D as Ve, c as Gt, b as Dt, d as St, e as At, g as Vt } from "./chunk-BPALBm6O.js";
import { c as Ot } from "./chunk-a2yd8Eqb.js";
import { y as kt } from "./chunk-DlZ8hS2a.js";
import { Output as Tt, BufferTarget as Ft, WebMOutputFormat as zt, CanvasSource as Wt, QUALITY_HIGH as jt, QUALITY_MEDIUM as It, QUALITY_LOW as Nt, canEncodeVideo as Ut } from "./vendor-mediabunny-CZ5VNE-V.js";
function Oe(r, e) {
  const d = r && e != null;
  return {
    editing: d,
    pointRadius: d ? 0.065 : 0.17,
    pathOpacity: d ? 0.45 : r ? 1 : 0.55,
    showGlow: r && !d
  };
}
function Rt(r, { position: e, color: d = 15903035, radius: w = 0.28, bold: P = !1 }) {
  const f = new r.Group(), B = P ? 16773544 : d, _ = new r.LineBasicMaterial({ color: B, transparent: !0, opacity: P ? 1 : 0.95, depthTest: !1 }), I = (j) => {
    const W = [];
    for (let Z = 0; Z <= 48; Z++) {
      const E = Z / 48 * Math.PI * 2;
      W.push(new r.Vector3(Math.cos(E) * j, Math.sin(E) * j, 0));
    }
    const te = new r.Line(new r.BufferGeometry().setFromPoints(W), _);
    return te.renderOrder = 915, te;
  };
  if (f.add(I(w)), P) {
    f.add(I(w * 1.18));
    const j = new r.Mesh(
      new r.RingGeometry(0, w * 0.3, 16),
      new r.MeshBasicMaterial({ color: B, transparent: !0, opacity: 1, depthTest: !1 })
    );
    j.renderOrder = 916, f.add(j);
  }
  const T = w * 1.55, R = new r.LineSegments(
    new r.BufferGeometry().setFromPoints([
      new r.Vector3(-T, 0, 0),
      new r.Vector3(-w * 0.45, 0, 0),
      new r.Vector3(w * 0.45, 0, 0),
      new r.Vector3(T, 0, 0),
      new r.Vector3(0, -T, 0),
      new r.Vector3(0, -w * 0.45, 0),
      new r.Vector3(0, w * 0.45, 0),
      new r.Vector3(0, T, 0)
    ]),
    _
  );
  return R.renderOrder = 915, f.add(R), f.position.copy(e), f.userData.omnicamBillboard = !0, f;
}
const Ke = 3718648, qt = 12e3;
function ge(r) {
  return !!(r.isSkinnedMesh && r.skeleton);
}
function Ye(r, e) {
  r.position.copy(e.position), r.quaternion.copy(e.quaternion), r.scale.copy(e.scale);
}
function ye(r) {
  return r.frustumCulled = !1, r.raycast = () => {
  }, r.userData.omnicamHelper = !0, r;
}
function Xt(r, e, { color: d = null, opacity: w = null } = {}) {
  const P = d ?? Ke, f = w ?? 0.65;
  if (ge(e)) {
    const _ = new r.SkinnedMesh(e.geometry.clone(), new r.MeshBasicMaterial({
      color: P,
      wireframe: !0,
      transparent: !0,
      opacity: f,
      depthWrite: !1
    }));
    return _.bindMode = e.bindMode, _.bind(e.skeleton, e.bindMatrix), Ye(_, e), { overlay: ye(_), parent: e.parent || e };
  }
  const B = new r.LineSegments(
    new r.WireframeGeometry(e.geometry),
    new r.LineBasicMaterial({ color: P, opacity: f, transparent: !0, depthTest: !0 })
  );
  return { overlay: ye(B), parent: e };
}
function $t(r, e) {
  const d = new r.PointsMaterial({ color: Ke, size: 0.05, sizeAttenuation: !0 });
  if (!ge(e)) {
    const j = new r.Points(e.geometry, d);
    return { overlay: ye(j), parent: e };
  }
  const w = e.geometry.getAttribute("position")?.count || 0, P = Math.max(1, Math.ceil(w / qt)), f = Math.ceil(w / P), B = new Float32Array(f * 3), _ = new r.BufferGeometry();
  _.setAttribute("position", new r.Float32BufferAttribute(B, 3));
  const I = new r.Points(_, d);
  Ye(I, e);
  const T = new r.Vector3(), R = _.getAttribute("position");
  return I.onBeforeRender = () => {
    for (let j = 0; j < f; j++)
      e.getVertexPosition(j * P, T), R.setXYZ(j, T.x, T.y, T.z);
    R.needsUpdate = !0;
  }, { overlay: ye(I), parent: e.parent || e };
}
function Kt(r, e, d) {
  const w = ge(e) ? new r.SkinnedMesh(e.geometry.clone(), d) : new r.Mesh(e.geometry.clone(), d);
  return ge(e) && (w.bindMode = e.bindMode, w.bind(e.skeleton, e.bindMatrix)), w.matrixAutoUpdate = !1, w.matrix.copy(e.matrixWorld), w.frustumCulled = !1, w;
}
function Yt(r, e, { wireframe: d = !1, vertices: w = !1, wireframeColor: P = null, wireframeOpacity: f = null } = {}) {
  if (!d && !w) return;
  const B = [];
  e.traverse((_) => {
    _.isMesh && _.geometry && !_.userData.omnicamHelper && B.push(_);
  });
  for (const _ of B) {
    if (d) {
      const { overlay: I, parent: T } = Xt(r, _, { color: P, opacity: f });
      T.add(I);
    }
    if (w) {
      const { overlay: I, parent: T } = $t(r, _);
      T.add(I);
    }
  }
}
const Qt = 16777215, ke = 0.17, Te = 3593923, Zt = 0.06;
function Ht(r) {
  const e = new r.Group();
  e.userData.omnicamCaptureGuide = !0;
  const d = new r.GridHelper(120, 24, 4081496, 3291463);
  d.userData.omnicamCaptureGuide = !0, d.frustumCulled = !1, d.position.y = 5e-4, e.add(d);
  const w = new r.GridHelper(120, 120, 2238001, 1909035);
  w.userData.omnicamCaptureGuide = !0, w.frustumCulled = !1, e.add(w);
  const P = new r.LineBasicMaterial({ color: 15680580, linewidth: 2, transparent: !0, opacity: 0.85 }), f = new r.BufferGeometry().setFromPoints([new r.Vector3(-60, 1e-3, 0), new r.Vector3(60, 1e-3, 0)]), B = new r.Line(f, P);
  B.userData.omnicamCaptureGuide = !0, e.add(B);
  const _ = new r.LineBasicMaterial({ color: 3900150, linewidth: 2, transparent: !0, opacity: 0.85 }), I = new r.BufferGeometry().setFromPoints([new r.Vector3(0, 1e-3, -60), new r.Vector3(0, 1e-3, 60)]), T = new r.Line(I, _);
  return T.userData.omnicamCaptureGuide = !0, e.add(T), e;
}
function Jt(r) {
  const { THREE: e, FBXLoader: d, GLTFLoader: w, OBJLoader: P, PLYLoader: f, STLLoader: B, neutral: _, wire: I, checkerMaterial: T, objectMaterial: R, applyModelMaterial: j, disposeObject: W, textureFor: re, cardMesh: te, generatePointField: Z, sampleCamera: E, sampleObjectTransform: ae } = r;
  return {
    removeModel(L) {
      const m = this.models.get(L);
      m && W(m.scene, !0), this.models.delete(L), this.modelLoads.delete(L), this.sceneKey = "";
    },
    selectAnimation(L, m) {
      const o = this.models.get(L);
      !o?.mixer || !o.clips.length || (o.selectedClip = Math.max(0, Math.min(o.clips.length - 1, Number(m) || 0)), o.duration = o.clips[o.selectedClip].duration || 0, o.motionClipId = null, o.mixer.stopAllAction(), o.mixer.clipAction(o.clips[o.selectedClip]).setEffectiveWeight(1).play(), this.invalidate());
    },
    /** The clip a motion names: by name, else index, else a longer name holding it,
     * else the first clip. */
    findClip(L, m) {
      const o = m.toLowerCase(), s = L.clips.map((l) => (l.name || "").toLowerCase()), c = s.indexOf(o);
      return c >= 0 ? c : /^\d+$/.test(m) && Number(m) < s.length ? Number(m) : Math.max(0, s.findIndex((l) => l.includes(o)));
    },
    /** Pose a character at a Director frame, blending where one clip follows another. */
    poseMotion(L, m, o, s) {
      const c = this.models.get(L);
      if (!c?.mixer || !c.clips.length) return;
      const l = xt(m, o, s);
      this.applyMotionClip(L, l.at(-1).clip), Object.assign(c, { motion: m, motionFrame: o });
      const n = /* @__PURE__ */ new Map();
      for (const { clip: a, weight: M } of l) {
        const u = c.clips[this.findClip(c, a.clip_id)], h = n.get(u);
        n.set(u, { time: Mt(a, o, s, u.duration), weight: M + (h?.weight || 0) });
      }
      for (const a of c.clips) {
        const M = c.mixer.existingAction(a);
        if (!n.has(a)) {
          M?.stop();
          continue;
        }
        const u = c.mixer.clipAction(a);
        u.play(), u.time = n.get(a).time, u.setEffectiveWeight(n.get(a).weight);
      }
      c.mixer.update(0);
    },
    /** Select the clip a character motion names. Idempotent -- re-selecting the same clip is a no-op so the
     * per-frame render loop can call it freely (design spec section 27). */
    applyMotionClip(L, m) {
      const o = this.models.get(L);
      if (!o?.mixer || !o.clips.length) return;
      const s = String(m?.clip_id ?? "");
      if (o.motionClipId === s) return;
      const c = this.findClip(o, s);
      o.selectedClip = c, o.motionClipId = s, o.duration = o.clips[c].duration || 0, o.mixer.stopAllAction();
      const l = o.mixer.clipAction(o.clips[c]);
      l.reset(), l.play(), this.invalidate();
    },
    rebuild(L, m, o, s = !1, c = "auto") {
      const l = this.content.children.filter((t) => t.userData?.omnicamPersistent);
      for (const t of l) this.content.remove(t);
      this.content.traverse((t) => {
        for (const C of [...t.children])
          C.userData.omnicamHelper && (t.remove(C), W(C, !0));
      }), W(this.content), this.content.clear();
      for (const t of l) this.content.add(t);
      this.objectNodes.clear(), this.selectionKey = "";
      const n = L.render_mode, a = s && ["clay", "motion_proxy", "depth_rich"].includes(c), M = (t, C) => {
        const y = _.clone();
        return y.side = C ? e.FrontSide : e.DoubleSide, t.color && (y.color = new e.Color(t.color)), y;
      }, u = (t) => a || n === "graybox" ? M(t, !!L.backface_culling) : R(t, n, !!L.backface_culling), h = s && Xe(c), b = s && c === "depth_rich";
      if (!h && (["omni_ref", "point_field"].includes(n) || b)) {
        const t = L.objects.filter((i) => i.enabled !== !1 && !["sun_light", "point_light", "spot_light", "null"].includes(i.type)).length, C = b && t <= 1 && (!L.point_density || L.point_density === "none") ? "sparse" : n === "omni_ref" && (!L.point_density || L.point_density === "none") ? "balanced" : L.point_density || "balanced", { points: y, colors: G } = Z(C, L.point_spread || "all_views", L.point_color || null);
        if (y.length > 0) {
          const i = new e.BufferGeometry();
          i.setAttribute("position", new e.Float32BufferAttribute(y, 3)), i.setAttribute("color", new e.Float32BufferAttribute(G, 3));
          const p = new e.PointsMaterial({
            vertexColors: !0,
            size: 0.065,
            sizeAttenuation: !0
          }), v = new e.Points(i, p);
          v.frustumCulled = !1, this.content.add(v);
        }
      }
      if (!(!h && ["grid", "point_field"].includes(n)))
        for (const t of L.objects) {
          if (t.enabled === !1) continue;
          const C = t.size || [1, 1, 1];
          let y;
          if (t.type === "glb" || t.type === "model") {
            const i = o.get(t.id), p = this.models.get(t.id), v = t.format || (t.type === "glb" ? "glb" : "");
            i && (p?.url !== i || p?.format !== v) && this.loadModel(t.id, i, v);
            const V = !!L.backface_culling, S = s && c === "clay" || n === "graybox" ? "neutral" : n === "wireframe" ? "wireframe" : Lt(t, L, s) ?? (t.material_mode || "textured");
            p?.url === i && (y = p.scene, j(y, S, t, V));
          } else if (t.type === "sphere")
            y = new e.Mesh(new e.SphereGeometry(0.5, 24, 16), u(t));
          else if (t.type === "cylinder")
            y = new e.Mesh(new e.CylinderGeometry(0.5, 0.5, 1, 24), u(t));
          else if (t.type === "torus") {
            const i = new e.TorusGeometry(0.5, 0.2, 16, 32);
            i.rotateX(Math.PI / 2), y = new e.Mesh(i, u(t));
          } else if (t.type === "pyramid") {
            const i = new e.ConeGeometry(0.7, 1, 4);
            i.rotateY(Math.PI / 4), y = new e.Mesh(i, u(t));
          } else if (t.type === "sun_light") {
            const i = new e.Group(), p = new e.DirectionalLight(t.color || 16774892, t.intensity ?? 2.2);
            p.castShadow = t.cast_shadow !== !1, p.castShadow && (p.shadow.mapSize.set(1024, 1024), p.shadow.bias = -8e-4, p.shadow.normalBias = 0.02, p.shadow.radius = 2.4, p.shadow.camera.near = 0.5, p.shadow.camera.far = 70, p.shadow.camera.left = p.shadow.camera.bottom = -14, p.shadow.camera.right = p.shadow.camera.top = 14);
            const v = (t.rotation || [0, 0, 0]).map(e.MathUtils.degToRad), V = new e.Vector3(0, 0, -1).applyEuler(new e.Euler(v[0], v[1], v[2], "YXZ"));
            p.target.position.copy(p.position).add(V.multiplyScalar(10)), i.add(p, p.target);
            const S = new e.Mesh(
              new e.SphereGeometry(0.28, 12, 8),
              new e.MeshBasicMaterial({ color: t.color || 16096779, wireframe: !0 })
            );
            S.userData.omnicamLightHelper = !0, S.visible = !s, i.add(S), y = i;
          } else if (t.type === "point_light") {
            const i = new e.Group(), p = new e.PointLight(t.color || 16777215, t.intensity ?? 2, 0, 2);
            i.add(p);
            const v = new e.Mesh(
              new e.SphereGeometry(0.2, 12, 8),
              new e.MeshBasicMaterial({ color: t.color || 16498468, wireframe: !0 })
            );
            v.userData.omnicamLightHelper = !0, v.visible = !s, i.add(v), y = i;
          } else if (t.type === "spot_light") {
            const i = new e.Group(), p = (t.cone_angle ?? 45) * Math.PI / 180, v = t.penumbra ?? 0.25, V = new e.SpotLight(t.color || 16777215, t.intensity ?? 3, 0, p, v, 2), S = (t.rotation || [0, 0, 0]).map(e.MathUtils.degToRad), A = new e.Vector3(0, 0, -1).applyEuler(new e.Euler(S[0], S[1], S[2], "YXZ"));
            V.target.position.copy(V.position).add(A.multiplyScalar(10)), i.add(V, V.target);
            const F = new e.Mesh(
              new e.ConeGeometry(0.25, 0.5, 8),
              new e.MeshBasicMaterial({ color: t.color || 3718648, wireframe: !0 })
            );
            F.userData.omnicamLightHelper = !0, F.visible = !s, i.add(F), y = i;
          } else if (t.type === "human")
            y = new e.Mesh(Ot(e), u(t));
          else if (t.type === "ground") y = new e.Mesh(new e.BoxGeometry(1, 1, 1), u(t));
          else if (t.type === "card")
            if (!["graybox", "wireframe"].includes(n) && (!t.material_mode || ["textured", "wireframe_texture"].includes(t.material_mode)))
              y = te(t, m.get(t.id), L.card_fit || "contain");
            else {
              const p = n === "wireframe" ? new e.PlaneGeometry(C[0], C[1], 4, 4) : new e.PlaneGeometry(C[0], C[1]);
              y = new e.Mesh(p, u(t));
            }
          else if (t.type === "null") {
            const i = new e.AxesHelper(0.5);
            i.position.fromArray(t.position || [0, 0, 0]), i.userData.omnicamId = t.id, i.frustumCulled = !1, this.objectNodes.set(t.id, i), this.content.add(i);
            continue;
          } else
            y = new e.Mesh(new e.BoxGeometry(1, 1, 1), u(t));
          if (!y) continue;
          y.position.fromArray(t.position || [0, 0, 0]), y.rotation.set(...(t.rotation || [0, 0, 0]).map(e.MathUtils.degToRad));
          const G = ["sun_light", "point_light", "spot_light"].includes(t.type);
          if (t.type !== "card" && !G && y.scale.fromArray(C), y.userData.omnicamId = t.id, y.frustumCulled = !1, y.traverse((i) => {
            i.frustumCulled = !1, i.userData.omnicamId = t.id;
          }), !G) {
            const i = !!(L.show_wireframe || n === "wireframe" || L.render_mode === "wireframe_texture" || t.material_mode === "wireframe_texture" || t.material_mode === "wireframe_neutral");
            Yt(e, y, { wireframe: i, vertices: L.show_vertices });
          }
          this.objectNodes.set(t.id, y), this.content.add(y);
        }
    },
    rebuildPath(L, m = "camera", o = null, s = "", c = null) {
      const l = Array.isArray(c) ? new Set(c) : null;
      W(this.path), this.path.clear();
      const n = s === "camera" ? L.active_camera_id : null, a = [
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
      (L.cameras || [{ id: "camera_1", name: "Camera 1", keyframes: L.keyframes || [] }]).forEach((h, b) => {
        const t = h.keyframes || [];
        if (t.length === 0 || h.id === n) return;
        const C = h.color ? { line: new e.Color(h.color), marker: new e.Color(h.color), frustum: new e.Color(h.color) } : a[b % a.length], y = h.id === L.active_camera_id, G = y && m === "camera";
        if (t.length >= 2) {
          const i = t[0].frame, p = t[t.length - 1].frame, v = Math.max(32, Math.min(256, p - i + 1)), V = { ...h, keyframes: t, objects: L.objects }, S = Array.from({ length: v }, (D, k) => {
            const N = i + (p - i) * k / Math.max(1, v - 1);
            return new e.Vector3().fromArray(E(V, N, L.objects).position);
          }), A = new e.CatmullRomCurve3(S, !1, "centripetal"), F = Oe(y, o), U = G ? 0.06 : y ? 0.045 : 0.025, O = new e.MeshBasicMaterial({
            color: C.line,
            transparent: !0,
            opacity: F.pathOpacity,
            depthTest: !1
          }), Y = new e.Mesh(new e.TubeGeometry(A, Math.max(48, v), U, 8, !1), O);
          if (Y.renderOrder = 900, Y.userData.omnicamWidget = "path", y && !h.locked && (Y.userData.omnicamPathSegments = {
            cameraId: h.id,
            firstFrame: i,
            lastFrame: p,
            frames: t.map((D) => D.frame),
            points: S.map((D) => [D.x, D.y, D.z])
          }), this.path.add(Y), F.showGlow) {
            const D = new e.Mesh(
              new e.TubeGeometry(A, Math.max(48, v), U * (G ? 3 : 2.4), 8, !1),
              new e.MeshBasicMaterial({ color: C.line, transparent: !0, opacity: G ? 0.3 : 0.18, depthTest: !1 })
            );
            if (D.renderOrder = 899, D.userData.omnicamWidget = "path", this.path.add(D), S.length >= 8) {
              const k = Math.max(6, Math.floor(v / 8));
              for (let N = Math.floor(k / 2); N < v - 1; N += k) {
                const H = S[N], q = S[N + 1].clone().sub(H).normalize(), J = new e.ConeGeometry(U * 1.5, U * 3, 8);
                J.rotateX(Math.PI / 2);
                const X = new e.Quaternion().setFromUnitVectors(new e.Vector3(0, 0, 1), q), $ = new e.Mesh(J, new e.MeshBasicMaterial({ color: C.marker, transparent: !0, opacity: 0.85, depthTest: !1 }));
                $.quaternion.copy(X), $.position.copy(H), $.renderOrder = 901, $.userData.omnicamWidget = "path", this.path.add($);
              }
            }
          }
        }
        for (const i of t) {
          const p = t.indexOf(i), v = y, V = v ? Oe(y, o).pointRadius : 0.085, S = new e.Mesh(
            new e.SphereGeometry(V, 16, 12),
            new e.MeshBasicMaterial({ color: v ? Qt : C.marker, depthTest: !1 })
          );
          S.position.fromArray(i.camera.position), S.renderOrder = 910, S.userData.omnicamPathKey = { cameraId: h.id, frame: i.frame }, S.userData.omnicamWidget = "path", this.path.add(S);
          const A = new e.Mesh(
            new e.RingGeometry(V * 1.3, V * 1.7, 24),
            new e.MeshBasicMaterial({ color: v ? 16777215 : C.marker, side: e.DoubleSide, transparent: !0, opacity: 0.65, depthTest: !1 })
          );
          A.position.fromArray(i.camera.position), A.visible = !(y && i.frame === o), A.renderOrder = 909, A.userData.omnicamBillboard = !0, A.userData.omnicamWidget = "path", this.path.add(A);
          const F = new e.Vector3().fromArray(i.camera.position), U = new e.Vector3().fromArray(i.camera.target || [0, 0, 0]), O = y && o != null && i.frame === o, Y = y && !O && l?.has(i.frame);
          if (O) {
            const D = new e.Mesh(
              new e.RingGeometry(V * 1.5, V * 1.65, 24),
              new e.MeshBasicMaterial({ color: 16096779, side: e.DoubleSide, transparent: !0, opacity: 0.65, depthTest: !1 })
            );
            D.position.fromArray(i.camera.position), D.renderOrder = 911, D.userData.omnicamBillboard = !0, D.userData.omnicamWidget = "path", this.path.add(D);
          } else if (Y) {
            const D = new e.Mesh(
              new e.RingGeometry(ke * 1.9, ke * 2.2, 24),
              new e.MeshBasicMaterial({ color: 3718648, side: e.DoubleSide, transparent: !0, opacity: 0.85, depthTest: !1 })
            );
            D.position.fromArray(i.camera.position), D.renderOrder = 911, D.userData.omnicamBillboard = !0, D.userData.omnicamWidget = "path", this.path.add(D);
          }
          if (O) {
            const D = U.clone().sub(F).normalize();
            let k = new e.Vector3().crossVectors(D, new e.Vector3(0, 1, 0));
            k.lengthSq() < 1e-8 ? k.set(1, 0, 0) : k.normalize();
            const N = new e.Vector3().crossVectors(k, D).normalize(), H = e.MathUtils.clamp(F.distanceTo(U) * 0.08, 0.25, 0.8), q = i.camera.camera_type === "orthographic" ? H * 0.55 : H * Math.tan(e.MathUtils.degToRad(i.camera.fov || 35) * 0.5), J = q * (L.width || 16) / Math.max(1, L.height || 9), X = F.clone().addScaledVector(D, H), $ = [
              X.clone().addScaledVector(k, -J).addScaledVector(N, -q),
              X.clone().addScaledVector(k, J).addScaledVector(N, -q),
              X.clone().addScaledVector(k, J).addScaledVector(N, q),
              X.clone().addScaledVector(k, -J).addScaledVector(N, q)
            ], oe = [];
            for (const z of $) oe.push(F, z);
            for (let z = 0; z < 4; z++) oe.push($[z], $[(z + 1) % 4]);
            const g = new e.BufferGeometry().setFromPoints(oe), x = new e.LineSegments(g, new e.LineBasicMaterial({
              color: C.marker,
              transparent: !0,
              opacity: 0.25,
              depthTest: !0
            }));
            x.userData.omnicamWidget = "gizmo", this.path.add(x);
          }
          if (O) {
            const D = Rt(e, {
              position: U,
              radius: e.MathUtils.clamp(F.distanceTo(U) * 0.05, 0.16, 0.5) * 1.4,
              bold: !0
            });
            D.userData.omnicamWidget = "lookat", this.path.add(D);
            const k = new e.Line(
              new e.BufferGeometry().setFromPoints([F.clone(), U.clone()]),
              new e.LineBasicMaterial({ color: 16773544, transparent: !0, opacity: 0.35, depthTest: !0 })
            );
            k.renderOrder = 914, k.userData.omnicamWidget = "lookat", this.path.add(k);
          }
          if (O) {
            const D = kt(i, t[p - 1] || null, t[p + 1] || null);
            for (const k of ["in", "out"]) {
              const N = new e.Vector3().fromArray(D[k]), H = new e.Line(
                new e.BufferGeometry().setFromPoints([F.clone(), N.clone()]),
                new e.LineBasicMaterial({ color: Te, transparent: !0, opacity: 0.95, depthTest: !1 })
              );
              H.renderOrder = 912, H.userData.omnicamWidget = "gizmo", this.path.add(H);
              const q = new e.Mesh(
                new e.SphereGeometry(Zt, 12, 8),
                new e.MeshBasicMaterial({ color: Te, depthTest: !1 })
              );
              q.position.copy(N), q.renderOrder = 913, q.userData.omnicamCurveHandle = { cameraId: h.id, frame: i.frame, side: k }, q.userData.omnicamWidget = "gizmo", this.path.add(q);
            }
          }
        }
      });
      const u = [16742005, 52937, 16632686, 7101671, 14774357];
      (L.objects || []).forEach((h, b) => {
        const t = h.keyframes || [];
        if (t.length < 2) return;
        const C = h.color ? new e.Color(h.color) : u[b % u.length], y = t.map((p) => new e.Vector3().fromArray(p.transform?.position || [0, 0, 0])), G = new e.CatmullRomCurve3(y, !1, "centripetal"), i = new e.Mesh(
          new e.TubeGeometry(G, Math.max(32, t.length * 16), 0.035, 8, !1),
          new e.MeshBasicMaterial({ color: C, transparent: !0, opacity: 0.9, depthTest: !1 })
        );
        i.renderOrder = 900, i.userData.omnicamWidget = "path", this.path.add(i);
        for (const p of t) {
          const v = new e.Mesh(
            new e.BoxGeometry(0.14, 0.14, 0.14),
            new e.MeshBasicMaterial({ color: C, depthTest: !1 })
          );
          v.position.fromArray(p.transform?.position || [0, 0, 0]), v.renderOrder = 910, v.userData.omnicamWidget = "path", this.path.add(v);
        }
      });
    }
  };
}
function Et(r) {
  const { THREE: e, FBXLoader: d, GLTFLoader: w, OBJLoader: P, PLYLoader: f, STLLoader: B, neutral: _, wire: I, checkerMaterial: T, objectMaterial: R, applyModelMaterial: j, disposeObject: W, textureFor: re, cardMesh: te, generatePointField: Z, sampleCamera: E, sampleObjectTransform: ae, hasOutlineMesh: L } = r;
  return {
    updateLiveCameras(m, o, s, c, l = "camera", n = null) {
      if (W(this.liveCameras), this.liveCameras.clear(), s) return;
      const a = [
        { line: 4891631, marker: 9090296, frustum: 6269173, body: 2373198 },
        { line: 15903035, marker: 16638023, frustum: 16103247, body: 5127716 },
        { line: 4769652, marker: 8843180, frustum: 6084231, body: 2379314 },
        { line: 11888088, marker: 15235577, frustum: 13139944, body: 4596814 },
        { line: 15485081, marker: 16020150, frustum: 16084144, body: 5121081 }
      ];
      (m.cameras || [{ id: "camera_1", name: "Camera 1", keyframes: m.keyframes || [] }]).forEach((u, h) => {
        const b = u.color ? { line: new e.Color(u.color), marker: new e.Color(u.color), frustum: new e.Color(u.color), body: new e.Color(u.color).multiplyScalar(0.35) } : a[h % a.length], t = u.id === m.active_camera_id;
        if (t && n != null && c !== "camera") return;
        const C = t && l === "camera", y = c === "camera" && t, G = E(u, o, m.objects), i = new e.Vector3().fromArray(G.position || [0, 0, 0]), p = new e.Vector3().fromArray(G.target || [0, 0, 0]), v = p.clone().sub(i), V = v.length();
        V < 1e-4 ? v.set(0, 0, -1) : v.normalize();
        let S = new e.Vector3(0, 1, 0), A = new e.Vector3().crossVectors(v, S);
        A.lengthSq() < 1e-6 && (S = new e.Vector3(0, 0, 1), A = new e.Vector3().crossVectors(v, S)), A.normalize();
        let F = new e.Vector3().crossVectors(A, v).normalize();
        if (G.roll) {
          const O = e.MathUtils.degToRad(G.roll);
          A.applyAxisAngle(v, O), F.applyAxisAngle(v, O);
        }
        const U = new e.MeshBasicMaterial({ transparent: !0, opacity: 0, depthWrite: !1 });
        if (!y) {
          const O = new e.Group(), Y = new e.Mesh(
            new e.BoxGeometry(0.18, 0.12, 0.22),
            new e.MeshStandardMaterial({ color: b.body, roughness: 0.4, metalness: 0.8 })
          );
          Y.position.set(0, 0, -0.11), O.add(Y);
          const D = new e.CylinderGeometry(0.05, 0.055, 0.12, 16);
          D.rotateX(Math.PI / 2);
          const k = new e.Mesh(
            D,
            new e.MeshStandardMaterial({ color: b.marker, roughness: 0.2, metalness: 0.9 })
          );
          k.position.set(0, 0, 0.05), O.add(k);
          const N = new e.Mesh(
            new e.BoxGeometry(0.04, 0.03, 0.08),
            new e.MeshBasicMaterial({ color: t ? 16729156 : b.marker })
          );
          N.position.set(0, 0.07, -0.08), O.add(N);
          const H = new e.Matrix4().makeBasis(A, F, v.clone().negate());
          O.quaternion.setFromRotationMatrix(H), O.position.copy(i), O.userData.omnicamWidget = "gizmo", this.liveCameras.add(O);
          const q = new e.SphereGeometry(0.35, 8, 6), J = new e.Mesh(q, U);
          J.position.copy(i), J.userData = { omnicamType: "camera", omnicamId: u.id }, this.liveCameras.add(J);
          const X = e.MathUtils.clamp(V * 0.25, 0.5, 2.5), $ = G.camera_type === "orthographic" ? 5 / Math.max(0.01, G.zoom || 1) * 0.35 : X * Math.tan(e.MathUtils.degToRad(G.fov || 35) * 0.5), oe = $ * (m.width || 16) / Math.max(1, m.height || 9), g = i.clone().addScaledVector(v, X), x = [
            g.clone().addScaledVector(A, -oe).addScaledVector(F, -$),
            g.clone().addScaledVector(A, oe).addScaledVector(F, -$),
            g.clone().addScaledVector(A, oe).addScaledVector(F, $),
            g.clone().addScaledVector(A, -oe).addScaledVector(F, $)
          ], z = [];
          for (const ue of x) z.push(i, ue);
          for (let ue = 0; ue < 4; ue++) z.push(x[ue], x[(ue + 1) % 4]);
          const Q = x[2].clone().add(x[3]).multiplyScalar(0.5).clone().addScaledVector(F, $ * 0.25);
          z.push(x[2], Q, Q, x[3]);
          const ee = new e.BufferGeometry().setFromPoints(z), de = new e.LineSegments(ee, new e.LineBasicMaterial({
            color: C ? b.marker : b.frustum,
            linewidth: t ? 2 : 1,
            transparent: !0,
            opacity: t ? 1 : 0.6
          }));
          de.userData.omnicamWidget = "gizmo", this.liveCameras.add(de);
          const ie = new e.BufferGeometry();
          ie.setIndex([0, 1, 2, 0, 2, 3]), ie.setAttribute("position", new e.Float32BufferAttribute([
            x[0].x,
            x[0].y,
            x[0].z,
            x[1].x,
            x[1].y,
            x[1].z,
            x[2].x,
            x[2].y,
            x[2].z,
            x[3].x,
            x[3].y,
            x[3].z
          ], 3));
          const se = new e.Mesh(ie, new e.MeshBasicMaterial({
            color: C ? b.marker : b.frustum,
            transparent: !0,
            opacity: 0.12,
            depthTest: !1,
            side: e.DoubleSide
          }));
          se.userData.omnicamWidget = "gizmo", this.liveCameras.add(se);
        }
        if (V > 0.01) {
          const O = t && l === "camera_target", Y = new e.BufferGeometry().setFromPoints([i, p]), D = new e.Line(Y, new e.LineDashedMaterial({
            color: C || O ? 9133302 : b.marker,
            dashSize: 0.15,
            gapSize: 0.1,
            transparent: !0,
            opacity: C || O ? 1 : t ? 0.75 : 0.4
          }));
          D.userData.omnicamWidget = "lookat", this.liveCameras.add(D);
          const k = O ? 0.12 : C ? 0.11 : 0.08, N = [
            p.clone().add(new e.Vector3(-k, 0, 0)),
            p.clone().add(new e.Vector3(k, 0, 0)),
            p.clone().add(new e.Vector3(0, -k, 0)),
            p.clone().add(new e.Vector3(0, k, 0)),
            p.clone().add(new e.Vector3(0, 0, -k)),
            p.clone().add(new e.Vector3(0, 0, k))
          ], H = new e.BufferGeometry().setFromPoints(N), q = new e.LineSegments(H, new e.LineBasicMaterial({
            color: O || C ? 9133302 : b.marker,
            linewidth: O ? 3 : 1,
            transparent: !0,
            opacity: O || C ? 1 : t ? 0.9 : 0.5
          }));
          q.userData.omnicamWidget = "lookat", this.liveCameras.add(q);
          const J = new e.SphereGeometry(0.28, 8, 6), X = new e.Mesh(J, U);
          if (X.position.copy(p), X.userData = { omnicamType: "camera_target", omnicamId: u.id }, this.liveCameras.add(X), (O || C) && c !== "camera") {
            const $ = new e.RingGeometry(0.14, 0.18, 24);
            $.rotateX(Math.PI / 2);
            const oe = new e.MeshBasicMaterial({ color: xe.typeLookAt, side: e.DoubleSide, transparent: !0, opacity: 0.9 }), g = new e.Mesh($, oe);
            g.position.copy(p), g.userData.omnicamWidget = "lookat", this.liveCameras.add(g);
          }
        }
        if (t && c !== "camera" && l === "camera") {
          const O = new e.RingGeometry(0.19, 0.24, 32);
          O.rotateX(Math.PI / 2);
          const Y = new e.MeshBasicMaterial({ color: xe.accent, side: e.DoubleSide, transparent: !0, opacity: 1 }), D = new e.Mesh(O, Y);
          D.position.copy(i), D.userData.omnicamWidget = "gizmo", this.liveCameras.add(D);
          const k = new e.RingGeometry(0.28, 0.31, 32);
          k.rotateX(Math.PI / 2);
          const N = new e.Mesh(k, new e.MeshBasicMaterial({ color: xe.accent, side: e.DoubleSide, transparent: !0, opacity: 0.35 }));
          N.position.copy(i), N.userData.omnicamWidget = "gizmo", this.liveCameras.add(N);
        }
      });
    },
    updateSelection(m, o, s, c = null, l = "", n = !1) {
      const a = c ? `${c.mode || ""}:${c.objectId || ""}:${(c.point || []).join(",")}` : "", M = `${o}:${s || ""}:${(m.__selectedObjectIds || []).join(",")}:${l}:${a}:${n ? "ortho" : "persp"}`;
      if (M !== this.selectionKey) {
        if (this.selectionKey = M, W(this.selectionGroup), this.selectionGroup.clear(), o === "object" && s) {
          const u = this.objectNodes.get(s);
          if (u) {
            u.updateMatrixWorld(!0);
            try {
              const h = new e.Box3(), b = [];
              if (u.traverse((t) => {
                t.isBone && b.push(t);
              }), b.length > 0) {
                const t = new e.Vector3();
                for (const C of b)
                  C.getWorldPosition(t), h.expandByPoint(t);
                h.expandByScalar(0.2);
              } else
                h.setFromObject(u);
              if ((n || !L(u)) && !h.isEmpty() && Number.isFinite(h.min.x) && Number.isFinite(h.max.x) && Number.isFinite(h.min.y) && Number.isFinite(h.max.y) && Number.isFinite(h.min.z) && Number.isFinite(h.max.z)) {
                h.expandByScalar(0.04);
                const t = new e.Box3Helper(h, new e.Color(9133302));
                t.material.transparent = !0, t.material.opacity = 0.95, t.material.depthTest = !1, t.renderOrder = 9999, this.selectionGroup.add(t);
              }
            } catch {
            }
            if (m.show_wireframe) {
              let h = 0;
              u.traverse((b) => {
                if (!b.isMesh || !b.geometry || b.userData.omnicamHelper || h >= 64) return;
                const t = Kt(e, b, new e.MeshBasicMaterial({
                  color: 9133302,
                  transparent: !0,
                  opacity: 0.2,
                  depthTest: !0,
                  depthWrite: !1,
                  side: e.DoubleSide,
                  polygonOffset: !0,
                  polygonOffsetFactor: -1
                }));
                t.renderOrder = 9998, this.selectionGroup.add(t), h += 1;
              });
            }
            if (c && c.objectId === s && c.point) {
              if (c.mode === "vertex") {
                const h = new e.SphereGeometry(0.08, 16, 12), b = new e.MeshBasicMaterial({ color: 16096779, depthTest: !1 }), t = new e.Mesh(h, b);
                t.position.fromArray(c.point), t.renderOrder = 1e4, this.selectionGroup.add(t);
                const C = new e.RingGeometry(0.1, 0.15, 24), y = new e.MeshBasicMaterial({ color: 9133302, side: e.DoubleSide, depthTest: !1 }), G = new e.Mesh(C, y);
                G.position.fromArray(c.point), this.activeCamera && G.quaternion.copy(this.activeCamera.quaternion), G.renderOrder = 1e4, this.selectionGroup.add(G);
              } else if (c.mode === "edge" && c.edge) {
                const [h, b] = c.edge, t = new e.BufferGeometry().setFromPoints([new e.Vector3(...h), new e.Vector3(...b)]), C = new e.LineBasicMaterial({ color: 16096779, linewidth: 5, depthTest: !1 }), y = new e.Line(t, C);
                y.renderOrder = 1e4, this.selectionGroup.add(y);
              } else if (c.mode === "face" && c.vertices) {
                const [h, b, t] = c.vertices, C = new e.BufferGeometry().setFromPoints([
                  new e.Vector3(...h),
                  new e.Vector3(...b),
                  new e.Vector3(...t)
                ]);
                C.setIndex([0, 1, 2]), C.computeVertexNormals();
                const y = new e.MeshBasicMaterial({
                  color: 9133302,
                  opacity: 0.75,
                  transparent: !0,
                  side: e.DoubleSide,
                  depthTest: !1
                }), G = new e.Mesh(C, y);
                G.renderOrder = 1e4, this.selectionGroup.add(G);
                const i = new e.BufferGeometry().setFromPoints([
                  new e.Vector3(...h),
                  new e.Vector3(...b),
                  new e.Vector3(...t),
                  new e.Vector3(...h)
                ]), p = new e.Line(i, new e.LineBasicMaterial({ color: 16096779, linewidth: 3, depthTest: !1 }));
                p.renderOrder = 10001, this.selectionGroup.add(p);
              }
            }
          }
        }
        if (o === "object")
          for (const u of m.__selectedObjectIds || []) {
            if (u === s) continue;
            const h = this.objectNodes.get(u);
            if (h) {
              h.updateMatrixWorld(!0);
              try {
                const b = new e.Box3().setFromObject(h);
                if ((n || !L(h)) && !b.isEmpty() && Number.isFinite(b.min.x)) {
                  b.expandByScalar(0.04);
                  const t = new e.Box3Helper(b, new e.Color(10980346));
                  t.material.transparent = !0, t.material.opacity = 0.6, t.material.depthTest = !1, t.renderOrder = 9997, this.selectionGroup.add(t);
                }
              } catch {
              }
            }
          }
      }
    },
    /** Bone names of a loaded model, for the aim-constraint picker. */
    listObjectBones(m) {
      const o = this.objectNodes.get(m);
      if (!o) return [];
      const s = [], c = /* @__PURE__ */ new Set();
      return o.traverse((l) => {
        const n = l.isBone ? l.name : "";
        !n || c.has(n) || s.length >= 256 || (c.add(n), s.push(n));
      }), s;
    },
    /**
     * World position of `boneName` (or the model's animated centre when no bone
     * is named) at an arbitrary frame.
     *
     * The mixer is the only thing that knows where a bone sits at a given time,
     * so the model is posed at `frame`, probed, then posed back: a probe for a
     * frame other than the playhead must not leave the viewport showing it.
     */
    sampleModelPoint(m, o, s, c = 24) {
      const l = this.objectNodes.get(m);
      if (!l) return null;
      const n = this.models.get(m), a = n?.mixer && n.duration > 0, M = a ? n.mixer.time : null, u = n?.motionFrame;
      a && n.motion ? (this.poseMotion(m, n.motion, s, c), l.updateMatrixWorld(!0)) : a && (n.mixer.setTime(Math.max(0, s) / Math.max(1, c) % n.duration), l.updateMatrixWorld(!0));
      let h = null;
      if (o) {
        let b = null;
        if (l.traverse((t) => {
          !b && t.isBone && t.name === o && (b = t);
        }), b) {
          const t = new e.Vector3().setFromMatrixPosition(b.matrixWorld);
          h = [t.x, t.y, t.z];
        }
      } else
        h = this.getObjectWorldCenter(m);
      return a && n.motion ? (this.poseMotion(m, n.motion, u, c), l.updateMatrixWorld(!0)) : a && Number.isFinite(M) && (n.mixer.setTime(M), l.updateMatrixWorld(!0)), h;
    },
    getObjectWorldBounds(m) {
      const o = this.objectNodes.get(m);
      if (!o) return null;
      o.updateWorldMatrix(!0, !0);
      const s = new e.Box3().setFromObject(o, !0), c = s.min.toArray(), l = s.max.toArray();
      return !s.isEmpty() && [...c, ...l].every(Number.isFinite) ? { min: c, max: l } : null;
    },
    getObjectWorldCenter(m) {
      const o = this.objectNodes.get(m);
      if (!o) return null;
      o.updateMatrixWorld(!0);
      const s = [];
      if (o.traverse((n) => {
        n.isBone && s.push(n);
      }), s.length > 0) {
        const n = new e.Vector3(), a = new e.Vector3();
        for (const M of s)
          M.getWorldPosition(a), n.add(a);
        return n.divideScalar(s.length), [n.x, n.y, n.z];
      }
      const c = new e.Box3().setFromObject(o);
      if (!c.isEmpty() && Number.isFinite(c.min.x)) {
        const n = c.getCenter(new e.Vector3());
        return [n.x, n.y, n.z];
      }
      const l = new e.Vector3();
      return o.getWorldPosition(l), [l.x, l.y, l.z];
    },
    /** Every bone name in a loaded model, for the Rig Mapper (design spec 23). */
    getModelBoneNames(m) {
      const o = this.objectNodes.get(m);
      if (!o) return [];
      const s = [];
      return o.traverse((c) => {
        c.isBone && c.name && s.push(c.name);
      }), s;
    },
    /** Resolve one loaded bone by name, plus its world position. */
    resolveModelBone(m, o) {
      const s = this.objectNodes.get(m);
      if (!s || !o) return null;
      let c = null;
      if (s.traverse((n) => {
        !c && n.isBone && n.name === o && (c = n);
      }), !c) return null;
      c.updateWorldMatrix(!0, !1);
      const l = new e.Vector3();
      return c.getWorldPosition(l), { name: o, world: [l.x, l.y, l.z] };
    },
    /**
     * Apply an FK pose to a loaded character (design spec section 29,
     * ui.characterRuntime.applyPose). `boneMap` is canonical joint -> bone name;
     * `joints` is canonical joint -> local quaternion [x,y,z,w]. Bones not named
     * by `joints` are left at their bind rotation, captured once per bone.
     */
    applyCharacterPose(m, o, s) {
      const c = this.objectNodes.get(m);
      if (!c) return !1;
      const l = /* @__PURE__ */ new Map();
      if (c.traverse((a) => {
        a.isBone && a.name && l.set(a.name, a);
      }), !l.size) return !1;
      for (const a of l.values())
        a.userData.omnicamBindQuat || (a.userData.omnicamBindQuat = a.quaternion.clone());
      const n = s && typeof s == "object" ? s : {};
      for (const [a, M] of Object.entries(o || {})) {
        const u = l.get(M);
        if (!u) continue;
        const h = n[a];
        Array.isArray(h) && h.length === 4 && h.every(Number.isFinite) ? u.quaternion.fromArray(h).normalize() : u.userData.omnicamBindQuat && u.quaternion.copy(u.userData.omnicamBindQuat), u.updateMatrixWorld(!0);
      }
      return this.invalidate(), !0;
    },
    /**
     * Read the current local rotation of every mapped canonical joint -- what
     * "Bake current frame to pose" samples off the live mixer (design spec
     * section 27). A joint still at its captured bind rotation is omitted.
     */
    sampleCharacterBonePose(m, o) {
      const s = this.objectNodes.get(m);
      if (!s || !o) return {};
      const c = /* @__PURE__ */ new Map();
      s.traverse((n) => {
        n.isBone && n.name && c.set(n.name, n);
      });
      const l = {};
      for (const [n, a] of Object.entries(o)) {
        const M = c.get(a);
        if (!M) continue;
        const u = M.userData.omnicamBindQuat;
        u && M.quaternion.angleTo(u) < 1e-4 || (l[n] = M.quaternion.toArray());
      }
      return l;
    }
  };
}
function eo(r) {
  const { THREE: e, FBXLoader: d, GLTFLoader: w, OBJLoader: P, PLYLoader: f, STLLoader: B, neutral: _, wire: I, checkerMaterial: T, objectMaterial: R, applyModelMaterial: j, disposeObject: W, textureFor: re, cardMesh: te, generatePointField: Z, sampleCamera: E, sampleObjectTransform: ae } = r;
  function L(m) {
    const o = m.supersampleFactor?.() || 1;
    return { w: m.canvas.width / o, h: m.canvas.height / o };
  }
  return {
    /** The camera-path handle under the pointer, with its world position. */
    pickPathKey(m) {
      if (!this.path.visible || !this.activeCamera) return null;
      const { w: o, h: s } = L(this);
      this.pointer.set(m[0] / o * 2 - 1, -(m[1] / s) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      for (const a of this.raycaster.intersectObjects(this.path.children, !0)) {
        const M = vt(a);
        if (M) return { ...M, position: a.object.position.toArray() };
      }
      const c = 16 * Math.min(2, window.devicePixelRatio || 1);
      let l = null;
      const n = new e.Vector3();
      for (const a of this.path.children) {
        const M = a.userData?.omnicamPathKey;
        if (!M || (n.copy(a.position).project(this.activeCamera), n.z < -1 || n.z > 1)) continue;
        const u = (n.x * 0.5 + 0.5) * o, h = (1 - (n.y * 0.5 + 0.5)) * s, b = Math.hypot(m[0] - u, m[1] - h);
        b <= c && (!l || b < l.distance) && (l = { key: M, position: a.position.toArray(), distance: b });
      }
      return l ? { ...l.key, position: l.position } : null;
    },
    /** The spatial-curve tangent handle knob under the pointer, with its world position. */
    pickCurveHandle(m) {
      if (!this.path.visible || !this.activeCamera) return null;
      const { w: o, h: s } = L(this);
      this.pointer.set(m[0] / o * 2 - 1, -(m[1] / s) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      for (const a of this.raycaster.intersectObjects(this.path.children, !0)) {
        const M = bt(a);
        if (M) return { ...M, position: a.object.position.toArray() };
      }
      const c = 14 * Math.min(2, window.devicePixelRatio || 1);
      let l = null;
      const n = new e.Vector3();
      for (const a of this.path.children) {
        const M = a.userData?.omnicamCurveHandle;
        if (!M || (n.copy(a.position).project(this.activeCamera), n.z < -1 || n.z > 1)) continue;
        const u = (n.x * 0.5 + 0.5) * o, h = (1 - (n.y * 0.5 + 0.5)) * s, b = Math.hypot(m[0] - u, m[1] - h);
        b <= c && (!l || b < l.distance) && (l = { handle: M, position: a.position.toArray(), distance: b });
      }
      return l ? { ...l.handle, position: l.position } : null;
    },
    /**
     * The active camera-path segment (two neighbouring real keyframes, plus
     * a `t` 0..1 between them) nearest the pointer, for double-click-to-
     * insert (Task 8). `null` when the pointer isn't over the path tube.
     */
    pickPathSegment(m) {
      if (!this.path.visible || !this.activeCamera) return null;
      const { w: o, h: s } = L(this);
      this.pointer.set(m[0] / o * 2 - 1, -(m[1] / s) * 2 + 1), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const c = this.raycaster.intersectObjects(this.path.children, !0).find((i) => i.object.userData?.omnicamPathSegments);
      if (!c) return null;
      const { cameraId: l, firstFrame: n, lastFrame: a, frames: M, points: u } = c.object.userData.omnicamPathSegments;
      if (!u?.length || M.length < 2) return null;
      let h = 0, b = 1 / 0;
      for (let i = 0; i < u.length; i += 1) {
        const [p, v, V] = u[i], S = p - c.point.x, A = v - c.point.y, F = V - c.point.z, U = S * S + A * A + F * F;
        U < b && (b = U, h = i);
      }
      const t = n + (a - n) * h / Math.max(1, u.length - 1);
      let C = M[0], y = M[M.length - 1];
      for (let i = 0; i < M.length - 1; i += 1)
        if (M[i] <= t && t <= M[i + 1]) {
          C = M[i], y = M[i + 1];
          break;
        }
      if (C === y) return null;
      const G = Math.min(1, Math.max(0, (t - C) / (y - C)));
      return { cameraId: l, leftFrame: C, rightFrame: y, t: G };
    },
    configureCamera(m, o) {
      const s = m || defaultCamera(), c = Math.max(5e-4, Number(s.near) || 0.01), l = Math.max(c + 1, Number(s.far) || 1e4);
      let n;
      if (s.camera_type === "orthographic") {
        n = this.orthographic;
        const t = 5 / Math.max(0.01, s.zoom || 1);
        n.left = -t * o, n.right = t * o, n.top = t, n.bottom = -t, n.near = c, n.far = l, n.updateProjectionMatrix();
      } else
        n = this.perspective, n.fov = e.MathUtils.clamp(Number(s.fov) || 35, 1, 175), n.aspect = o, n.near = c, n.far = l, n.updateProjectionMatrix();
      const a = new e.Vector3().fromArray(s.position || [6, 4, 6]), M = new e.Vector3().fromArray(s.target || [0, 1.5, 0]), u = M.clone().sub(a);
      u.lengthSq() < 1e-6 ? u.set(0, 0, -1) : u.normalize();
      let h = s.up ? new e.Vector3().fromArray(s.up) : new e.Vector3(0, 1, 0), b = new e.Vector3().crossVectors(u, h);
      if (b.lengthSq() < 1e-6 && (h = Math.abs(u.y) > 0.9 ? new e.Vector3(0, 0, u.y > 0 ? -1 : 1) : new e.Vector3(0, 1, 0), b.crossVectors(u, h)), b.normalize(), h.crossVectors(b, u).normalize(), s.roll) {
        const t = e.MathUtils.degToRad(s.roll);
        b.applyAxisAngle(u, t), h.applyAxisAngle(u, t);
      }
      return n.position.copy(a), n.up.copy(h), n.lookAt(M), n.updateMatrixWorld(), n;
    },
    pick(m, o, s, c) {
      if (!this.activeCamera) return null;
      this.pointer.set(m / Math.max(1, s) * 2 - 1, 1 - o / Math.max(1, c) * 2), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const l = [];
      if (this.liveCameras && this.liveCameras.visible)
        for (const n of this.raycaster.intersectObjects(this.liveCameras.children, !0))
          n.object?.userData?.omnicamType && l.push({
            distance: n.distance,
            type: n.object.userData.omnicamType,
            id: n.object.userData.omnicamId
          });
      if (this.content && this.content.visible)
        for (const n of this.raycaster.intersectObjects(this.content.children, !0)) {
          if (n.object?.userData?.omnicamCaptureGuide || n.object?.userData?.omnicamHelper) continue;
          let a = n.object;
          for (; a && !a.userData?.omnicamId; ) a = a.parent;
          a?.userData?.omnicamId && l.push({
            distance: n.distance,
            type: "object",
            id: a.userData.omnicamId
          });
        }
      return l.length ? (l.sort((n, a) => n.distance - a.distance), { type: l[0].type, id: l[0].id }) : null;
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
    projectWorldToScreen(m, o = null, s = null) {
      if (!this.activeCamera || !Array.isArray(m) || m.length < 3) return null;
      const { w: c, h: l } = L(this), n = o != null && s != null ? o : c, a = o != null && s != null ? s : l, M = new e.Vector3(Number(m[0]) || 0, Number(m[1]) || 0, Number(m[2]) || 0);
      return M.project(this.activeCamera), {
        x: (M.x * 0.5 + 0.5) * n,
        y: (1 - (M.y * 0.5 + 0.5)) * a,
        behind: M.z < -1 || M.z > 1,
        width: n,
        height: a
      };
    },
    pickSubElement(m, o, s, c, l = "vertex") {
      if (!this.activeCamera) return null;
      this.pointer.set(m / Math.max(1, s) * 2 - 1, 1 - o / Math.max(1, c) * 2), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const n = this.raycaster.intersectObjects(this.content.children, !0);
      for (const a of n) {
        let M = a.object, u = a.object;
        for (; M && !M.userData.omnicamId; ) M = M.parent;
        if (!M?.userData.omnicamId || !u.geometry) continue;
        const h = M.userData.omnicamId, t = u.geometry.getAttribute("position");
        if (!t) continue;
        u.updateMatrixWorld(!0);
        const C = u.matrixWorld;
        if (l === "vertex") {
          let y = -1, G = 1 / 0, i = null;
          if (a.face) {
            const p = [a.face.a, a.face.b, a.face.c];
            for (const v of p) {
              const V = new e.Vector3(t.getX(v), t.getY(v), t.getZ(v)).applyMatrix4(C), S = V.distanceTo(a.point);
              S < G && (G = S, y = v, i = [V.x, V.y, V.z]);
            }
          } else
            for (let p = 0; p < t.count; p++) {
              const v = new e.Vector3(t.getX(p), t.getY(p), t.getZ(p)).applyMatrix4(C), V = v.distanceTo(a.point);
              V < G && (G = V, y = p, i = [v.x, v.y, v.z]);
            }
          if (i)
            return {
              type: "vertex",
              mode: "vertex",
              objectId: h,
              index: y,
              point: i
            };
        }
        if (l === "edge" && a.face) {
          const y = new e.Vector3(t.getX(a.face.a), t.getY(a.face.a), t.getZ(a.face.a)).applyMatrix4(C), G = new e.Vector3(t.getX(a.face.b), t.getY(a.face.b), t.getZ(a.face.b)).applyMatrix4(C), i = new e.Vector3(t.getX(a.face.c), t.getY(a.face.c), t.getZ(a.face.c)).applyMatrix4(C), p = (F, U, O) => {
            const Y = new e.Line3(U, O), D = new e.Vector3();
            return Y.closestPointToPoint(F, !0, D), { dist: F.distanceTo(D), point: D, segment: [U, O] };
          }, v = p(a.point, y, G), V = p(a.point, G, i), S = p(a.point, i, y), A = [v, V, S].reduce((F, U) => U.dist < F.dist ? U : F);
          return {
            type: "edge",
            mode: "edge",
            objectId: h,
            point: [A.point.x, A.point.y, A.point.z],
            edge: [
              [A.segment[0].x, A.segment[0].y, A.segment[0].z],
              [A.segment[1].x, A.segment[1].y, A.segment[1].z]
            ]
          };
        }
        if (l === "face" && a.face) {
          const y = new e.Vector3(t.getX(a.face.a), t.getY(a.face.a), t.getZ(a.face.a)).applyMatrix4(C), G = new e.Vector3(t.getX(a.face.b), t.getY(a.face.b), t.getZ(a.face.b)).applyMatrix4(C), i = new e.Vector3(t.getX(a.face.c), t.getY(a.face.c), t.getZ(a.face.c)).applyMatrix4(C), p = new e.Vector3().add(y).add(G).add(i).divideScalar(3), v = a.face.normal.clone().transformDirection(C);
          return {
            type: "face",
            mode: "face",
            objectId: h,
            faceIndex: a.faceIndex,
            point: [p.x, p.y, p.z],
            normal: [v.x, v.y, v.z],
            vertices: [
              [y.x, y.y, y.z],
              [G.x, G.y, G.z],
              [i.x, i.y, i.z]
            ]
          };
        }
      }
      return null;
    },
    intersectScenePoint(m, o, s, c) {
      if (!this.activeCamera) return null;
      this.pointer.set(m / Math.max(1, s) * 2 - 1, 1 - o / Math.max(1, c) * 2), this.raycaster.setFromCamera(this.pointer, this.activeCamera);
      const l = this.raycaster.intersectObjects(this.content.children, !0);
      if (l.length > 0)
        return [l[0].point.x, l[0].point.y, l[0].point.z];
      const n = new e.Plane(new e.Vector3(0, 1, 0), 0), a = new e.Vector3();
      return this.raycaster.ray.intersectPlane(n, a) ? [a.x, a.y, a.z] : null;
    }
  };
}
const Me = ["high", "balanced", "low"], to = 25, Fe = 30, oo = 0.6;
function ze(r = "balanced") {
  return { quality: r, samples: [], downgraded: !1 };
}
function ro(r) {
  const e = Me.indexOf(r);
  return e < 0 || e >= Me.length - 1 ? null : Me[e + 1];
}
function so(r, e) {
  if (!Number.isFinite(e) || e < 0 || (r.samples.push(e), r.samples.length > Fe && r.samples.shift(), r.samples.length < Fe) || r.samples.filter((P) => P > to).length / r.samples.length < oo) return null;
  const w = ro(r.quality);
  return w ? (r.quality = w, r.downgraded = !0, r.samples = [], w) : null;
}
function no(r, e) {
  return r.quality = e, r.samples = [], r.downgraded = !1, r;
}
function ao(r) {
  const { THREE: e, FBXLoader: d, GLTFLoader: w, OBJLoader: P, PLYLoader: f, STLLoader: B, neutral: _, wire: I, checkerMaterial: T, objectMaterial: R, applyModelMaterial: j, disposeObject: W, textureFor: re, cardMesh: te, generatePointField: Z, sampleCamera: E, sampleObjectTransform: ae, hasOutlineMesh: L, SelectionOutlineRenderer: m } = r;
  return {
    render(o, s, c, l, n, a = /* @__PURE__ */ new Map(), M = 0, u = !1, h = "camera", b = "subject", t = null, C = null, y = null, G = "auto") {
      const i = u && Xe(G), p = u && G === "clay" ? !0 : u && (i || G === "motion_proxy" || G === "depth_rich") ? !1 : !u || (o.render_mode || "") === "beauty";
      if (p !== this.studioEnabled) {
        this.studioEnabled = p, $e(e, this.scene, this.renderer, this.studio, p);
        for (const g of this.flatLights || []) g.visible = !p;
      }
      const v = !!o.objects?.some((g) => g.type === "sun_light" && g.enabled !== !1);
      if (this.studio?.key && (this.studio.key.visible = !v && p), this.flatLights?.[1] && (this.flatLights[1].visible = !v && !p), this.disposed) return;
      (this.canvas.width !== l || this.canvas.height !== n) && this.renderer.setSize(l, n, !1);
      const V = (s && s.camera_type === "orthographic") === !0;
      this.renderer.setClearColor(0, 1);
      const S = o.viewport_bg_sequence && o.viewport_bg_sequence.length ? o.viewport_bg_sequence[M % o.viewport_bg_sequence.length] : o.viewport_bg_image || "";
      if (S) {
        this.bgImageUrl = S;
        const g = this.bgTextureCache.get(S);
        if (g)
          this.bgTextureCache.delete(S), this.bgTextureCache.set(S, g), this.bgTexture = g, this.scene.background = g;
        else if (!this.bgTextureLoads.has(S)) {
          const x = this.bgLoadGeneration;
          this.bgTextureLoads.set(S, x), new e.TextureLoader().load(S, (K) => {
            if (this.bgTextureLoads.delete(S), this.disposed || x !== this.bgLoadGeneration) {
              K.dispose();
              return;
            }
            for (K.colorSpace = e.SRGBColorSpace, this.bgTextureCache.set(S, K); this.bgTextureCache.size > 8; ) {
              const Q = [...this.bgTextureCache.keys()].find((de) => de !== this.bgImageUrl);
              if (!Q) break;
              const ee = this.bgTextureCache.get(Q);
              this.bgTextureCache.delete(Q), ee?.dispose?.();
            }
            this.bgImageUrl === S && (this.bgTexture = K, this.scene.background = K), this.invalidate();
          }, void 0, () => {
            this.bgTextureLoads.delete(S);
          });
        }
      } else {
        this.bgImageUrl = "", this.bgLoadGeneration += 1, this.bgTextureLoads.clear();
        for (const x of new Set(this.bgTextureCache.values())) x.dispose();
        this.bgTextureCache.clear(), this.bgTexture = null;
        const g = o.viewport_bg_color && o.viewport_bg_color !== Ve;
        this.scene.background = this.studioEnabled && !g && !V ? this.studio.sky : new e.Color(g ? o.viewport_bg_color : this.studioEnabled && V ? 1447709 : Ve);
      }
      const A = JSON.stringify([
        o.render_mode,
        o.card_fit,
        o.point_density,
        o.point_spread,
        !!o.show_wireframe,
        !!o.show_vertices,
        !!o.backface_culling,
        o.reconstruction_appearance || "neutral",
        !!u,
        G,
        o.objects.map((g) => {
          const { position: x, rotation: z, keyframes: K, size: Q, ...ee } = g;
          return g.type === "card" && (ee.size = Q), ee;
        })
      ]), F = [...c.entries()].map(([g, x]) => `${g}:${x?.src || ""}`).join("|"), U = [...a.entries()].map(([g, x]) => `${g}:${x}`).join("|");
      (A !== this.sceneKey || F !== this.mediaSignature || U !== this.modelSignature) && (this.sceneKey = A, this.mediaSignature = F, this.modelSignature = U, this.rebuild(o, c, a, u, G));
      const O = Math.max(1, o.fps || 24), Y = /* @__PURE__ */ new Map();
      for (const g of o.objects)
        g.character?.motion && this.models.has(g.id) && Y.set(g.id, g.character.motion);
      for (const [g, x] of this.models) {
        if (!x.mixer || !(x.duration > 0)) continue;
        const z = Y.get(g);
        z ? this.poseMotion(g, z, M, O) : (x.motion && (x.motion = null, this.selectAnimation(g, x.selectedClip)), x.mixer.setTime(M / O % x.duration));
      }
      for (const g of o.objects) {
        const x = this.objectNodes.get(g.id);
        if (!x) continue;
        const z = g.keyframes?.length ? ae(g, M) : g;
        x.position.fromArray(z.position || [0, 0, 0]), x.rotation.set(...(z.rotation || [0, 0, 0]).map(e.MathUtils.degToRad)), g.type !== "card" && g.type !== "null" && x.scale.fromArray(z.size || [1, 1, 1]), g.type === "null" && (x.visible = u ? !0 : o.show_helper_axes !== !1);
      }
      this.path.visible = !u;
      const D = o.show_grid !== !1 && o.render_mode !== "point_field", k = G === "depth_rich" || !!o.playblast_grid;
      this.gridGroup.visible = u ? k && !i : D;
      const N = o.view_mode || "camera", H = Array.isArray(y) ? [...y].sort((g, x) => g - x).join(",") : "", q = `${N}:${h}:${C ?? ""}:${H}:${o.__omnicamRevision ?? JSON.stringify([
        o.active_camera_id,
        (o.cameras || []).map((g) => [g.id, g.keyframes?.length, g.keyframes?.map((x) => [x.frame, x.camera?.position, x.camera?.target, x.interpolation, x.tangents])]),
        (o.objects || []).map((g) => [g.id, g.keyframes?.length, g.keyframes?.map((x) => [x.frame, x.transform?.position])])
      ])}`;
      if (q !== this.pathKey && (this.pathKey = q, this.rebuildPath(o, h, C, N, y)), this.updateLiveCameras(o, M, u, N, h, C), this.liveCameras.visible = !u, !u) {
        const g = o.show_camera_paths !== !1, x = o.show_camera_gizmos !== !1, z = o.show_look_at !== !1;
        for (const K of [this.path, this.liveCameras])
          K.traverse((Q) => {
            const ee = Q.userData.omnicamWidget;
            ee === "path" ? Q.visible = g : ee === "gizmo" ? Q.visible = x : ee === "lookat" && (Q.visible = z);
          });
      }
      const J = l / Math.max(1, n), X = this.configureCamera(s, J);
      if (this.activeCamera = X, u ? this.selectionGroup.visible = !1 : (this.updateSelection(o, h, b, t, `${o.__omnicamRevision ?? "legacy"}:${M}`, V), this.selectionGroup.visible = !0), this.studioEnabled && this.contentShadowKey !== this.sceneKey) {
        this.contentShadowKey = this.sceneKey;
        const g = new e.Box3();
        this.content.traverse((z) => {
          if (!z.isMesh || z.userData.omnicamCaptureGuide) return;
          z.castShadow = !0, z.receiveShadow = !0, z.updateWorldMatrix(!0, !1);
          const K = new e.Box3().setFromObject(z);
          !K.isEmpty() && Number.isFinite(K.min.x) && g.union(K);
        });
        const x = this.studio?.key;
        if (x) {
          const z = g.isEmpty() ? new e.Vector3() : g.getCenter(new e.Vector3()), K = g.isEmpty() ? new e.Vector3(12, 12, 12) : g.getSize(new e.Vector3()), Q = Math.max(1, 0.5 * Math.max(K.x, K.y, K.z) * Math.SQRT2), ee = Q * 1.15 + 0.5, de = new e.Vector3(4.5, 7.5, 3.5).normalize(), ie = Math.max(12, Q * 4);
          x.position.copy(z).addScaledVector(de, ie), x.target.position.copy(z), x.target.updateMatrixWorld(!0);
          const se = x.shadow.camera;
          se.left = -ee, se.right = ee, se.top = ee, se.bottom = -ee, se.near = Math.max(0.1, ie - Q - 1), se.far = ie + Q + 1, se.updateProjectionMatrix(), x.shadow.map?.dispose(), x.shadow.map = null;
        }
      }
      this.content.visible = !0, this.path.traverse((g) => {
        g.userData.omnicamBillboard && g.quaternion.copy(X.quaternion);
      }), this.renderer.setScissorTest(!1), this.renderer.setViewport(0, 0, l, n);
      const $ = performance.now();
      let oe = !1;
      if (!u && !V && h === "object" && (b || o.__selectedObjectIds?.length) && !t) {
        const g = o.__selectedObjectIds?.length ? o.__selectedObjectIds : b ? [b] : [], x = [];
        for (const z of g) {
          const K = this.objectNodes.get(z);
          K && L(K) && x.push(K);
        }
        x.length && (this.outlineRenderer || (this.outlineRenderer = new m(this.renderer, this.scene, void 0, X)), this.outlineRenderer.render(X, l, n, x), oe = !0);
      }
      if (i ? (this.controlPass ||= new Ae(e), this.measuringDepth && this.controlPass.measure(this.renderer, this.scene, X, J), this.controlPass.render(this.renderer, this.scene, X, G)) : oe || this.renderer.render(this.scene, X), !u && this.adaptiveQuality !== !1) {
        this.qualityMonitor ||= ze(this.studio?.quality);
        const g = so(this.qualityMonitor, performance.now() - $);
        g && (Se(this.studio, this.renderer, g), this.onQualityDowngrade?.(g));
      }
    },
    beginDepthRange() {
      this.controlPass ||= new Ae(e), this.controlPass.range = null, this.measuringDepth = !0;
    },
    endDepthRange() {
      this.measuringDepth = !1;
    },
    setViewportQuality(o) {
      Se(this.studio, this.renderer, o), this.qualityMonitor = no(this.qualityMonitor || ze(o), o);
    },
    // Supersample multiple the host blit renders the interactive viewport at
    // before scaling it back down -- the cheapest edge antialiasing there is.
    // 1 while the studio look is off (a neutral capture), and 1 at "low" so a
    // struggling GPU is never asked to draw more pixels.
    supersampleFactor() {
      return this.studioEnabled && Pt(this.studio?.quality).renderScale || 1;
    },
    dispose() {
      if (!this.disposed) {
        this.disposed = !0, this.bgLoadGeneration += 1, this.bgTextureLoads.clear(), W(this.content), W(this.gridGroup), W(this.path), W(this.liveCameras), W(this.selectionGroup);
        for (const o of new Set(this.bgTextureCache.values())) o.dispose();
        this.bgTextureCache.clear(), this.bgTexture = null;
        for (const o of this.models.values()) W(o.scene, !0);
        this.models.clear(), this.modelLoads.clear(), this.studio?.dispose(), this.controlPass?.dispose(), this.outlineRenderer?.dispose(), this.renderer.dispose(), this.renderer.forceContextLoss(), this.canvas.width = 1, this.canvas.height = 1;
      }
    }
  };
}
const io = {
  EffectComposer: et,
  OutlinePass: Ee,
  OutputPass: Je,
  RenderPass: He,
  Vector2: je
};
function co(r) {
  let e = !1;
  return r?.traverse?.((d) => {
    e || d.visible === !1 || !d.isMesh || d.userData?.omnicamHelper || d.userData?.omnicamCaptureGuide || (e = !!(d.geometry && d.material));
  }), e;
}
class lo {
  constructor(e, d, w = io, P = null) {
    const { EffectComposer: f, RenderPass: B, OutlinePass: _, OutputPass: I, Vector2: T } = w;
    this.disposed = !1, this.width = 0, this.height = 0, this.composer = new f(e), this.renderPass = new B(d, P), this.outlinePass = new _(new T(1, 1), d, P, []), this.outlinePass.visibleEdgeColor.set(9133302), this.outlinePass.hiddenEdgeColor.set(3223169), this.outlinePass.edgeGlow = 0, this.outlinePass.edgeStrength = 4, this.outlinePass.edgeThickness = 1, this.outputPass = new I(), this.composer.addPass(this.renderPass), this.composer.addPass(this.outlinePass), this.composer.addPass(this.outputPass);
  }
  render(e, d, w, P) {
    this.disposed || ((d !== this.width || w !== this.height) && (this.width = d, this.height = w, this.composer.setSize(d, w)), this.renderPass.camera = e, this.outlinePass.renderCamera = e, this.outlinePass.selectedObjects = [...P], this.composer.render(0));
  }
  dispose() {
    this.disposed || (this.disposed = !0, this.renderPass.dispose?.(), this.outlinePass.dispose?.(), this.outputPass.dispose?.(), this.composer.dispose());
  }
}
const We = { low: Nt, balanced: It, high: jt }, he = new Be({ color: 10265519, roughness: 0.48, metalness: 0.06, side: ne }), Qe = new Be({ color: 2237998, roughness: 0.95, metalness: 0, side: ne }), Le = new be({ color: 11449792, wireframe: !0, side: ne });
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
  ]), d = new ft(e, 2, 2, pt);
  return d.wrapS = d.wrapT = wt, d.repeat.set(8, 8), d.colorSpace = Ce, d.needsUpdate = !0, new Be({ map: d, roughness: 0.85, metalness: 0, side: r ? _e : ne });
}
function uo(r, e, d = !1) {
  const w = e === "wireframe" ? "wireframe" : r.material_mode || "textured", P = d ? _e : ne;
  if (w === "wireframe") {
    const B = Le.clone();
    return B.side = P, r.color && (B.color = new le(r.color)), B;
  }
  if (w === "checker") return Pe(d);
  if (w === "matte") {
    const B = Qe.clone();
    return B.side = P, r.color && (B.color = new le(r.color)), B;
  }
  const f = he.clone();
  return f.side = P, r.color && (f.color = new le(r.color)), f;
}
function mo(r, e, d = null, w = !1) {
  const P = w ? _e : ne;
  r.traverse((f) => {
    if (f.isMesh) {
      if (f.userData.omnicamOriginalMaterial || (f.userData.omnicamOriginalMaterial = f.material), f.userData.omnicamOverrideMaterial) {
        const B = Array.isArray(f.material) ? f.material : [f.material];
        for (const _ of B)
          _?.map?.dispose?.(), _?.dispose?.();
        f.userData.omnicamOverrideMaterial = !1;
      }
      if (e === "textured" || e === "wireframe_texture") {
        f.material = f.userData.omnicamOriginalMaterial;
        const B = Array.isArray(f.material) ? f.material : [f.material];
        for (const _ of B)
          _ && (_.side = P);
      } else if (e === "checker")
        f.material = Pe(w), f.userData.omnicamOverrideMaterial = !0;
      else if (e === "wireframe") {
        const B = Le.clone();
        B.side = P, d?.color && (B.color = new le(d.color)), f.material = B, f.userData.omnicamOverrideMaterial = !0;
      } else if (e === "matte") {
        const B = Qe.clone();
        B.side = P, d?.color && (B.color = new le(d.color)), f.material = B, f.userData.omnicamOverrideMaterial = !0;
      } else {
        const B = he.clone();
        B.side = P, d?.color && (B.color = new le(d.color)), f.material = B, f.userData.omnicamOverrideMaterial = !0;
      }
    }
  });
}
function ve(r, e = !1) {
  r.traverse((d) => {
    if (d.userData.omnicamModelResource && !e) return;
    d.geometry?.dispose?.();
    const w = Array.isArray(d.material) ? d.material : [d.material];
    for (const P of w)
      P?.map?.userData?.omnicamSharedResource || P?.map?.dispose?.(), P?.dispose?.();
  });
}
function Ze(r) {
  if (!r) return null;
  const e = r instanceof HTMLVideoElement ? new gt(r) : new yt(r);
  return e.colorSpace = Ce, e.needsUpdate = !0, e;
}
function ho(r, e, d) {
  e && At(r, e);
  const [w, P] = r.size || [2, 3], f = new ce(), B = new we(new De(w, P), new be({ color: 1448482, side: ne, transparent: !0, opacity: 0.85 }));
  B.frustumCulled = !1, f.add(B);
  let _ = e ? Ze(e) : null;
  if (!_ && (r.id === "subject" || !r.asset) && (_ = Vt(me)), !_) return f;
  const T = e?.videoWidth || e?.naturalWidth || e?.width || w, R = e?.videoHeight || e?.naturalHeight || e?.height || P, j = T / Math.max(1, R), W = w / Math.max(0.01, P);
  let re = w, te = P;
  d === "contain" ? j > W ? te = w / j : re = P * j : d === "cover" && (j > W ? (_.repeat.x = W / j, _.offset.x = (1 - _.repeat.x) * 0.5) : (_.repeat.y = j / W, _.offset.y = (1 - _.repeat.y) * 0.5));
  const Z = new we(
    new De(re, te),
    new be({
      color: 16777215,
      map: _,
      side: ne,
      transparent: !0,
      alphaTest: 0.01,
      depthWrite: !0
    })
  );
  return Z.frustumCulled = !1, Z.position.z = 2e-3, f.add(Z), f.frustumCulled = !1, f;
}
class fo {
  constructor(e = () => {
  }, d = () => {
  }) {
    this.canvas = document.createElement("canvas"), this.renderer = new tt({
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
    }), this.renderer.setPixelRatio(1), this.renderer.outputColorSpace = Ce, this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = ot, this.scene = new rt(), this.scene.background = new le(1184274), this.scene.add(new st(16777215, 3159099, 2.2));
    const w = new nt(16777215, 2.4);
    w.position.set(5, 8, 4), this.scene.add(w), this.flatLights = [this.scene.children.at(-2), w], this.studio = Gt(me, this.renderer, St), this.scene.add(this.studio.group), this.studioEnabled = !0, $e(me, this.scene, this.renderer, this.studio, !0), this.content = new ce(), this.scene.add(this.content), this.gridGroup = Ht(me), this.gridGroup.userData.omnicamPersistent = !0, this.content.add(this.gridGroup), this.path = new ce(), this.scene.add(this.path), this.liveCameras = new ce(), this.scene.add(this.liveCameras), this.selectionGroup = new ce(), this.scene.add(this.selectionGroup), this.selectionKey = "", this.perspective = new at(35, 16 / 9, 0.01, 1e4), this.orthographic = new it(-5, 5, 2.8125, -2.8125, 0.01, 1e4), this.sceneKey = "", this.mediaSignature = "", this.bgImageUrl = "", this.bgTexture = null, this.bgTextureCache = /* @__PURE__ */ new Map(), this.bgTextureLoads = /* @__PURE__ */ new Map(), this.bgLoadGeneration = 0, this.disposed = !1, this.invalidate = e, this.onModelLoaded = d, this.modelUrls = /* @__PURE__ */ new Map(), this.models = /* @__PURE__ */ new Map(), this.modelLoads = /* @__PURE__ */ new Map(), this.objectNodes = /* @__PURE__ */ new Map(), this.raycaster = new ct(), this.pointer = new je(), this.activeCamera = this.perspective;
  }
  async loadModel(e, d, w = "glb") {
    const P = `${w}:${d}`;
    if (!(!d || this.modelLoads.get(e) === P)) {
      this.modelLoads.set(e, P);
      try {
        let f, B = [];
        if (w === "obj") f = await new Ie().loadAsync(d);
        else if (w === "fbx")
          f = await new Ne().loadAsync(d), B = f.animations || [];
        else if (w === "stl") f = new we(await new Ue().loadAsync(d), he.clone());
        else if (w === "ply") {
          const s = await new Re().loadAsync(d);
          s.index ? (s.getAttribute("normal") || s.computeVertexNormals(), f = new we(s, he.clone())) : f = new lt(s, new dt({ color: 11449792, size: 0.025 }));
        } else {
          const s = await new qe().loadAsync(d);
          f = s.scene, B = s.animations || [];
        }
        if (this.disposed || this.modelLoads.get(e) !== P) {
          ve(f, !0);
          return;
        }
        const _ = this.models.get(e);
        _ && ve(_.scene, !0), f.traverse((s) => {
          if (s.userData.omnicamModelResource = !0, s.frustumCulled = !1, s.isMesh && (s.frustumCulled = !1, s.material)) {
            const c = Array.isArray(s.material) ? s.material : [s.material];
            for (const l of c)
              l.side = ne;
          }
          s.isPoints && (s.frustumCulled = !1), s.isSkinnedMesh && (s.frustumCulled = !1, s.computeBoundingBox?.(), s.computeBoundingSphere?.());
        });
        let I = 0, T = 0, R = 0, j = 0;
        f.traverse((s) => {
          s.isMesh && (I += 1, j += s.geometry?.getAttribute?.("position")?.count || 0), s.isPoints && (T += 1), s.isBone && (R += 1);
        });
        const W = new ce();
        if (W.frustumCulled = !1, W.add(f), !I && !T && R) {
          const s = new ut(f);
          s.material.depthTest = !1, s.material.opacity = 0.9, s.material.transparent = !0, s.renderOrder = 10, s.userData.omnicamModelResource = !0, W.add(s);
        }
        W.updateMatrixWorld(!0);
        const re = new mt().setFromObject(W), te = re.getSize(new Ge()), Z = Math.max(te.x, te.y, te.z), E = Number.isFinite(Z) && Z > 1e-6 ? 2.5 / Z : 1, ae = re.getCenter(new Ge());
        W.scale.setScalar(E), W.position.set(-ae.x * E, -re.min.y * E, -ae.z * E);
        const L = new ce();
        L.frustumCulled = !1, L.add(W);
        const m = B.length ? new ht(f) : null;
        m && m.clipAction(B[0]).play();
        const o = { url: d, format: w, scene: L, mixer: m, clips: B, selectedClip: 0, duration: B[0]?.duration || 0, meshes: I, points: T, bones: R, vertices: j, animations: B.length, normalizationScale: E };
        this.models.set(e, o), this.onModelLoaded({ id: e, format: w, meshes: I, points: T, bones: R, vertices: j, animations: B.length, animationNames: B.map((s, c) => s.name || `Clip ${c + 1}`), duration: o.duration, normalizationScale: E }), this.sceneKey = "", this.invalidate();
      } catch (f) {
        this.modelLoads.get(e) === P && this.modelLoads.delete(e), console.warn(`OmniCam could not load ${w.toUpperCase()} ${e}`, f);
        const B = f?.message?.includes("FBX version not supported") || f?.message?.includes("6100") || f?.message?.includes("6000"), _ = B ? "FBX Version 6.1 (Legacy) non supportée — Exportez en FBX 2014+ (7.4) ou GLB" : f?.message || "Erreur de format 3D";
        this.onModelLoaded({ id: e, format: w, error: _, isLegacyFBX: B });
      }
    }
  }
}
const fe = { THREE: me, FBXLoader: Ne, GLTFLoader: qe, OBJLoader: Ie, PLYLoader: Re, STLLoader: Ue, neutral: he, wire: Le, checkerMaterial: Pe, objectMaterial: uo, applyModelMaterial: mo, disposeObject: ve, textureFor: Ze, cardMesh: ho, generatePointField: Ct, sampleCamera: Bt, sampleObjectTransform: _t, hasOutlineMesh: co, SelectionOutlineRenderer: lo };
Object.assign(
  fo.prototype,
  Jt(fe),
  Et(fe),
  eo(fe),
  ao(fe)
);
async function po(r, e) {
  if (!globalThis.VideoEncoder || !globalThis.VideoFrame) return null;
  for (const d of ["vp9", "vp8"])
    try {
      if (await pe(Ut(d, { width: r, height: e }), 5e3, `Checking ${d} support`)) return d;
    } catch {
    }
  return null;
}
function pe(r, e, d) {
  let w;
  return Promise.race([
    r,
    new Promise((P, f) => {
      w = setTimeout(() => f(new Error(`${d} timed out`)), e);
    })
  ]).finally(() => clearTimeout(w));
}
async function Co(r, e, d, w, P, f = "balanced") {
  const B = await po(r.width, r.height);
  if (!B) throw new Error("No supported WebCodecs WebM encoder");
  const _ = new Tt({ format: new zt(), target: new Ft() }), I = new Wt(r, { codec: B, quality: We[f] || We.balanced, keyFrameInterval: 1 });
  _.addVideoTrack(I, { frameRate: d }), await pe(_.start(), 1e4, "Starting deterministic encoder");
  try {
    const T = 1 / d;
    for (let R = 0; R < e; R++) {
      if (P?.aborted) throw new DOMException("Playblast cancelled", "AbortError");
      await w(R), await pe(I.add(R * T, T, { keyFrame: R % d === 0 }), 1e4, `Encoding frame ${R + 1}`);
    }
    await pe(_.finalize(), 2e4, "Finalizing deterministic playblast");
  } catch (T) {
    throw _.state !== "finalized" && await _.cancel().catch(() => {
    }), T;
  }
  return Dt(new Blob([_.target.buffer], { type: await _.getMimeType() }), {
    encoder: "webcodecs",
    requestedFrames: e,
    expectedDurationMs: e / d * 1e3,
    recordedDurationMs: e / d * 1e3,
    driftMs: 0,
    fps: d,
    width: r.width,
    height: r.height
  });
}
export {
  fo as OmniWebGLViewport,
  Co as encodeDeterministicPlayblast,
  po as supportsDeterministicEncoding
};
