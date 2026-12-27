"""The built-in kit: valid models at real size, installed without a download."""

from __future__ import annotations

import json
import re
from pathlib import Path

import pytest

from omnicam.assets.builtin import KIT_VERSION, builtin_rows, install_builtin_kit
from omnicam.assets.builtin.animals import RUN_FROUDE, WALK_FROUDE
from omnicam.assets.catalog import load_catalog
from omnicam.assets.glb_size import glb_size
from omnicam.assets.manifest import prune_orphan_thumbnails, register_asset
from omnicam.assets.reconstruction_bridge import (
    catalog_asset_file_exists,
    placement_from_definition,
    resolve_semantic_class,
)
from omnicam.exchange.gltf_read import parse_container

ROOT = Path(__file__).resolve().parents[2]


@pytest.fixture(scope="module")
def kit(tmp_path_factory):
    root = tmp_path_factory.mktemp("kit")
    install_builtin_kit(root)
    return root


def test_every_default_row_has_its_model_at_the_advertised_size(kit):
    rows = load_catalog(kit, include_legacy=False).all()
    assert len(rows) > 70
    for row in rows:
        assert catalog_asset_file_exists(row, kit), row.id
        if row.file:
            measured = glb_size(kit / "omnicam" / "library" / row.file)
            assert measured == pytest.approx(row.base_size, abs=0.002), row.id


def test_models_stand_on_the_ground_and_reference_valid_data(kit):
    for path in (kit / "omnicam" / "library" / "builtin").glob("*.glb"):
        document, blob = parse_container(path.read_bytes())
        for view in document["bufferViews"]:
            assert view["byteOffset"] + view["byteLength"] <= len(blob)
        lowest = min(document["accessors"][p["attributes"]["POSITION"]]["min"][1] for p in document["meshes"][0]["primitives"])
        assert -0.45 < lowest < 0.05, path.name


def test_install_restores_a_deleted_or_outdated_model_and_leaves_the_rest(tmp_path):
    folder = install_builtin_kit(tmp_path)
    chair, table = folder / "prop_chair_01.glb", folder / "prop_table_01.glb"
    original = chair.read_bytes()
    chair.unlink()
    stamp = table.stat().st_mtime_ns
    install_builtin_kit(tmp_path)
    assert chair.read_bytes() == original
    assert table.stat().st_mtime_ns == stamp

    chair.write_bytes(b"old")
    (folder / "version.txt").write_text(str(KIT_VERSION - 1), encoding="utf-8")
    install_builtin_kit(tmp_path)
    assert chair.read_bytes() == original


def test_reconstruction_places_a_kit_model_at_the_size_of_its_box(kit):
    chair = resolve_semantic_class(load_catalog(kit, include_legacy=False), "chair")
    placement = placement_from_definition(
        chair, position=(1, 0.46, 0), rotation=(0, 0, 0), size=(0.46, 0.92, 0.46), object_id="c", semantic_class="chair")
    # The viewport shows the model's largest side at 2.5 m times this scale.
    assert placement.size[1] * 2.5 == pytest.approx(0.92)
    assert placement.position[1] == pytest.approx(0)


def test_ready_made_sets_only_use_kit_models_and_clips():
    source = (ROOT / "web-src" / "assets" / "scene-sets.js").read_text(encoding="utf-8")
    ids = {row["id"] for row in builtin_rows()}
    used = set(re.findall(r'\["([a-z]+\.[a-z_0-9]+)"', source))
    assert used and {f"omnicam.{key}" for key in used} <= ids
    clips = {clip["clip"] for row in builtin_rows() for clip in row.get("animations", ())}
    assert set(re.findall(r'at\([\d.]+, "(\w+)"\)', source)) <= clips


def test_orphan_thumbnails_are_removed_and_used_ones_kept(tmp_path):
    register_asset(tmp_path, {"id": "omnicam.prop.a", "name": "A", "kind": "prop", "file": "props/a.glb", "thumbnail": "thumbnails/a.webp"})
    folder = tmp_path / "omnicam" / "library" / "thumbnails"
    for name in ("a.webp", "gone.webp"):
        (folder / name).write_bytes(b"x")
    assert prune_orphan_thumbnails(tmp_path) == 1
    assert [path.name for path in folder.iterdir()] == ["a.webp"]


def _glb(tmp_path, document, blob=b""):
    import struct

    text = json.dumps(document).encode()
    text += b" " * (-len(text) % 4)
    path = tmp_path / "m.glb"
    path.write_bytes(struct.pack("<4sIII4s", b"glTF", 2, 28 + len(text) + len(blob), len(text), b"JSON") + text + struct.pack("<I4s", len(blob), b"BIN\0") + blob)
    return path


def test_size_follows_node_transforms_and_the_skin_bind_pose(tmp_path):
    import struct

    base = {"scenes": [{"nodes": [0]}], "meshes": [{"primitives": [{"attributes": {"POSITION": 0}}]}],
            "accessors": [{"min": [0, 0, 0], "max": [100, 180, 40]}, {"bufferView": 0}], "bufferViews": [{"buffer": 0, "byteLength": 64}]}
    scaled = {**base, "nodes": [{"scale": [0.01] * 3, "children": [1]}, {"mesh": 0}]}
    assert glb_size(_glb(tmp_path, scaled)) == pytest.approx([1.0, 1.8, 0.4])

    skinned = {**base, "scenes": [{"nodes": [0, 1]}], "nodes": [{"mesh": 0, "skin": 0}, {"scale": [0.01] * 3}],
               "skins": [{"joints": [1], "inverseBindMatrices": 1}]}
    identity = struct.pack("<16f", *[1.0 if i % 5 == 0 else 0.0 for i in range(16)])
    assert glb_size(_glb(tmp_path, skinned, identity)) == pytest.approx([1.0, 1.8, 0.4])

    looped = {**base, "nodes": [{"children": [0], "mesh": 0}]}
    assert glb_size(_glb(tmp_path, looped)) is None
    (tmp_path / "bad.glb").write_bytes(b"nope")
    assert glb_size(tmp_path / "bad.glb") is None


def test_animals_have_clips_and_share_their_speeds_with_the_director(kit):
    animals = [row for row in builtin_rows() if row["kind"] == "animal"]
    assert len(animals) == 12
    for row in animals:
        document, _ = parse_container((kit / "omnicam" / "library" / row["file"]).read_bytes())
        clips = [clip["name"] for clip in document["animations"]]
        assert clips == [clip["clip"] for clip in row["animations"]] and {"Idle", "Walk", "Run", "Eat"} <= set(clips)
    script = (ROOT / "web-src/director/choreography/animals.js").read_text(encoding="utf-8")
    for speed in (WALK_FROUDE, RUN_FROUDE):
        assert f"froude: {speed} " in script
    assert resolve_semantic_class(load_catalog(kit, include_legacy=False), "dog").id == "omnicam.animal.dog_01"
