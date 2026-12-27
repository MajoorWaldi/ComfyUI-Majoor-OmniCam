// Plays a list of steps ("run there, throw the stone, get in the car, drive off")
// into keyframes. The caller says what happens; distances and speeds decide when.

import { sampleObjectTransform, sampleObjectWorldTransform } from "../core.js";
import { isPerson, stateBounds } from "../shot-framing.js";
import { animalClip, animalGait, isAnimal, mountFit } from "./animals.js";
import { flat, fromLocal, lerp, nearestAngle, toLocal, writeObjectKeys, yawTowards } from "./space.js";
import { vehicleFit } from "./vehicles.js";

export const MOVES = Object.freeze(["walk", "run", "fly", "move"]);
/** Actions that only play a clip where the character stands. */
export const POSES = Object.freeze({ wait: "Idle", idle: "Idle", talk: "Talk", wave: "Wave", sit: "Sit", crouch: "Crouch", hit: "Hit", eat: "Eat" });
export const ACTIONS = Object.freeze([...MOVES, "throw", "enter", "drive", "exit", ...Object.keys(POSES)]);

// The ground speed, in m/s, at which the clip's feet do not slide.
const GAIT = { walk: { clip: "Walk", speed: 1.4 }, run: { clip: "Run", speed: 4.2 } };
const MOVE_SPEED = 3;
const DRIVE_SPEED = 9;
const DRIVE_DISTANCE = 20;
const TURN = 0.25;
const BOARDING = 0.9;
const THROW = { length: 1.2, windup: 0.36, release: 0.6, speed: 11 };
// Right hand of a 1.82 m person, at rest and through the Throw clip.
const HAND = { height: 1.82, carried: [-0.3, 0.98, 0.18], windup: [-0.42, 1.8, -0.25], release: [-0.32, 1.85, 0.6] };
const REACH = 0.9;
/** A thrower keeps this far from the target, if it was not closer already. */
const THROW_RANGE = 4;
/** Beyond this, the timeline is extended rather than the action sped up. */
const MAX_HIDDEN_PACE = 1.35;

const isLiving = (object) => isPerson(object) || isAnimal(object);
const fail = (code, message) => { throw Object.assign(new Error(message), { code }); };
const heightOf = (state, object, frame) => {
  const { min, max } = stateBounds(state.objects, object, frame);
  return max[1] - min[1];
};

function usable(state, id, role) {
  const object = state.objects.find((item) => item.id === id);
  if (!object) fail("UNKNOWN_OBJECT", `${role}: ${id} does not exist`);
  if (object.locked) fail("ENTITY_LOCKED", `${id} is locked`);
  if (object.parent_id) fail("PARENTED_OBJECT", `${id} is attached to ${object.parent_id}: detach it before moving it`);
  return object;
}

/** Size and seat of what someone gets into or onto. */
function rideFit(object) {
  const fit = isAnimal(object) ? mountFit(object) : vehicleFit(object);
  return fit || fail("BAD_VEHICLE", `${object.id} is too small to ride`);
}

/** Points along a drive that leaves straight ahead and ends facing its goal. */
function drivePath(from, yaw, to) {
  const reach = flat(from, to) * 0.45;
  const lead = fromLocal([0, 0, reach], from, yaw);
  const points = Array.from({ length: 25 }, (_, i) => {
    const u = i / 24;
    return lerp(lerp(from, lead, u), lerp(lead, to, u), u);
  });
  const lengths = [0];
  for (let i = 1; i < points.length; i += 1) lengths.push(lengths[i - 1] + flat(points[i - 1], points[i]));
  const total = lengths.at(-1);
  return {
    total,
    at(travelled) {
      const distance = Math.min(travelled, total);
      const next = Math.min(points.length - 1, Math.max(1, lengths.findIndex((length) => length >= distance)));
      const span = lengths[next] - lengths[next - 1] || 1;
      return { position: lerp(points[next - 1], points[next], (distance - lengths[next - 1]) / span), yaw: yawTowards(points[next - 1], points[next]) };
    },
  };
}

class Performance {
  constructor(state, actor, startFrame) {
    Object.assign(this, { state, actor, startFrame, time: 0, tracks: new Map(), clips: new Map(), vehicle: null, prop: null, lastGait: "walk" });
    this.keyNow(actor);
  }

  /** What the performance has done to an object so far, in seconds. */
  track(object) {
    if (!this.tracks.has(object)) {
      const { position, rotation } = sampleObjectTransform(object, this.startFrame);
      this.tracks.set(object, [{ time: 0, position: [...position], yaw: rotation[1] }]);
    }
    return this.tracks.get(object);
  }

  pose(object = this.actor) { return this.track(object).at(-1); }

  key(object, time, position, yaw) {
    const track = this.track(object);
    const turned = nearestAngle(yaw, track.at(-1).yaw);
    if (time <= track.at(-1).time) track[track.length - 1] = { time: track.at(-1).time, position, yaw: turned };
    else track.push({ time, position, yaw: turned });
  }

  /** Pins an object where it is, so that a later key does not start moving it now. */
  keyNow(object) { const { position, yaw } = this.pose(object); this.key(object, this.time, position, yaw); }

  play(object, clip, time, options = {}) {
    if (!object.character) return;
    if (!this.clips.has(object)) this.clips.set(object, []);
    const clips = this.clips.get(object).filter((item) => item.time < time);
    this.clips.set(object, [...clips, { clip: isAnimal(object) ? animalClip(clip) : clip, time, speed: 1, loop: true, ...options }]);
  }

  /** Where any object stands now; unlike pose(), leaves it out of the performance. */
  where(id, role) {
    const object = this.state.objects.find((item) => item.id === id);
    if (!object) fail("UNKNOWN_OBJECT", `${role}: ${id} does not exist`);
    if (this.tracks.has(object)) return { object, position: this.pose(object).position };
    const frame = this.startFrame + Math.round(this.time * (this.state.fps || 24));
    return { object, position: sampleObjectWorldTransform(this.state.objects, object, frame).position };
  }

  destination(to, next) {
    const here = this.pose().position;
    let goal, object;
    if (typeof to === "string") ({ object, position: goal } = this.where(to, "to"));
    else goal = [to[0], to.length > 2 ? to[1] : here[1], to.at(-1)];
    // Nobody ends up standing inside someone else.
    if (object) goal = this.stopShort(goal, goal, this.reachOf(object));
    else if (isLiving(this.actor)) {
      for (const other of this.state.objects) {
        if (other === this.actor || other === this.vehicle || other.enabled === false || !isLiving(other)) continue;
        goal = this.stopShort(goal, this.where(other.id).position, isAnimal(other) ? this.reachOf(other) : REACH);
      }
    }
    if (next?.action === "throw") goal = this.stopShort(goal, this.where(next.at, "at").position, THROW_RANGE);
    return [goal[0], typeof to === "string" ? here[1] : goal[1], goal[2]];
  }

  /** How close the actor comes to an object. */
  reachOf(object) {
    const own = isAnimal(this.actor) ? stateBounds(this.state.objects, this.actor, this.startFrame) : null;
    const reach = own ? Math.max(own.max[0] - own.min[0], own.max[2] - own.min[2]) / 2 + 0.4 : REACH;
    if (object.asset_kind === "vehicle") return reach + vehicleFit(object).size[0] / 2;
    if (!isAnimal(object)) return reach + 0.25;
    const { min, max } = stateBounds(this.state.objects, object, this.startFrame);
    return reach + Math.max(max[0] - min[0], max[2] - min[2]) / 2;
  }

  /** Pulls a goal back along the way there until it is `gap` away from `point`. */
  stopShort(goal, point, gap) {
    if (flat(goal, point) >= gap) return goal;
    const here = this.pose().position;
    for (let u = 0.98; u > 0; u -= 0.02) {
      const shorter = lerp(here, goal, u);
      if (flat(shorter, point) >= gap) return shorter;
    }
    return [...here];
  }

  move(action, to, speed) {
    const gait = isAnimal(this.actor) ? animalGait(this.actor, action) : GAIT[action];
    const from = this.pose();
    // Only a flight goes up or down for its own sake.
    const distance = action === "fly" ? Math.hypot(flat(from.position, to), to[1] - from.position[1]) : flat(from.position, to);
    if (distance < 0.05) return;
    const pace = speed || gait?.speed || MOVE_SPEED;
    const length = distance / pace;
    const yaw = flat(from.position, to) < 0.05 ? from.yaw : yawTowards(from.position, to);
    if (this.time === 0) this.key(this.actor, 0, from.position, yaw);
    else {
      this.keyNow(this.actor);
      const turn = Math.min(TURN, length / 3);
      this.key(this.actor, this.time + turn, lerp(from.position, to, turn / length), yaw);
    }
    if (gait) {
      this.play(this.actor, gait.clip, this.time, { speed: pace / gait.speed });
      this.lastGait = action;
    }
    this.time += length;
    this.key(this.actor, this.time, to, yaw);
  }

  hand(offset, position, yaw) {
    const scale = heightOf(this.state, this.actor, this.startFrame) / HAND.height;
    return fromLocal(offset.map((v) => v * scale), position, yaw);
  }

  takeProp(step) {
    if (step.prop) return usable(this.state, step.prop, "prop");
    const ids = new Set(this.state.objects.map((item) => item.id));
    let id = "stone";
    for (let n = 2; ids.has(id); n += 1) id = `stone_${n}`;
    const stone = {
      id, type: "sphere", name: "Stone", position: [0, 0, 0], rotation: [0, 0, 0], size: [0.13, 0.13, 0.13],
      color: "#6b6560", material_mode: "neutral", keyframes: [], enabled: true, locked: false,
    };
    this.state.objects.push(stone);
    return stone;
  }

  throwAt(step) {
    const from = this.pose();
    const { object: target, position: aim } = this.where(step.at, "at");
    const yaw = nearestAngle(yawTowards(from.position, aim), from.yaw);
    const prop = this.takeProp(step);
    // It has been in the hand since the start.
    this.tracks.set(prop, this.track(this.actor).map((key) => ({ ...key, position: this.hand(HAND.carried, key.position, key.yaw) })));
    this.keyNow(this.actor);
    this.keyNow(prop);
    this.key(this.actor, this.time + TURN, from.position, yaw);
    this.play(this.actor, "Throw", this.time, { loop: false });
    this.key(prop, this.time + THROW.windup, this.hand(HAND.windup, from.position, yaw), yaw);
    const release = this.hand(HAND.release, from.position, yaw);
    const leaves = this.time + THROW.release;
    this.key(prop, leaves, release, yaw);

    const bounds = stateBounds(this.state.objects, target, this.startFrame);
    const height = target.asset_kind === "vehicle" ? vehicleFit(target).size[1] : bounds.max[1] - bounds.min[1];
    const hit = [aim[0], aim[1] + height * 0.72, aim[2]];
    const facing = lerp(hit, release, Math.min(0.5, 0.2 / Math.max(0.2, flat(hit, release))));
    const flight = Math.max(0.3, flat(release, facing) / THROW.speed);
    const drop = (4.9 * flight ** 2) / 4;
    for (let i = 1; i <= 6; i += 1) {
      const u = i / 6;
      const point = lerp(release, facing, u);
      this.key(prop, leaves + flight * u, [point[0], point[1] + 4 * drop * u * (1 - u), point[2]], yaw);
    }
    const lands = leaves + flight;
    const ground = [...lerp(facing, release, Math.min(0.6, 0.5 / Math.max(0.5, flat(facing, release))))];
    const rest = aim[1] + Math.abs(prop.size?.[1] ?? 0.13) / 2;
    this.key(prop, lands + 0.25, [(facing[0] + ground[0]) / 2, rest + (facing[1] - rest) * 0.7, (facing[2] + ground[2]) / 2], yaw);
    this.key(prop, lands + 0.5, [ground[0], rest, ground[2]], yaw);
    if (isLiving(target) && !target.locked) {
      this.play(target, "Hit", lands, { loop: false });
      this.play(target, "Idle", lands + 1.2);
    }
    this.time += THROW.length;
    this.keyNow(this.actor);
  }

  enter(vehicle) {
    const { size, seat } = rideFit(vehicle);
    const { position, yaw } = this.pose(vehicle);
    const here = toLocal(this.pose().position, position, yaw);
    const side = seat[0] || Math.sign(here[0]) || 1;
    const out = Math.sign(side) * (size[0] / 2 + 0.5);
    // Coming from the other side, walk around the nearer end instead of through.
    const stops = [[out, 0, seat[2]]];
    if (here[0] * out < 0) {
      const end = Math.sign(here[2] || 1) * (size[2] / 2 + 0.6);
      stops.unshift([out, 0, end]);
      if (Math.abs(here[2]) < size[2] / 2) stops.unshift([-out, 0, end]);
    }
    for (const stop of stops) this.move(this.lastGait, fromLocal(stop, [position[0], this.pose().position[1], position[2]], yaw));
    this.keyNow(this.actor);
    this.play(this.actor, isAnimal(vehicle) ? "Ride" : "Drive", this.time + BOARDING * 0.35);
    this.time += BOARDING;
    this.key(this.actor, this.time, fromLocal(seat, position, yaw), yaw);
    this.vehicle = vehicle;
  }

  exit() {
    const { size, seat } = rideFit(this.vehicle);
    const { position, yaw } = this.pose(this.vehicle);
    this.keyNow(this.actor);
    this.play(this.actor, "Idle", this.time + BOARDING * 0.4);
    this.time += BOARDING;
    this.key(this.actor, this.time, fromLocal([(Math.sign(seat[0]) || 1) * (size[0] / 2 + 0.5), 0, seat[2]], position, yaw), yaw);
    this.vehicle = null;
  }

  drive(step) {
    const vehicle = this.vehicle || this.actor;
    const { seat } = rideFit(vehicle);
    const gait = isAnimal(vehicle) && animalGait(vehicle, step.action === "walk" ? "walk" : "run");
    const start = this.pose(vehicle);
    const goal = step.to === undefined ? fromLocal([0, 0, DRIVE_DISTANCE], start.position, start.yaw) : this.destination(step.to);
    goal[1] = start.position[1];
    const path = drivePath(start.position, start.yaw, goal);
    if (path.total < 0.05) return;
    // Pulls away over the first third, then holds its speed.
    const pullAway = path.total / 3;
    const speed = step.speed || gait?.speed || DRIVE_SPEED;
    const starting = (2 * pullAway) / speed;
    const length = starting + (path.total - pullAway) / speed;
    const steps = Math.max(6, Math.ceil(length * 6));
    this.keyNow(vehicle);
    if (vehicle !== this.actor) this.keyNow(this.actor);
    if (gait) {
      if (gait.clip === "Run") this.play(vehicle, "Walk", this.time);
      this.play(vehicle, gait.clip, this.time + (gait.clip === "Run" ? starting / 2 : 0), { speed: speed / gait.speed });
      this.play(vehicle, "Idle", this.time + length);
    }
    for (let i = 1; i <= steps; i += 1) {
      const t = (length * i) / steps;
      const { position, yaw } = path.at(t < starting ? pullAway * (t / starting) ** 2 : pullAway + (t - starting) * speed);
      this.key(vehicle, this.time + t, position, yaw);
      if (vehicle !== this.actor) this.key(this.actor, this.time + t, fromLocal(seat, position, yaw), yaw);
    }
    this.time += length;
  }

  run(step, next) {
    const { action } = step;
    if (this.vehicle && isAnimal(this.vehicle) && ["walk", "run"].includes(action)) { this.drive(step); return; }
    if (this.vehicle && !["drive", "exit", "wait", "idle"].includes(action)) this.exit();
    if (MOVES.includes(action)) this.move(action, this.destination(step.to, next), step.speed);
    else if (action === "throw") this.throwAt(step);
    else if (action === "enter") this.enter(usable(this.state, step.vehicle, "vehicle"));
    else if (action === "drive") this.drive(step);
    else if (action === "exit") { if (this.vehicle) this.exit(); }
    else {
      if (!this.vehicle) this.play(this.actor, POSES[action], this.time, { loop: action !== "hit" });
      this.time += step.seconds || 1;
      this.keyNow(this.actor);
      if (this.vehicle) this.keyNow(this.vehicle);
    }
  }
}

/**
 * Writes the keys and clips of `steps` into the draft state.
 * @returns {{ endFrame: number, pace: number, extended: boolean, objects: string[] }}
 *   `pace` above 1 means everything was sped up to fit; `extended`, that the
 *   timeline was made longer instead. A given `endFrame` is never overrun.
 */
export function perform(state, { objectId, steps, startFrame = 0, endFrame }) {
  const actor = usable(state, objectId, "objectId");
  let last = Math.min(endFrame ?? Infinity, (state.duration_frames || 1) - 1);
  if (startFrame >= last) fail("FRAME_OUT_OF_RANGE", `startFrame ${startFrame} leaves no time before frame ${last}`);
  if (actor.asset_kind !== "vehicle" && steps[0].action === "drive") fail("NOT_IN_VEHICLE", `${objectId} must "enter" a vehicle before it can drive`);
  const show = new Performance(state, actor, startFrame);
  for (const [index, step] of steps.entries()) {
    if (step.action === "throw" && isAnimal(actor)) fail("BAD_STEP", `${objectId} is an animal: it cannot throw`);
    if (step.action === "fly" && isPerson(actor)) fail("BAD_STEP", `${objectId} cannot fly: use "move"`);
    if (step.action === "drive" && !show.vehicle && actor.asset_kind !== "vehicle") {
      fail("NOT_IN_VEHICLE", `${objectId} must "enter" a vehicle before it can drive`);
    }
    show.run(step, steps[index + 1]);
  }
  const airborne = steps.at(-1).action === "fly" && show.pose().position[1] > 0.3;
  if (!show.vehicle && !airborne && [...MOVES, "throw"].includes(steps.at(-1).action)) show.play(actor, "Idle", show.time);

  const fps = state.fps || 24;
  const extended = endFrame === undefined && show.time * fps > MAX_HIDDEN_PACE * (last - startFrame);
  if (extended) {
    last = startFrame + Math.ceil(show.time * fps);
    state.duration_frames = last + 1;
  }
  const pace = Math.max(1, (show.time * fps) / (last - startFrame));
  const frameAt = (time) => Math.min(last, startFrame + Math.round((time * fps) / pace));
  for (const [object, track] of show.tracks) {
    if (!object.keyframes?.length && object.type === "sphere") object.position = [...track[0].position];
    writeObjectKeys(object, track.map(({ time, position, yaw }) => ({ frame: frameAt(time), position, yaw })));
  }
  for (const [object, clips] of show.clips) {
    const earlier = object.character.motion && startFrame > 0 ? [object.character.motion, ...(object.character.motion.then || [])] : [];
    const played = clips.map(({ clip, time, speed, loop }) => ({ clip_id: clip, start_frame: frameAt(time), speed: speed * pace, loop }));
    // Until its first clip here, a bystander keeps doing what it did.
    if (!earlier.length && played[0].start_frame > 0) earlier.push(object.character.motion || { clip_id: "Idle" });
    const [first, ...then] = [...earlier.filter((item) => (item.start_frame || 0) < played[0].start_frame), ...played];
    object.character.motion = { ...first, then };
  }
  return { endFrame: frameAt(show.time), pace, extended, objects: [...show.tracks.keys()].map((object) => object.id) };
}
