# Issue backlog — Operotter.design

> **Generated file.** Do not edit by hand. Edit the seed modules under `.github/issues/` and run `npm run issues:render`. Publish or sync with `npm run issues:publish`.

| Field | Value |
| --- | --- |
| Repository | `yasharkamaster/Operotter.design` |
| Issues | 42 across 6 milestones |
| Seed | `.github/issues/` (versioned) |
| Publisher | `scripts/issues.mjs` |
| Related | [PRD](PRD.md) · [Roadmap](ROADMAP.md) · [Architecture](ARCHITECTURE.md) · [Competitive analysis](COMPETITIVE_ANALYSIS.md) |

## Summary

| Milestone | Issues | Open | Closed | Not yet published |
| --- | ---: | ---: | ---: | ---: |
| [v0.2 — Canvas core](#milestone-1) | 8 | 8 | 0 | 0 |
| [v0.3 — Agent runtime](#milestone-2) | 10 | 10 | 0 | 0 |
| [v0.4 — Design systems & motion](#milestone-3) | 6 | 6 | 0 | 0 |
| [v0.5 — GitHub sync](#milestone-4) | 6 | 6 | 0 | 0 |
| [v0.6 — Collaboration & cloud](#milestone-5) | 5 | 5 | 0 | 0 |
| [v1.0 — Launch readiness](#milestone-6) | 7 | 7 | 0 | 0 |
| **Total** | **42** | **42** | **0** | **0** |

**By type:** 36 feature · 4 chore · 1 security · 1 docs

**Labels:** `type:*` (exactly one) · `area:*` (one or more) · `priority:P0|P1|P2` (exactly one) · plus optional `good first issue` and `needs:decision` flags.

**Issue body sections:** `Context` → `Scope` → `Acceptance criteria` → `Technical notes` → `Dependencies` → `Out of scope`.

## Contents

- [v0.2 — Canvas core](#milestone-1) — 8 issues
  - [OPR-001 · Infinite canvas viewport: pan, zoom, fit, and minimap](#opr-001)
  - [OPR-002 · Project document schema v1 with Yjs binding and migrations](#opr-002)
  - [OPR-003 · Scene graph, selection model, and layer tree synced to the document](#opr-003)
  - [OPR-004 · Direct manipulation: drag, resize, rotate, snap, align, and distribute](#opr-004)
  - [OPR-005 · Core authoring tools: frame, shape, pen, text, and code/embed](#opr-005)
  - [OPR-006 · Undo/redo history, autosave, and crash recovery](#opr-006)
  - [OPR-007 · Responsive breakpoints and layout constraints](#opr-007)
  - [OPR-008 · Canvas performance harness, benchmarks, and CI budget tests](#opr-008)
- [v0.3 — Agent runtime](#milestone-2) — 10 issues
  - [OPR-009 · Model provider gateway with BYO API keys and secure credential vault](#opr-009)
  - [OPR-010 · Durable agent sessions on Cloudflare Agents SDK + Durable Objects](#opr-010)
  - [OPR-011 · Multi-agent orchestration: planner, designer, and reviewer roles](#opr-011)
  - [OPR-012 · Canvas mutation protocol and reversible patch engine](#opr-012)
  - [OPR-013 · Agent context assembly: selection, page, tokens, history, and repo summary](#opr-013)
  - [OPR-014 · Streamed run progress with pause, cancel, resume, and reconnect in AgentPanel](#opr-014)
  - [OPR-015 · Design review and accessibility comment generation](#opr-015)
  - [OPR-016 · Prompt and eval regression harness](#opr-016)
  - [OPR-017 · Sandbox preview builds on Cloudflare Sandbox](#opr-017)
  - [OPR-018 · Usage metering, quotas, limits, and cost telemetry](#opr-018)
- [v0.4 — Design systems & motion](#milestone-3) — 6 issues
  - [OPR-019 · Design token store and token-bound style inspector](#opr-019)
  - [OPR-020 · Component library: components, instances, variants, and props](#opr-020)
  - [OPR-021 · Design system import and export (CSS variables, Tailwind, W3C JSON tokens)](#opr-021)
  - [OPR-022 · Motion inspector: timeline, easing, duration, and preview](#opr-022)
  - [OPR-023 · Agent-driven motion generation and refinement](#opr-023)
  - [OPR-024 · SVG/icon editor and glass/shader effect pipeline](#opr-024)
- [v0.5 — GitHub sync](#milestone-4) — 6 issues
  - [OPR-025 · GitHub App authentication, installation, and repo/branch picker](#opr-025)
  - [OPR-026 · Repository indexing for pages, routes, components, and tokens](#opr-026)
  - [OPR-027 · Codegen pipeline: canvas patch to minimal source diff](#opr-027)
  - [OPR-028 · Draft PR flow with diff preview, check results, and idempotent creation](#opr-028)
  - [OPR-029 · Branch sync, conflict handling, and safe push rules](#opr-029)
  - [OPR-030 · Preview deployments and visual diff for deliveries](#opr-030)
- [v0.6 — Collaboration & cloud](#milestone-5) — 5 issues
  - [OPR-031 · Realtime multiplayer and presence via Durable Objects + Yjs](#opr-031)
  - [OPR-032 · Comments, mentions, review mode, and notifications](#opr-032)
  - [OPR-033 · Share links, roles, and guest access](#opr-033)
  - [OPR-034 · Workspace tenancy, RBAC, and audit log](#opr-034)
  - [OPR-035 · Cloud project storage, asset pipeline in R2, and backups with restore drills](#opr-035)
- [v1.0 — Launch readiness](#milestone-6) — 7 issues
  - [OPR-036 · Tauri packaging, auto-update, deep links, and offline queue](#opr-036)
  - [OPR-037 · Security hardening: secrets vault, CSP, SSRF, sandboxing, threat model, and license scan](#opr-037)
  - [OPR-038 · Billing, plans, entitlements, and Pro upgrade](#opr-038)
  - [OPR-039 · Accessibility audit and full keyboard model](#opr-039)
  - [OPR-040 · Observability, SLOs, error reporting, analytics, and feature flags](#opr-040)
  - [OPR-041 · Figma import and export fidelity](#opr-041)
  - [OPR-042 · Launch website, onboarding, demo project, user docs, and project license decision](#opr-042)

---

<a id="milestone-1"></a>

## v0.2 — Canvas core

Replace the static preview with a real, local-first canvas editor: document schema, viewport, scene graph, tools, undo/autosave, breakpoints, and performance budgets.

| Key | Title | Type | Priority | GitHub |
| --- | --- | --- | --- | --- |
| `OPR-001` | [Infinite canvas viewport: pan, zoom, fit, and minimap](#opr-001) | `feature` | `P0` | [#1](https://github.com/yasharkamaster/Operotter.design/issues/1) (open) |
| `OPR-002` | [Project document schema v1 with Yjs binding and migrations](#opr-002) | `feature` | `P0` | [#2](https://github.com/yasharkamaster/Operotter.design/issues/2) (open) |
| `OPR-003` | [Scene graph, selection model, and layer tree synced to the document](#opr-003) | `feature` | `P0` | [#3](https://github.com/yasharkamaster/Operotter.design/issues/3) (open) |
| `OPR-004` | [Direct manipulation: drag, resize, rotate, snap, align, and distribute](#opr-004) | `feature` | `P0` | [#4](https://github.com/yasharkamaster/Operotter.design/issues/4) (open) |
| `OPR-005` | [Core authoring tools: frame, shape, pen, text, and code/embed](#opr-005) | `feature` | `P1` | [#5](https://github.com/yasharkamaster/Operotter.design/issues/5) (open) |
| `OPR-006` | [Undo/redo history, autosave, and crash recovery](#opr-006) | `feature` | `P0` | [#6](https://github.com/yasharkamaster/Operotter.design/issues/6) (open) |
| `OPR-007` | [Responsive breakpoints and layout constraints](#opr-007) | `feature` | `P1` | [#7](https://github.com/yasharkamaster/Operotter.design/issues/7) (open) |
| `OPR-008` | [Canvas performance harness, benchmarks, and CI budget tests](#opr-008) | `chore` | `P1` | [#8](https://github.com/yasharkamaster/Operotter.design/issues/8) (open) |

<a id="opr-001"></a>

### OPR-001 · Infinite canvas viewport: pan, zoom, fit, and minimap

`type:feature` `area:canvas` `priority:P0` `needs:decision`

**GitHub:** [#1](https://github.com/yasharkamaster/Operotter.design/issues/1) · state: `open`

<!-- operotter-issue:OPR-001 -->

#### Context

The v0.1.0 canvas only scales a static stage between four zoom presets. A real editor needs an unbounded, cursor-anchored viewport with smooth pan and zoom, fit-to-content, and an optional minimap. This issue also resolves the renderer decision (ADR-003) with a time-boxed spike.

#### Scope

- [ ] Time-boxed renderer spike comparing custom Canvas2D/WebGL against an open-source engine at 1,000 and 10,000 nodes; record frame time, memory, bundle size, and overlay effort in ADR-003.
- [ ] Viewport model with screen, page, and node coordinate spaces and pure transform helpers with unit tests.
- [ ] Cursor-anchored zoom on wheel/pinch, zoom presets and keyboard shortcuts, space-drag and middle-drag panning, momentum optional.
- [ ] Fit-to-content and zoom-to-selection commands.
- [ ] Minimap component showing page bounds and viewport rectangle; can be toggled.
- [ ] Persist per-user viewport state (zoom, pan, active page) separately from the document.
- [ ] Replace the static zoom presets in `src/App.tsx` / `src/components/CanvasStage.tsx` with the real viewport.

#### Acceptance criteria

- [ ] Wheel zoom keeps the point under the cursor fixed within 1 px at any zoom level.
- [ ] Pan and zoom run at 60 fps p95 on the OPR-008 benchmark scene and remain responsive with 1,000 nodes.
- [ ] Fit-to-content frames the page bounds with padding; zoom-to-selection frames the selected nodes.
- [ ] Viewport state survives reload and does not dirty the document or appear in undo history.
- [ ] Smoke checks cover pan, zoom, fit, minimap toggle, and keyboard shortcuts.

#### Technical notes

Keep viewport state in an editor store, never in the Y.Doc. Clamp zoom to a configurable range (default 0.02–64). Put all pointer math behind `screenToPage` / `pageToScreen` / `pageToNode` helpers. The renderer choice must be recorded in `docs/ARCHITECTURE.md` ADR-003 before implementation proceeds; if an existing engine is chosen, note its license in `THIRD_PARTY_NOTICES.md` and `third_party/licenses/`.

#### Dependencies

None. Recommended first issue for the milestone; informs OPR-004 and OPR-008.

#### Out of scope

- 3D camera or perspective transforms.
- Infinite background procedural rendering beyond a simple grid/dot pattern.
- Multi-window or split canvas views.

<a id="opr-002"></a>

### OPR-002 · Project document schema v1 with Yjs binding and migrations

`type:feature` `area:canvas` `priority:P0` `needs:decision`

**GitHub:** [#2](https://github.com/yasharkamaster/Operotter.design/issues/2) · state: `open`

<!-- operotter-issue:OPR-002 -->

#### Context

All editable data in the prototype is static in `src/data.ts`. Before any tool, agent patch, codegen, or collaboration work can be real, there must be one validated document model and a CRDT binding that converges offline and across peers.

#### Scope

- [ ] Define TypeScript types and runtime validators (for example zod or valibot) for schema v1: `meta`, `pages`, `nodes`, `order`, `components`, `tokenSets`, `assets`, `bindings`, `comments`, `motion`.
- [ ] Create the Y.Doc layout documented in `docs/ARCHITECTURE.md` §4.2 and a `packages/document` (or `src/document`) module boundary with a small public API.
- [ ] Implement command functions with invariant validation and scoped transaction origins (user, agent, system, migration).
- [ ] Implement deterministic snapshot encode/decode, document hash (for staleness checks), and forward-only migration runner.
- [ ] Add fixtures: empty project, small dashboard, 1,000-node stress document, newer-schema document.
- [ ] Prove convergence with a two-peer randomized edit test (at least 1,000 operations) and an undo-origin isolation test.

#### Acceptance criteria

- [ ] Opening a project validates the schema and fails with a readable, non-destructive error on corrupt input.
- [ ] A newer `schemaVersion` opens read-only with an upgrade message; it is never rewritten.
- [ ] Two peers applying randomized concurrent edits converge to identical document hashes.
- [ ] `Y.UndoManager` undoes only the tracked origin; agent-origin transactions are not silently folded into user undo.
- [ ] Unit tests cover validators, migrations, snapshot round-trip, and hash stability.

#### Technical notes

Yjs is proposed in ADR-002; confirm during implementation that memory and latency fit the OPR-001/OPR-008 budgets. Store schema version in `meta`. Keep plain-JSON conversion (for codegen and export) as a pure function separate from the Yjs layer. Do not put React state or DOM references inside the document.

#### Dependencies

None. Blocks OPR-003, OPR-004, OPR-006, OPR-012, and OPR-031.

#### Out of scope

- Backend persistence or realtime transport (local IndexedDB/file storage only for this milestone).
- Design token semantics (OPR-019) and component instances (OPR-020) beyond the initial container shape.

<a id="opr-003"></a>

### OPR-003 · Scene graph, selection model, and layer tree synced to the document

`type:feature` `area:canvas` `priority:P0`

**GitHub:** [#3](https://github.com/yasharkamaster/Operotter.design/issues/3) · state: `open`

<!-- operotter-issue:OPR-003 -->

#### Context

The layer tree in `src/components/LeftSidebar.tsx` renders static data from `src/data.ts`, and `App.tsx` owns selection for both the tree and a hand-built JSX preview. Editors with a real document need a scene graph, a selection model that works across pages, and a layer tree that reflects the document live.

#### Scope

- [ ] Build the scene graph pass over document nodes: parent/child resolution from `order`, z-order, visibility/lock flags, bounds, and pure layout output.
- [ ] Implement selection model: single, multi (additive/toggle), marquee-ready set operations, page-scoped selection, Escape to clear, select-all/children/parent shortcuts.
- [ ] Wire the layer tree to document data: expand/collapse, rename, visibility/lock toggles, drag reorder, and selection highlight from the scene graph.
- [ ] Replace static layer data and selection ownership in `App.tsx` with an editor store + document commands.
- [ ] Represent the v0.1.0 dashboard preview content as real nodes in a fixture/seeded document so the default project still looks right.

#### Acceptance criteria

- [ ] Selecting a node in the canvas or the layer tree highlights it in both; multi-select stays consistent.
- [ ] Renaming, hiding, locking, or reordering a layer persists through save/reload and is undoable.
- [ ] A node added or removed by a document command appears or disappears in the canvas and layer tree without manual refresh.
- [ ] The default project renders from document nodes, not hard-coded JSX preview markup.
- [ ] Selection is not stored in the document and does not sync undo history.

#### Technical notes

Selection belongs to the editor store. Layer tree virtualization is only required if the OPR-008 benchmark shows a need above 1,000 rows. Keep recursive tree rendering and add stable keys per node ID; avoid index-based keys. Do not let `App.tsx` become the document owner — introduce stores under a clear `editor` boundary.

#### Dependencies

OPR-002 (document), OPR-001 (viewport coordinate helpers).

#### Out of scope

- Component instances and variant trees (OPR-020).
- Realtime remote selections (OPR-031).

<a id="opr-004"></a>

### OPR-004 · Direct manipulation: drag, resize, rotate, snap, align, and distribute

`type:feature` `area:canvas` `priority:P0`

**GitHub:** [#4](https://github.com/yasharkamaster/Operotter.design/issues/4) · state: `open`

<!-- operotter-issue:OPR-004 -->

#### Context

The prototype only selects a layer and shows a static outline. Users expect to drag, resize, rotate, nudge, snap, and align objects directly on the canvas with predictable math and undoable results.

#### Scope

- [ ] Selection overlay with resize handles (8-point plus corner rotation), hover outline, and multi-selection bounding box.
- [ ] Pointer state machine for idle, dragging, resizing, rotating, and marquee selection, with Escape to cancel.
- [ ] Modifier behavior: Shift for axis/constrain, Alt for duplicate/from-center, arrow-key nudge, Shift+arrow for larger step.
- [ ] Smart snapping to sibling edges/centers, page guides, grid, and spacing guides, with visual snap lines and a configurable threshold.
- [ ] Align (left, center, right, top, middle, bottom) and distribute (horizontal, vertical) commands in a context/toolbar menu.
- [ ] Commit drag previews through one document transaction on pointer-up; throttle/avoid CRDT writes during active drag.

#### Acceptance criteria

- [ ] Dragging and resizing selected nodes updates the document, stays accurate under any zoom/pan, and is undoable as one step.
- [ ] Snap lines appear when an edge or center is within the threshold and disappear on release; holding a modifier can bypass snapping.
- [ ] Multi-select marquee and additive selection work with the layer tree selection model.
- [ ] Rotated nodes transform correctly (no drift after repeated rotate/resize under zoom).
- [ ] Interaction frame time stays within the OPR-008 budget on a 1,000-node scene.

#### Technical notes

All geometry and snapping calculations should be pure functions in the canvas engine with unit tests. Do not persist transient drag deltas in the document. Locked layers reject transforms with a visible cue. Preserve aspect ratio when Shift-resizing images.

#### Dependencies

OPR-001 (viewport), OPR-002 (document), OPR-003 (selection and scene graph).

#### Out of scope

- Auto-layout reflow during drag (OPR-007 covers constraints).
- Vector point editing (OPR-024).

<a id="opr-005"></a>

### OPR-005 · Core authoring tools: frame, shape, pen, text, and code/embed

`type:feature` `area:canvas` `priority:P1`

**GitHub:** [#5](https://github.com/yasharkamaster/Operotter.design/issues/5) · state: `open`

<!-- operotter-issue:OPR-005 -->

#### Context

The prototype tool dock switches a highlight and shows a hint, but no tool creates content. This issue implements the five basic authoring tools so a user can build a real page from scratch without agents.

#### Scope

- [ ] Frame tool: draw containers, optional preset sizes (screen/breakpoint widths), nesting frames, and frame naming.
- [ ] Shape tool: rectangle, ellipse, line, polygon basics with fills, strokes, radius, and opacity.
- [ ] Pen tool: click-to-add points, drag for bezier handles, close path, finish with Enter/Escape, edit-mode stub documented for OPR-024.
- [ ] Text tool: click/drag text boxes, inline DOM editing overlay with IME support, font family/size/weight/line-height controls in the inspector.
- [ ] Code/embed node: insert a code-bound node placeholder with a language selector and a safe read-only rendered preview (no arbitrary HTML execution in v0.2).
- [ ] Tool switching via the existing V/F/R/P/T/C shortcuts with guard rules from the input state machine.

#### Acceptance criteria

- [ ] Each tool creates valid document nodes, selects the new node, and is undoable/redoable.
- [ ] Shapes and frames render at all zoom levels and round-trip through save/reload.
- [ ] Text editing supports typing, selection, paste, and Escape-to-commit; inline editor position tracks the node.
- [ ] Pen paths render, can be selected/transformed, and have a deterministic JSON representation.
- [ ] Code/embed nodes never execute untrusted scripts in the editor and display a clear placeholder when no code is bound.
- [ ] Smoke checks create one node with each tool and verify layer tree updates.

#### Technical notes

Text input must be a DOM overlay for IME and accessibility, not raw key capture on canvas. A shape is a node type with shared style properties; keep type-specific data in a discriminated `data` object validated by the OPR-002 schema. Expand `src-tauri`/CSP notes if text or embeds introduce any external resource loading (they should not in v0.2).

#### Dependencies

OPR-001, OPR-002, OPR-003, OPR-004.

#### Out of scope

- Image/video uploads (part of OPR-035 asset pipeline; a minimal local image import may be added only if needed to demo frames).
- Full vector node editing and boolean operations (OPR-024).
- Executing user code or third-party embeds.

<a id="opr-006"></a>

### OPR-006 · Undo/redo history, autosave, and crash recovery

`type:feature` `area:canvas` `priority:P0`

**GitHub:** [#6](https://github.com/yasharkamaster/Operotter.design/issues/6) · state: `open`

<!-- operotter-issue:OPR-006 -->

#### Context

Edits only live in React state and vanish on reload. A design tool must let users undo reliably, autosave continuously, and recover work after a crash or power loss without ever silently discarding changes.

#### Scope

- [ ] Scoped undo/redo manager: user transactions grouped sensibly (for example one drag = one undo step), redo cleared on new edit, history panel or tooltip labels optional.
- [ ] Autosave pipeline: debounced local persistence (IndexedDB on web; project directory/SQLite on desktop) with visible "Saving… / Saved / Offline" status.
- [ ] Append-only local update log with periodic compaction and at least the last N snapshots retained.
- [ ] Crash recovery flow: on startup, detect an unclean shutdown or corrupt latest state, open the last valid snapshot, offer export of the damaged copy, and show a recovery dialog.
- [ ] Local project file commands in the Tauri shell where available: open/save-as of `.operotter` project bundle; web falls back to browser storage with an export/import file option.
- [ ] Document the local persistence format and recovery semantics in `docs/ARCHITECTURE.md`.

#### Acceptance criteria

- [ ] Undo/redo works across all v0.2 commands (create, move, resize, style, layer tree, page operations) and restores exact prior document hashes in tests.
- [ ] Killing the app shortly after an edit and relaunching restores the edit or clearly reports the recovered state.
- [ ] A deliberately corrupted local file is quarantined and the most recent valid snapshot opens; the app does not crash-loop.
- [ ] Autosave never blocks typing/interaction and shows accurate save status.
- [ ] Saved projects reopen with identical rendered output on web and desktop paths available in this repo.

#### Technical notes

Use Yjs `UndoManager` with tracked origins and a capture timeout. Keep snapshots addressable by document hash so OPR-012 staleness checks and OPR-035 backups can reuse hashing. Desktop local storage follows FR-DESK-04; do not write to arbitrary user paths without a picker/capability grant. None of this replaces cloud backup (OPR-035).

#### Dependencies

OPR-002 (document schema, hashing, snapshots). Works alongside OPR-003 – OPR-005.

#### Out of scope

- Version history UI with named branches (post-v1).
- Cloud sync and multi-device restore (OPR-031, OPR-035).

<a id="opr-007"></a>

### OPR-007 · Responsive breakpoints and layout constraints

`type:feature` `area:canvas` `priority:P1`

**GitHub:** [#7](https://github.com/yasharkamaster/Operotter.design/issues/7) · state: `open`

<!-- operotter-issue:OPR-007 -->

#### Context

Modern product design is responsive by default. The prototype shows static size labels but has no breakpoints or layout rules. Frames need to express how children behave as width changes so canvas edits translate predictably to code (OPR-027).

#### Scope

- [ ] Frame breakpoint presets (for example mobile 390, tablet 768, desktop 1280) plus custom widths, switchable in the inspector.
- [ ] Per-node layout constraints for children inside frames: left/right/center/top/bottom stretch, fixed size, and simple stack/grid auto-layout container.
- [ ] Pure layout pass that computes resolved bounds per breakpoint without mutating stored node transforms from the user-origin baseline.
- [ ] Inspector controls for constraints/auto-layout with sensible defaults and migration of existing fixture nodes.
- [ ] Overflow behavior: clip content toggle, scroll simulation flag for previews.
- [ ] Tests for constraint resolution at multiple widths, including nested frames and rotated children (documented limitations allowed).

#### Acceptance criteria

- [ ] Resizing a frame previews child bounds according to constraints/auto-layout for the chosen breakpoint without corrupting canonical positions.
- [ ] Switching breakpoints updates the canvas and is persisted per frame in the document.
- [ ] Stack/grid containers handle add/remove/reorder and produce deterministic bounds in unit tests.
- [ ] Serialized layout properties are stable and documented so OPR-027 can map them to CSS flex/grid.
- [ ] Constraint edits are undoable and survive save/reload.

#### Technical notes

Follow CSS flex/grid semantics closely enough to map cleanly to codegen, but keep the v1 feature subset small and documented. Compute layout in a pure pass that the renderer, hit tester, and codegen all consume. Rotated children inside auto-layout containers may be constrained to absolute positioning with a documented note.

#### Dependencies

OPR-002, OPR-003, OPR-004, OPR-005.

#### Out of scope

- Full CSS layout parity (subgrid, container queries, etc.).
- Multi-view synchronized rendering (later preview deployments, OPR-030).

<a id="opr-008"></a>

### OPR-008 · Canvas performance harness, benchmarks, and CI budget tests

`type:chore` `area:developer-experience` `priority:P1` `good first issue`

**GitHub:** [#8](https://github.com/yasharkamaster/Operotter.design/issues/8) · state: `open`

<!-- operotter-issue:OPR-008 -->

#### Context

Performance claims for canvas work are meaningless without reproducible measurements. This issue adds a benchmark scene generator and budget checks so OPR-001, OPR-004, and later agent/motion work can be evaluated against objective numbers. It also fixes the local Windows dev-watch issue with `.agents/` files.

#### Scope

- [ ] Deterministic benchmark scene generator (100 / 1,000 / 10,000 nodes) used by tests and a dev-only benchmark route.
- [ ] Harness measuring cold open, pan/zoom frame times (p50/p95), selection and drag latency, and memory snapshots for a given scene.
- [ ] Record baseline budgets in `docs/ARCHITECTURE.md` / a checked-in results file: 60 fps p95 at 1,000 nodes, cold open ≤ 4 s at 10,000 nodes, no long tasks > 100 ms during pan.
- [ ] Add an npm script (for example `bench:canvas`) and a CI workflow that runs on canvas-touching PRs with a >15% regression threshold.
- [ ] Exclude `.agents/` and generated issue outputs from the Vite watcher to prevent the `EBUSY` crash seen on Windows.
- [ ] Document how to run benchmarks locally in `CONTRIBUTING.md`.

#### Acceptance criteria

- [ ] `npm run bench:canvas` produces a readable summary and a machine-readable JSON result.
- [ ] Benchmark scene generation is deterministic for a fixed seed.
- [ ] CI fails on a >15% regression beyond the recorded baseline on the benchmark machine.
- [ ] Vite dev server no longer crashes when skill files are written.
- [ ] The harness can be pointed at any document fixture, not only the generated scene.

#### Technical notes

Reuse the Playwright/Chromium dependency already used by `scripts/smoke.mjs` unless that proves unsuitable. Do not add large benchmark assets to the repository; generate them. CI runner variance is a known risk — record the environment and prefer relative regression checks over absolute thresholds where flaky.

#### Dependencies

OPR-001 (viewport), OPR-002/OPR-003 (document and scene graph). Can start the benchmark scaffolding in parallel with OPR-001.

#### Out of scope

- Profiling the Cloudflare control plane (later, OPR-040).
- Real-user monitoring or production telemetry.

---

<a id="milestone-2"></a>

## v0.3 — Agent runtime

Make agent runs real, durable, budgeted, and reversible: provider gateway, durable runs, orchestration, patch engine, context assembly, streaming, review, evals, sandbox checks, and usage metering.

| Key | Title | Type | Priority | GitHub |
| --- | --- | --- | --- | --- |
| `OPR-009` | [Model provider gateway with BYO API keys and secure credential vault](#opr-009) | `feature` | `P0` | [#9](https://github.com/yasharkamaster/Operotter.design/issues/9) (open) |
| `OPR-010` | [Durable agent sessions on Cloudflare Agents SDK + Durable Objects](#opr-010) | `feature` | `P0` | [#10](https://github.com/yasharkamaster/Operotter.design/issues/10) (open) |
| `OPR-011` | [Multi-agent orchestration: planner, designer, and reviewer roles](#opr-011) | `feature` | `P0` | [#11](https://github.com/yasharkamaster/Operotter.design/issues/11) (open) |
| `OPR-012` | [Canvas mutation protocol and reversible patch engine](#opr-012) | `feature` | `P0` | [#12](https://github.com/yasharkamaster/Operotter.design/issues/12) (open) |
| `OPR-013` | [Agent context assembly: selection, page, tokens, history, and repo summary](#opr-013) | `feature` | `P1` | [#13](https://github.com/yasharkamaster/Operotter.design/issues/13) (open) |
| `OPR-014` | [Streamed run progress with pause, cancel, resume, and reconnect in AgentPanel](#opr-014) | `feature` | `P0` | [#14](https://github.com/yasharkamaster/Operotter.design/issues/14) (open) |
| `OPR-015` | [Design review and accessibility comment generation](#opr-015) | `feature` | `P1` | [#15](https://github.com/yasharkamaster/Operotter.design/issues/15) (open) |
| `OPR-016` | [Prompt and eval regression harness](#opr-016) | `chore` | `P1` | [#16](https://github.com/yasharkamaster/Operotter.design/issues/16) (open) |
| `OPR-017` | [Sandbox preview builds on Cloudflare Sandbox](#opr-017) | `feature` | `P1` | [#17](https://github.com/yasharkamaster/Operotter.design/issues/17) (open) |
| `OPR-018` | [Usage metering, quotas, limits, and cost telemetry](#opr-018) | `feature` | `P1` | [#18](https://github.com/yasharkamaster/Operotter.design/issues/18) (open) |

<a id="opr-009"></a>

### OPR-009 · Model provider gateway with BYO API keys and secure credential vault

`type:feature` `area:agents` `area:security` `area:cloud` `priority:P0` `needs:decision`

**GitHub:** [#9](https://github.com/yasharkamaster/Operotter.design/issues/9) · state: `open`

<!-- operotter-issue:OPR-009 -->

#### Context

`AgentPanel.tsx` switches model labels locally and calls no provider. To run real agents without exposing secrets to the client, Operotter needs a server-side model gateway that accepts user-supplied provider credentials, stores them encrypted, and exposes one canonical chat/tool schema independent of vendor.

#### Scope

- [ ] Provider registry and adapter interface for a canonical message/tool/streaming schema with at least one OpenAI-compatible adapter and one Anthropic adapter.
- [ ] BYO credential onboarding UI and API: create connection, validate with a test call, list masked metadata, rotate, and delete.
- [ ] Encrypted credential vault with envelope encryption (KMS-managed key), no plaintext keys in D1, R2, logs, or client responses.
- [ ] Per-run budgets enforced before each model call (tokens, tool calls, wall clock); redact prompts/credentials from logs by default.
- [ ] Base URL validation for OpenAI-compatible endpoints: https only, block private/link-local ranges, re-check DNS, no disallowed redirects (SSRF guard).
- [ ] Record the MVP provider matrix, ToS position on subscription/OAuth adapters, and model allowlist in ADR-005 and `docs/ARCHITECTURE.md` §6.

#### Acceptance criteria

- [ ] A saved provider connection can complete a streamed test completion through the gateway; invalid credentials return a clear error without leaking the key.
- [ ] Database rows, logs, error reports, and client network responses never contain raw provider keys (test scans recorded fixtures/logs).
- [ ] Requests to loopback, private-network, or non-HTTPS base URLs are rejected with a typed error.
- [ ] Gateway adapts streaming deltas and tool calls from both MVP adapters into canonical events consumed by OPR-010.
- [ ] Deleting or rotating a connection immediately invalidates cached credentials.

#### Technical notes

Follow the `workers-best-practices` skill for bindings, secrets, and compatibility dates. Use Cloudflare Secrets/KMS-backed envelope encryption; never put provider keys in Wrangler vars. Keep gateway calls internal (service binding) so the public API cannot proxy arbitrary provider requests. If subscription/OAuth adapters are considered, they require explicit ToS review and are not part of this issue unless approved.

#### Dependencies

None for the gateway itself; OPR-010 consumes it. Needs a Cloudflare account/project setup decision before infrastructure is created.

#### Out of scope

- Billing or charging for model usage (OPR-018 metering, OPR-038 billing).
- Local/offline model execution (post-v1).
- Subscription-token adapters unless separately approved.

<a id="opr-010"></a>

### OPR-010 · Durable agent sessions on Cloudflare Agents SDK + Durable Objects

`type:feature` `area:agents` `area:cloud` `priority:P0`

**GitHub:** [#10](https://github.com/yasharkamaster/Operotter.design/issues/10) · state: `open`

<!-- operotter-issue:OPR-010 -->

#### Context

A real agent run must survive disconnects, long tool calls, and server restarts, and enforce timeouts and budgets. A per-thread `RunCoordinator` Durable Object built with the Cloudflare Agents SDK gives durable state, alarms, and streaming without a polling server.

#### Scope

- [ ] Create the control-plane skeleton (Worker API + Durable Object binding + D1 migrations) if not already present.
- [ ] Implement `RunCoordinator` DO with the state machine from `docs/ARCHITECTURE.md` §7.1: queued → planning → retrieving → proposing → evaluating → awaiting_approval → applying → completed/cancelled/failed/rejected.
- [ ] Persist run state, plan, step log, approval state, and stream cursor in DO storage before streaming transitions.
- [ ] Idempotent run creation API with idempotency keys; stream endpoint compatible with the client reconnect flow in OPR-014.
- [ ] Alarms for step timeouts, approval expiry, and overall run timeout; retry creates a linked new attempt.
- [ ] Thread storage: list threads/runs per project, fetch run summary from D1, keep active state in DO.
- [ ] Minimal test harness (local Cloudflare dev) that drives a run with a fake model adapter.

#### Acceptance criteria

- [ ] A run can be created, streamed, and completed end-to-end against a fake provider in local dev and in a deployed preview environment.
- [ ] Killing and restarting the DO (or disconnecting the client) does not lose run state; the run resumes or replays from the persisted cursor.
- [ ] Duplicate `POST` with the same idempotency key returns the same run instead of starting a second.
- [ ] Step and run timeout alarms fire and transition the run to `failed` with a typed error event.
- [ ] DO storage holds the authoritative active run; D1 stores summaries and run history queries work.

#### Technical notes

Load the `agents-sdk` and `durable-objects` skills before coding. One DO per active run (or thread — record the choice). Use hibernatable WebSockets where compatible with streaming; SQLite-backed DO storage recommended. Stream events are typed (`plan`, `context`, `step`, `patch.proposed`, `message.delta`, `usage`, `error`, `done`). Never trust client-supplied budgets/permissions without server-side validation. Pin versions and record the compatibility date.

#### Dependencies

OPR-009 (gateway for real models; fake adapter acceptable for initial tests).

#### Out of scope

- Multi-agent orchestration logic (OPR-011).
- Production realtime collaboration rooms (OPR-031).
- Billing integration (OPR-038).

<a id="opr-011"></a>

### OPR-011 · Multi-agent orchestration: planner, designer, and reviewer roles

`type:feature` `area:agents` `priority:P0`

**GitHub:** [#11](https://github.com/yasharkamaster/Operotter.design/issues/11) · state: `open`

<!-- operotter-issue:OPR-011 -->

#### Context

The prototype lists static agents with a fake four-step plan. Real orchestration needs explicit roles, tool allowlists, and handoff rules so that one role planning, another designing, and another reviewing reduces risky or low-quality mutations and matches the product promise of a design team.

#### Scope

- [ ] Define role contracts: Planner (read-only context, produces a step plan), Designer (proposes canvas patches via allowlisted tools), Reviewer (design + accessibility review, comments, can reject proposals), and optional Motion role hook for OPR-023.
- [ ] Orchestrator loop that runs roles in sequence with handoffs, bounded retries, and a clear stop condition; planner output is structured, validated, and shown in the UI.
- [ ] Per-role tool allowlists enforced by the runtime, not by prompt text.
- [ ] Run timeline events for each role step so the UI can show plan vs. design vs. review distinctly.
- [ ] Stream progressive output from the active role and summarize completed steps.
- [ ] Scenario tests with a scripted fake model: happy path, reviewer rejection, planner retry, and tool-violation attempt.

#### Acceptance criteria

- [ ] A prompt produces a validated plan, one or more Designer patch proposals, and a Reviewer verdict visible in the run timeline.
- [ ] A role attempting a tool outside its allowlist is blocked and recorded, regardless of what the model wrote.
- [ ] Model output that does not match required schemas triggers a bounded retry and then a typed failure — never a crash or unvalidated mutation.
- [ ] Orchestration behavior is covered by deterministic tests using scripted fake responses (no live model calls in CI).
- [ ] The static agents in `src/data.ts` are replaced by role/status data derived from real runs, or clearly remain as display-only metadata only where real runs back them.

#### Technical notes

Design the planner output schema in `packages/agent-protocol` alongside OPR-012 patch schemas. Role prompts belong in a versioned prompt module so OPR-016 evals can pin and compare versions. Use the `agents-sdk` skill for Agent/Sub-agent patterns where they fit; otherwise keep the orchestrator inside `RunCoordinator` DO. No unbounded recursion: cap steps per run from plan/usage policy.

#### Dependencies

OPR-010 (durable run), OPR-012 (patch contract), OPR-013 (context).

#### Out of scope

- User-editable custom agent personas (post-v1).
- Parallel autonomous swarms or unsupervised multi-run delegation.
- Hosted model fine-tuning.

<a id="opr-012"></a>

### OPR-012 · Canvas mutation protocol and reversible patch engine

`type:feature` `area:agents` `area:canvas` `priority:P0` `needs:decision`

**GitHub:** [#12](https://github.com/yasharkamaster/Operotter.design/issues/12) · state: `open`

<!-- operotter-issue:OPR-012 -->

#### Context

Agents must never mutate the live document directly as an opaque side effect. A schema-validated patch protocol gives the UI something reviewable to apply, lets undo restore the exact prior state, and detects stale proposals against a moving document.

#### Scope

- [ ] Define versioned patch schema (JSON-Patch-like ops or a typed op list) in `packages/agent-protocol`: node create/update/delete/reorder, style/token bindings, page ops, comment ops.
- [ ] Validation pipeline: schema → referenced IDs exist → invariants (no cycles, parent/order consistency, protected subtrees) → design-system checks → accessibility heuristics → risk score.
- [ ] Shadow-document evaluation: apply proposal to a clone for preview, checks, and diff summary without touching live state.
- [ ] Apply engine on live Y.Doc with base document hash + touched-node version staleness check; stale patches are rejected from auto-apply.
- [ ] Inverse patch generation or snapshot-based undo so rejecting/undoing an approved patch restores the exact prior document hash.
- [ ] UI data: patch summaries (nodes added/changed/removed, risk reasons, check results) for the review card in OPR-014.
- [ ] Unit and property tests: random valid/invalid patches, staleness, undo exactness.

#### Acceptance criteria

- [ ] Applying a valid patch modifies the document only through command functions, is grouped in history, and undo restores the pre-patch document hash.
- [ ] Invalid, cyclic, stale, or unauthorized patches are rejected with structured reasons and leave the document unchanged.
- [ ] Shadow evaluation never leaks into live state or presence.
- [ ] A patch touching protected content, violating tokens, or failing checks is marked for approval rather than auto-applied.
- [ ] Protocol docs include examples and are sufficient for OPR-023 and OPR-027 to author patches.

#### Technical notes

Record the op format choice as an ADR (JSON Patch RFC 6902 vs. typed ops) considering expressiveness, validation, and codegen needs. Keep the engine in `packages/agent-protocol` + `packages/document` with no React imports. Agent patches use a distinct UndoManager origin. Risk thresholds are configurable server-side and must default to conservative.

#### Dependencies

OPR-002 (document), OPR-003 (scene graph), OPR-010 (run storage for patches).

#### Out of scope

- Source-code patches and codegen (OPR-027).
- CRDT-level conflict resolution for collaborative edits (OPR-031 handles concurrent user edits; staleness rejection is enough here).

<a id="opr-013"></a>

### OPR-013 · Agent context assembly: selection, page, tokens, history, and repo summary

`type:feature` `area:agents` `priority:P1`

**GitHub:** [#13](https://github.com/yasharkamaster/Operotter.design/issues/13) · state: `open`

<!-- operotter-issue:OPR-013 -->

#### Context

Agent output quality depends on precise, bounded context. The prototype always runs the same fake plan regardless of selection. Real runs need deterministic context assembly with token budgets, redaction, and explicit user-visible context chips.

#### Scope

- [ ] Context provider interface (`context.read` tool) returning trimmed data: selected nodes, current page summary, nearby structure, tokens/components summary, recent run/thread history, and repo index summary when bound.
- [ ] Context selection UX: context chips in the composer (selection, page, files/components), add/remove, and a preview of what will be sent.
- [ ] Token-budgeted packing with deterministic ordering and truncation/summarization rules; large subtrees summarized with expandable references.
- [ ] Redaction: exclude credentials, excluded paths, and sensitive metadata; never include raw secrets from repo index.
- [ ] Include document hash + node versions so patch staleness (OPR-012) is meaningful.
- [ ] Tests asserting context output for fixtures and token budgets.

#### Acceptance criteria

- [ ] Prompts for different selections produce different, correctly scoped context payloads, verified by fixture tests.
- [ ] Context stays within the configured token budget for a 1,000-node document via documented packing rules.
- [ ] Users can see and remove context chips before running; removed context is absent from the request.
- [ ] No secret-like or excluded path content appears in context payloads in tests.
- [ ] Repo summary context is gracefully absent when no repository is bound.

#### Technical notes

Context assembly runs server-side in the run coordinator using document data submitted or synced through a validated snapshot/selection payload. Keep summarizers pure and testable. Use node IDs and hashes rather than large duplicated JSON where possible. Read the `workers-best-practices` skill for request-size limits.

#### Dependencies

OPR-010, OPR-011, OPR-012; OPR-019/020 enrich token/component context later; OPR-026 supplies repo index.

#### Out of scope

- Vector/semantic search over design history (post-v1).
- Automatic context capture from unrelated apps or screen recording.

<a id="opr-014"></a>

### OPR-014 · Streamed run progress with pause, cancel, resume, and reconnect in AgentPanel

`type:feature` `area:agents` `priority:P0`

**GitHub:** [#14](https://github.com/yasharkamaster/Operotter.design/issues/14) · state: `open`

<!-- operotter-issue:OPR-014 -->

#### Context

`AgentPanel.tsx` fakes progress with timers and a stop button that only clears local state. Users need an honest run view: streamed plan and output, patch review cards, approve/reject, pause/cancel, and reconnect that resumes where the run actually is.

#### Scope

- [ ] Replace the simulated run in `AgentPanel.tsx` with a real stream client for the OPR-010 run endpoint.
- [ ] Run timeline UI: plan steps, active role, streamed message deltas, tool activity, usage, and typed errors.
- [ ] Patch review cards: summary of changes, risk reasons, check results, and Preview / Apply / Reject actions (respecting auto-apply policy).
- [ ] Pause, cancel, retry, and resume after reload/reconnect using a persisted run cursor; idempotent actions.
- [ ] Stop button semantics: cancels the server run (not just UI timers); offline/queued state when control plane is unreachable.
- [ ] Accessible live regions for streamed updates; clear labelling when a provider is not configured.

#### Acceptance criteria

- [ ] No timer-based fake run, fake reply, or fake success message remains in the panel when connected to the runtime.
- [ ] Refreshing the page mid-run reconnects and shows the true current state and remaining stream.
- [ ] Cancel stops further model calls and mutations within one step; pause prevents new steps until resumed; reject discards the proposal without document change.
- [ ] Applying a patch updates the canvas and is undoable; the timeline and layer tree reflect the result.
- [ ] When offline or unconfigured, the panel explains the state and preserves the typed prompt draft instead of pretending to run.
- [ ] Smoke tests cover connect/stream/apply/reject/cancel paths against a local fake runtime or mocked transport.

#### Technical notes

Stream transport should follow what OPR-010 supports (WebSocket or SSE); reconnect uses cursor replay. Keep the store authoritative on the server; client state is a projection. The `AgentPanel` style/motion chips that are local-only today are either wired to the document in OPR-019/OPR-022 or removed so there are no fake controls.

#### Dependencies

OPR-010, OPR-011, OPR-012.

#### Out of scope

- Multi-tab simultaneous run viewing beyond simple reconnect.
- Push notifications for background runs (OPR-032/OPR-040).

<a id="opr-015"></a>

### OPR-015 · Design review and accessibility comment generation

`type:feature` `area:agents` `area:canvas` `priority:P1`

**GitHub:** [#15](https://github.com/yasharkamaster/Operotter.design/issues/15) · state: `open`

<!-- operotter-issue:OPR-015 -->

#### Context

A reviewer role that only says "looks good" is not useful. This issue turns the Reviewer into a concrete feedback channel: anchored comments with severity for contrast, spacing, hierarchy, consistency with tokens/components, and basic accessibility heuristics.

#### Scope

- [ ] Reviewer analysis pass over selected nodes/page using deterministic heuristics (contrast ratio, text size, touch target size, missing labels, heading order where inferable, motion without reduced-motion fallback) plus model-written suggestions.
- [ ] Comment records anchored to node/page/zone with severity (info/warning/critical), category, and suggested patch link.
- [ ] Comment UI surface: pins on nodes, comment list, resolve/dismiss, and "ask agent to fix" creating a new run with the comment as context.
- [ ] Deterministic heuristic engine with unit tests (so results do not depend solely on model mood).
- [ ] Flag that reviews are best-effort guidance, not a certified accessibility audit (formal audit is OPR-039).

#### Acceptance criteria

- [ ] Contrast and target-size heuristics produce correct results on fixture values and appear as anchored comments on the canvas.
- [ ] Comments persist in the document/threads store, survive reload, and can be resolved or converted into a fix run.
- [ ] Reviewer comments never edit nodes directly; fixes happen only through reviewed patches.
- [ ] Critical findings are summarized in the run timeline and patch review cards.
- [ ] Generated comments respect permissions and node visibility.

#### Technical notes

Heuristics live in a pure package shared by the agent runtime and UI. WCAG contrast formula is deterministic; cite the reference values in tests. Keep model-generated comment wording separate from deterministic findings so tests can assert findings without live models. Anchoring format should be compatible with OPR-032 comments.

#### Dependencies

OPR-011, OPR-012, OPR-014; benefits from OPR-019 tokens (raw colors still checkable).

#### Out of scope

- Certified WCAG audit and full keyboard/screen-reader testing (OPR-039).
- Automated code-level a11y linting (belongs to codegen checks in OPR-027).

<a id="opr-016"></a>

### OPR-016 · Prompt and eval regression harness

`type:chore` `area:agents` `area:developer-experience` `priority:P1`

**GitHub:** [#16](https://github.com/yasharkamaster/Operotter.design/issues/16) · state: `open`

<!-- operotter-issue:OPR-016 -->

#### Context

Agent quality will regress silently as prompts, models, and tools change. An eval harness with versioned fixture tasks and scored outcomes makes quality measurable and blocks releases below an agreed threshold.

#### Scope

- [ ] Versioned prompt modules for all roles with explicit IDs/versions referenced by runs.
- [ ] Fixture task set (at least 8–12 tasks): page creation, targeted edit, token binding, accessibility fix, motion stub, patch-rejection scenarios.
- [ ] Eval runner that executes tasks against a configured provider (or recorded responses in CI) and scores: schema validity, patch validity, staleness safety, heuristic checks, and rubric-based quality where deterministic scoring is impossible.
- [ ] Report output (Markdown/JSON) with pass rates per task/model/prompt version and regression comparison against the last accepted baseline.
- [ ] Scheduled or manually triggered workflow; release gate documented in `docs/ARCHITECTURE.md` §11.
- [ ] Recorded-response mode so PR CI needs no live model credentials.

#### Acceptance criteria

- [ ] Running the eval suite produces a pass/fail report with per-task reasons and an overall threshold verdict.
- [ ] CI can run the suite using recorded responses without provider secrets; live runs are separately triggered.
- [ ] Changing a prompt version is visible in the report and compared with the baseline.
- [ ] The suite detects a deliberately broken tool schema or prompt in a test (proving it can fail).
- [ ] Eval fixtures and thresholds are documented in `docs/` and referenced from `CONTRIBUTING.md`.

#### Technical notes

Keep scoring mostly deterministic (schema, patch validity, document assertions). Use rubric/LLM judges only as a secondary signal, with human-reviewed calibration, and never as the sole release gate. Store baselines under version control with dates and model IDs. Follow `agents-sdk` skill guidance for tool schemas.

#### Dependencies

OPR-011, OPR-012, OPR-013. Can begin fixture design alongside OPR-011.

#### Out of scope

- Public leaderboard or benchmarking against other products.
- Fine-tuning or training models.

<a id="opr-017"></a>

### OPR-017 · Sandbox preview builds on Cloudflare Sandbox

`type:feature` `area:agents` `area:cloud` `priority:P1` `needs:decision`

**GitHub:** [#17](https://github.com/yasharkamaster/Operotter.design/issues/17) · state: `open`

<!-- operotter-issue:OPR-017 -->

#### Context

Agent changes need verification without running untrusted repository code on the control plane. Cloudflare Sandbox provides isolated environments for installs, builds, checks, and preview artifacts. This issue delivers the basic sandbox execution capability reused by GitHub delivery (OPR-028/OPR-030).

#### Scope

- [ ] Time-boxed spike choosing stable vs. next `@cloudflare/sandbox` SDK (ADR-010) against current docs and skills `sandbox-stable` / `sandbox-next` / `sandbox-migrate-to-next`.
- [ ] Sandbox job service: create ephemeral sandbox, run allowlisted commands with time/memory limits, stream/capture logs, collect artifacts, destroy sandbox.
- [ ] Fixture React + Vite repository and a job that installs, typechecks, lints, and builds it inside the sandbox.
- [ ] Security baseline: no control-plane secrets passed into sandbox, restricted egress where supported, file-size/output limits, sanitized artifact storage (R2 with expiry).
- [ ] Queue-based job dispatch with idempotency keys, status API, and timeout/failure handling.
- [ ] Preview artifact serving path (static build or dev server capture) suitable for OPR-030.

#### Acceptance criteria

- [ ] A sandbox job completes install/build on the fixture repository within the configured timeout and returns structured status, logs excerpt, and artifacts.
- [ ] No provider or GitHub credentials are present in the sandbox environment during any job (test inspects env).
- [ ] Jobs are idempotent, report typed errors, and clean up sandboxes on success, failure, and timeout.
- [ ] Oversized output and long-running commands are truncated/killed and reported as limit errors.
- [ ] SDK choice and version are recorded in ADR-010 with rationale.

#### Technical notes

Load the appropriate sandbox skill before coding. Use Cloudflare Queues for dispatch per `docs/ARCHITECTURE.md`. Sandbox jobs must never write to the user’s GitHub branch directly in this milestone — return results only. Validate any repo-supplied scripts are run under the allowlisted command matrix and resource limits.

#### Dependencies

OPR-010 infrastructure patterns; OPR-009 gateway is not required. Informs OPR-028 and OPR-030.

#### Out of scope

- Full GitHub delivery pipeline (OPR-028).
- Arbitrary user-supplied command execution outside the allowlist.
- Persistent dev servers with public URLs (evaluated in OPR-030).

<a id="opr-018"></a>

### OPR-018 · Usage metering, quotas, limits, and cost telemetry

`type:feature` `area:agents` `area:cloud` `priority:P1`

**GitHub:** [#18](https://github.com/yasharkamaster/Operotter.design/issues/18) · state: `open`

<!-- operotter-issue:OPR-018 -->

#### Context

Unmetered agent runs create denial-of-wallet risk and make future plans impossible to price. Even before billing exists, runs need token/tool/time accounting, per-workspace limits, and an internal view of cost.

#### Scope

- [ ] Usage accounting in `RunCoordinator`: provider-reported input/output tokens when available, otherwise an estimates table marked as estimated; tool call counts; wall-clock duration; sandbox minutes.
- [ ] Per-run and per-workspace budgets with limit enforcement before each model call and clear typed limit errors.
- [ ] D1 schema and API for usage summaries by workspace/project/run; no prompt or document content in usage rows.
- [ ] Admin/dev usage view (internal only) and cost estimates from a maintained price table with version dates.
- [ ] Rate limiting and concurrency caps per workspace/provider connection; exponential backoff handling for provider 429s.
- [ ] Tests for accounting, limit enforcement, and idempotent usage writes.

#### Acceptance criteria

- [ ] Every completed/failed run records usage once, idempotently, and reconciles with provider usage fields when present (estimated rows are flagged).
- [ ] Runs stop before exceeding configured budgets with a clear user-facing limit message and no partial unapproved mutations.
- [ ] Concurrent runs per workspace cannot bypass limits (enforced atomically).
- [ ] Usage summaries are queryable via API and covered by tests; no secrets or content leak into them.
- [ ] Price table version is recorded on usage records.

#### Technical notes

Use D1 for summaries and consider DO-level counters for hard concurrency enforcement. Idempotency key per run attempt. Do not implement payments here — OPR-038 maps plan entitlements onto these limits. Keep price table in version-controlled config reviewed like code.

#### Dependencies

OPR-010, OPR-011; OPR-017 for sandbox-minute metering.

#### Out of scope

- Payment collection, subscriptions, invoices, or plan UI (OPR-038).
- Customer-facing spend analytics dashboards (post-v1 unless simple in OPR-038).

---

<a id="milestone-3"></a>

## v0.4 — Design systems & motion

Bind design to tokens and components, and support motion authoring, preview, and agent-driven motion generation.

| Key | Title | Type | Priority | GitHub |
| --- | --- | --- | --- | --- |
| `OPR-019` | [Design token store and token-bound style inspector](#opr-019) | `feature` | `P0` | [#19](https://github.com/yasharkamaster/Operotter.design/issues/19) (open) |
| `OPR-020` | [Component library: components, instances, variants, and props](#opr-020) | `feature` | `P0` | [#20](https://github.com/yasharkamaster/Operotter.design/issues/20) (open) |
| `OPR-021` | [Design system import and export (CSS variables, Tailwind, W3C JSON tokens)](#opr-021) | `feature` | `P1` | [#21](https://github.com/yasharkamaster/Operotter.design/issues/21) (open) |
| `OPR-022` | [Motion inspector: timeline, easing, duration, and preview](#opr-022) | `feature` | `P0` | [#22](https://github.com/yasharkamaster/Operotter.design/issues/22) (open) |
| `OPR-023` | [Agent-driven motion generation and refinement](#opr-023) | `feature` | `P1` | [#23](https://github.com/yasharkamaster/Operotter.design/issues/23) (open) |
| `OPR-024` | [SVG/icon editor and glass/shader effect pipeline](#opr-024) | `feature` | `P2` | [#24](https://github.com/yasharkamaster/Operotter.design/issues/24) (open) |

<a id="opr-019"></a>

### OPR-019 · Design token store and token-bound style inspector

`type:feature` `area:design-system` `area:canvas` `priority:P0`

**GitHub:** [#19](https://github.com/yasharkamaster/Operotter.design/issues/19) · state: `open`

<!-- operotter-issue:OPR-019 -->

#### Context

The prototype Style panel edits local color, radius, and related values that never reach nodes. Design-system-native editing means tokens are first-class document data, inspector edits bind to tokens by default, and raw values are explicit exceptions.

#### Scope

- [ ] Token model in the document: token sets (primitive + semantic aliases), token types (color, spacing, radius, typography, shadow, size), descriptions, and deprecation state.
- [ ] Token store module with lookup, alias resolution (with cycle detection), rename-with-references, and validation.
- [ ] Style inspector wired to selected nodes: token pickers for fill, stroke, text color, radius, spacing, typography, and effects, with create-token and detach/raw-value affordances.
- [ ] Binding metadata on node styles (`{ token: id }` vs. raw value) and a pure resolver producing computed styles for renderer and codegen.
- [ ] Usage census: where a token is used, unused-token list, and safe delete/rename behavior.
- [ ] Visual indicator for raw (unbound) values and a project-level count to support design-system checks in OPR-012.

#### Acceptance criteria

- [ ] Editing a token updates every bound node live on the canvas and survives undo/reload.
- [ ] Inspector edits bind to tokens by default when a matching token exists; raw values are clearly marked and counted.
- [ ] Renaming a token preserves all bindings; deleting a token in use requires explicit replacement or detach with confirmation.
- [ ] Alias chains resolve correctly and cycles are rejected in validators and tests.
- [ ] The local-only style controls in `AgentPanel.tsx` are removed or wired to the document; no fake style controls remain.

#### Technical notes

Tokens live in `tokenSets` in the Y.Doc per `docs/ARCHITECTURE.md` §4.2. Resolver must be pure and produce deterministic computed styles for codegen (OPR-027) and import/export (OPR-021). Extend the OPR-002 schema with a migration and fixtures. Do not use CSS variables as the source of truth inside the document — they are an export target.

#### Dependencies

OPR-002, OPR-003, OPR-005; OPR-012 design-system checks consume token bindings.

#### Out of scope

- Import/export of token formats (OPR-021).
- Theme switching previews beyond token sets in the document (can be follow-up).

<a id="opr-020"></a>

### OPR-020 · Component library: components, instances, variants, and props

`type:feature` `area:design-system` `priority:P0`

**GitHub:** [#20](https://github.com/yasharkamaster/Operotter.design/issues/20) · state: `open`

<!-- operotter-issue:OPR-020 -->

#### Context

Reusable components are the backbone of a design system and of clean codegen. The prototype shows a static library list. This issue makes components real: main components, instances, variants, and props that stay linked through edits.

#### Scope

- [ ] Component document model: main components (with an owning page/subtree), instances referencing a component + variant selection + prop values, and text/boolean/instance-swap props.
- [ ] Create component from selection, insert instance from the library panel, detach instance, and reset overrides.
- [ ] Variant sets with a simple variant property model and switching UI in the inspector.
- [ ] Instance rendering that resolves main-component structure, props, and overrides, including nested instances (cycle prevention).
- [ ] Library sidebar wired to real document components with search and thumbnails generated from node bounds.
- [ ] Prop editing UI in the inspector with type-appropriate controls; changes update all instances.

#### Acceptance criteria

- [ ] Editing a main component updates all instances live, preserving overrides.
- [ ] Prop and variant changes in instances persist through reload and undo, with no broken references.
- [ ] Nested instances render correctly; creating a cycle is rejected.
- [ ] Detaching an instance produces independent nodes; resetting overrides restores the main-component state.
- [ ] Serialized component/instance data is deterministic and validated by schema tests.

#### Technical notes

Keep resolution pure (component resolver → scene graph) so renderer, hit testing, context assembly, and codegen share it. Instances store overrides by node path/ID in a documented way; document the stability rule when the main component changes. Consider complexity limits (instance depth, node count) to protect performance budgets.

#### Dependencies

OPR-002, OPR-003, OPR-005, OPR-019 (tokens in components).

#### Out of scope

- Publishing a public component marketplace.
- Code component import from repositories (covered by repo indexing OPR-026 and codegen mapping OPR-027).

<a id="opr-021"></a>

### OPR-021 · Design system import and export (CSS variables, Tailwind, W3C JSON tokens)

`type:feature` `area:design-system` `priority:P1`

**GitHub:** [#21](https://github.com/yasharkamaster/Operotter.design/issues/21) · state: `open`

<!-- operotter-issue:OPR-021 -->

#### Context

Teams already have tokens in code. Operotter should import them without lossy renames, export back in formats developers use, and surface conflicts instead of silently overwriting.

#### Scope

- [ ] Token import: CSS custom properties, Tailwind config/theme, and W3C Design Tokens JSON (with a documented supported subset).
- [ ] Conflict report and merge UI: new, unchanged, changed, and renamed-candidate tokens; user chooses keep/add/replace per item.
- [ ] Token export in the same formats with deterministic ordering and naming.
- [ ] Round-trip tests for representative token files (including aliases, references like `var(--x)`, and typical Tailwind colors/spacing).
- [ ] Documentation of supported syntax and limitations in `docs/`.

#### Acceptance criteria

- [ ] Importing a representative token file creates tokens with correct types and resolved aliases, shown in a conflict report before applying.
- [ ] Import never silently drops or overwrites existing tokens; applying changes is undoable as one step.
- [ ] Exported CSS variables and W3C JSON re-import to an equivalent token set (round-trip test).
- [ ] Unsupported constructs are listed explicitly in the report rather than guessed.
- [ ] All parsers are pure functions with unit tests.

#### Technical notes

Parsers run locally; no network required. Reuse the OPR-019 resolver for alias resolution. For Tailwind, parse exported theme config/object formats and document that arbitrary JS configs are not executed. Keep format adapters behind a shared interface for future formats.

#### Dependencies

OPR-019.

#### Out of scope

- Direct repository push of tokens (happens through codegen/PRs, OPR-027/OPR-028).
- Style Dictionary plugin ecosystem or Figma token sync (Figma in OPR-041).

<a id="opr-022"></a>

### OPR-022 · Motion inspector: timeline, easing, duration, and preview

`type:feature` `area:motion` `priority:P0`

**GitHub:** [#22](https://github.com/yasharkamaster/Operotter.design/issues/22) · state: `open`

<!-- operotter-issue:OPR-022 -->

#### Context

The prototype shows easing and duration controls with a local preview animation that is not stored on nodes. Real motion needs tracks in the document, a timeline editor, and playback that matches what codegen will emit.

#### Scope

- [ ] Motion data model in documents: tracks bound to nodes/interactions (load, hover, press, state change), keyframes with properties, easing curves (presets + cubic-bezier), duration, delay, iteration, and trigger.
- [ ] Motion inspector tab wired to the selected node: add/remove tracks, keyframe timeline with scrubbing, easing editor, duration controls.
- [ ] Playback engine in the editor preview with correct timing, repeat, and reduced-motion override.
- [ ] Remove or wire the local-only easing/duration controls in `AgentPanel.tsx` so no fake motion settings remain.
- [ ] Validation ranges and schema tests; document motion model for OPR-023 and OPR-027.

#### Acceptance criteria

- [ ] Motion tracks stored on nodes play in the preview with correct easing/duration, and can be scrubbed on the timeline.
- [ ] Edits are undoable, survive reload, and render identically after reopening.
- [ ] Reduced-motion setting in the app disables or simplifies preview motion per track policy.
- [ ] Invalid tracks (missing keyframes, out-of-range duration) are rejected by validators.
- [ ] Motion data serializes deterministically for codegen.

#### Technical notes

Use `requestAnimationFrame` driven by a single clock and pure interpolation functions shared with tests. Keep a clear mapping from tracks to CSS animations/transitions or Web Animations API for OPR-027 — document the supported subset (transform/opacity preferred; layout-animating properties flagged with a warning).

#### Dependencies

OPR-002, OPR-003, OPR-005, OPR-012 (motion proposal ops).

#### Out of scope

- Video/sequence timelines for multi-screen prototypes.
- Physics-based or spring solver UI beyond basic presets if not needed for MVP.
- Lottie/After Effects import.

<a id="opr-023"></a>

### OPR-023 · Agent-driven motion generation and refinement

`type:feature` `area:motion` `area:agents` `priority:P1`

**GitHub:** [#23](https://github.com/yasharkamaster/Operotter.design/issues/23) · state: `open`

<!-- operotter-issue:OPR-023 -->

#### Context

Once motion is real document data (OPR-022) and patches are reversible (OPR-012), the Motion Designer role can propose purposeful transitions and micro-interactions that users review like any other patch.

#### Scope

- [ ] Motion Designer role (or sub-role of Designer) with allowlisted `motion.propose` tool producing motion tracks via the OPR-012 patch protocol.
- [ ] Prompt flows such as "animate the dashboard cards in on load" with context from selection and motion tokens, variation options, and reduced-motion-aware alternatives.
- [ ] Patch review cards showing a timeline preview and before/after playback before applying.
- [ ] Guardrails: no motion on elements where it harms accessibility (for example flashing beyond thresholds), automatic reduced-motion fallback proposal, duration limits.
- [ ] Deterministic fake-model tests and eval fixtures (OPR-016) for motion proposals.

#### Acceptance criteria

- [ ] A request produces valid motion patches, previewed in the timeline, and applied only after approval.
- [ ] Rejected motion patches leave the document unchanged; approved ones are undoable in one step.
- [ ] Generated motion includes a reduced-motion fallback or a documented exception approved by checks.
- [ ] Examples and results are added to the eval suite.
- [ ] No direct node mutation bypasses the patch engine.

#### Technical notes

Prompt guidance can live in versioned prompt modules; model output must be motion patch ops only, not free-form CSS. Reuse OPR-022 interpolation functions for any preview. Keep motion token presets in the token store for consistency.

#### Dependencies

OPR-011, OPR-012, OPR-014, OPR-016, OPR-022; OPR-019 for motion token presets.

#### Out of scope

- Auto-playing generated motion on every node without approval.
- Speech/audio generation.

<a id="opr-024"></a>

### OPR-024 · SVG/icon editor and glass/shader effect pipeline

`type:feature` `area:canvas` `area:design-system` `priority:P2`

**GitHub:** [#24](https://github.com/yasharkamaster/Operotter.design/issues/24) · state: `open`

<!-- operotter-issue:OPR-024 -->

#### Context

The prototype visually leans on glass surfaces and precise iconography. Users will want to refine vectors and apply effects like blur, gradient strokes, and glass/refraction that must render reliably and export to code without becoming unmaintainable CSS hacks.

#### Scope

- [ ] Vector edit mode for pen/path nodes: edit points, handles, add/delete points, join/split, boolean basics (union/subtract/intersect) if feasible within budget.
- [ ] Icon handling: SVG import/paste (sanitized), normalize to vector nodes or embedded sanitized SVG with explicit choice, icon library panel backed by assets.
- [ ] Effect stack data model: blur/backdrop blur, blend modes, gradient fills/strokes, noise, and a documented glass effect preset.
- [ ] Render effects in the canvas and define how each maps to CSS/codegen (supported vs. degraded with warning).
- [ ] Shader/advanced effect path only if performance and codegen mapping are acceptable; otherwise document deferral with a clear recommendation.
- [ ] Sanitization tests for SVG and size limits; performance check on the OPR-008 harness.

#### Acceptance criteria

- [ ] Path nodes can be edited with point/handle manipulation, producing deterministic serialized geometry and undoable edits.
- [ ] Pasted SVG is sanitized (no scripts/external references/event handlers) and renders consistently after reload.
- [ ] Effects in the stack render in the canvas and round-trip through save/reload; each has a documented codegen mapping or an explicit unsupported warning.
- [ ] Malicious SVG fixtures are neutralized in tests.
- [ ] Performance impact is measured against the OPR-008 budget, with limits documented.

#### Technical notes

Prefer sanitized embedded SVG or normalized vector nodes — do not execute untrusted SVG in the main DOM without sanitization. For glass/shader effects, evaluate CSS backdrop-filter/approximation first; a custom WebGL shader requires a written ADR covering codegen, performance, and fallback before implementation.

#### Dependencies

OPR-001, OPR-002, OPR-004, OPR-005, OPR-008; OPR-019 for effect tokens.

#### Out of scope

- Full Illustrator-grade vector tooling.
- Three.js/3D scene authoring.
- Raw CSS filter editor for arbitrary user-provided filter strings.

---

<a id="milestone-4"></a>

## v0.5 — GitHub sync

Connect canvas work to a real repository safely: GitHub App auth, repo indexing, codegen diffs, draft PRs with checks, branch sync, and preview deployments.

| Key | Title | Type | Priority | GitHub |
| --- | --- | --- | --- | --- |
| `OPR-025` | [GitHub App authentication, installation, and repo/branch picker](#opr-025) | `feature` | `P0` | [#25](https://github.com/yasharkamaster/Operotter.design/issues/25) (open) |
| `OPR-026` | [Repository indexing for pages, routes, components, and tokens](#opr-026) | `feature` | `P0` | [#26](https://github.com/yasharkamaster/Operotter.design/issues/26) (open) |
| `OPR-027` | [Codegen pipeline: canvas patch to minimal source diff](#opr-027) | `feature` | `P0` | [#27](https://github.com/yasharkamaster/Operotter.design/issues/27) (open) |
| `OPR-028` | [Draft PR flow with diff preview, check results, and idempotent creation](#opr-028) | `feature` | `P0` | [#28](https://github.com/yasharkamaster/Operotter.design/issues/28) (open) |
| `OPR-029` | [Branch sync, conflict handling, and safe push rules](#opr-029) | `feature` | `P1` | [#29](https://github.com/yasharkamaster/Operotter.design/issues/29) (open) |
| `OPR-030` | [Preview deployments and visual diff for deliveries](#opr-030) | `feature` | `P2` | [#30](https://github.com/yasharkamaster/Operotter.design/issues/30) (open) |

<a id="opr-025"></a>

### OPR-025 · GitHub App authentication, installation, and repo/branch picker

`type:feature` `area:github` `area:security` `priority:P0`

**GitHub:** [#25](https://github.com/yasharkamaster/Operotter.design/issues/25) · state: `open`

<!-- operotter-issue:OPR-025 -->

#### Context

The prototype shows a "PR created" modal with a fake number and only attempts to copy a share link. Real delivery needs a least-privilege GitHub App installation flow, secure token handling, and a picker for repositories and branches the user is allowed to write to.

#### Scope

- [ ] Register a GitHub App with least-privilege permissions from `docs/ARCHITECTURE.md` §8.1 (Metadata read; Contents read/write; Pull requests read/write; Checks/statuses read) and document required webhook events.
- [ ] Installation flow: connect GitHub account, install/configure on repositories, list installations and repositories, pick default branch and target branch.
- [ ] Token service: mint short-lived installation access tokens on demand, cache in memory/encrypted store only, never send to client or log.
- [ ] Webhook intake endpoint with signature verification, size limit, event-type validation, and idempotent handling by delivery ID.
- [ ] Disconnect/revoke flow and cached metadata cleanup.
- [ ] Project binding metadata (`bindings` in document/D1) linking project ↔ installation ↔ repo ↔ branch with `indexedSha`.

#### Acceptance criteria

- [ ] A user can connect a GitHub App installation, pick a repository and branch, and see it bound to the project.
- [ ] Installation tokens are scoped to the installed repositories, expire quickly, and never appear in client responses, database plaintext, or logs (verified by tests).
- [ ] Webhook deliveries with invalid signatures or replayed delivery IDs are rejected or ignored safely.
- [ ] Disconnecting removes the binding and cached tokens; subsequent delivery attempts fail with a re-auth prompt.
- [ ] Branch protection on the default branch is detected and recorded in binding metadata.

#### Technical notes

Use GitHub App installation tokens; do not store user OAuth tokens unless strictly required for identity. Follow the `workers-best-practices` and `cloudflare-one` skills as applicable for routing/access if deploying behind Zero Trust. Keep App private key and webhook secret in Cloudflare Secrets only. Document test-org setup steps for local development in `CONTRIBUTING.md` without committing any secrets.

#### Dependencies

OPR-009 control-plane patterns, OPR-010 infrastructure; needs a test GitHub organization/repository for verification.

#### Out of scope

- GitLab/Bitbucket or other forges (post-v1).
- Creating a GitHub account inside Operotter.

<a id="opr-026"></a>

### OPR-026 · Repository indexing for pages, routes, components, and tokens

`type:feature` `area:github` `priority:P0`

**GitHub:** [#26](https://github.com/yasharkamaster/Operotter.design/issues/26) · state: `open`

<!-- operotter-issue:OPR-026 -->

#### Context

Code-aware agents and codegen need to know what already exists in the repository: framework, routes, components with props, token definitions, and styling conventions. Blind generation creates duplicates and inconsistency.

#### Scope

- [ ] Indexing job triggered by binding and push webhooks: shallow clone/tarball fetch into a sandbox or worker-safe fetch using installation token.
- [ ] Framework/package-manager detection from manifests and config (React first; document supported frameworks).
- [ ] Parse route/page structure, component exports/props, token definitions (CSS variables, Tailwind theme, JSON tokens), and common asset references.
- [ ] Store file paths, symbols, ranges, hashes, and summary metadata in D1 (and cache file tree/contents index in R2 if needed); incremental re-index on changed paths.
- [ ] Explicit exclusions: `.env` and secret-like paths, lockfiles, large/binary files unless needed, with a size cap.
- [ ] Coverage/confidence report surfaced in the UI: mapped items, unmatched items, stale markers when files move or delete.

#### Acceptance criteria

- [ ] On a fixture React repository, indexing identifies routes, components with props, and tokens within the configured time/size limits.
- [ ] A push webhook re-indexes only affected units and updates `indexedSha`; deleted components are marked stale or removed.
- [ ] Secret-like files are never stored in the index (test fixture with fake secrets proves exclusion).
- [ ] Unsupported or ambiguous files are listed as unmatched with reasons, not guessed silently.
- [ ] Index queries used by context assembly return results within latency budget.

#### Technical notes

Prefer deterministic parsers (TypeScript compiler API/Babel parsers, CSS parsers) over regex heuristics where feasible; keep heuristics isolated and tested. Index is a cache, not source of truth — it can be rebuilt from the repo at any commit. Rate-limit and bound job resources; follow OPR-017 sandbox isolation if running repo code, and never execute repo code during indexing.

#### Dependencies

OPR-017 (sandbox infra, if used), OPR-025 (GitHub App auth). Feeds OPR-013 (repo context) and OPR-027.

#### Out of scope

- Semantic code search across huge monorepos beyond bounded indexing.
- Non-JavaScript framework adapters in the first pass (documented as future).

<a id="opr-027"></a>

### OPR-027 · Codegen pipeline: canvas patch to minimal source diff

`type:feature` `area:github` `area:agents` `priority:P0` `needs:decision`

**GitHub:** [#27](https://github.com/yasharkamaster/Operotter.design/issues/27) · state: `open`

<!-- operotter-issue:OPR-027 -->

#### Context

Canvas edits are only useful to developers if they become clean code in their repository. The codegen pipeline maps document pages/components/tokens/motion to framework source changes using existing repo components and conventions, and produces a reviewable diff plus check results before anything reaches GitHub.

#### Scope

- [ ] Framework adapter interface and a first React + TypeScript + CSS Modules adapter (Tailwind adapter next if capacity allows; ADR-007).
- [ ] Deterministic document → source plan: reuse indexed components/imports/tokens where mapped, create new files only when needed, mark generated files.
- [ ] Minimal, localized edits over full-file rewrites; format with the repo formatter when available; no dependency/lockfile churn without explicit approval.
- [ ] Style/token output: emit or update token CSS/theme files from token bindings rather than hard-coded values when bound.
- [ ] Motion mapping for the supported subset (OPR-022) with reduced-motion fallback.
- [ ] Diff generation (`SourceDiff` with base SHA, head SHA, files, unified diff) and dry-run in sandbox; attach check commands and results.
- [ ] Golden-file tests on fixture documents and fixture repositories.

#### Acceptance criteria

- [ ] A canvas edit to a fixture project produces a minimal diff limited to the relevant files, verified by golden tests.
- [ ] Token-bound styles emit token references/variables, not raw values; raw values emit literals with a warning.
- [ ] Existing components/props detected by indexing are reused in generated imports where confidence is high; unmatched cases are explicitly flagged in the plan.
- [ ] Codegen is deterministic: same document + repo SHA → identical diff.
- [ ] No dependency additions or lockfile changes occur without an explicit approval step.

#### Technical notes

Use AST-aware transforms (TypeScript compiler API / ts-morph) where practical rather than string replacement. Keep canvas→IR→framework emission split so other frameworks can be added. Codegen output must never contain secrets or execute untrusted templates. Sandbox formatting/checks go through OPR-017. Record adapter limitations in the docs.

#### Dependencies

OPR-012 (patch/diff model), OPR-019/OPR-020 (tokens/components), OPR-022 (motion), OPR-025/OPR-026 (repo binding and index), OPR-017 (sandbox checks).

#### Out of scope

- Round-trip code→canvas guaranteed fidelity (repo import beyond indexing is future).
- Arbitrary framework adapters without a design partner.
- Automatic commits without user review.

<a id="opr-028"></a>

### OPR-028 · Draft PR flow with diff preview, check results, and idempotent creation

`type:feature` `area:github` `priority:P0`

**GitHub:** [#28](https://github.com/yasharkamaster/Operotter.design/issues/28) · state: `open`

<!-- operotter-issue:OPR-028 -->

#### Context

The prototype PR modal fakes a PR number. This issue turns it into a truthful delivery flow: preview the files and checks, confirm, create or update a draft PR through the GitHub App, and reflect real PR status in the app.

#### Scope

- [ ] Replace the fake PR state in `src/App.tsx` / modal with a real delivery wizard: select patch(es) or page changes, target branch, title/description, diff preview, check command selection, and confirmation.
- [ ] Delivery API + queue job with idempotency key per delivery; invokes OPR-027 codegen and OPR-017 checks, stores `SourceDiff` and artifacts.
- [ ] GitHub service creates/updates a **draft** PR via installation token on an Operotter-created branch or user-approved branch; stores `PullRequestLink`.
- [ ] PR body includes summary, linked operotter run/patch IDs (no secrets), artifact/check summary, and a preview link when available.
- [ ] Webhook-driven status sync: PR state, reviews, and check runs shown in the project UI; merge/close handled accurately.
- [ ] Failure handling: partial failure states surface with logs and safe retry; no success message unless GitHub confirms.

#### Acceptance criteria

- [ ] From the app, a user previews a diff, sees check results, confirms, and receives a real draft PR URL on a test repository.
- [ ] Repeating the same delivery (retry/double-click) updates or returns the existing PR instead of creating duplicates.
- [ ] PR status updates arrive through verified webhooks and display correctly after reload.
- [ ] Diff/check artifacts are stored with expiry; the PR body contains accurate check summaries.
- [ ] No fake PR number or "success" toast can appear without a GitHub-returned URL.

#### Technical notes

PR creation is a server-side API action requiring explicit user confirmation, not a model-callable agent tool (per `docs/ARCHITECTURE.md` §7.2). Draft PRs are the default; marking ready is a user action on GitHub or explicit app action. Branch naming convention is documented (for example `operotter/<project>-<shortkey>`). Never push to the default branch.

#### Dependencies

OPR-025, OPR-026, OPR-027, OPR-017, OPR-012, OPR-014.

#### Out of scope

- Auto-merging PRs.
- Reviewing/approving PRs on behalf of users.
- Issues integration beyond optional links.

<a id="opr-029"></a>

### OPR-029 · Branch sync, conflict handling, and safe push rules

`type:feature` `area:github` `area:security` `priority:P1`

**GitHub:** [#29](https://github.com/yasharkamaster/Operotter.design/issues/29) · state: `open`

<!-- operotter-issue:OPR-029 -->

#### Context

Repositories move while users design. Delivery must never overwrite remote work, force-push, or write to protected branches. This issue makes branch movement a first-class, recoverable state.

#### Scope

- [ ] Base/head SHA tracking per binding and delivery; re-fetch remote head before creating/updating a PR or pushing an approved branch.
- [ ] Detect `branch_moved` and moved file conflicts; present a clear conflict state with options: pull latest and re-plan, update draft PR against new base, or discard delivery.
- [ ] Rebase/re-plan pipeline: re-run indexing delta and codegen against the new base SHA in the sandbox; never reuse patches blindly.
- [ ] Hard guards: refuse force-push, refuse direct writes to protected/default branches even if API permits; guarded branch-push mode only for explicit user-approved branches with non-fast-forward rejection.
- [ ] Pull-from-repo path: fetch remote changes to inform codegen/index (code→canvas import beyond indexing is out of scope and must not overwrite canvas edits).
- [ ] Tests using a fixture bare repo or GitHub test repo simulating concurrent pushes and protected branches.

#### Acceptance criteria

- [ ] When the remote branch moves during delivery, the job fails with `branch_moved`, the UI explains it, and no stale diff is pushed.
- [ ] Re-plan produces a new diff against the latest base; the user reviews it before PR update.
- [ ] Automated tests prove no code path invokes force-push or writes to a protected/default branch.
- [ ] Branch protection refusals from GitHub are surfaced accurately with actionable guidance.
- [ ] Two consecutive deliveries to the same branch stay consistent and never duplicate commits/content.

#### Technical notes

Centralize all Git write operations in one service module with a single policy check function; unit test the policy exhaustively. Use GitHub API checks for protection and treat them as advisory plus a hard client-side rule. Document recovery UX states. Follow the `security` review checklist from OPR-037 when it lands.

#### Dependencies

OPR-025, OPR-027, OPR-028.

#### Out of scope

- In-app Git merge conflict editor for source files.
- Syncing code changes back into canvas design nodes.

<a id="opr-030"></a>

### OPR-030 · Preview deployments and visual diff for deliveries

`type:feature` `area:github` `area:cloud` `priority:P2`

**GitHub:** [#30](https://github.com/yasharkamaster/Operotter.design/issues/30) · state: `open`

<!-- operotter-issue:OPR-030 -->

#### Context

Seeing a generated change running next to the current design (or previous deployment) catches issues that diffs miss. Sandbox preview artifacts (OPR-017) make visual diff feasible without hosting user apps on the control plane.

#### Scope

- [ ] Preview artifact flow: build the changed app (or the affected route/page) in the sandbox, serve or capture screenshots for the relevant canvas frames/breakpoints.
- [ ] Visual diff engine: pixel + structural diff with tolerances, side-by-side and overlay views, and recorded diff scores.
- [ ] Attach preview summary/diff images to the delivery proposal or PR comment (via signed, expiring artifact links or uploaded images where appropriate).
- [ ] Compare modes: new delivery vs. base branch build; canvas frame render vs. preview render (documented fidelity limits).
- [ ] Cost/time controls: preview builds are queued, size-limited, and expire; prefer static build capture over long-running servers unless serverless-compatible.
- [ ] Fallback when a repo cannot be built in sandbox: delivery still works with checks results and a clear "preview unavailable" state.

#### Acceptance criteria

- [ ] On the fixture repo, a delivery produces preview screenshots and a visual diff attached to the review/PR flow.
- [ ] Preview artifacts are access-controlled and expire per lifecycle policy.
- [ ] Visual diff tolerances are configurable and covered by deterministic image-fixture tests.
- [ ] Preview failure never blocks core PR creation; the UI accurately shows preview status.
- [ ] Total preview cost/time per delivery stays within configured budgets (recorded in usage metering).

#### Technical notes

Reuse OPR-017 sandbox job machinery and OPR-018 metering. Headless browser capture inside the sandbox must run with the same security posture (no secrets, restricted egress). Store diff images in R2 with expiry. Be explicit in the UI about render-fidelity limits between canvas and real browser output.

#### Dependencies

OPR-017, OPR-018, OPR-027, OPR-028.

#### Out of scope

- Hosting long-lived public preview environments per branch (post-v1).
- A/B testing or analytics on previews.

---

<a id="milestone-5"></a>

## v0.6 — Collaboration & cloud

Make Operotter a multi-user product: realtime multiplayer, comments, share links, workspace RBAC and audit, and cloud project storage with backups.

| Key | Title | Type | Priority | GitHub |
| --- | --- | --- | --- | --- |
| `OPR-031` | [Realtime multiplayer and presence via Durable Objects + Yjs](#opr-031) | `feature` | `P0` | [#31](https://github.com/yasharkamaster/Operotter.design/issues/31) (open) |
| `OPR-032` | [Comments, mentions, review mode, and notifications](#opr-032) | `feature` | `P1` | [#32](https://github.com/yasharkamaster/Operotter.design/issues/32) (open) |
| `OPR-033` | [Share links, roles, and guest access](#opr-033) | `feature` | `P1` | [#33](https://github.com/yasharkamaster/Operotter.design/issues/33) (open) |
| `OPR-034` | [Workspace tenancy, RBAC, and audit log](#opr-034) | `feature` | `P0` | [#34](https://github.com/yasharkamaster/Operotter.design/issues/34) (open) |
| `OPR-035` | [Cloud project storage, asset pipeline in R2, and backups with restore drills](#opr-035) | `feature` | `P0` | [#35](https://github.com/yasharkamaster/Operotter.design/issues/35) (open) |

<a id="opr-031"></a>

### OPR-031 · Realtime multiplayer and presence via Durable Objects + Yjs

`type:feature` `area:collab` `area:cloud` `priority:P0`

**GitHub:** [#31](https://github.com/yasharkamaster/Operotter.design/issues/31) · state: `open`

<!-- operotter-issue:OPR-031 -->

#### Context

The prototype shows a fake presence cursor. Once documents are CRDTs (OPR-002), realtime collaboration becomes a transport problem: a per-project Durable Object room that relays Yjs updates, manages awareness/presence, persists updates, and supports offline reconnection.

#### Scope

- [ ] `ProjectRoom` Durable Object with y-websocket-compatible protocol: auth on upgrade, workspace/project authorization, update size/rate limits, persistence of updates (SQLite-backed DO storage, batched), sequence acknowledgment.
- [ ] Awareness relay: cursors, selections, user colors, typing indicators; ephemeral, cleared on disconnect.
- [ ] Client sync engine: connect/disconnect, offline queue replay, reconnect backoff, sync status states ("Syncing…", "Saved", "Offline"), no local update loss on conflict.
- [ ] Invite/membership gate: only authorized members can connect; read-only role connections receive updates but cannot write.
- [ ] Snapshot coordination: periodic compaction and on-demand named snapshots to R2 with metadata in D1 (together with OPR-035).
- [ ] Load/latency test: three clients editing concurrently plus reconnect/offline merge scenario; record results.

#### Acceptance criteria

- [ ] Three clients editing the same document concurrently converge with no lost updates; presence appears and clears correctly.
- [ ] A client that edits offline merges on reconnect without discarding either side’s work, and sync status is accurate throughout.
- [ ] Unauthorized users cannot open a room socket or read updates; read-only members cannot mutate the document.
- [ ] Oversized or malformed updates are rejected without crashing the room; room state reloads correctly after DO restart.
- [ ] Sync latency and memory at the agreed node count are documented against budgets.

#### Technical notes

Load the `durable-objects` skill before coding. Use hibernatable WebSockets for idle rooms per `docs/ARCHITECTURE.md` §5. Auth via short-lived room token minted by the API, checked on WebSocket upgrade. Awareness data is never persisted as document content. Local-first remains the rule: cloud sync never blocks local editing.

#### Dependencies

OPR-002, OPR-010 (DO/Worker infrastructure), OPR-034 (auth/RBAC for membership checks); OPR-035 for sharing cloud storage.

#### Out of scope

- Real-time co-editing of source code files.
- Voice/video or screen sharing.
- Peer-to-peer transport without a server.

<a id="opr-032"></a>

### OPR-032 · Comments, mentions, review mode, and notifications

`type:feature` `area:collab` `priority:P1`

**GitHub:** [#32](https://github.com/yasharkamaster/Operotter.design/issues/32) · state: `open`

<!-- operotter-issue:OPR-032 -->

#### Context

Review is a core design-team loop. Agent review comments (OPR-015) established anchored comment data; this issue adds human threads, mentions, a review mode that filters unresolved feedback, and email/in-app notifications.

#### Scope

- [ ] Comment threads anchored to nodes/pages/zones with replies, resolve/reopen, emoji/reaction optional, and author/role metadata; anchoring robust to edits (documented behavior when anchored node is deleted).
- [ ] Mentions (`@member`) with autocomplete and mention notifications; assignment to members optional.
- [ ] Review mode: filter pins/list by unresolved, severity, author, or agent/human; keyboard navigation between comments.
- [ ] Notification delivery: in-app inbox + email through Cloudflare Email Service (transactional templates, user preferences, unsubscribe), respecting workspace permissions — never include document content beyond a minimal summary.
- [ ] Realtime updates for comments via the `ProjectRoom` DO; offline comment creation queues.
- [ ] Persistence and tests for threads, mentions, permissions, and notification dedupe.

#### Acceptance criteria

- [ ] Comments and replies sync live between clients, persist in the document, and survive reload and undo rules documented for comment ops.
- [ ] Mentions notify only users with access to the project, once per mention, with working unsubscribe/preferences.
- [ ] Review mode filters and navigates comments accurately across breakpoints/pages.
- [ ] Deleting an anchored node marks its thread orphaned rather than silently deleting feedback.
- [ ] Email delivery is verified in a test/staging configuration with domain authentication notes.

#### Technical notes

Load the `cloudflare-email-service` skill before implementing email. Comment ops use the document patch/command pipeline so agent and human comments share storage and undo semantics. Rate-limit comment creation and emails. Avoid sending email bodies containing sensitive design content by default; link to the project instead.

#### Dependencies

OPR-015 (comment model/heuristics), OPR-031 (realtime transport), OPR-034 (membership), OPR-035 (cloud projects). Email domain setup is a prerequisite for delivery tests.

#### Out of scope

- Slack/Teams integrations (post-v1 unless trivial via webhooks).
- Full approval workflows with regulated sign-off.

<a id="opr-033"></a>

### OPR-033 · Share links, roles, and guest access

`type:feature` `area:collab` `area:security` `priority:P1`

**GitHub:** [#33](https://github.com/yasharkamaster/Operotter.design/issues/33) · state: `open`

<!-- operotter-issue:OPR-033 -->

#### Context

The prototype has a Share modal that copies a link (where supported) but there is no sharing backend. Teams need to share a project read-only or for commenting with external guests, safely and revocably, with abuse protection on public surfaces.

#### Scope

- [ ] Share-link creation/revocation with high-entropy tokens stored hashed; options: view-only or comment, expiry, optional passcode, optional domain/email restriction.
- [ ] Guest access flow: unauthenticated or minimally authenticated visitors can view an interactive read-only canvas (and comment if allowed) without seeing other workspace data.
- [ ] Abuse protection: rate limits, Turnstile on public/guest actions (sign-in for commenting, passcode attempts, comment submission where applicable) with server-side Siteverify.
- [ ] Access audit events for link create/revoke/view/comment actions; owner visibility of active links.
- [ ] Role enforcement on every shared-project API and room socket; immediate revocation.
- [ ] Replace the prototype Share modal’s fake behavior with real link issuance and state.

#### Acceptance criteria

- [ ] A viewer link opens a read-only project; a comment link allows commenting without edit rights; revoked or expired links fail immediately.
- [ ] Share tokens are never stored in plaintext and cannot be enumerated (tests + rate-limit checks).
- [ ] Turnstile-protected guest actions validate tokens server-side with action/hostname checks; invalid tokens are rejected.
- [ ] Guests cannot access workspace metadata, other projects, or agent run endpoints beyond what the link permits.
- [ ] Share modal shows real state (active/expired/revoked, last viewed) and errors are accurate.

#### Technical notes

Load the `turnstile-spin` skill before implementing Turnstile. Tokens: 256-bit random, hashed at rest, constant-time compare not needed for random hashes but use parameterized lookups. Public share page should run with restrictive CSP and no third-party scripts beyond what is essential. Comment-only guests are represented as scoped principals in RBAC checks.

#### Dependencies

OPR-031, OPR-034, OPR-035, OPR-032 (for comment-enabled links).

#### Out of scope

- Public marketplace/gallery of shared designs.
- Custom domains for share pages (post-v1).

<a id="opr-034"></a>

### OPR-034 · Workspace tenancy, RBAC, and audit log

`type:feature` `area:collab` `area:security` `area:cloud` `priority:P0`

**GitHub:** [#34](https://github.com/yasharkamaster/Operotter.design/issues/34) · state: `open`

<!-- operotter-issue:OPR-034 -->

#### Context

Cloud projects, GitHub bindings, and agent runs need a clear tenant boundary and role model. Without server-side authorization on every query, one IDOR or missing check exposes another customer’s work.

#### Scope

- [ ] Data model and migrations: users, workspaces, memberships, projects, invitations; workspace-scoped queries everywhere.
- [ ] Roles and permission matrix (Owner, Admin, Editor, Commenter, Viewer at minimum) covering project read/write, agent runs, GitHub binding/delivery, members, billing, share links.
- [ ] Auth session flow (sign-in, session cookies HttpOnly/Secure/SameSite, CSRF protection for state-changing requests, session revocation) using the chosen identity method — decide and record method in an ADR.
- [ ] Invitations via Cloudflare Email Service with expiring single-use tokens; accepting joins the workspace with the invited role.
- [ ] Authorization middleware/policy module with deny-by-default, plus an integration test matrix covering every role × action pair and cross-workspace access attempts.
- [ ] Append-only audit log for membership, role, project, binding, delivery, share-link, and billing-relevant changes (who, what, when, correlation ID).

#### Acceptance criteria

- [ ] Every API route and room socket enforces workspace scoping; the cross-tenant test suite passes.
- [ ] Role × action permission matrix is implemented and tested; role changes take effect on the next request.
- [ ] Session cookies are HttpOnly/Secure/SameSite, CSRF-protected, and revocable; sign-out invalidates sessions.
- [ ] Invitation emails are single-use, expire, and cannot escalate role beyond inviter permissions.
- [ ] Audit log entries are queryable by workspace admins and contain no secrets or document content.

#### Technical notes

Load the `cloudflare-email-service` and `workers-best-practices` skills. Choose an auth approach explicitly (for example GitHub OAuth for identity + own session layer, or email magic links); record the ADR. Do not roll bespoke password storage. Opaque IDs (ULID/UUID) plus server-side ownership checks. Rate-limit auth endpoints.

#### Dependencies

Foundational — should start early in v0.6 alongside OPR-031/OPR-035. OPR-025 (GitHub App) may supply identity linking.

#### Out of scope

- Enterprise SSO/SAML/SCIM (post-v1).
- Granular per-node permissions.

<a id="opr-035"></a>

### OPR-035 · Cloud project storage, asset pipeline in R2, and backups with restore drills

`type:feature` `area:cloud` `area:collab` `priority:P0`

**GitHub:** [#35](https://github.com/yasharkamaster/Operotter.design/issues/35) · state: `open`

<!-- operotter-issue:OPR-035 -->

#### Context

Cloud projects need durable storage beyond the realtime room: metadata in D1, blobs/assets/snapshots/artifacts in R2, a safe asset upload pipeline, and tested backups so a bad deploy or deletion does not lose customer work.

#### Scope

- [ ] D1 schema for projects, snapshots metadata, assets metadata, and workspace storage usage; R2 buckets/prefixes per environment with lifecycle rules.
- [ ] Project snapshot service: compacted document snapshots on schedule and on demand, hashed and addressable, listed in project history; restore to a new or existing project.
- [ ] Asset pipeline: upload via signed URL or API, MIME/magic-byte validation, size limits, SVG sanitization, content-hash keys, signed read URLs with expiry; variant/thumbnail generation where feasible.
- [ ] Client sync integration: snapshot acknowledgment, offline/reconnect behavior with `ProjectRoom`, and project list/dashboard backed by real API.
- [ ] Backups and restore: documented RPO/RTO, D1 recovery procedure, R2 versioning/lifecycle, and a restore drill test restoring a deleted project and asset.
- [ ] Storage quotas per workspace wired to entitlements (usage tracking; plan enforcement via OPR-018/OPR-038).

#### Acceptance criteria

- [ ] A cloud project persists documents, snapshots, and assets across room restarts and can be restored from snapshot to a new project with identical document hash and working asset links.
- [ ] Malicious uploads (script SVG, oversize file, mismatched MIME, path traversal filename) are rejected; stored keys are hashed, not user-controlled paths.
- [ ] Signed URLs expire and unauthorized users cannot fetch assets.
- [ ] The restore drill is automated or scripted and documented; results are linked from this issue before the milestone exits.
- [ ] Storage usage per workspace is tracked and visible to admins.

#### Technical notes

Load the `workers-best-practices` skill. Never store large blobs in D1. Use `crypto.subtle` hashing/signing per Cloudflare guidance. R2 lifecycle rules expire temporary delivery/preview artifacts. Document backup cadence and retention in `docs/ARCHITECTURE.md` §9.3/§10.3. Deleting user data must be confirmed and follow the retention policy.

#### Dependencies

OPR-002, OPR-006 (snapshots/hashing), OPR-031 (room snapshot coordination), OPR-034 (tenancy for quotas/ownership).

#### Out of scope

- Multi-region active-active replication.
- Bring-your-own-bucket storage for customers.

---

<a id="milestone-6"></a>

## v1.0 — Launch readiness

Harden, package, document, and launch: desktop packaging and auto-update, security hardening, billing, accessibility, observability, Figma import/export, and launch docs.

| Key | Title | Type | Priority | GitHub |
| --- | --- | --- | --- | --- |
| `OPR-036` | [Tauri packaging, auto-update, deep links, and offline queue](#opr-036) | `feature` | `P0` | [#36](https://github.com/yasharkamaster/Operotter.design/issues/36) (open) |
| `OPR-037` | [Security hardening: secrets vault, CSP, SSRF, sandboxing, threat model, and license scan](#opr-037) | `security` | `P0` | [#37](https://github.com/yasharkamaster/Operotter.design/issues/37) (open) |
| `OPR-038` | [Billing, plans, entitlements, and Pro upgrade](#opr-038) | `feature` | `P0` | [#38](https://github.com/yasharkamaster/Operotter.design/issues/38) (open) |
| `OPR-039` | [Accessibility audit and full keyboard model](#opr-039) | `chore` | `P0` | [#39](https://github.com/yasharkamaster/Operotter.design/issues/39) (open) |
| `OPR-040` | [Observability, SLOs, error reporting, analytics, and feature flags](#opr-040) | `chore` | `P1` | [#40](https://github.com/yasharkamaster/Operotter.design/issues/40) (open) |
| `OPR-041` | [Figma import and export fidelity](#opr-041) | `feature` | `P1` | [#41](https://github.com/yasharkamaster/Operotter.design/issues/41) (open) |
| `OPR-042` | [Launch website, onboarding, demo project, user docs, and project license decision](#opr-042) | `docs` | `P0` | [#42](https://github.com/yasharkamaster/Operotter.design/issues/42) (open) |

<a id="opr-036"></a>

### OPR-036 · Tauri packaging, auto-update, deep links, and offline queue

`type:feature` `area:desktop` `priority:P0`

**GitHub:** [#36](https://github.com/yasharkamaster/Operotter.design/issues/36) · state: `open`

<!-- operotter-issue:OPR-036 -->

#### Context

`src-tauri/` is a debug shell with basic bundle metadata; there are no signed releases, updater, deep links, or offline sync queue. A desktop product must install cleanly, update safely, open project/auth links, and keep working offline.

#### Scope

- [ ] Release builds for supported desktop platforms (document target OS/architectures) with code signing/notarization as required per platform.
- [ ] Auto-updater with signed update manifest, staged rollout, background download, and rollback to previous version on failure; document the process.
- [ ] Deep links / protocol handler for project, share, and auth callbacks with allowlisted route parsing.
- [ ] Offline queue: offline edits and queued agent/share actions sync when connectivity returns; clear offline indicator and conflict-safe replay.
- [ ] Tauri capabilities/permissions minimized to what features need; CSP locked down for the desktop webview.
- [ ] Local project file association (`.operotter`) and recent-projects list; crash reporting hookup with explicit consent per OPR-040.
- [ ] Release notes and versioning workflow tied to `CHANGELOG.md`.

#### Acceptance criteria

- [ ] Signed installers build from CI on the supported platforms and pass an install → launch → edit → update → rollback test.
- [ ] Malformed or tampered update manifests are rejected; update signatures are verified before install.
- [ ] Deep links open the intended project/auth flow and reject unknown or injected routes.
- [ ] Offline edits queue and sync on reconnect with no data loss in the test scenario.
- [ ] Capability review confirms the webview cannot access arbitrary filesystem paths or shell.

#### Technical notes

Follow Tauri 2 updater/signing documentation and keep signing keys in CI secrets only. Load the `workers-best-practices`/Tauri guidance as relevant; this repo already has `src-tauri/` config. Deep-link route parsing must not trust arbitrary URLs. The desktop client remains local-first; cloud features degrade gracefully.

#### Dependencies

OPR-006 (local persistence), OPR-031/OPR-035 (cloud sync), OPR-037 (CSP/security hardening), OPR-040 (crash reporting consent).

#### Out of scope

- Mobile app stores.
- Linux distro-specific packaging beyond one standard format if not required for launch.

<a id="opr-037"></a>

### OPR-037 · Security hardening: secrets vault, CSP, SSRF, sandboxing, threat model, and license scan

`type:security` `area:security` `priority:P0`

**GitHub:** [#37](https://github.com/yasharkamaster/Operotter.design/issues/37) · state: `open`

<!-- operotter-issue:OPR-037 -->

#### Context

Operotter handles model credentials, GitHub repository access, customer documents, and untrusted repo/model output. This issue is the release-blocking security workstream that verifies the trust boundaries in `docs/ARCHITECTURE.md` §9 before public launch.

#### Scope

- [ ] Externalize and audit the secrets vault (provider keys, GitHub App key, webhook secrets, signing keys) with rotation/revocation procedures and access logging.
- [ ] Strict CSP for web/desktop plus security headers (HSTS, frame-ancestors, referrer policy, permissions policy); dependency and supply-chain review (lockfiles, pinned CI actions, `npm audit`, SBOM artifact).
- [ ] SSRF validation review across all user-supplied URLs (provider base URLs, preview/share fetches, webhooks) with tests for loopback/private/link-local/redirect attacks.
- [ ] Sandbox hardening review: egress restrictions, no secrets in env, resource/time limits, artifact sanitization; document residual risks.
- [ ] Threat model review and penetration-test style suite: prompt injection via repo/attachments, secret exfiltration, IDOR/cross-tenant, share-link abuse, XSS in rendered content/SVG, CSRF, file upload attacks.
- [ ] License scan of application and vendored dependencies/skills (including `third_party/licenses/`) with third-party notices complete.
- [ ] Incident response runbooks (leaked credential rotation, GitHub App compromise, sandbox escape suspicion, data deletion request) and a security contact/disclosure policy aligned with `SECURITY.md`.

#### Acceptance criteria

- [ ] All P0/P1 findings from the review and test suite are closed or explicitly accepted with owner and rationale before launch.
- [ ] Security headers/CSP pass an automated scan in preview/production; no inline script exemptions are added without ADR.
- [ ] SSRF and upload attack test suites are in CI and passing.
- [ ] Secret scanning and dependency/license checks run in CI and fail closed.
- [ ] Runbooks and disclosure process are published in `docs/` and linked from `SECURITY.md`.

#### Technical notes

Load the `workers-best-practices`, `cloudflare-one`, and `turnstile-spin` skills as relevant. Treat model and repo output as untrusted data everywhere (no permission expansion). Use least-privilege bindings in `wrangler.jsonc`. Coordinate with OPR-009, OPR-017, OPR-029, OPR-033, and OPR-034; this issue verifies them end-to-end rather than replacing them.

#### Dependencies

OPR-009, OPR-017, OPR-025, OPR-029, OPR-033, OPR-034, OPR-035, OPR-036.

#### Out of scope

- Third-party formal certifications (SOC 2/ISO 27001) — can follow after launch.
- Bug bounty program launch (recommended post-launch).

<a id="opr-038"></a>

### OPR-038 · Billing, plans, entitlements, and Pro upgrade

`type:feature` `area:growth` `area:cloud` `priority:P0` `needs:decision`

**GitHub:** [#38](https://github.com/yasharkamaster/Operotter.design/issues/38) · state: `open`

<!-- operotter-issue:OPR-038 -->

#### Context

Usage metering (OPR-018) and workspace quotas (OPR-035) exist, but there is no way to pay, upgrade, or enforce plan features. Billing must be idempotent, tamper-resistant, and degrade safely when payment fails.

#### Scope

- [ ] Plan definitions (Free and Pro at minimum) with entitlement matrix: agent run limits, cloud projects, storage, history retention, preview builds, collaboration seats/features.
- [ ] Billing provider integration decision (ADR) and implementation: checkout, customer portal, subscription state stored on workspace.
- [ ] Entitlement service used by API/run runtime/UI: enforce limits server-side, show remaining usage, and present upgrade prompts in-product.
- [ ] Webhook handling with signature verification, idempotency by event ID, and retry-safe state transitions; only verified payment events grant entitlements.
- [ ] Failed payment/dunning flow: grace state, downgrade to Free limits without deleting user data, clear UI messaging.
- [ ] Test-mode billing flow with test cards and entitlement tests; refund/cancellation behavior documented.

#### Acceptance criteria

- [ ] A workspace can upgrade to Pro in test mode, entitlements increase immediately after verified webhook, and usage limits enforce correctly.
- [ ] Replayed or forged billing webhooks do not grant entitlements; duplicate events are idempotent.
- [ ] Cancellation/failed payment downgrades safely with no data loss and accurate UI messaging.
- [ ] Free workspace limits are enforced server-side with clear upgrade errors.
- [ ] Billing state is visible to workspace owners and recorded in audit events without storing card data.

#### Technical notes

Do not store card data; use provider-hosted checkout/portal. Load the `workers-best-practices` skill. Decide provider as an ADR weighing fees, merchant-of-record vs. payment processor, and required global tax handling. Entitlements must be derived from the stored subscription state, never trusted from the client.

#### Dependencies

OPR-018 (usage), OPR-034 (workspaces/roles), OPR-035 (storage quotas).

#### Out of scope

- Usage-based per-token billing for model calls in v1 (meter first; revisit after launch).
- Enterprise invoicing/contracts workflow.
- Affiliate/referral programs.

<a id="opr-039"></a>

### OPR-039 · Accessibility audit and full keyboard model

`type:chore` `area:canvas` `area:developer-experience` `priority:P0`

**GitHub:** [#39](https://github.com/yasharkamaster/Operotter.design/issues/39) · state: `open`

<!-- operotter-issue:OPR-039 -->

#### Context

The app chrome is mostly semantic, but the canvas is pointer-first and the prototype has no complete keyboard model. A design tool cannot ship without keyboard operability, screen-reader access to core flows, sufficient contrast, and reduced-motion support (including the canvas itself).

#### Scope

- [ ] Automated axe checks across core flows (project open, canvas editing, layer tree, inspector, agent panel, share/PR modals) in CI and smoke tests.
- [ ] Full keyboard model: focus order, skip links, shortcuts for tools/panels/selection/nudge/undo/zoom, roving tabindex or equivalent in layer tree and lists, visible focus styles, escape/cancel consistency, no keyboard traps.
- [ ] Canvas accessibility: node tree exposed through accessible layer tree/list with roles and names; keyboard move/resize alternatives; announcements for selection changes and agent stream updates.
- [ ] Screen-reader pass on at least the primary flows with documented results and fixed issues.
- [ ] Color contrast audit of design tokens/UI chrome; reduced-motion handling across editor UI and motion preview (respecting OS pref).
- [ ] Accessibility statement/limitations documented for users.

#### Acceptance criteria

- [ ] Automated checks report zero critical/serious issues on core flows in CI.
- [ ] Every core flow can be completed by keyboard alone, verified by a documented manual test script.
- [ ] Layer tree and selection expose names/roles/states to assistive technology; agent streaming announcements are polite and non-spammy.
- [ ] Reduced-motion preference disables non-essential animation in the app and preview.
- [ ] Audit report, fixes, and remaining limitations are published in `docs/`.

#### Technical notes

Load the `frontend-design` skill for implementation quality and reuse existing tokens in `src/styles.css`. Do not rely solely on automated tools; manual keyboard/screen-reader passes are required. Avoid `tabindex > 0`; use semantic elements before ARIA. Canvas text editing overlay should be a real accessible input.

#### Dependencies

OPR-014 (agent UI), OPR-022 (motion preview), OPR-033 (share pages), OPR-036 (desktop webview); can start audit earlier and track findings here.

#### Out of scope

- WCAG certification by an external auditor (recommended post-launch).
- Accessibility of user-generated designs (though review heuristics in OPR-015 help).

<a id="opr-040"></a>

### OPR-040 · Observability, SLOs, error reporting, analytics, and feature flags

`type:chore` `area:cloud` `area:developer-experience` `priority:P1`

**GitHub:** [#40](https://github.com/yasharkamaster/Operotter.design/issues/40) · state: `open`

<!-- operotter-issue:OPR-040 -->

#### Context

Before launch, the team needs to know when things break and how well core flows perform, without leaking customer content. This issue adds structured logs, traces, SLOs/alerts, privacy-respecting error reporting and analytics, and kill switches.

#### Scope

- [ ] Structured logging and correlation IDs propagated client → API → DO → sandbox → GitHub; redaction rules for headers, prompts, and content.
- [ ] Distributed tracing spans for API routes, run steps, model calls, sandbox jobs, and GitHub operations; dashboard views for the metrics in `docs/ARCHITECTURE.md` §10.2.
- [ ] SLO definitions and alerting: API availability/p95 latency, run first-token latency and failure rate by provider, queue depth/age, room errors, sync lag, PR success rate.
- [ ] Error reporting in client and workers with consent/notice, source maps upload, grouping, and no document/prompt content in payloads.
- [ ] Privacy-respecting product analytics with an explicit event schema (no design content/PII), retention policy, and opt-out where required.
- [ ] Feature flags/kill switches for agent runs, codegen, PR creation, sandbox, and collaboration, with owners and expiry dates; admin toggle endpoint protected by RBAC.

#### Acceptance criteria

- [ ] An injected failing request produces a correlated log/trace visible in the dashboard with a support-usable correlation ID and no secret/content leakage.
- [ ] Each defined SLO has a dashboard and an alert with a tested notification path.
- [ ] Error reports exclude document content, prompts, and credentials (verified by inspecting payloads in tests).
- [ ] Analytics events match the documented schema; opting out stops collection.
- [ ] Kill switches disable their respective features within one config propagation window and are covered by smoke/manual checks.

#### Technical notes

Use Cloudflare Workers observability/logpush/tail where applicable plus a chosen error/analytics provider; keep vendor choice swappable. Sampling should not hide all errors. Alerts need owners — do not create alert noise without runbook links. Load the `workers-profiling` skill if investigating CPU/memory issues with deployment evidence.

#### Dependencies

OPR-010, OPR-031, OPR-035, OPR-036 (client reporting); coordinate with OPR-037 for privacy.

#### Out of scope

- Building a full customer-facing analytics product.
- On-call rotation tooling or status page vendor selection if not needed for launch.

<a id="opr-041"></a>

### OPR-041 · Figma import and export fidelity

`type:feature` `area:canvas` `area:design-system` `priority:P1` `needs:decision`

**GitHub:** [#41](https://github.com/yasharkamaster/Operotter.design/issues/41) · state: `open`

<!-- operotter-issue:OPR-041 -->

#### Context

Teams evaluating Operotter usually have existing Figma files. Import is an adoption lever; export is an escape hatch that builds trust. This issue delivers a measured, honest import/export rather than an overpromised "one-click migration".

#### Scope

- [ ] Choose and record the import path (Figma REST API file import with user token, plugin export JSON, or file paste) in an ADR considering terms of service and rate limits.
- [ ] Import mapping: pages, frames, auto-layout basics, shapes, text styles, fills/strokes/effects subset, components/instances (basic), variables/tokens (where accessible), images.
- [ ] Fidelity report: imported counts, approximations, unsupported features, and linked warnings per node — shown to the user, never hidden.
- [ ] Export: canvas → Figma-compatible structure via the chosen supported path with documented subset, preserving frames, text, components, and token-bound colors where feasible.
- [ ] Round-trip tests with a public/synthetic Figma fixture and snapshot comparisons for supported features.
- [ ] Documentation of supported matrix and known limitations.

#### Acceptance criteria

- [ ] A representative Figma file imports with frames, text, components, and tokens mapped; unsupported items appear in the fidelity report.
- [ ] Import is idempotent and safe on large files (size/time limits with progress and cancel).
- [ ] Export round-trips supported structures with measured fidelity documented in tests.
- [ ] Access tokens are never stored in logs or client responses and can be used once-off for import without workspace-wide storage.
- [ ] Fidelity matrix and limitations are documented in `docs/`.

#### Technical notes

Load the `reverse-engineer-anything` skill only if analyzing exported formats/plugin payloads from evidence is required; otherwise follow public schema documentation. Import maps into the OPR-002 document via validated commands so it is undoable as one operation. Be conservative with auto-layout mapping and flag approximations.

#### Dependencies

OPR-019, OPR-020, OPR-022, OPR-024; benefits from OPR-005 tools complete.

#### Out of scope

- Live bidirectional sync with Figma files.
- Figma plugin publishing or Slides/Figma Make content.
- Adobe XD/Sketch/Illustrator import.

<a id="opr-042"></a>

### OPR-042 · Launch website, onboarding, demo project, user docs, and project license decision

`type:docs` `area:growth` `area:docs` `priority:P0` `needs:decision` `good first issue`

**GitHub:** [#42](https://github.com/yasharkamaster/Operotter.design/issues/42) · state: `open`

<!-- operotter-issue:OPR-042 -->

#### Context

The repository has no project license yet, the README is developer-focused, and there is no onboarding or user documentation. Launch needs a truthful public surface that clearly distinguishes shipped features from planned/simulated behavior, plus a license decision for the project.

#### Scope

- [ ] Decide and add the project license (for example MIT, Apache-2.0, or AGPL-3.0 — requires owner decision; record rationale in README/`docs/`). Verify compatibility with all third-party skill licenses in `third_party/licenses/` and `THIRD_PARTY_NOTICES.md`.
- [ ] Launch/waitlist page (within this repo or a documented sub-site) with accurate product story, real screenshots from current builds, and clearly labelled roadmap; waitlist form protected by Turnstile and Cloudflare Email Service confirmation if hosted.
- [ ] First-run onboarding: create/open project, connect a model provider, try the agent, connect GitHub (when available) — with honest empty/disabled states where a feature is not yet available in the build.
- [ ] Demo project fixture that showcases canvas, tokens, components, motion, and a sample agent run result; linked from onboarding and docs.
- [ ] User docs: getting started, canvas shortcuts, agent runs and approvals, GitHub delivery, share links, billing/plans, FAQ, troubleshooting, accessibility statement link.
- [ ] README refresh: current status matrix (real vs. simulated vs. planned), repo map, quick start, links to PRD/roadmap/issues.

#### Acceptance criteria

- [ ] A license file exists at repository root and is referenced by README and `package.json`; third-party notices remain accurate. (Until this lands, the repo is public without a license.)
- [ ] Launch page claims match shipped functionality with no simulated feature presented as production.
- [ ] A new user can complete onboarding with a demo project and understand exactly which steps are available in their build.
- [ ] User docs cover all shipped flows and are linked from the app/README; broken-link check passes.
- [ ] Demo project opens cleanly and exercises the listed features without console errors.

#### Technical notes

Keep launch content in-repo unless a separate site is explicitly chosen. Screenshots must be captured from the current build (update `docs/assets/`). If the site collects emails, load the `turnstile-spin` and `cloudflare-email-service` skills and follow OPR-037 privacy rules. Never present simulated agent runs as production behavior in copy.

#### Dependencies

Launches alongside OPR-036 – OPR-041; copy must reflect what actually shipped.

#### Out of scope

- Paid advertising campaigns or SEO content program.
- Multi-language localization (post-v1).
- Choosing a license on the owner’s behalf without explicit approval.

---

Generated by `scripts/issues.mjs` from `.github/issues/`.
