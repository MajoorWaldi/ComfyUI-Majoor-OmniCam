const r = /* @__PURE__ */ new WeakMap();
function d(t, n) {
  if (!t) return () => {
  };
  const e = r.get(t) || /* @__PURE__ */ new Set();
  return r.set(t, e), e.add(n), () => e.delete(n);
}
function l(t) {
  for (const n of [...r.get(t) || []]) n();
}
function i(t, n) {
  return n >= 0 && t?.graph && t.getInputNode?.(n) || null;
}
function v(t, n) {
  return i(t, (t?.inputs || []).findIndex((e) => String(e?.name).toLowerCase() === n));
}
function b(t) {
  return t?.graph ? [...new Set((t.outputs || []).flatMap((n, e) => t.getOutputNodes?.(e) || []))] : [];
}
const c = /* @__PURE__ */ new WeakMap();
function p(t) {
  let n = c.get(t);
  if (n) return n;
  n = /* @__PURE__ */ new Set(), c.set(t, n);
  const e = t.onConnectionChange;
  return t.onConnectionChange = function(o) {
    const a = e?.apply(this, arguments);
    for (const u of [...n])
      try {
        u(o);
      } catch (s) {
        console.warn("[OmniCam] graph connection watcher failed", s);
      }
    return a;
  }, n;
}
function m(t, n) {
  const e = t?.graph;
  if (!e || typeof n != "function") return () => {
  };
  const o = p(e);
  return o.add(n), () => o.delete(n);
}
const w = `
  --oc-bg-app: var(--bg-color, #0B1018);
  --oc-bg-panel: var(--comfy-menu-bg, #111827);
  --oc-bg-control: var(--comfy-input-bg, #151D2A);
  --oc-bg-sunken: var(--comfy-input-bg, #080C14);
  --oc-border-default: var(--border-color, #263143);
  --oc-border-subtle: var(--border-color, #1B2433);
  --oc-text-primary: var(--fg-color, var(--input-text, #F1F4FA));
  --oc-text-secondary: var(--input-text, #B4BDCD);
  --oc-text-muted: var(--input-text, #98A3B8);
`, f = "0.5.0", g = {
  version: f
}, C = g.version;
export {
  w as H,
  C as O,
  l as a,
  b as d,
  i,
  v as n,
  d as o,
  m as w
};
