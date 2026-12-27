import test from "node:test";
import assert from "node:assert/strict";

import { applyPlan, requestPlan } from "../../web-src/agent/plan-client.js";

function makeApi(handler) {
  return {
    calls: [],
    async fetchApi(url, options) {
      const body = options?.body ? JSON.parse(options.body) : undefined;
      this.calls.push({ url, method: options?.method, body });
      return handler(url, options, body);
    },
  };
}

function ok(payload) {
  return { ok: true, status: 200, json: async () => payload };
}

test("requestPlan POSTs the instruction and its bounds, and nothing about a model", async () => {
  const api = makeApi(() => ok({ ok: true, request_id: "req_1" }));
  const result = await requestPlan(api, {
    sessionId: "sess_1",
    instruction: "lower the camera",
    maxPlannerSteps: 6,
    maxOutputTokens: 4096,
  });
  assert.equal(result.request_id, "req_1");
  const call = api.calls[0];
  assert.equal(call.url, "/majoor/omnicam/agent/v1/plan");
  assert.deepEqual(call.body, {
    session_id: "sess_1",
    instruction: "lower the camera",
    max_planner_steps: 6,
    max_output_tokens: 4096,
  });
});

test("applyPlan POSTs only plan_id", async () => {
  const api = makeApi(() => ok({ ok: true, revision: 3 }));
  const result = await applyPlan(api, "plan_1");
  assert.deepEqual(api.calls[0].body, { plan_id: "plan_1" });
  assert.equal(result.revision, 3);
});

test("a non-ok response raises with the structured error code", async () => {
  const api = makeApi(() => ({
    ok: false,
    status: 409,
    json: async () => ({ error: { code: "STALE_PLAN", message: "changed" } }),
  }));
  await assert.rejects(
    () => applyPlan(api, "plan_1"),
    (error) => {
      assert.equal(error.code, "STALE_PLAN");
      assert.equal(error.status, 409);
      return true;
    },
  );
});
