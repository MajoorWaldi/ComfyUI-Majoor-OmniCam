"""Deterministic fingerprints naming each reconstruction's managed folder."""

from __future__ import annotations

import hashlib
import json
from typing import Any

import numpy as np

from .settings import ReconstructionSettings

GEOMETRY_SETTINGS_KEYS = (
    "detect_ground",
    "detect_walls",
    "discontinuity_threshold",
    "mode",
    "quality",
    "recover_fov",
    "scene_scale",
    "source_texture",
    "triangle_budget",
    # semantic blockout + multi-view: every field below changes the produced
    # MotionScene, so a change to any of them must yield a different result folder.
    "source_mode",
    "sam3_threshold",
    "sam3_refine_iterations",
    "semantic_labels",
    "min_instance_area_ratio",
    "instance_iou_dedup",
    "max_blockout_objects",
    "scan_max_views",
    "scan_segmentation_views",
)


def evidence_digest(points: Any) -> str:
    """Digest of the predicted point map.

    The wired model carries no file identity, so the geometry it produced is
    what keeps two models from sharing (and overwriting) one result folder.
    """
    array = points.detach().cpu().numpy() if hasattr(points, "detach") else np.asarray(points)
    return hashlib.sha256(np.ascontiguousarray(array).tobytes()).hexdigest()[:16]


def compute_reconstruction_fingerprint(
    *,
    source_fingerprint: str,
    provider: str,
    settings: ReconstructionSettings | dict[str, Any],
    version: int = 1,
) -> str:
    """Compute a deterministic 20-character hex SHA-256 fingerprint."""
    raw_settings = (
        settings.to_dict() if isinstance(settings, ReconstructionSettings) else dict(settings)
    )

    filtered_settings = {k: raw_settings[k] for k in GEOMETRY_SETTINGS_KEYS if k in raw_settings}

    payload = {
        "filtered_settings": filtered_settings,
        "provider": str(provider),
        "source_fingerprint": str(source_fingerprint),
        "version": int(version),
    }

    encoded = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()[:20]
