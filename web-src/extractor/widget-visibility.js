// Which Extractor widgets the node still shows next to its panel.
//
// The panel already edits most of the schema, and a mode only reads part of
// the rest, so the node shows just the settings that have no panel control and
// that the current mode uses. A hidden widget keeps its place and its value in
// the saved workflow.

import { CAMERA_TRACK_REFINE_WIDGETS } from "./queue/widget-sync.js";
import { RECON_PANEL_FIELDS, RECON_WIDGET_NAMES } from "./reconstruction/settings-sync.js";

const CAMERA_TRACK_WIDGETS = [
  "method",
  "lens_mode",
  "fov_degrees",
  "focal_length_mm",
  "sensor_width_mm",
  "max_dimension",
  "frame_step",
];
const PANEL_WIDGETS = new Set([
  "extract_mode",
  ...CAMERA_TRACK_REFINE_WIDGETS,
  ...RECON_PANEL_FIELDS.map((field) => field.widget),
]);
const MANAGED_WIDGETS = new Set([...PANEL_WIDGETS, ...CAMERA_TRACK_WIDGETS, ...RECON_WIDGET_NAMES]);

//: Widgets whose value alone decides which other widgets apply.
const DRIVERS = ["extract_mode", "lens_mode", "recon_mode", "recon_blockout_assets"];

function appliesTo(name, value) {
  if (PANEL_WIDGETS.has(name)) return false;
  const reconstruct = value("extract_mode") === "scene_reconstruct";
  if (CAMERA_TRACK_WIDGETS.includes(name)) {
    if (reconstruct) return false;
    if (name === "fov_degrees") return value("lens_mode") === "fov";
    if (name === "focal_length_mm" || name === "sensor_width_mm") return value("lens_mode") === "focal_mm";
    return true;
  }
  if (!reconstruct) return false;
  if (name === "recon_sam3_threshold") return value("recon_mode") !== "depth_mesh";
  if (name.startsWith("recon_scan_")) return value("recon_mode") === "scan";
  if (name === "recon_asset_library_path") return value("recon_blockout_assets") !== "off";
  return true;
}

function isLinked(node, name) {
  return (node.inputs || []).some((input) => input.link != null && (input.widget?.name || input.name) === name);
}

/** Show or hide every managed widget; returns true when at least one changed. */
export function syncWidgetVisibility(node) {
  const value = (name) => node.widgets?.find((widget) => widget.name === name)?.value;
  let changed = false;
  for (const widget of node.widgets || []) {
    if (!MANAGED_WIDGETS.has(widget.name)) continue;
    const hidden = !appliesTo(widget.name, value) && !isLinked(node, widget.name);
    if (Boolean(widget.hidden) === hidden) continue;
    widget.hidden = hidden;
    widget.options = { ...(widget.options || {}), hidden };
    changed = true;
  }
  if (changed) node.setDirtyCanvas?.(true, true);
  return changed;
}

/** Keep the visibility in step with the widgets that decide it. */
export function bindWidgetVisibility(node) {
  for (const name of DRIVERS) {
    const widget = node.widgets?.find((item) => item.name === name);
    if (!widget) continue;
    const callback = widget.callback;
    widget.callback = function (...args) {
      const result = callback?.apply(this, args);
      syncWidgetVisibility(node);
      return result;
    };
  }
  syncWidgetVisibility(node);
}
