// Shows the playblast's own pixels in the viewport: same camera, size and model
// video as a recording, without encoding anything.

import { t } from "../i18n.js";
import { prepareControlPass } from "../viewport/control-pass.js";

function syncControls(ui) {
  ui.root.classList.toggle("model-preview", Boolean(ui.modelPreview));
  for (const button of ui.root.querySelectorAll('[data-act="toggle-model-preview"]')) {
    button.classList.toggle("active", Boolean(ui.modelPreview));
    button.setAttribute("aria-pressed", String(Boolean(ui.modelPreview)));
  }
  // The node's own button sits outside this root.
  ui.runtime?.dispatchEvent(new CustomEvent("modelpreviewchange", { detail: { active: Boolean(ui.modelPreview) } }));
}

/** Fits the canvas to the output and measures what a control pass needs. */
export async function refreshModelPreview(ui) {
  if (!ui.modelPreview || ui.recording) return;
  ui.resizeCanvas();
  const frame = ui.frame;
  try {
    await prepareControlPass(ui, () => ui.waitForMediaFrame());
  } catch (error) {
    leaveModelPreview(ui);
    ui.setStatus(t("Model preview failed: {value1}", { value1: error.message || error }));
    return;
  }
  ui.setFrame(frame, true);
  ui.setStatus(t("Model preview: exactly what the playblast records"));
}

export function leaveModelPreview(ui) {
  if (!ui.modelPreview) return;
  ui.modelPreview = false;
  syncControls(ui);
  ui.resizeCanvas();
  ui.render();
}

export async function toggleModelPreview(ui) {
  if (ui.recording) return;
  if (ui.modelPreview) { leaveModelPreview(ui); return; }
  ui.stopPlay();
  ui.modelPreview = true;
  syncControls(ui);
  await refreshModelPreview(ui);
}
