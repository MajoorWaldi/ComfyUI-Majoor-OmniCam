"""Packs a jointed mesh and its procedural clips into one animated GLB.

Every joint rests with an identity rotation; a pose lists XYZ Euler degrees.
"""

from __future__ import annotations

import math
from collections.abc import Callable, Iterable, Sequence
from typing import NamedTuple

from .mesh import GlbWriter, Mesh, Vec3, rotate

Pose = dict[str, tuple[float, float, float]]

_KEYS = 24


class Clip(NamedTuple):
    name: str
    seconds: float
    #: Pose at a phase from 0 to 2 pi.
    pose_at: Callable[[float], Pose]
    #: Metres off the ground at the top of a stride.
    airborne: float = 0.0


def _quaternion(euler: tuple[float, float, float]) -> tuple[float, float, float, float]:
    (sx, cx), (sy, cy), (sz, cz) = ((math.sin(math.radians(v) / 2), math.cos(math.radians(v) / 2)) for v in euler)
    return (sx * cy * cz - cx * sy * sz, cx * sy * cz + sx * cy * sz, cx * cy * sz - sx * sy * cz, cx * cy * cz + sx * sy * sz)


def _lowest_sole(parents: dict[str, str], rest: dict[str, Vec3], soles: Iterable[tuple[str, Vec3]], pose: Pose) -> float:
    """Height of the lowest sole point while the root stays at rest."""
    lowest = math.inf
    for joint, point in soles:
        while joint:
            parent = parents[joint]
            offset = [a - b for a, b in zip(rest[joint], rest[parent], strict=True)] if parent else rest[joint]
            turned = rotate(point, pose.get(joint, (0, 0, 0)))
            point = (turned[0] + offset[0], turned[1] + offset[1], turned[2] + offset[2])
            joint = parent
        lowest = min(lowest, point[1])
    return lowest


def rigged_glb(mesh: Mesh, parents: dict[str, str], rest: dict[str, Vec3], soles: Sequence[tuple[str, Vec3]], clips: Iterable[Clip]) -> bytes:
    """``parents`` starts with the root, whose parent is "". ``soles`` are points
    in their joint's space; the lowest one stays on the ground."""
    writer, joints = GlbWriter(), tuple(parents)
    root = rest[joints[0]]
    body, materials = writer.mesh(mesh, skinned=True)
    nodes: list[dict] = [{"name": "Body", "mesh": 0, "skin": 0}]
    for joint, parent in parents.items():
        origin = rest[parent] if parent else (0, 0, 0)
        node: dict = {"name": joint, "translation": [round(a - b, 6) for a, b in zip(rest[joint], origin, strict=True)]}
        children = [1 + joints.index(child) for child, up in parents.items() if up == joint]
        if children:
            node["children"] = children
        nodes.append(node)
    inverse = [(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -x, -y, -z, 1) for x, y, z in (rest[joint] for joint in joints)]
    skin = {"joints": list(range(1, 1 + len(joints))), "skeleton": 1,
            "inverseBindMatrices": writer.accessor(inverse, "MAT4", target=None)}

    animations = []
    for clip in clips:
        phases = [2 * math.pi * i / _KEYS for i in range(_KEYS + 1)]
        poses = [clip.pose_at(p) for p in phases]
        times = writer.accessor([(clip.seconds * i / _KEYS,) for i in range(_KEYS + 1)], "SCALAR", target=None, bounds=True)
        heights = [(root[0], root[1] - _lowest_sole(parents, rest, soles, pose) + clip.airborne * abs(math.sin(p)), root[2])
                   for p, pose in zip(phases, poses, strict=True)]
        samplers = [{"input": times, "output": writer.accessor(heights, "VEC3", target=None)}]
        channels = [{"sampler": 0, "target": {"node": 1, "path": "translation"}}]
        # Every clip drives every joint, so switching clips leaves nothing behind.
        for index, joint in enumerate(joints):
            turns = [_quaternion(pose.get(joint, (0, 0, 0))) for pose in poses]
            channels.append({"sampler": len(samplers), "target": {"node": 1 + index, "path": "rotation"}})
            samplers.append({"input": times, "output": writer.accessor(turns, "VEC4", target=None)})
        animations.append({"name": clip.name, "samplers": samplers, "channels": channels})
    return writer.pack({"scenes": [{"nodes": [0, 1]}], "nodes": nodes, "meshes": [body], "materials": materials,
                        "skins": [skin], "animations": animations})
