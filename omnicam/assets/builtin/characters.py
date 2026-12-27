"""Rigged, animated low-poly people, facing +Z.

Every joint rests with an identity rotation, so an Euler angle below reads the
same on any bone: +X tips a hanging limb backward and an upright spine forward.
"""

from __future__ import annotations

import math
from collections.abc import Callable
from dataclasses import dataclass
from itertools import pairwise

from .mesh import Mesh, Vec3
from .rig import Clip, Pose, rigged_glb

#: joint -> (parent, canonical joints it drives)
SKELETON: dict[str, tuple[str, tuple[str, ...]]] = {
    "Hips": ("", ("root", "pelvis")),
    "Spine": ("Hips", ("spine",)),
    "Spine2": ("Spine", ("chest",)),
    "Neck": ("Spine2", ("neck",)),
    "Head": ("Neck", ("head",)),
    "LeftShoulder": ("Spine2", ("clavicle_l",)),
    "LeftArm": ("LeftShoulder", ("upper_arm_l",)),
    "LeftForeArm": ("LeftArm", ("lower_arm_l",)),
    "LeftHand": ("LeftForeArm", ("hand_l",)),
    "RightShoulder": ("Spine2", ("clavicle_r",)),
    "RightArm": ("RightShoulder", ("upper_arm_r",)),
    "RightForeArm": ("RightArm", ("lower_arm_r",)),
    "RightHand": ("RightForeArm", ("hand_r",)),
    "LeftUpLeg": ("Hips", ("upper_leg_l",)),
    "LeftLeg": ("LeftUpLeg", ("lower_leg_l",)),
    "LeftFoot": ("LeftLeg", ("foot_l",)),
    "LeftToeBase": ("LeftFoot", ("toe_l",)),
    "RightUpLeg": ("Hips", ("upper_leg_r",)),
    "RightLeg": ("RightUpLeg", ("lower_leg_r",)),
    "RightFoot": ("RightLeg", ("foot_r",)),
    "RightToeBase": ("RightFoot", ("toe_r",)),
}
JOINTS = tuple(SKELETON)
BONE_MAP = {canonical: joint for joint, (_, mapped) in SKELETON.items() for canonical in mapped}


@dataclass(frozen=True)
class Body:
    height: float
    shoulders: float = 1.0
    hips: float = 1.0
    head: float = 1.0
    top: str = "cloth"
    legs: str = "trousers"
    hair: str = "darkwood"
    long_hair: bool = False


BODIES = {
    "human_neutral_01": ("Human Neutral", Body(1.75), "human person adult"),
    "human_male_01": ("Man", Body(1.82, shoulders=1.12, top="blue", hair="dark"), "human person man adult"),
    "human_female_01": ("Woman", Body(1.68, shoulders=0.9, hips=1.08, top="red", long_hair=True), "human person woman adult"),
    "human_child_01": ("Child", Body(1.2, shoulders=0.95, head=1.3, top="yellow", legs="blue"), "human person child"),
}


def _rest(body: Body) -> dict[str, Vec3]:
    h, s, w = body.height, body.shoulders * body.height, body.hips * body.height
    rest: dict[str, Vec3] = {
        "Hips": (0, 0.54 * h, 0), "Spine": (0, 0.6 * h, 0), "Spine2": (0, 0.7 * h, 0),
        "Neck": (0, 0.83 * h, 0), "Head": (0, 0.87 * h, 0),
    }
    for side, k in (("Left", 1), ("Right", -1)):
        rest |= {
            f"{side}Shoulder": (k * 0.03 * s, 0.81 * h, 0), f"{side}Arm": (k * 0.108 * s, 0.81 * h, 0),
            f"{side}ForeArm": (k * 0.125 * s, 0.635 * h, 0), f"{side}Hand": (k * 0.135 * s, 0.485 * h, 0),
            f"{side}UpLeg": (k * 0.052 * w, 0.52 * h, 0), f"{side}Leg": (k * 0.054 * w, 0.285 * h, 0),
            f"{side}Foot": (k * 0.054 * w, 0.05 * h, 0), f"{side}ToeBase": (k * 0.054 * w, 0.016 * h, 0.075 * h),
        }
    return rest


def _limb(m: Mesh, top: Vec3, bottom: Vec3, r_top: float, r_bottom: float, color: str) -> None:
    dx, dy = top[0] - bottom[0], top[1] - bottom[1]
    length = math.hypot(dx, dy)
    m.cylinder((top[0] + bottom[0]) / 2, (top[1] + bottom[1] - length) / 2, 0, r_bottom, length, color,
               r_top=r_top, seg=8, rot=(0, 0, math.degrees(math.atan2(-dx, dy))))


def _ball(m: Mesh, at: Vec3, w: float, h: float, d: float, color: str, seg: int = 8, rings: int = 6) -> None:
    m.ball(at[0], at[1] - h / 2, at[2], w, h, d, color, seg=seg, rings=rings)


def body_mesh(body: Body) -> Mesh:
    m, rest, h = Mesh(), _rest(body), body.height
    s, w = body.shoulders * h, body.hips * h

    def on(joint: str) -> Vec3:
        m.joint = JOINTS.index(joint)
        return rest[joint]

    on("Hips")
    _ball(m, (0, 0.525 * h, 0), 0.2 * w, 0.13 * h, 0.13 * h, body.legs, seg=10)
    on("Spine")
    _ball(m, (0, 0.635 * h, 0), 0.165 * h, 0.2 * h, 0.115 * h, body.top, seg=10)
    on("Spine2")
    _ball(m, (0, 0.745 * h, 0), 0.215 * s, 0.215 * h, 0.13 * h, body.top, seg=10)
    neck = on("Neck")
    _limb(m, (0, 0.885 * h, 0), (0, neck[1] - 0.02 * h, 0), 0.028 * h, 0.034 * h, "skin")
    on("Head")
    k, face = body.head * h, 0.87 * h
    size = 1.0 * h - face
    _ball(m, (0, face + size * 0.47, 0.004 * h), 0.088 * k, size, 0.108 * k, "skin", seg=12, rings=8)
    _ball(m, (0, face + size * 0.46, 0.062 * k), 0.014 * k, 0.022 * k, 0.018 * k, "skin", seg=6, rings=4)
    _ball(m, (0, face + size * 0.68, -0.012 * k), 0.098 * k, size * 0.68, 0.112 * k, body.hair, seg=12, rings=8)
    if body.long_hair:
        _ball(m, (0, face + size * 0.3, -0.035 * k), 0.095 * k, size * 1.15, 0.055 * k, body.hair, seg=10)

    for side in ("Left", "Right"):
        shoulder, elbow, wrist = rest[f"{side}Arm"], rest[f"{side}ForeArm"], rest[f"{side}Hand"]
        hip, knee, ankle = rest[f"{side}UpLeg"], rest[f"{side}Leg"], rest[f"{side}Foot"]
        on(f"{side}Arm")
        _ball(m, shoulder, 0.066 * h, 0.066 * h, 0.066 * h, body.top)
        _limb(m, shoulder, elbow, 0.03 * h, 0.024 * h, body.top)
        on(f"{side}ForeArm")
        _ball(m, elbow, 0.048 * h, 0.048 * h, 0.048 * h, body.top)
        _limb(m, elbow, wrist, 0.023 * h, 0.017 * h, "skin")
        on(f"{side}Hand")
        _ball(m, (wrist[0], wrist[1] - 0.035 * h, 0.004 * h), 0.026 * h, 0.095 * h, 0.05 * h, "skin")
        on(f"{side}UpLeg")
        _ball(m, hip, 0.092 * h, 0.092 * h, 0.1 * h, body.legs)
        _limb(m, hip, knee, 0.046 * h, 0.034 * h, body.legs)
        on(f"{side}Leg")
        _ball(m, knee, 0.066 * h, 0.066 * h, 0.066 * h, body.legs)
        _limb(m, knee, ankle, 0.034 * h, 0.022 * h, body.legs)
        on(f"{side}Foot")
        m.box(ankle[0], 0, 0.02 * h, 0.05 * h, 0.05 * h, 0.115 * h, "shoe", top=0.85)
        on(f"{side}ToeBase")
        m.box(ankle[0], 0, 0.097 * h, 0.052 * h, 0.03 * h, 0.05 * h, "shoe", top=0.85)
    return m


# -- clips ------------------------------------------------------------- #
def _arms(swing_l: float, swing_r: float, bend: float) -> Pose:
    return {"LeftArm": (-swing_l, 0, 4), "RightArm": (-swing_r, 0, -4),
            "LeftForeArm": (-bend, 0, 0), "RightForeArm": (-bend, 0, 0)}


def _stride(p: float, reach: float, flex: float, lean: float, bend: float) -> Pose:
    pose = _arms(-reach * 0.9 * math.sin(p), reach * 0.9 * math.sin(p), bend)
    for side, q in (("Left", p), ("Right", p + math.pi)):
        thigh = reach * math.sin(q) + reach * 0.15
        knee = 6 + flex * max(0.0, math.cos(q)) ** 1.5
        pose[f"{side}UpLeg"] = (-thigh - lean, 0, 0)
        pose[f"{side}Leg"] = (knee, 0, 0)
        # The sole stays level on stance and trails while the leg swings.
        pose[f"{side}Foot"] = ((thigh - knee) * 0.75, 0, 0)
    turn = 5 * math.sin(p)
    return pose | {"Hips": (lean, -turn, 0), "Spine2": (0, 2 * turn, 0), "Head": (-lean * 0.6, -turn, 0)}


def _idle(p: float) -> Pose:
    return _arms(1.5 * math.sin(p), 1.5 * math.sin(p), 10) | {
        "Spine2": (1.2 * math.sin(p), 0, 0), "Head": (-1.2 * math.sin(p), 3 * math.sin(p), 0)}


def _sit(p: float) -> Pose:
    pose = _idle(p) | {"LeftArm": (-14, 0, 3), "RightArm": (-14, 0, -3), "LeftForeArm": (-56, 0, 0), "RightForeArm": (-56, 0, 0)}
    for side, k in (("Left", 1), ("Right", -1)):
        pose[f"{side}UpLeg"] = (-88, 5 * k, 0)
        pose[f"{side}Leg"] = (88, 0, 0)
    return pose


def _talk(p: float) -> Pose:
    return _idle(p) | {
        "LeftArm": (-22 - 8 * math.sin(p), 0, 8), "LeftForeArm": (-72 - 14 * math.sin(2 * p), -18, 0),
        "RightArm": (-26 - 10 * math.cos(p), 0, -8), "RightForeArm": (-78 - 16 * math.cos(2 * p), 18, 0),
        "Head": (4 * math.sin(2 * p), 6 * math.sin(p), 0), "Spine2": (3, 4 * math.sin(p), 0)}


def _wave(p: float) -> Pose:
    return _idle(p) | {"RightArm": (0, 0, -98), "RightForeArm": (0, 0, -72 - 20 * math.sin(2 * p)), "Head": (0, -6, 0)}


def _crouch(p: float) -> Pose:
    pose = _idle(p) | {"Hips": (24, 0, 0), "Head": (-20, 6 * math.sin(p), 0), "LeftArm": (-40, 0, 8), "RightArm": (-40, 0, -8),
                       "LeftForeArm": (-60, 0, 0), "RightForeArm": (-60, 0, 0)}
    for side, k in (("Left", 1), ("Right", -1)):
        pose[f"{side}UpLeg"] = (-104, 10 * k, 0)
        pose[f"{side}Leg"] = (106, 0, 0)
        pose[f"{side}Foot"] = (-26, 0, 0)
    return pose


def _keyed(p: float, keys: list[tuple[float, Pose]]) -> Pose:
    """Ease between poses placed along the clip (0 to 1); absent joints rest."""
    t = p / (2 * math.pi)
    for (start, left), (end, right) in pairwise(keys):
        if t <= end:
            u = max(0.0, (t - start) / (end - start))
            u = u * u * (3 - 2 * u)
            pose: Pose = {}
            for joint in left | right:
                (ax, ay, az), (bx, by, bz) = left.get(joint, (0, 0, 0)), right.get(joint, (0, 0, 0))
                pose[joint] = (ax + (bx - ax) * u, ay + (by - ay) * u, az + (bz - az) * u)
            return pose
    return keys[-1][1]


def _ride(p: float) -> Pose:
    bounce = 4 * math.sin(p)
    pose: Pose = {"Spine": (6 + bounce, 0, 0), "Head": (-6 - bounce, 0, 0), "LeftArm": (-34 - bounce, 0, 6), "RightArm": (-34 - bounce, 0, -6),
            "LeftForeArm": (-46, 0, 0), "RightForeArm": (-46, 0, 0)}
    for side, k in (("Left", 1), ("Right", -1)):
        pose |= {f"{side}UpLeg": (-42, 0, 40 * k), f"{side}Leg": (52, 0, -26 * k), f"{side}Foot": (-10, 0, 0)}
    return pose


def _throw(p: float) -> Pose:
    windup: Pose = {"Spine2": (-8, -34, 0), "Head": (0, 28, 0), "RightArm": (-150, 0, 28), "RightForeArm": (-95, 0, 0), "LeftArm": (-70, 0, 12),
              "LeftForeArm": (-20, 0, 0), "LeftUpLeg": (-34, 0, 0), "LeftLeg": (30, 0, 0), "RightUpLeg": (6, 0, 0), "RightLeg": (8, 0, 0)}
    release: Pose = {"Spine2": (10, 22, 0), "Head": (-6, -18, 0), "RightArm": (-122, 0, 16), "RightForeArm": (-12, 0, 0), "LeftArm": (10, 0, 14),
               "LeftForeArm": (-40, 0, 0), "LeftUpLeg": (-24, 0, 0), "LeftLeg": (20, 0, 0), "RightUpLeg": (20, 0, 0), "RightLeg": (12, 0, 0)}
    follow = release | {"Spine2": (24, 30, 0), "RightArm": (-42, 0, -4), "RightForeArm": (-24, 0, 0)}
    return _keyed(p, [(0, _idle(0)), (0.3, windup), (0.5, release), (0.68, follow), (1, _idle(0))])


def _hit(p: float) -> Pose:
    struck: Pose = {"Spine": (-14, 0, 0), "Spine2": (-14, 16, 0), "Neck": (-10, 0, 0), "Head": (-14, 0, 0), "LeftArm": (-44, 0, 34), "RightArm": (-38, 0, -34),
              "LeftForeArm": (-50, 0, 0), "RightForeArm": (-56, 0, 0), "LeftUpLeg": (-18, 0, 0), "LeftLeg": (26, 0, 0), "RightUpLeg": (16, 0, 0), "RightLeg": (10, 0, 0)}
    hurt: Pose = {"Spine2": (24, 0, 0), "Head": (14, 0, 0), "LeftArm": (-30, 0, -6), "RightArm": (-34, 0, 6), "LeftForeArm": (-104, 0, 0),
            "RightForeArm": (-108, 0, 0), "LeftUpLeg": (-16, 0, 0), "LeftLeg": (22, 0, 0), "RightUpLeg": (-8, 0, 0), "RightLeg": (18, 0, 0)}
    return _keyed(p, [(0, _idle(0)), (0.16, struck), (0.45, hurt), (0.75, hurt), (1, _idle(0))])


def _drive(p: float) -> Pose:
    steer = 5 * math.sin(p)
    pose: Pose = {"Spine": (-8, 0, 0), "Head": (6, 3 * math.sin(p), 0), "LeftArm": (-52 - steer, 0, 3), "RightArm": (-52 + steer, 0, -3),
            "LeftForeArm": (-34, 0, 0), "RightForeArm": (-34, 0, 0)}
    for side, k in (("Left", 1), ("Right", -1)):
        pose |= {f"{side}UpLeg": (-94, 4 * k, 0), f"{side}Leg": (46, 0, 0)}
    return pose


#: id -> (clip name, seconds, pose at phase, time airborne in the stride, tags)
CLIPS: dict[str, tuple[str, float, Callable[[float], Pose], float, str]] = {
    "idle": ("Idle", 4.0, _idle, 0.0, "idle"),
    "walk": ("Walk", 1.1, lambda p: _stride(p, 26, 48, 2, 16), 0.0, "walk locomotion"),
    "run": ("Run", 0.7, lambda p: _stride(p, 44, 88, 9, 82), 0.06, "run locomotion"),
    "sit": ("Sit", 4.0, _sit, 0.0, "sit"),
    "talk": ("Talk", 4.0, _talk, 0.0, "talk"),
    "wave": ("Wave", 2.0, _wave, 0.0, "wave"),
    "crouch": ("Crouch", 4.0, _crouch, 0.0, "crouch"),
    "throw": ("Throw", 1.2, _throw, 0.0, "throw"),
    "hit": ("Hit", 1.2, _hit, 0.0, "hit"),
    "drive": ("Drive", 4.0, _drive, 0.0, "drive sit"),
    "ride": ("Ride", 0.7, _ride, 0.0, "ride sit"),
}


def character_glb(body: Body) -> bytes:
    h = body.height
    soles = [(f"{side}Foot", (0, -0.05 * h, z * h)) for side in ("Left", "Right") for z in (-0.037, 0.12)]
    clips = [Clip(name, seconds, pose_at, airborne * h) for name, seconds, pose_at, airborne, _tags in CLIPS.values()]
    return rigged_glb(body_mesh(body), {joint: parent for joint, (parent, _) in SKELETON.items()}, _rest(body), soles, clips)
