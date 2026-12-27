import test from "node:test";
import assert from "node:assert/strict";
import { checkMessage, checkTitle } from "../../web-src/monitor/check-labels.js";

test("a title keeps its value, and an unknown one is shown as received", () => {
  assert.equal(checkTitle({ label: "Recommended video: Grey layout" }), "Recommended video: Grey layout");
  assert.equal(checkTitle({ label: "Video size: 1280x720" }), "Video size: 1280x720");
  assert.equal(checkTitle({ label: "Wan target length: 81 (4n+1)" }), "Wan target length: 81 (4n+1)");
  assert.equal(checkTitle({ id: "custom" }), "custom");
});

test("a message without a translation is shown as received", () => {
  assert.equal(checkMessage({ message: "The video is 640x360." }), "The video is 640x360.");
  assert.equal(checkMessage({}), "");
});
