// Two independent choices. The view is how the artist works and never reaches a
// recorded pixel; the model video is what a playblast shows and never follows
// the view.

import { motionFingerprint } from "../shared/motion-fingerprint.js";

export const VIEWS = Object.freeze(["solid", "textured", "wireframe", "lit"]);
export const MODEL_VIDEOS = Object.freeze(["clay", "depth_map", "edges", "beauty_reference", "normal_map"]);

const OLD_VIEWS = {
  omni_ref: "lit", card_grid: "lit", grid: "lit", point_field: "lit", beauty: "lit",
  graybox: "solid", wireframe_texture: "textured",
};

export function viewName(value) {
  return VIEWS.includes(value) ? value : OLD_VIEWS[value] || "solid";
}

export function modelVideoName(value) {
  return MODEL_VIDEOS.includes(value) ? value : "clay";
}

/** Whether the canvas shows model video pixels: a recording, or its preview. */
export function showsModelVideo(ui) {
  return Boolean(ui.recording || ui.modelPreview);
}

/** Converts the display choices of a state saved before the two were separated. */
export function migrateDisplay(out, saved) {
  const { render_mode: view, guide_capture_style: video } = saved || {};
  const old = "playblast_grid" in (saved || {}) || view in OLD_VIEWS || (video !== undefined && !MODEL_VIDEOS.includes(video));
  if (view === "wireframe_texture") out.show_wireframe = true;
  if (video === "depth_rich") out.guide_depth_cues = true;
  // "auto" recorded the view, and "beauty" was the one view recorded lit.
  if (view === "beauty" && (video === undefined || video === "auto")) out.guide_capture_style = "beauty_reference";
  out.render_mode = viewName(out.render_mode);
  out.guide_capture_style = modelVideoName(out.guide_capture_style);
  out.guide_depth_cues = Boolean(out.guide_depth_cues);
  delete out.playblast_grid;
  delete out.proxy_preset;
  return old;
}

/** A recording that matched its scene before the conversion still matches it after. */
export function keepPlayblastFresh(out) {
  const { playblast, motion_scene_fingerprint_live: live } = out.metadata || {};
  if (!live || playblast?.motion_scene_fingerprint !== live) return;
  const fingerprint = motionFingerprint(out);
  out.metadata = {
    ...out.metadata,
    motion_scene_fingerprint_live: fingerprint,
    playblast: { ...playblast, motion_scene_fingerprint: fingerprint },
  };
}
