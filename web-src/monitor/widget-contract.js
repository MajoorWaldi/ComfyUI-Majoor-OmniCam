export const MONITOR_WIDGETS = [
  "base_prompt",
  "target_profile",
  "target_width",
  "target_height",
  "duration_seconds",
  "target_fps",
  "guide_reference_index",
  "guide_style",
  "reference_plan_json",
];

export function hideMonitorParameters(node) {
  for (const item of node.widgets || []) {
    if (!MONITOR_WIDGETS.includes(item.name)) continue;
    item.computeSize = () => [0, -4];
    item.draw = () => {};
    item.hidden = true;
    item.options = { ...(item.options || {}), hideInVueNodes: true };
  }
}

// Values of workflows saved before the Director recorded five named videos.
const OLD_GUIDE_STYLES = { motion_proxy: "clay", depth_rich: "clay", passthrough: "auto", diagnostic: "auto" };

const NUMERIC_WIDGETS = new Set([
  "target_width", "target_height", "duration_seconds", "target_fps", "guide_reference_index",
]);

function widget(node, name) {
  return node?.widgets?.find((item) => item.name === name);
}

export function monitorWidgetValues(node) {
  const values = Object.fromEntries(MONITOR_WIDGETS.map((name) => [name, widget(node, name)?.value]));
  values.guide_style = OLD_GUIDE_STYLES[values.guide_style] || values.guide_style;
  return values;
}

export function writeMonitorWidget(node, name, value) {
  if (!MONITOR_WIDGETS.includes(name)) return false;
  const item = widget(node, name);
  if (!item) return false;
  item.value = NUMERIC_WIDGETS.has(name) ? Number(value) : value;
  item.callback?.(item.value);
  return true;
}

// The H3-Setup guidance (moved here from Director's header menu, Director
// modal audit Lot 2) only makes sense for the h3_* profile family.
export function isH3Profile(profile) {
  return String(profile || "").startsWith("h3_");
}
