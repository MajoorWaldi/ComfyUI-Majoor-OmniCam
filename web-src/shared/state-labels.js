// Display names of the job, health and preflight states.
//
// The state itself stays in English everywhere: it is compared in code, matched
// by CSS through data-state, and sent by the backend.

import { t } from "../i18n.js";

const LABELS = {
  IDLE: () => t("IDLE"),
  QUEUED: () => t("QUEUED"),
  PREPARING: () => t("PREPARING"),
  TRACKING: () => t("TRACKING"),
  SOLVING: () => t("SOLVING"),
  RECONSTRUCTING: () => t("RECONSTRUCTING"),
  REFINING: () => t("REFINING"),
  FINALIZING: () => t("FINALIZING"),
  STOPPING: () => t("STOPPING"),
  STOPPED: () => t("STOPPED"),
  CANCELLING: () => t("CANCELLING"),
  CANCELLED: () => t("CANCELLED"),
  COMPLETED: () => t("COMPLETED"),
  DONE: () => t("DONE"),
  FAILED: () => t("FAILED"),
  "NOT APPLIED": () => t("NOT APPLIED"),
  APPLIED: () => t("APPLIED"),
  OUTDATED: () => t("OUTDATED"),
  GOOD: () => t("GOOD"),
  WEAK: () => t("WEAK"),
  BAD: () => t("BAD"),
  OK: () => t("OK"),
  WARN: () => t("WARN"),
  OVER: () => t("OVER"),
  UNKNOWN: () => t("UNKNOWN"),
  PASS: () => t("PASS"),
  READY: () => t("READY"),
  WARNING: () => t("WARNING"),
  RISK: () => t("RISK"),
  BLOCKED: () => t("BLOCKED"),
};

export function stateLabel(state) {
  const key = String(state ?? "").toUpperCase();
  return Object.hasOwn(LABELS, key) ? LABELS[key]() : key;
}
