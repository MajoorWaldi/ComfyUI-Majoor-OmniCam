// What an Agent needs to know before it writes a scene, in one answer: without
// it, every object costs a catalogue search and a small model runs out of steps.

const MAX_OBJECTS = 80;
const round = (values) => (values || []).map((value) => Number(Number(value).toFixed(2)));

/** The trip an animated object makes, so an Agent can frame or follow it. */
function travelOf({ keyframes }) {
  if (!(keyframes?.length > 1)) return {};
  const [first, last] = [keyframes[0], keyframes.at(-1)];
  return { moves: { fromFrame: first.frame, toFrame: last.frame, to: round(last.transform.position) } };
}

export function describeObjects(ui) {
  return (ui.state?.objects || []).slice(0, MAX_OBJECTS).map((object) => ({
    id: object.id,
    name: object.name,
    type: object.asset_id || object.type,
    position: round(object.position),
    rotation: round(object.rotation),
    ...travelOf(object),
    ...(object.parent_id ? { parentId: object.parent_id } : {}),
    ...(object.enabled === false ? { hidden: true } : {}),
  }));
}

export async function sceneContext(ui, catalog) {
  const { state } = ui;
  const camera = state.cameras?.find((item) => item.id === state.active_camera_id);
  const pose = camera?.keyframes?.[0]?.camera || camera?.camera || ui.camera;
  return {
    timeline: { duration_frames: state.duration_frames, fps: state.fps },
    camera: { id: state.active_camera_id, position: round(pose?.position), target: round(pose?.target), keyframes: camera?.keyframes?.length || 0 },
    objects: describeObjects(ui),
    catalogue: await catalog.describe(),
  };
}
