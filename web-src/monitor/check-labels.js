// Translated titles of the fixed preflight checks sent by omnicam/profiles.
// A title that carries a value keeps it after its translated name.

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

const NAMED_VALUES = {
  "Guide reference index": () => t("Guide reference index"),
  "Output duration": () => t("Output duration"),
  "Recommended video": () => t("Recommended video"),
  "Recorded video": () => t("Recorded video"),
  "Video duration": () => t("Video duration"),
  "Video for the model": () => t("Video for the model"),
  "Video frame rate": () => t("Video frame rate"),
  "Video size": () => t("Video size"),
};

const VALUES = {
  "Contours": () => t("Contours"),
  "Depth": () => t("Depth"),
  "Grey layout": () => t("Grey layout"),
  "Lit render": () => t("Lit render"),
  "Normals": () => t("Normals"),
  "not used": () => t("not used"),
  "your choice": () => t("your choice"),
};

// The advice of omnicam/profiles/model_video.py.
const MESSAGES = {
  "Choose it in the Director's Video menu before recording the playblast.":
    () => t("Choose it in the Director's Video menu before recording the playblast."),
  "Grey layout is recommended: choose it in the Director's Video menu, then record the playblast again.":
    () => t("Grey layout is recommended: choose it in the Director's Video menu, then record the playblast again."),
  "Grey layout for a reference-video model; Depth or Contours for a control input (depth or canny ControlNet, VACE, Fun Control, LTX Union Control).":
    () => t("Grey layout for a reference-video model; Depth or Contours for a control input (depth or canny ControlNet, VACE, Fun Control, LTX Union Control)."),
  "The prompt describes another video. Set the Monitor's Video for the model back to Auto.":
    () => t("The prompt describes another video. Set the Monitor's Video for the model back to Auto."),
  "This target receives the camera or the motion tracks. The playblast is only a preview here.":
    () => t("This target receives the camera or the motion tracks. The playblast is only a preview here."),
};

const translated = (table, text) => (Object.hasOwn(table, text) ? table[text]() : text);

export function checkTitle(check) {
  const title = String(check.label || check.id || "");
  const [name, value] = title.split(/: (.*)/s);
  if (value && Object.hasOwn(NAMED_VALUES, name)) return `${NAMED_VALUES[name]()}: ${translated(VALUES, value)}`;
  return translated(TITLES, title);
}

export function checkMessage(check) {
  return translated(MESSAGES, String(check.message || ""));
}
