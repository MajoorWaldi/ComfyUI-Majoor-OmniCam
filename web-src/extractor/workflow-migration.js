// Upgrades Extractor nodes saved before the models became node inputs.
//
// ComfyUI restores widgets_values by position, so removing a widget from the
// schema shifts every later value of an older workflow onto the wrong widget.
// This runs on the raw graph data, before ComfyUI configures any node.

import { EXTRACTOR_NODE_CLASS } from "../node-classes.js";

const EXTRACT_MODES = ["camera_track", "scene_reconstruct"];
const QUALITIES = ["fast", "balanced", "high", "custom"];
const METHOD = 1;
const HORIZON_STABILIZATION = 12;
// Where recon_quality sits now; recon_geometry_provider used to be there.
const QUALITY = 18;
// Old positions of the widgets replaced by the model inputs, last first.
const REMOVED_POSITIONS = [31, 30, 29, 26, 22, 20, 19, 18];
const REMOVED_WIDGETS = new Set([
  "recon_geometry_provider",
  "recon_segmentation_provider",
  "recon_completion_provider",
  "recon_sam3_checkpoint",
  "recon_vggt_checkpoint",
  "recon_completion_policy",
  "recon_max_completion_objects",
  "recon_completion_object_ids",
]);
const RENAMED_WIDGETS = {
  recon_vggt_max_views: "recon_scan_max_views",
  recon_vggt_segmentation_views: "recon_scan_segmentation_views",
};

export function migrateExtractorWidgetValues(saved) {
  const values = [...saved];
  // extract_mode and horizon_stabilization were each inserted mid-list by
  // earlier releases, which left the same kind of gap.
  if (!EXTRACT_MODES.includes(values[0])) values.unshift(EXTRACT_MODES[0]);
  if (typeof values[HORIZON_STABILIZATION] === "boolean") values.splice(HORIZON_STABILIZATION, 0, 0);
  if (values.length > QUALITY && !QUALITIES.includes(values[QUALITY])) {
    for (const position of REMOVED_POSITIONS) values.splice(position, 1);
  }
  if (values[METHOD] === "dpvo") values[METHOD] = "auto";
  return values;
}

function migrateInputs(inputs) {
  return inputs
    .filter((input) => input.link != null || !REMOVED_WIDGETS.has(input.name))
    .map((input) => {
      const name = RENAMED_WIDGETS[input.name];
      return name ? { ...input, name, widget: { ...input.widget, name } } : input;
    });
}

export function migrateExtractorWorkflow(graphData) {
  const graphs = [graphData, ...(graphData?.definitions?.subgraphs || [])];
  for (const node of graphs.flatMap((graph) => graph?.nodes || [])) {
    if (node.type !== EXTRACTOR_NODE_CLASS) continue;
    if (Array.isArray(node.widgets_values) && node.widgets_values.length) {
      node.widgets_values = migrateExtractorWidgetValues(node.widgets_values);
    }
    if (Array.isArray(node.inputs)) node.inputs = migrateInputs(node.inputs);
  }
}
