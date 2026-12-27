// Translated titles of the fixed preflight checks sent by omnicam/profiles.
// A title that carries a value (a duration, a size) is shown as received.

import { t } from "../i18n.js";

const TITLES = {
  "Appearance reference (intentional)": () => t("Appearance reference (intentional)"),
  "Camera motion control": () => t("Camera motion control"),
  "Connected playblast media": () => t("Connected playblast media"),
  "Downstream contract: external / user managed": () => t("Downstream contract: external / user managed"),
  "Guide angular velocity": () => t("Guide angular velocity"),
  "Guide focal-length change": () => t("Guide focal-length change"),
  "Guide motion readability": () => t("Guide motion readability"),
  "H3 API media transport": () => t("H3 API media transport"),
  "H3 camera completion": () => t("H3 camera completion"),
  "H3 camera direction": () => t("H3 camera direction"),
  "H3 camera representation": () => t("H3 camera representation"),
  "H3 camera timing": () => t("H3 camera timing"),
  "H3 loop closure": () => t("H3 loop closure"),
  "Playblast out of date": () => t("Playblast out of date"),
  "Reference media": () => t("Reference media"),
  "Reference plan": () => t("Reference plan"),
  "Reference-video budget": () => t("Reference-video budget"),
  "Selected playblast camera": () => t("Selected playblast camera"),
  "Single-camera scene": () => t("Single-camera scene"),
};

export function checkTitle(check) {
  const title = String(check.label || check.id || "");
  return Object.hasOwn(TITLES, title) ? TITLES[title]() : title;
}
