// The slim reconstruction client that outlived the job scheduler: the disk
// cache. No start/status/stop/result, no clientId, no
// /reconstruction/jobs.

import assert from "node:assert/strict";
import test from "node:test";

import { ReconstructionClient } from "../../web-src/extractor/reconstruction/client.js";

function mockApi({ ok = true, status = 200, json = {}, text = "" } = {}) {
  const calls = [];
  return {
    calls,
    fetchApi: async (url, options = {}) => {
      calls.push({ url, options });
      return { ok, status, json: async () => json, text: async () => text };
    },
  };
}

test("ReconstructionClient only exposes the cache routes", () => {
  const client = new ReconstructionClient(mockApi());
  for (const gone of ["startJob", "getJobStatus", "stopJob", "getJobResult", "deleteJob", "start", "status", "stop", "result", "capabilities"]) {
    assert.equal(client[gone], undefined, `${gone} must be gone`);
  }
  for (const kept of ["clearCache", "deleteCacheEntry"]) {
    assert.equal(typeof client[kept], "function", `${kept} must stay`);
  }
});

test("clearCache and deleteCacheEntry hit the cache routes", async () => {
  const api = mockApi({ json: { cleared: true } });
  const client = new ReconstructionClient(api);
  await client.clearCache();
  await client.deleteCacheEntry("fp 7/aa");
  assert.deepEqual(api.calls.map((c) => [c.options.method, c.url]), [
    ["DELETE", "/majoor/omnicam/reconstruction/cache"],
    ["DELETE", "/majoor/omnicam/reconstruction/cache/fp%207%2Faa"],
  ]);
});

test("a structured error body surfaces its code and message", async () => {
  const api = mockApi({
    ok: false,
    status: 500,
    text: JSON.stringify({ error: { code: "CACHE_BUSY", message: "Cache is in use" } }),
  });
  await assert.rejects(
    () => new ReconstructionClient(api).clearCache(),
    /CACHE_BUSY|Cache is in use/,
  );
});
