import { y as e } from "./chunk-Bm_76-Qn.js";
const n = {
  IDLE: () => e("IDLE"),
  QUEUED: () => e("QUEUED"),
  PREPARING: () => e("PREPARING"),
  TRACKING: () => e("TRACKING"),
  SOLVING: () => e("SOLVING"),
  RECONSTRUCTING: () => e("RECONSTRUCTING"),
  REFINING: () => e("REFINING"),
  FINALIZING: () => e("FINALIZING"),
  STOPPING: () => e("STOPPING"),
  STOPPED: () => e("STOPPED"),
  CANCELLING: () => e("CANCELLING"),
  CANCELLED: () => e("CANCELLED"),
  COMPLETED: () => e("COMPLETED"),
  DONE: () => e("DONE"),
  FAILED: () => e("FAILED"),
  "NOT APPLIED": () => e("NOT APPLIED"),
  APPLIED: () => e("APPLIED"),
  OUTDATED: () => e("OUTDATED"),
  GOOD: () => e("GOOD"),
  WEAK: () => e("WEAK"),
  BAD: () => e("BAD"),
  OK: () => e("OK"),
  WARN: () => e("WARN"),
  OVER: () => e("OVER"),
  UNKNOWN: () => e("UNKNOWN"),
  PASS: () => e("PASS"),
  READY: () => e("READY"),
  WARNING: () => e("WARNING"),
  RISK: () => e("RISK"),
  BLOCKED: () => e("BLOCKED")
};
function c(a) {
  const t = String(a ?? "").toUpperCase();
  return Object.hasOwn(n, t) ? n[t]() : t;
}
class N {
  constructor() {
    this.disposers = [];
  }
  /** Attach a listener that `dispose()` will detach. A null target is a no-op. */
  on(t, i, s, h) {
    t?.addEventListener && (t.addEventListener(i, s, h), this.disposers.push(() => {
      try {
        t.removeEventListener(i, s, h);
      } catch {
      }
    }));
  }
  /** Register a teardown that is not a DOM listener but shares this lifetime. */
  add(t) {
    typeof t == "function" && this.disposers.push(t);
  }
  /** Detach everything. Safe to call more than once. */
  dispose() {
    for (const t of this.disposers.splice(0))
      try {
        t();
      } catch {
      }
  }
  get size() {
    return this.disposers.length;
  }
}
function E(a, t, i = Number.POSITIVE_INFINITY) {
  const s = Math.max(0, Number(i || 1) - 1);
  return Math.max(0, Math.min(s, Math.round(Number(a || 0) * Math.max(1, Number(t || 24)))));
}
class p {
  constructor(t, {
    fps: i = 24,
    durationFrames: s = 1,
    onFrame: h = () => {
    },
    onMetadata: r = () => {
    },
    onError: o = () => {
    },
    errorMessage: u = () => "The video could not be played.",
    loop: d = !0,
    muted: m = !0
  } = {}) {
    this.video = t, this.fps = Number(i) || 24, this.durationFrames = Math.max(1, Number(s) || 1), this.frameCount = this.durationFrames, this.onFrame = h, this.onMetadata = r, this.onError = o, this.errorMessage = u, this.loop = !!d, this.muted = !!m, this.url = "", this.error = "", this.primed = !1, this.events = new N(), this._bind();
  }
  _bind() {
    if (!this.video) return;
    const t = (i, s) => this.events.on(this.video, i, s);
    t("timeupdate", () => this.onFrame(this.currentFrame())), t("loadedmetadata", () => {
      const i = Math.round((Number(this.video.duration) || 0) * this.fps);
      this.frameCount = Math.max(this.frameCount, i), this.durationFrames = this.frameCount, this.onMetadata({ frameCount: this.frameCount, fps: this.fps, duration: this.video.duration }), this.onFrame(this.currentFrame()), this.primeFirstFrame();
    }), t("loadeddata", () => {
      this.error = "", this.primeFirstFrame(), this.onFrame(this.currentFrame());
    }), t("error", () => {
      this.error = String(this.errorMessage(this.video?.error, this.url)), this.onError(this.error);
    });
  }
  setSource(t, { fps: i, frameCount: s, durationFrames: h } = {}) {
    Number(i) > 0 && (this.fps = Number(i));
    const r = Number(s ?? h);
    if (Number.isFinite(r) && r > 0 && (this.frameCount = r, this.durationFrames = r), !this.video) return !1;
    const o = String(t || "");
    return o === this.url && (!o || !this.error) ? !1 : (this.url = o, this.error = "", this.primed = !1, this.video.pause?.(), o ? this.video.src = o : this.video.removeAttribute?.("src"), this.video.loop = this.loop, this.video.muted = this.muted, this.video.load?.(), !0);
  }
  primeFirstFrame() {
    return !this.video || this.primed || Number(this.video.readyState || 0) < 2 ? !1 : !this.video.paused || Number(this.video.currentTime || 0) > 0 ? (this.primed = !0, !1) : (this.primed = !0, this.video.currentTime = 0.25 / Math.max(1, this.fps), !0);
  }
  currentFrame() {
    const t = Math.max(this.durationFrames, Number(this.frameCount) || 1);
    return this.video ? E(this.video.currentTime, this.fps, t) : 0;
  }
  seekFrame(t) {
    if (!this.video) return !1;
    const i = Math.max(this.durationFrames, Number(this.frameCount) || 1), s = Math.max(0, Math.min(i - 1, Number(t) || 0));
    return this.video.currentTime = s / Math.max(1, this.fps), !0;
  }
  scrub(t) {
    this.seekFrame(t);
    const i = Math.max(this.durationFrames, Number(this.frameCount) || 1);
    this.onFrame(Math.max(0, Math.min(i - 1, Number(t) || 0)));
  }
  setLoop(t) {
    this.loop = !!t, this.video && (this.video.loop = this.loop);
  }
  setMuted(t) {
    this.muted = !!t, this.video && (this.video.muted = this.muted);
  }
  toggle() {
    return this.video ? this.video.paused ? (this.video.play?.()?.catch?.(() => {
    }), !0) : (this.video.pause?.(), !1) : !1;
  }
  dispose() {
    this.url = "", this.events.dispose(), this.video && (this.video.pause?.(), this.video.removeAttribute?.("src"), this.video.load?.());
  }
}
export {
  N as E,
  p as M,
  c as s
};
