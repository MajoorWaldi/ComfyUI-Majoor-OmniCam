// The strip under the asset grid: what the selected row is, and -- for a row
// the user owns -- its name, kind and removal.

import { t } from "../i18n.js";
import { KIND_TABS } from "./filters.js";
import { escapeHtml, kindLabel } from "./markup.js";

const metres = (value) => (value >= 10 ? value.toFixed(0) : value.toFixed(value >= 1 ? 1 : 2));

function facts(definition) {
  if (definition.kind === "set") return t("{n} objects, placed as one group").replace("{n}", definition.pieces);
  if (definition.available === false) return t("The model file is missing");
  const base = definition.base_size || [1, 1, 1];
  const measured = base.some((n) => Number(n) !== 1);
  const size = measured ? `${base.map((n) => metres(Number(n))).join(" × ")} m` : t("Size unknown");
  const clips = (definition.animations || []).map((clip) => clip.name).join(", ");
  return clips ? `${size} · ${clips}` : size;
}

export function assetDetailsMarkup(definition) {
  if (!definition) return "";
  const text = `<p class="oc-asset-facts hint">${escapeHtml(facts(definition))}</p>`;
  if (definition.source !== "user") return `<strong class="oc-asset-title">${escapeHtml(definition.name)}</strong>${text}`;
  const options = KIND_TABS.filter((kind) => kind !== "all").map((kind) =>
    `<option value="${kind}"${kind === definition.kind ? " selected" : ""}>${escapeHtml(kindLabel(kind))}</option>`).join("");
  return `<div class="oc-asset-edit">
      <input type="text" data-asset-field="name" maxlength="80" value="${escapeHtml(definition.name)}" aria-label="${t("Asset name")}">
      <select data-asset-field="kind" aria-label="${t("Asset type")}">${options}</select>
      <button type="button" class="icon-button" data-asset-act="asset-remove" title="${t("Remove from the library")}" aria-label="${t("Remove from the library")}"><i class="pi pi-trash"></i></button>
    </div>${text}`;
}
