"""Deletion of the managed reconstruction result folders."""

from __future__ import annotations

import contextlib
import shutil
from dataclasses import dataclass
from pathlib import Path

from .asset_writer import HEX_FINGERPRINT_PATTERN

_deletions = 0


def reconstruction_deletions() -> int:
    """How many times result files were deleted since startup.

    ComfyUI replays an unchanged node's cached output, which would point at a
    deleted GLB; the Extractor folds this count into its cache key.
    """
    return _deletions



def _resolve_input_dir(input_root: Path | str | None) -> Path:
    if input_root is not None:
        return Path(input_root).resolve()
    import folder_paths

    return Path(folder_paths.get_input_directory()).resolve()


@dataclass(slots=True)
class CacheClearResult:
    entries_removed: int
    bytes_freed: int


def clear_reconstruction_cache(input_root: Path | str | None = None) -> CacheClearResult:
    """Delete every cached reconstruction: GLB assets, blockout data, source images.

    Bounded to ``<input_dir>/majoor_omnicam/reconstruction`` -- the same
    managed subtree write_reconstruction_assets writes into -- so this can
    never touch anything else under the ComfyUI input directory.
    """
    input_dir = _resolve_input_dir(input_root)
    target_dir = (input_dir / "majoor_omnicam" / "reconstruction").resolve()

    if input_dir != target_dir and input_dir not in target_dir.parents:
        raise ValueError(f"Refusing to clear {target_dir}: escapes input root {input_dir}")

    if not target_dir.is_dir():
        return CacheClearResult(entries_removed=0, bytes_freed=0)

    entries_removed = 0
    bytes_freed = 0
    for path in target_dir.rglob("*"):
        if path.is_file():
            with contextlib.suppress(OSError):
                bytes_freed += path.stat().st_size
                entries_removed += 1

    global _deletions
    _deletions += 1
    shutil.rmtree(target_dir, ignore_errors=True)
    target_dir.mkdir(parents=True, exist_ok=True)

    return CacheClearResult(entries_removed=entries_removed, bytes_freed=bytes_freed)


def delete_reconstruction_cache_entry(
    fingerprint: str, input_root: Path | str | None = None
) -> CacheClearResult:
    """Delete a single cached reconstruction -- the ``<fingerprint>/`` folder
    (blockout sidecar, GLBs) -- and nothing else.

    Lets the panel discard one result the user does not want so the next run
    with the same settings actually recomputes, without wiping every other
    cached reconstruction. Bounded to the managed subtree; a fingerprint that
    is not 1-64 hex chars, or that resolves outside it, is refused.
    """
    fp = str(fingerprint).strip()
    if not HEX_FINGERPRINT_PATTERN.match(fp):
        raise ValueError(f"invalid reconstruction fingerprint {fingerprint!r}")

    input_dir = _resolve_input_dir(input_root)
    root = (input_dir / "majoor_omnicam" / "reconstruction").resolve()
    target_dir = (root / fp).resolve()
    if target_dir != root and root not in target_dir.parents:
        raise ValueError(f"Refusing to delete {target_dir}: escapes {root}")
    if not target_dir.is_dir():
        return CacheClearResult(entries_removed=0, bytes_freed=0)

    entries_removed = 0
    bytes_freed = 0
    for path in target_dir.rglob("*"):
        if path.is_file():
            with contextlib.suppress(OSError):
                bytes_freed += path.stat().st_size
                entries_removed += 1

    global _deletions
    _deletions += 1
    shutil.rmtree(target_dir, ignore_errors=True)
    return CacheClearResult(entries_removed=entries_removed, bytes_freed=bytes_freed)
