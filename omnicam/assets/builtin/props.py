"""Furniture, street furniture and set dressing, at real size."""

from __future__ import annotations

from .mesh import Mesh


def _legs(m: Mesh, w: float, h: float, d: float, color: str, t: float = 0.05) -> Mesh:
    for sx in (-1, 1):
        for sz in (-1, 1):
            m.box(sx * (w - t) / 2, 0, sz * (d - t) / 2, t, h, t, color)
    return m


def chair() -> Mesh:
    m = _legs(Mesh(), 0.44, 0.44, 0.44, "wood", 0.04)
    m.box(0, 0.44, 0, 0.46, 0.04, 0.46, "wood")
    for x in (-0.2, 0.2):
        m.box(x, 0.48, -0.21, 0.04, 0.44, 0.04, "wood")
    return m.box(0, 0.7, -0.21, 0.36, 0.18, 0.03, "wood")


def armchair() -> Mesh:
    m = Mesh().box(0, 0.08, 0, 0.84, 0.3, 0.8, "fabric").box(0, 0.38, 0.06, 0.56, 0.12, 0.64, "cushion")
    m.box(0, 0.38, -0.32, 0.84, 0.5, 0.16, "fabric")
    for x in (-0.35, 0.35):
        m.box(x, 0.38, 0.05, 0.14, 0.24, 0.7, "fabric")
    return m.box(0, 0, 0, 0.7, 0.08, 0.66, "dark")


def sofa() -> Mesh:
    m = Mesh().box(0, 0.08, 0, 2.1, 0.3, 0.9, "fabric").box(0, 0.38, -0.36, 2.1, 0.46, 0.18, "fabric")
    for x in (-0.45, 0.45):
        m.box(x, 0.38, 0.08, 0.86, 0.12, 0.7, "cushion").box(x, 0.5, -0.2, 0.8, 0.34, 0.14, "cushion", (-10, 0, 0))
    for x in (-0.97, 0.97):
        m.box(x, 0.38, 0, 0.16, 0.24, 0.9, "fabric")
    return m.box(0, 0, 0, 1.9, 0.08, 0.76, "dark")


def stool() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.2, 0.03, "dark").cylinder(0, 0.03, 0, 0.03, 0.68, "metal", seg=8)
    return m.cylinder(0, 0.71, 0, 0.18, 0.06, "darkwood")


def bench() -> Mesh:
    m = Mesh()
    for x in (-0.65, 0.65):
        m.box(x, 0, 0, 0.06, 0.42, 0.42, "dark").box(x, 0.42, -0.2, 0.06, 0.42, 0.05, "dark")
    for z in (-0.12, 0.02, 0.16):
        m.box(0, 0.42, z, 1.6, 0.04, 0.11, "wood")
    return m.box(0, 0.54, -0.16, 1.6, 0.1, 0.03, "wood").box(0, 0.7, -0.16, 1.6, 0.1, 0.03, "wood")


def table() -> Mesh:
    return _legs(Mesh(), 1.5, 0.71, 0.8, "wood", 0.07).box(0, 0.71, 0, 1.6, 0.04, 0.9, "wood")


def round_table() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.26, 0.04, "dark").cylinder(0, 0.04, 0, 0.04, 0.67, "dark", seg=8)
    return m.cylinder(0, 0.71, 0, 0.4, 0.03, "white", seg=20)


def coffee_table() -> Mesh:
    return _legs(Mesh(), 1.0, 0.36, 0.5, "darkwood").box(0, 0.36, 0, 1.1, 0.05, 0.6, "darkwood")


def desk() -> Mesh:
    m = Mesh().box(0, 0.71, 0, 1.4, 0.04, 0.7, "wood").box(0.5, 0, 0, 0.36, 0.71, 0.62, "white")
    for i in range(3):
        m.box(0.5, 0.06 + i * 0.22, 0.315, 0.3, 0.19, 0.02, "wall")
    return m.box(-0.66, 0, 0, 0.05, 0.71, 0.62, "white")


def bed() -> Mesh:
    m = Mesh().box(0, 0.1, 0.05, 1.6, 0.22, 2.0, "darkwood").box(0, 0.32, 0.05, 1.52, 0.2, 1.94, "white")
    m.box(0, 0.5, 0.35, 1.6, 0.05, 1.36, "fabric").box(0, 0, -0.99, 1.66, 1.0, 0.07, "darkwood")
    for x in (-0.38, 0.38):
        m.box(x, 0.52, -0.68, 0.62, 0.12, 0.4, "cushion")
    return _legs(m, 1.5, 0.1, 1.9, "dark", 0.08)


def bookcase() -> Mesh:
    m = Mesh().box(0, 0, -0.14, 0.9, 2.0, 0.02, "darkwood")
    for x in (-0.435, 0.435):
        m.box(x, 0, 0, 0.03, 2.0, 0.3, "wood")
    for i in range(6):
        m.box(0, i * 0.394, 0, 0.84, 0.03, 0.3, "wood")
    colors = ("red", "blue", "sand", "green", "dark")
    for shelf in range(5):
        x = -0.4
        for i in range(12 - shelf % 3 * 3):
            w = 0.035 + 0.012 * ((i * 7 + shelf) % 3)
            m.box(x + w / 2, 0.03 + shelf * 0.394, 0, w - 0.004, 0.22 + 0.03 * ((i * 5 + shelf) % 4), 0.2, colors[(i * 3 + shelf) % 5])
            x += w
    return m


def cabinet() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.8, 0.86, 0.58, "white").box(0, 0.86, 0.01, 0.82, 0.04, 0.62, "concrete")
    for x in (-0.2, 0.2):
        m.box(x, 0.08, 0.295, 0.37, 0.74, 0.02, "wall").box(x * 0.3, 0.5, 0.315, 0.02, 0.14, 0.02, "metal")
    return m


def fridge() -> Mesh:
    m = Mesh().box(0, 0.03, 0, 0.7, 1.8, 0.66, "metal").box(0, 0, 0, 0.62, 0.03, 0.58, "dark")
    m.box(0, 0.06, 0.34, 0.68, 0.62, 0.03, "white").box(0, 0.71, 0.34, 0.68, 1.1, 0.03, "white")
    return m.box(-0.28, 0.85, 0.37, 0.03, 0.5, 0.03, "metal").box(-0.28, 0.4, 0.37, 0.03, 0.22, 0.03, "metal")


def bar_counter() -> Mesh:
    m = Mesh().box(0, 0, 0, 2.4, 1.05, 0.55, "darkwood").box(0, 1.05, 0.03, 2.5, 0.05, 0.7, "concrete")
    for x in (-0.8, 0, 0.8):
        m.box(x, 0.14, 0.28, 0.7, 0.8, 0.02, "wood")
    return m.box(0, 0.12, 0.36, 2.4, 0.04, 0.04, "metal")


def television() -> Mesh:
    m = Mesh().box(0, 0.07, 0, 1.25, 0.72, 0.05, "dark").box(0, 0.1, 0.027, 1.19, 0.66, 0.005, "asphalt")
    return m.box(0, 0, 0, 0.5, 0.02, 0.24, "dark").box(0, 0.02, 0, 0.1, 0.06, 0.05, "dark")


def monitor() -> Mesh:
    m = Mesh().box(0, 0.12, 0, 0.6, 0.35, 0.03, "dark").box(0, 0.135, 0.017, 0.57, 0.32, 0.004, "glass")
    return m.box(0, 0, 0, 0.24, 0.015, 0.18, "metal").box(0, 0.015, -0.02, 0.04, 0.16, 0.02, "metal")


def laptop() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.33, 0.015, 0.23, "metal").box(0, 0.015, -0.015, 0.29, 0.002, 0.11, "dark")
    return m.box(0, 0.012, -0.15, 0.33, 0.22, 0.01, "metal", (-15, 0, 0)).box(0, 0.02, -0.143, 0.31, 0.2, 0.005, "glass", (-15, 0, 0))


def floor_lamp() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.15, 0.03, "dark").cylinder(0, 0.03, 0, 0.015, 1.32, "metal", seg=6)
    return m.cylinder(0, 1.3, 0, 0.22, 0.3, "light", r_top=0.15)


def potted_plant() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.14, 0.3, "white", r_top=0.19).cylinder(0, 0.3, 0, 0.02, 0.3, "darkwood", seg=6)
    m.ball(0, 0.5, 0, 0.6, 0.66, 0.6, "leaf", seg=8, rough=0.12)
    return m.ball(0.1, 0.42, 0.14, 0.34, 0.34, 0.34, "pine", seg=7, rough=0.12)


def picture_frame() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.9, 0.65, 0.03, "darkwood").box(0, 0.05, 0.017, 0.8, 0.55, 0.005, "white")
    return m.box(0.05, 0.12, 0.021, 0.5, 0.25, 0.004, "blue").box(-0.2, 0.12, 0.024, 0.25, 0.38, 0.003, "sand")


def rug() -> Mesh:
    return Mesh().box(0, 0, 0, 2.4, 0.012, 1.6, "red").box(0, 0.012, 0, 2.1, 0.003, 1.3, "sand")


def crate() -> Mesh:
    m = Mesh().box(0, 0.03, 0, 0.74, 0.74, 0.74, "wood")
    for y in (0, 0.72):
        for z in (-0.37, 0.37):
            m.box(0, y, z, 0.8, 0.08, 0.06, "darkwood")
        for x in (-0.37, 0.37):
            m.box(x, y, 0, 0.06, 0.08, 0.68, "darkwood")
    for x in (-0.37, 0.37):
        for z in (-0.37, 0.37):
            m.box(x, 0.08, z, 0.06, 0.64, 0.06, "darkwood")
    return m


def cardboard_box() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.5, 0.38, 0.4, "sand")
    return m.box(0, 0.38, 0, 0.5, 0.002, 0.06, "wood").box(0, 0.24, 0.2, 0.06, 0.14, 0.003, "wood")


def barrel() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.27, 0.44, "wood", r_top=0.32).cylinder(0, 0.44, 0, 0.32, 0.44, "wood", r_top=0.27)
    for y in (0.12, 0.7):
        m.cylinder(0, y, 0, 0.31, 0.05, "dark")
    return m


def oil_drum() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.29, 0.87, "blue", seg=16)
    for y in (0.0, 0.29, 0.58, 0.85):
        m.cylinder(0, y, 0, 0.305, 0.03, "metal", seg=16)
    return m


def trash_bin() -> Mesh:
    return Mesh().cylinder(0, 0, 0, 0.22, 0.75, "dark", r_top=0.26).cylinder(0, 0.75, 0, 0.28, 0.08, "metal", r_top=0.2)


def traffic_cone() -> Mesh:
    m = Mesh().box(0, 0, 0, 0.38, 0.03, 0.38, "dark").cylinder(0, 0.03, 0, 0.14, 0.26, "red", r_top=0.092)
    return m.cylinder(0, 0.29, 0, 0.092, 0.12, "white", r_top=0.068).cylinder(0, 0.41, 0, 0.068, 0.24, "red", r_top=0.02)


def hydrant() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.16, 0.06, "red").cylinder(0, 0.06, 0, 0.11, 0.5, "red")
    m.ball(0, 0.47, 0, 0.26, 0.24, 0.26, "red").box(0, 0.38, 0, 0.42, 0.12, 0.12, "metal")
    return m.box(0, 0.36, 0.12, 0.14, 0.14, 0.12, "metal")


def street_lamp() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.14, 0.5, "dark", r_top=0.09).cylinder(0, 0.5, 0, 0.06, 4.6, "dark", r_top=0.045, seg=8)
    return m.box(0, 5.04, 0.55, 0.06, 0.06, 1.2, "dark").box(0, 4.96, 1.05, 0.22, 0.09, 0.5, "dark").box(0, 4.93, 1.05, 0.18, 0.03, 0.44, "light")


def traffic_light() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.07, 3.2, "dark", seg=8).box(0, 2.5, 0.12, 0.32, 0.95, 0.24, "dark")
    for i, color in enumerate(("green", "yellow", "red")):
        m.cylinder(0, 2.58 + i * 0.29, 0.25, 0.1, 0.02, color, rot=(90, 0, 0))
    return m


def road_sign() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.03, 2.5, "metal", seg=6)
    return m.cylinder(0, 2.15, 0.04, 0.32, 0.02, "red", rot=(90, 0, 0), seg=20).box(0, 2.1, 0.055, 0.44, 0.11, 0.01, "white")


def bus_stop() -> Mesh:
    m = Mesh().box(0, 2.4, 0, 3.4, 0.1, 1.5, "dark").box(0, 0.3, -0.7, 3.2, 2.0, 0.04, "glass")
    for x in (-1.6, 1.6):
        m.box(x, 0, -0.7, 0.08, 2.4, 0.08, "dark").box(x, 0, 0.5, 0.08, 2.4, 0.08, "dark").box(x, 0.3, -0.1, 0.03, 1.9, 1.1, "glass")
    return m.box(-0.3, 0.45, -0.45, 2.0, 0.05, 0.4, "wood").box(-1.1, 0, -0.45, 0.06, 0.45, 0.3, "dark").box(0.5, 0, -0.45, 0.06, 0.45, 0.3, "dark")


def cafe_umbrella() -> Mesh:
    m = Mesh().cylinder(0, 0, 0, 0.28, 0.08, "concrete").cylinder(0, 0.08, 0, 0.025, 2.42, "wood", seg=6)
    return m.cylinder(0, 2.05, 0, 1.4, 0.5, "red", r_top=0.05, seg=8)


def market_stall() -> Mesh:
    m = _legs(Mesh(), 2.4, 2.2, 1.4, "darkwood", 0.07).box(0, 0.8, 0.35, 2.4, 0.06, 0.9, "wood").box(0, 0, 0.75, 2.4, 0.8, 0.04, "darkwood")
    for i in range(6):
        m.box(-1.1 + i * 0.44, 2.2, 0.1, 0.44, 0.05, 1.9, "red" if i % 2 else "white", (12, 0, 0))
    for i, color in enumerate(("red", "yellow", "green", "leaf")):
        m.box(-0.87 + i * 0.58, 0.86, 0.35, 0.5, 0.12, 0.6, "sand")
        m.ball(-0.87 + i * 0.58, 0.9, 0.35, 0.42, 0.2, 0.5, color, rough=0.1)
    return m


def tent() -> Mesh:
    m = Mesh().gable(0, 0, 0, 2.6, 1.5, 2.2, "green")
    return m.gable(1.29, 0, 0, 0.04, 1.2, 1.0, "dark")


def campfire() -> Mesh:
    m = Mesh()
    for i in range(8):
        base = Mesh().ball(0, 0, 0.42, 0.22, 0.16, 0.2, "rock", seg=6, rings=4, rough=0.15)
        m.add(base, yaw=i * 45)
    for yaw in (0, 60, 120):
        m.add(Mesh().cylinder(0, -0.2, 0, 0.05, 0.6, "darkwood", rot=(78, 0, 0), seg=6), y=0.17, yaw=yaw)
    return m.cone(0, 0.12, 0, 0.17, 0.5, "yellow", 7).cone(0.05, 0.1, 0.05, 0.11, 0.32, "red", 6)


PROPS = {
    "chair_01": ("Chair", chair, "chair seating furniture interior"),
    "armchair_01": ("Armchair", armchair, "armchair chair seating furniture interior"),
    "sofa_01": ("Sofa", sofa, "sofa couch seating furniture interior"),
    "stool_01": ("Bar Stool", stool, "stool seating furniture interior bar"),
    "bench_01": ("Bench", bench, "bench seating street exterior"),
    "table_01": ("Dining Table", table, "table dining_table furniture interior"),
    "round_table_01": ("Round Table", round_table, "table round cafe furniture"),
    "coffee_table_01": ("Coffee Table", coffee_table, "coffee_table table furniture interior"),
    "desk_01": ("Desk", desk, "desk table office furniture interior"),
    "bed_01": ("Double Bed", bed, "bed furniture interior bedroom"),
    "bookcase_01": ("Bookcase", bookcase, "bookcase bookshelf shelf furniture interior"),
    "cabinet_01": ("Kitchen Unit", cabinet, "cabinet kitchen counter furniture interior"),
    "fridge_01": ("Fridge", fridge, "fridge refrigerator kitchen appliance interior"),
    "bar_counter_01": ("Bar Counter", bar_counter, "bar counter cafe interior"),
    "television_01": ("Television", television, "television tv screen electronics interior"),
    "monitor_01": ("Computer Screen", monitor, "monitor screen computer office electronics"),
    "laptop_01": ("Laptop", laptop, "laptop computer office electronics"),
    "floor_lamp_01": ("Floor Lamp", floor_lamp, "lamp light furniture interior"),
    "potted_plant_01": ("Potted Plant", potted_plant, "plant potted_plant decor interior"),
    "picture_frame_01": ("Picture Frame", picture_frame, "picture painting frame decor interior"),
    "rug_01": ("Rug", rug, "rug carpet decor interior"),
    "crate_01": ("Wooden Crate", crate, "crate box container industrial"),
    "cardboard_box_01": ("Cardboard Box", cardboard_box, "box cardboard container"),
    "barrel_01": ("Wooden Barrel", barrel, "barrel container"),
    "oil_drum_01": ("Oil Drum", oil_drum, "drum barrel container industrial"),
    "trash_bin_01": ("Trash Bin", trash_bin, "bin trash street exterior"),
    "traffic_cone_01": ("Traffic Cone", traffic_cone, "cone traffic street exterior"),
    "hydrant_01": ("Fire Hydrant", hydrant, "hydrant street exterior"),
    "street_lamp_01": ("Street Lamp", street_lamp, "street_light lamp_post lamp street exterior"),
    "traffic_light_01": ("Traffic Light", traffic_light, "traffic_light street exterior"),
    "road_sign_01": ("Road Sign", road_sign, "sign road_sign street exterior"),
    "bus_stop_01": ("Bus Stop", bus_stop, "bus_stop shelter street exterior"),
    "cafe_umbrella_01": ("Parasol", cafe_umbrella, "umbrella parasol cafe exterior"),
    "market_stall_01": ("Market Stall", market_stall, "stall market street exterior"),
    "tent_01": ("Tent", tent, "tent camping nature exterior"),
    "campfire_01": ("Campfire", campfire, "campfire fire camping nature exterior"),
}
