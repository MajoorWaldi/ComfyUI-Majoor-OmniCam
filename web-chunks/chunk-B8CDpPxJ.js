import { O as l, H as d } from "./chunk-eDH1quSt.js";
import { b$ as p, c0 as f } from "./chunk-Sbetvqe0.js";
function v(o) {
  return (a) => {
    if (!a.ctrlKey)
      for (let r = a.composedPath?.()[0] || a.target; r && r !== o; r = r.parentNode) {
        if (!(r instanceof HTMLElement)) continue;
        const e = getComputedStyle(r);
        if (/(auto|scroll)/.test(e.overflowY) && r.scrollHeight - r.clientHeight > 1) {
          const t = r.scrollTop <= 0, i = r.scrollTop + r.clientHeight >= r.scrollHeight - 1;
          (a.deltaY < 0 && !t || a.deltaY > 0 && !i) && a.stopPropagation();
          return;
        }
        if (/(auto|scroll)/.test(e.overflowX) && r.scrollWidth - r.clientWidth > 1 && a.deltaX !== 0) {
          a.stopPropagation();
          return;
        }
      }
  };
}
function m(o) {
  return o instanceof HTMLImageElement || o instanceof HTMLVideoElement || o instanceof HTMLCanvasElement;
}
function u(o) {
  const a = o?.element;
  return a ? m(a) ? a : a.querySelector?.("img, video, canvas") ?? null : null;
}
function w(o) {
  if (!o) return null;
  const a = o.imgs;
  if (Array.isArray(a) && a.length) {
    const r = typeof o.imageIndex == "number" ? o.imageIndex : a.length - 1, e = a[Math.max(0, Math.min(a.length - 1, r))] ?? a[a.length - 1] ?? null;
    if (m(e)) return e;
  }
  for (const r of o.widgets || []) {
    const e = u(r);
    if (e) return e;
  }
  return null;
}
function x(o) {
  return o instanceof HTMLVideoElement ? [o.videoWidth, o.videoHeight] : o instanceof HTMLImageElement ? [o.naturalWidth, o.naturalHeight] : [o.width, o.height];
}
async function j(o, a, r = 512) {
  if (!o || !a) return !1;
  if (o instanceof HTMLImageElement && !o.complete)
    try {
      await o.decode?.();
    } catch {
    }
  if (o instanceof HTMLVideoElement && o.readyState < 2) return !1;
  const [e, t] = x(o);
  if (!e || !t) return !1;
  const i = Math.min(1, r / Math.max(e, t)), n = Math.max(1, Math.round(e * i)), c = Math.max(1, Math.round(t * i));
  a.width = n, a.height = c;
  const s = a.getContext("2d");
  return s ? (s.drawImage(o, 0, 0, n, c), !0) : !1;
}
const g = '<svg class="oc-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle class="oc-mark-disc" cx="16" cy="16" r="16"/><circle class="oc-mark-ring" cx="16" cy="16" r="7.6"/><circle class="oc-mark-core" cx="16" cy="16" r="5.8"/></svg>';
function y(o) {
  return `<div class="oc-heading"><span class="oc-brand">${g}</span><span class="oc-title">${o}</span><span class="oc-version">v${l}</span></div>`;
}
const k = `
  .majoor-omnicam{
    ${p}
    ${d}
    --oc-radius:6px;--oc-radius-sm:4px;
    font:12px/1.35 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
    background:var(--oc-bg-app);border-color:var(--oc-border-default);color:var(--oc-text-primary);
  }
  .majoor-omnicam .viewport-wrap,.majoor-omnicam .camera-preview-strip{${f}color:var(--oc-text)}
  .majoor-omnicam *{box-sizing:border-box}
  .majoor-omnicam ::placeholder{color:var(--oc-text-dim);opacity:1}
  .majoor-omnicam *::-webkit-scrollbar{width:6px;height:6px}
  .majoor-omnicam *::-webkit-scrollbar-track{background:transparent;border-radius:3px}
  .majoor-omnicam *::-webkit-scrollbar-thumb{background:var(--oc-scroll-thumb);border-radius:3px}
  .majoor-omnicam button:focus-visible,.majoor-omnicam input:focus-visible,
  .majoor-omnicam textarea:focus-visible,.majoor-omnicam summary:focus-visible,
  .majoor-omnicam select:focus-visible,.majoor-omnicam [tabindex]:focus-visible{
    outline:2px solid var(--oc-accent);outline-offset:2px;
  }
  .majoor-omnicam .oc-header{display:flex;align-items:center;gap:9px;padding:9px 12px;background:var(--oc-panel);border-bottom:1px solid var(--oc-line)}
  .majoor-omnicam .oc-heading{display:flex;align-items:center;gap:9px;min-width:0}
  .majoor-omnicam .oc-brand{display:flex;align-items:center;justify-content:center;flex:none;width:26px;height:26px;border-radius:6px;background:transparent;border:0;color:var(--oc-text);line-height:0}
  .majoor-omnicam .oc-title{font-size:14px;font-weight:650;letter-spacing:.01em}
  .majoor-omnicam .oc-version{font-size:11px;font-weight:500;color:var(--oc-text-faint);white-space:nowrap;align-self:flex-end;margin-bottom:1px}
  .majoor-omnicam .oc-mark{display:block;width:20px;height:20px}.majoor-omnicam .oc-mark-disc{fill:#031228}.majoor-omnicam .oc-mark-ring{fill:#f7f6ff}.majoor-omnicam .oc-mark-core{fill:#8873fd}
  .majoor-omnicam .oc-status-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 11px;border-radius:999px;background:var(--oc-ok-bg);border:1px solid var(--oc-ok-line);color:var(--oc-ok-text);font-size:11px;font-weight:600;white-space:nowrap}
  .majoor-omnicam .oc-status-dot{width:7px;height:7px;border-radius:50%;background:currentColor;flex:none}
  .majoor-omnicam .oc-card{display:flex;flex-direction:column;gap:6px;padding:9px;background:var(--oc-panel);border:1px solid var(--oc-line);border-radius:var(--oc-radius)}
  .majoor-omnicam .oc-section{color:var(--oc-text-faint);font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase}
  .majoor-omnicam .oc-field-row{display:flex;align-items:center;gap:6px}
  .majoor-omnicam .oc-empty{padding:12px;border:1px dashed var(--oc-line);border-radius:var(--oc-radius-sm);color:var(--oc-text-dim);text-align:center}
  .majoor-omnicam .oc-path-diagnostics{display:flex;flex-direction:column;gap:3px;margin:2px 0 6px;font-size:11px;line-height:1.35}
  .majoor-omnicam .oc-diagnostic{color:var(--oc-text-dim)}
  .majoor-omnicam .oc-diagnostic-warning{color:var(--oc-warn-text)}
  .majoor-omnicam .oc-diagnostic-notice{color:var(--oc-text-dim)}
  .majoor-omnicam .oc-diagnostic-info{color:var(--oc-text-faint)}
  .majoor-omnicam .oc-diagnostic-ok{color:var(--oc-text-faint)}
`;
export {
  k as S,
  y as b,
  j as d,
  v as p,
  w as u
};
