import json
import zipfile

import pytest

pytest.importorskip("yara")

from scripts import compare_archives, registry_yara_scan


def _archive(path, files):
    with zipfile.ZipFile(path, "w") as archive:
        for name, text in files.items():
            archive.writestr(name, text)
    return path


def _scan(tmp_path, files, reviews=(), args=(), monkeypatch=None):
    archive = _archive(tmp_path / "node.zip", files)
    known = tmp_path / "known.json"
    known.write_text(json.dumps(list(reviews)), encoding="utf-8")
    monkeypatch.setattr(registry_yara_scan, "FALSE_POSITIVES", known)
    report = tmp_path / "report.json"
    code = registry_yara_scan.main([str(archive), "--json-out", str(report), *args])
    return code, json.loads(report.read_text(encoding="utf-8"))


REVIEW = {
    "file": "web/*.js", "rule": "python_network_operations", "string": "$socket4",
    "count": 1, "excerpt": r"\.bind\(this\)", "reason": "Function.prototype.bind",
}


def test_a_new_match_names_its_file_rule_and_line_and_fails(tmp_path, monkeypatch):
    files = {"omnicam/a.py": "import os\n\nkey = os.environ.get('KEY')\n", "omnicam/b.py": "x = 1\n"}
    code, report = _scan(tmp_path, files, monkeypatch=monkeypatch)

    assert code == 1
    assert report["files"] == 2
    [found] = report["detections"]
    assert (found["file"], found["line"], found["rule"], found["string"]) == (
        "omnicam/a.py", 3, "python_environment_manipulation", "$env_read2",
    )
    assert _scan(tmp_path, files, args=["--warn-only"], monkeypatch=monkeypatch)[0] == 0


def test_a_reviewed_match_passes_until_another_one_appears(tmp_path, monkeypatch):
    code, report = _scan(tmp_path, {"web/a.js": "f.bind(this);\n"}, [REVIEW], monkeypatch=monkeypatch)
    assert code == 0
    assert report["detections"][0]["reviewed"] == REVIEW["reason"]

    code, report = _scan(tmp_path, {"web/a.js": "f.bind(this);\ng.bind(this);\n"}, [REVIEW], monkeypatch=monkeypatch)
    assert code == 1
    assert report["new"] == 2
    assert report["stale_reviews"]


def test_a_review_does_not_cover_other_code(tmp_path, monkeypatch):
    code, _ = _scan(tmp_path, {"web/a.js": "f.bind(this);\ns.bind(4444);\n"}, [REVIEW], monkeypatch=monkeypatch)
    assert code == 1


@pytest.mark.parametrize("name, line, rule", [
    ("a.py", "subprocess.run(cmd)", "omnicam_python_execution"),
    ("a.py", "value = eval(text)", "omnicam_python_execution"),
    ("a.py", "aiohttp.ClientSession()", "python_network_operations"),
    ("a.py", "importlib.import_module(name)", "python_bytecode_manipulation"),
    ("a.js", "const f = new Function(text);", "omnicam_script_execution"),
])
def test_each_rule_finds_its_code(tmp_path, monkeypatch, name, line, rule):
    _, report = _scan(tmp_path, {name: line + "\n"}, monkeypatch=monkeypatch)
    assert {item["rule"] for item in report["detections"]} == {rule}


def test_ordinary_code_is_not_reported(tmp_path, monkeypatch):
    files = {
        "a.py": "model.eval()\nself._requests.items()\nre.compile('x')\n",
        "a.js": "const m = /a/.exec(text);\n",
    }
    assert _scan(tmp_path, files, monkeypatch=monkeypatch)[0] == 0


def test_every_review_gives_a_reason():
    entries = json.loads(registry_yara_scan.FALSE_POSITIVES.read_text(encoding="utf-8"))
    assert entries
    assert all(entry["count"] > 0 and entry["reason"] for entry in entries)


def test_archives_are_compared_by_content(tmp_path):
    audited = _archive(tmp_path / "a.zip", {"x.py": "1", "y.py": "2"})
    same = _archive(tmp_path / "b.zip", {"y.py": "2", "x.py": "1"})
    other = _archive(tmp_path / "c.zip", {"x.py": "9", "z.py": "3"})

    assert compare_archives.main([str(audited), str(same)]) == 0
    assert compare_archives.main([str(audited), str(other)]) == 1
    assert compare_archives.differences(
        compare_archives.contents(audited), compare_archives.contents(other),
    ) == ["missing: y.py", "added: z.py", "changed: x.py"]
