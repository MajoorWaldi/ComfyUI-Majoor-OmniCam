// Gives a fake node the connection methods of the host's LGraphNode, answered
// from the fake graph's own link table.

export function withConnections(node) {
  const linkOf = (index) => {
    const ref = node.inputs?.[index]?.link;
    return ref == null ? null : node.graph.links?.get?.(ref) ?? node.graph.links?.[ref] ?? null;
  };
  node.isInputConnected = (index) => node.inputs?.[index]?.link != null;
  node.getInputNode = (index) => node.graph.getNodeById(linkOf(index)?.origin_id) ?? null;
  node.getOutputNodes = (index) => (node.outputs?.[index]?.links || [])
    .map((id) => node.graph.getNodeById((node.graph.links.get?.(id) ?? node.graph.links[id])?.target_id))
    .filter(Boolean);
  return node;
}
