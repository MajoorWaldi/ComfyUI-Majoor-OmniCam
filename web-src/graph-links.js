// Connections are read through the node itself: `input.link` and `output.links`
// are deprecated in the ComfyUI frontend.

/** Node connected to the input at `index`, or null. */
export function inputOrigin(node, index) {
  return (index >= 0 && node?.graph && node.getInputNode?.(index)) || null;
}

/** Node connected to the first input called `name` (case-insensitive), or null. */
export function namedInputOrigin(node, name) {
  return inputOrigin(node, (node?.inputs || []).findIndex((input) => String(input?.name).toLowerCase() === name));
}

/** Every node fed by any output of `node`, once each. */
export function downstreamNodes(node) {
  if (!node?.graph) return [];
  return [...new Set((node.outputs || []).flatMap((_output, index) => node.getOutputNodes?.(index) || []))];
}
