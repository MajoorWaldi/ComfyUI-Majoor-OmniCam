"""Check that two Registry archives hold the same files.

``comfy node publish`` packs again instead of sending the archive that was
audited, so the publishing job packs too and compares before it uploads:

    python scripts/compare_archives.py evidence/node.zip node.zip

The zip bytes differ by their timestamps; names and contents must not.
"""

from __future__ import annotations

import hashlib
import sys
import zipfile


def contents(path: str) -> dict[str, str]:
    with zipfile.ZipFile(path) as archive:
        return {
            name: hashlib.sha256(archive.read(name)).hexdigest()
            for name in archive.namelist() if not name.endswith("/")
        }


def differences(audited: dict[str, str], packed: dict[str, str]) -> list[str]:
    return [
        *(f"missing: {name}" for name in sorted(audited.keys() - packed.keys())),
        *(f"added: {name}" for name in sorted(packed.keys() - audited.keys())),
        *(f"changed: {name}" for name in sorted(audited.keys() & packed.keys()) if audited[name] != packed[name]),
    ]


def main(argv: list[str] | None = None) -> int:
    audited, packed = sys.argv[1:] if argv is None else argv
    found = differences(contents(audited), contents(packed))
    for line in found:
        print(line, file=sys.stderr)
    print("Archives differ" if found else "Same files as the audited archive")
    return 1 if found else 0


if __name__ == "__main__":
    raise SystemExit(main())
