// The Director Asset Browser panel: the ASSETS half of the left panel
// (design spec section 16). Renders a filtered thumbnail grid over the unified
// catalog; a double-click / Add resolves the catalog row here (no HTTP) and
// then instantiates it through the Semantic Director API -- the same surface
// the future Agent uses (design spec sections 2 and 28).
//
// Pure markup + intent helpers are exported for node tests; the imperative
// wiring (`createAssetBrowserPanel`) is exercised by tests/frontend's Playwright
// asset-browser spec.

import { t } from "../i18n.js";
import { annotatedAssetUrl } from "../shared/managed-assets.js";
import { confirmAction } from "../director/ui-services.js";
import { builtInAgentEnabled } from "../settings.js";
import { createAssetLibraryApi } from "./api.js";
import { createCatalogStore } from "./catalog-store.js";
import { assetDetailsMarkup } from "./details.js";
import { KIND_TABS } from "./filters.js";
import { rigStatus } from "./character/rig-profile.js";
import { assetReference, compileInstance, placementPoint } from "./instantiate.js";
import { escapeHtml, kindLabel } from "./markup.js";
import { createPreviewCache, createPreviewQueue } from "./preview-cache.js";
import { hidePlaceholder } from "./placeholder.js";
import { facingYaw, listSets, setAssetIds, setOperations } from "./scene-sets.js";
import { createThumbnailRenderer } from "./thumbnail-renderer.js";

// three.js + the model loaders are pulled in only when the ASSETS tab is first
// shown, so panel.js stays importable under node (markup/intent unit tests) and
// out of the eager chunk. Mirrors viewport.js's own imports.
async function loadThumbnailDeps() {
  const [THREE, gltf, fbx] = await Promise.all([
    import("../three-runtime.js"),
    import("three/addons/loaders/GLTFLoader.js"),
    import("three/addons/loaders/FBXLoader.js"),
  ]);
  return { THREE, GLTFLoader: gltf.GLTFLoader, FBXLoader: fbx.FBXLoader };
}

function dataUrlToBlob(dataUrl) {
  const [head, body] = String(dataUrl).split(",");
  const mime = /:(.*?);/.exec(head)?.[1] || "image/webp";
  const bytes = atob(body || "");
  const buffer = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) buffer[i] = bytes.charCodeAt(i);
  return new Blob([buffer], { type: mime });
}

export const ASSET_KIND_GLYPH = Object.freeze({
  character: "pi-user",
  prop: "pi-box",
  environment: "pi-building",
  vehicle: "pi-car",
  animal: "pi-heart",
  helper: "pi-compass",
  set: "pi-images",
});

export function kindTabsMarkup(activeKind, counts = {}) {
  return ["all", "set", ...KIND_TABS.slice(1)].map((kind) => {
    const label = kindLabel(kind);
    const count = kind === "all" || kind === "set" ? "" : ` <span class="oc-asset-kind-n">${Number(counts[kind] || 0)}</span>`;
    const active = kind === (activeKind || "all") ? " active" : "";
    return `<button type="button" class="oc-asset-kind${active}" data-asset-kind="${kind}">${escapeHtml(label)}${count}</button>`;
  }).join("");
}

export function assetCardMarkup(definition, { selected = false, thumbUrl = "" } = {}) {
  const glyph = ASSET_KIND_GLYPH[definition.kind] || "pi-box";
  // A RIGGED badge means a COMPLETE OMNICAM_HUMANOID_V1 map, never a partial
  // one (design spec section 22).
  const rigged = definition.kind === "character" && rigStatus(definition.rig) === "rigged"
    ? `<span class="oc-asset-badge">${t("RIGGED")}</span>` : "";
  const missing = definition.available === false;
  const media = thumbUrl
    ? `<img class="oc-asset-thumb" src="${escapeHtml(thumbUrl)}" alt="" loading="lazy">`
    : `<span class="oc-asset-thumb oc-asset-thumb--glyph"><i class="pi ${glyph}"></i></span>`;
  return `<button type="button" class="oc-asset-card${selected ? " selected" : ""}${missing ? " missing" : ""}" data-asset-id="${escapeHtml(definition.id)}" title="${escapeHtml(definition.name)}">
    ${media}
    <span class="oc-asset-name">${escapeHtml(definition.name)}</span>
    <span class="oc-asset-kind-tag">${missing ? t("File missing") : escapeHtml(kindLabel(definition.kind))}</span>
    ${rigged}
  </button>`;
}

export function assetGridMarkup(definitions, { selectedId = "", thumbUrls = {} } = {}) {
  if (!definitions || !definitions.length) {
    return `<p class="oc-asset-empty">${t("No assets match this filter.")}</p>`;
  }
  return definitions
    .map((definition) => assetCardMarkup(definition, {
      selected: definition.id === selectedId,
      thumbUrl: thumbUrls[definition.id] || "",
    }))
    .join("");
}

/** Walk up from a click target to the asset-browser action it represents. */
export function resolveCardIntent(target) {
  if (!target || !target.closest) return null;
  const kindBtn = target.closest("[data-asset-kind]");
  if (kindBtn) return { action: "filter-kind", kind: kindBtn.dataset.assetKind };
  const viewBtn = target.closest("[data-asset-view]");
  if (viewBtn) return { action: "switch-view", view: viewBtn.dataset.assetView };
  const actBtn = target.closest("[data-asset-act]");
  if (actBtn) return { action: actBtn.dataset.assetAct };
  const card = target.closest("[data-asset-id]");
  if (card) return { action: "card", assetId: card.dataset.assetId };
  return null;
}

export function createAssetBrowserPanel(ui, options = {}) {
  const root = ui.root;
  const fetchApi = options.fetchApi
    || ((path, init) => (ui.api || ui.app?.api).fetchApi(path, init));
  const apiClient = options.apiClient || createAssetLibraryApi({ fetchApi });
  const store = options.store || createCatalogStore(apiClient);
  const previews = createPreviewCache();
  const previewQueue = options.previewQueue || createPreviewQueue();
  const api = ui.api || ui.app?.api || null;
  let thumbnailRenderer = options.thumbnailRenderer || null;
  let thumbnailRendererPromise = null;
  //: asset ids whose thumbnail render already failed -- do not retry every grid paint.
  const thumbFailed = new Set();

  function ensureThumbnailRenderer() {
    if (thumbnailRenderer) return Promise.resolve(thumbnailRenderer);
    if (!thumbnailRendererPromise) {
      thumbnailRendererPromise = loadThumbnailDeps()
        .then((deps) => (thumbnailRenderer = createThumbnailRenderer(deps)))
        .catch(() => (thumbnailRenderer = createThumbnailRenderer({})));
    }
    return thumbnailRendererPromise;
  }

  function assetModelUrl(item) {
    return annotatedAssetUrl(api, assetReference(item));
  }

  function persistedThumbUrl(item) {
    return item.thumbnail ? annotatedAssetUrl(api, `omnicam/library/${item.thumbnail} [input]`) : "";
  }

  /**
   * Lazily render a studio thumbnail for every catalog row that has neither a
   * cached preview nor a server-persisted one, one at a time, and POST the
   * result back so it survives a reload (design spec section 19 / plan §22).
   */
  function hydrateThumbnails() {
    for (const item of store.state.items) {
      if (item.kind === "helper" || !item.file || item.available === false) continue;
      if (previews.get(item.id) || item.thumbnail || thumbFailed.has(item.id)) continue;
      const url = assetModelUrl(item);
      if (!url) continue;
      previewQueue.enqueue(item.id, async () => {
        const renderer = await ensureThumbnailRenderer();
        const dataUrl = await renderer.render(url, item.format || "glb");
        if (!dataUrl) {
          thumbFailed.add(item.id);
          return;
        }
        previews.set(item.id, dataUrl);
        renderGrid();
        // Only persist for user-owned rows. Uploading a thumbnail for a
        // `default` / `legacy` row would copy-on-write it into the user
        // catalog and, for a legacy row, strand its `file` under the wrong
        // prefix -- keep those as an in-memory preview only.
        if (item.source && item.source !== "user") return;
        try {
          const saved = await apiClient.uploadThumbnail(item.id, dataUrlToBlob(dataUrl));
          if (saved?.asset) store.upsert(saved.asset);
        } catch {
          /* a persisted copy is a bonus; the in-memory preview already shows */
        }
      });
    }
  }

  function hydrateSetThumbnails() {
    for (const set of listSets()) {
      if (previews.get(set.id) || thumbFailed.has(set.id)) continue;
      previewQueue.enqueue(set.id, async () => {
        // One attempt per session: a set whose models do not load keeps its icon.
        thumbFailed.add(set.id);
        const renderer = await ensureThumbnailRenderer();
        const definitions = await store.resolve(setAssetIds(set.id));
        const dataUrl = await renderer.renderGroup(setOperations(set, definitions, { seed: "preview" }).slice(1).map((op) => {
          const { position, rotation, size, format } = compileInstance(op.asset, { ...op, idSeed: op.id });
          return { url: assetModelUrl(op.asset), format, position, rotation, size, clip: op.motion?.clip_id };
        }));
        previews.set(set.id, dataUrl);
        renderGrid();
      }).catch(() => {});
    }
  }

  const el = (role) => root.querySelector(`[data-role="${role}"]`);
  const panel = el("assets-panel");
  const grid = el("asset-grid");
  const kinds = el("asset-kinds");
  const search = el("asset-search");
  const status = el("asset-status");
  const fileInput = el("asset-import-file");
  const details = el("asset-details");
  const cleanupButton = root.querySelector('[data-asset-act="asset-cleanup"]');
  const sceneTab = el("scene-tab");
  const assetsTab = el("assets-tab");
  const agentTab = el("agent-tab");
  const agentTabButton = root.querySelector('[data-asset-view="agent"]');
  // "scene" is intentionally absent: the outliner is always mounted, so a
  // view this map does not name is only ever hidden, never shown, by the
  // loop below -- there is no separate markup module for it to require.
  const tabBodies = { assets: assetsTab, agent: agentTab };

  let selectedId = "";
  //: the Sets chip lists built-in layouts, not catalog rows.
  let showSets = false;
  let searchTimer = null;
  let firstOpen = true;
  let firstAgentOpen = true;
  let currentView = "scene";

  // A transient message (import result, error) survives the frequent renderGrid()
  // repaints the lazy thumbnail queue triggers; the "{n} of {total}" line only
  // reclaims the status area once it has expired.
  let stickyUntil = 0;

  function setStatus(message, { sticky = false } = {}) {
    if (!status) return;
    if (!sticky && stickyUntil > Date.now()) return;
    status.textContent = message || "";
    stickyUntil = sticky ? Date.now() + 9000 : 0;
  }

  const visibleRows = () => (showSets ? listSets(search?.value) : store.state.items);
  const selectedRow = () => visibleRows().find((row) => row.id === selectedId) || null;

  function renderDetails() {
    if (details && !details.contains(document.activeElement)) details.innerHTML = assetDetailsMarkup(selectedRow());
  }

  function markSelected(id) {
    selectedId = id;
    renderDetails();
    if (!grid) return;
    for (const card of grid.querySelectorAll(".oc-asset-card")) {
      card.classList.toggle("selected", card.dataset.assetId === id);
    }
  }

  let rendering = false;

  function renderGrid() {
    if (kinds) kinds.innerHTML = kindTabsMarkup(showSets ? "set" : store.state.filter.kind, store.state.kinds);
    const rows = visibleRows();
    if (grid) {
      const thumbUrls = {};
      for (const item of rows) {
        const cached = previews.get(item.id) || persistedThumbUrl(item);
        if (cached) thumbUrls[item.id] = cached;
      }
      grid.innerHTML = assetGridMarkup(rows, { selectedId, thumbUrls });
    }
    renderDetails();
    if (cleanupButton) cleanupButton.hidden = !store.state.missing;
    // Kick lazy thumbnail rendering once the grid markup exists. Guarded so the
    // re-render each finished job triggers does not recurse.
    if (!rendering) {
      rendering = true;
      try { if (showSets) hydrateSetThumbnails(); else hydrateThumbnails(); } finally { rendering = false; }
    }
    if (store.state.error) setStatus(store.state.error.message);
    else if (store.state.loading) setStatus(t("Loading assets..."));
    else if (showSets) setStatus(t("{n} sets").replace("{n}", rows.length));
    else setStatus(t("{n} of {total} assets")
      .replace("{n}", store.state.items.length)
      .replace("{total}", store.state.total));
    loadVisible();
  }

  /** Fetch the next page once the end of the grid is in sight. */
  function loadVisible() {
    if (showSets || store.state.error || !grid?.clientHeight) return;
    if (grid.scrollTop + grid.clientHeight > grid.scrollHeight - 240) store.loadMore();
  }

  async function instantiateSet(set) {
    setStatus(t("Loading assets..."), { sticky: true });
    try {
      const definitions = await store.resolve(setAssetIds(set.id));
      const target = ui.webgl?.getOrbitTarget?.() || ui.camera?.target;
      const operations = setOperations(set, definitions, {
        point: placementPoint({ orbitTarget: target }),
        yaw: facingYaw(ui.camera?.position, ui.camera?.target),
        seed: Date.now().toString(36),
      });
      runAdd(set.name, [...operations, ...hidePlaceholder(ui, operations)]);
    } catch (error) {
      ui.setStatus?.(error.message || t("Could not add the asset"));
    }
    stickyUntil = 0;
    renderGrid();
  }

  function instantiate(definition) {
    if (!definition) return;
    if (definition.kind === "set") return void instantiateSet(definition);
    if (definition.available === false) return void setStatus(t("The model file is missing"), { sticky: true });
    const point = placementPoint({
      groundHit: ui.webgl?.orbitGroundHit?.(),
      orbitTarget: ui.webgl?.getOrbitTarget?.() || ui.camera?.target,
    });
    // The catalog row is already resolved (in the store) -- hand it straight to
    // the Semantic API, which compiles a deterministic object with no HTTP.
    runAdd(definition.name, [{ type: "asset.instantiate", asset: definition, point }]);
  }

  function runAdd(name, operations) {
    const result = ui.directorApi?.execute({
      version: 1,
      id: `tx_instantiate_${Date.now().toString(36)}`,
      description: t("Add asset"),
      operations,
    });
    if (!result?.ok) {
      ui.setStatus?.(result?.error?.message || t("Could not add the asset"));
      return;
    }
    const objectId = result.outcomes?.[0]?.objectId;
    if (objectId) {
      ui.selectedEntity = "object";
      ui.selectedObjectId = objectId;
      ui.selectedObjectIds = new Set([objectId]);
      ui.selectedKeyFrame = null;
    }
    ui.restoreAssets?.();
    ui.refreshObjects?.();
    ui.refreshInspector?.();
    ui.render?.();
    ui.setStatus?.(t("{name} added").replace("{name}", name));
  }

  async function importModels(files) {
    for (const file of files) await importModel(file);
  }

  async function importModel(file) {
    setStatus(t("Importing {name}...").replace("{name}", file.name));
    try {
      const result = await apiClient.importModel(file, { kind: KIND_TABS.slice(1).includes(store.state.filter.kind) ? store.state.filter.kind : "prop", name: file.name.replace(/\.[^.]+$/, "") });
      if (result.asset) store.upsert(result.asset);
      setStatus(t("Imported {name}").replace("{name}", result.asset?.name || file.name), { sticky: true });
    } catch (error) {
      setStatus(`${file.name}: ${error.message || t("Import failed")}`, { sticky: true });
    }
  }

  async function editSelected(patch) {
    try {
      const { asset } = await apiClient.patch(selectedId, patch);
      store.upsert(asset);
      if (patch.kind) store.refresh();
    } catch (error) {
      setStatus(error.message, { sticky: true });
    }
  }

  async function removeSelected() {
    const row = selectedRow();
    if (!row) return;
    const agreed = await confirmAction(ui, t("Remove from the library"),
      t("Remove {name} from the library? Its model file stays on disk, so scenes that use it still open.").replace("{name}", row.name));
    if (!agreed) return;
    try {
      await apiClient.remove(row.id);
      markSelected("");
      await store.refresh();
    } catch (error) {
      setStatus(error.message, { sticky: true });
    }
  }

  async function cleanLibrary() {
    try {
      const { removed } = await apiClient.cleanup();
      await store.refresh();
      setStatus(t("{n} entries without a model file removed").replace("{n}", removed.length), { sticky: true });
    } catch (error) {
      setStatus(error.message, { sticky: true });
    }
  }

  function switchView(view) {
    // Disabled built-in Agent: refuse/redirect rather than switch into a tab
    // that is hidden and has no working panel behind it (design spec Task 6).
    if (view === "agent" && !builtInAgentEnabled()) view = "scene";
    currentView = view;
    if (sceneTab) sceneTab.hidden = view !== "scene";
    for (const [key, node] of Object.entries(tabBodies)) {
      if (node) node.hidden = key !== view;
    }
    for (const tab of root.querySelectorAll("[data-asset-view]")) {
      tab.classList.toggle("active", tab.dataset.assetView === view);
    }
    if (view === "assets" && firstOpen) {
      firstOpen = false;
      store.refresh();
    }
    if (view === "agent" && firstAgentOpen) {
      firstAgentOpen = false;
      options.onAgentFirstOpen?.();
    }
  }

  /** Reflects the current Agent.Enabled setting onto the tab button/body --
   * called once at mount and again whenever the setting changes live
   * (web-src/settings.js's applyAgentAvailability, design spec Task 6). */
  function syncAgentAvailability() {
    const enabled = builtInAgentEnabled();
    if (agentTabButton) agentTabButton.hidden = !enabled;
    if (!enabled && currentView === "agent") switchView("scene");
  }

  function onClick(event) {
    const intent = resolveCardIntent(event.target);
    if (!intent) return;
    if (intent.action === "switch-view") return switchView(intent.view);
    if (intent.action === "filter-kind") {
      showSets = intent.kind === "set";
      grid.scrollTop = 0;
      return showSets ? renderGrid() : void store.setFilter({ kind: intent.kind });
    }
    if (intent.action === "asset-add") return instantiate(selectedRow());
    if (intent.action === "asset-remove") return void removeSelected();
    if (intent.action === "asset-cleanup") return void cleanLibrary();
    if (intent.action === "asset-import") {
      return fileInput?.click();
    }
    if (intent.action === "card") {
      markSelected(intent.assetId);
    }
  }

  function onDblClick(event) {
    const intent = resolveCardIntent(event.target);
    if (intent?.action === "card") instantiate(visibleRows().find((row) => row.id === intent.assetId));
  }

  function onSearchInput() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => store.setFilter({ search: search.value }), 200);
  }

  function onDetailsChange(event) {
    const field = event.target.dataset?.assetField;
    const value = event.target.value.trim();
    if (field && value) editSelected({ [field]: value });
  }

  function onFileChange(event) {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    importModels(files);
  }

  const unsubscribe = store.subscribe(renderGrid);
  panel?.addEventListener("click", onClick);
  panel?.addEventListener("dblclick", onDblClick);
  root.querySelector('[data-role="left-tabs"]')?.addEventListener("click", onClick);
  search?.addEventListener("input", onSearchInput);
  fileInput?.addEventListener("change", onFileChange);
  details?.addEventListener("change", onDetailsChange);
  grid?.addEventListener("scroll", loadVisible, { passive: true });
  renderGrid();
  syncAgentAvailability();

  return {
    store,
    switchView,
    syncAgentAvailability,
    refresh: () => store.refresh(),
    dispose() {
      unsubscribe();
      clearTimeout(searchTimer);
      panel?.removeEventListener("click", onClick);
      panel?.removeEventListener("dblclick", onDblClick);
      root.querySelector('[data-role="left-tabs"]')?.removeEventListener("click", onClick);
      search?.removeEventListener("input", onSearchInput);
      fileInput?.removeEventListener("change", onFileChange);
      details?.removeEventListener("change", onDetailsChange);
      grid?.removeEventListener("scroll", loadVisible);
      previewQueue.clear();
      thumbnailRenderer?.dispose?.();
      previews.clear();
    },
  };
}
