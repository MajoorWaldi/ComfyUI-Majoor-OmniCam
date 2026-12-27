"""Workflows saved before the view and the recorded video were separated."""

from __future__ import annotations

import pytest

pytest.importorskip("comfy_api.latest")

from omnicam.core.validation import OLD_RENDER_MODES, VIEW_MODES
from omnicam.nodes.director import MajoorOmniCamDirector
from omnicam.nodes.monitor import MajoorOmniCamMonitor
from omnicam.profiles.base import GUIDE_STYLE_OPTIONS, OLD_GUIDE_STYLES


@pytest.mark.parametrize("mode", [*VIEW_MODES, *sorted(OLD_RENDER_MODES)])
def test_director_accepts_current_and_old_views(mode):
    assert MajoorOmniCamDirector.validate_inputs(render_mode=mode) is True


@pytest.mark.parametrize("style", [*GUIDE_STYLE_OPTIONS, *OLD_GUIDE_STYLES])
def test_monitor_accepts_current_and_old_videos(style):
    assert MajoorOmniCamMonitor.validate_inputs(guide_style=style) is True


def test_unknown_values_are_still_refused():
    assert MajoorOmniCamDirector.validate_inputs(render_mode="path_traced") != True  # noqa: E712
    assert MajoorOmniCamMonitor.validate_inputs(guide_style="sepia") != True  # noqa: E712
