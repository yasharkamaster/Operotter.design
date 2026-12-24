// Seed issues for milestone v0.4 — Design systems & motion.

export default [
  {
    key: 'OPR-019',
    title: 'Design token store and token-bound style inspector',
    milestone: 'v0.4 — Design systems & motion',
    labels: ['type:feature', 'area:design-system', 'area:canvas', 'priority:P0'],
    context:
      'The prototype Style panel edits local color, radius, and related values that never reach nodes. Design-system-native editing means tokens are first-class document data, inspector edits bind to tokens by default, and raw values are explicit exceptions.',
    scope: [
      'Token model in the document: token sets (primitive + semantic aliases), token types (color, spacing, radius, typography, shadow, size), descriptions, and deprecation state.',
      'Token store module with lookup, alias resolution (with cycle detection), rename-with-references, and validation.',
      'Style inspector wired to selected nodes: token pickers for fill, stroke, text color, radius, spacing, typography, and effects, with create-token and detach/raw-value affordances.',
      'Binding metadata on node styles (`{ token: id }` vs. raw value) and a pure resolver producing computed styles for renderer and codegen.',
      'Usage census: where a token is used, unused-token list, and safe delete/rename behavior.',
      'Visual indicator for raw (unbound) values and a project-level count to support design-system checks in OPR-012.',
    ],
    acceptance: [
      'Editing a token updates every bound node live on the canvas and survives undo/reload.',
      'Inspector edits bind to tokens by default when a matching token exists; raw values are clearly marked and counted.',
      'Renaming a token preserves all bindings; deleting a token in use requires explicit replacement or detach with confirmation.',
      'Alias chains resolve correctly and cycles are rejected in validators and tests.',
      'The local-only style controls in `AgentPanel.tsx` are removed or wired to the document; no fake style controls remain.',
    ],
    technical:
      'Tokens live in `tokenSets` in the Y.Doc per `docs/ARCHITECTURE.md` §4.2. Resolver must be pure and produce deterministic computed styles for codegen (OPR-027) and import/export (OPR-021). Extend the OPR-002 schema with a migration and fixtures. Do not use CSS variables as the source of truth inside the document — they are an export target.',
    dependencies: 'OPR-002, OPR-003, OPR-005; OPR-012 design-system checks consume token bindings.',
    outOfScope: [
      'Import/export of token formats (OPR-021).',
      'Theme switching previews beyond token sets in the document (can be follow-up).',
    ],
  },
  {
    key: 'OPR-020',
    title: 'Component library: components, instances, variants, and props',
    milestone: 'v0.4 — Design systems & motion',
    labels: ['type:feature', 'area:design-system', 'priority:P0'],
    context:
      'Reusable components are the backbone of a design system and of clean codegen. The prototype shows a static library list. This issue makes components real: main components, instances, variants, and props that stay linked through edits.',
    scope: [
      'Component document model: main components (with an owning page/subtree), instances referencing a component + variant selection + prop values, and text/boolean/instance-swap props.',
      'Create component from selection, insert instance from the library panel, detach instance, and reset overrides.',
      'Variant sets with a simple variant property model and switching UI in the inspector.',
      'Instance rendering that resolves main-component structure, props, and overrides, including nested instances (cycle prevention).',
      'Library sidebar wired to real document components with search and thumbnails generated from node bounds.',
      'Prop editing UI in the inspector with type-appropriate controls; changes update all instances.',
    ],
    acceptance: [
      'Editing a main component updates all instances live, preserving overrides.',
      'Prop and variant changes in instances persist through reload and undo, with no broken references.',
      'Nested instances render correctly; creating a cycle is rejected.',
      'Detaching an instance produces independent nodes; resetting overrides restores the main-component state.',
      'Serialized component/instance data is deterministic and validated by schema tests.',
    ],
    technical:
      'Keep resolution pure (component resolver → scene graph) so renderer, hit testing, context assembly, and codegen share it. Instances store overrides by node path/ID in a documented way; document the stability rule when the main component changes. Consider complexity limits (instance depth, node count) to protect performance budgets.',
    dependencies: 'OPR-002, OPR-003, OPR-005, OPR-019 (tokens in components).',
    outOfScope: [
      'Publishing a public component marketplace.',
      'Code component import from repositories (covered by repo indexing OPR-026 and codegen mapping OPR-027).',
    ],
  },
  {
    key: 'OPR-021',
    title: 'Design system import and export (CSS variables, Tailwind, W3C JSON tokens)',
    milestone: 'v0.4 — Design systems & motion',
    labels: ['type:feature', 'area:design-system', 'priority:P1'],
    context:
      'Teams already have tokens in code. Operotter should import them without lossy renames, export back in formats developers use, and surface conflicts instead of silently overwriting.',
    scope: [
      'Token import: CSS custom properties, Tailwind config/theme, and W3C Design Tokens JSON (with a documented supported subset).',
      'Conflict report and merge UI: new, unchanged, changed, and renamed-candidate tokens; user chooses keep/add/replace per item.',
      'Token export in the same formats with deterministic ordering and naming.',
      'Round-trip tests for representative token files (including aliases, references like `var(--x)`, and typical Tailwind colors/spacing).',
      'Documentation of supported syntax and limitations in `docs/`.',
    ],
    acceptance: [
      'Importing a representative token file creates tokens with correct types and resolved aliases, shown in a conflict report before applying.',
      'Import never silently drops or overwrites existing tokens; applying changes is undoable as one step.',
      'Exported CSS variables and W3C JSON re-import to an equivalent token set (round-trip test).',
      'Unsupported constructs are listed explicitly in the report rather than guessed.',
      'All parsers are pure functions with unit tests.',
    ],
    technical:
      'Parsers run locally; no network required. Reuse the OPR-019 resolver for alias resolution. For Tailwind, parse exported theme config/object formats and document that arbitrary JS configs are not executed. Keep format adapters behind a shared interface for future formats.',
    dependencies: 'OPR-019.',
    outOfScope: [
      'Direct repository push of tokens (happens through codegen/PRs, OPR-027/OPR-028).',
      'Style Dictionary plugin ecosystem or Figma token sync (Figma in OPR-041).',
    ],
  },
  {
    key: 'OPR-022',
    title: 'Motion inspector: timeline, easing, duration, and preview',
    milestone: 'v0.4 — Design systems & motion',
    labels: ['type:feature', 'area:motion', 'priority:P0'],
    context:
      'The prototype shows easing and duration controls with a local preview animation that is not stored on nodes. Real motion needs tracks in the document, a timeline editor, and playback that matches what codegen will emit.',
    scope: [
      'Motion data model in documents: tracks bound to nodes/interactions (load, hover, press, state change), keyframes with properties, easing curves (presets + cubic-bezier), duration, delay, iteration, and trigger.',
      'Motion inspector tab wired to the selected node: add/remove tracks, keyframe timeline with scrubbing, easing editor, duration controls.',
      'Playback engine in the editor preview with correct timing, repeat, and reduced-motion override.',
      'Remove or wire the local-only easing/duration controls in `AgentPanel.tsx` so no fake motion settings remain.',
      'Validation ranges and schema tests; document motion model for OPR-023 and OPR-027.',
    ],
    acceptance: [
      'Motion tracks stored on nodes play in the preview with correct easing/duration, and can be scrubbed on the timeline.',
      'Edits are undoable, survive reload, and render identically after reopening.',
      'Reduced-motion setting in the app disables or simplifies preview motion per track policy.',
      'Invalid tracks (missing keyframes, out-of-range duration) are rejected by validators.',
      'Motion data serializes deterministically for codegen.',
    ],
    technical:
      'Use `requestAnimationFrame` driven by a single clock and pure interpolation functions shared with tests. Keep a clear mapping from tracks to CSS animations/transitions or Web Animations API for OPR-027 — document the supported subset (transform/opacity preferred; layout-animating properties flagged with a warning).',
    dependencies: 'OPR-002, OPR-003, OPR-005, OPR-012 (motion proposal ops).',
    outOfScope: [
      'Video/sequence timelines for multi-screen prototypes.',
      'Physics-based or spring solver UI beyond basic presets if not needed for MVP.',
      'Lottie/After Effects import.',
    ],
  },
  {
    key: 'OPR-023',
    title: 'Agent-driven motion generation and refinement',
    milestone: 'v0.4 — Design systems & motion',
    labels: ['type:feature', 'area:motion', 'area:agents', 'priority:P1'],
    context:
      'Once motion is real document data (OPR-022) and patches are reversible (OPR-012), the Motion Designer role can propose purposeful transitions and micro-interactions that users review like any other patch.',
    scope: [
      'Motion Designer role (or sub-role of Designer) with allowlisted `motion.propose` tool producing motion tracks via the OPR-012 patch protocol.',
      'Prompt flows such as "animate the dashboard cards in on load" with context from selection and motion tokens, variation options, and reduced-motion-aware alternatives.',
      'Patch review cards showing a timeline preview and before/after playback before applying.',
      'Guardrails: no motion on elements where it harms accessibility (for example flashing beyond thresholds), automatic reduced-motion fallback proposal, duration limits.',
      'Deterministic fake-model tests and eval fixtures (OPR-016) for motion proposals.',
    ],
    acceptance: [
      'A request produces valid motion patches, previewed in the timeline, and applied only after approval.',
      'Rejected motion patches leave the document unchanged; approved ones are undoable in one step.',
      'Generated motion includes a reduced-motion fallback or a documented exception approved by checks.',
      'Examples and results are added to the eval suite.',
      'No direct node mutation bypasses the patch engine.',
    ],
    technical:
      'Prompt guidance can live in versioned prompt modules; model output must be motion patch ops only, not free-form CSS. Reuse OPR-022 interpolation functions for any preview. Keep motion token presets in the token store for consistency.',
    dependencies: 'OPR-011, OPR-012, OPR-014, OPR-016, OPR-022; OPR-019 for motion token presets.',
    outOfScope: [
      'Auto-playing generated motion on every node without approval.',
      'Speech/audio generation.',
    ],
  },
  {
    key: 'OPR-024',
    title: 'SVG/icon editor and glass/shader effect pipeline',
    milestone: 'v0.4 — Design systems & motion',
    labels: ['type:feature', 'area:canvas', 'area:design-system', 'priority:P2'],
    context:
      'The prototype visually leans on glass surfaces and precise iconography. Users will want to refine vectors and apply effects like blur, gradient strokes, and glass/refraction that must render reliably and export to code without becoming unmaintainable CSS hacks.',
    scope: [
      'Vector edit mode for pen/path nodes: edit points, handles, add/delete points, join/split, boolean basics (union/subtract/intersect) if feasible within budget.',
      'Icon handling: SVG import/paste (sanitized), normalize to vector nodes or embedded sanitized SVG with explicit choice, icon library panel backed by assets.',
      'Effect stack data model: blur/backdrop blur, blend modes, gradient fills/strokes, noise, and a documented glass effect preset.',
      'Render effects in the canvas and define how each maps to CSS/codegen (supported vs. degraded with warning).',
      'Shader/advanced effect path only if performance and codegen mapping are acceptable; otherwise document deferral with a clear recommendation.',
      'Sanitization tests for SVG and size limits; performance check on the OPR-008 harness.',
    ],
    acceptance: [
      'Path nodes can be edited with point/handle manipulation, producing deterministic serialized geometry and undoable edits.',
      'Pasted SVG is sanitized (no scripts/external references/event handlers) and renders consistently after reload.',
      'Effects in the stack render in the canvas and round-trip through save/reload; each has a documented codegen mapping or an explicit unsupported warning.',
      'Malicious SVG fixtures are neutralized in tests.',
      'Performance impact is measured against the OPR-008 budget, with limits documented.',
    ],
    technical:
      'Prefer sanitized embedded SVG or normalized vector nodes — do not execute untrusted SVG in the main DOM without sanitization. For glass/shader effects, evaluate CSS backdrop-filter/approximation first; a custom WebGL shader requires a written ADR covering codegen, performance, and fallback before implementation.',
    dependencies: 'OPR-001, OPR-002, OPR-004, OPR-005, OPR-008; OPR-019 for effect tokens.',
    outOfScope: [
      'Full Illustrator-grade vector tooling.',
      'Three.js/3D scene authoring.',
      'Raw CSS filter editor for arbitrary user-provided filter strings.',
    ],
  },
];
