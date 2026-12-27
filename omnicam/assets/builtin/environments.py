"""Architecture, street and landscape pieces, at real size."""

from __future__ import annotations

import math

from .mesh import Mesh


def wall() -> Mesh:
    return Mesh().box(0, 0, 0, 3, 2.7, 0.15, "wall").box(0, 0, 0.085, 3, 0.1, 0.02, "white")


def wall_door() -> Mesh:
    m = Mesh()
    for x in (-1.0, 1.0):
        m.box(x, 0, 0, 1.0, 2.7, 0.15, "wall")
    m.box(0, 2.1, 0, 1.0, 0.6, 0.15, "wall")
    for x in (-0.47, 0.47):
        m.box(x, 0, 0, 0.06, 2.1, 0.19, "white")
    return m.box(0, 2.04, 0, 1.0, 0.06, 0.19, "white")


def wall_window() -> Mesh:
    m = Mesh().box(0, 0, 0, 3, 0.9, 0.15, "wall").box(0, 2.1, 0, 3, 0.6, 0.15, "wall")
    for x in (-1.15, 1.15):
        m.box(x, 0.9, 0, 0.7, 1.2, 0.15, "wall")
    m.box(0, 0.9, 0, 1.6, 1.2, 0.02, "glass").box(0, 0.88, 0.06, 1.7, 0.05, 0.16, "white").box(0, 2.07, 0, 1.6, 0.05, 0.18, "white")
    for x in (-0.78, 0, 0.78):
        m.box(x, 0.9, 0, 0.05, 1.2, 0.1, "white")
    return m


def door() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.86, 2.04, 0.05, "wood")
    for y, h in ((0.15, 0.7), (1.05, 0.8)):
        m.box(0, y, 0.027, 0.6, h, 0.01, "darkwood")
    return m.ball(0.34, 0.95, 0.07, 0.07, 0.07, 0.07, "metal", seg=8, rings=5)


def room() -> Mesh:
    """Three walls and a floor, open towards the camera."""
    m = Mesh().box(0, 0, 0, 6, 0.05, 5, "wood")
    m.add(wall_window(), -1.5, 0.05, -2.42).add(wall(), 1.5, 0.05, -2.42)
    m.box(-2.925, 0.05, 0, 0.15, 2.7, 5, "wall")
    m.box(2.925, 0.05, -1.55, 0.15, 2.7, 1.9, "wall").box(2.925, 0.05, 1.45, 0.15, 2.7, 2.1, "wall")
    return m.box(2.925, 2.15, -0.1, 0.15, 0.6, 1.0, "wall")


def corridor() -> Mesh:
    m = Mesh().box(0, 0, 0, 2.4, 0.05, 8, "concrete")
    for x in (-1.13, 1.13):
        m.box(x, 0.05, 0, 0.14, 2.7, 8, "wall")
        for z in (-2.6, 0, 2.6):
            m.box(x * 0.935, 0.05, z, 0.03, 2.1, 0.95, "wood")
    for z in (-2.6, 0, 2.6):
        m.box(0, 2.71, z, 0.3, 0.04, 1.3, "light")
    return m


def stairs() -> Mesh:
    m = Mesh()
    for i in range(12):
        m.box(0, 0, 1.54 - i * 0.28, 1.4, (i + 1) * 0.175, 0.28, "concrete")
    return m


def column() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.7, 0.2, 0.7, "white").cylinder(0, 0.2, 0, 0.26, 3.1, "white", r_top=0.22, seg=16)
    return m.cylinder(0, 3.3, 0, 0.24, 0.15, "white", r_top=0.33, seg=16).box(0, 3.45, 0, 0.7, 0.15, 0.7, "white")


def arch() -> Mesh:
    m = Mesh()
    for x in (-1.25, 1.25):
        m.box(x, 0, 0, 0.6, 2.4, 0.7, "sand")
    for i in range(9):
        a = math.radians(i * 22.5)
        m.box(math.cos(a) * 1.25, 2.1 + math.sin(a) * 1.25, 0, 0.6, 0.6, 0.7, "sand", (0, 0, i * 22.5))
    return m


def fence() -> Mesh:
    m = Mesh()
    for i in range(10):
        m.box(-0.9 + i * 0.2, 0.05, 0, 0.1, 1.0, 0.025, "white")
    for y in (0.3, 0.8):
        m.box(0, y, -0.03, 2.0, 0.08, 0.035, "white")
    return m.box(-0.97, 0, -0.05, 0.07, 1.1, 0.07, "white").box(0.97, 0, -0.05, 0.07, 1.1, 0.07, "white")


def railing() -> Mesh:
    m = Mesh().box(0, 1.0, 0, 2.0, 0.05, 0.06, "dark").box(0, 0.08, 0, 2.0, 0.03, 0.03, "dark")
    for i in range(11):
        m.box(-0.975 + i * 0.195, 0 if i in (0, 5, 10) else 0.1, 0, 0.025, 1.0 if i in (0, 5, 10) else 0.9, 0.025, "dark")
    return m


def _windows(m: Mesh, w: float, d: float, floors: int, y0: float, step: float, columns: int, *, ww: float, wh: float, sides: int = 0) -> None:
    for floor in range(floors):
        y = y0 + floor * step
        for i in range(columns):
            x = (i + 0.5) / columns * w - w / 2
            for z in (d / 2, -d / 2):
                m.box(x, y, z, ww, wh, 0.06, "glass")
        for i in range(sides):
            z = (i + 0.5) / sides * d - d / 2
            for x in (w / 2, -w / 2):
                m.box(x, y, z, 0.06, wh, ww, "glass")


def house() -> Mesh:
    m = Mesh().box(0, 0, 0, 9, 3.0, 7, "wall").gable(0, 3.0, 0, 9.8, 2.6, 8, "red")
    m.box(0, 0, 3.52, 1.1, 2.2, 0.08, "darkwood").box(0, 0, 4.0, 1.8, 0.18, 1.0, "concrete")
    for x in (-2.9, 2.9):
        m.box(x, 0.95, 3.51, 1.6, 1.25, 0.06, "glass").box(x, 0.85, 3.55, 1.8, 0.1, 0.16, "white")
    for x in (-4.51, 4.51):
        m.box(x, 0.95, 0, 0.06, 1.25, 1.6, "glass")
    return m.box(2.6, 3.6, -1.2, 0.8, 2.4, 0.8, "brick")


def shop() -> Mesh:
    m = Mesh().box(0, 0, 0, 7, 7.2, 8, "brick").box(0, 0.4, 4.01, 5.0, 2.3, 0.08, "glass").box(2.9, 0, 4.02, 0.95, 2.6, 0.08, "darkwood")
    m.box(0, 2.95, 4.08, 6.6, 0.6, 0.14, "dark").box(0, 2.6, 4.65, 6.6, 0.06, 1.35, "green", (18, 0, 0))
    m.box(0, 7.2, 0, 7.3, 0.3, 8.3, "concrete")
    _windows(m, 6.6, 8, 1, 4.4, 1, 3, ww=1.1, wh=1.7)
    return m


def apartment() -> Mesh:
    m = Mesh().box(0, 0, 0, 12, 16, 10, "sand").box(0, 0, 0, 12.2, 0.8, 10.2, "concrete").box(0, 16, 0, 12.4, 0.5, 10.4, "concrete")
    _windows(m, 11.6, 10, 4, 4.0, 3.1, 5, ww=1.2, wh=1.7, sides=3)
    for floor in range(4):
        for x in (-4.64, 4.64):
            m.box(x, 3.7 + floor * 3.1, 5.4, 2.0, 0.12, 0.9, "concrete").box(x, 3.82 + floor * 3.1, 5.82, 2.0, 0.9, 0.05, "dark")
    return m.box(0, 0, 5.05, 1.8, 2.7, 0.1, "darkwood")


def tower() -> Mesh:
    m = Mesh().box(0, 0, 0, 18, 4.5, 18, "concrete").box(0, 4.5, 0, 15.6, 56, 15.6, "glass").box(0, 60.5, 0, 16.2, 1.2, 16.2, "metal")
    for i in range(15):
        m.box(0, 7.8 + i * 3.6, 0, 16, 0.5, 16, "metal")
    for i in range(7):
        k = -7.8 + i * 2.6
        for s in (-7.9, 7.9):
            m.box(k, 4.5, s, 0.3, 56, 0.3, "metal").box(s, 4.5, k, 0.3, 56, 0.3, "metal")
    return m.box(2, 61.7, -2, 5, 2.5, 4, "concrete")


def warehouse() -> Mesh:
    m = Mesh().box(0, 0, 0, 20, 7, 14, "metal").gable(0, 7, 0, 20.6, 2.2, 14.8, "dark")
    for x in (-6, 0, 6):
        m.box(x, 0, 7.02, 3.8, 4.6, 0.1, "concrete")
        for i in range(5):
            m.box(x, 0.8 + i * 0.85, 7.09, 3.8, 0.06, 0.04, "dark")
    return m


def container() -> Mesh:
    m = Mesh().box(0, 0, 0, 2.3, 2.6, 6.0, "blue")
    for i in range(14):
        for x in (-1.16, 1.16):
            m.box(x, 0.15, -2.75 + i * 0.423, 0.05, 2.3, 0.2, "blue")
    for x in (-0.55, 0.55):
        m.box(x, 0.12, 3.01, 1.02, 2.36, 0.04, "metal")
    return m


def road() -> Mesh:
    m = Mesh().box(0, 0, 0, 7, 0.05, 12, "asphalt")
    for x in (-4.25, 4.25):
        m.box(x, 0, 0, 1.5, 0.17, 12, "concrete")
    for i in range(4):
        m.box(0, 0.05, -4.5 + i * 3, 0.13, 0.004, 1.6, "white")
    return m


def crosswalk() -> Mesh:
    m = Mesh().box(0, 0, 0, 7, 0.05, 4, "asphalt")
    for x in (-4.25, 4.25):
        m.box(x, 0, 0, 1.5, 0.17, 4, "concrete")
    for i in range(7):
        m.box(-3 + i, 0.05, 0, 0.5, 0.004, 3, "white")
    return m


def tree() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.2, 2.4, "darkwood", r_top=0.12, seg=8).ball(0, 1.8, 0, 3.4, 3.4, 3.4, "leaf", rough=0.09)
    return m.ball(0.9, 1.7, 0.6, 1.9, 1.8, 1.9, "leaf", rough=0.1).ball(-0.8, 2.6, -0.5, 2.0, 2.0, 2.0, "pine", rough=0.1)


def pine() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.18, 1.2, "darkwood", seg=8)
    for y, r, h in ((0.8, 1.6, 2.6), (2.3, 1.25, 2.3), (3.7, 0.9, 2.1), (5.0, 0.55, 1.7)):
        m.cone(0, y, 0, r, h, "pine", 9)
    return m


def palm() -> Mesh:
    m = Mesh()
    for i in range(6):
        m.cylinder(0.02 * i * i, i * 0.95, 0, 0.17 - i * 0.012, 1.0, "wood", r_top=0.14 - i * 0.01, seg=8)
    for i in range(9):
        leaf = Mesh().box(0, 0, 0.75, 0.34, 0.03, 1.5, "leaf", (12, 0, 0)).box(0, -0.52, 1.95, 0.24, 0.03, 1.2, "leaf", (42, 0, 0))
        m.add(leaf, 0.55, 5.75, 0, yaw=i * 40)
    return m


def bush() -> Mesh:
    m = Mesh().ball(0, -0.1, 0, 1.3, 1.0, 1.1, "leaf", rough=0.12)
    return m.ball(0.5, -0.08, 0.2, 0.8, 0.7, 0.8, "pine", rough=0.12).ball(-0.5, -0.08, 0.1, 0.8, 0.75, 0.8, "leaf", rough=0.12)


def rock() -> Mesh:
    m = Mesh().ball(0, -0.25, 0, 2.2, 1.7, 1.8, "rock", seg=8, rings=5, rough=0.13)
    return m.ball(1.0, -0.12, 0.5, 0.9, 0.7, 0.8, "rock", seg=7, rings=5, rough=0.14)


def cliff() -> Mesh:
    m = Mesh()
    for i, (x, z, w, h, d) in enumerate(((-3.6, 0, 4.4, 5.6, 4.2), (0, -0.6, 4.6, 7.4, 4.6), (3.6, 0.1, 4.2, 6.2, 4.0), (-1.7, 1.7, 3.2, 3.2, 2.6), (2.1, 1.8, 3.4, 2.4, 2.4))):
        m.box(x, 0, z, w, h, d, "rock" if i % 2 else "earth", (0, 11 * (i % 3 - 1), 0), top=0.78)
    return m


def mountain() -> Mesh:
    m = Mesh()
    for x, z, r, h in ((0, 0, 46, 48), (-34, 6, 32, 30), (33, 8, 34, 34)):
        m.cylinder(x, 0, z, r, h * 0.7, "rock", r_top=r * 0.3, seg=9).cone(x, h * 0.7, z, r * 0.3, h * 0.3, "white", 9)
    return m


def fallen_log() -> Mesh:
    m = Mesh().add(Mesh().cylinder(0, -1.2, 0, 0.24, 2.4, "darkwood", rot=(0, 0, 90), seg=9), y=0.24)
    return m.cylinder(0.4, 0.4, 0, 0.06, 0.4, "darkwood", rot=(20, 0, -25), seg=6)


def pond() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 3.2, 0.06, "earth", r_top=3.0, seg=18)
    return m.cylinder(0, 0.06, 0, 2.8, 0.01, "water", seg=18)


ENVIRONMENTS = {
    "room_01": ("Room", room, "room interior shell set"),
    "corridor_01": ("Corridor", corridor, "corridor hallway interior set"),
    "wall_01": ("Wall", wall, "wall interior modular"),
    "wall_door_01": ("Wall with Doorway", wall_door, "wall doorway interior modular"),
    "wall_window_01": ("Wall with Window", wall_window, "wall window interior modular"),
    "door_01": ("Door", door, "door interior modular"),
    "stairs_01": ("Stairs", stairs, "stairs interior modular"),
    "column_01": ("Column", column, "column pillar architecture modular"),
    "arch_01": ("Arch", arch, "arch architecture modular"),
    "fence_01": ("Fence", fence, "fence exterior modular"),
    "railing_01": ("Railing", railing, "railing exterior modular"),
    "house_01": ("House", house, "house building exterior"),
    "shop_01": ("Shop", shop, "shop store building street exterior"),
    "apartment_01": ("Apartment Building", apartment, "building apartment street exterior"),
    "tower_01": ("Office Tower", tower, "building skyscraper tower city exterior"),
    "warehouse_01": ("Warehouse", warehouse, "building warehouse industrial exterior"),
    "container_01": ("Shipping Container", container, "container industrial exterior"),
    "road_01": ("Road", road, "road street exterior modular"),
    "crosswalk_01": ("Crosswalk", crosswalk, "crosswalk road street exterior modular"),
    "tree_01": ("Tree", tree, "tree foliage nature exterior"),
    "pine_01": ("Pine Tree", pine, "pine tree foliage nature exterior"),
    "palm_01": ("Palm Tree", palm, "palm tree foliage nature exterior"),
    "bush_01": ("Bush", bush, "bush foliage nature exterior"),
    "rock_01": ("Rock", rock, "rock stone nature exterior"),
    "cliff_01": ("Cliff", cliff, "cliff rock nature exterior"),
    "mountain_01": ("Mountains", mountain, "mountain backdrop nature exterior"),
    "log_01": ("Fallen Log", fallen_log, "log wood nature exterior"),
    "pond_01": ("Pond", pond, "pond water nature exterior"),
}
