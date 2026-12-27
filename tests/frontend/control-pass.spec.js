import { expect, test } from "@playwright/test";

async function mount(page) {
  await page.goto("/tests/frontend/director-mount.html");
  await page.waitForFunction(() => document.querySelector("#status")?.textContent !== "loading", null, { timeout: 15000 });
  expect(await page.locator("#status").textContent()).toBe("ready");
  await page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    const box = (id, x, z) => ({ id, name: id, type: "cube", position: [x, 1, z], rotation: [0, 0, 0], size: [1.5, 2, 1.5], enabled: true, keyframes: [] });
    ui.state.objects = [box("near_box", -1.2, 2), box("far_box", 1.6, -4)];
    const pose = (z) => ({ ...ui.camera, position: [0, 1, z], target: [0, 1, 0], fov: 40, roll: 0, camera_type: "perspective" });
    const track = ui.activeCameraTrack();
    track.keyframes = [{ frame: 0, camera: pose(9), interpolation: "linear" }, { frame: ui.state.duration_frames - 1, camera: pose(6), interpolation: "linear" }];
    ui.state.keyframes = track.keyframes;
    ui.state.show_wireframe = true;
    ui.state.show_vertices = true;
    ui.state.burn_in = true;
    ui.state.render_mode = "solid";
    ui.setFrame(0);
    window.stillsOf = async (style) => {
      ui.state.guide_capture_style = style;
      return ui.captureStills([0, ui.state.duration_frames - 1]);
    };
    window.levels = (canvas) => {
      const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
      const counts = {};
      for (let i = 0; i < data.length; i += 4) {
        const key = `${data[i]},${data[i + 1]},${data[i + 2]}`;
        counts[key] = (counts[key] || 0) + 1;
      }
      const pixels = canvas.width * canvas.height;
      return Object.entries(counts).map(([rgb, count]) => ({ rgb: rgb.split(",").map(Number), share: count / pixels })).sort((a, b) => b.share - a.share);
    };
  });
}

test("a depth pass is grey on black, near is brighter, and the range holds over the shot", async ({ page }) => {
  await mount(page);
  const result = await page.evaluate(async () => {
    const ui = window.omnicamNode.__majoorOmniCam;
    const before = { width: ui.canvas.width, height: ui.canvas.height, view: ui.state.view_mode, overlay: ui.webgl.scene.overrideMaterial };
    const [first, last] = await window.stillsOf("depth_map");
    const after = { width: ui.canvas.width, height: ui.canvas.height, view: ui.state.view_mode, overlay: ui.webgl.scene.overrideMaterial };
    return { first: window.levels(first.image), last: window.levels(last.image), before, after, recording: ui.recording };
  });
  for (const levels of [result.first, result.last]) {
    expect(levels[0].rgb).toEqual([0, 0, 0]);
    for (const { rgb } of levels) expect(Math.max(...rgb) - Math.min(...rgb)).toBeLessThanOrEqual(1);
  }
  const brightest = (levels) => Math.max(...levels.filter((level) => level.share > 0.005).map((level) => level.rgb[0]));
  // The camera moves in: the nearest face is white at the end, darker at the start.
  expect(brightest(result.last)).toBeGreaterThan(245);
  expect(brightest(result.first)).toBeLessThan(brightest(result.last) - 40);
  expect(result.after).toEqual(result.before);
  expect(result.recording).toBe(false);
});

test("a normal pass paints a camera-facing surface blue on black", async ({ page }) => {
  await mount(page);
  const levels = await page.evaluate(async () => window.levels((await window.stillsOf("normal_map"))[0].image));
  expect(levels[0].rgb).toEqual([0, 0, 0]);
  const [r, g, b] = levels[1].rgb;
  expect(Math.abs(r - 128)).toBeLessThan(4);
  expect(Math.abs(g - 128)).toBeLessThan(4);
  expect(b).toBeGreaterThan(250);
});

test("a contour pass draws thin bright lines on black", async ({ page }) => {
  await mount(page);
  const levels = await page.evaluate(async () => window.levels((await window.stillsOf("edges"))[0].image));
  expect(levels[0].rgb).toEqual([0, 0, 0]);
  const bright = levels.filter(({ rgb }) => rgb[0] > 100).reduce((total, level) => total + level.share, 0);
  expect(bright).toBeGreaterThan(0.001);
  expect(bright).toBeLessThan(0.06);
  for (const { rgb } of levels) expect(Math.max(...rgb) - Math.min(...rgb)).toBeLessThanOrEqual(1);
});

test("the storyboard sheet and shot sizes work from the menus", async ({ page }) => {
  await mount(page);
  const result = await page.evaluate(async () => {
    const ui = window.omnicamNode.__majoorOmniCam;
    ui.state.guide_capture_style = "clay";
    const { sheet, stills } = await ui.buildStoryboard();
    window.sheetPng = sheet.toDataURL("image/png");
    ui.selectedObjectId = "near_box";
    ui.selectedEntity = "object";
    const distance = () => Math.hypot(...ui.camera.position.map((value, axis) => value - ui.camera.target[axis]));
    const wide = (ui.root.querySelector('[data-shot="wide_shot"]').click(), distance());
    const close = (ui.root.querySelector('[data-shot="close_up"]').click(), distance());
    return { stills: stills.map((still) => still.caption), width: sheet.width, wide, close, target: ui.camera.target };
  });
  expect(result.stills).toHaveLength(2);
  expect(result.width).toBeGreaterThan(1400);
  expect(result.close).toBeLessThan(result.wide / 3);
  expect(result.target[0]).toBeCloseTo(-1.2, 3);
  if (process.env.OMNICAM_SHEET) {
    const { writeFileSync } = await import("node:fs");
    writeFileSync(process.env.OMNICAM_SHEET, Buffer.from((await page.evaluate(() => window.sheetPng)).split(",")[1], "base64"));
  }
});
