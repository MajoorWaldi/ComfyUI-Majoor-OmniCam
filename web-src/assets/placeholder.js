// A new scene starts with an empty "Subject Card" standing at its centre.

import { namedInputOrigin } from "../graph-links.js";

/** `ui` may be the runtime, whose open editor is the one holding the media. */
function showsMedia(ui) {
  const media = ui.cardMediaById ?? ui.workbench?.cardMediaById;
  const connected = ["image", "video"].some((name) => namedInputOrigin(ui.node, name));
  return Boolean(media?.has("subject") || connected);
}

/** The operation that hides that card when real models take its place, unless
 * it carries something or the change uses it. Undone with the change itself. */
export function hidePlaceholder(ui, operations) {
  const card = ui.state?.objects?.find((object) => object.id === "subject");
  if (!card || card.type !== "card" || card.enabled === false || card.locked) return [];
  if (card.asset || card.keyframes?.length || showsMedia(ui)) return [];
  if (!operations.some((operation) => operation.type === "asset.instantiate")) return [];
  if (operations.some((operation) => Object.values(operation).includes("subject"))) return [];
  return [{ type: "object.set_enabled", objectId: "subject", value: false }];
}
