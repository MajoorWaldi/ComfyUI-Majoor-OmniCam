"""The planner's vocabulary is copied by hand from the Director API: compare the two."""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path

import pytest

from omnicam.agent import planner_schema, protocol

ROOT = Path(__file__).resolve().parents[2]

_SCRIPT = """
import { DIRECTOR_API_VERSION, DIRECTOR_QUERY_VALUES } from "./web-src/director-api/constants.js";
import { AGENT_OBJECT_TYPES } from "./web-src/director-api/entity-ops.js";
import { CAMERA_PATH_PRESET_TYPES } from "./web-src/director/camera-path-presets.js";
import { ACTIONS } from "./web-src/director/choreography/perform.js";
import { SHOT_SIZES } from "./web-src/director/shot-framing.js";
import { EXTERNAL_AGENT_OPERATIONS } from "./web-src/agent/bridge.js";
import { AGENT_EVENT, AGENT_PROGRESS_EVENT } from "./web-src/agent/protocol.js";
console.log(JSON.stringify({
  version: DIRECTOR_API_VERSION, queries: DIRECTOR_QUERY_VALUES, operations: EXTERNAL_AGENT_OPERATIONS,
  objectTypes: [...AGENT_OBJECT_TYPES], presets: CAMERA_PATH_PRESET_TYPES, shots: SHOT_SIZES, actions: ACTIONS,
  events: [AGENT_EVENT, AGENT_PROGRESS_EVENT],
}));
"""


@pytest.fixture(scope="module")
def director():
    node = shutil.which("node")
    if node is None:
        pytest.skip("node is not installed")
    result = subprocess.run(
        [node, "--input-type=module", "-e", _SCRIPT], cwd=ROOT, capture_output=True, text=True, check=True
    )
    return json.loads(result.stdout)


def test_operations_match(director):
    assert set(planner_schema.PLANNER_OPERATIONS) == set(director["operations"])


def test_queries_match(director):
    # scene.get is unbounded, so only external Agents get it; catalog_search is the bridge's own.
    expected = set(director["queries"]) - {"scene.get"} | {"asset.catalog_search"}
    assert set(planner_schema.PLANNER_QUERIES) == expected


def test_the_rest_of_the_vocabulary_matches(director):
    assert director["version"] == planner_schema.DIRECTOR_API_VERSION
    assert set(planner_schema.PLANNER_OBJECT_TYPES) == set(director["objectTypes"])
    assert list(planner_schema.PLANNER_PATH_PRESETS) == director["presets"]
    assert list(planner_schema.PLANNER_SHOT_SIZES) == director["shots"]
    assert list(planner_schema.PLANNER_ACTIONS) == director["actions"]
    assert director["events"] == [protocol.AGENT_EVENT, protocol.AGENT_PROGRESS_EVENT]
