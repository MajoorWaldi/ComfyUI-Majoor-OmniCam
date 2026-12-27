"""Blockout asset-library retrieval: manifest loading, gating, placement."""

from __future__ import annotations

import json

import pytest

from omnicam.reconstruction.asset_library import (
    AssetEntry,
    load_asset_library,
    resolve_library_root,
    resolve_placements,
)
from omnicam.reconstruction.asset_library.poses import select_pose
from omnicam.reconstruction.blockout.types import AxisConfidence, BlockoutObject
from omnicam.reconstruction.errors import (
    ReconAssetLibraryInvalidError,
    ReconAssetLibraryUnavailableError,
)

_MANIFEST = {
    "version": 1,
    "name": "test kit",
    "assets": {
        "chair": {"category": "interior", "glb": "interior/chair.glb"},
        "lamp": {"category": "interior", "glb": "interior/lamp.glb", "fit": "upright"},
        "rock": {"category": "exterior", "glb": "exterior/rock.glb", "fit": "uniform"},
        "person": {
            "category": "human",
            "fit": "upright",
            "poses": {"standing": "human/standing.glb", "sitting": "human/sitting.glb"},
        },
    },
}


def _write_library(root, *, manifest=None, files=("interior/chair.glb", "interior/lamp.glb",
                                                 "exterior/rock.glb", "human/standing.glb",
                                                 "human/sitting.glb")):
    root.mkdir(parents=True, exist_ok=True)
    (root / "library.json").write_text(json.dumps(manifest or _MANIFEST), encoding="utf-8")
    for rel in files:
        path = root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(b"glTF\x02\x00\x00\x00")  # not a real GLB; existence is all that is checked
    return root


def _box(object_id="chair_1", semantic="chair", size=(0.6, 1.1, 0.6), yaw=30.0, confidence=0.7):
    return BlockoutObject(
        object_id=object_id, label=semantic, semantic_class=semantic, primitive="cube",
        position=(1.0, 0.55, -2.0), rotation=(0.0, yaw, 0.0), size=size, confidence=confidence,
        axis_confidence=AxisConfidence(0.8, 0.8, 0.4, 0.6),
    )


def test_load_and_status_gate_on_every_referenced_glb(tmp_path):
    root = _write_library(tmp_path / "blockout_library")
    lib = load_asset_library(input_root=root)
    assert lib.entry_count == 4
    assert lib.categories() == {"interior": 2, "exterior": 1, "human": 1}
    available, reason = lib.status()
    assert available and reason == ""

    # Drop one file -> unavailable with an actionable reason.
    (root / "human" / "sitting.glb").unlink()
    available, reason = load_asset_library(input_root=root).status()
    assert not available
    assert "human/sitting.glb" in reason and "fetch_blockout_library" in reason


def test_missing_or_malformed_manifest_is_a_hard_error(tmp_path):
    managed = tmp_path / "blockout_library"
    with pytest.raises(ReconAssetLibraryInvalidError):
        load_asset_library("empty", input_root=managed)

    bad = managed / "bad"
    bad.mkdir(parents=True)
    (bad / "library.json").write_text("{ not json", encoding="utf-8")
    with pytest.raises(ReconAssetLibraryInvalidError):
        load_asset_library("bad", input_root=managed)

    noassets = managed / "noassets"
    noassets.mkdir(parents=True)
    (noassets / "library.json").write_text('{"version": 1, "assets": {}}', encoding="utf-8")
    with pytest.raises(ReconAssetLibraryInvalidError):
        load_asset_library("noassets", input_root=managed)


def test_entry_validation_rejects_bad_rows():
    with pytest.raises(ValueError, match="category"):
        AssetEntry.from_dict("x", {"category": "outer-space", "glb": "a.glb"})
    with pytest.raises(ValueError, match="poses"):
        AssetEntry.from_dict("person", {"category": "human"})
    with pytest.raises(ValueError, match="glb"):
        AssetEntry.from_dict("chair", {"category": "interior"})


def test_resolve_scales_stretch_upright_uniform(tmp_path):
    lib = load_asset_library(input_root=_write_library(tmp_path / "blockout_library"))

    chair = lib.resolve("chair", position=(1, 0.55, -2), rotation=(0, 30, 0),
                        size=(0.6, 1.1, 0.6), object_id="chair_1", confidence=0.7)
    assert chair is not None
    assert chair.asset_ref == "majoor_omnicam/blockout_library/interior/chair.glb [input]"
    assert chair.size == pytest.approx((0.24, 0.44, 0.24))  # stretch = box, in the viewport's 2.5 m unit
    assert chair.rotation == pytest.approx((0.0, 30.0, 0.0))
    assert chair.position == pytest.approx((1.0, 0.0, -2.0))  # standing on the bottom of its box
    assert chair.source_object_id == "chair_1"

    lamp = lib.resolve("lamp", position=(0, 0, 0), rotation=(0, 0, 0),
                       size=(0.3, 1.6, 0.4), object_id="lamp_1")
    assert lamp.size == pytest.approx((0.64, 0.64, 0.64))  # upright -> height drives

    rock = lib.resolve("rock", position=(0, 0, 0), rotation=(0, 0, 0),
                       size=(2.0, 0.8, 1.4), object_id="rock_1")
    assert rock.size == pytest.approx((0.32, 0.32, 0.32))  # uniform -> min extent


def test_resolve_unknown_class_is_none(tmp_path):
    lib = load_asset_library(input_root=_write_library(tmp_path / "blockout_library"))
    assert lib.resolve("giraffe", position=(0, 0, 0), rotation=(0, 0, 0),
                       size=(1, 1, 1), object_id="g") is None


def test_human_pose_is_picked_from_the_box_shape(tmp_path):
    lib = load_asset_library(input_root=_write_library(tmp_path / "blockout_library"))
    entry = lib.entry_for("person")

    assert select_pose(entry, (0.5, 1.8, 0.4)) == "standing"
    assert select_pose(entry, (0.6, 1.0, 0.7)) == "sitting"

    tall = lib.resolve("person", position=(0, 0.9, 0), rotation=(0, 0, 0),
                       size=(0.5, 1.8, 0.4), object_id="p1")
    assert tall.pose == "standing"
    assert tall.asset_ref.endswith("human/standing.glb [input]")

    seated = lib.resolve("person", position=(0, 0.5, 0), rotation=(0, 0, 0),
                         size=(0.6, 1.0, 0.7), object_id="p2")
    assert seated.pose == "sitting"


def test_resolve_placements_orders_caps_and_skips(tmp_path):
    root = _write_library(tmp_path / "blockout_library")
    lib = load_asset_library(input_root=root)
    objects = [
        _box("chair_1", "chair"),
        _box("desk_1", "desk"),           # not in the library -> skipped
        _box("lamp_1", "lamp", size=(0.3, 1.6, 0.3)),
    ]
    placements = resolve_placements(objects, lib)
    assert [p.source_object_id for p in placements] == ["chair_1", "lamp_1"]

    assert resolve_placements(objects * 40, lib, max_placements=3) == placements[:3] or len(
        resolve_placements(objects * 40, lib, max_placements=3)
    ) == 3


def test_resolve_placements_gates_low_confidence_detections(tmp_path):
    """A shaky detection stays a plain blockout box; only confident ones are
    promoted to a real GLB prop (otherwise SAM3 phantoms show up as furniture)."""
    root = _write_library(tmp_path / "blockout_library")
    lib = load_asset_library(input_root=root)
    objects = [
        _box("chair_hi", "chair", confidence=0.80),
        _box("chair_lo", "chair", confidence=0.40),  # below the asset floor
    ]
    placements = resolve_placements(objects, lib)
    assert [p.source_object_id for p in placements] == ["chair_hi"]
    # the floor is overridable (0.0 disables it -> both come back)
    assert len(resolve_placements(objects, lib, min_confidence=0.0)) == 2


def test_identity_token_tracks_the_manifest(tmp_path):
    root = _write_library(tmp_path / "blockout_library")
    before = load_asset_library(input_root=root).identity_token()

    manifest = json.loads((root / "library.json").read_text())
    manifest["assets"]["chair"]["glb"] = "interior/chair_v2.glb"
    (root / "library.json").write_text(json.dumps(manifest), encoding="utf-8")
    (root / "interior" / "chair_v2.glb").write_bytes(b"glTF")

    assert load_asset_library(input_root=root).identity_token() != before


def test_resolve_library_root_accepts_input_dir_or_library_dir(tmp_path):
    from_input = resolve_library_root(input_root=tmp_path)
    assert from_input == (tmp_path / "majoor_omnicam" / "blockout_library").resolve()

    lib_dir = tmp_path / "majoor_omnicam" / "blockout_library"
    assert resolve_library_root(input_root=lib_dir) == lib_dir.resolve()


def test_facade_raises_when_assets_requested_but_library_absent(tmp_path):
    from omnicam.reconstruction.pipeline import _resolve_asset_library
    from omnicam.reconstruction.settings import ReconstructionSettings

    off = ReconstructionSettings(mode="blockout", blockout_assets="off")
    assert _resolve_asset_library(off, tmp_path) == (None, "off")

    on = ReconstructionSettings(mode="blockout", blockout_assets="proxy")
    with pytest.raises(ReconAssetLibraryInvalidError):
        _resolve_asset_library(on, tmp_path)  # no library.json under tmp_path

    # Present manifest but missing GLBs -> the softer "unavailable" error.
    _write_library(tmp_path / "majoor_omnicam" / "blockout_library", files=())
    with pytest.raises(ReconAssetLibraryUnavailableError):
        _resolve_asset_library(on, tmp_path)


def test_facade_falls_through_to_the_unified_catalog_when_the_blockout_library_is_absent(
    tmp_path, monkeypatch
):
    """Single source of truth: with no blockout library but a file-backed unified
    catalog, retrieval resolves via the catalog instead of erroring out."""
    import omnicam.reconstruction.pipeline as pipeline_mod
    from omnicam.reconstruction.settings import ReconstructionSettings

    monkeypatch.setattr(pipeline_mod, "_catalog_has_assets", lambda _root: True)

    on = ReconstructionSettings(mode="blockout", blockout_assets="proxy")
    # No library.json under tmp_path -> library.status() is False, but the catalog
    # can supply assets, so we get (None, mode) rather than an exception.
    assert pipeline_mod._resolve_asset_library(on, tmp_path) == (None, "proxy")

    # An explicit custom path still errors -- the fall-through is only for the
    # default (managed) location.
    on_custom = ReconstructionSettings(
        mode="blockout",
        blockout_assets="proxy",
        asset_library_path="missing",
    )
    with pytest.raises(ReconAssetLibraryInvalidError):
        pipeline_mod._resolve_asset_library(on_custom, tmp_path)


def test_shipped_default_manifest_is_valid_and_kenney_cc0():
    import json
    from pathlib import Path

    from omnicam.reconstruction.asset_library.library import AssetLibrary

    path = Path(__file__).resolve().parents[2] / "omnicam" / "reconstruction" / "asset_library" / "library.default.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    lib = AssetLibrary(path.parent, data)  # parses every entry or raises
    assert lib.entry_count >= 20
    assert set(lib.categories()) <= {"interior", "exterior", "human"}
    assert "chair" in lib.entries and "person" in lib.entries
    assert lib.entries["person"].category == "human" and lib.entries["person"].poses
    assert "CC0" in data.get("license", "")
    # Every glb path is repo-relative and lands in a category folder.
    for entry in lib.entries.values():
        for rel in entry.glb_candidates():
            assert rel.split("/")[0] in {"interior", "exterior", "human"}
            assert not rel.startswith(("/", "..")) and ":" not in rel


def test_stretch_scale_is_clamped_for_a_planar_prop(tmp_path):
    """A fitted window OBB has an unreliable thin axis; dividing a large box
    side by the model's ~0.1 m thickness must not stretch the prop 20x
    (seen on a real MoGe + SAM3 run)."""
    root = _write_library(
        tmp_path / "blockout_library",
        manifest={
            "version": 1, "name": "t",
            "assets": {"window": {"category": "interior", "glb": "interior/window.glb",
                                  "fit": "stretch", "base_size": [1.0, 2.5, 0.1]}},
        },
        files=("interior/window.glb",),
    )
    lib = load_asset_library(input_root=root)
    # box thin on X (0.09), tall (1.45), 'deep' 2.25 -> raw stretch would be
    # (0.09, 0.58, 22.5).
    p = lib.resolve("window", position=(0, 1, -5), rotation=(0, 0, 0),
                    size=(0.09, 1.45, 2.25), object_id="w1")
    assert p is not None
    assert max(p.size) < 5.0, p.size          # no 22x blow-up
    assert 0.05 < min(p.size) < 1.0
    # proportions still roughly follow the box (tallest axis stays tallest-ish)
    assert p.size[1] > p.size[0]


@pytest.mark.parametrize("folder", [
    "/etc", "C:/Windows", "C:kits", "\\\\server\\share", "//server/share", "..", "kits/../..", "kits\\..\\..", "kits:stream",
])
def test_a_library_folder_outside_the_managed_one_is_refused_before_any_disk_access(tmp_path, monkeypatch, folder):
    from pathlib import Path

    from omnicam.reconstruction.asset_library import library

    managed = tmp_path / "blockout_library"

    def touched(*_args, **_kwargs):
        raise AssertionError("the disk was read")

    monkeypatch.setattr(library, "resolve_library_root", lambda _root=None: managed)
    for name in ("resolve", "is_file", "stat", "read_text"):
        monkeypatch.setattr(Path, name, touched)
    with pytest.raises(ReconAssetLibraryInvalidError, match="relative path inside"):
        load_asset_library(folder)


def test_an_absolute_library_path_gets_the_same_answer_whether_it_exists_or_not(tmp_path):
    outside = _write_library(tmp_path / "outside")
    messages = []
    for path in (outside, tmp_path / "absent"):
        with pytest.raises(ReconAssetLibraryInvalidError) as error:
            load_asset_library(str(path), input_root=tmp_path)
        messages.append(str(error.value).replace(repr(str(path)), "PATH"))
    assert messages[0] == messages[1]


@pytest.mark.parametrize("glb", ["../secret.glb", "C:/secret.glb", "/secret.glb", "interior/secrets.txt", "library.json"])
def test_a_manifest_can_only_name_glb_files_inside_its_own_folder(tmp_path, glb):
    manifest = {"version": 1, "assets": {"chair": {"category": "interior", "glb": glb}}}
    root = _write_library(tmp_path / "blockout_library", manifest=manifest, files=())
    with pytest.raises(ReconAssetLibraryInvalidError):
        load_asset_library(input_root=root)


def test_a_link_out_of_the_managed_folder_is_refused(tmp_path):
    outside = _write_library(tmp_path / "outside")
    managed = tmp_path / "blockout_library"
    managed.mkdir()
    try:
        (managed / "linked").symlink_to(outside, target_is_directory=True)
    except OSError:
        pytest.skip("creating symlinks needs a privilege this account lacks")
    with pytest.raises(ReconAssetLibraryInvalidError, match="links outside"):
        load_asset_library("linked", input_root=managed)


def test_a_custom_sub_folder_is_used_in_place(tmp_path):
    from omnicam.reconstruction.pipeline import _resolve_asset_library
    from omnicam.reconstruction.settings import ReconstructionSettings

    managed = tmp_path / "majoor_omnicam" / "blockout_library"
    _write_library(managed / "studio" / "kit")
    settings = ReconstructionSettings(mode="blockout", blockout_assets="proxy", asset_library_path="studio\\kit")
    library, _mode = _resolve_asset_library(settings, tmp_path)
    chair = library.resolve("chair", position=(0, 0, 0), rotation=(0, 0, 0), size=(1, 1, 1), object_id="c")
    assert chair.asset_ref == "majoor_omnicam/blockout_library/studio/kit/interior/chair.glb [input]"
    assert (tmp_path / chair.asset_ref.removesuffix(" [input]")).is_file()
    assert not (managed / "_staged").exists()
