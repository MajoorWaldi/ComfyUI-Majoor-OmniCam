// The Asset Browser catalogue as an Agent sees it: ids, real sizes and clips,
// never a file path or a rig. Read straight from the catalogue routes, so an
// Agent works while the Director window is closed and never moves the filter
// the user is browsing with.

import { createAssetLibraryApi } from "../assets/api.js";
import { listSets, setAssetIds } from "../assets/scene-sets.js";

const MAX_LISTED = 400;
const MAX_FOUND = 20;

/** A row whose model file is gone would only place a placeholder box. */
const isUsable = (row) => row.available !== false;

const clipNames = (row) => (row.animations || []).map((clip) => clip.clip);

/** One catalogue row on one line: "id | name | width x height x depth | clips". */
function catalogLine(row) {
  const base = Array.isArray(row.base_size) ? row.base_size.map(Number) : [];
  const measured = base.length === 3 && base.some((side) => side !== 1);
  const clips = clipNames(row);
  return [
    row.id,
    row.name,
    ...(measured ? [base.map((side) => Number(side.toFixed(2))).join(" x ")] : []),
    ...(clips.length ? [`clips: ${clips.slice(0, 40).join(", ")}`] : []),
  ].join(" | ");
}

export function createAgentCatalog(api) {
  const client = createAssetLibraryApi({ fetchApi: (path, options) => api.fetchApi(path, options) });

  async function rows() {
    const found = [];
    let total = 1;
    while (found.length < Math.min(total, MAX_LISTED)) {
      const page = await client.list({ offset: found.length, limit: 200 });
      if (!page.items?.length) break;
      found.push(...page.items);
      total = Number(page.total) || found.length;
    }
    return found.filter((row) => isUsable(row) && row.kind !== "helper");
  }

  return {
    async describe() {
      return {
        sets: Object.fromEntries(listSets().map((set) => [set.id, `${set.name}: ${setAssetIds(set.id).map((id) => id.split(".").pop().replace(/_\d+$/, "")).join(", ")}`])),
        models: (await rows()).map(catalogLine),
      };
    },

    /** The trusted definition of `id`, or null when it cannot be placed. */
    async definition(id) {
      try {
        const { asset } = await client.get(id);
        return asset && isUsable(asset) ? asset : null;
      } catch (error) {
        if (error.status === 404) return null;
        throw error;
      }
    },

    async search({ kind, search } = {}) {
      const page = await client.list({ kind: kind || "all", search: String(search || ""), limit: MAX_FOUND });
      return (page.items || []).filter(isUsable).map((row) => ({
        id: row.id,
        name: row.name,
        kind: row.kind,
        tags: [...(row.tags || [])],
        animations: (row.animations || []).map((clip) => ({ id: clip.id, name: clip.name, clip: clip.clip })),
      }));
    },
  };
}
