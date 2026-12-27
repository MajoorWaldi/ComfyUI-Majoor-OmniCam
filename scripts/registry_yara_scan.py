"""Scan every file of the Registry archive with YARA and report each match.

    comfy --skip-prompt --no-enable-telemetry node pack
    python scripts/registry_yara_scan.py node.zip --json-out yara.json --markdown-out yara.md

Matches listed in ``registry_false_positives.json`` were reviewed and are only
reported. Any other match is new: it must be read by a person, then either
removed from the code or added to that file with the reason. Exit code 1 when
there are new matches, unless ``--warn-only`` is given.

The rules are in ``registry_rules.yar``; the Registry's own rules are private,
so a clean report here does not promise a clean report there.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import zipfile
from dataclasses import asdict, dataclass
from fnmatch import fnmatchcase
from pathlib import Path, PurePosixPath

import yara

HERE = Path(__file__).resolve().parent
RULES = HERE / "registry_rules.yar"
FALSE_POSITIVES = HERE / "registry_false_positives.json"
#: Bundled files put a whole module on one line; the excerpt stays readable.
CONTEXT = 60


@dataclass
class Detection:
    file: str
    line: int
    rule: str
    string: str
    matched: str
    excerpt: str
    reviewed: str = ""


def scan(archive: Path, rules: yara.Rules) -> tuple[int, list[Detection]]:
    detections = []
    with zipfile.ZipFile(archive) as package:
        names = sorted(name for name in package.namelist() if not name.endswith("/"))
        for name in names:
            data = package.read(name)
            extension = PurePosixPath(name).suffix.lower()
            for match in rules.match(data=data, externals={"extension": extension}):
                for string in match.strings:
                    for hit in string.instances:
                        detections.append(_detection(name, data, match.rule, string.identifier, hit))
    detections.sort(key=lambda item: (item.file, item.line, item.rule, item.string))
    return len(names), detections


def _detection(name: str, data: bytes, rule: str, string: str, hit) -> Detection:
    end = hit.offset + hit.matched_length
    before = data[max(0, hit.offset - CONTEXT):hit.offset].rsplit(b"\n", 1)[-1]
    after = data[end:end + CONTEXT].split(b"\n", 1)[0]
    matched = data[hit.offset:end]
    return Detection(
        file=name,
        line=data.count(b"\n", 0, hit.offset) + 1,
        rule=rule,
        string=string,
        matched=matched.decode("utf-8", "replace").strip(),
        excerpt=(before + matched + after).decode("utf-8", "replace").strip(),
    )


def mark_reviewed(detections: list[Detection], entries: list[dict]) -> list[str]:
    """Attach the review to each known match; return the entries to update.

    ``count`` is exact: with one match more or less than was reviewed, all of the
    entry's matches are new again, since nothing tells which one changed.
    """
    stale = []
    for entry in entries:
        found = [
            item for item in detections
            if fnmatchcase(item.file, entry["file"])
            and item.rule == entry["rule"]
            and item.string == entry["string"]
            and re.search(entry.get("excerpt", ""), item.excerpt)
        ]
        if len(found) != entry["count"]:
            stale.append(f"{entry['file']} {entry['string']}: {entry['count']} reviewed, {len(found)} found")
            continue
        for item in found:
            item.reviewed = entry["reason"]
    return stale


def markdown(archive: Path, files: int, detections: list[Detection], stale: list[str]) -> str:
    new = [item for item in detections if not item.reviewed]
    known = [item for item in detections if item.reviewed]
    lines = [
        f"## YARA scan of {archive.name}",
        "",
        f"{files} files scanned, {len(new)} new and {len(known)} reviewed detections.",
    ]
    for title, items in (("New, to review", new), ("Reviewed false positives", known)):
        if not items:
            continue
        lines += ["", f"### {title}", "", "| File | Line | Rule | String | Code | Review |", "|---|---|---|---|---|---|"]
        lines += [
            f"| {item.file} | {item.line} | {item.rule} | {item.string} | {_code(item.excerpt)} | {item.reviewed} |"
            for item in items
        ]
    if stale:
        lines += ["", "### Reviews to update", "", *(f"- {entry}" for entry in stale)]
    return "\n".join(lines) + "\n"


def _code(text: str) -> str:
    return "`" + text.replace("`", "'").replace("|", "\\|") + "`"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("archive", type=Path)
    parser.add_argument("--json-out", type=Path)
    parser.add_argument("--markdown-out", type=Path)
    parser.add_argument("--warn-only", action="store_true", help="report new detections without failing")
    args = parser.parse_args(argv)

    rules = yara.compile(filepath=str(RULES), externals={"extension": ""})
    files, detections = scan(args.archive, rules)
    stale = mark_reviewed(detections, json.loads(FALSE_POSITIVES.read_text(encoding="utf-8")))
    new = [item for item in detections if not item.reviewed]

    report = markdown(args.archive, files, detections, stale)
    print(report)
    if args.json_out:
        args.json_out.write_text(json.dumps({
            "archive": args.archive.name,
            "files": files,
            "new": len(new),
            "detections": [asdict(item) for item in detections],
            "stale_reviews": stale,
        }, indent=2) + "\n", encoding="utf-8")
    if args.markdown_out:
        args.markdown_out.write_text(report, encoding="utf-8")
    if os.environ.get("GITHUB_ACTIONS"):
        level = "warning" if args.warn_only else "error"
        for item in new:
            print(f"::{level} title=New YARA detection::{item.file}:{item.line} {item.rule} {item.string}")
    return 1 if new and not args.warn_only else 0


if __name__ == "__main__":
    raise SystemExit(main())
