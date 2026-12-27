// How animals take part in an action: what they can do, how fast, and riding them.
// The clips are built by omnicam/assets/builtin/animals.py, whose _pace() uses the
// same speeds.

import { isAnimal, modelExtent } from "../shot-framing.js";

const GRAVITY = 9.81;
// Speed as a fraction of the pendulum speed of the legs, which grows with size.
const GAIT = { walk: { clip: "Walk", froude: 0.47 }, run: { clip: "Run", froude: 2.3 } };
const FLY = { clip: "Fly", speed: 6 };
// Clips a person has and an animal does not.
const CLIPS = { Talk: "Idle", Wave: "Idle", Crouch: "Sit", Hit: "Idle", Drive: "Sit" };
/** The saddle: height as a fraction of the model's, and place along its length from
 * the middle. The head reaches out, so the back sits behind the middle. */
const SADDLE = { horse_01: [0.69, -0.12], deer_01: [0.61, -0.1], lion_01: [0.77, 0.04], cow_01: [0.93, -0.11] };
/** From a rider's soles to the seat, in the Ride clip. */
const RIDER_LEG = 0.72;
const LOWEST_BACK = 0.9;

export { isAnimal };

export function animalGait(object, action) {
  if (action === "fly") return FLY;
  const gait = GAIT[action];
  return gait && { clip: gait.clip, speed: gait.froude * Math.sqrt((GRAVITY * modelExtent(object)[1]) / 2) };
}

export const animalClip = (clip) => CLIPS[clip] || clip;

/** Size and saddle, in the form vehicleFit() gives; null when too small to ride. */
export function mountFit(object) {
  const size = modelExtent(object);
  const [height, along] = SADDLE[String(object.asset_id || "").split(".").pop()] || [1, -0.09];
  const back = size[1] * height;
  return back < LOWEST_BACK ? null : { size, seat: [0, back - RIDER_LEG, size[2] * along] };
}
