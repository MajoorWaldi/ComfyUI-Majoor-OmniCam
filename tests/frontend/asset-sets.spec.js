import { expect, test } from "@playwright/test";

// The ASSETS tab's ready-made sets and the upkeep of the user's own rows,
// against a small in-page catalog.

async function openAssets(page) {
  await page.goto("/tests/frontend/director-mount.html");
  await page.waitForFunction(() => document.querySelector("#status")?.textContent === "ready", null, { timeout: 15000 });
  await page.evaluate(() => {
    const { api } = window.omnicamNode.__majoorOmniCam;
    const root = "/majoor/omnicam/library";
    const row = (id, extra = {}) => ({ id, name: id, kind: id.split(".")[1], file: `x/${id}.glb`, base_size: [1, 2, 1], tags: [], animations: [], source: "default", available: true, ...extra });
    window.calls = [];
    window.rows = [
      row("omnicam.prop.mine", { name: "Mine", source: "user" }),
      row("omnicam.prop.gone", { name: "Gone", source: "user", available: false }),
    ];
    api.customFetch = async (path, options) => {
      if (!path.startsWith(root)) return undefined;
      const method = options.method || "GET";
      const id = path.slice(root.length + 1);
      const reply = (body) => ({ ok: true, status: 200, json: async () => body });
      if (method !== "GET") window.calls.push([method, id, options.body]);
      if (id === "cleanup") {
        const removed = window.rows.filter((item) => !item.available).map((item) => item.id);
        window.rows = window.rows.filter((item) => item.available);
        return reply({ removed, thumbnails: 0 });
      }
      if (method === "PATCH") return reply({ asset: Object.assign(window.rows.find((item) => item.id === id), JSON.parse(options.body)) });
      if (method === "DELETE") { window.rows = window.rows.filter((item) => item.id !== id); return reply({ removed: true }); }
      if (id && id !== "poses") return reply({ asset: row(id) });
      return reply({ items: window.rows, total: window.rows.length, offset: 0, limit: 120, kinds: { prop: window.rows.length }, missing: window.rows.filter((item) => !item.available).length });
    };
  });
  const root = page.locator(".majoor-omnicam");
  await root.locator('[data-asset-view="assets"]').click();
  await expect(root.locator(".oc-asset-card")).toHaveCount(2);
  return root;
}

const objects = (page) => page.evaluate(() => window.omnicamNode.__majoorOmniCam.state.objects.map(({ id, type, parent_id: parent }) => ({ id, type, parent })));

test("a set is added as one group and one undo step", async ({ page }) => {
  const root = await openAssets(page);
  const before = await objects(page);
  await root.locator('[data-asset-kind="set"]').click();
  await expect(root.locator(".oc-asset-card")).toHaveCount(10);
  await root.locator('[data-asset-id="set.living_room"]').click();
  await expect(root.locator('[data-role="asset-details"]')).toContainText("12 objects");
  await root.locator('[data-asset-act="asset-add"]').click();
  await expect.poll(async () => (await objects(page)).length).toBe(before.length + 13);
  const [group, ...pieces] = (await objects(page)).slice(before.length);
  expect(group.type).toBe("null");
  expect(pieces.every((item) => item.parent === group.id)).toBe(true);
  await page.evaluate(() => window.omnicamNode.__majoorOmniCam.undo());
  expect(await objects(page)).toEqual(before);
});

test("a missing model is marked, cannot be added and can be cleaned up", async ({ page }) => {
  const root = await openAssets(page);
  const before = await objects(page);
  const gone = root.locator('[data-asset-id="omnicam.prop.gone"]');
  await expect(gone).toContainText("File missing");
  await gone.dblclick();
  expect(await objects(page)).toEqual(before);
  const cleanup = root.locator('[data-asset-act="asset-cleanup"]');
  await cleanup.click();
  await expect(root.locator(".oc-asset-card")).toHaveCount(1);
  await expect(cleanup).toBeHidden();
});

test("an asset of the user can be renamed and removed after confirmation", async ({ page }) => {
  const root = await openAssets(page);
  await root.locator('[data-asset-id="omnicam.prop.mine"]').click();
  const name = root.locator('[data-asset-field="name"]');
  await name.fill("Desk lamp");
  await name.press("Tab");
  await expect(root.locator('[data-asset-id="omnicam.prop.mine"]')).toContainText("Desk lamp");
  await root.locator('[data-asset-act="asset-remove"]').click();
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => window.calls.map(([method]) => method))).toEqual(["PATCH"]);
  await page.locator(".oc-modal button").last().click();
  await expect(root.locator('[data-asset-id="omnicam.prop.mine"]')).toHaveCount(0);
});
