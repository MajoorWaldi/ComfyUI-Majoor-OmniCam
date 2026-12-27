// Where people sit in a vehicle, in its own space: metres, +X on its left, +Z ahead.
// The models are built by omnicam/assets/builtin/vehicles.py.

import { MODEL_UNIT } from "../../assets/instantiate.js";

const FITTED = {
  sedan_01: { size: [2.08, 1.42, 4.4], seat: [0.36, 0.1, -0.08] },
  taxi_01: { size: [2.08, 1.56, 4.4], seat: [0.36, 0.1, -0.08] },
  suv_01: { size: [2.08, 1.72, 4.7], seat: [0.36, 0.3, -0.33] },
  van_01: { size: [2.04, 2.29, 5.2], seat: [0.45, 0.6, 1.5] },
  truck_01: { size: [2.45, 3.54, 8.43], seat: [0.55, 1.1, 2.9] },
  bus_01: { size: [2.57, 3.11, 11.06], seat: [0.6, 0.9, 4.6] },
  motorcycle_01: { size: [0.74, 1.07, 2.08], seat: [0, 0.48, -0.1] },
  bicycle_01: { size: [0.54, 1.03, 1.72], seat: [0, 0.57, -0.15] },
  rowboat_01: { size: [1.41, 0.54, 3.6], seat: [0, 0.02, -0.9] },
};

/** Size and driving seat of a scene object, in metres. */
export function vehicleFit(object) {
  const scale = Math.abs(object.size?.[0] ?? 1);
  const known = FITTED[String(object.asset_id || "").split(".").pop()];
  if (known) {
    const factor = (scale * MODEL_UNIT) / Math.max(...known.size);
    return { size: known.size.map((v) => v * factor), seat: known.seat.map((v) => v * factor) };
  }
  // An imported vehicle: only its longest side is known, taken as its length.
  const length = scale * MODEL_UNIT;
  return { size: [length * 0.42, length * 0.34, length], seat: [length * 0.085, length * 0.03, 0] };
}
