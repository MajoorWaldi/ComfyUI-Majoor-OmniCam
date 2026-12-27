"""Flat-shaded low-poly mesh builder and GLB writer for the built-in models.

Units are metres, +Y is up, the front faces +Z and models stand on y=0. Every
solid takes the height of its *bottom*, which is how a set is described.
"""

from __future__ import annotations

import json
import math
import struct
from collections.abc import Sequence

Vec3 = tuple[float, float, float]

PALETTE = {
    "wall": "#d9d5cd", "white": "#e9e8e4", "concrete": "#a3a5a6", "asphalt": "#55585c",
    "dark": "#3a3f46", "metal": "#8d949b", "wood": "#a8845c", "darkwood": "#73573d",
    "glass": "#8fb0c4", "leaf": "#71905f", "pine": "#56745a", "earth": "#8c7a66",
    "rock": "#8f8d88", "fabric": "#7f8ba1", "cushion": "#a3adbf", "red": "#b25c4f",
    "yellow": "#d1ab54", "blue": "#5d7ea3", "green": "#6b9377", "brick": "#a8705c",
    "skin": "#c9a68c", "cloth": "#6d7a90", "trousers": "#4d5563", "shoe": "#35383d",
    "sand": "#cfbf9c", "water": "#6d97ab", "light": "#f2e6b8",
}


def _linear(hex_color: str) -> list[float]:
    channels = (int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return [round(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4, 5) for c in channels] + [1.0]


def rotate(point: Sequence[float], euler: Sequence[float]) -> Vec3:
    """Rotate by XYZ Euler angles in degrees (X first)."""
    x, y, z = point
    a, b, c = (math.radians(v) for v in euler)
    y, z = y * math.cos(a) - z * math.sin(a), y * math.sin(a) + z * math.cos(a)
    x, z = x * math.cos(b) + z * math.sin(b), -x * math.sin(b) + z * math.cos(b)
    x, y = x * math.cos(c) - y * math.sin(c), x * math.sin(c) + y * math.cos(c)
    return (x, y, z)


class Mesh:
    """Triangles grouped by colour, one GLB primitive each."""

    def __init__(self) -> None:
        #: colour -> [(three points, joint index)]
        self.triangles: dict[str, list[tuple[tuple[Vec3, Vec3, Vec3], int]]] = {}
        self.joint = 0

    def _face(self, color: str, points: Sequence[Vec3]) -> None:
        group = self.triangles.setdefault(color, [])
        for i in range(1, len(points) - 1):
            group.append(((points[0], points[i], points[i + 1]), self.joint))

    def _solid(self, color: str, points: Sequence[Vec3], faces: Sequence[Sequence[int]], rot: Vec3 | None) -> Mesh:
        """Faces wind counter-clockwise seen from outside. ``rot`` turns the
        solid around its own centre."""
        if rot:
            low, high = ([f(p[i] for p in points) for i in range(3)] for f in (min, max))
            center = [(low[i] + high[i]) / 2 for i in range(3)]
            turned = [rotate([p[i] - center[i] for i in range(3)], rot) for p in points]
            points = [(p[0] + center[0], p[1] + center[1], p[2] + center[2]) for p in turned]
        for face in faces:
            self._face(color, [points[i] for i in face])
        return self

    def box(self, x: float, y: float, z: float, w: float, h: float, d: float, color: str,
            rot: Vec3 | None = None, top: float = 1.0) -> Mesh:
        """``top`` scales the upper face, for tapered bodies."""
        a, b = w / 2, d / 2
        points = [(x + sx * a * k, y + yy, z + sz * b * k)
                  for yy, k in ((0.0, 1.0), (h, top)) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        faces = [(0, 1, 2, 3), (7, 6, 5, 4), (3, 2, 6, 7), (1, 0, 4, 5), (2, 1, 5, 6), (0, 3, 7, 4)]
        return self._solid(color, points, faces, rot)

    def cylinder(self, x: float, y: float, z: float, r: float, h: float, color: str,
                 r_top: float | None = None, seg: int = 12, rot: Vec3 | None = None) -> Mesh:
        top = r if r_top is None else r_top
        ring = [(math.sin(2 * math.pi * i / seg), math.cos(2 * math.pi * i / seg)) for i in range(seg)]
        points = [(x + s * r, y, z + c * r) for s, c in ring]
        faces: list[Sequence[int]] = [tuple(range(seg - 1, -1, -1))]
        if top <= 1e-6:
            points.append((x, y + h, z))
            faces += [(i, (i + 1) % seg, seg) for i in range(seg)]
        else:
            points += [(x + s * top, y + h, z + c * top) for s, c in ring]
            faces.append(tuple(range(seg, 2 * seg)))
            faces += [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)]
        return self._solid(color, points, faces, rot)

    def cone(self, x: float, y: float, z: float, r: float, h: float, color: str, seg: int = 12) -> Mesh:
        return self.cylinder(x, y, z, r, h, color, r_top=0.0, seg=seg)

    def ball(self, x: float, y: float, z: float, w: float, h: float, d: float, color: str,
             seg: int = 10, rings: int = 6, rough: float = 0.0) -> Mesh:
        """An ellipsoid. ``rough`` displaces its vertices, for rocks and foliage."""
        points: list[Vec3] = [(x, y, z)]
        for ring in range(1, rings):
            lat = math.pi * ring / rings
            for i in range(seg):
                lon = 2 * math.pi * (i + 0.5 * (ring % 2)) / seg
                k = 1 + rough * math.sin(12.9898 * (ring * seg + i + 1))
                points.append((x + math.sin(lat) * math.sin(lon) * w / 2 * k,
                               y + h / 2 - math.cos(lat) * h / 2 * k,
                               z + math.sin(lat) * math.cos(lon) * d / 2 * k))
        points.append((x, y + h, z))
        last = len(points) - 1
        faces: list[Sequence[int]] = []
        for i in range(seg):
            j = (i + 1) % seg
            faces += [(0, 1 + j, 1 + i), (last - seg + i, last - seg + j, last)]
            for ring in range(rings - 2):
                a, b = 1 + ring * seg, 1 + (ring + 1) * seg
                # Rings are staggered by half a segment, so the diagonal alternates.
                if ring % 2 == 0:
                    faces += [(a + i, a + j, b + j), (a + i, b + j, b + i)]
                else:
                    faces += [(a + i, a + j, b + i), (a + j, b + j, b + i)]
        return self._solid(color, points, faces, None)

    def gable(self, x: float, y: float, z: float, w: float, h: float, d: float, color: str) -> Mesh:
        """A pitched roof whose ridge runs along X."""
        a, b = w / 2, d / 2
        points = [(x - a, y, z - b), (x + a, y, z - b), (x + a, y, z + b), (x - a, y, z + b),
                  (x - a, y + h, z), (x + a, y + h, z)]
        return self._solid(color, points, [(0, 1, 2, 3), (3, 2, 5, 4), (1, 0, 4, 5), (2, 1, 5), (0, 3, 4)], None)

    def add(self, other: Mesh, x: float = 0, y: float = 0, z: float = 0, yaw: float = 0, scale: float = 1) -> Mesh:
        for color, triangles in other.triangles.items():
            for points, _joint in triangles:
                moved = [rotate([c * scale for c in p], (0, yaw, 0)) for p in points]
                self._face(color, [(p[0] + x, p[1] + y, p[2] + z) for p in moved])
        return self

    def bounds(self) -> tuple[Vec3, Vec3]:
        points = [p for group in self.triangles.values() for tri, _ in group for p in tri]
        low, high = (tuple(f(p[i] for p in points) for i in range(3)) for f in (min, max))
        return low, high  # type: ignore[return-value]


class GlbWriter:
    """Collects accessors, then packs one binary glTF."""

    def __init__(self) -> None:
        self.blob = bytearray()
        self.views: list[dict] = []
        self.accessors: list[dict] = []

    def accessor(self, rows: Sequence[Sequence[float]], kind: str, code: str = "f", *, target: int | None = 34962, bounds: bool = False) -> int:
        while len(self.blob) % 4:
            self.blob.append(0)
        start = len(self.blob)
        flat = [value for row in rows for value in row]
        self.blob += struct.pack(f"<{len(flat)}{code}", *flat)
        view = {"buffer": 0, "byteOffset": start, "byteLength": len(self.blob) - start}
        if target:
            view["target"] = target
        self.views.append(view)
        item = {"bufferView": len(self.views) - 1, "componentType": {"f": 5126, "H": 5123, "B": 5121}[code],
                "count": len(rows), "type": kind}
        if bounds:
            # Read back as float32 so min / max match the stored values exactly.
            stored = list(struct.iter_unpack(f"<{len(rows[0])}f", self.blob[start:]))
            item["min"] = [min(row[i] for row in stored) for i in range(len(rows[0]))]
            item["max"] = [max(row[i] for row in stored) for i in range(len(rows[0]))]
        self.accessors.append(item)
        return len(self.accessors) - 1

    def mesh(self, mesh: Mesh, *, skinned: bool = False) -> tuple[dict, list[dict]]:
        primitives: list[dict] = []
        materials: list[dict] = []
        for color, triangles in mesh.triangles.items():
            positions: list[Vec3] = []
            normals: list[tuple[float, ...]] = []
            joints: list[tuple[int, ...]] = []
            for points, joint in triangles:
                (ax, ay, az), (bx, by, bz), (cx, cy, cz) = points
                ux, uy, uz, vx, vy, vz = bx - ax, by - ay, bz - az, cx - ax, cy - ay, cz - az
                n = (uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx)
                length = math.sqrt(sum(c * c for c in n))
                if length < 1e-12:
                    continue
                positions += points
                normals += [tuple(c / length for c in n)] * 3
                joints += [(joint, 0, 0, 0)] * 3
            attributes = {"POSITION": self.accessor(positions, "VEC3", bounds=True), "NORMAL": self.accessor(normals, "VEC3")}
            if skinned:
                attributes["JOINTS_0"] = self.accessor(joints, "VEC4", "B")
                attributes["WEIGHTS_0"] = self.accessor([(1.0, 0.0, 0.0, 0.0)] * len(joints), "VEC4")
            primitives.append({"attributes": attributes, "material": len(materials)})
            materials.append({"name": color, "pbrMetallicRoughness": {
                "baseColorFactor": _linear(PALETTE[color]), "metallicFactor": 0.0, "roughnessFactor": 0.9}})
        return {"primitives": primitives}, materials

    def pack(self, document: dict) -> bytes:
        while len(self.blob) % 4:
            self.blob.append(0)
        document = {"asset": {"version": "2.0", "generator": "Majoor OmniCam"}, "scene": 0, **document,
                    "buffers": [{"byteLength": len(self.blob)}], "bufferViews": self.views, "accessors": self.accessors}
        text = json.dumps(document, separators=(",", ":")).encode()
        text += b" " * (-len(text) % 4)
        total = 12 + 8 + len(text) + 8 + len(self.blob)
        return (struct.pack("<4sII", b"glTF", 2, total) + struct.pack("<I4s", len(text), b"JSON") + text
                + struct.pack("<I4s", len(self.blob), b"BIN\0") + bytes(self.blob))


def static_glb(mesh: Mesh) -> bytes:
    writer = GlbWriter()
    body, materials = writer.mesh(mesh)
    return writer.pack({"scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0}], "meshes": [body], "materials": materials})
