"""Paths from a workflow or a request are judged before the disk is touched."""

from __future__ import annotations

from pathlib import Path

import pytest

from omnicam.assets.errors import AssetError
from omnicam.assets.storage import resolve_within
from omnicam.core.managed_paths import is_plain_relative

UNSAFE = [
    "//host/share/a.mp4", "\\\\host\\share\\a.mp4", "/\\host\\share", "/etc/passwd", "C:/a.mp4", "C:a.mp4",
    "..", "a/../../b", "a\\..\\..\\b", "//host/share/a.mp4 [output]",
]


@pytest.mark.parametrize("path", UNSAFE)
def test_unsafe_paths_are_not_plain_relative(path):
    assert not is_plain_relative(path)


@pytest.mark.parametrize("path", ["a.mp4", "omnicam/a.mp4 [input]", "a\\b.glb", "a..b/c.mp4"])
def test_managed_references_are_plain_relative(path):
    assert is_plain_relative(path)


@pytest.mark.parametrize("path", UNSAFE)
def test_the_asset_library_refuses_them_without_resolving(tmp_path, monkeypatch, path):
    def touched(*_args, **_kwargs):
        raise AssertionError("the path was resolved")

    monkeypatch.setattr(Path, "resolve", touched)
    with pytest.raises(AssetError):
        resolve_within(tmp_path, path)


@pytest.mark.parametrize("path", UNSAFE)
def test_the_director_recording_refuses_them_without_asking_comfyui(monkeypatch, path):
    pytest.importorskip("comfy_api.latest")
    from omnicam.nodes import base

    def touched(_path):
        raise AssertionError("ComfyUI resolved the path")

    monkeypatch.setattr(base.folder_paths, "get_annotated_filepath", touched, raising=False)
    assert base.resolve_video(path) is None
