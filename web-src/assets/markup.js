// Text helpers shared by the Asset Browser's markup modules.

import { t } from "../i18n.js";

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function kindLabel(kind) {
  switch (kind) {
    case "all": return t("All");
    case "set": return t("Sets");
    case "character": return t("Characters");
    case "animal": return t("Animals");
    case "prop": return t("Props");
    case "environment": return t("Decor");
    case "vehicle": return t("Vehicles");
    case "helper": return t("Helpers");
    default: return kind;
  }
}
