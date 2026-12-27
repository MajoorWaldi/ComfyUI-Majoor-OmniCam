"""Shared pytest fixtures.

The extractor needs a real decodable clip, and writing one per test module
would encode the same PyAV incantation three times.
"""

import sys
from fractions import Fraction
from pathlib import Path

# Ensure server and folder_paths stubs exist so tests don't load host ComfyUI's CUDA server
if "server" not in sys.modules:
    import types
    try:
        from aiohttp import web
        _routes = web.RouteTableDef()
        _app = web.Application()
    except ImportError:
        _routes = []
        _app = None
    _server_stub = types.ModuleType("server")
    _server_stub.PromptServer = types.SimpleNamespace(
        instance=types.SimpleNamespace(
            routes=_routes,
            app=_app,
            send_sync=lambda *args, **kwargs: None,
            sockets={},
            # Real ComfyUI's single-user default: every request resolves to
            # the same id. Tests that care about distinguishing users
            # monkeypatch the call site's own _request_user_id instead.
            user_manager=types.SimpleNamespace(get_request_user_id=lambda request: "default"),
        )
    )
    sys.modules["server"] = _server_stub

_comfy_root = Path(__file__).resolve().parents[3]
if (_comfy_root / "comfy_api").is_dir() and str(_comfy_root) not in sys.path:
    sys.path.insert(0, str(_comfy_root))

try:
    from comfy.cli_args import args as _comfy_args
except ImportError:
    pass
else:
    import torch

    # ComfyUI assumes CUDA unless told otherwise, and CI runners have none.
    if not torch.cuda.is_available():
        _comfy_args.cpu = True

import numpy as np  # noqa: E402
import pytest  # noqa: E402

from omnicam.adapters.registry import ADAPTER_INFO  # noqa: E402
from omnicam.capabilities import detect_capabilities  # noqa: E402


class FakeVideo:
    """The slice of the ComfyUI VIDEO contract the extractor consumes."""

    def __init__(self, path, width=320, height=180, fps=24, frame_count=24):
        self._path, self._width, self._height = str(path), width, height
        self._fps, self._frame_count = fps, frame_count

    def get_stream_source(self):
        return self._path

    def get_dimensions(self):
        return self._width, self._height

    def get_frame_rate(self):
        return Fraction(self._fps)

    def get_frame_count(self):
        return self._frame_count

    def get_active_trim_window(self):
        return 0.0, 0.0


@pytest.fixture
def clip(tmp_path):
    """A 24-frame 320x180 clip whose every frame differs.

    Tests that depend on this fixture are skipped when PyAV is not installed.
    """
    av = pytest.importorskip("av")
    path = tmp_path / "shot.mp4"
    width, height, frames = 320, 180, 24
    with av.open(str(path), mode="w") as container:
        stream = container.add_stream("mpeg4", rate=24)
        stream.width, stream.height, stream.pix_fmt = width, height, "yuv420p"
        for index in range(frames):
            image = np.zeros((height, width, 3), dtype=np.uint8)
            column = (index * 7) % (width - 12)
            image[:, column:column + 12] = 255
            container.mux(stream.encode(av.VideoFrame.from_ndarray(image, format="rgb24")))
        container.mux(stream.encode(None))
    return FakeVideo(path, width, height, 24, frames)


def _node_declaring(*names: str):
    class Node:
        @classmethod
        def INPUT_TYPES(cls):
            return {"required": {name: ("ANY",) for name in names}}

    return Node


def every_downstream_installed() -> dict:
    """Capabilities as they read on a machine with every target node installed.

    Built from ADAPTER_INFO rather than hand-listed, so a new adapter is covered
    the day it is registered.
    """
    node_inputs: dict[str, set[str]] = {}
    for contract in ADAPTER_INFO.values():
        for requirement in contract["requirements"]:
            sockets = requirement["expected_inputs"] + requirement["expected_widgets"]
            for node_class in requirement["any_of"]:
                node_inputs.setdefault(node_class, set()).update(sockets)
    return detect_capabilities({
        node_class: _node_declaring(*inputs) for node_class, inputs in node_inputs.items()
    })


@pytest.fixture
def all_targets_installed(monkeypatch):
    """Pin the Monitor's downstream preflight to "everything is installed".

    The Monitor probes ComfyUI's live node registry, so a test that compiles a
    profile otherwise asserts something about the machine it runs on: green on a
    bare CI runner, BLOCKED on a real install that happens to lack Wan Move.
    Neither answer is about the compiler, which is what these tests measure.
    Coverage of the probe itself lives in test_capabilities.py, and of the
    blocking behaviour in test_monitor_node.py.
    """
    from omnicam.nodes import monitor

    capabilities = every_downstream_installed()
    monkeypatch.setattr(monitor, "detect_capabilities", lambda *args, **kwargs: capabilities)
    return capabilities
