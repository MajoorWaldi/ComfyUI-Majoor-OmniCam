// Contour pass: white lines on black, the picture canny-style control models
// were trained on, drawn from the geometry so no texture or shadow adds lines.
//
// A line appears where the surface turns (normals) or where one surface stops
// in front of another. The second test uses inverse depth, which is linear in
// screen space over a plane: a floor seen at a grazing angle stays clean.

const VERTEX = `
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
}`;

const SURFACE_FRAGMENT = `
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
}`;

const EDGE_FRAGMENT = `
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
}`;

// Above this the surface buffer keeps the output size instead of doubling it.
const MAX_SUPERSAMPLED_WIDTH = 1920;

export class EdgePass {
  constructor(THREE) {
    this.THREE = THREE;
    this.surface = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: SURFACE_FRAGMENT,
      uniforms: { perspective: { value: true } },
      side: THREE.DoubleSide,
    });
    this.edge = new THREE.ShaderMaterial({
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      fragmentShader: EDGE_FRAGMENT,
      uniforms: { surface: { value: null }, texel: { value: new THREE.Vector2() }, radius: { value: 1 } },
      depthTest: false,
      depthWrite: false,
    });
    this.scene = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.edge);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.target = null;
  }

  /** `drawScene` renders the scene with this pass's surface material. */
  render(renderer, camera, width, height, drawScene) {
    const { THREE } = this;
    const scale = width > MAX_SUPERSAMPLED_WIDTH ? 1 : 2;
    this.target ||= new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
    });
    this.target.setSize(width * scale, height * scale);
    this.surface.uniforms.perspective.value = Boolean(camera.isPerspectiveCamera);
    const clearAlpha = renderer.getClearAlpha();
    renderer.setClearAlpha(0);
    renderer.setRenderTarget(this.target);
    try {
      drawScene();
    } finally {
      renderer.setRenderTarget(null);
      renderer.setClearAlpha(clearAlpha);
    }
    this.edge.uniforms.surface.value = this.target.texture;
    this.edge.uniforms.texel.value.set(1 / (width * scale), 1 / (height * scale));
    this.edge.uniforms.radius.value = Math.max(1, (height * scale) / 1080);
    renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.target?.dispose();
    this.surface.dispose();
    this.edge.dispose();
    this.quad.geometry.dispose();
  }
}
