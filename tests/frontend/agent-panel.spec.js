import { expect, test } from "@playwright/test";

// Mounted integration for the Director's AGENT tab (design spec section 32).
// No Python backend runs here: api.customFetch stands in for the planner HTTP
// routes and app.queuePrompt for the partial ComfyUI run, exactly like agent-bridge.spec.js does for the
// external Agent bridge. /apply-plan's handler calls the *real*
// ui.directorApi.execute() with the transaction the fake run handed out,
// so a genuine Director API mutation (and its revision bump) is exercised
// end-to-end -- only the network hop and the LLM are faked.

async function mountAgentPanel(page) {
  await page.goto("/tests/frontend/director-mount.html");
  await page.waitForFunction(() => document.querySelector("#status")?.textContent === "ready", null, { timeout: 15000 });

  await page.evaluate(async () => {
    const { api } = await import("/tests/frontend/stubs/api.js");

    window.__planCalls = [];
    window.__applyCalls = [];
    window.__nextPlanResponse = null;
    window.__pendingTransaction = null;
    window.__forceStale = false;

    api.customFetch = async (path, options) => {
      const body = options?.body ? JSON.parse(options.body) : null;

      if (path === "/majoor/omnicam/agent/v1/session/register") {
        return { ok: true, status: 200, json: async () => ({ session_id: "sess_1", session_token: "tok_1" }) };
      }
      if (path === "/majoor/omnicam/agent/v1/session/heartbeat") return { ok: true, status: 200, json: async () => ({ ok: true }) };
      if (path === "/majoor/omnicam/agent/v1/session/close") return { ok: true, status: 200, json: async () => ({ ok: true }) };
      if (path === "/majoor/omnicam/agent/v1/plan") {
        window.__planCalls.push(body);
        if (window.__holdPlan) await window.__holdPlan;
        if (window.__planFailure) throw new Error("Planner timed out");
        return { ok: true, status: 200, json: async () => ({ ok: true, request_id: "req_1" }) };
      }
      if (path === "/prompt") {
        const answer = { ok: true, status: 200, json: async () => ({ prompt_id: "p-1" }) };
        return { ...answer, clone: () => answer };
      }
      if (path === "/majoor/omnicam/agent/v1/apply-plan") {
        window.__applyCalls.push(body);
        if (window.__forceStale) {
          return { ok: false, status: 409, json: async () => ({ error: { code: "STALE_PLAN", message: "changed" } }) };
        }
        const ui = window.omnicamNode.__majoorOmniCam;
        const result = ui.directorApi.execute({ ...window.__pendingTransaction, validateOnly: false });
        return { ok: result.ok !== false, status: result.ok === false ? 400 : 200, json: async () => result };
      }
      return undefined;
    };

    // Re-register the Agent bridge under the intercepted fetch, same as
    // agent-bridge.spec.js -- the one from mount used the plain stub.
    const ui = window.omnicamNode.__majoorOmniCam;
    window.__nativeToasts = [];
    ui.app.extensionManager.toast = Object.fromEntries(["success", "error", "warning"].map((tone) =>
      [tone, (message) => window.__nativeToasts.push({ tone, message })]));
    ui.agentBridge.dispose();
    const { createDirectorAgentBridge } = await import("/web-src/agent/bridge.js");
    ui.agentBridge = createDirectorAgentBridge(ui, window.omnicamNode, api);

    for (let i = 0; i < 50 && !ui.agentBridge.sessionId; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  });
}

async function openAgentTab(page) {
  const root = page.locator(".majoor-omnicam");
  await root.locator('[data-asset-view="agent"]').click();
  await expect(root.locator('[data-role="agent-tab"]')).toBeVisible();

  // director.js's onAgentFirstOpen dynamically imports panel.js and mounts it
  // with `ui.api` -- but `ui.api` was captured from the bundle's own
  // import-mapped module instance of scripts/api.js, a *different* module
  // instance than the one this spec dynamically imports and patches above
  // (the same caveat agent-bridge.spec.js works around for the bridge).
  // Replace the auto-mounted panel with one explicitly given the
  // intercepted `api` so this spec's customFetch actually gets hit.
  await page.waitForFunction(() => window.omnicamNode.__majoorOmniCam.agentPanel);
  await page.evaluate(async () => {
    const { api } = await import("/tests/frontend/stubs/api.js");
    const ui = window.omnicamNode.__majoorOmniCam;
    ui.agentPanel?.dispose?.();
    const node = window.omnicamNode;
    node.id = 42;
    node.inputs = [{ name: "clip" }];
    node.isInputConnected = () => true;
    window.__COMFYUI_FRONTEND_VERSION__ = "1.62.3";
    const app = {
      queuePrompt: async (_number, _count, { queueNodeIds }) => {
        const requestId = node.widgets.find((widget) => widget.name === "agent_request").serializeValue();
        await api.fetchApi("/prompt", { method: "POST", body: JSON.stringify({ partial_execution_targets: queueNodeIds }) });
        api.dispatchEvent("executed", {
          prompt_id: "p-1", output: { omnicam_agent_plan: [{ ...window.__nextPlanResponse, request_id: requestId }] },
        });
        return true;
      },
    };
    const { createDirectorAgentPanel } = await import("/web-src/agent/panel.js");
    ui.agentPanel = createDirectorAgentPanel(ui, { api, app });
  });
}

test("Preview renders the diff without mutating the scene, then Apply mutates it once", async ({ page }) => {
  await mountAgentPanel(page);
  await openAgentTab(page);
  const root = page.locator(".majoor-omnicam");

  const before = await page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    return {
      position: ui.state.objects.find((o) => o.id === "qa_cube").position,
      revision: ui.directorRevision,
    };
  });
  expect(before.position).toEqual([0, 0.5, 0]);

  await page.evaluate((baseRevision) => {
    window.__pendingTransaction = {
      version: 1,
      id: "plan_preview_1",
      description: "Move the cube",
      baseRevision,
      operations: [{ type: "object.transform", objectId: "qa_cube", position: [9, 9, 9] }],
    };
    window.__nextPlanResponse = {
      ok: true,
      plan_id: "plan_1",
      revision: baseRevision,
      description: "Move the cube",
      changes: [{ entity: "qa_cube", field: "position" }],
      warnings: [],
      truncated: false,
    };
  }, before.revision);

  await root.locator('[data-role="agent-describe"]').fill("move the cube");
  await root.locator('[data-agent-act="preview"]').click();

  await expect(root.locator('[data-role="agent-plan"] li')).toContainText("qa_cube", { timeout: 10000 });
  await expect(root.locator('[data-agent-act="apply"]')).toBeEnabled();

  // Preview is a dry run: the live scene must be untouched.
  const afterPreview = await page.evaluate(() => window.omnicamNode.__majoorOmniCam.state.objects.find((o) => o.id === "qa_cube").position);
  expect(afterPreview).toEqual([0, 0.5, 0]);

  await root.locator('[data-agent-act="apply"]').click();

  await expect(root.locator('[data-agent-act="apply"]')).toBeDisabled({ timeout: 10000 });
  const after = await page.evaluate(() => {
    const ui = window.omnicamNode.__majoorOmniCam;
    return { position: ui.state.objects.find((o) => o.id === "qa_cube").position, revision: ui.directorRevision };
  });
  expect(after.position).toEqual([9, 9, 9]);
  expect(after.revision).toBeGreaterThan(before.revision);

  const applyCalls = await page.evaluate(() => window.__applyCalls);
  expect(applyCalls).toHaveLength(1);
  expect(applyCalls[0]).toEqual({ plan_id: "plan_1" });
  expect(await page.evaluate(() => window.__nativeToasts)).toEqual([
    { tone: "success", message: "Move the cube" }, { tone: "success", message: "Applied." },
  ]);
});

test("a STALE_PLAN response disables Apply and asks for a new preview", async ({ page }) => {
  await mountAgentPanel(page);
  await openAgentTab(page);
  const root = page.locator(".majoor-omnicam");

  const revision = await page.evaluate(() => window.omnicamNode.__majoorOmniCam.directorRevision);
  await page.evaluate((baseRevision) => {
    window.__pendingTransaction = {
      version: 1, id: "plan_preview_2", description: "x", baseRevision,
      operations: [{ type: "object.transform", objectId: "qa_cube", position: [1, 1, 1] }],
    };
    window.__nextPlanResponse = {
      ok: true, plan_id: "plan_2", revision: baseRevision, description: "x",
      changes: [{ entity: "qa_cube", field: "position" }], warnings: [], truncated: false,
    };
  }, revision);

  await root.locator('[data-role="agent-describe"]').fill("do something");
  await root.locator('[data-agent-act="preview"]').click();
  await expect(root.locator('[data-agent-act="apply"]')).toBeEnabled();

  await page.evaluate(() => { window.__forceStale = true; });
  await root.locator('[data-agent-act="apply"]').click();

  await expect(root.locator('[data-role="agent-hint"]')).toHaveText(/changed after this preview/, { timeout: 10000 });
  await expect(root.locator('[data-agent-act="apply"]')).toBeDisabled();

  expect(await page.evaluate(() => window.__nativeToasts.at(-1).tone)).toBe("warning");

  // A stale Apply must never have touched the scene.
  const after = await page.evaluate(() => window.omnicamNode.__majoorOmniCam.state.objects.find((o) => o.id === "qa_cube").position);
  expect(after).toEqual([0, 0.5, 0]);
});

// design spec Task 6: "Enable built-in Agent" only ever hides/disables the
// built-in panel; the external Agent Contract v1 bridge (used by external
// Agent integrations, not by this UI) must keep working regardless.
test("disabling the built-in Agent hides its tab while the external bridge stays alive", async ({ page }) => {
  await page.addInitScript(() => {
    window.__omnicamPresetSettings = { "MajoorOmniCam.Agent.Enabled": false };
  });
  await page.goto("/tests/frontend/director-mount.html");
  await page.waitForFunction(() => document.querySelector("#status")?.textContent === "ready", null, { timeout: 15000 });

  const root = page.locator(".majoor-omnicam");
  await expect(root.locator('[data-asset-view="agent"]')).toBeHidden();

  // The external bridge (design spec section 21) never reads this setting --
  // it is created unconditionally in attachDirector() regardless of Agent.Enabled.
  const bridgeExists = await page.evaluate(() => Boolean(window.omnicamNode?.__majoorOmniCam?.agentBridge));
  expect(bridgeExists).toBe(true);

  // Even a forced, bypassing-the-hidden-button switch must refuse the view
  // and never lazily mount the built-in panel.
  await page.evaluate(() => window.omnicamNode.__majoorOmniCam.assetBrowser.switchView("agent"));
  await expect(root.locator('[data-role="agent-tab"]')).toBeHidden();
  await expect(root.locator('[data-role="scene-tab"]')).toBeVisible();
  const agentPanelMounted = await page.evaluate(() => Boolean(window.omnicamNode.__majoorOmniCam.agentPanel));
  expect(agentPanelMounted).toBe(false);
});

test("re-enabling the built-in Agent live shows its tab again without a reload", async ({ page }) => {
  await page.addInitScript(() => {
    window.__omnicamPresetSettings = { "MajoorOmniCam.Agent.Enabled": false };
  });
  await page.goto("/tests/frontend/director-mount.html");
  await page.waitForFunction(() => document.querySelector("#status")?.textContent === "ready", null, { timeout: 15000 });

  const root = page.locator(".majoor-omnicam");
  await expect(root.locator('[data-asset-view="agent"]')).toBeHidden();

  // Simulate what ComfyUI's real Settings dialog does on a live change: set
  // the value on the *live* app instance the mounted Director actually
  // reads (window.__omnicamLiveApp -- see stubs/app.js's comment on why a
  // fresh `import("/scripts/app.js")` here would be a different, disconnected
  // module instance), then invoke the setting's own registered onChange.
  await page.evaluate(() => {
    window.__omnicamLiveApp.extensionManager.setting.set("MajoorOmniCam.Agent.Enabled", true);
    const extension = window.__omnicamExtensions.find((item) => item.name === "Majoor.OmniCam.Director");
    const entry = extension.settings.find((item) => item.id === "MajoorOmniCam.Agent.Enabled");
    entry.onChange(true);
  });
  await expect(root.locator('[data-asset-view="agent"]')).toBeVisible();
});


test("Agent feedback animates during waiting, completes green and stops on errors", async ({ page }) => {
  await mountAgentPanel(page);
  await openAgentTab(page);
  const root = page.locator(".majoor-omnicam");
  const progress = root.locator('[data-role="agent-progress"]');
  const hint = root.locator('[data-role="agent-hint"]');
  await expect(progress).toBeHidden();
  await page.evaluate(() => {
    window.__holdPlan = new Promise((resolve) => { window.__releasePlan = resolve; });
    window.__nextPlanResponse = { finished: true, message: "All done" };
  });
  await root.locator('[data-role="agent-describe"]').fill("a perfume bottle on a table");
  await root.locator('[data-agent-act="preview"]').click();
  await expect(progress).toBeVisible();
  await expect(progress).not.toHaveAttribute("aria-valuenow");
  await expect(hint).toHaveCSS("color", "rgb(147, 197, 253)");
  await expect(progress.locator("div")).toHaveCSS("animation-name", "oc-agent-working");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(progress.locator("div")).toHaveCSS("animation-name", "none");
  await page.evaluate(() => window.__releasePlan());
  await expect(hint).toHaveText("All done");
  expect(await page.evaluate(() => window.__nativeToasts)).toEqual([{ tone: "success", message: "All done" }]);
  await expect(hint).toHaveCSS("color", "rgb(134, 239, 172)");
  await expect(progress).toHaveAttribute("aria-valuenow", "100");
  await expect(progress.locator("div")).toHaveCSS("animation-name", "none");
  await page.evaluate(() => { window.__planFailure = true; });
  await root.locator('[data-agent-act="preview"]').click();
  await expect(hint).toHaveText("Planner timed out");
  expect(await page.evaluate(() => window.__nativeToasts.at(-1))).toEqual({ tone: "error", message: "Planner timed out" });
  await expect(hint).toHaveCSS("color", "rgb(252, 165, 165)");
  await expect(progress).toBeHidden();
});
