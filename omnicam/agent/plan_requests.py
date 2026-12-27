"""Instructions waiting for the Director execution that will plan them.

The panel posts an instruction and gets an id back. Only that id travels in
the queued prompt, so a prompt can never plan against a session its ComfyUI
user does not own, and the instruction never ends up in saved image metadata.
"""

from __future__ import annotations

import time
import uuid
from dataclasses import dataclass, field

from .protocol import AgentProtocolError

MAX_PLAN_REQUESTS = 128
# A request waits for whatever is already queued, which can be a long render.
PLAN_REQUEST_TTL_SECONDS = 6 * 3600.0


@dataclass(slots=True)
class PlanRequest:
    session_id: str
    owner_id: str
    instruction: str
    max_planner_steps: int
    max_output_tokens: int
    created_at: float = field(default_factory=time.monotonic)


class PlanRequestStore:
    def __init__(self) -> None:
        self._requests: dict[str, PlanRequest] = {}

    def add(self, request: PlanRequest) -> str:
        # Oldest first: dicts keep insertion order.
        for request_id, pending in list(self._requests.items()):
            expired = request.created_at - pending.created_at > PLAN_REQUEST_TTL_SECONDS
            if expired or len(self._requests) >= MAX_PLAN_REQUESTS:
                self._requests.pop(request_id, None)
        request_id = uuid.uuid4().hex
        self._requests[request_id] = request
        return request_id

    def take(self, request_id: str) -> PlanRequest:
        """Each request is planned once, whichever prompt carries its id."""
        request = self._requests.pop(request_id, None)
        if request is None:
            raise AgentProtocolError(
                "UNKNOWN_PLAN_REQUEST", "This Agent request has expired. Press Preview again.", 404
            )
        return request


PLAN_REQUESTS = PlanRequestStore()
