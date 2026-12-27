// Ready-made sets: several catalog models laid out at real size under one
// parent locator, added as a single undo step. Pure data and compilation -- no
// DOM, no HTTP -- so the layouts are checked under node.
//
// A piece is [asset, x, z, yaw, options]: metres, degrees, relative to the set.
// Models face +Z, which is where the default camera stands.

import { t } from "../i18n.js";

const at = (y, clip) => ({ y, ...(clip ? { clip } : {}) });

const LAYOUTS = {
  living_room: [
    ["environment.room_01", 0, 0, 0],
    ["prop.rug_01", 0, 0, 0, at(0.05)],
    ["prop.sofa_01", 0, -1.6, 0, at(0.05)],
    ["prop.coffee_table_01", 0, -0.2, 0, at(0.065)],
    ["prop.armchair_01", -2, 0, 70, at(0.05)],
    ["prop.bookcase_01", 2.2, -2.15, 0, at(0.05)],
    ["prop.floor_lamp_01", 1.42, -2, 0, at(0.05)],
    ["prop.potted_plant_01", -2.45, -1.95, 0, at(0.05)],
    ["prop.picture_frame_01", 0.2, -2.32, 0, at(1.5)],
    ["prop.laptop_01", 0.2, -0.2, 180, at(0.48)],
    ["character.human_female_01", -0.45, -1.4, 0, at(0.12, "Sit")],
    ["character.human_male_01", 1.7, -0.1, -100, at(0.05, "Talk")],
  ],
  bedroom: [
    ["environment.room_01", 0, 0, 0],
    ["prop.rug_01", 0, 0.5, 0, at(0.05)],
    ["prop.bed_01", 0.5, -1.25, 0, at(0.065)],
    ["prop.cabinet_01", -2.4, -1.1, 90, at(0.05)],
    ["prop.television_01", -2.4, -1.1, 90, at(0.95)],
    ["prop.floor_lamp_01", 1.75, -2, 0, at(0.05)],
    ["prop.armchair_01", -2.1, 1.3, 110, at(0.05)],
    ["prop.potted_plant_01", -2.5, -2.05, 0, at(0.05)],
    ["prop.picture_frame_01", 0.5, -2.32, 0, at(1.55)],
    ["character.human_neutral_01", -0.9, 0.8, 30, at(0.065, "Idle")],
  ],
  office: [
    ["environment.room_01", 0, 0, 0],
    ["prop.desk_01", -1.3, -0.7, 180, at(0.05)],
    ["prop.monitor_01", -1.3, -0.85, 0, at(0.8)],
    ["prop.chair_01", -1.3, 0.1, 180, at(0.05)],
    ["character.human_male_01", -1.3, 0.02, 180, at(0.05, "Sit")],
    ["prop.desk_01", 1.2, -0.7, 180, at(0.05)],
    ["prop.laptop_01", 1.2, -0.7, 0, at(0.8)],
    ["prop.chair_01", 1.2, 0.15, 180, at(0.05)],
    ["prop.bookcase_01", 2.2, -2.15, 0, at(0.05)],
    ["prop.bookcase_01", 1.25, -2.15, 0, at(0.05)],
    ["prop.potted_plant_01", -2.45, -1.95, 0, at(0.05)],
    ["prop.trash_bin_01", -2.4, -0.6, 0, at(0.05)],
    ["character.human_female_01", 0, 0.5, -60, at(0.05, "Talk")],
  ],
  bar: [
    ["environment.room_01", 0, 0, 0],
    ["prop.bar_counter_01", 0.4, -1.0, 0, at(0.05)],
    ["prop.stool_01", -0.4, -0.35, 0, at(0.05)],
    ["prop.stool_01", 0.4, -0.35, 0, at(0.05)],
    ["prop.stool_01", 1.2, -0.35, 0, at(0.05)],
    ["prop.bookcase_01", 0.1, -2.15, 0, at(0.05)],
    ["prop.bookcase_01", 1.05, -2.15, 0, at(0.05)],
    ["prop.barrel_01", 2.35, -2, 0, at(0.05)],
    ["prop.barrel_01", 2.35, -1.3, 0, at(0.05)],
    ["prop.round_table_01", -1.9, 1, 0, at(0.05)],
    ["prop.chair_01", -1.9, 0.3, 0, at(0.05)],
    ["prop.chair_01", -1.2, 1, -90, at(0.05)],
    ["character.human_male_01", 0.5, -1.65, 0, at(0.05, "Talk")],
    ["character.human_female_01", -1.9, 0.38, 0, at(0.05, "Sit")],
    ["character.human_neutral_01", 1.7, 0.2, 200, at(0.05, "Idle")],
  ],
  corridor: [
    ["environment.corridor_01", 0, 4, 0],
    ["environment.corridor_01", 0, -4, 0],
    ["prop.trash_bin_01", 0.75, 1.3, 0, at(0.05)],
    ["prop.potted_plant_01", -0.75, -1.3, 0, at(0.05)],
    ["prop.bench_01", 0.8, -4, -90, at(0.05)],
    ["prop.picture_frame_01", -1.03, 5.3, 90, at(1.45)],
    ["character.human_male_01", 0.25, 0.4, 180, at(0.05, "Talk")],
    ["character.human_female_01", -0.2, -0.7, 0, at(0.05, "Idle")],
  ],
  cafe_terrace: [
    ["environment.shop_01", 0, -6.4, 0],
    ["prop.round_table_01", -2.2, 0, 0],
    ["prop.cafe_umbrella_01", -2.2, 0, 0],
    ["prop.chair_01", -2.95, 0, 90],
    ["prop.chair_01", -1.45, 0, -90],
    ["prop.round_table_01", 1.4, 0.6, 0],
    ["prop.cafe_umbrella_01", 1.4, 0.6, 0],
    ["prop.chair_01", 0.65, 0.6, 90],
    ["prop.chair_01", 2.15, 0.6, -90],
    ["prop.potted_plant_01", -3.3, -1.7, 0],
    ["prop.potted_plant_01", 1.9, -1.7, 0],
    ["prop.street_lamp_01", 4.4, 1.5, 0],
    ["vehicle.bicycle_01", 4.2, -1.4, 90],
    ["character.human_female_01", -2.87, 0, 90, at(0, "Sit")],
    ["character.human_male_01", -1.53, 0, -90, at(0, "Sit")],
    ["character.human_neutral_01", 0.1, -1, 30, at(0, "Idle")],
  ],
  street: [
    ["environment.road_01", 0, 0, 0],
    ["environment.crosswalk_01", 0, -8, 0],
    ["environment.road_01", 0, -16, 0],
    ["environment.road_01", 0, -28, 0],
    ["environment.shop_01", -9.8, 1.5, 90],
    ["environment.apartment_01", -10.6, -9, 90],
    ["environment.shop_01", -9.8, -19.5, 90],
    ["environment.apartment_01", 10.6, -0.5, -90],
    ["environment.shop_01", 9.8, -11, -90],
    ["environment.apartment_01", 10.6, -21.5, -90],
    ["environment.tower_01", 0, -52, 0],
    ["vehicle.sedan_01", 1.8, -14, 180, at(0.05)],
    ["vehicle.taxi_01", -1.8, -3.5, 0, at(0.05)],
    ["vehicle.bus_01", -1.8, -21, 0, at(0.05)],
    ["prop.street_lamp_01", -3.3, 3.5, 90, at(0.17)],
    ["prop.street_lamp_01", 3.3, -13, -90, at(0.17)],
    ["prop.street_lamp_01", -3.3, -17, 90, at(0.17)],
    ["prop.traffic_light_01", 3.8, -5.6, 0, at(0.17)],
    ["prop.traffic_light_01", -3.8, -10.4, 180, at(0.17)],
    ["prop.bus_stop_01", 4.2, 1.5, -90, at(0.17)],
    ["prop.hydrant_01", -4, -1, 90, at(0.17)],
    ["prop.trash_bin_01", -4.6, 4.5, 0, at(0.17)],
    ["character.human_male_01", 4, 1.6, -90, at(0.17, "Idle")],
    ["character.human_female_01", -4.2, 1, 60, at(0.17, "Wave")],
    ["character.human_child_01", -4.2, 0.1, 60, at(0.17, "Idle")],
  ],
  park: [
    ["environment.pond_01", -4.5, -5, 0],
    ["environment.tree_01", -7, -1.5, 0],
    ["environment.tree_01", 5, -6, 40],
    ["environment.tree_01", 0.5, -9.5, 90],
    ["environment.tree_01", 7.5, -0.5, 160],
    ["environment.bush_01", 2.6, -3.6, 0],
    ["environment.bush_01", -1.2, -7.5, 60],
    ["environment.rock_01", -8, -5.5, 0],
    ["environment.fence_01", 3, -11.5, 0],
    ["environment.fence_01", 5, -11.5, 0],
    ["environment.fence_01", 1, -11.5, 0],
    ["environment.fence_01", -1, -11.5, 0],
    ["environment.fence_01", -3, -11.5, 0],
    ["prop.bench_01", 0, -2, 0],
    ["prop.street_lamp_01", 1.7, -2.3, 0],
    ["prop.trash_bin_01", -1.4, -2, 0],
    ["vehicle.bicycle_01", 3.4, -0.4, 60],
    ["character.human_female_01", 0.35, -1.92, 0, at(0, "Sit")],
    ["character.human_child_01", -1.2, 0.2, 160, at(0, "Wave")],
  ],
  camp: [
    ["prop.campfire_01", 0, 0, 0],
    ["prop.tent_01", -3.4, -2.2, -40],
    ["environment.log_01", 0, -1.7, 0],
    ["environment.log_01", 1.9, 0, 90],
    ["environment.pine_01", -6.5, -5, 0],
    ["environment.pine_01", -3, -7, 50],
    ["environment.pine_01", 0.5, -8.5, 20],
    ["environment.pine_01", 4, -6.5, 80],
    ["environment.pine_01", 7, -3.5, 10],
    ["environment.pine_01", -8, -0.5, 35],
    ["environment.tree_01", 5.5, -9.5, 0],
    ["environment.tree_01", -6, -9, 70],
    ["environment.rock_01", 3.6, -3, 0],
    ["environment.bush_01", -5, -2.8, 0],
    ["environment.bush_01", 5.6, -1.2, 30],
    ["prop.crate_01", -1.8, -2.9, 20],
    ["character.human_male_01", -0.4, -1.6, 0, at(0, "Sit")],
    ["character.human_female_01", -1.7, 0.4, 100, at(0, "Crouch")],
  ],
  depot: [
    ["environment.warehouse_01", 0, -15, 0],
    ["environment.container_01", -7, -3.5, 0],
    ["environment.container_01", -9.6, -3.5, 0],
    ["environment.container_01", -8.3, -3.5, 0, at(2.6)],
    ["vehicle.truck_01", 5.5, -5.5, 25],
    ["prop.crate_01", -2.6, -3.5, 10],
    ["prop.crate_01", -1.7, -3.7, -5],
    ["prop.crate_01", -2.2, -3.6, 30, at(0.8)],
    ["prop.oil_drum_01", -4.6, -4.4, 0],
    ["prop.oil_drum_01", -3.9, -4.5, 0],
    ["prop.oil_drum_01", -4.3, -3.8, 0],
    ["prop.traffic_cone_01", 1, 0.6, 0],
    ["prop.traffic_cone_01", 2.4, 1.4, 0],
    ["prop.cardboard_box_01", -1, -2.7, 15],
    ["character.human_male_01", -1.4, -1.2, 40, at(0, "Talk")],
    ["character.human_neutral_01", -0.3, -0.5, 215, at(0, "Idle")],
  ],
};

const SET_NAMES = () => ({
  living_room: t("Living room"),
  bedroom: t("Bedroom"),
  office: t("Office"),
  bar: t("Bar"),
  corridor: t("Corridor"),
  cafe_terrace: t("Café terrace"),
  street: t("City street"),
  park: t("Park"),
  camp: t("Forest camp"),
  depot: t("Industrial depot"),
});

export const SET_IDS = Object.freeze(Object.keys(LAYOUTS));

/** Every set as an Asset Browser row; `search` narrows them by name or id. */
export function listSets(search = "") {
  const names = SET_NAMES();
  const needle = String(search).trim().toLowerCase();
  return SET_IDS
    .map((id) => ({ id: `set.${id}`, name: names[id], kind: "set", tags: [], pieces: LAYOUTS[id].length }))
    .filter((row) => !needle || row.id.includes(needle) || row.name.toLowerCase().includes(needle));
}

const layoutOf = (setId) => LAYOUTS[String(setId).replace(/^set\./, "")] || null;

/** The catalog ids a set needs, each once. */
export function setAssetIds(setId) {
  return [...new Set((layoutOf(setId) || []).map(([key]) => `omnicam.${key}`))];
}

/** The turn, in 45-degree steps, that opens a set (built facing +Z) towards the viewer. */
export function facingYaw(eye, target) {
  if (!Array.isArray(eye) || !Array.isArray(target)) return 0;
  const [x, z] = [eye[0] - target[0], eye[2] - target[2]];
  return Math.hypot(x, z) < 1e-3 ? 0 : Math.round(Math.atan2(x, z) / (Math.PI / 4)) * 45;
}

/**
 * The Director operations that build a set: one parent locator, then every
 * piece in its space.
 * @param definitions Map of catalog id -> resolved AssetDefinition
 */
export function setOperations(set, definitions, { point = [0, 0, 0], yaw: turn = 0, seed } = {}) {
  const groupId = `${set.id.replace(".", "_")}_${seed}`;
  return [
    { type: "object.create", objectType: "null", id: groupId, name: set.name, position: point, rotation: [0, turn, 0], size: [1, 1, 1] },
    ...layoutOf(set.id).map(([key, x, z, yaw, options = {}], index) => ({
      type: "asset.instantiate",
      asset: definitions.get(`omnicam.${key}`),
      id: `${seed}_${index + 1}`,
      point: [x, options.y || 0, z],
      rotation: [0, yaw, 0],
      parentId: groupId,
      ...(options.clip ? { motion: { clip_id: options.clip } } : {}),
    })),
  ];
}
