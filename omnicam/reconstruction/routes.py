"""The reconstruction HTTP surface that survives the queue-only migration.

Scene reconstruction now runs through the Extractor's partial-queue path
(``omnicam/reconstruction/node_bridge.py``); the out-of-queue job scheduler
(``omnicam/reconstruction/jobs/``) is gone. What the panel still needs from the
server is cache-only:

* ``DELETE /majoor/omnicam/reconstruction/cache`` -- clear every cached scene;
* ``DELETE /majoor/omnicam/reconstruction/cache/{fingerprint}`` -- discard one.
"""

from __future__ import annotations

import asyncio
import logging
from typing import Any

from aiohttp import web

logger = logging.getLogger(__name__)

CACHE_PATH = "/majoor/omnicam/reconstruction/cache"


class ReconstructionApiError(Exception):
    """Request validation / handling error with an HTTP status and stable code."""

    def __init__(self, status: int, message: str, *, code: str = "RECON_REQUEST_INVALID") -> None:
        super().__init__(message)
        self.status = int(status)
        self.message = str(message)
        self.code = str(code)

    def to_dict(self) -> dict[str, dict[str, str]]:
        return {"error": {"code": self.code, "message": self.message}}


def handle_clear_cache(input_root: Any = None) -> dict[str, Any]:
    """Delete every cached reconstruction from disk."""
    from .cache import clear_reconstruction_cache

    result = clear_reconstruction_cache(input_root=input_root)
    return {
        "cleared": True,
        "entries_removed": result.entries_removed,
        "bytes_freed": result.bytes_freed,
    }


def handle_delete_cache_entry(fingerprint: str, input_root: Any = None) -> dict[str, Any]:
    """Delete one cached reconstruction's ``<fingerprint>/`` folder."""
    from .cache import delete_reconstruction_cache_entry

    try:
        result = delete_reconstruction_cache_entry(str(fingerprint), input_root=input_root)
    except ValueError as err:
        raise ReconstructionApiError(400, str(err), code="RECON_REQUEST_INVALID") from err
    return {
        "cleared": True,
        "fingerprint": str(fingerprint),
        "entries_removed": result.entries_removed,
        "bytes_freed": result.bytes_freed,
    }


async def _respond(handler: Any, *args: Any, **kwargs: Any) -> web.Response:
    # Both handlers walk/delete a disk subtree, which has no business running
    # inline on the HTTP event loop.
    try:
        result = await asyncio.to_thread(handler, *args, **kwargs)
        return web.json_response(result)
    except ReconstructionApiError as exc:
        return web.json_response(exc.to_dict(), status=exc.status)


def create_reconstruction_routes_table() -> web.RouteTableDef:
    routes = web.RouteTableDef()

    @routes.delete(CACHE_PATH)
    async def clear_cache_route(request: web.Request) -> web.Response:
        return await _respond(handle_clear_cache)

    @routes.delete(CACHE_PATH + "/{fingerprint}")
    async def delete_cache_entry_route(request: web.Request) -> web.Response:
        return await _respond(handle_delete_cache_entry, request.match_info["fingerprint"])

    return routes


def register_on_prompt_server() -> None:
    """Bind the routes onto PromptServer.instance.routes if it is available.

    Uses RouteTableDef.route(), the same public method ComfyUI's PromptServer
    uses to re-register its own table -- custom-node import happens before
    PromptServer.add_routes() consumes the table.
    """
    try:
        from ..comfy_compat.server import PromptServer

        if hasattr(PromptServer, "instance") and hasattr(PromptServer.instance, "routes"):
            existing = {
                (r.method, r.path)
                for r in PromptServer.instance.routes
                if isinstance(r, web.RouteDef)
            }
            for r in create_reconstruction_routes_table():
                if isinstance(r, web.RouteDef) and (r.method, r.path) not in existing:
                    PromptServer.instance.routes.route(r.method, r.path)(r.handler, **r.kwargs)
    except Exception:  # noqa: BLE001
        logger.debug("PromptServer.instance.routes not available for auto-binding")
