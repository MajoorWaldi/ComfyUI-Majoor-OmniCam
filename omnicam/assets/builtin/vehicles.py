"""Vehicles, at real size, facing +Z."""

from __future__ import annotations

import math

from .mesh import Mesh


def _wheels(m: Mesh, track: float, axles: tuple[float, ...], r: float, w: float = 0.22) -> Mesh:
    for z in axles:
        for x in (-track / 2, track / 2):
            m.cylinder(x, r - w / 2, z, r, w, "dark", rot=(0, 0, 90), seg=14)
            m.cylinder(x, r - w / 2 - 0.01, z, r * 0.55, w + 0.02, "metal", rot=(0, 0, 90), seg=10)
    return m


def _cabin(m: Mesh, z: float, depth: float, height: float, color: str) -> None:
    """Pillars, roof and front seats. The windows stay open, so the people inside show."""
    rise = height - 0.92
    lean, tilt = (math.degrees(math.atan2(run, rise)) for run in (depth * 0.1, 0.13))
    m.box(0, height - 0.08, z, 1.36, 0.06, depth * 0.84, color)
    for x in (-1, 1):
        # The middle pillar stands behind the driver, whose face stays visible.
        for end, at in ((-1, -0.45), (0, -0.2), (1, 0.45)):
            m.box(x * 0.72, 0.84, z + at * depth, 0.07, rise, 0.07, color, (-lean * end, 0, tilt * x))
        m.box(x * 0.36, 0.7, z - 0.28, 0.5, 0.42, 0.12, "fabric", (-8, 0, 0))
    m.cylinder(0.36, 0.93, z + 0.62, 0.17, 0.03, "dark", rot=(-62, 0, 0), seg=14)


def _car(color: str, cabin_z: float, cabin_d: float, height: float, length: float = 4.3) -> Mesh:
    m = Mesh().box(0, 0.2, 0, 1.78, 0.58, length, color).box(0, 0.78, 0, 1.7, 0.08, length * 0.97, color, top=0.95)
    _cabin(m, cabin_z, cabin_d, height, color)
    front = length / 2
    for x in (-0.62, 0.62):
        m.box(x, 0.56, front, 0.36, 0.14, 0.03, "light").box(x, 0.58, -front, 0.34, 0.12, 0.03, "red")
        m.box(x * 1.52, 0.86, cabin_z + cabin_d * 0.4, 0.2, 0.12, 0.08, color)
    m.box(0, 0.24, front, 1.7, 0.2, 0.1, "dark").box(0, 0.24, -front, 1.7, 0.2, 0.1, "dark")
    return _wheels(m, 1.62, (-length * 0.31, length * 0.31), 0.33)


def sedan() -> Mesh:
    return _car("blue", -0.2, 2.4, 1.45)


def suv() -> Mesh:
    return _car("green", -0.45, 3.2, 1.75, 4.6)


def taxi() -> Mesh:
    return _car("yellow", -0.2, 2.4, 1.45).box(0, 1.43, -0.2, 0.5, 0.14, 0.2, "white")


def van() -> Mesh:
    m = Mesh().box(0, 0.35, -0.5, 1.95, 1.95, 4.2, "white").box(0, 0.35, 2.05, 1.95, 0.75, 0.95, "white")
    m.box(0, 1.1, 1.95, 1.85, 1.05, 0.9, "glass", top=0.72).box(0, 0.28, 2.53, 1.9, 0.24, 0.08, "dark")
    for x in (-0.7, 0.7):
        m.box(x, 0.66, 2.53, 0.34, 0.2, 0.03, "light").box(x, 0.8, -2.61, 0.18, 0.4, 0.03, "red")
    return _wheels(m, 1.8, (-1.6, 1.6), 0.36)


def truck() -> Mesh:
    m = Mesh().box(0, 0.55, 2.9, 2.35, 2.1, 1.9, "red").box(0, 1.55, 3.86, 2.15, 0.85, 0.04, "glass")
    for x in (-1.18, 1.18):
        m.box(x, 1.55, 3.0, 0.03, 0.75, 0.9, "glass")
    m.box(0, 0.6, -1.3, 1.0, 0.25, 6.4, "dark").box(0, 0.95, -1.35, 2.45, 2.6, 6.2, "white").box(0, 0.4, 3.88, 2.3, 0.35, 0.1, "dark")
    return _wheels(m, 2.1, (-3.3, -2.2, 2.8), 0.48, 0.3)


def bus() -> Mesh:
    m = Mesh().box(0, 0.35, 0, 2.5, 2.65, 11, "red").box(0, 3.0, 0, 2.3, 0.12, 10.6, "white")
    for x in (-1.26, 1.26):
        for i in range(7):
            m.box(x, 1.35, -4.4 + i * 1.42, 0.03, 1.1, 1.26, "glass")
    m.box(0, 1.1, 5.51, 2.3, 1.45, 0.03, "glass").box(0, 2.6, 5.52, 1.6, 0.28, 0.03, "dark").box(0, 1.4, -5.51, 2.1, 1.0, 0.03, "glass")
    return _wheels(m, 2.25, (-3.4, 3.6), 0.48, 0.3)


def motorcycle() -> Mesh:
    m = Mesh()
    for z in (-0.72, 0.72):
        m.cylinder(0, 0.25, z, 0.32, 0.14, "dark", rot=(0, 0, 90), seg=16).cylinder(0, 0.24, z, 0.18, 0.16, "metal", rot=(0, 0, 90), seg=12)
    m.box(0, 0.35, 0, 0.28, 0.35, 0.6, "metal").box(0, 0.7, 0.18, 0.3, 0.24, 0.55, "red", top=0.8).box(0, 0.74, -0.42, 0.26, 0.1, 0.7, "dark")
    m.box(0, 0.35, 0.62, 0.1, 0.7, 0.06, "metal", (-22, 0, 0)).box(0, 1.03, 0.42, 0.74, 0.04, 0.04, "dark")
    return m.ball(0, 0.78, 0.62, 0.2, 0.2, 0.16, "light", seg=8)


def bicycle() -> Mesh:
    m = Mesh()
    for z in (-0.52, 0.52):
        m.cylinder(0, 0.32, z, 0.34, 0.04, "dark", rot=(0, 0, 90), seg=20).cylinder(0, 0.315, z, 0.29, 0.05, "metal", rot=(0, 0, 90), seg=20)
    m.box(0, 0.46, 0.2, 0.04, 0.04, 0.62, "blue", (-35, 0, 0)).box(0, 0.8, 0.13, 0.04, 0.04, 0.6, "blue").box(0, 0.3, -0.13, 0.04, 0.62, 0.04, "blue", (-14, 0, 0))
    m.box(0, 0.32, -0.26, 0.05, 0.035, 0.5, "blue").box(0, 0.34, 0.47, 0.04, 0.68, 0.04, "blue", (-14, 0, 0))
    return m.box(0, 0.92, -0.22, 0.13, 0.05, 0.25, "dark").box(0, 1.0, 0.38, 0.54, 0.03, 0.03, "dark")


def rowboat() -> Mesh:
    m = Mesh().box(0, 0, -0.35, 0.9, 0.08, 2.5, "darkwood")
    for x in (-0.6, 0.6):
        m.box(x, 0.02, -0.35, 0.06, 0.5, 2.5, "wood", (0, 0, 18 if x < 0 else -18))
    for x, yaw in ((-0.32, 32), (0.32, -32)):
        m.box(x, 0.02, 1.4, 0.06, 0.52, 1.3, "wood", (0, yaw, 0))
    m.box(0, 0.02, -1.6, 1.25, 0.5, 0.06, "wood")
    for z in (-0.9, 0.2):
        m.box(0, 0.3, z, 1.2, 0.04, 0.26, "wood")
    return m


def airplane() -> Mesh:
    m = Mesh().add(Mesh().cylinder(0, -13, 0, 1.9, 26, "white", rot=(90, 0, 0), seg=16), y=3.4)
    m.ball(0, 1.5, 13.2, 3.8, 3.8, 7, "white", seg=16, rings=8).ball(0, 1.8, -13.5, 3.3, 3.6, 9, "white", seg=16, rings=8)
    for side in (-1, 1):
        m.box(side * 7.6, 2.6, -1.2, 13.5, 0.35, 4.0, "metal", (0, side * 18, side * 4)).box(side * 3.0, 4.2, -15.2, 5.0, 0.2, 2.0, "metal", (0, side * 18, 0))
        m.cylinder(side * 5.4, 0.2, 1.0, 0.95, 3.4, "metal", rot=(90, 0, 0), seg=14)
        m.box(side * 2, 0, -2, 0.4, 2.2, 0.8, "dark")
        for i in range(16):
            m.box(side * 1.86, 3.7, -10 + i * 1.3, 0.08, 0.42, 0.34, "glass")
    return m.box(0, 4.8, -15.2, 0.3, 4.6, 3.2, "blue", (-22, 0, 0)).box(0, 4.2, 14.6, 2.2, 0.6, 1.4, "glass").box(0, 0, 10.5, 0.4, 1.8, 0.7, "dark")


def helicopter() -> Mesh:
    m = Mesh().ball(0, 0.65, 0.6, 2.0, 2.1, 4.2, "dark", seg=12).ball(0, 0.85, 1.35, 1.8, 1.65, 2.9, "glass", seg=12)
    m.box(0, 1.65, -3.2, 0.36, 0.4, 4.8, "dark").box(0, 1.6, -5.5, 0.12, 1.5, 0.7, "red", (-15, 0, 0))
    m.box(0, 2.6, 0.3, 0.2, 0.45, 0.2, "metal").box(0, 3.05, 0.3, 0.3, 0.05, 9.6, "metal").box(0, 3.05, 0.3, 9.6, 0.05, 0.3, "metal")
    for x in (-0.95, 0.95):
        m.box(x, 0, 0.5, 0.1, 0.1, 3.4, "metal").box(x * 0.85, 0.1, 1.4, 0.07, 0.9, 0.07, "metal").box(x * 0.85, 0.1, -0.5, 0.07, 0.9, 0.07, "metal")
    return m


VEHICLES = {
    "sedan_01": ("Sedan", sedan, "car sedan vehicle"),
    "suv_01": ("SUV", suv, "car suv vehicle"),
    "taxi_01": ("Taxi", taxi, "car taxi vehicle"),
    "van_01": ("Van", van, "van vehicle"),
    "truck_01": ("Truck", truck, "truck vehicle"),
    "bus_01": ("Bus", bus, "bus vehicle"),
    "motorcycle_01": ("Motorcycle", motorcycle, "motorcycle motorbike vehicle"),
    "bicycle_01": ("Bicycle", bicycle, "bicycle bike vehicle"),
    "rowboat_01": ("Rowing Boat", rowboat, "boat vehicle"),
    "airplane_01": ("Airliner", airplane, "airplane plane aircraft vehicle"),
    "helicopter_01": ("Helicopter", helicopter, "helicopter aircraft vehicle"),
}
