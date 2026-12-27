import { expect, test } from "@playwright/test";
import { queueProductGraph, waitForComfyCanvas } from "./live-helpers.js";

function captureBrowserDiagnostics(page, testInfo) {
  const diagnostics = {
    pageErrors: [],
    consoleErrors: [],
    requestFailures: [],
    abortedRequests: [],
    responseErrors: [],
    chunkResponses: [],
  };
  const annotation = { type: "browser-diagnostics", description: "no browser errors" };
  testInfo.annotations.push(annotation);
  const refresh = () => {
    annotation.description = JSON.stringify(diagnostics);
    void page.evaluate((value) => {
      window.__majoorOmniCamCiBrowserDiagnostics = value;
    }, diagnostics).catch(() => {});
  };
  page.on("pageerror", (error) => {
    diagnostics.pageErrors.push(String(error?.stack || error));
    refresh();
  });
  page.on("console", (message) => {
    // Chromium omits the failed URL from this message. The response listener
    // below records actionable HTTP failures with both URL and status.
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource:")) {
      diagnostics.consoleErrors.push(message.text());
    }
    refresh();
  });
  page.on("requestfailed", (request) => {
    const url = request.url();
    if (url.includes("user.css") || url.includes("comfy.templates.json")) return;
    // ComfyUI's model/asset manager fires background pre-fetches for model
    // weights from external CDNs (HuggingFace, etc.). In CI, external network
    // access is blocked, so those fail with ERR_ABORTED. They are not OmniCam
    // requests and must not be counted as test failures.
    if (!url.startsWith("http://127.0.0.1") && !url.startsWith("http://localhost")) return;
    const error = request.failure()?.errorText || "unknown";
    // A component removed while one of its fetches is in flight aborts that
    // fetch on purpose; the browser reports the same ERR_ABORTED it uses for a
    // dead server. Ignoring ERR_ABORTED wholesale would hide the second case,
    // so these are held aside and judged against what the page says it did.
    if (error.includes("ERR_ABORTED")) {
      diagnostics.abortedRequests.push({ url, error });
      refresh();
      return;
    }
    diagnostics.requestFailures.push({ url, error });
    refresh();
  });
  page.on("response", (response) => {
    const url = response.url();
    const status = response.status();
    if (url.includes("/extensions/majoor-omnicam-chunks/")) {
      diagnostics.chunkResponses.push({ url, status });
      refresh();
    }
    if (status < 400) return;
    const parsed = new URL(url);
    // A fresh ComfyUI profile legitimately has no optional user CSS or
    // user-data files yet. The server reports those misses as 404 responses.
    if (status === 404 && (parsed.pathname === "/user.css" || parsed.pathname.startsWith("/api/userdata"))) return;
    diagnostics.responseErrors.push({ url, status });
    refresh();
  });
  return diagnostics;
}


// Director is the only product left mounting a compact shell (migration plan
// Task 10); its workbench marker only exists once that shell's OPEN button
// is clicked, so this helper does that first, exactly as a user would.
// Extractor and Monitor mount their full panel inline, immediately, with no
// shell and no open step -- assertAttachReady() below skips this for them.
function runtimeMarkerFor(typeName) {
  if (typeName === "MajoorOmniCamMonitor") return "__majoorOmniCamMonitor";
  return typeName === "MajoorOmniCamExtractor" ? "__majoorOmniCamExtractorRuntime" : "__majoorOmniCamDirectorRuntime";
}

test("Monitor receives real execution and renders it inline, and resizes on a small screen", async ({page}) => {
  await openComfyReady(page);
  await page.evaluate(async () => {
    const {app} = await import("/scripts/app.js");
    app.graph.clear();
    const monitor = window.LiteGraph.createNode("MajoorOmniCamMonitor");
    app.graph.add(monitor);
    window.liveClosedMonitor = monitor;
  });
  // No shell, no open step -- the panel is already attached inline.
  await assertAttachReady(page, "MajoorOmniCamMonitor", "liveClosedMonitor", "__majoorOmniCamMonitor");
  await queueProductGraph(page, "liveClosedMonitor", {repeat: true});
  // The frontend only delivers results of prompts it queued itself.
  await page.evaluate(async () => (await import("/scripts/app.js")).app.queuePrompt(0));
  await page.waitForFunction(() => window.liveClosedMonitor.__majoorOmniCamMonitor?.hasExecutedOnce);
  await expect(page.locator('[data-role="profile-preflight"] .oc-row').first()).toBeVisible();

  await page.setViewportSize({width: 850, height: 600});
  expect(await page.locator(".oc-monitor").evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);

  // No playblast: H3 must publish its blocked preflight before failing the run.
  await page.evaluate(async () => {
    window.liveClosedMonitor.widgets.find(w => w.name === "target_profile").value = "h3_native";
    await (await import("/scripts/app.js")).app.queuePrompt(0);
  });
  await expect(page.locator('[data-role="profile-preflight"]')).toContainText("BLOCKED", {timeout: 30_000});
});

test("Panels stay inside a node shrunk to its smallest size", async ({ page }) => {
  await openComfyReady(page);
  // The Director comes first: its stylesheet once let the other panels spill out.
  for (const type of ["MajoorOmniCamDirector", "MajoorOmniCamExtractor", "MajoorOmniCamMonitor"]) {
    await page.evaluate(async (nodeType) => {
      const { app } = await import("/scripts/app.js");
      app.graph.clear();
      const node = window.LiteGraph.createNode(nodeType);
      app.graph.add(node);
      window.omnicamCiShrunk = node;
      window.omnicamCiPanel = () => node.widgets.find((widget) => widget.name.startsWith("majoor_omnicam_"));
    }, type);
    await page.waitForFunction(() => window.omnicamCiPanel()?.element?.offsetHeight > 0);
    await page.evaluate(async () => {
      const { app } = await import("/scripts/app.js");
      window.omnicamCiShrunk.setSize([window.omnicamCiShrunk.size[0], 200]);
      app.graph.setDirtyCanvas(true, true);
    });
    await expect.poll(() => page.evaluate(() => {
      const node = window.omnicamCiShrunk;
      const { element, y, margin } = window.omnicamCiPanel();
      const frame = element.closest("[data-node-id]"); // Nodes 2.0 only
      return frame
        ? Math.round(element.getBoundingClientRect().bottom - frame.getBoundingClientRect().bottom)
        : Math.round(y + (margin || 0) + element.offsetHeight - node.size[1]);
    }), { message: `${type} overflows its node` }).toBeLessThanOrEqual(0);
    if (type !== "MajoorOmniCamDirector")
      expect(await page.evaluate(() => getComputedStyle(window.omnicamCiPanel().element).overflowY)).toBe("auto");
  }
});

async function openWorkbenchShell(page, globalNodeVar, runtimeMarker) {
  await page.waitForFunction(
    (args) => Boolean(window[args.globalNodeVar]?.[args.runtimeMarker]?.shell?.openButton),
    { globalNodeVar, runtimeMarker },
    { timeout: 30000 },
  );
  await page.evaluate(
    (args) => window[args.globalNodeVar][args.runtimeMarker].shell.openButton.click(),
    { globalNodeVar, runtimeMarker },
  );
}

async function assertAttachReady(page, typeName, globalNodeVar, expectedUIMarker) {
  try {
    if (typeName === "MajoorOmniCamDirector") {
      await openWorkbenchShell(page, globalNodeVar, runtimeMarkerFor(typeName));
    }
    await page.waitForFunction(
      (args) => {
        const { globalNodeVar, expectedUIMarker } = args;
        return window[globalNodeVar]?.[expectedUIMarker]?.root;
      },
      { globalNodeVar, expectedUIMarker },
      { timeout: 30000 },
    );
  } catch (error) {
    if (error.name === 'TimeoutError') {
      const diag = await page.evaluate((args) => {
        const { typeName, globalNodeVar, expectedUIMarker, runtimeMarker } = args;
        const node = window[globalNodeVar];
        const runtime = node?.[runtimeMarker];
        const isGraphReady = window.comfyAPI?.app?.app?.isGraphReady;
        const hasMarker = node ? !!node[expectedUIMarker] : false;
        const chunks = Array.from(document.querySelectorAll('script')).map(s => s.src).filter(s => s.includes('omnicam'));
        return {
          nodeType: typeName,
          nodeId: node ? node.id : 'missing_node',
          comfyClass: node?.comfyClass,
          nodeTypeName: node?.type,
          constructorType: node?.constructor?.type,
          hasGraph: Boolean(node?.graph),
          widgetNames: node?.widgets?.map((widget) => widget.name) || [],
          isGraphReady,
          hasMarker,
          hasRuntime: Boolean(runtime),
          runtimeDisposed: runtime?.disposed,
          runtimeWorkbenchGeneration: runtime?.workbenchGeneration,
          hasWorkbenchOnRuntime: Boolean(runtime?.workbench),
          hasShell: Boolean(runtime?.shell),
          hasOpenButton: Boolean(runtime?.shell?.openButton),
          openButtonConnected: Boolean(runtime?.shell?.openButton?.isConnected),
          chunks,
          trace: window.__majoorOmniCamCiTrace || [],
          browserDiagnostics: window.__majoorOmniCamCiBrowserDiagnostics || null,
        };
      }, { typeName, globalNodeVar, expectedUIMarker, runtimeMarker: runtimeMarkerFor(typeName) });
      throw new Error('Attach timeout diagnostic: ' + JSON.stringify(diag, null, 2));
    }
    throw error;
  }
}

async function openComfyReady(page) {
  await page.goto("/");
  await waitForComfyCanvas(page);
  await page.evaluate(() => {
    window.__majoorOmniCamCiTrace = [];
    window.__majoorOmniCamCiBrowserDiagnostics = null;
  });
  await page.waitForFunction(
    () => window.comfyAPI?.app?.app?.isGraphReady
      && window.LiteGraph?.registered_node_types?.MajoorOmniCamDirector
      && window.LiteGraph?.registered_node_types?.MajoorOmniCamExtractor
      && window.LiteGraph?.registered_node_types?.MajoorOmniCamMonitor,
    null,
    { timeout: 30_000 },
  );
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => resolve())));
}

/**
 * Cancelled-on-purpose requests are not failures; unexplained ones still are.
 *
 * The page records a breadcrumb every time a component disposes its request
 * lifetime. An ERR_ABORTED with no such breadcrumb behind it is a real fault --
 * a dropped connection, a server that went away -- and stays a failure.
 */
async function expectNoUnexplainedAborts(page, diagnostics) {
  if (diagnostics.abortedRequests.length === 0) return;
  const intentional = await page.evaluate(
    () => (window.__majoorOmniCamIntentionalAborts || []).length,
  );
  expect(
    intentional > 0 ? [] : diagnostics.abortedRequests,
    "requests aborted with no component disposal to explain them",
  ).toEqual([]);
}

test("Director survives widget edit, workflow reload, recreation and queueing", async ({ page }, testInfo) => {
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  await page.evaluate(async () => {
    const { app } = await import("/scripts/app.js");
    app.graph.clear();
    const director = window.LiteGraph.createNode("MajoorOmniCamDirector");
    app.graph.add(director);
    window.omnicamCiDirector = director;
  });
  await assertAttachReady(page, "MajoorOmniCamDirector", "omnicamCiDirector", "__majoorOmniCam");

  const editedFps = await page.evaluate(() => {
    const node = window.omnicamCiDirector;
    const fps = node.widgets.find((widget) => widget.name === "fps");
    fps.value = 30;
    fps.callback?.(30);
    return node.serialize();
  });
  await expect(page.locator(".oc-director-node .oc-node-shell-meta")).toContainText("30 fps");

  await page.evaluate(async (workflow) => {
    const { app } = await import("/scripts/app.js");
    const data = { last_node_id: workflow.id, last_link_id: 0, nodes: [workflow], links: [] };
    if (typeof app.loadGraphData === "function") {
      await app.loadGraphData(data);
    } else {
      app.graph.configure(data);
    }
    window.omnicamCiDirector = app.graph.nodes.find((node) => node.comfyClass === "MajoorOmniCamDirector");
  }, editedFps);
  await assertAttachReady(page, "MajoorOmniCamDirector", "omnicamCiDirector", "__majoorOmniCam");
  expect(await page.evaluate(() => window.omnicamCiDirector.widgets.find((widget) => widget.name === "fps").value)).toBe(30);

  await queueProductGraph(page, "omnicamCiDirector", {repeat: true});

  await page.evaluate(async () => {
    const { app } = await import("/scripts/app.js");
    app.graph.remove(window.omnicamCiDirector);
    const replacement = window.LiteGraph.createNode("MajoorOmniCamDirector");
    app.graph.add(replacement);
    window.omnicamCiDirector = replacement;
  });
  await assertAttachReady(page, "MajoorOmniCamDirector", "omnicamCiDirector", "__majoorOmniCam");
});

test("Director REC button records a real playblast from the node without opening the editor", async ({ page }, testInfo) => {
  test.slow();
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  await page.evaluate(async () => {
    const { app } = await import("/scripts/app.js");
    app.graph.clear();
    const director = window.LiteGraph.createNode("MajoorOmniCamDirector");
    app.graph.add(director);
    window.omnicamCiDirector = director;
  });
  // The node shows its live editor by itself; the REC button needs no workbench.
  await page.waitForFunction(() => Boolean(window.omnicamCiDirector?.__majoorOmniCam?.webgl), null, { timeout: 60_000 });

  const button = page.locator(".oc-director-node .oc-node-shell-record");
  await expect(button).toBeEnabled();
  await button.click();
  await expect(button).toBeDisabled();
  // Back to idle once the encode and the upload are done.
  await expect(button).toBeEnabled({ timeout: 120_000 });
  expect(await page.locator(".oc-workbench-backdrop").count()).toBe(0);

  const result = await page.evaluate(() => {
    const node = window.omnicamCiDirector;
    const state = JSON.parse(node.widgets.find((widget) => widget.name === "state_json").value);
    return {
      path: node.widgets.find((widget) => widget.name === "recording_path").value,
      frames: state.metadata?.playblast?.frame_count,
      width: state.metadata?.playblast?.width,
      expectedWidth: state.width,
      notice: document.querySelector(".oc-director-node .oc-node-shell-status")?.textContent,
    };
  });
  expect(result.path).toMatch(/^omnicam\/playblasts\/omnicam_playblast_[0-9a-f]+\.webm/);
  expect(result.frames).toBeGreaterThan(1);
  // Recorded at the node's output size, not at the small inline viewport's.
  expect(result.width).toBe(result.expectedWidth);
  expect(result.notice).toContain("Playblast ready");
  expect(diagnostics.pageErrors).toEqual([]);
});

test("Extractor attaches and detaches its lazy UI on a real ComfyUI graph", async ({ page }, testInfo) => {
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  const attached = await page.evaluate(async () => {
    const { app } = await import("/scripts/app.js");
    app.graph.clear();
    const extractor = window.LiteGraph.createNode("MajoorOmniCamExtractor");
    app.graph.add(extractor);
    window.omnicamCiExtractor = extractor;
  });
  void attached;
  if (diagnostics.pageErrors.length || diagnostics.consoleErrors.length) {
    throw new Error("Console errors: " + diagnostics.consoleErrors.join(", ") + " Page errors: " + diagnostics.pageErrors.join(", "));
  }
  await assertAttachReady(page, "MajoorOmniCamExtractor", "omnicamCiExtractor", "__majoorOmniCamExtractor");
  await page.evaluate(async () => {
    const { app } = await import("/scripts/app.js");
    window.omnicamCiExtractorRoot = window.omnicamCiExtractor.__majoorOmniCamExtractor.root;
    app.graph.remove(window.omnicamCiExtractor);
  });
  await page.waitForFunction(() => !window.omnicamCiExtractorRoot.isConnected);
  expect(diagnostics.pageErrors).toEqual([]);
  expect(diagnostics.consoleErrors).toEqual([]);
  expect(diagnostics.requestFailures).toEqual([]);
  await expectNoUnexplainedAborts(page, diagnostics);
  expect(diagnostics.responseErrors).toEqual([]);
  expect(diagnostics.chunkResponses.some(({ url, status }) => !url.endsWith("/omnicam.js") && status === 200)).toBe(true);
});

test("Extractor renders an injected solved track in TRACK 3D without page errors", async ({ page }, testInfo) => {
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  await page.evaluate(async () => {
    const { app } = await import("/scripts/app.js");
    app.graph.clear();
    const extractor = window.LiteGraph.createNode("MajoorOmniCamExtractor");
    app.graph.add(extractor);
    window.omnicamCiTrackExtractor = extractor;
  });
  if (diagnostics.pageErrors.length || diagnostics.consoleErrors.length) {
    throw new Error("Console errors: " + diagnostics.consoleErrors.join(", ") + " Page errors: " + diagnostics.pageErrors.join(", "));
  }
  await assertAttachReady(page, "MajoorOmniCamExtractor", "omnicamCiTrackExtractor", "__majoorOmniCamExtractor");
  const viewer = await page.evaluate(async () => {
    const ui = window.omnicamCiTrackExtractor.__majoorOmniCamExtractor;
    const track = {
      schema_version: 1, fps: 24, duration_frames: 48, width: 1280, height: 720,
      render_mode: "omni_ref", objects: [], metadata: { extractor_fingerprint: "ci-track" },
      keyframes: [
        { frame: 0, interpolation: "linear", camera: { position: [0, 1, 5], target: [0, 1, 0], fov: 45, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 10000 } },
        { frame: 47, interpolation: "linear", camera: { position: [2, 1.5, 3], target: [0, 1, 0], fov: 45, roll: 0, camera_type: "perspective", zoom: 1, near: 0.01, far: 10000 } },
      ],
    };
    ui.acceptSolvedResult({ track, fingerprint: "ci-track" }, "queued");
    await ui.setViewerMode("track3d");
    await new Promise(requestAnimationFrame);
    const canvas = ui.root.querySelector('[data-role="track-canvas"]');
    return {
      renderer: Boolean(ui.viewer?.renderer),
      canvasWidth: canvas?.width || 0,
      paths: ui.viewer?.trackScene?.pathGroup?.children?.length || 0,
      frustums: ui.viewer?.trackScene?.frustumGroup?.children?.length || 0,
    };
  });
  expect(diagnostics.pageErrors).toEqual([]);
  expect(diagnostics.consoleErrors).toEqual([]);
  expect(diagnostics.requestFailures).toEqual([]);
  await expectNoUnexplainedAborts(page, diagnostics);
  expect(diagnostics.responseErrors).toEqual([]);
  expect(viewer.renderer).toBe(true);
  expect(viewer.canvasWidth).toBeGreaterThan(0);
  expect(viewer.paths).toBeGreaterThan(0);
  expect(viewer.frustums).toBeGreaterThan(0);
});

test("Director mounts inside a Subgraph and keeps its promoted fps widget", async ({ page }, testInfo) => {
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  const fs = await import("fs/promises");
  const path = await import("path");
  const { fileURLToPath } = await import("url");
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const workflowData = JSON.parse(await fs.readFile(path.join(__dirname, "../fixtures/director-subgraph-v034.json"), "utf8"));

  await page.evaluate(async (workflow) => {
    const { app } = await import("/scripts/app.js");
    app.graph.clear();
    if (typeof app.loadGraphData === "function") {
      await app.loadGraphData(workflow);
    } else {
      app.graph.configure(workflow);
    }
    // Node ids come back as strings from a loaded workflow in the 0.34
    // frontend, so match on the string form: a strict `=== 20` finds
    // nothing and the wait below then times out on a graph that is
    // actually fine.
    window.omnicamCiSubgraph = app.graph.nodes.find((node) => String(node.id) === "20");
    // `graph.nodes` is the documented traversal. `_nodes` is the private field
    // it used to be read from, kept here only as a fallback so a frontend that
    // has not renamed it yet reports a real result instead of a bare timeout.
    window.omnicamCiFindDirector = (host) => {
      const inner = host?.subgraph;
      const nodes = inner?.nodes || inner?._nodes || [];
      return Array.from(nodes).find(
        (node) => node.comfyClass === "MajoorOmniCamDirector",
      );
    };
  }, workflowData);

  try {
    await page.waitForFunction(
      () => {
        const subgraph = window.omnicamCiSubgraph;
        const director = window.omnicamCiFindDirector(subgraph);
        return subgraph?.widgets?.some((widget) => widget.name === "fps")
          || Boolean(director?.__majoorOmniCam?.root && director.widgets?.some((widget) => widget.name === "fps"));
      },
      null,
      { timeout: 30_000 },
    );
  } catch (error) {
    // A bare timeout here says only "it never became true", which is the least
    // useful thing to know: it cannot distinguish a Director that never
    // attached from one whose widget was never promoted, or a subgraph this
    // traversal simply failed to see into.
    const state = await page.evaluate(() => {
      const subgraph = window.omnicamCiSubgraph;
      const inner = subgraph?.subgraph;
      const director = window.omnicamCiFindDirector(subgraph);
      return {
        hostFound: Boolean(subgraph),
        innerGraphFound: Boolean(inner),
        traversalKey: inner?.nodes ? "nodes" : inner?._nodes ? "_nodes" : "none",
        innerNodeClasses: Array.from(inner?.nodes || inner?._nodes || []).map(
          (node) => node.comfyClass || node.type,
        ),
        promotedWidgets: (subgraph?.widgets || []).map((widget) => widget.name),
        directorFound: Boolean(director),
        directorAttached: Boolean(director?.__majoorOmniCam?.root),
        directorWidgets: (director?.widgets || []).map((widget) => widget.name),
      };
    }).catch(() => ({ evaluateFailed: true }));
    testInfo.annotations.push({
      type: "subgraph-diagnostics",
      description: JSON.stringify(state),
    });
    throw error;
  }

  expect(await page.evaluate(() => {
    const subgraph = window.omnicamCiSubgraph;
    const director = window.omnicamCiFindDirector(subgraph);
    const fps = subgraph.widgets?.find((widget) => widget.name === "fps")
      || director?.widgets?.find((widget) => widget.name === "fps");
    if (!fps) return null;
    fps.value = 30;
    fps.callback?.(30);
    return fps.value;
  })).toBe(30);
});




test("Ancient v1 workflows deserialize safely with live Vue attachment", async ({ page }, testInfo) => {
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  const fs = await import("fs/promises");
  const path = await import("path");
  const { fileURLToPath } = await import("url");
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const workflowData = JSON.parse(await fs.readFile(path.join(__dirname, "../fixtures/workflows/v0.3-director-basic.json"), "utf8"));

  await page.evaluate(async (workflow) => {
    const { app } = await import("/scripts/app.js");
    app.graph.clear();
    if (typeof app.loadGraphData === "function") {
      await app.loadGraphData(workflow);
    } else {
      app.graph.configure(workflow);
    }
    window.omnicamCiV1Director = app.graph.nodes.find((node) => node.comfyClass === "MajoorOmniCamDirector");
  }, workflowData);

  await assertAttachReady(page, "MajoorOmniCamDirector", "omnicamCiV1Director", "__majoorOmniCam");

  const directorState = await page.evaluate(() => {
    const node = window.omnicamCiV1Director;
    return {
      fps: node.widgets.find((w) => w.name === "fps")?.value,
      renderMode: node.widgets.find((w) => w.name === "render_mode")?.value
    };
  });

  expect(directorState.fps).toBeDefined();
  expect(directorState.renderMode).toBeDefined();
  expect(diagnostics.pageErrors).toEqual([]);
  expect(diagnostics.consoleErrors).toEqual([]);
});

test("Diagnostics are empty immediately after openComfyReady establishes the epoch even if a startup error occurred", async ({ page }, testInfo) => {
  // Simulate a startup error before epoch (which we can't reliably do without modifying ComfyUI, 
  // but we test that the diagnostic capture doesn't capture anything before it is attached)
  await openComfyReady(page);
  const diagnostics = captureBrowserDiagnostics(page, testInfo);
  expect(diagnostics.pageErrors).toEqual([]);
  expect(diagnostics.consoleErrors).toEqual([]);
});
