"""Real-world size of a GLB, from its accessor bounds and node transforms."""

from __future__ import annotations

import json
import struct
from pathlib import Path
from typing import Any, BinaryIO

from ..exchange.gltf_read import GLB_MAGIC, JSON_CHUNK

_MAX_JSON_BYTES = 32 * 1024 * 1024
#: Outside this range the file was not authored in metres; keep the size unknown.
_PLAUSIBLE_METRES = (0.01, 500.0)
_IDENTITY = [1.0, 0, 0, 0, 0, 1.0, 0, 0, 0, 0, 1.0, 0, 0, 0, 0, 1.0]


def _local_matrix(node: dict[str, Any]) -> list[float]:
    """Column-major, as glTF stores it."""
    if "matrix" in node:
        return [float(v) for v in node["matrix"]]
    x, y, z, w = node.get("rotation", (0, 0, 0, 1))
    sx, sy, sz = node.get("scale", (1, 1, 1))
    tx, ty, tz = node.get("translation", (0, 0, 0))
    return [
        (1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
        2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
        2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
        tx, ty, tz, 1,
    ]


def _multiply(a: list[float], b: list[float]) -> list[float]:
    return [sum(a[k * 4 + row] * b[column * 4 + k] for k in range(4)) for column in range(4) for row in range(4)]


def _bind_matrix(handle: BinaryIO, start: int, document: dict[str, Any], skin: dict[str, Any], worlds: dict[int, list[float]]) -> list[float]:
    """Where the first joint puts the mesh: a skinned mesh ignores its own node."""
    joint = worlds[skin["joints"][0]]
    if "inverseBindMatrices" not in skin:
        return joint
    accessor = document["accessors"][skin["inverseBindMatrices"]]
    view = document["bufferViews"][accessor["bufferView"]]
    handle.seek(start + view.get("byteOffset", 0) + accessor.get("byteOffset", 0))
    return _multiply(joint, list(struct.unpack("<16f", handle.read(64))))


def _measure(handle: BinaryIO) -> list[float] | None:
    magic, _version, _total, length, kind = struct.unpack("<IIIII", handle.read(20))
    if magic != GLB_MAGIC or kind != JSON_CHUNK or length > _MAX_JSON_BYTES:
        return None
    document = json.loads(handle.read(length))
    nodes = document["nodes"]
    worlds: dict[int, list[float]] = {}
    stack = [(index, _IDENTITY) for index in document["scenes"][document.get("scene", 0)]["nodes"]]
    while stack:
        index, parent = stack.pop()
        if index in worlds:
            return None
        worlds[index] = _multiply(parent, _local_matrix(nodes[index]))
        stack += [(child, worlds[index]) for child in nodes[index].get("children", ())]

    points: list[list[float]] = []
    for index, world in worlds.items():
        node = nodes[index]
        if "mesh" not in node:
            continue
        m = _bind_matrix(handle, 28 + length, document, document["skins"][node["skin"]], worlds) if "skin" in node else world
        for primitive in document["meshes"][node["mesh"]]["primitives"]:
            bounds = document["accessors"][primitive["attributes"]["POSITION"]]
            for corner in range(8):
                p = [bounds["max" if corner >> axis & 1 else "min"][axis] for axis in range(3)]
                points.append([sum(m[k * 4 + axis] * p[k] for k in range(3)) + m[12 + axis] for axis in range(3)])
    if not points:
        return None
    return [round(max(p[axis] for p in points) - min(p[axis] for p in points), 4) for axis in range(3)]


def glb_size(path: Path) -> list[float] | None:
    """``[width, height, depth]`` in metres, or ``None`` when it cannot be told."""
    try:
        with path.open("rb") as handle:
            size = _measure(handle)
    except (KeyError, IndexError, TypeError, ValueError, struct.error):
        return None
    return size if size and _PLAUSIBLE_METRES[0] <= max(size) <= _PLAUSIBLE_METRES[1] else None
