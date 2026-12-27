// Tells a connected node that a Director just rewrote its queue widgets.
//
// Writing `widget.value` fires no event in ComfyUI, and a camera dragged in the
// viewport never touches a DOM input, so the one place that serializes the
// Director announces it here.

const LISTENERS = new WeakMap(); // Director node -> Set<callback>

/** Run `callback` after every write; returns an unsubscribe function. */
export function onDirectorWrite(node, callback) {
  if (!node) return () => {};
  const listeners = LISTENERS.get(node) || new Set();
  LISTENERS.set(node, listeners);
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function announceDirectorWrite(node) {
  for (const callback of [...(LISTENERS.get(node) || [])]) callback();
}
