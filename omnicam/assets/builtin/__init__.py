"""The built-in asset kit: OmniCam's own low-poly models, built from code.

Nothing is downloaded and nothing carries a third-party licence. The rows are
part of the default catalog; the GLB files are written once below
``<input>/omnicam/library/builtin`` so ComfyUI can serve them.
"""

from __future__ import annotations

import os
import threading
import uuid
from collections.abc import Callable
from functools import lru_cache
from pathlib import Path
from typing import Any

from ..storage import resolve_library_root
from .animals import (
    ANIMALS,
    BIRDS,
    bird_clips,
    bird_glb,
    bird_mesh,
    quadruped_clips,
    quadruped_glb,
    quadruped_mesh,
)
from .characters import BODIES, BONE_MAP, CLIPS, body_mesh, character_glb
from .environments import ENVIRONMENTS
from .mesh import Mesh, static_glb
from .props import PROPS
from .rig import Clip
from .vehicles import VEHICLES

#: Bump when a model changes, so installed kits are rebuilt.
KIT_VERSION = 3
BUILTIN_FOLDER = "builtin"

_MODELS = {"environment": ENVIRONMENTS, "prop": PROPS, "vehicle": VEHICLES}
#: Per family of animals: species, then how to build their mesh, clips and file.
_ANIMALS: tuple[tuple[dict[str, Any], Callable[[Any], Mesh], Callable[[Any], list[Clip]], Callable[[Any], bytes]], ...] = (
    (ANIMALS, quadruped_mesh, quadruped_clips, quadruped_glb),
    (BIRDS, bird_mesh, bird_clips, bird_glb),
)
_LICENSE = {"spdx": "MIT", "source": "OmniCam built-in kit"}
_install_lock = threading.Lock()


def _row(kind: str, key: str, name: str, tags: str, bounds: tuple) -> dict[str, Any]:
    low, high = bounds
    return {
        "id": f"omnicam.{kind}.{key}",
        "name": name,
        "kind": kind,
        "file": f"{BUILTIN_FOLDER}/{kind}_{key}.glb",
        "format": "glb",
        "base_size": [round(b - a, 4) for a, b in zip(low, high, strict=True)],
        "fit": "upright",
        "tags": tags.split(),
        "license": _LICENSE,
    }


@lru_cache(maxsize=1)
def builtin_rows() -> tuple[dict[str, Any], ...]:
    rows = []
    for key, (name, body, tags) in BODIES.items():
        rows.append(_row("character", key, name, tags, body_mesh(body).bounds()) | {
            "rig": {"profile": "omnicam_humanoid_v1", "root_bone": "Hips", "forward_axis": "+Z", "up_axis": "+Y", "bone_map": BONE_MAP},
            "animations": [{"id": clip_id, "name": clip[0], "clip": clip[0], "tags": clip[4].split()} for clip_id, clip in CLIPS.items()],
        })
    for species, mesh, clips, _glb in _ANIMALS:
        for key, (name, build, tags) in species.items():
            rows.append(_row("animal", key, name, tags, mesh(build).bounds()) | {
                "animations": [{"id": clip.name.lower(), "name": clip.name, "clip": clip.name, "tags": [clip.name.lower()]} for clip in clips(build)],
            })
    for kind, models in _MODELS.items():
        rows += [_row(kind, key, name, tags, build().bounds()) for key, (name, build, tags) in models.items()]
    return tuple(rows)


def _write(path: Path, data: bytes) -> None:
    tmp = path.with_suffix(f".{uuid.uuid4().hex}.tmp")
    tmp.write_bytes(data)
    os.replace(tmp, path)


def install_builtin_kit(input_root: Path | str | None = None) -> Path:
    """Write the kit's missing models; returns its folder. Cheap when complete."""
    folder = resolve_library_root(input_root) / BUILTIN_FOLDER
    marker = folder / "version.txt"
    with _install_lock:
        current = marker.is_file() and marker.read_text(encoding="utf-8").strip() == str(KIT_VERSION)
        folder.mkdir(parents=True, exist_ok=True)
        for key, (_name, body, _tags) in BODIES.items():
            path = folder / f"character_{key}.glb"
            if not current or not path.is_file():
                _write(path, character_glb(body))
        for species, _mesh, _clips, glb in _ANIMALS:
            for key, (_name, build, _tags) in species.items():
                path = folder / f"animal_{key}.glb"
                if not current or not path.is_file():
                    _write(path, glb(build))
        for kind, models in _MODELS.items():
            for key, (_name, build, _tags) in models.items():
                path = folder / f"{kind}_{key}.glb"
                if not current or not path.is_file():
                    _write(path, static_glb(build()))
        if not current:
            _write(marker, str(KIT_VERSION).encode())
    return folder
