// The ids ComfyUI gives a node in the prompt it executes. A root node keeps
// its own id; a node inside a subgraph is prefixed by the id of every subgraph
// node around it ("5:12"), once per place that subgraph is used.

/** Whether this node lives inside a subgraph instance rather than the root graph. */
export function isInsideSubgraph(node) {
  if (node == null) return false;
  if (String(node.id ?? "").includes(":")) return true;
  const graph = node.graph;
  if (!graph) return false;
  // LiteGraph/ComfyUI subgraph graphs expose one of these.
  if (graph.isRootGraph === false) return true;
  if (graph._is_subgraph || graph.is_subgraph || graph._subgraph_node) return true;
  if (graph.rootGraph && graph.rootGraph !== graph) return true;
  return false;
}

function subgraphPaths(graph, wanted, prefix = [], entered = []) {
  const paths = [];
  for (const node of graph?.nodes || graph?._nodes || []) {
    const inner = node?.subgraph;
    if (!inner || entered.includes(inner)) continue;
    const path = [...prefix, node.id];
    if (inner === wanted) paths.push(path);
    paths.push(...subgraphPaths(inner, wanted, path, [...entered, inner]));
  }
  return paths;
}

/** Every execution id of `node`, in graph order; empty when it cannot be reached from the root. */
export function executionIds(node) {
  const id = node?.id;
  if (id === undefined || id === null || id === "") return [];
  if (!isInsideSubgraph(node)) return [String(id)];
  const graph = node.graph;
  return subgraphPaths(graph?.rootGraph, graph).map((path) => [...path, id].join(":"));
}
