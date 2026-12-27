// ComfyUI's own Agent can only change nodes and their widgets. It writes a scene
// change into the Director's `scene_edit` widget; this applies it and leaves the
// outcome there for the Agent to read back.
//
// Polled: an Agent's edit reaches the widget through the shared workflow
// document, which calls neither the widget's callback nor any extension hook.

export const SCENE_EDIT_WIDGET = "scene_edit";
const POLL_MS = 500;

/** The pending request, an error to report, or null when there is nothing to do. */
export function readSceneEdit(text) {
  if (typeof text !== "string" || !text.trim()) return null;
  let request;
  try {
    request = JSON.parse(text);
  } catch (error) {
    return { error: `scene_edit is not valid JSON: ${error.message}` };
  }
  if (request?.status) return null;
  if (request?.query === "scene.context") return { query: request.query };
  if (Array.isArray(request?.operations) && request.operations.length && request.operations.every((item) => item && typeof item === "object")) {
    return { operations: request.operations, description: String(request.description || "") };
  }
  return { error: 'scene_edit needs {"operations": [...]} or {"query": "scene.context"}' };
}

/**
 * @param {object} node the Director node
 * @param {(request: object) => Promise<object>} run answers one request; the reply gets a `status`
 * @returns {() => void} stop watching
 */
export function watchSceneEdits(node, run) {
  let busy = false;
  const timer = setInterval(async () => {
    const widget = node.widgets?.find((item) => item.name === SCENE_EDIT_WIDGET);
    const text = widget?.value;
    const request = busy ? null : readSceneEdit(text);
    if (!request) return;
    busy = true;
    let reply;
    try {
      reply = request.error ? { status: "rejected", error: request.error } : await run(request);
    } catch (error) {
      reply = { status: "rejected", error: error.message };
    }
    // A newer request may have replaced this one while it ran.
    if (widget.value === text) widget.value = JSON.stringify(reply);
    busy = false;
  }, POLL_MS);
  return () => clearInterval(timer);
}
