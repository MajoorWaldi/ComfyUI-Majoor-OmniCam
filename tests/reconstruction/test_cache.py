"""Tests for deleting managed reconstruction result folders."""

from __future__ import annotations

from omnicam.reconstruction.cache import clear_reconstruction_cache


def test_clear_reconstruction_cache_removes_every_cached_entry(tmp_path):
    for fp in ("0123456789abcdef0123", "fedcba9876543210fedc"):
        entry_dir = tmp_path / "majoor_omnicam" / "reconstruction" / fp
        entry_dir.mkdir(parents=True)
        (entry_dir / "environment.glb").write_bytes(b"x" * 100)
        (entry_dir / "reconstruction.json").write_text("{}", encoding="utf-8")
    inputs_dir = tmp_path / "majoor_omnicam" / "reconstruction" / "inputs"
    inputs_dir.mkdir()
    (inputs_dir / "recon_input_abc.png").write_bytes(b"y" * 50)

    result = clear_reconstruction_cache(input_root=tmp_path)

    assert result.entries_removed == 5
    assert result.bytes_freed == 100 + len(b"{}") + 100 + len(b"{}") + 50
    recon_dir = tmp_path / "majoor_omnicam" / "reconstruction"
    assert recon_dir.is_dir()  # recreated empty, not left missing
    assert list(recon_dir.iterdir()) == []


def test_clear_reconstruction_cache_on_an_empty_tree_is_a_noop(tmp_path):
    result = clear_reconstruction_cache(input_root=tmp_path)
    assert result.entries_removed == 0
    assert result.bytes_freed == 0


def test_clear_reconstruction_cache_never_touches_sibling_directories(tmp_path):
    sibling = tmp_path / "some_other_upload.png"
    sibling.write_bytes(b"do not delete me")
    recon_dir = tmp_path / "majoor_omnicam" / "reconstruction" / "abc"
    recon_dir.mkdir(parents=True)
    (recon_dir / "environment.glb").write_bytes(b"z")

    clear_reconstruction_cache(input_root=tmp_path)

    assert sibling.is_file()
    assert sibling.read_bytes() == b"do not delete me"


def test_delete_reconstruction_cache_entry_removes_only_that_fingerprint(tmp_path):
    from omnicam.reconstruction.cache import delete_reconstruction_cache_entry

    keep_fp, drop_fp = "0123456789abcdef0123", "fedcba9876543210fedc"
    for fp in (keep_fp, drop_fp):
        d = tmp_path / "majoor_omnicam" / "reconstruction" / fp
        d.mkdir(parents=True)
        (d / "environment.glb").write_bytes(b"x" * 20)
        (d / "reconstruction.json").write_text("{}", encoding="utf-8")

    result = delete_reconstruction_cache_entry(drop_fp, input_root=tmp_path)

    assert result.entries_removed == 2
    assert result.bytes_freed == 20 + len(b"{}")
    recon_dir = tmp_path / "majoor_omnicam" / "reconstruction"
    assert not (recon_dir / drop_fp).exists()
    assert (recon_dir / keep_fp / "environment.glb").is_file()


def test_delete_reconstruction_cache_entry_rejects_a_non_hex_fingerprint(tmp_path):
    import pytest

    from omnicam.reconstruction.cache import delete_reconstruction_cache_entry

    for bad in ("../escape", "abc/def", "zz;rm", ""):
        with pytest.raises(ValueError, match="fingerprint"):
            delete_reconstruction_cache_entry(bad, input_root=tmp_path)


def test_delete_reconstruction_cache_entry_missing_folder_is_a_noop(tmp_path):
    from omnicam.reconstruction.cache import delete_reconstruction_cache_entry

    result = delete_reconstruction_cache_entry("0123456789abcdef0123", input_root=tmp_path)
    assert result.entries_removed == 0
    assert result.bytes_freed == 0
