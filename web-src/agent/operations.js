// Turns the operations an Agent writes into Director operations.
//
// An Agent names catalogue ids only. Resolving them here, against the trusted
// catalogue, is what keeps file paths and rigs out of its hands.

import { compileInstance } from "../assets/instantiate.js";
import { hidePlaceholder } from "../assets/placeholder.js";
import { SET_IDS, setAssetIds, setOperations } from "../assets/scene-sets.js";

export const ASSET_INSTANTIATE_BY_ID = "asset.instantiate_by_id";
export const ASSET_PLACE_SET = "asset.place_set";

const REFERENCES = ["objectId", "parentId"];
const STEP_REFERENCES = ["to", "at", "prop", "vehicle"];

function refuse(code, message) {
  throw Object.assign(new Error(message), { code });
}

/** Models sometimes copy a whole catalogue line instead of its id. */
const idOf = (value) => String(value ?? "").split("|")[0].trim();

/** Gemma 4 12B writes "SetId" for "setId", however often it is corrected. */
const withKnownKeys = (operation) => Object.fromEntries(
  Object.entries(operation).map(([key, value]) => [key[0].toLowerCase() + key.slice(1), value]),
);

const pointOf = (operation) => operation.point ?? operation.position;

/** The clip an Agent asked for, whatever its case; it must exist in the model. */
function resolveClip(definition, operation) {
  const wanted = operation.motion?.clip_id ?? operation.clip;
  if (!wanted) return undefined;
  const clips = definition.animations || [];
  const key = String(wanted).toLowerCase();
  const found = clips.find((clip) => [clip.clip, clip.name, clip.id].some((name) => String(name).toLowerCase() === key));
  if (!found) {
    refuse("UNKNOWN_CLIP", `${definition.id} has no clip "${wanted}". Its clips: ${clips.map((clip) => clip.clip).join(", ") || "none"}`);
  }
  return { ...operation.motion, clip_id: found.clip };
}

async function requireDefinition(catalog, assetId) {
  const id = idOf(assetId);
  if (!id) refuse("UNKNOWN_ASSET", "assetId is required");
  const definition = await catalog.definition(id)
    || (id.startsWith("omnicam.") ? null : await catalog.definition(`omnicam.${id}`));
  return definition || refuse("UNKNOWN_ASSET", `Unknown catalogue asset: ${id}. ${await alternatives(catalog, id)}`);
}

/** Told only that an id is wrong, a small model tries the same one again. */
async function alternatives(catalog, id) {
  const noun = id.split(".").pop().replace(/_\d+$/, "");
  if (SET_IDS.includes(noun)) return `"set.${noun}" is a set: add it with {"type": "asset.place_set", "setId": "set.${noun}"}.`;
  const found = await catalog.search({ search: noun });
  return found.length
    ? `Use one of: ${found.slice(0, 8).map((row) => row.id).join(", ")}.`
    : "The catalogue has nothing like it: remove that operation.";
}

/** Asked for a sofa and an armchair, small models place a furnished room and then
 * those two again, on top of its own. One extra copy can be meant; two are not. */
function refuseDoubles(operations) {
  const placed = new Set(operations
    .filter((operation) => operation.type === ASSET_INSTANTIATE_BY_ID)
    .map((operation) => idOf(operation.assetId).replace(/^omnicam\./, "")));
  for (const { type, setId } of operations) {
    if (type !== ASSET_PLACE_SET) continue;
    const doubles = setAssetIds(idOf(setId)).filter((id) => placed.has(id.replace(/^omnicam\./, "")));
    if (doubles.length > 1) {
      refuse("ALREADY_IN_SET", `${idOf(setId)} already contains ${doubles.join(", ")}. Remove the asset.place_set operation and keep your own models, or keep the set and remove those models.`);
    }
  }
}

/**
 * @throws an Error with a `code` when an operation names something that does not exist
 * @returns {Promise<object[]>} operations ready for ui.directorApi.execute
 */
export async function resolveAgentOperations(ui, catalog, written) {
  const operations = written.map(withKnownKeys);
  const ids = new Set((ui.state?.objects || []).map((object) => object.id));
  // A placed model's real id carries its kind ("prop_sofa"); the Agent may keep
  // using the id it chose. `sizes` holds the scale that shows it at real size.
  const aliases = new Map();
  const sizes = new Map();
  const resolved = [];
  refuseDoubles(operations);

  for (const [index, operation] of operations.entries()) {
    if (operation.type === ASSET_INSTANTIATE_BY_ID) {
      const asset = await requireDefinition(catalog, operation.assetId);
      const id = String(operation.id || `${asset.id.split(".").pop()}_${Date.now().toString(36)}${index}`);
      const placed = compileInstance(asset, { idSeed: id, existingIds: ids });
      ids.add(placed.id);
      aliases.set(id, placed.id);
      sizes.set(placed.id, placed.size);
      const motion = resolveClip(asset, operation);
      const parentId = aliases.get(operation.parentId) ?? operation.parentId;
      resolved.push({
        type: "asset.instantiate",
        asset,
        id,
        point: pointOf(operation),
        ...(operation.rotation ? { rotation: operation.rotation } : {}),
        ...(parentId ? { parentId } : {}),
        ...(motion ? { motion } : {}),
      });
      continue;
    }

    if (operation.type === ASSET_PLACE_SET) {
      const name = idOf(operation.setId).replace(/^set\./, "");
      if (!SET_IDS.includes(name)) refuse("UNKNOWN_SET", `Unknown set: ${operation.setId}. Sets: ${SET_IDS.map((id) => `set.${id}`).join(", ")}`);
      const definitions = new Map(await Promise.all(
        setAssetIds(name).map(async (id) => [id, await requireDefinition(catalog, id)]),
      ));
      const seed = String(operation.id || Date.now().toString(36));
      const pieces = setOperations({ id: `set.${name}`, name: operation.name || name }, definitions, {
        point: pointOf(operation), yaw: Number(operation.rotation?.[1]) || 0, seed,
      });
      ids.add(pieces[0].id);
      aliases.set(seed, pieces[0].id);
      resolved.push(...pieces);
      continue;
    }

    const next = { ...operation };
    const useRealIds = (target, fields) => {
      for (const field of fields) if (!ids.has(target[field]) && aliases.has(target[field])) target[field] = aliases.get(target[field]);
    };
    useRealIds(next, REFERENCES);
    if (Array.isArray(next.steps)) {
      next.steps = next.steps.map((step) => ({ ...step }));
      for (const step of next.steps) useRealIds(step, STEP_REFERENCES);
    }
    // Scale 1 means "as it is" to an Agent that has just placed the model.
    if (next.type === "object.transform" && Array.isArray(next.scale) && sizes.has(next.objectId)) {
      next.scale = next.scale.map((factor, axis) => factor * sizes.get(next.objectId)[axis]);
    }
    if (next.type === "object.create" && next.id) ids.add(next.id);
    resolved.push(next);
  }
  return [...resolved, ...hidePlaceholder(ui, resolved)];
}
