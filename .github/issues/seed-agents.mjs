// Seed issues for milestone v0.3 — Agent runtime.

export default [
  {
    key: 'OPR-009',
    title: 'Model provider gateway with BYO API keys and secure credential vault',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'area:security', 'area:cloud', 'priority:P0', 'needs:decision'],
    context:
      '`AgentPanel.tsx` switches model labels locally and calls no provider. To run real agents without exposing secrets to the client, Operotter needs a server-side model gateway that accepts user-supplied provider credentials, stores them encrypted, and exposes one canonical chat/tool schema independent of vendor.',
    scope: [
      'Provider registry and adapter interface for a canonical message/tool/streaming schema with at least one OpenAI-compatible adapter and one Anthropic adapter.',
      'BYO credential onboarding UI and API: create connection, validate with a test call, list masked metadata, rotate, and delete.',
      'Encrypted credential vault with envelope encryption (KMS-managed key), no plaintext keys in D1, R2, logs, or client responses.',
      'Per-run budgets enforced before each model call (tokens, tool calls, wall clock); redact prompts/credentials from logs by default.',
      'Base URL validation for OpenAI-compatible endpoints: https only, block private/link-local ranges, re-check DNS, no disallowed redirects (SSRF guard).',
      'Record the MVP provider matrix, ToS position on subscription/OAuth adapters, and model allowlist in ADR-005 and `docs/ARCHITECTURE.md` §6.',
    ],
    acceptance: [
      'A saved provider connection can complete a streamed test completion through the gateway; invalid credentials return a clear error without leaking the key.',
      'Database rows, logs, error reports, and client network responses never contain raw provider keys (test scans recorded fixtures/logs).',
      'Requests to loopback, private-network, or non-HTTPS base URLs are rejected with a typed error.',
      'Gateway adapts streaming deltas and tool calls from both MVP adapters into canonical events consumed by OPR-010.',
      'Deleting or rotating a connection immediately invalidates cached credentials.',
    ],
    technical:
      'Follow the `workers-best-practices` skill for bindings, secrets, and compatibility dates. Use Cloudflare Secrets/KMS-backed envelope encryption; never put provider keys in Wrangler vars. Keep gateway calls internal (service binding) so the public API cannot proxy arbitrary provider requests. If subscription/OAuth adapters are considered, they require explicit ToS review and are not part of this issue unless approved.',
    dependencies: 'None for the gateway itself; OPR-010 consumes it. Needs a Cloudflare account/project setup decision before infrastructure is created.',
    outOfScope: [
      'Billing or charging for model usage (OPR-018 metering, OPR-038 billing).',
      'Local/offline model execution (post-v1).',
      'Subscription-token adapters unless separately approved.',
    ],
  },
  {
    key: 'OPR-010',
    title: 'Durable agent sessions on Cloudflare Agents SDK + Durable Objects',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'area:cloud', 'priority:P0'],
    context:
      'A real agent run must survive disconnects, long tool calls, and server restarts, and enforce timeouts and budgets. A per-thread `RunCoordinator` Durable Object built with the Cloudflare Agents SDK gives durable state, alarms, and streaming without a polling server.',
    scope: [
      'Create the control-plane skeleton (Worker API + Durable Object binding + D1 migrations) if not already present.',
      'Implement `RunCoordinator` DO with the state machine from `docs/ARCHITECTURE.md` §7.1: queued → planning → retrieving → proposing → evaluating → awaiting_approval → applying → completed/cancelled/failed/rejected.',
      'Persist run state, plan, step log, approval state, and stream cursor in DO storage before streaming transitions.',
      'Idempotent run creation API with idempotency keys; stream endpoint compatible with the client reconnect flow in OPR-014.',
      'Alarms for step timeouts, approval expiry, and overall run timeout; retry creates a linked new attempt.',
      'Thread storage: list threads/runs per project, fetch run summary from D1, keep active state in DO.',
      'Minimal test harness (local Cloudflare dev) that drives a run with a fake model adapter.',
    ],
    acceptance: [
      'A run can be created, streamed, and completed end-to-end against a fake provider in local dev and in a deployed preview environment.',
      'Killing and restarting the DO (or disconnecting the client) does not lose run state; the run resumes or replays from the persisted cursor.',
      'Duplicate `POST` with the same idempotency key returns the same run instead of starting a second.',
      'Step and run timeout alarms fire and transition the run to `failed` with a typed error event.',
      'DO storage holds the authoritative active run; D1 stores summaries and run history queries work.',
    ],
    technical:
      'Load the `agents-sdk` and `durable-objects` skills before coding. One DO per active run (or thread — record the choice). Use hibernatable WebSockets where compatible with streaming; SQLite-backed DO storage recommended. Stream events are typed (`plan`, `context`, `step`, `patch.proposed`, `message.delta`, `usage`, `error`, `done`). Never trust client-supplied budgets/permissions without server-side validation. Pin versions and record the compatibility date.',
    dependencies: 'OPR-009 (gateway for real models; fake adapter acceptable for initial tests).',
    outOfScope: [
      'Multi-agent orchestration logic (OPR-011).',
      'Production realtime collaboration rooms (OPR-031).',
      'Billing integration (OPR-038).',
    ],
  },
  {
    key: 'OPR-011',
    title: 'Multi-agent orchestration: planner, designer, and reviewer roles',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'priority:P0'],
    context:
      'The prototype lists static agents with a fake four-step plan. Real orchestration needs explicit roles, tool allowlists, and handoff rules so that one role planning, another designing, and another reviewing reduces risky or low-quality mutations and matches the product promise of a design team.',
    scope: [
      'Define role contracts: Planner (read-only context, produces a step plan), Designer (proposes canvas patches via allowlisted tools), Reviewer (design + accessibility review, comments, can reject proposals), and optional Motion role hook for OPR-023.',
      'Orchestrator loop that runs roles in sequence with handoffs, bounded retries, and a clear stop condition; planner output is structured, validated, and shown in the UI.',
      'Per-role tool allowlists enforced by the runtime, not by prompt text.',
      'Run timeline events for each role step so the UI can show plan vs. design vs. review distinctly.',
      'Stream progressive output from the active role and summarize completed steps.',
      'Scenario tests with a scripted fake model: happy path, reviewer rejection, planner retry, and tool-violation attempt.',
    ],
    acceptance: [
      'A prompt produces a validated plan, one or more Designer patch proposals, and a Reviewer verdict visible in the run timeline.',
      'A role attempting a tool outside its allowlist is blocked and recorded, regardless of what the model wrote.',
      'Model output that does not match required schemas triggers a bounded retry and then a typed failure — never a crash or unvalidated mutation.',
      'Orchestration behavior is covered by deterministic tests using scripted fake responses (no live model calls in CI).',
      'The static agents in `src/data.ts` are replaced by role/status data derived from real runs, or clearly remain as display-only metadata only where real runs back them.',
    ],
    technical:
      'Design the planner output schema in `packages/agent-protocol` alongside OPR-012 patch schemas. Role prompts belong in a versioned prompt module so OPR-016 evals can pin and compare versions. Use the `agents-sdk` skill for Agent/Sub-agent patterns where they fit; otherwise keep the orchestrator inside `RunCoordinator` DO. No unbounded recursion: cap steps per run from plan/usage policy.',
    dependencies: 'OPR-010 (durable run), OPR-012 (patch contract), OPR-013 (context).',
    outOfScope: [
      'User-editable custom agent personas (post-v1).',
      'Parallel autonomous swarms or unsupervised multi-run delegation.',
      'Hosted model fine-tuning.',
    ],
  },
  {
    key: 'OPR-012',
    title: 'Canvas mutation protocol and reversible patch engine',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'area:canvas', 'priority:P0', 'needs:decision'],
    context:
      'Agents must never mutate the live document directly as an opaque side effect. A schema-validated patch protocol gives the UI something reviewable to apply, lets undo restore the exact prior state, and detects stale proposals against a moving document.',
    scope: [
      'Define versioned patch schema (JSON-Patch-like ops or a typed op list) in `packages/agent-protocol`: node create/update/delete/reorder, style/token bindings, page ops, comment ops.',
      'Validation pipeline: schema → referenced IDs exist → invariants (no cycles, parent/order consistency, protected subtrees) → design-system checks → accessibility heuristics → risk score.',
      'Shadow-document evaluation: apply proposal to a clone for preview, checks, and diff summary without touching live state.',
      'Apply engine on live Y.Doc with base document hash + touched-node version staleness check; stale patches are rejected from auto-apply.',
      'Inverse patch generation or snapshot-based undo so rejecting/undoing an approved patch restores the exact prior document hash.',
      'UI data: patch summaries (nodes added/changed/removed, risk reasons, check results) for the review card in OPR-014.',
      'Unit and property tests: random valid/invalid patches, staleness, undo exactness.',
    ],
    acceptance: [
      'Applying a valid patch modifies the document only through command functions, is grouped in history, and undo restores the pre-patch document hash.',
      'Invalid, cyclic, stale, or unauthorized patches are rejected with structured reasons and leave the document unchanged.',
      'Shadow evaluation never leaks into live state or presence.',
      'A patch touching protected content, violating tokens, or failing checks is marked for approval rather than auto-applied.',
      'Protocol docs include examples and are sufficient for OPR-023 and OPR-027 to author patches.',
    ],
    technical:
      'Record the op format choice as an ADR (JSON Patch RFC 6902 vs. typed ops) considering expressiveness, validation, and codegen needs. Keep the engine in `packages/agent-protocol` + `packages/document` with no React imports. Agent patches use a distinct UndoManager origin. Risk thresholds are configurable server-side and must default to conservative.',
    dependencies: 'OPR-002 (document), OPR-003 (scene graph), OPR-010 (run storage for patches).',
    outOfScope: [
      'Source-code patches and codegen (OPR-027).',
      'CRDT-level conflict resolution for collaborative edits (OPR-031 handles concurrent user edits; staleness rejection is enough here).',
    ],
  },
  {
    key: 'OPR-013',
    title: 'Agent context assembly: selection, page, tokens, history, and repo summary',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'priority:P1'],
    context:
      'Agent output quality depends on precise, bounded context. The prototype always runs the same fake plan regardless of selection. Real runs need deterministic context assembly with token budgets, redaction, and explicit user-visible context chips.',
    scope: [
      'Context provider interface (`context.read` tool) returning trimmed data: selected nodes, current page summary, nearby structure, tokens/components summary, recent run/thread history, and repo index summary when bound.',
      'Context selection UX: context chips in the composer (selection, page, files/components), add/remove, and a preview of what will be sent.',
      'Token-budgeted packing with deterministic ordering and truncation/summarization rules; large subtrees summarized with expandable references.',
      'Redaction: exclude credentials, excluded paths, and sensitive metadata; never include raw secrets from repo index.',
      'Include document hash + node versions so patch staleness (OPR-012) is meaningful.',
      'Tests asserting context output for fixtures and token budgets.',
    ],
    acceptance: [
      'Prompts for different selections produce different, correctly scoped context payloads, verified by fixture tests.',
      'Context stays within the configured token budget for a 1,000-node document via documented packing rules.',
      'Users can see and remove context chips before running; removed context is absent from the request.',
      'No secret-like or excluded path content appears in context payloads in tests.',
      'Repo summary context is gracefully absent when no repository is bound.',
    ],
    technical:
      'Context assembly runs server-side in the run coordinator using document data submitted or synced through a validated snapshot/selection payload. Keep summarizers pure and testable. Use node IDs and hashes rather than large duplicated JSON where possible. Read the `workers-best-practices` skill for request-size limits.',
    dependencies: 'OPR-010, OPR-011, OPR-012; OPR-019/020 enrich token/component context later; OPR-026 supplies repo index.',
    outOfScope: [
      'Vector/semantic search over design history (post-v1).',
      'Automatic context capture from unrelated apps or screen recording.',
    ],
  },
  {
    key: 'OPR-014',
    title: 'Streamed run progress with pause, cancel, resume, and reconnect in AgentPanel',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'priority:P0'],
    context:
      '`AgentPanel.tsx` fakes progress with timers and a stop button that only clears local state. Users need an honest run view: streamed plan and output, patch review cards, approve/reject, pause/cancel, and reconnect that resumes where the run actually is.',
    scope: [
      'Replace the simulated run in `AgentPanel.tsx` with a real stream client for the OPR-010 run endpoint.',
      'Run timeline UI: plan steps, active role, streamed message deltas, tool activity, usage, and typed errors.',
      'Patch review cards: summary of changes, risk reasons, check results, and Preview / Apply / Reject actions (respecting auto-apply policy).',
      'Pause, cancel, retry, and resume after reload/reconnect using a persisted run cursor; idempotent actions.',
      'Stop button semantics: cancels the server run (not just UI timers); offline/queued state when control plane is unreachable.',
      'Accessible live regions for streamed updates; clear labelling when a provider is not configured.',
    ],
    acceptance: [
      'No timer-based fake run, fake reply, or fake success message remains in the panel when connected to the runtime.',
      'Refreshing the page mid-run reconnects and shows the true current state and remaining stream.',
      'Cancel stops further model calls and mutations within one step; pause prevents new steps until resumed; reject discards the proposal without document change.',
      'Applying a patch updates the canvas and is undoable; the timeline and layer tree reflect the result.',
      'When offline or unconfigured, the panel explains the state and preserves the typed prompt draft instead of pretending to run.',
      'Smoke tests cover connect/stream/apply/reject/cancel paths against a local fake runtime or mocked transport.',
    ],
    technical:
      'Stream transport should follow what OPR-010 supports (WebSocket or SSE); reconnect uses cursor replay. Keep the store authoritative on the server; client state is a projection. The `AgentPanel` style/motion chips that are local-only today are either wired to the document in OPR-019/OPR-022 or removed so there are no fake controls.',
    dependencies: 'OPR-010, OPR-011, OPR-012.',
    outOfScope: [
      'Multi-tab simultaneous run viewing beyond simple reconnect.',
      'Push notifications for background runs (OPR-032/OPR-040).',
    ],
  },
  {
    key: 'OPR-015',
    title: 'Design review and accessibility comment generation',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'area:canvas', 'priority:P1'],
    context:
      'A reviewer role that only says "looks good" is not useful. This issue turns the Reviewer into a concrete feedback channel: anchored comments with severity for contrast, spacing, hierarchy, consistency with tokens/components, and basic accessibility heuristics.',
    scope: [
      'Reviewer analysis pass over selected nodes/page using deterministic heuristics (contrast ratio, text size, touch target size, missing labels, heading order where inferable, motion without reduced-motion fallback) plus model-written suggestions.',
      'Comment records anchored to node/page/zone with severity (info/warning/critical), category, and suggested patch link.',
      'Comment UI surface: pins on nodes, comment list, resolve/dismiss, and "ask agent to fix" creating a new run with the comment as context.',
      'Deterministic heuristic engine with unit tests (so results do not depend solely on model mood).',
      'Flag that reviews are best-effort guidance, not a certified accessibility audit (formal audit is OPR-039).',
    ],
    acceptance: [
      'Contrast and target-size heuristics produce correct results on fixture values and appear as anchored comments on the canvas.',
      'Comments persist in the document/threads store, survive reload, and can be resolved or converted into a fix run.',
      'Reviewer comments never edit nodes directly; fixes happen only through reviewed patches.',
      'Critical findings are summarized in the run timeline and patch review cards.',
      'Generated comments respect permissions and node visibility.',
    ],
    technical:
      'Heuristics live in a pure package shared by the agent runtime and UI. WCAG contrast formula is deterministic; cite the reference values in tests. Keep model-generated comment wording separate from deterministic findings so tests can assert findings without live models. Anchoring format should be compatible with OPR-032 comments.',
    dependencies: 'OPR-011, OPR-012, OPR-014; benefits from OPR-019 tokens (raw colors still checkable).',
    outOfScope: [
      'Certified WCAG audit and full keyboard/screen-reader testing (OPR-039).',
      'Automated code-level a11y linting (belongs to codegen checks in OPR-027).',
    ],
  },
  {
    key: 'OPR-016',
    title: 'Prompt and eval regression harness',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:chore', 'area:agents', 'area:developer-experience', 'priority:P1'],
    context:
      'Agent quality will regress silently as prompts, models, and tools change. An eval harness with versioned fixture tasks and scored outcomes makes quality measurable and blocks releases below an agreed threshold.',
    scope: [
      'Versioned prompt modules for all roles with explicit IDs/versions referenced by runs.',
      'Fixture task set (at least 8–12 tasks): page creation, targeted edit, token binding, accessibility fix, motion stub, patch-rejection scenarios.',
      'Eval runner that executes tasks against a configured provider (or recorded responses in CI) and scores: schema validity, patch validity, staleness safety, heuristic checks, and rubric-based quality where deterministic scoring is impossible.',
      'Report output (Markdown/JSON) with pass rates per task/model/prompt version and regression comparison against the last accepted baseline.',
      'Scheduled or manually triggered workflow; release gate documented in `docs/ARCHITECTURE.md` §11.',
      'Recorded-response mode so PR CI needs no live model credentials.',
    ],
    acceptance: [
      'Running the eval suite produces a pass/fail report with per-task reasons and an overall threshold verdict.',
      'CI can run the suite using recorded responses without provider secrets; live runs are separately triggered.',
      'Changing a prompt version is visible in the report and compared with the baseline.',
      'The suite detects a deliberately broken tool schema or prompt in a test (proving it can fail).',
      'Eval fixtures and thresholds are documented in `docs/` and referenced from `CONTRIBUTING.md`.',
    ],
    technical:
      'Keep scoring mostly deterministic (schema, patch validity, document assertions). Use rubric/LLM judges only as a secondary signal, with human-reviewed calibration, and never as the sole release gate. Store baselines under version control with dates and model IDs. Follow `agents-sdk` skill guidance for tool schemas.',
    dependencies: 'OPR-011, OPR-012, OPR-013. Can begin fixture design alongside OPR-011.',
    outOfScope: [
      'Public leaderboard or benchmarking against other products.',
      'Fine-tuning or training models.',
    ],
  },
  {
    key: 'OPR-017',
    title: 'Sandbox preview builds on Cloudflare Sandbox',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'area:cloud', 'priority:P1', 'needs:decision'],
    context:
      'Agent changes need verification without running untrusted repository code on the control plane. Cloudflare Sandbox provides isolated environments for installs, builds, checks, and preview artifacts. This issue delivers the basic sandbox execution capability reused by GitHub delivery (OPR-028/OPR-030).',
    scope: [
      'Time-boxed spike choosing stable vs. next `@cloudflare/sandbox` SDK (ADR-010) against current docs and skills `sandbox-stable` / `sandbox-next` / `sandbox-migrate-to-next`.',
      'Sandbox job service: create ephemeral sandbox, run allowlisted commands with time/memory limits, stream/capture logs, collect artifacts, destroy sandbox.',
      'Fixture React + Vite repository and a job that installs, typechecks, lints, and builds it inside the sandbox.',
      'Security baseline: no control-plane secrets passed into sandbox, restricted egress where supported, file-size/output limits, sanitized artifact storage (R2 with expiry).',
      'Queue-based job dispatch with idempotency keys, status API, and timeout/failure handling.',
      'Preview artifact serving path (static build or dev server capture) suitable for OPR-030.',
    ],
    acceptance: [
      'A sandbox job completes install/build on the fixture repository within the configured timeout and returns structured status, logs excerpt, and artifacts.',
      'No provider or GitHub credentials are present in the sandbox environment during any job (test inspects env).',
      'Jobs are idempotent, report typed errors, and clean up sandboxes on success, failure, and timeout.',
      'Oversized output and long-running commands are truncated/killed and reported as limit errors.',
      'SDK choice and version are recorded in ADR-010 with rationale.',
    ],
    technical:
      'Load the appropriate sandbox skill before coding. Use Cloudflare Queues for dispatch per `docs/ARCHITECTURE.md`. Sandbox jobs must never write to the user’s GitHub branch directly in this milestone — return results only. Validate any repo-supplied scripts are run under the allowlisted command matrix and resource limits.',
    dependencies: 'OPR-010 infrastructure patterns; OPR-009 gateway is not required. Informs OPR-028 and OPR-030.',
    outOfScope: [
      'Full GitHub delivery pipeline (OPR-028).',
      'Arbitrary user-supplied command execution outside the allowlist.',
      'Persistent dev servers with public URLs (evaluated in OPR-030).',
    ],
  },
  {
    key: 'OPR-018',
    title: 'Usage metering, quotas, limits, and cost telemetry',
    milestone: 'v0.3 — Agent runtime',
    labels: ['type:feature', 'area:agents', 'area:cloud', 'priority:P1'],
    context:
      'Unmetered agent runs create denial-of-wallet risk and make future plans impossible to price. Even before billing exists, runs need token/tool/time accounting, per-workspace limits, and an internal view of cost.',
    scope: [
      'Usage accounting in `RunCoordinator`: provider-reported input/output tokens when available, otherwise an estimates table marked as estimated; tool call counts; wall-clock duration; sandbox minutes.',
      'Per-run and per-workspace budgets with limit enforcement before each model call and clear typed limit errors.',
      'D1 schema and API for usage summaries by workspace/project/run; no prompt or document content in usage rows.',
      'Admin/dev usage view (internal only) and cost estimates from a maintained price table with version dates.',
      'Rate limiting and concurrency caps per workspace/provider connection; exponential backoff handling for provider 429s.',
      'Tests for accounting, limit enforcement, and idempotent usage writes.',
    ],
    acceptance: [
      'Every completed/failed run records usage once, idempotently, and reconciles with provider usage fields when present (estimated rows are flagged).',
      'Runs stop before exceeding configured budgets with a clear user-facing limit message and no partial unapproved mutations.',
      'Concurrent runs per workspace cannot bypass limits (enforced atomically).',
      'Usage summaries are queryable via API and covered by tests; no secrets or content leak into them.',
      'Price table version is recorded on usage records.',
    ],
    technical:
      'Use D1 for summaries and consider DO-level counters for hard concurrency enforcement. Idempotency key per run attempt. Do not implement payments here — OPR-038 maps plan entitlements onto these limits. Keep price table in version-controlled config reviewed like code.',
    dependencies: 'OPR-010, OPR-011; OPR-017 for sandbox-minute metering.',
    outOfScope: [
      'Payment collection, subscriptions, invoices, or plan UI (OPR-038).',
      'Customer-facing spend analytics dashboards (post-v1 unless simple in OPR-038).',
    ],
  },
];
