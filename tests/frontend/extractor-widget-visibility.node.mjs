import assert from "node:assert/strict";
import test from "node:test";
import { bindWidgetVisibility, syncWidgetVisibility } from "../../web-src/extractor/widget-visibility.js";

const DEFAULTS = {
  extract_mode: "camera_track", method: "auto", lens_mode: "auto", fov_degrees: 53, focal_length_mm: 24,
  sensor_width_mm: 36, max_dimension: 840, frame_step: 1, motion_scale: 1, recon_mode: "blockout",
  recon_source_mode: "auto", recon_quality: "balanced", recon_sam3_threshold: 0.55, recon_scan_max_views: 24,
  recon_scan_segmentation_views: 6, recon_blockout_assets: "off", recon_asset_library_path: "", majoor_custom: 1,
};

function extractor(values = {}, inputs = []) {
  const widgets = Object.entries({ ...DEFAULTS, ...values }).map(([name, value]) => ({ name, value }));
  return { widgets, inputs };
}

const shown = (node) => node.widgets.filter((widget) => !widget.hidden).map((widget) => widget.name);

test("camera track shows only its own settings that have no panel control", () => {
  const node = extractor();
  syncWidgetVisibility(node);
  assert.deepEqual(shown(node), ["method", "lens_mode", "max_dimension", "frame_step", "majoor_custom"]);
});

test("the lens and reconstruction choices reveal the settings they read", () => {
  const node = extractor();
  bindWidgetVisibility(node);
  const set = (name, value) => {
    const widget = node.widgets.find((item) => item.name === name);
    widget.value = value;
    widget.callback(value);
  };
  set("lens_mode", "focal_mm");
  assert.ok(shown(node).includes("sensor_width_mm") && !shown(node).includes("fov_degrees"));
  set("extract_mode", "scene_reconstruct");
  assert.deepEqual(shown(node), ["recon_source_mode", "recon_sam3_threshold", "majoor_custom"]);
  set("recon_mode", "scan");
  set("recon_blockout_assets", "proxy");
  assert.ok(shown(node).includes("recon_scan_max_views") && shown(node).includes("recon_asset_library_path"));
});

test("hiding never moves or edits a widget, and a linked one stays visible", () => {
  const node = extractor({}, [{ name: "motion_scale", link: 4, widget: { name: "motion_scale" } }]);
  const before = node.widgets.map(({ name, value }) => [name, value]);
  syncWidgetVisibility(node);
  assert.deepEqual(node.widgets.map(({ name, value }) => [name, value]), before);
  assert.ok(shown(node).includes("motion_scale"));
  assert.equal(syncWidgetVisibility(node), false);
});
