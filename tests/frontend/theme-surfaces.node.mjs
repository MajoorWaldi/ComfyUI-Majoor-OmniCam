import assert from "node:assert/strict";
import test from "node:test";

import { downstreamNodes, inputOrigin, namedInputOrigin } from "../../web-src/graph-links.js";
import { CSS_TOKEN_VARS, MEDIA_SURFACE_VARS } from "../../web-src/shared/tokens.js";
import { DIRECTOR_STYLES } from "../../web-src/template/styles.js";

// OmniCam text follows the ComfyUI theme. White text on a themed surface is
// unreadable on the light palette, which is how most of the menus broke.
test("themed selects, menus and hovers never force white text", () => {
  for (const line of DIRECTOR_STYLES.split("\n")) {
    if (!/select option|\.menu-panel|toolbar-menu|button:hover\{|scene-item/.test(line)) continue;
    assert.doesNotMatch(line, /color:#fff/i, line.trim().slice(0, 120));
  }
});

test("chrome over the viewport redeclares surfaces, text and their aliases", () => {
  assert.match(DIRECTOR_STYLES, /\.viewport-wrap,\.majoor-omnicam \.camera-preview-strip\{color-scheme:dark;/);
  // Aliases resolve where they are declared, so redeclaring only the primaries
  // would leave --oc-text on the light value.
  for (const token of ["--oc-text-primary", "--oc-text", "--oc-panel", "--oc-ok-text"]) {
    assert.match(CSS_TOKEN_VARS, new RegExp(`${token}:`));
    assert.match(MEDIA_SURFACE_VARS, new RegExp(`${token}:`));
  }
  assert.doesNotMatch(MEDIA_SURFACE_VARS, /var\(--(input-text|comfy)/);
});

test("connections are read through the node, never through input.link", () => {
  const origin = { id: 1 };
  const target = { id: 2 };
  const node = {
    graph: {},
    inputs: [{ get link() { throw new Error("deprecated"); }, name: "Video" }],
    outputs: [{}, {}, {}],
    getInputNode: (index) => (index === 0 ? origin : null),
    getOutputNodes: (index) => [[target], null, [target, origin]][index],
  };
  assert.equal(inputOrigin(node, 0), origin);
  assert.equal(namedInputOrigin(node, "video"), origin);
  assert.equal(namedInputOrigin(node, "audio"), null);
  assert.deepEqual(downstreamNodes(node), [target, origin]);
  assert.deepEqual(downstreamNodes({ outputs: [{}] }), [], "a node outside a graph feeds nothing");
});
