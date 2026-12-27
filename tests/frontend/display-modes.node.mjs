import test from "node:test";
import assert from "node:assert/strict";
import { sanitizeState } from "../../web-src/director/core.js";
import { MODEL_VIDEOS, showsModelVideo } from "../../web-src/director/display-modes.js";
import { motionFingerprint } from "../../web-src/shared/motion-fingerprint.js";

const display = (saved) => {
  const { render_mode, guide_capture_style, guide_depth_cues, show_wireframe } = sanitizeState(saved);
  return { view: render_mode, video: guide_capture_style, cues: guide_depth_cues, wireframe: Boolean(show_wireframe) };
};

test("a new scene works in Solid and records the grey layout", () => {
  assert.deepEqual(display({}), { view: "solid", video: "clay", cues: false, wireframe: false });
});

test("every old view opens as one of the four", () => {
  const views = { omni_ref: "lit", card_grid: "lit", grid: "lit", point_field: "lit", graybox: "solid", textured: "textured", wireframe: "wireframe" };
  for (const [old, view] of Object.entries(views)) {
    assert.deepEqual(display({ render_mode: old, guide_capture_style: "auto" }), { view, video: "clay", cues: false, wireframe: false }, old);
  }
  assert.equal(display({ render_mode: "wireframe_texture" }).wireframe, true);
});

test("Beauty recorded a lit render and still does, unless a video was chosen", () => {
  assert.equal(display({ render_mode: "beauty", guide_capture_style: "auto" }).video, "beauty_reference");
  assert.equal(display({ render_mode: "beauty", guide_capture_style: "clay" }).video, "clay");
});

test("old videos convert, and Depth Rich keeps its cues", () => {
  assert.equal(display({ guide_capture_style: "motion_proxy" }).video, "clay");
  assert.deepEqual(display({ guide_capture_style: "depth_rich" }), { view: "solid", video: "clay", cues: true, wireframe: false });
  for (const video of MODEL_VIDEOS) assert.equal(display({ guide_capture_style: video }).video, video);
});

test("the options that no longer exist are not written back", () => {
  const state = sanitizeState({ render_mode: "omni_ref", playblast_grid: true, proxy_preset: "debug_motion" });
  assert.equal("playblast_grid" in state, false);
  assert.equal("proxy_preset" in state, false);
});

test("converting a scene does not make its playblast stale, and a stale one stays stale", () => {
  const metadata = (live) => ({ motion_scene_fingerprint_live: live, playblast: { motion_scene_fingerprint: "old" } });
  const fresh = sanitizeState({ render_mode: "omni_ref", guide_capture_style: "auto", metadata: metadata("old") });
  assert.equal(fresh.metadata.playblast.motion_scene_fingerprint, motionFingerprint(fresh));
  assert.equal(fresh.metadata.motion_scene_fingerprint_live, motionFingerprint(fresh));
  const stale = sanitizeState({ render_mode: "omni_ref", metadata: metadata("edited") });
  assert.equal(stale.metadata.playblast.motion_scene_fingerprint, "old");
});

test("a recording and its preview both show the model video", () => {
  assert.equal(showsModelVideo({}), false);
  assert.equal(showsModelVideo({ recording: true }), true);
  assert.equal(showsModelVideo({ modelPreview: true }), true);
});
