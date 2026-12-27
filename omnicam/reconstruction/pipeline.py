"""Reconstruction pipeline facade.

The per-mode orchestrators live in ``reconstruction.pipelines``. This module
keeps the historical entry point ``run_reconstruction_pipeline`` and routes by
``ReconstructionSettings.resolved_mode()`` so callers do not need to know which
path runs.
"""

from __future__ import annotations

import logging
from collections.abc import Callable
from pathlib import Path
from typing import Any

from .errors import (
    ReconAssetLibraryInvalidError,
    ReconAssetLibraryUnavailableError,
    ReconRequestInvalidError,
    ReconSourceSetInvalidError,
)
from .pipelines.base import PipelineOutput
from .pipelines.depth_mesh import run_depth_mesh_pipeline
from .pipelines.single_blockout import run_single_blockout_pipeline
from .providers.base import CancelToken, ProgressSink, ReconstructionProvider
from .settings import ReconstructionSettings
from .types import ReconstructionSource

logger = logging.getLogger(__name__)

__all__ = ["PipelineOutput", "run_reconstruction_pipeline"]

_BLOCKOUT_MODES = frozenset({"blockout", "hybrid"})


def _catalog_has_assets(input_root: Path | str | None) -> bool:
    """True when the unified asset catalog holds at least one file-backed,
    on-disk asset -- i.e. it can supply blockout replacements on its own."""
    try:
        from ..assets import load_catalog
        from ..assets.reconstruction_bridge import catalog_asset_file_exists

        catalog = load_catalog(input_root=input_root)
    except Exception:  # noqa: BLE001 - no unified catalog is a supported state
        return False
    return any(
        definition.file and catalog_asset_file_exists(definition, input_root)
        for definition in catalog.all()
    )


def _resolve_asset_library(
    settings: ReconstructionSettings, input_root: Path | str | None
) -> tuple[Any | None, str]:
    """(library, mode) for blockout asset retrieval.

    ``blockout_assets='off'`` -> ``(None, 'off')``. Otherwise assets come from
    the **unified catalog** first; the legacy blockout library is an optional
    fallback. An error is raised only when *neither* source can supply an asset
    (same "explicit error over silent substitution" rule the segmentation
    resolver follows).
    """
    mode = settings.blockout_assets
    if mode == "off":
        return None, "off"
    from .asset_library import load_asset_library

    folder = settings.asset_library_path.strip()
    try:
        library = load_asset_library(folder, input_root=input_root)
    except ReconAssetLibraryInvalidError:
        # No legacy blockout manifest at the managed location. That is fine as
        # long as the unified catalog -- the single source of truth -- can
        # supply assets on its own; a bad *custom* folder is still a hard error.
        if not folder and _catalog_has_assets(input_root):
            return None, mode
        raise
    available, reason = library.status()
    if not available:
        # The unified catalog is the single source of truth: fall through to it
        # when the (optional) legacy blockout library is absent or incomplete.
        if not folder and _catalog_has_assets(input_root):
            return None, mode
        raise ReconAssetLibraryUnavailableError(reason)
    return library, mode


_VIDEO_EXTENSIONS = frozenset({".mp4", ".mov", ".mkv", ".webm", ".avi"})


def _resolve_scan_input(
    source: ReconstructionSource | None,
    settings: ReconstructionSettings,
    scan_samples: Any | None,
    input_root: Path | str | None,
) -> tuple[Any, float]:
    """(samples, source_fps) for the scan orchestrator.

    Pre-built samples (queued IMAGE batch) pass straight through. Otherwise a
    managed video source is decoded into frames; a single still is rejected
    with an actionable message.
    """
    if scan_samples is not None:
        return scan_samples, 24.0
    if source is None:
        raise ReconSourceSetInvalidError(
            "Scan needs multiple views: connect a video, or queue an IMAGE batch of 2+ frames."
        )
    bare = str(source.value).split(" [")[0].strip()
    suffix = ("." + bare.rsplit(".", 1)[-1].lower()) if "." in bare else ""
    if suffix not in _VIDEO_EXTENSIONS:
        raise ReconSourceSetInvalidError(
            f"Scan needs a video source or a multi-view IMAGE batch; got {bare!r}. "
            "Use Blockout or Hybrid for a single photo."
        )
    from .multiview.source import sample_video_scan
    from .source import approved_roots

    roots = [Path(input_root).resolve()] if input_root is not None else approved_roots()
    geom_views, _seg = settings.scan_view_counts()
    samples = sample_video_scan(source.value, roots=roots, max_views=geom_views)
    if settings.source_mode in ("auto", "single_image"):
        settings.source_mode = "video_scan"
    return samples, _probe_video_fps(roots[0] / bare)


def _probe_video_fps(path: Path) -> float:
    """Container fps for the trajectory track, or 24.0 if it cannot be read."""
    try:
        import av

        with av.open(str(path)) as container:
            rate = container.streams.video[0].average_rate
            return float(rate) if rate else 24.0
    except Exception as exc:  # noqa: BLE001 - fps is a nicety, never fail the run
        logger.debug("scan fps probe failed for %s: %s", path, exc)
        return 24.0


def run_reconstruction_pipeline(
    *,
    source: ReconstructionSource,
    settings: ReconstructionSettings,
    provider: ReconstructionProvider,
    progress: ProgressSink | None = None,
    cancel: CancelToken | None = None,
    input_root: Path | str | None = None,
    triangulate_fn: Callable[..., Any] | None = None,
    save_glb_fn: Callable[..., Any] | None = None,
    segmentation_provider: Any | None = None,
    scan_samples: Any | None = None,
) -> PipelineOutput:
    """Dispatch to the orchestrator for ``settings.resolved_mode()``."""
    mode = settings.resolved_mode()

    if mode == "depth_mesh":
        return run_depth_mesh_pipeline(
            source=source,
            settings=settings,
            provider=provider,
            progress=progress,
            cancel=cancel,
            input_root=input_root,
            triangulate_fn=triangulate_fn,
            save_glb_fn=save_glb_fn,
        )

    if mode in _BLOCKOUT_MODES:
        asset_library, asset_mode = _resolve_asset_library(settings, input_root)
        return run_single_blockout_pipeline(
            source=source,
            settings=settings,
            geometry_provider=provider,
            segmentation_provider=segmentation_provider,
            asset_library=asset_library,
            asset_mode=asset_mode,
            progress=progress,
            cancel=cancel,
            input_root=input_root,
            triangulate_fn=triangulate_fn,
            save_glb_fn=save_glb_fn,
        )

    if mode == "scan":
        if not hasattr(provider, "reconstruct_views"):
            raise ReconRequestInvalidError(
                "Scan needs a multi-view geometry model: connect 'Load Depth Anything 3' "
                "(Small or Base) to geometry_model."
            )
        from .pipelines.scan import run_scan_pipeline

        asset_library, asset_mode = _resolve_asset_library(settings, input_root)
        samples, source_fps = _resolve_scan_input(source, settings, scan_samples, input_root)
        return run_scan_pipeline(
            source=source,
            settings=settings,
            geometry_provider=provider,
            segmentation_provider=segmentation_provider,
            samples=samples,
            asset_library=asset_library,
            asset_mode=asset_mode,
            source_fps=source_fps,
            progress=progress,
            cancel=cancel,
            input_root=input_root,
        )

    raise ReconRequestInvalidError(f"Unsupported reconstruction mode {mode!r}")
