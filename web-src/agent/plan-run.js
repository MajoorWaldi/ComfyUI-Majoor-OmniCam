// Runs one planning request as a partial ComfyUI execution ending at the
// Director. ComfyUI loads whatever is connected to `clip`, waits its turn
// behind a running render, and returns the plan in the node's ui output.

import { executionIds } from "../execution-path.js";
import {
  cancelExtractorJob, queueAndCapturePromptId, waitForPromptSubmissionIdle,
} from "../extractor/queue/execution.js";
import { t } from "../i18n.js";
import { AGENT_PROGRESS_EVENT } from "./protocol.js";

const REQUEST_WIDGET = "agent_request";
export const PLAN_OUTPUT_KEY = "omnicam_agent_plan";

function failure(message, code = "PLANNER_FAILED") {
  return Object.assign(new Error(message), { code });
}

/** Why this Director cannot plan right now, or "" when it can. */
export function planBlocker(node) {
  if (!executionIds(node).length) return t("ComfyUI cannot run this Director: its subgraph is not used in the workflow.");
  const clip = (node?.inputs || []).findIndex((input) => input.name === "clip");
  if (clip < 0 || !node.isInputConnected(clip)) return t("Connect a Load CLIP node with a text-generation model to the Director's clip input.");
  return "";
}

/**
 * @param {{node: object, app: object, api: object, requestId: string, signal?: AbortSignal, onProgress?: Function, idle?: object}} params
 * @returns {Promise<object>} the plan (or finish message) the node produced.
 */
export async function runPlanRequest({ node, app, api, requestId, signal, onProgress, idle }) {
  if (!(await waitForPromptSubmissionIdle(app, idle))) {
    throw failure(t("ComfyUI is still sending another prompt. Press Preview again in a moment."));
  }
  signal?.throwIfAborted?.();

  const widget = node.widgets?.find((item) => item.name === REQUEST_WIDGET);
  if (!widget) throw failure(t("Reload the page to use the Agent."));

  let promptId = "";
  let settle;
  const early = [];
  const outcome = new Promise((resolve, reject) => { settle = { resolve, reject }; });
  // The prompt can be rejected before anything awaits this.
  outcome.catch(() => {});

  const onExecuted = (event) => {
    const plan = event.detail?.output?.[PLAN_OUTPUT_KEY]?.[0];
    if (plan?.request_id === requestId) settle.resolve(plan);
  };
  const onStep = (event) => {
    if (event.detail?.request_id === requestId) onProgress?.(event.detail);
  };
  const onEnded = (event) => {
    const detail = event.detail || {};
    // The run can end before the /prompt response has given us its id.
    if (!promptId) return void early.push(event);
    if (String(detail.prompt_id) !== promptId) return;
    settle.reject(failure(detail.exception_message || t("The run ended without a plan.")));
  };
  const onAbort = () => {
    settle.reject(new DOMException("Cancelled", "AbortError"));
    if (promptId) cancelExtractorJob(api, promptId).catch((error) => console.warn("[OmniCam] Agent cancel failed", error));
  };

  api.addEventListener("executed", onExecuted);
  api.addEventListener(AGENT_PROGRESS_EVENT, onStep);
  for (const name of ["execution_error", "execution_interrupted", "execution_success"]) api.addEventListener(name, onEnded);
  signal?.addEventListener("abort", onAbort);

  // Read only by our own prompt: the widget value itself stays empty, so the
  // id never reaches a saved workflow or the next ordinary run. A subgraph used
  // several times shares this widget and reads it once per use.
  const targets = executionIds(node);
  const serializeValue = widget.serializeValue;
  let reads = targets.length;
  widget.serializeValue = () => (reads-- > 0 ? requestId : "");

  try {
    let accepted;
    try {
      ({ accepted, promptId } = await queueAndCapturePromptId(app, api, [targets[0]], {
        intent: { trigger_source: "omnicam_agent" },
      }));
    } finally {
      widget.serializeValue = serializeValue;
    }
    if (!accepted || !promptId) throw failure(t("ComfyUI refused the Agent run. Check the workflow for errors."));
    if (signal?.aborted) onAbort();
    for (const event of early) onEnded(event);
    return await outcome;
  } finally {
    api.removeEventListener("executed", onExecuted);
    api.removeEventListener(AGENT_PROGRESS_EVENT, onStep);
    for (const name of ["execution_error", "execution_interrupted", "execution_success"]) api.removeEventListener(name, onEnded);
    signal?.removeEventListener("abort", onAbort);
  }
}
