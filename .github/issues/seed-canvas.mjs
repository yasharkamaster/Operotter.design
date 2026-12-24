// Seed issues for milestone v0.2 — Canvas core.
// Schema: key, title, milestone, labels, context, scope[], acceptance[],
//         technical (markdown string), dependencies (string), outOfScope[].

export default [
  {
    key: 'OPR-001',
    title: 'Infinite canvas viewport: pan, zoom, fit, and minimap',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P0', 'needs:decision'],
    context:
      'The v0.1.0 canvas only scales a static stage between four zoom presets. A real editor needs an unbounded, cursor-anchored viewport with smooth pan and zoom, fit-to-content, and an optional minimap. This issue also resolves the renderer decision (ADR-003) with a time-boxed spike.',
    scope: [
      'Time-boxed renderer spike comparing custom Canvas2D/WebGL against an open-source engine at 1,000 and 10,000 nodes; record frame time, memory, bundle size, and overlay effort in ADR-003.',
      'Viewport model with screen, page, and node coordinate spaces and pure transform helpers with unit tests.',
      'Cursor-anchored zoom on wheel/pinch, zoom presets and keyboard shortcuts, space-drag and middle-drag panning, momentum optional.',
      'Fit-to-content and zoom-to-selection commands.',
      'Minimap component showing page bounds and viewport rectangle; can be toggled.',
      'Persist per-user viewport state (zoom, pan, active page) separately from the document.',
      'Replace the static zoom presets in `src/App.tsx` / `src/components/CanvasStage.tsx` with the real viewport.',
    ],
    acceptance: [
      'Wheel zoom keeps the point under the cursor fixed within 1 px at any zoom level.',
      'Pan and zoom run at 60 fps p95 on the OPR-008 benchmark scene and remain responsive with 1,000 nodes.',
      'Fit-to-content frames the page bounds with padding; zoom-to-selection frames the selected nodes.',
      'Viewport state survives reload and does not dirty the document or appear in undo history.',
      'Smoke checks cover pan, zoom, fit, minimap toggle, and keyboard shortcuts.',
    ],
    technical:
      'Keep viewport state in an editor store, never in the Y.Doc. Clamp zoom to a configurable range (default 0.02–64). Put all pointer math behind `screenToPage` / `pageToScreen` / `pageToNode` helpers. The renderer choice must be recorded in `docs/ARCHITECTURE.md` ADR-003 before implementation proceeds; if an existing engine is chosen, note its license in `THIRD_PARTY_NOTICES.md` and `third_party/licenses/`.',
    dependencies: 'None. Recommended first issue for the milestone; informs OPR-004 and OPR-008.',
    outOfScope: [
      '3D camera or perspective transforms.',
      'Infinite background procedural rendering beyond a simple grid/dot pattern.',
      'Multi-window or split canvas views.',
    ],
  },
  {
    key: 'OPR-002',
    title: 'Project document schema v1 with Yjs binding and migrations',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P0', 'needs:decision'],
    context:
      'All editable data in the prototype is static in `src/data.ts`. Before any tool, agent patch, codegen, or collaboration work can be real, there must be one validated document model and a CRDT binding that converges offline and across peers.',
    scope: [
      'Define TypeScript types and runtime validators (for example zod or valibot) for schema v1: `meta`, `pages`, `nodes`, `order`, `components`, `tokenSets`, `assets`, `bindings`, `comments`, `motion`.',
      'Create the Y.Doc layout documented in `docs/ARCHITECTURE.md` §4.2 and a `packages/document` (or `src/document`) module boundary with a small public API.',
      'Implement command functions with invariant validation and scoped transaction origins (user, agent, system, migration).',
      'Implement deterministic snapshot encode/decode, document hash (for staleness checks), and forward-only migration runner.',
      'Add fixtures: empty project, small dashboard, 1,000-node stress document, newer-schema document.',
      'Prove convergence with a two-peer randomized edit test (at least 1,000 operations) and an undo-origin isolation test.',
    ],
    acceptance: [
      'Opening a project validates the schema and fails with a readable, non-destructive error on corrupt input.',
      'A newer `schemaVersion` opens read-only with an upgrade message; it is never rewritten.',
      'Two peers applying randomized concurrent edits converge to identical document hashes.',
      '`Y.UndoManager` undoes only the tracked origin; agent-origin transactions are not silently folded into user undo.',
      'Unit tests cover validators, migrations, snapshot round-trip, and hash stability.',
    ],
    technical:
      'Yjs is proposed in ADR-002; confirm during implementation that memory and latency fit the OPR-001/OPR-008 budgets. Store schema version in `meta`. Keep plain-JSON conversion (for codegen and export) as a pure function separate from the Yjs layer. Do not put React state or DOM references inside the document.',
    dependencies: 'None. Blocks OPR-003, OPR-004, OPR-006, OPR-012, and OPR-031.',
    outOfScope: [
      'Backend persistence or realtime transport (local IndexedDB/file storage only for this milestone).',
      'Design token semantics (OPR-019) and component instances (OPR-020) beyond the initial container shape.',
    ],
  },
  {
    key: 'OPR-003',
    title: 'Scene graph, selection model, and layer tree synced to the document',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P0'],
    context:
      'The layer tree in `src/components/LeftSidebar.tsx` renders static data from `src/data.ts`, and `App.tsx` owns selection for both the tree and a hand-built JSX preview. Editors with a real document need a scene graph, a selection model that works across pages, and a layer tree that reflects the document live.',
    scope: [
      'Build the scene graph pass over document nodes: parent/child resolution from `order`, z-order, visibility/lock flags, bounds, and pure layout output.',
      'Implement selection model: single, multi (additive/toggle), marquee-ready set operations, page-scoped selection, Escape to clear, select-all/children/parent shortcuts.',
      'Wire the layer tree to document data: expand/collapse, rename, visibility/lock toggles, drag reorder, and selection highlight from the scene graph.',
      'Replace static layer data and selection ownership in `App.tsx` with an editor store + document commands.',
      'Represent the v0.1.0 dashboard preview content as real nodes in a fixture/seeded document so the default project still looks right.',
    ],
    acceptance: [
      'Selecting a node in the canvas or the layer tree highlights it in both; multi-select stays consistent.',
      'Renaming, hiding, locking, or reordering a layer persists through save/reload and is undoable.',
      'A node added or removed by a document command appears or disappears in the canvas and layer tree without manual refresh.',
      'The default project renders from document nodes, not hard-coded JSX preview markup.',
      'Selection is not stored in the document and does not sync undo history.',
    ],
    technical:
      'Selection belongs to the editor store. Layer tree virtualization is only required if the OPR-008 benchmark shows a need above 1,000 rows. Keep recursive tree rendering and add stable keys per node ID; avoid index-based keys. Do not let `App.tsx` become the document owner — introduce stores under a clear `editor` boundary.',
    dependencies: 'OPR-002 (document), OPR-001 (viewport coordinate helpers).',
    outOfScope: [
      'Component instances and variant trees (OPR-020).',
      'Realtime remote selections (OPR-031).',
    ],
  },
  {
    key: 'OPR-004',
    title: 'Direct manipulation: drag, resize, rotate, snap, align, and distribute',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P0'],
    context:
      'The prototype only selects a layer and shows a static outline. Users expect to drag, resize, rotate, nudge, snap, and align objects directly on the canvas with predictable math and undoable results.',
    scope: [
      'Selection overlay with resize handles (8-point plus corner rotation), hover outline, and multi-selection bounding box.',
      'Pointer state machine for idle, dragging, resizing, rotating, and marquee selection, with Escape to cancel.',
      'Modifier behavior: Shift for axis/constrain, Alt for duplicate/from-center, arrow-key nudge, Shift+arrow for larger step.',
      'Smart snapping to sibling edges/centers, page guides, grid, and spacing guides, with visual snap lines and a configurable threshold.',
      'Align (left, center, right, top, middle, bottom) and distribute (horizontal, vertical) commands in a context/toolbar menu.',
      'Commit drag previews through one document transaction on pointer-up; throttle/avoid CRDT writes during active drag.',
    ],
    acceptance: [
      'Dragging and resizing selected nodes updates the document, stays accurate under any zoom/pan, and is undoable as one step.',
      'Snap lines appear when an edge or center is within the threshold and disappear on release; holding a modifier can bypass snapping.',
      'Multi-select marquee and additive selection work with the layer tree selection model.',
      'Rotated nodes transform correctly (no drift after repeated rotate/resize under zoom).',
      'Interaction frame time stays within the OPR-008 budget on a 1,000-node scene.',
    ],
    technical:
      'All geometry and snapping calculations should be pure functions in the canvas engine with unit tests. Do not persist transient drag deltas in the document. Locked layers reject transforms with a visible cue. Preserve aspect ratio when Shift-resizing images.',
    dependencies: 'OPR-001 (viewport), OPR-002 (document), OPR-003 (selection and scene graph).',
    outOfScope: [
      'Auto-layout reflow during drag (OPR-007 covers constraints).',
      'Vector point editing (OPR-024).',
    ],
  },
  {
    key: 'OPR-005',
    title: 'Core authoring tools: frame, shape, pen, text, and code/embed',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P1'],
    context:
      'The prototype tool dock switches a highlight and shows a hint, but no tool creates content. This issue implements the five basic authoring tools so a user can build a real page from scratch without agents.',
    scope: [
      'Frame tool: draw containers, optional preset sizes (screen/breakpoint widths), nesting frames, and frame naming.',
      'Shape tool: rectangle, ellipse, line, polygon basics with fills, strokes, radius, and opacity.',
      'Pen tool: click-to-add points, drag for bezier handles, close path, finish with Enter/Escape, edit-mode stub documented for OPR-024.',
      'Text tool: click/drag text boxes, inline DOM editing overlay with IME support, font family/size/weight/line-height controls in the inspector.',
      'Code/embed node: insert a code-bound node placeholder with a language selector and a safe read-only rendered preview (no arbitrary HTML execution in v0.2).',
      'Tool switching via the existing V/F/R/P/T/C shortcuts with guard rules from the input state machine.',
    ],
    acceptance: [
      'Each tool creates valid document nodes, selects the new node, and is undoable/redoable.',
      'Shapes and frames render at all zoom levels and round-trip through save/reload.',
      'Text editing supports typing, selection, paste, and Escape-to-commit; inline editor position tracks the node.',
      'Pen paths render, can be selected/transformed, and have a deterministic JSON representation.',
      'Code/embed nodes never execute untrusted scripts in the editor and display a clear placeholder when no code is bound.',
      'Smoke checks create one node with each tool and verify layer tree updates.',
    ],
    technical:
      'Text input must be a DOM overlay for IME and accessibility, not raw key capture on canvas. A shape is a node type with shared style properties; keep type-specific data in a discriminated `data` object validated by the OPR-002 schema. Expand `src-tauri`/CSP notes if text or embeds introduce any external resource loading (they should not in v0.2).',
    dependencies: 'OPR-001, OPR-002, OPR-003, OPR-004.',
    outOfScope: [
      'Image/video uploads (part of OPR-035 asset pipeline; a minimal local image import may be added only if needed to demo frames).',
      'Full vector node editing and boolean operations (OPR-024).',
      'Executing user code or third-party embeds.',
    ],
  },
  {
    key: 'OPR-006',
    title: 'Undo/redo history, autosave, and crash recovery',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P0'],
    context:
      'Edits only live in React state and vanish on reload. A design tool must let users undo reliably, autosave continuously, and recover work after a crash or power loss without ever silently discarding changes.',
    scope: [
      'Scoped undo/redo manager: user transactions grouped sensibly (for example one drag = one undo step), redo cleared on new edit, history panel or tooltip labels optional.',
      'Autosave pipeline: debounced local persistence (IndexedDB on web; project directory/SQLite on desktop) with visible "Saving… / Saved / Offline" status.',
      'Append-only local update log with periodic compaction and at least the last N snapshots retained.',
      'Crash recovery flow: on startup, detect an unclean shutdown or corrupt latest state, open the last valid snapshot, offer export of the damaged copy, and show a recovery dialog.',
      'Local project file commands in the Tauri shell where available: open/save-as of `.operotter` project bundle; web falls back to browser storage with an export/import file option.',
      'Document the local persistence format and recovery semantics in `docs/ARCHITECTURE.md`.',
    ],
    acceptance: [
      'Undo/redo works across all v0.2 commands (create, move, resize, style, layer tree, page operations) and restores exact prior document hashes in tests.',
      'Killing the app shortly after an edit and relaunching restores the edit or clearly reports the recovered state.',
      'A deliberately corrupted local file is quarantined and the most recent valid snapshot opens; the app does not crash-loop.',
      'Autosave never blocks typing/interaction and shows accurate save status.',
      'Saved projects reopen with identical rendered output on web and desktop paths available in this repo.',
    ],
    technical:
      'Use Yjs `UndoManager` with tracked origins and a capture timeout. Keep snapshots addressable by document hash so OPR-012 staleness checks and OPR-035 backups can reuse hashing. Desktop local storage follows FR-DESK-04; do not write to arbitrary user paths without a picker/capability grant. None of this replaces cloud backup (OPR-035).',
    dependencies: 'OPR-002 (document schema, hashing, snapshots). Works alongside OPR-003 – OPR-005.',
    outOfScope: [
      'Version history UI with named branches (post-v1).',
      'Cloud sync and multi-device restore (OPR-031, OPR-035).',
    ],
  },
  {
    key: 'OPR-007',
    title: 'Responsive breakpoints and layout constraints',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:feature', 'area:canvas', 'priority:P1'],
    context:
      'Modern product design is responsive by default. The prototype shows static size labels but has no breakpoints or layout rules. Frames need to express how children behave as width changes so canvas edits translate predictably to code (OPR-027).',
    scope: [
      'Frame breakpoint presets (for example mobile 390, tablet 768, desktop 1280) plus custom widths, switchable in the inspector.',
      'Per-node layout constraints for children inside frames: left/right/center/top/bottom stretch, fixed size, and simple stack/grid auto-layout container.',
      'Pure layout pass that computes resolved bounds per breakpoint without mutating stored node transforms from the user-origin baseline.',
      'Inspector controls for constraints/auto-layout with sensible defaults and migration of existing fixture nodes.',
      'Overflow behavior: clip content toggle, scroll simulation flag for previews.',
      'Tests for constraint resolution at multiple widths, including nested frames and rotated children (documented limitations allowed).',
    ],
    acceptance: [
      'Resizing a frame previews child bounds according to constraints/auto-layout for the chosen breakpoint without corrupting canonical positions.',
      'Switching breakpoints updates the canvas and is persisted per frame in the document.',
      'Stack/grid containers handle add/remove/reorder and produce deterministic bounds in unit tests.',
      'Serialized layout properties are stable and documented so OPR-027 can map them to CSS flex/grid.',
      'Constraint edits are undoable and survive save/reload.',
    ],
    technical:
      'Follow CSS flex/grid semantics closely enough to map cleanly to codegen, but keep the v1 feature subset small and documented. Compute layout in a pure pass that the renderer, hit tester, and codegen all consume. Rotated children inside auto-layout containers may be constrained to absolute positioning with a documented note.',
    dependencies: 'OPR-002, OPR-003, OPR-004, OPR-005.',
    outOfScope: [
      'Full CSS layout parity (subgrid, container queries, etc.).',
      'Multi-view synchronized rendering (later preview deployments, OPR-030).',
    ],
  },
  {
    key: 'OPR-008',
    title: 'Canvas performance harness, benchmarks, and CI budget tests',
    milestone: 'v0.2 — Canvas core',
    labels: ['type:chore', 'area:developer-experience', 'priority:P1', 'good first issue'],
    context:
      'Performance claims for canvas work are meaningless without reproducible measurements. This issue adds a benchmark scene generator and budget checks so OPR-001, OPR-004, and later agent/motion work can be evaluated against objective numbers. It also fixes the local Windows dev-watch issue with `.agents/` files.',
    scope: [
      'Deterministic benchmark scene generator (100 / 1,000 / 10,000 nodes) used by tests and a dev-only benchmark route.',
      'Harness measuring cold open, pan/zoom frame times (p50/p95), selection and drag latency, and memory snapshots for a given scene.',
      'Record baseline budgets in `docs/ARCHITECTURE.md` / a checked-in results file: 60 fps p95 at 1,000 nodes, cold open ≤ 4 s at 10,000 nodes, no long tasks > 100 ms during pan.',
      'Add an npm script (for example `bench:canvas`) and a CI workflow that runs on canvas-touching PRs with a >15% regression threshold.',
      'Exclude `.agents/` and generated issue outputs from the Vite watcher to prevent the `EBUSY` crash seen on Windows.',
      'Document how to run benchmarks locally in `CONTRIBUTING.md`.',
    ],
    acceptance: [
      '`npm run bench:canvas` produces a readable summary and a machine-readable JSON result.',
      'Benchmark scene generation is deterministic for a fixed seed.',
      'CI fails on a >15% regression beyond the recorded baseline on the benchmark machine.',
      'Vite dev server no longer crashes when skill files are written.',
      'The harness can be pointed at any document fixture, not only the generated scene.',
    ],
    technical:
      'Reuse the Playwright/Chromium dependency already used by `scripts/smoke.mjs` unless that proves unsuitable. Do not add large benchmark assets to the repository; generate them. CI runner variance is a known risk — record the environment and prefer relative regression checks over absolute thresholds where flaky.',
    dependencies: 'OPR-001 (viewport), OPR-002/OPR-003 (document and scene graph). Can start the benchmark scaffolding in parallel with OPR-001.',
    outOfScope: [
      'Profiling the Cloudflare control plane (later, OPR-040).',
      'Real-user monitoring or production telemetry.',
    ],
  },
];
