// Still frames from the Director: a storyboard sheet to share, and the first
// and last frames for image-to-video models that take both. They are captured
// exactly like a playblast (same camera, size and guide capture style).

import { SEQUENCE_TARGET, sequenceCuts } from "./director/sequence.js";
import { sampleCamera } from "./director/core.js";
import { drawSheet, sheetLayout, storyboardFrames } from "./director/storyboard.js";
import { fovToFocalLength } from "./lens.js";
import { t } from "./i18n.js";
import { playblastDimensions } from "./playblast-size.js";
import { prepareControlPass } from "./viewport/control-pass.js";

const CELL_WIDTH = 480;
const PATH_SAMPLES = 48;

/** Renders `frames` as clean captures; each still keeps its own canvas copy and camera. */
export async function captureStills(ui, frames) {
  ui.stopPlay();
  const oldFrame = ui.frame;
  const restore = [ui.canvas.width, ui.canvas.height];
  const viewMode = ui.state.view_mode;
  const size = playblastDimensions(ui, { inline: true });
  // Stills are the shot, whichever view the artist is working in.
  ui.state.view_mode = "camera";
  ui.recording = true;
  ui.root.classList.add("recording");
  try {
    ui.canvas.width = size.width;
    ui.canvas.height = size.height;
    await prepareControlPass(ui, () => ui.waitForMediaFrame());
    const stills = [];
    for (const frame of frames) {
      ui.setFrame(frame, true);
      // The first paint of a capture starts loading what it needs; the second has it.
      await ui.waitForMediaFrame();
      await new Promise((resolve) => requestAnimationFrame(resolve));
      ui.render();
      const image = document.createElement("canvas");
      image.width = size.width;
      image.height = size.height;
      image.getContext("2d").drawImage(ui.canvas, 0, 0);
      stills.push({ frame, image, camera: ui.viewportCamera() });
    }
    return stills;
  } finally {
    ui.recording = false;
    ui.state.view_mode = viewMode;
    ui.root.classList.remove("recording");
    [ui.canvas.width, ui.canvas.height] = restore;
    ui.resizeCanvas?.();
    ui.setFrame(oldFrame);
  }
}

function toPng(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG encoding failed"))), "image/png");
  });
}

async function saveToInput(api, canvas, name) {
  const body = new FormData();
  body.append("image", await toPng(canvas), name);
  body.append("type", "input");
  const response = await api.fetchApi("/upload/image", { method: "POST", body });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()).name;
}

function download(blob, name) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

/** Saves the first and last frames where Load Image can pick them. */
export async function saveFirstLastFrames(ui) {
  const last = ui.state.duration_frames - 1;
  const stills = await captureStills(ui, last > 0 ? [0, last] : [0]);
  const names = [];
  for (const [index, still] of stills.entries()) {
    names.push(await saveToInput(ui.api, still.image, index ? "omnicam_last_frame.png" : "omnicam_first_frame.png"));
  }
  ui.setStatus(t("Saved to the ComfyUI input folder: {value1}", { value1: names.join(", ") }));
  return names;
}

export async function buildStoryboard(ui) {
  const sequence = ui.state.playblast_camera_id === SEQUENCE_TARGET;
  const track = ui.activeCameraTrack();
  const frames = storyboardFrames({
    durationFrames: ui.state.duration_frames,
    keyframes: sequence ? [] : track.keyframes,
    cuts: sequence ? sequenceCuts(ui.state) : [],
  });
  const stills = await captureStills(ui, frames);
  for (const still of stills) {
    still.caption = `F${still.frame} · ${(still.frame / ui.state.fps).toFixed(2)} s · ${Math.round(fovToFocalLength(still.camera.fov))} mm`;
  }
  const path = sequence ? stills.map((still) => still.camera.position) : cameraPath(ui, track);
  const cellHeight = Math.round((CELL_WIDTH * stills[0].image.height) / stills[0].image.width);
  const layout = sheetLayout(stills.length, CELL_WIDTH, cellHeight);
  const sheet = document.createElement("canvas");
  sheet.width = layout.width;
  sheet.height = layout.height;
  drawSheet(sheet.getContext("2d"), {
    layout, stills, path, objects: ui.state.objects, cellWidth: CELL_WIDTH, cellHeight, planLabel: t("Top-down plan"),
  });
  return { sheet, stills };
}

function cameraPath(ui, track) {
  const last = Math.max(1, ui.state.duration_frames - 1);
  return Array.from({ length: PATH_SAMPLES }, (_, index) =>
    sampleCamera(track, (index * last) / (PATH_SAMPLES - 1), ui.state.objects).position);
}

export async function downloadStoryboard(ui) {
  const { sheet, stills } = await buildStoryboard(ui);
  download(await toPng(sheet), "omnicam_storyboard.png");
  ui.setStatus(t("Storyboard ready: {value1} stills", { value1: stills.length }));
}
