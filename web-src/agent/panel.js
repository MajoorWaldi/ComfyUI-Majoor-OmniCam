import { notifyCompletion } from "../director/completion-toast.js";
import { updateAgentFeedback } from "./feedback.js";
// The Director Agent tab: describe a shot, generate a bounded Preview
// against the live Director session, review the semantic diff, then Apply
// or discard (design spec section 32). The language model is whatever Load
// CLIP node is connected to the Director's `clip` input.
//
// Lazy-loaded: only imported the first time the AGENT tab is opened
// (web-src/director.js's onAgentFirstOpen), so it never adds to the eager
// production chunk.

import { t } from "../i18n.js";
import { agentSettings } from "../settings.js";
import { applyPlan, requestPlan } from "./plan-client.js";
import { planBlocker, runPlanRequest } from "./plan-run.js";

/** The backend answers in English; these are the failures a user can act on. */
function errorText(error) {
  if (error.code === "PLANNER_REASONING_TRUNCATED") return t("The model ran out of tokens while still reasoning. Raise Max output tokens in the OmniCam Agent settings, or connect a model that answers directly.");
  if (error.code === "PLANNER_OUTPUT_TRUNCATED") return t("The model's answer was cut off. Raise Max output tokens in the OmniCam Agent settings, or ask for a smaller change.");
  return error.message;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/** Walk up from a click target to the Agent panel action it represents. */
export function resolveAgentIntent(target) {
  if (!target || !target.closest) return null;
  const actBtn = target.closest("[data-agent-act]");
  if (actBtn) return { action: actBtn.dataset.agentAct };
  return null;
}

export function planChangesMarkup(changes) {
  if (!changes || !changes.length) return `<li class="oc-asset-empty">${t("No visible changes")}</li>`;
  return changes
    .map((change) => `<li>${escapeHtml(change.entity)} · ${escapeHtml(change.field)}</li>`)
    .join("");
}

export function createDirectorAgentPanel(ui, options = {}) {
  const root = ui.root;
  const api = options.api || ui.api || ui.app?.api;
  const app = options.app || ui.app;
  const el = (role) => root.querySelector(`[data-role="${role}"]`);

  const panel = el("agent-panel");
  const describeInput = el("agent-describe");
  const live = el("agent-live");
  const planList = el("agent-plan");
  const previewBtn = root.querySelector('[data-agent-act="preview"]');
  const applyBtn = root.querySelector('[data-agent-act="apply"]');
  const cancelBtn = root.querySelector('[data-agent-act="cancel"]');

  let state = "idle";
  let pendingPlan = null;
  let inFlightController = null;
  let disposed = false;

  function setHint(text, tone = state === "error" ? "error" : state === "stale" ? "warning" : "info") {
    updateAgentFeedback(root, {
      text: text || "", tone, busy: state === "planning" || state === "applying",
    });
  }

  function finishNotice(message, tone) {
    setHint(message, tone);
    notifyCompletion(ui, message, tone);
  }

  function render() {
    const busy = state === "planning" || state === "applying";
    if (previewBtn) previewBtn.disabled = busy;
    if (applyBtn) applyBtn.disabled = !pendingPlan || busy || pendingPlan.truncated || state === "stale";
    if (cancelBtn) cancelBtn.disabled = !pendingPlan && state !== "planning";
    if (describeInput) describeInput.disabled = busy;

    if (planList) planList.innerHTML = pendingPlan ? planChangesMarkup(pendingPlan.changes) : "";

    if (live && state !== "planning") {
      live.hidden = true;
      live.textContent = "";
    }

    if (state === "planning") setHint(t("Planning..."));
    else if (state === "applying") setHint(t("Applying..."));
    else if (state === "stale") setHint(t("The Director changed after this preview. Generate a new preview."));
    else if (state === "preview_ready") {
      const description = pendingPlan?.description || "";
      const warnings = pendingPlan?.warnings || [];
      setHint(warnings.length ? [description, ...warnings.map((warning) => `⚠ ${warning}`)].join(" ") : description, warnings.length ? "warning" : "success");
    }
  }

  function setState(next) {
    state = next;
    render();
  }

  /** The step being planned and what the model has written of it so far. */
  function showProgress({ step, steps, text }) {
    if (disposed || state !== "planning") return;
    setHint(t("Planning, step {step} of {steps}...", { step, steps }));
    if (!live) return;
    live.hidden = !text;
    live.textContent = text;
    live.scrollTop = live.scrollHeight;
  }

  async function generatePreview() {
    if (state === "planning" || state === "applying") return;
    const instruction = String(describeInput?.value || "").trim();
    if (!instruction) return;

    const sessionId = ui.agentBridge?.sessionId;
    if (!sessionId) {
      setState("error");
      finishNotice(t("Agent session is not ready yet."), "error");
      return;
    }

    const blocker = planBlocker(ui.node);
    if (blocker) {
      setState("error");
      finishNotice(blocker, "error");
      return;
    }

    const controller = new AbortController();
    inFlightController = controller;

    pendingPlan = null;
    setState("planning");

    const settings = agentSettings();
    try {
      const { request_id: requestId } = await requestPlan(api, {
        sessionId,
        instruction,
        maxPlannerSteps: settings.maxPlannerSteps,
        maxOutputTokens: settings.maxOutputTokens,
      }, { signal: controller.signal });
      const result = await runPlanRequest({ node: ui.node, app, api, requestId, signal: controller.signal, onProgress: showProgress });

      if (disposed || inFlightController !== controller) return;
      if (result.error) throw Object.assign(new Error(errorText(result.error)), { code: result.error.code });

      if (result.finished) {
        pendingPlan = null;
        setState("idle");
        finishNotice(result.message || t("The Agent finished without a change."), "success");
        return;
      }

      pendingPlan = {
        planId: result.plan_id,
        description: result.description,
        changes: result.changes || [],
        warnings: result.warnings || [],
        truncated: Boolean(result.truncated),
      };
      setState(pendingPlan.truncated ? "error" : "preview_ready");
      if (pendingPlan.truncated) finishNotice(t("Preview was truncated; Apply is disabled for safety."), "error");
      else notifyCompletion(ui,
        [pendingPlan.description || t("No visible changes"), ...pendingPlan.warnings].join(" "),
        pendingPlan.warnings.length ? "warning" : "success");
    } catch (error) {
      if (disposed || error?.name === "AbortError") return;
      pendingPlan = null;
      setState("error");
      finishNotice(error?.message || t("Preview failed"), "error");
    }
  }

  async function applyPending() {
    if (!pendingPlan || state === "applying" || pendingPlan.truncated) return;
    const planId = pendingPlan.planId;
    setState("applying");
    try {
      await applyPlan(api, planId);
      if (disposed) return;
      pendingPlan = null;
      setState("idle");
      finishNotice(t("Applied."), "success");
    } catch (error) {
      if (disposed) return;
      if (error?.code === "STALE_PLAN") {
        pendingPlan = null;
        setState("stale");
        notifyCompletion(ui, t("The Director changed after this preview. Generate a new preview."), "warning");
        return;
      }
      setState("error");
      finishNotice(error?.message || t("Apply failed"), "error");
    }
  }

  function discardPending() {
    inFlightController?.abort?.();
    pendingPlan = null;
    setState("idle");
    setHint("");
  }

  /** Grows the describe textarea to fit its content; the CSS max-height on
   * .oc-agent-describe caps it and switches to internal scrolling beyond
   * that, so this never has to clamp anything itself. */
  function autoGrowDescribe() {
    if (!describeInput) return;
    describeInput.style.height = "auto";
    describeInput.style.height = `${describeInput.scrollHeight}px`;
  }

  function onClick(event) {
    const intent = resolveAgentIntent(event.target);
    if (!intent) return;
    if (intent.action === "preview") return void generatePreview();
    if (intent.action === "apply") return void applyPending();
    if (intent.action === "cancel") return discardPending();
  }

  panel?.addEventListener("click", onClick);
  describeInput?.addEventListener("input", autoGrowDescribe);
  render();

  return {
    get state() {
      return state;
    },
    dispose() {
      disposed = true;
      updateAgentFeedback(root);
      inFlightController?.abort?.();
      panel?.removeEventListener("click", onClick);
      describeInput?.removeEventListener("input", autoGrowDescribe);
    },
  };
}
