// The source-footage viewer.
import { t } from "../i18n.js";
import { ManagedVideoPlayer } from "../shared/video-player.js";
//
// It plays the same managed file the solver is reading, so what the user
// inspects is the footage the solve saw -- not a re-encode, not a proxy.
//
// "Follow Solve" seeks the video to the frame the backend is working on. A
// manual scrub turns it off, because the one thing more annoying than a video
// that will not follow is a video that yanks itself away while you scrub.

/**
 * What a browser MediaError actually means, in words a user can act on.
 *
 * The server opens the footage with PyAV, the panel with a `<video>` element,
 * and those two do not decode the same set of files. A solve can therefore run
 * perfectly on a source the browser refuses to show, and the panel has to say
 * so instead of leaving a black rectangle that reads as "the panel is broken".
 */
export function mediaErrorMessage(error, url = "") {
  const code = Number(error?.code) || 0;
  const suffix = url ? "" : ` ${t("(no source URL was set)")}`;
  switch (code) {
    case 1: return `${t("Loading the footage was aborted")}${suffix}.`;
    case 2: return t("The footage could not be fetched from ComfyUI. Is the file still in the input folder?");
    case 3: return t("The browser could not decode this file. The solve can still read it -- this only affects the preview. Re-encode to H.264 MP4 to preview it here.");
    case 4: return t("The browser cannot play this container or codec (H.265, ProRes and most AVI variants are common causes). The solve can still read it; only the preview is affected.");
    default: return `${t("The footage could not be played")}${suffix}.`;
  }
}

export class SourceViewer extends ManagedVideoPlayer {
  constructor(video, {
    fps = 24, onFrame = () => {}, onMetadata = () => {}, onError = () => {},
    onMode = () => {}, fallbackViewer = null,
  } = {}) {
    super(video, {
      fps, durationFrames: 1, onFrame: (frame) => this.reportFrame(frame), onMetadata,
      onError: (message) => this.handleMediaError(message),
      errorMessage: mediaErrorMessage, loop: true, muted: true,
    });
    this.frameCount = 0;
    this.onExternalFrame = onFrame;
    this.ignoredFrame = null;
    this.follow = true;
    this.mode = "native";
    this.source = null;
    this.onMode = onMode;
    this.fallbackViewer = fallbackViewer;
    this.onPlaybackError = onError;
  }

  setSource(url, { source, ...options } = {}) {
    const nextSource = source || null;
    const sourceChanged = this.source?.kind !== nextSource?.kind || this.source?.value !== nextSource?.value;
    const changed = super.setSource(url, options);
    if (changed || sourceChanged) {
      this.source = nextSource;
      this.fallbackViewer?.clear?.();
      this.setMode("native");
    } else if (nextSource) {
      this.source = nextSource;
    }
    return changed;
  }

  setMode(mode) {
    const next = ["native", "fallback", "error"].includes(mode) ? mode : "error";
    if (this.mode === next) return false;
    this.mode = next;
    this.onMode(next);
    return true;
  }

  setRate(fps) {
    this.fps = Math.max(1, Number(fps) || 24);
    return this.fps;
  }

  setFrameCount(frameCount) {
    this.frameCount = Math.max(0, Math.round(Number(frameCount) || 0));
    this.durationFrames = Math.max(1, this.frameCount);
    return this.frameCount;
  }

  handleMediaError(message) {
    const code = Number(this.video?.error?.code) || 0;
    if ((code === 2 || code === 3 || code === 4) && this.fallbackViewer && this.source) {
      // Set this before the first request settles. A scrub in the same event
      // turn must replace that request instead of seeking the failed video.
      this.setMode("fallback");
      void this.loadFallback(this.currentFrame(), message);
      return;
    }
    this.setMode("error");
    this.onPlaybackError(message);
  }

  async loadFallback(frame, nativeMessage = "") {
    try {
      const loaded = await this.fallbackViewer.load(this.source, frame);
      if (!loaded) return false;
      this.error = "";
      this.setMode("fallback");
      return true;
    } catch (error) {
      this.setMode("error");
      this.onPlaybackError(`${nativeMessage} Fallback preview failed: ${String(error?.message || error)}`);
      return false;
    }
  }

  /** Apply the coordinator's frame to whichever preview mode is active. */
  seekFrame(frame) {
    const next = Math.max(0, Number(frame) || 0);
    if (this.mode === "fallback") {
      void this.loadFallback(next);
      return true;
    }
    this.ignoredFrame = next;
    return super.seekFrame(next);
  }

  reportFrame(frame) {
    const next = Math.max(0, Number(frame) || 0);
    if (this.ignoredFrame === next) {
      this.ignoredFrame = null;
      return;
    }
    this.onExternalFrame(next);
  }

  /** A user gesture: seek, and stop following the solver until re-enabled. */
  scrubTo(frame) {
    this.setFollow(false);
    const next = Math.max(0, Number(frame) || 0);
    this.seekFrame(next);
    this.onExternalFrame(next);
  }

  /** The solver moved: follow it only if the user has not taken over. */
  followSolveFrame(frame) {
    if (!this.follow) return false;
    if (this.mode === "fallback") void this.loadFallback(frame);
    else this.seekFrame(frame);
    return true;
  }

  setFollow(enabled) {
    this.follow = Boolean(enabled);
    return this.follow;
  }

  setLoop(enabled) {
    super.setLoop(enabled);
  }

  dispose() {
    this.fallbackViewer?.dispose?.();
    this.fallbackViewer = null;
    super.dispose();
  }
}

/** Frame number to a timecode, using the source rate rather than wall time. */
export function timecode(frame, fps) {
  const rate = Math.max(1, Number(fps) || 24);
  const total = Math.max(0, Number(frame) || 0);
  const seconds = Math.floor(total / rate);
  const pad = (value, width = 2) => String(value).padStart(width, "0");
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}:${pad(total % rate)}`;
}
