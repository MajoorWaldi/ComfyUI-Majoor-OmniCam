// Which frames a storyboard shows, and how the sheet is laid out: one still per
// authored beat, plus a numbered plan view. Pure 2D canvas work; the stills
// themselves are rendered by ../stills.js.

import { sampleObjectWorldTransform } from "./core.js";

const MAX_STILLS = 11;
const COLUMNS = 3;
const GAP = 16;
const CAPTION = 30;
const INK = "#e6e8ec";
const MUTED = "#9aa1ac";

/** First and last frames, camera keys and cuts, thinned evenly when there are too many. */
export function storyboardFrames({ durationFrames, keyframes = [], cuts = [], limit = MAX_STILLS }) {
  const last = Math.max(0, Math.round(durationFrames) - 1);
  const beats = [0, last, ...keyframes.map((key) => key.frame), ...cuts.map((cut) => cut.start)]
    .map(Math.round)
    .filter((frame) => frame >= 0 && frame <= last);
  const frames = [...new Set(beats)].sort((a, b) => a - b);
  if (frames.length <= limit) return frames;
  return Array.from({ length: limit }, (_, index) => frames[Math.round((index * (frames.length - 1)) / (limit - 1))]);
}

export function sheetLayout(count, cellWidth, cellHeight) {
  const cells = count + 1;
  const columns = Math.min(COLUMNS, cells);
  const rows = Math.ceil(cells / columns);
  const step = [cellWidth + GAP, cellHeight + CAPTION + GAP];
  return {
    width: GAP + columns * step[0],
    height: GAP + rows * step[1],
    cells: Array.from({ length: cells }, (_, index) => ({
      x: GAP + (index % columns) * step[0],
      y: GAP + Math.floor(index / columns) * step[1],
    })),
  };
}

function footprint(objects, object, frame) {
  const { position, size, rotation } = sampleObjectWorldTransform(objects, object, frame);
  const yaw = ((rotation?.[1] || 0) * Math.PI) / 180;
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => {
    const x = (sx * Math.abs(size[0])) / 2;
    const z = (sz * Math.abs(size[2])) / 2;
    return [position[0] + x * cos + z * sin, position[2] - x * sin + z * cos];
  });
}

/** Maps world X/Z to the plan's pixels, keeping every point and the aspect. */
export function planTransform(points, width, height, margin = 28) {
  const xs = points.map((point) => point[0]);
  const zs = points.map((point) => point[1]);
  const [minX, maxX, minZ, maxZ] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  const scale = Math.min(
    (width - 2 * margin) / Math.max(1, maxX - minX),
    (height - 2 * margin) / Math.max(1, maxZ - minZ),
  );
  return ([x, z]) => [
    width / 2 + (x - (minX + maxX) / 2) * scale,
    height / 2 + (z - (minZ + maxZ) / 2) * scale,
  ];
}

/** Top-down diagram: object footprints, the camera path, and each still's position. */
export function drawPlan(context, { objects, stills, path, width, height }) {
  const solid = objects.filter((object) => object.enabled !== false
    && !["null", "ground", "sun_light", "point_light", "spot_light"].includes(object.type));
  const frame = stills[0]?.frame || 0;
  const shapes = solid.map((object) => ({ object, corners: footprint(objects, object, frame) }));
  const ground = (vector) => [vector[0], vector[2]];
  const cameras = stills.map((still) => ground(still.camera.position));
  const place = planTransform([...cameras, ...path.map(ground), ...shapes.flatMap((shape) => shape.corners), [0, 0]], width, height);
  const trace = (points) => points.forEach((point, index) => {
    const [x, y] = place(point);
    if (index) context.lineTo(x, y); else context.moveTo(x, y);
  });

  context.save();
  context.fillStyle = "#1b1e24";
  context.fillRect(0, 0, width, height);
  context.lineWidth = 1.5;
  context.font = "12px system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  for (const { object, corners } of shapes) {
    context.beginPath();
    trace(corners);
    context.closePath();
    context.fillStyle = "#3a404b";
    context.strokeStyle = MUTED;
    context.fill();
    context.stroke();
    const [x, y] = place(ground(sampleObjectWorldTransform(objects, object, frame).position));
    context.fillStyle = INK;
    context.fillText(String(object.name || object.id).slice(0, 18), x, y);
  }
  context.strokeStyle = "#4aa3ef";
  context.beginPath();
  trace(path.map(ground));
  context.stroke();
  stills.forEach((still, index) => {
    const [x, y] = place(cameras[index]);
    const [tx, ty] = place(ground(still.camera.target));
    const reach = Math.max(1, Math.hypot(tx - x, ty - y));
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + ((tx - x) / reach) * 24, y + ((ty - y) / reach) * 24);
    context.stroke();
    context.beginPath();
    context.arc(x, y, 9, 0, Math.PI * 2);
    context.fillStyle = "#4aa3ef";
    context.fill();
    context.fillStyle = "#0d1117";
    context.fillText(String(index + 1), x, y);
  });
  context.restore();
}

export function drawSheet(context, { layout, stills, objects, path, cellWidth, cellHeight, planLabel }) {
  context.fillStyle = "#101216";
  context.fillRect(0, 0, layout.width, layout.height);
  context.font = "14px system-ui, sans-serif";
  context.textBaseline = "top";
  stills.forEach((still, index) => {
    const { x, y } = layout.cells[index];
    context.drawImage(still.image, x, y, cellWidth, cellHeight);
    context.fillStyle = INK;
    context.fillText(`${index + 1}  ${still.caption}`, x, y + cellHeight + 8);
  });
  const { x, y } = layout.cells[stills.length];
  context.save();
  context.translate(x, y);
  drawPlan(context, { objects, stills, path, width: cellWidth, height: cellHeight });
  context.restore();
  context.fillStyle = INK;
  context.fillText(planLabel, x, y + cellHeight + 8);
}
