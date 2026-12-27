// Depth, contour and normal passes: the model videos that record a ControlNet
// style control signal instead of a shaded layout.
//
// Depth is inverse depth, near = white, the convention MiDaS / Depth Anything
// maps use. Its range is measured once for the whole shot: normalising each
// frame on its own would make the greys pump as the camera moves.

import { EdgePass } from "./edge-pass.js";

export const CONTROL_PASS_STYLES = Object.freeze(["depth_map", "edges", "normal_map"]);

export function isControlPass(style) {
  return CONTROL_PASS_STYLES.includes(style);
}

const PROBE_WIDTH = 160;
const RANGE_SAMPLES = 24;

const VERTEX = `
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
}`;

const FRAGMENT = `
uniform float near;
uniform float far;
uniform bool raw;
varying float vDepth;
void main() {
  if (raw) { gl_FragColor = vec4(vDepth, 0.0, 0.0, 1.0); return; }
  float value = far - near < 1e-4 ? 1.0 : (1.0 / vDepth - 1.0 / far) / (1.0 / near - 1.0 / far);
  gl_FragColor = vec4(vec3(clamp(value, 0.0, 1.0)), 1.0);
}`;

/** Smallest and largest depth in a probe readback; the background is 0. */
export function probeRange(pixels, range = null) {
  let near = range?.near ?? Infinity;
  let far = range?.far ?? 0;
  for (let index = 0; index < pixels.length; index += 4) {
    const depth = pixels[index];
    if (depth <= 0) continue;
    if (depth < near) near = depth;
    if (depth > far) far = depth;
  }
  return far > 0 ? { near, far } : range;
}

export function rangeSampleFrames(durationFrames) {
  const last = Math.max(0, Math.round(durationFrames) - 1);
  const count = Math.min(RANGE_SAMPLES, last + 1);
  return [...new Set(Array.from({ length: count }, (_, i) => Math.round((i * last) / Math.max(1, count - 1))))];
}

export class ControlPass {
  constructor(THREE) {
    this.THREE = THREE;
    this.depth = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: { near: { value: 0.1 }, far: { value: 100 }, raw: { value: false } },
      side: THREE.DoubleSide,
    });
    this.normal = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });
    this.edges = new EdgePass(THREE);
    this.black = new THREE.Color(0x000000);
    this.range = null;
  }

  /** Runs `draw` with every surface using `material`, without lines or helpers. */
  withMaterial(scene, material, draw, backdrop = this.black) {
    const hidden = [];
    scene.traverse((object) => {
      const unshaded = object.isLine || object.isSprite || (object.isPoints && material !== this.depth);
      if (object.visible && (unshaded || object.userData.omnicamHelper)) hidden.push(object);
    });
    for (const object of hidden) object.visible = false;
    const { background, overrideMaterial } = scene;
    scene.background = backdrop;
    scene.overrideMaterial = material;
    try {
      draw();
    } finally {
      scene.background = background;
      scene.overrideMaterial = overrideMaterial;
      for (const object of hidden) object.visible = true;
    }
  }

  measure(renderer, scene, camera, aspect) {
    const { THREE } = this;
    const width = PROBE_WIDTH;
    const height = Math.max(1, Math.round(width / aspect));
    const target = new THREE.WebGLRenderTarget(width, height, { type: THREE.FloatType });
    const pixels = new Float32Array(width * height * 4);
    this.depth.uniforms.raw.value = true;
    try {
      this.withMaterial(scene, this.depth, () => {
        renderer.setRenderTarget(target);
        renderer.render(scene, camera);
        renderer.readRenderTargetPixels(target, 0, 0, width, height, pixels);
      });
    } finally {
      this.depth.uniforms.raw.value = false;
      renderer.setRenderTarget(null);
      target.dispose();
    }
    this.range = probeRange(pixels, this.range);
  }

  render(renderer, scene, camera, style, width, height) {
    if (style === "edges") {
      this.edges.render(renderer, camera, width, height, () => {
        // No backdrop: an empty pixel must stay empty, a black one would be a surface.
        this.withMaterial(scene, this.edges.surface, () => renderer.render(scene, camera), null);
      });
      return;
    }
    if (style === "depth_map") {
      this.depth.uniforms.near.value = this.range?.near ?? camera.near;
      this.depth.uniforms.far.value = this.range?.far ?? camera.far;
    }
    this.withMaterial(scene, style === "depth_map" ? this.depth : this.normal, () => renderer.render(scene, camera));
  }

  dispose() {
    this.depth.dispose();
    this.normal.dispose();
    this.edges.dispose();
  }
}

/**
 * Measures the shot's depth range before a depth pass is recorded. Called with
 * `ui.recording` or `ui.modelPreview` already set, so each frame renders exactly as it will record.
 */
export async function prepareControlPass(ui, waitForMedia) {
  const style = ui.state.guide_capture_style;
  if (!isControlPass(style)) return;
  if (!ui.webgl) throw new Error("this model video needs WebGL");
  if (style !== "depth_map") return;
  ui.webgl.beginDepthRange();
  try {
    for (const frame of rangeSampleFrames(ui.state.duration_frames)) {
      ui.setFrame(frame, true);
      await waitForMedia(ui);
    }
  } finally {
    ui.webgl.endDepthRange();
  }
}
