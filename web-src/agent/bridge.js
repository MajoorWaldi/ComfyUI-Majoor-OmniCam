// Live Director side of OmniCam Agent v1: registers this Director instance
// with the backend broker, then answers targeted query/transaction requests
// with the exact same ui.directorApi an interactive edit uses.
//
// No DOM assumptions beyond `node`/`api`; safe to unit-test under node with a
// fake api (tests/frontend/agent-bridge.node.mjs).

import {
  DIRECTOR_API_VERSION,
  DIRECTOR_OP_VALUES,
  DIRECTOR_OPS,
  DIRECTOR_QUERY_VALUES,
} from "../director-api/constants.js";
import { createAgentCatalog } from "./catalog.js";
import { ASSET_INSTANTIATE_BY_ID, ASSET_PLACE_SET, resolveAgentOperations } from "./operations.js";
import { describeObjects, sceneContext } from "./scene-context.js";
import { watchSceneEdits } from "./scene-edit.js";
import {
  AGENT_EVENT,
  AGENT_HEARTBEAT_INTERVAL_MS,
  AGENT_PROTOCOL,
  AGENT_ROUTES,
  AGENT_SCHEMA_VERSION,
} from "./protocol.js";
import { createSessionTarget } from "./session-target.js";

const REGISTER_RETRY_MS = 5_000;

// asset.instantiate takes a fully resolved AssetDefinition (file/source/rig/
// animations) that only the trusted catalogue may produce -- an external
// Agent must never be able to fabricate one, so it is never advertised and
// any transaction that slips one in is rejected before it reaches
// ui.directorApi.execute (design spec section 21). operations.js resolves the
// two operations that name a catalogue id instead.
const ASSET_CATALOG_SEARCH = "asset.catalog_search";
const SCENE_CONTEXT = "scene.context";

export const EXTERNAL_AGENT_OPERATIONS = Object.freeze([
  ...DIRECTOR_OP_VALUES.filter((operation) => operation !== DIRECTOR_OPS.ASSET_INSTANTIATE),
  ASSET_INSTANTIATE_BY_ID,
  ASSET_PLACE_SET,
]);
export const EXTERNAL_AGENT_QUERIES = Object.freeze([...DIRECTOR_QUERY_VALUES, ASSET_CATALOG_SEARCH]);

async function postJson(api, path, payload) {
  const response = await api.fetchApi(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let body = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (response.ok === false) {
    const code = body?.error?.code || `HTTP_${response.status || 0}`;
    const message = body?.error?.message || `OmniCam Agent request failed (${response.status})`;
    const error = new Error(message);
    error.code = code;
    error.status = response.status || 0;
    throw error;
  }

  return body ?? {};
}

function failureResult(ui, code, message) {
  return {
    ok: false,
    version: DIRECTOR_API_VERSION,
    revision: Number(ui.directorRevision || 0),
    error: { code, message },
  };
}

export function createDirectorAgentBridge(ui, node, api) {
  let currentTarget = createSessionTarget(ui, node);
  let disposed = false;
  let sessionId = null;
  let sessionToken = null;
  let registeredClientId = null;
  let heartbeatTimer = null;
  let retryTimer = null;
  let registrationGeneration = 0;
  const catalog = createAgentCatalog(api);

  function currentClientId() {
    return api.clientId || api.initialClientId || null;
  }

  function clearSession() {
    sessionId = null;
    sessionToken = null;
    registeredClientId = null;
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer);
      heartbeatTimer = null;
    }
  }

  async function register() {
    if (disposed) return;
    registrationGeneration += 1;
    const generation = registrationGeneration;
    const clientId = currentClientId();

    if (!clientId) {
      scheduleRetry();
      return;
    }

    try {
      const result = await postJson(api, AGENT_ROUTES.register, {
        protocol: AGENT_PROTOCOL,
        client_id: clientId,
        node_id: String(node.id),
        label: `OmniCam Director ${node.id}`,
        director_api: DIRECTOR_API_VERSION,
        revision: Number(ui.directorRevision || 0),
        operations: [...EXTERNAL_AGENT_OPERATIONS],
        queries: [...EXTERNAL_AGENT_QUERIES],
        target: currentTarget(),
      });

      if (disposed || generation !== registrationGeneration) {
        await closeSessionBestEffort(result.session_id, result.session_token);
        return;
      }

      sessionId = result.session_id;
      sessionToken = result.session_token;
      registeredClientId = clientId;
      startHeartbeat();
    } catch {
      if (disposed || generation !== registrationGeneration) return;
      scheduleRetry();
    }
  }

  function scheduleRetry() {
    if (disposed) return;
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => {
      void register();
    }, REGISTER_RETRY_MS);
  }

  function startHeartbeat() {
    clearInterval(heartbeatTimer);
    heartbeatTimer = setInterval(() => {
      void sendHeartbeat();
    }, AGENT_HEARTBEAT_INTERVAL_MS);
  }

  async function sendHeartbeat() {
    if (disposed || !sessionId) return;
    try {
      await postJson(api, AGENT_ROUTES.heartbeat, {
        session_id: sessionId,
        session_token: sessionToken,
        revision: Number(ui.directorRevision || 0),
      });
    } catch (error) {
      if (disposed) return;
      // The session vanished server-side (TTL, restart): drop it and
      // register a fresh one rather than heartbeating into the void.
      if (error?.code === "UNKNOWN_SESSION" || error?.code === "BAD_SESSION_TOKEN") {
        clearSession();
        void register();
      }
    }
  }

  async function answerQuery(query) {
    const revision = Number(ui.directorRevision || 0);
    if (query?.type === ASSET_CATALOG_SEARCH) {
      return { version: DIRECTOR_API_VERSION, type: query.type, items: await catalog.search(query), revision };
    }
    if (query?.type === SCENE_CONTEXT) {
      return { version: DIRECTOR_API_VERSION, type: query.type, ...(await sceneContext(ui, catalog)), revision };
    }
    return ui.directorApi.query(query);
  }

  async function runTransaction(tx, expired = () => false) {
    if (!Number.isInteger(tx?.baseRevision) || tx.baseRevision < 0) {
      return failureResult(ui, "BASE_REVISION_REQUIRED", "External Agent transactions require baseRevision");
    }
    const disallowed = (tx.operations || []).find((operation) => !EXTERNAL_AGENT_OPERATIONS.includes(operation?.type));
    if (disallowed) {
      return failureResult(ui, "OPERATION_NOT_ADVERTISED", `External Agent transactions cannot use operation: ${disallowed.type}`);
    }
    const operations = await resolveAgentOperations(ui, catalog, tx.operations || []);
    if (expired()) {
      return failureResult(ui, "REQUEST_EXPIRED", "The request expired before commit; query the current state before retrying");
    }
    const result = ui.directorApi.execute({ ...tx, operations });
    // Unlike the Director UI's own synchronous callers, this reply is
    // serialized and posted back immediately -- await the same
    // resource-reconciliation promise executeDirectorTransaction()
    // otherwise leaves running in the background, so a warning it
    // pushes is never missed just because this path answers first.
    await result?._reconciliation;
    return result;
  }

  /** One request ComfyUI's own Agent wrote into the scene_edit widget. */
  async function answerSceneEdit(request) {
    if (request.query) return { status: "context", ...(await sceneContext(ui, catalog)) };
    const result = await runTransaction({
      version: DIRECTOR_API_VERSION,
      id: `scene_edit_${Date.now().toString(36)}`,
      description: request.description || "Agent scene edit",
      baseRevision: Number(ui.directorRevision || 0),
      operations: request.operations,
    });
    if (!result.ok) return { status: "rejected", error: result.error?.message };
    return { status: "applied", warnings: result.warnings || [], objects: describeObjects(ui) };
  }

  async function handleAgentEvent(event) {
    const detail = event?.detail;
    if (disposed || !detail) return;
    if (detail.protocol !== AGENT_PROTOCOL) return;
    if (Number(detail.schema_version) !== AGENT_SCHEMA_VERSION) return;
    if (detail.session_id !== sessionId) return;
    if (String(detail.node_id) !== String(node.id)) return;
    if (detail.target && JSON.stringify(detail.target) !== JSON.stringify(currentTarget())) return;
    // Capture routing before an await: a reconnect must not send this reply
    // with the token of a different registration.
    const replySession = sessionId;
    const replyToken = sessionToken;
    const expired = () => disposed || sessionId !== replySession
      || (Number.isFinite(detail.deadline_ms) && Date.now() >= detail.deadline_ms);

    let result;
    try {
      if (detail.kind === "query") result = await answerQuery(detail.payload);
      else if (detail.kind === "transaction") result = await runTransaction(detail.payload, expired);
      else result = failureResult(ui, "UNKNOWN_AGENT_REQUEST", `Unsupported Agent request kind: ${detail.kind}`);
    } catch (error) {
      result = failureResult(ui, error?.code || "INTERNAL", error?.message || "OmniCam Agent request failed");
    }

    try {
      await postJson(api, AGENT_ROUTES.reply, {
        session_id: replySession,
        session_token: replyToken,
        request_id: detail.request_id,
        result,
      });
    } catch {
      // The broker already timed the request out on its side; nothing more
      // to do here than let it go.
    }
  }

  async function closeSessionBestEffort(id, token) {
    if (!id || !token) return;
    try {
      await postJson(api, AGENT_ROUTES.close, {
        session_id: id,
        session_token: token,
      });
    } catch {
      // Reconnection must continue even if the old session could not be
      // closed cleanly server-side; it will still expire via its own TTL.
    }
  }

  function handleStatus() {
    if (disposed) return;
    const clientId = currentClientId();
    if (clientId && registeredClientId && clientId !== registeredClientId) {
      // ComfyUI does not guarantee the WebSocket client id is stable across
      // reconnects, so a change means the old session's routing is dead.
      const oldId = sessionId;
      const oldToken = sessionToken;
      clearSession();
      void closeSessionBestEffort(oldId, oldToken).finally(() => register());
    }
  }

  api.addEventListener?.(AGENT_EVENT, handleAgentEvent);
  api.addEventListener?.("status", handleStatus);
  const stopWatching = watchSceneEdits(node, answerSceneEdit);
  void register();

  return {
    get sessionId() {
      return sessionId;
    },

    invalidateDocument() {
      const oldId = sessionId;
      const oldToken = sessionToken;
      registrationGeneration += 1;
      clearSession();
      currentTarget = createSessionTarget(ui, node);
      void closeSessionBestEffort(oldId, oldToken).finally(() => register());
    },

    dispose() {
      if (disposed) return;
      disposed = true;

      stopWatching();
      clearInterval(heartbeatTimer);
      clearTimeout(retryTimer);

      api.removeEventListener?.(AGENT_EVENT, handleAgentEvent);
      api.removeEventListener?.("status", handleStatus);

      const closeId = sessionId;
      const closeToken = sessionToken;
      sessionId = null;
      sessionToken = null;

      if (closeId && closeToken) {
        void postJson(api, AGENT_ROUTES.close, {
          session_id: closeId,
          session_token: closeToken,
        }).catch(() => {});
      }
    },
  };
}
