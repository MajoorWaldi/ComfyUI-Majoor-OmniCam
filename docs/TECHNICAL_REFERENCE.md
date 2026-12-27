<p align="center">
  <img src="../web/assets/omnicam-icon.png" width="72" alt="Majoor OmniCam">
</p>

# OmniCam Technical Reference

## Architecture

OmniCam keeps camera authoring model-agnostic:

```text
Extractor ---------┐
                   │
                   ▼
          OMNICAM_MOTION_SCENE
                   ▲
                   │
Director ----------┘
                   │
                   ▼
            Monitor Profile
                   │
                   ▼
        model-native artifact
```

Director, Extractor and Monitor are the product nodes.

`OMNICAM_MOTION_SCENE` is the product-level source of truth.
`MAJOOR_OMNICAM_TRACK` is the camera primitive embedded inside a scene.

Model-specific logic belongs behind Monitor profiles and must not enter
MotionScene authoring.

### Versioning

MotionScene and camera tracks are versioned independently. A MotionScene schema
change must go through `omnicam/core/migrations.py`. Simply increasing the
MotionScene version and rejecting every older workflow is not a valid migration
strategy.

The frontend has a small extension bootstrap in `web/omnicam.js`; product surfaces load from code-split chunks. Three.js and media components load only when their respective UI needs them. Do not move these dependencies into startup imports.

## Models

OmniCam nodes take models as inputs and never load, cache, move or unload one.
`geometry_model`, `sam3_model`, `sam3_clip` (Extractor) and `clip` (Director)
are lazy: `check_lazy_status` asks only for what the selected mode reads, so an
unused loader does not run. See [COMPATIBILITY.md](COMPATIBILITY.md) for the
loader of each input.

## Agent Run

1. The panel posts the instruction to `/majoor/omnicam/agent/v1/plan` and gets a
   `request_id`.
2. It queues a partial execution of the Director. The hidden `agent_request`
   widget returns the id to that one prompt and serializes as empty everywhere
   else, so a saved workflow or a normal render never carries it.
3. The Director asks ComfyUI for `clip` only, runs the planner on the execution
   thread, and returns the plan in its UI output (`omnicam_agent_plan`). Its
   regular outputs are empty, and nothing downstream runs.
4. The panel shows the preview. Apply posts to `/majoor/omnicam/agent/v1/apply-plan`.

## Adapter Contracts

Adapter capability detection checks actual node classes and input contracts. Pinned support and compatibility details are maintained in [NODES.md](NODES.md) and [COMPATIBILITY.md](COMPATIBILITY.md).

The weekly `adapter-contract-canary` GitHub Action checks current LTX-Video and WanVideoWrapper source contracts. It is advisory only and never changes declared compatibility automatically.

## Validation and Development

Run the maintained checks from the repository root:

```text
python -m pytest tests/ -q
python scripts/verify_package.py
python -m ruff check .
npm run check
npm run test:unit
npm run test:browser
```

The live ComfyUI gate additionally needs a ComfyUI checkout:

```text
OMNICAM_LIVE_AUTOSTART=1
OMNICAM_COMFYUI_ROOT=/path/to/ComfyUI
OMNICAM_LIVE_MATCH=live-ci.spec.js
npm run test:live
```

The CI matrix in [`.github/workflows/test.yml`](../.github/workflows/test.yml) is the source of truth for validation coverage; real-model conformance status per Monitor profile is tracked in [CONFORMANCE.md](CONFORMANCE.md), and branch-check policy in [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md). Internal module boundaries and schema rules are documented in [INTERNALS.md](INTERNALS.md).

## Security

Managed assets, upload validation, source resolution, request limits, and environment configuration are specified in [SECURITY.md](SECURITY.md).
