from __future__ import annotations

import asyncio
import logging

from typing_extensions import override

from .assets.builtin import install_builtin_kit
from .comfy_compat import ComfyExtension, register_shutdown_callback
from .extractor.materialize import cleanup_runtime_videos
from .node_registry import get_registered_nodes


class MajoorOmniCamExtension(ComfyExtension):
    async def on_load(self) -> None:
        cleanup_runtime_videos()
        register_shutdown_callback("extractor-workers", cleanup_runtime_videos)
        try:
            await asyncio.to_thread(install_builtin_kit)
        except OSError as exc:
            logging.warning("OmniCam: built-in assets were not written: %s", exc)

    @override
    async def get_node_list(self):
        return get_registered_nodes()


async def comfy_entrypoint() -> MajoorOmniCamExtension:
    return MajoorOmniCamExtension()
