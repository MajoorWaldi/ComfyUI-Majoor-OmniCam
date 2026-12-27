import { expect, test } from "@playwright/test";

// The view and the model video are independent: changing one never touches the
// other, and the preview shows the same pixels as the recording.
async function mount(page) {
  await page.goto("/tests/frontend/director-mount.html");
  await page.waitForFunction(() => document.querySelector("#status")?.textContent !== "loading", null, { timeout: 15000 });
  expect(await page.locator("#status").textContent()).toBe("ready");
  await page.evaluate(() => {
    window.look = () => {
      const { webgl } = window.omnicamNode.__majoorOmniCam;
      const material = webgl.objectNodes.get("qa_cube")?.material;
      const guides = [];
      webgl.content.traverse((node) => { if (node.userData.omnicamCaptureGuide) guides.push(node.visible); });
      return {
        map: Boolean(material?.map),
        wireframe: Boolean(material?.wireframe),
        color: material?.color?.getHexString?.(),
        points: webgl.content.children.some((child) => child.isPoints),
        grid: guides.length > 0 && guides.every(Boolean),
        path: webgl.path.visible,
      };
    };
  });
}

test("the grey layout ignores materials, view and helpers, and leaves the scene as it was", async ({ page }) => {
  await mount(page);
  const result = await page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    const cube = ui.state.objects.find((object) => object.id === "qa_cube");
    cube.material_mode = "checker";
    ui.state.guide_capture_style = "clay";
    const seen = {};
    for (const view of ["lit", "wireframe", "textured", "solid"]) {
      ui.state.render_mode = view;
      ui.recording = true;
      ui.render();
      seen[view] = window.look();
      ui.recording = false;
      ui.render();
    }
    ui.state.render_mode = "lit";
    ui.render();
    return { seen, after: window.look(), view: ui.state.render_mode, material: cube.material_mode };
  });
  for (const look of Object.values(result.seen)) {
    expect(look).toEqual({ map: false, wireframe: false, color: "a0a0a0", points: false, grid: false, path: false });
  }
  expect(result.after.map).toBe(true);
  expect(result.view).toBe("lit");
  expect(result.material).toBe("checker");
});

test("the grey layout looks the same whatever was drawn before it", async ({ page }) => {
  await mount(page);
  const same = await page.evaluate(async () => {
    const ui = window.omnicamNode.__majoorOmniCam;
    const shoot = async (video) => {
      ui.state.guide_capture_style = video;
      return (await ui.captureStills([0]))[0].image.toDataURL();
    };
    const first = await shoot("clay");
    await shoot("depth_map");
    return first === await shoot("clay");
  });
  expect(same).toBe(true);
});

test("the lit render keeps materials", async ({ page }) => {
  await mount(page);
  const look = await page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    ui.state.objects.find((object) => object.id === "qa_cube").material_mode = "checker";
    ui.state.guide_capture_style = "beauty_reference";
    ui.recording = true;
    ui.render();
    return window.look();
  });
  expect(look.map).toBe(true);
  expect(look.grid).toBe(false);
});

test("depth cues are recorded only when asked for", async ({ page }) => {
  await mount(page);
  const result = await page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    ui.state.point_density = "none";
    ui.state.guide_depth_cues = true;
    ui.recording = true;
    ui.render();
    const recorded = window.look();
    ui.recording = false;
    ui.render();
    return { recorded, density: ui.state.point_density };
  });
  expect(result.recorded.points).toBe(true);
  expect(result.recorded.grid).toBe(true);
  expect(result.density).toBe("none");
});

test("the Video menu changes the video, not the view", async ({ page }) => {
  await mount(page);
  const select = page.locator('[data-role="guide-capture-style"]').first();
  await expect(select).toHaveValue("clay");
  await select.selectOption("edges");
  const saved = await page.evaluate(() => JSON.parse(window.omnicamNode.__majoorOmniCam.stateWidget.value));
  expect(saved.guide_capture_style).toBe("edges");
  expect(saved.render_mode).toBe("solid");
});

test("the model preview shows the recorded pixels, and Escape leaves it", async ({ page }) => {
  await mount(page);
  const button = page.locator('[data-act="toggle-model-preview"]').first();
  const pixels = () => page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    ui.render();
    return { url: ui.canvas.toDataURL(), size: [ui.canvas.width, ui.canvas.height] };
  });
  const before = await pixels();
  for (const video of ["clay", "depth_map", "edges"]) {
    await page.locator('[data-role="guide-capture-style"]').first().selectOption(video);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const preview = await pixels();
    const still = await page.evaluate(async () => {
      const ui = window.omnicamNode.__majoorOmniCam;
      const [first] = await ui.captureStills([ui.frame]);
      return { url: first.image.toDataURL(), size: [first.image.width, first.image.height] };
    });
    expect(preview.size).toEqual(still.size);
    expect(preview.url === still.url).toBe(true);
    if (await button.getAttribute("aria-pressed") !== "true") await button.click();
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  }
  expect((await pixels()).size).toEqual(before.size);
});
