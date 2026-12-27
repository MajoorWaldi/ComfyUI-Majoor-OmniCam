// Camera menu shot sizes and the Scene menu's still exports.

import { applyShotSize } from "../director/shot-framing.js";
import { t } from "../i18n.js";
import { downloadStoryboard, saveFirstLastFrames } from "../stills.js";

export function bindPreviz(ui, signal) {
  for (const button of ui.root.querySelectorAll("[data-shot]")) {
    button.addEventListener("click", () => {
      const result = applyShotSize(ui, button.dataset.shot);
      ui.closeMenus();
      if (result.error === "locked") ui.setStatus(t("{value1} is locked", { value1: result.name }));
      else if (result.error) ui.setStatus(t("Add or select an object to frame first"));
      else ui.setStatus(t("{shot} on {name}", { shot: button.textContent.trim(), name: result.subject.name || result.subject.id }));
    }, { signal });
  }
  for (const [selector, run] of [['[data-act="storyboard"]', downloadStoryboard], ['[data-act="first-last-frames"]', saveFirstLastFrames]]) {
    for (const button of ui.root.querySelectorAll(selector)) {
      button.addEventListener("click", async () => {
        ui.closeMenus();
        if (ui.recording) return;
        try {
          ui.setStatus(t("Rendering stills…"));
          await run(ui);
        } catch (error) {
          console.error("[OmniCam] still export failed", error);
          ui.setStatus(t("Still export failed: {value1}", { value1: error.message || error }));
        }
      }, { signal });
    }
  }
}
