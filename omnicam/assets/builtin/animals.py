"""Rigged, animated low-poly animals, at real size, facing +Z."""

from __future__ import annotations

import math
from collections.abc import Callable
from dataclasses import dataclass
from itertools import pairwise

from .mesh import Mesh, Vec3
from .rig import Clip, Pose, rigged_glb

#: Ground speed against the pendulum speed of the legs; web-src/director/choreography/animals.js has the same.
WALK_FROUDE, RUN_FROUDE = 0.47, 2.3

_LEGS = ("FrontLeft", "FrontRight", "HindLeft", "HindRight")
_QUADRUPED = {"Body": "", "Neck": "Body", "Head": "Neck", "Tail": "Body"} | {
    joint: parent for leg in _LEGS for joint, parent in ((f"{leg}Leg", "Body"), (f"{leg}Foot", f"{leg}Leg"))}
_BIRD = {"Body": "", "Neck": "Body", "Head": "Neck", "Tail": "Body", "LeftWing": "Body", "RightWing": "Body",
         "LeftLeg": "Body", "RightLeg": "Body"}


@dataclass(frozen=True)
class Quadruped:
    leg: float
    length: float
    depth: float
    width: float
    neck: float
    #: Degrees above the horizontal.
    neck_angle: float
    head: float
    fur: str
    #: Length, and degrees from hanging straight down.
    tail: tuple[float, float]
    #: What makes the species: draws on the Head joint, whose muzzle starts at the given point.
    details: Callable[[Mesh, Vec3, float], None]
    legs: str = ""
    snout: float = 0.55
    slim: float = 0.2
    rough: float = 0.0
    sits: bool = False


def _rod(m: Mesh, start: Vec3, end: Vec3, r_start: float, r_end: float, color: str, seg: int = 8) -> None:
    """A tapered limb in the plane x = start.x."""
    dy, dz = end[1] - start[1], end[2] - start[2]
    length = math.hypot(dy, dz)
    m.cylinder(start[0], (start[1] + end[1] - length) / 2, (start[2] + end[2]) / 2, r_start, length, color,
               r_top=r_end, seg=seg, rot=(math.degrees(math.atan2(dz, dy)), 0, 0))


def _along(origin: Vec3, degrees: float, distance: float) -> Vec3:
    """A point ``distance`` ahead of ``origin``, ``degrees`` above the horizontal."""
    a = math.radians(degrees)
    return (origin[0], origin[1] + math.sin(a) * distance, origin[2] + math.cos(a) * distance)


def _ears(m: Mesh, at: Vec3, head: float, color: str, w: float, h: float, spread: float = 0.26, tilt: float = 12) -> None:
    for x in (-1, 1):
        m.box(at[0] + x * head * spread, at[1] + head * 0.2, at[2] - head * 0.08, head * w, head * h, head * 0.09, color, (0, 0, -tilt * x), top=0.35)


def _dog(m: Mesh, at: Vec3, k: float) -> None:
    _ears(m, at, k, "darkwood", 0.24, 0.42)
    m.ball(0, at[1] - 0.02 * k, at[2] + 0.72 * k, 0.16 * k, 0.13 * k, 0.13 * k, "dark", seg=6, rings=4)


def _cat(m: Mesh, at: Vec3, k: float) -> None:
    _ears(m, at, k, "metal", 0.34, 0.42, 0.28, 8)


def _horse(m: Mesh, at: Vec3, k: float) -> None:
    _ears(m, at, k, "darkwood", 0.12, 0.3, 0.14, 5)
    m.box(0, at[1] + 0.12 * k, at[2] - 0.06 * k, 0.07 * k, 0.24 * k, 0.22 * k, "dark")


def _cow(m: Mesh, at: Vec3, k: float) -> None:
    for x in (-1, 1):
        m.box(x * 0.34 * k, at[1] + 0.08 * k, at[2] - 0.08 * k, 0.34 * k, 0.14 * k, 0.07 * k, "darkwood", (0, 0, -10 * x))
        m.cylinder(x * 0.24 * k, at[1] + 0.2 * k, at[2] - 0.05 * k, 0.045 * k, 0.3 * k, "sand", r_top=0.01 * k, seg=6, rot=(20, 0, -24 * x))


def _pig(m: Mesh, at: Vec3, k: float) -> None:
    _ears(m, at, k, "skin", 0.28, 0.3, 0.26, 24)
    m.cylinder(0, at[1] - 0.17 * k, at[2] + 0.66 * k, 0.15 * k, 0.1 * k, "red", rot=(90, 0, 0), seg=8)


def _sheep(m: Mesh, at: Vec3, k: float) -> None:
    for x in (-1, 1):
        m.box(x * 0.34 * k, at[1] + 0.02 * k, at[2] - 0.05 * k, 0.32 * k, 0.12 * k, 0.07 * k, "dark", (0, 0, -20 * x))
    m.ball(0, at[1] + 0.06 * k, at[2] - 0.12 * k, 0.5 * k, 0.4 * k, 0.45 * k, "white", rough=0.1)


def _deer(m: Mesh, at: Vec3, k: float) -> None:
    _ears(m, at, k, "wood", 0.18, 0.42, 0.24, 48)
    for x in (-1, 1):
        m.box(x * 0.3 * k, at[1] + 0.2 * k, at[2] - 0.1 * k, 0.06 * k, 1.2 * k, 0.06 * k, "sand", (-14, 0, -18 * x))
        for i, height in enumerate((0.62, 0.98)):
            m.box(x * (0.3 + 0.1 * i) * k, at[1] + height * k, at[2] + (0.02 - 0.08 * i) * k, 0.05 * k, 0.42 * k, 0.05 * k, "sand", (42, 0, 0))


def _bear(m: Mesh, at: Vec3, k: float) -> None:
    for x in (-1, 1):
        m.ball(x * 0.27 * k, at[1] + 0.2 * k, at[2] - 0.08 * k, 0.22 * k, 0.22 * k, 0.12 * k, "darkwood", seg=8, rings=4)
    m.ball(0, at[1] - 0.04 * k, at[2] + 0.62 * k, 0.17 * k, 0.13 * k, 0.12 * k, "dark", seg=6, rings=4)


def _lion(m: Mesh, at: Vec3, k: float) -> None:
    m.ball(0, at[1] - 0.72 * k, at[2] - 0.62 * k, 1.3 * k, 1.45 * k, 0.86 * k, "darkwood", seg=10, rough=0.08)
    for x in (-1, 1):
        m.ball(x * 0.3 * k, at[1] + 0.26 * k, at[2] - 0.04 * k, 0.22 * k, 0.22 * k, 0.12 * k, "yellow", seg=8, rings=4)


def _elephant(m: Mesh, at: Vec3, k: float) -> None:
    for x in (-1, 1):
        m.box(x * 0.72 * k, at[1] - 0.6 * k, at[2] - 0.22 * k, 0.75 * k, 0.95 * k, 0.06 * k, "rock", (0, 22 * x, 4 * x), top=0.85)
        _rod(m, (x * 0.24 * k, at[1] - 0.28 * k, at[2] + 0.36 * k), (x * 0.24 * k, at[1] - 0.52 * k, at[2] + 0.85 * k), 0.06 * k, 0.02 * k, "white", 6)
    points = [(0.0, -0.05, 0.42), (0.0, -0.5, 0.66), (0.0, -0.98, 0.68), (0.0, -1.3, 0.78)]
    for i, (a, b) in enumerate(pairwise(points)):
        start, end = ((0.0, at[1] + p[1] * k, at[2] + p[2] * k) for p in (a, b))
        _rod(m, start, end, (0.17 - 0.035 * i) * k, (0.135 - 0.035 * i) * k, "rock")


ANIMALS: dict[str, tuple[str, Quadruped, str]] = {
    "dog_01": ("Dog", Quadruped(0.34, 0.68, 0.25, 0.21, 0.17, 48, 0.24, "wood", (0.3, 130), _dog, snout=0.62, slim=0.17, sits=True), "dog puppy pet animal"),
    "cat_01": ("Cat", Quadruped(0.16, 0.38, 0.14, 0.12, 0.07, 42, 0.12, "metal", (0.28, 140), _cat, snout=0.3, slim=0.17, sits=True), "cat kitten pet animal"),
    "horse_01": ("Horse", Quadruped(0.92, 1.55, 0.62, 0.5, 0.78, 52, 0.5, "darkwood", (0.75, 14), _horse, snout=0.95, slim=0.16), "horse pony mount animal"),
    "cow_01": ("Cow", Quadruped(0.66, 1.65, 0.76, 0.62, 0.36, 22, 0.44, "white", (0.8, 6), _cow, snout=0.8), "cow bull cattle farm animal"),
    "pig_01": ("Pig", Quadruped(0.27, 1.0, 0.5, 0.42, 0.1, 4, 0.34, "skin", (0.14, 120), _pig, snout=0.6), "pig hog farm animal"),
    "sheep_01": ("Sheep", Quadruped(0.36, 0.95, 0.52, 0.5, 0.2, 32, 0.26, "white", (0.16, 20), _sheep, legs="dark", snout=0.7, slim=0.14, rough=0.07), "sheep lamb farm animal"),
    "deer_01": ("Deer", Quadruped(0.74, 1.15, 0.42, 0.34, 0.5, 58, 0.3, "wood", (0.16, 50), _deer, snout=0.8, slim=0.15), "deer stag wild animal"),
    "bear_01": ("Bear", Quadruped(0.48, 1.5, 0.74, 0.66, 0.2, 12, 0.46, "darkwood", (0.12, 60), _bear, snout=0.6, slim=0.32, sits=True), "bear grizzly wild animal"),
    "lion_01": ("Lion", Quadruped(0.52, 1.4, 0.46, 0.4, 0.26, 36, 0.38, "yellow", (0.8, 40), _lion, snout=0.5, slim=0.22, sits=True), "lion feline wild animal"),
    "elephant_01": ("Elephant", Quadruped(1.35, 3.0, 1.6, 1.4, 0.35, 16, 1.05, "rock", (1.1, 8), _elephant, snout=0.15, slim=0.3), "elephant wild animal"),
}


@dataclass(frozen=True)
class Bird:
    leg: float
    length: float
    girth: float
    neck: float
    head: float
    span: float
    color: str
    wing: str
    comb: bool = False


BIRDS: dict[str, tuple[str, Bird, str]] = {
    "chicken_01": ("Chicken", Bird(0.13, 0.3, 0.21, 0.12, 0.09, 0.2, "white", "sand", comb=True), "chicken hen rooster bird farm animal"),
    "bird_01": ("Bird", Bird(0.06, 0.24, 0.12, 0.04, 0.08, 0.32, "metal", "dark"), "bird pigeon crow animal"),
}


def _quadruped_rest(a: Quadruped) -> dict[str, Vec3]:
    middle = a.leg * 0.92 + a.depth / 2
    neck = (0.0, middle + a.depth * 0.18, a.length * 0.4)
    rest: dict[str, Vec3] = {"Body": (0, middle, 0), "Neck": neck, "Head": _along(neck, a.neck_angle, a.neck),
                             "Tail": (0, middle + a.depth * 0.28, -a.length * WALK_FROUDE)}
    for leg in _LEGS:
        x = (1 if leg.endswith("Left") else -1) * a.width * 0.3
        z = a.length * (0.34 if leg.startswith("Front") else -0.36)
        rest |= {f"{leg}Leg": (x, a.leg + a.depth * 0.2, z), f"{leg}Foot": (x, a.leg * 0.5, z)}
    return rest


def quadruped_mesh(a: Quadruped) -> Mesh:
    m, rest, joints = Mesh(), _quadruped_rest(a), tuple(_QUADRUPED)

    def on(joint: str) -> Vec3:
        m.joint = joints.index(joint)
        return rest[joint]

    _, middle, _ = on("Body")
    for z, width, depth, length in ((0.0, 0.94, 0.92, 0.94), (0.24, 1.0, 1.0, 0.52), (-0.27, 0.98, 0.94, 0.46)):
        m.ball(0, middle - a.depth * depth / 2, z * a.length, a.width * width, a.depth * depth, a.length * length, a.fur, seg=10, rings=7, rough=a.rough)
    neck, head = on("Neck"), rest["Head"]
    _rod(m, _along(neck, a.neck_angle, -a.depth * 0.2), head, a.depth * 0.32, a.head * 0.3, a.fur)
    on("Head")
    k = a.head
    m.ball(0, head[1] - 0.32 * k, head[2] - 0.3 * k, 0.62 * k, 0.64 * k, 0.72 * k, a.fur, seg=10, rings=6)
    _rod(m, (0, head[1] - 0.04 * k, head[2] + 0.12 * k), (0, head[1] - (0.1 + a.snout * 0.25) * k, head[2] + (0.2 + a.snout) * k), 0.24 * k, 0.15 * k, a.fur)
    for x in (-1.0, 1.0):
        m.ball(x * 0.27 * k, head[1] + 0.04 * k, head[2] + 0.12 * k, 0.09 * k, 0.1 * k, 0.1 * k, "dark", seg=6, rings=4)
    a.details(m, head, k)
    tail = on("Tail")
    length, angle = a.tail
    end = (0.0, tail[1] - math.cos(math.radians(angle)) * length, tail[2] - math.sin(math.radians(angle)) * length)
    _rod(m, tail, end, a.depth * 0.07, a.depth * 0.04, a.fur, 6)
    if a.details in (_horse, _lion, _cow):
        m.ball(0, end[1] - 0.08 * length, end[2], 0.16 * length, 0.34 * length, 0.18 * length, "dark", seg=6)
    for leg in _LEGS:
        x, y, z = on(f"{leg}Leg")
        color, r, knee = a.legs or a.fur, a.leg * a.slim / 2, rest[f"{leg}Foot"][1]
        m.ball(x, y - a.depth * 0.3, z, r * 3, a.depth * 0.55, r * 3.8, a.fur, seg=8)
        _rod(m, (x, knee, z), (x, y, z), r * 0.85, r * 1.3, color)
        on(f"{leg}Foot")
        m.ball(x, knee - r, z, r * 1.8, r * 2, r * 1.8, color, seg=8, rings=4)
        _rod(m, (x, 0.02 * a.leg, z), (x, knee, z), r * 0.75, r * 0.85, color)
        m.box(x, 0, z + r * 0.4, r * 2, a.leg * 0.08, r * 2.8, "dark" if not a.sits else color, top=0.85)
    return m


def _gait(a: Quadruped, phases: dict[str, float], reach: float, flex: float, pitch: float, p: float) -> Pose:
    pose: Pose = {"Body": (pitch * math.sin(p), 0, 0), "Neck": (-pitch * 1.4 * math.sin(p) + reach * 0.12 * math.sin(2 * p), 0, 0),
                  "Tail": (-reach * 0.5, 8 * math.sin(p), 0)}
    for leg, offset in phases.items():
        q = p + 2 * math.pi * offset
        pose[f"{leg}Leg"] = (-reach * math.sin(q) - pitch * math.sin(p), 0, 0)
        pose[f"{leg}Foot"] = (4 + flex * max(0.0, math.cos(q)) ** 1.5, 0, 0)
    return pose


_WALK = {"HindLeft": 0.0, "FrontLeft": 0.25, "HindRight": 0.5, "FrontRight": 0.75}
_GALLOP = {"HindLeft": 0.0, "HindRight": 0.1, "FrontLeft": 0.45, "FrontRight": 0.55}


def _stand(p: float) -> Pose:
    return {"Neck": (2 * math.sin(p), 0, 0), "Head": (0, 7 * math.sin(p), 0), "Tail": (0, 16 * math.sin(2 * p), 0)}


def _graze(a: Quadruped) -> Callable[[float], Pose]:
    def pose(p: float) -> Pose:
        return {"Neck": (a.neck_angle + 42 + 3 * math.sin(p), 0, 0), "Head": (-12 + 5 * math.sin(3 * p), 0, 0), "Tail": (0, 14 * math.sin(p), 0)}
    return pose


def _sit(a: Quadruped) -> Callable[[float], Pose]:
    """Hindquarters down: the body tilts until the front legs stand upright."""
    leg, base = a.leg + a.depth * 0.2, a.length * 0.7
    tilt = math.degrees(math.asin(min(0.72, 0.72 * leg / base)))

    def pose(p: float) -> Pose:
        folded: Pose = {"Body": (-tilt, 0, 0), "Neck": (tilt * 0.55 + 2 * math.sin(p), 0, 0), "Head": (tilt * 0.4, 8 * math.sin(p), 0),
                        "Tail": (tilt - 25, 12 * math.sin(2 * p), 0)}
        for side in ("Left", "Right"):
            folded |= {f"Front{side}Leg": (tilt, 0, 0), f"Hind{side}Leg": (tilt - 72, 0, 0), f"Hind{side}Foot": (120, 0, 0)}
        return folded
    return pose


def _pace(height: float, leg: float, reach: float, froude: float) -> float:
    """Seconds per stride at which the feet do not slide at the speed that
    the Director gives an animal of this height."""
    speed = froude * math.sqrt(9.81 * height / 2)
    return round(4 * leg * math.sin(math.radians(reach)) / speed, 3)


def quadruped_clips(a: Quadruped) -> list[Clip]:
    height = quadruped_mesh(a).bounds()[1][1]
    leg = a.leg + a.depth * 0.2
    clips = [
        Clip("Idle", 4.0, _stand),
        Clip("Walk", _pace(height, leg, 24, WALK_FROUDE), lambda p: _gait(a, _WALK, 24, 46, 0, p)),
        Clip("Run", _pace(height, leg, 40, RUN_FROUDE) * 2, lambda p: _gait(a, _GALLOP, 40, 80, 6, p), a.leg * 0.12),
        Clip("Eat", 3.0, _graze(a)),
    ]
    return [*clips, Clip("Sit", 4.0, _sit(a))] if a.sits else clips


def quadruped_glb(a: Quadruped) -> bytes:
    soles = [(f"{leg}Foot", (0, -a.leg * 0.5, z * a.leg * a.slim)) for leg in _LEGS for z in (-0.5, 0.9)]
    if a.sits:
        soles.append(("Body", (0, -a.depth * 0.38, -a.length * 0.44)))
    return rigged_glb(quadruped_mesh(a), _QUADRUPED, _quadruped_rest(a), soles, quadruped_clips(a))


# -- birds ------------------------------------------------------------- #
def _bird_rest(b: Bird) -> dict[str, Vec3]:
    middle = b.leg + b.girth * 0.45
    neck = (0.0, middle + b.girth * 0.22, b.length * 0.34)
    return {"Body": (0, middle, 0), "Neck": neck, "Head": _along(neck, 72, b.neck), "Tail": (0, middle + b.girth * 0.15, -b.length * 0.42),
            "LeftWing": (b.girth * 0.4, middle + b.girth * 0.24, b.length * 0.2), "RightWing": (-b.girth * 0.4, middle + b.girth * 0.24, b.length * 0.2),
            "LeftLeg": (b.girth * 0.22, middle - b.girth * 0.2, 0), "RightLeg": (-b.girth * 0.22, middle - b.girth * 0.2, 0)}


def bird_mesh(b: Bird) -> Mesh:
    m, rest, joints = Mesh(), _bird_rest(b), tuple(_BIRD)

    def on(joint: str) -> Vec3:
        m.joint = joints.index(joint)
        return rest[joint]

    _, middle, _ = on("Body")
    m.ball(0, middle - b.girth / 2, 0, b.girth, b.girth, b.length, b.color, seg=10, rings=7)
    neck = on("Neck")
    _rod(m, _along(neck, 72, -b.girth * 0.2), rest["Head"], b.girth * 0.3, b.head * 0.38, b.color)
    x, y, z = on("Head")
    m.ball(x, y - b.head * 0.4, z - b.head * 0.4, b.head * 0.85, b.head * 0.9, b.head, b.color, seg=8)
    m.cylinder(x, y - b.head * 0.25, z + b.head * 0.72, b.head * 0.16, b.head * 0.5, "yellow", r_top=0.002, seg=6, rot=(96, 0, 0))
    for side in (-1, 1):
        m.ball(side * b.head * 0.38, y, z + b.head * 0.18, b.head * 0.14, b.head * 0.16, b.head * 0.16, "dark", seg=6, rings=4)
    if b.comb:
        m.box(x, y + b.head * 0.38, z - b.head * 0.05, b.head * 0.14, b.head * 0.42, b.head * 0.7, "red", top=0.7)
        m.box(x, y - b.head * 0.85, z + b.head * 0.4, b.head * 0.14, b.head * 0.5, b.head * 0.2, "red")
    _, y, z = on("Tail")
    m.box(0, y - 0.01, z - b.length * 0.2, b.girth * 0.5, b.girth * 0.12, b.length * 0.5, b.wing, (28 if b.comb else 6, 0, 0))
    for name, side in (("LeftWing", 1), ("RightWing", -1)):
        x, y, z = on(name)
        m.box(x + side * b.girth * 0.12, y - b.girth * 0.1, z - b.span * 0.5, b.girth * 0.55, b.girth * 0.07, b.span, b.wing, (0, 0, -32 * side))
    for name in ("LeftLeg", "RightLeg"):
        x, y, z = on(name)
        _rod(m, (x, 0.01, z), (x, y, z), b.girth * 0.035, b.girth * 0.05, "yellow", 6)
        m.box(x, 0, z + b.leg * 0.2, b.leg * 0.4, 0.01, b.leg * 0.65, "yellow")
    return m


def _bird_gait(reach: float, bob: float, p: float) -> Pose:
    return {"LeftLeg": (-reach * math.sin(p), 0, 0), "RightLeg": (reach * math.sin(p), 0, 0), "Neck": (bob * math.sin(2 * p), 0, 0), "Body": (0, 0, 3 * math.sin(p))}


def _flap(p: float) -> Pose:
    lift = 38 * math.sin(p) + 6
    return {"Body": (4, 0, 0), "Neck": (42, 0, 0), "Head": (-34, 0, 0), "LeftWing": (0, -86, lift), "RightWing": (0, 86, -lift),
            "LeftLeg": (78, 0, 0), "RightLeg": (78, 0, 0)}


def bird_clips(b: Bird) -> list[Clip]:
    height = bird_mesh(b).bounds()[1][1]
    leg = _bird_rest(b)["LeftLeg"][1]
    return [
        Clip("Idle", 3.0, lambda p: {"Neck": (6 * max(0.0, math.sin(2 * p)), 0, 0), "Head": (0, 28 * math.sin(p), 0)}),
        Clip("Walk", _pace(height, leg, 30, WALK_FROUDE), lambda p: _bird_gait(30, 10, p)),
        Clip("Run", _pace(height, leg, 46, RUN_FROUDE) * 2, lambda p: _bird_gait(46, 6, p), b.leg * 0.2),
        Clip("Eat", 1.6, lambda p: {"Body": (26, 0, 0), "Neck": (62 + 24 * math.sin(2 * p), 0, 0), "LeftLeg": (-26, 0, 0), "RightLeg": (-26, 0, 0)}),
        Clip("Fly", 0.4, _flap),
    ]


def bird_glb(b: Bird) -> bytes:
    foot = -_bird_rest(b)["LeftLeg"][1]
    return rigged_glb(bird_mesh(b), _BIRD, _bird_rest(b), [(leg, (0, foot, 0)) for leg in ("LeftLeg", "RightLeg")], bird_clips(b))
