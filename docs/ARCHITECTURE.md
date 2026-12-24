# Architecture — Operotter.design

| Field | Value |
| --- | --- |
| Status | Current prototype documented; production design proposed |
| Last updated | 2026-12-25 |
| Related | [PRD](PRD.md) · [Roadmap](ROADMAP.md) · [Issues](ISSUES.md) · [Skills](SKILLS.md) |
| Scope | Technical architecture for the desktop/web client, Cloudflare control plane, agent runtime, GitHub delivery path, and security model |

This document separates **what exists today** from **what is proposed**. Proposed decisions are marked and have corresponding issues; none of the Cloudflare or GitHub pieces are implemented in v0.1.0.

---

## 1. Current prototype (v0.1.0 as-built)

```mermaid
flowchart TB
  subgraph Tauri["Tauri 2 shell (src-tauri)"]
    WebView["React 19 + Vite + TypeScript bundle"]
  end

  subgraph React["src/"]
    App["App.tsx\nworkspace, page, layer, tool, modal, toast state"]
    TopBar["TopBar.tsx"]
    Left["LeftSidebar.tsx\npages, library, assets, layers"]
    Stage["CanvasStage.tsx\nzoom, tool dock, presence cursor"]
    Preview["DashboardPreview.tsx\nstatic multi-agent dashboard preview"]
    Agent["AgentPanel.tsx\nchat, simulated run, model picker, style, motion"]
    Data["data.ts\nstatic agents, layers, pages, steps"]
    CSS["styles.css\nall design tokens and layout"]
  end

  WebView --> App
  App --> TopBar
  App --> Left
  App --> Stage
  App --> Agent
  Stage --> Preview
  Left --> Data
  Agent --> Data
  App --> CSS
```

### 1.1 What is real

- **Rendering and layout:** a desktop-class three-pane layout in `src/styles.css`, with Inter and JetBrains Mono variable fonts, dark design tokens, responsive hiding of top-bar labels at narrower widths, and a 1107×703 reference window.
- **Local interaction state:** `App.tsx` owns workspace tab, sidebar tab, active page, selected layer, active tool, generating flag, toast, and modal state.
- **Layer tree:** recursive rendering with expand/collapse, selection, and Escape-to-clear.
- **Canvas chrome:** zoom presets (25/48/75/100) scale the static stage; tool dock and V/F/R/P/T/C shortcuts update the active tool and show a hint; the selection outline is toggled by layer selection.
- **Agent simulation:** `AgentPanel.tsx` appends the user's prompt, runs four timer-driven plan steps, lets the user stop or restart, appends a reply, and switches model text locally.
- **Style/Motion panels:** local color, radius, easing, duration, and toggle controls with previews and toasts; values are not written to canvas nodes.
- **Share/PR modals:** accessible dialog markup, Escape/backdrop close, copy-link attempt, and a local "PR created" state with a fake PR number.
- **Desktop shell:** `src-tauri/tauri.conf.json` sets product name, identifier, window sizing, and bundle metadata; a debug executable exists locally but no signed release or updater is configured in the repository.
- **Verification:** `npm run build` (tsc + Vite) and `npm run smoke` (31 Playwright checks) pass on the baseline.

### 1.2 What is intentionally absent

No backend, database, authentication, GitHub API calls, model API calls, real canvas scene graph, file system persistence, realtime sync, billing, telemetry, or release pipeline. The prototype is a precise interaction and visual shell, not a partial production engine.

### 1.3 Architectural debt to remove

| Debt | Impact | Resolution issue |
| --- | --- | --- |
| Static `layerTree`, `pages`, and `agents` in `data.ts` | UI cannot reflect real edits | OPR-002, OPR-003 |
| Zoom scales a static stage; zoom is not anchored to a cursor point | Does not behave like a real canvas viewport | OPR-001 |
| `App.tsx` owns unrelated shell state and modal markup | Will become a bottleneck | OPR-003 (introduce document/UI stores), OPR-006 |
| Canvas preview is hand-built JSX, not data-driven nodes | Cannot edit, serialize, or generate code from it | OPR-002, OPR-005 |
| Simulated timers in `AgentPanel.tsx` | Misleading if connected to real data without replacement | OPR-010, OPR-014 |
| No runtime validation of local state | Corrupt or unsupported values can reach UI | OPR-002, OPR-012 |
| All styles in one 50 KB stylesheet | Harder to isolate engine/editor styles | OPR-003 as part of componentization; avoid a styling rewrite before v0.3 |
| Dev server on Windows crashed when `.agents/skills` was populated (Vite watcher `EBUSY`) | Only affects local tooling when writing files during dev | Exclude `.agents/` from Vite watch or stop dev server when syncing skills; add to OPR-008 tooling notes |

---

## 2. Target architecture principles

1. **One document model, many surfaces.** Canvas, layer tree, inspector, undo/redo, agent patches, collaboration, and codegen all operate on the same CRDT document.
2. **Local-first client, optional cloud.** The desktop client can open, edit, and save local projects without the control plane. Cloud features are additive.
3. **Server owns secrets and external writes.** Model keys, GitHub installation tokens, and billing credentials never reach the client in usable form.
4. **Agents are constrained services.** A run coordinator enforces budgets, tool allowlists, idempotency, and approvals in a durable state machine.
5. **Delivery is a one-way door with review.** Code reaches GitHub only through codegen → preview diff → sandbox checks → draft PR (or explicit guarded branch push), never through direct default-branch writes or force-push.
6. **Untrusted content stays data.** Repo files, prompts, attachments, web pages, and model output cannot expand an agent's permissions or tool set.
7. **Measure the engine.** Canvas and agent runtime have explicit performance and quality budgets enforced in CI.
8. **Keep boundaries swappable.** Start with Cloudflare, but hide D1/R2/DO access behind service interfaces so a future self-hosted control plane is feasible.

---

## 3. System context

```mermaid
flowchart LR
  User["Builder / team"] --> Client["Desktop (Tauri) and web client"]
  Client -->|"HTTPS + WebSocket/SSE"| Edge["Cloudflare edge: Workers API + Durable Objects"]
  Edge --> D1[("D1 metadata")]
  Edge --> R2[("R2 assets, snapshots, artifacts")]
  Edge --> Q["Queues"]
  Edge --> SB["Cloudflare Sandbox"]
  Edge --> Provider["Model providers\n(BYO API keys / OAuth)"]
  Edge <--> GH["GitHub App + webhooks"]
  Client -.->|"Optional direct local model gateway"| LocalLLM["Local models (post-v1)"]
  Client <-->|"Local DB / files"| Disk[("SQLite / IndexedDB / .operotter files")]
```

### 3.1 Proposed target repository layout

The current single Vite app stays in place until the canvas engine issue is implemented. The target is a workspace-style layout adopted incrementally, not a big-bang rewrite.

```text
apps/
  desktop/                 Tauri shell (Rust) and packaging/update config
  web/                     React client (reuses packages/ui and packages/editor)
  control-plane/           Cloudflare Workers API, webhooks, queues, DO bindings
packages/
  document/                Yjs schema, migrations, invariants, serialization
  canvas-engine/           Scene graph, renderer, hit testing, input state machine
  editor/                  React editor surfaces (sidebar, inspector, canvas host)
  ui/                      Shared design-system primitives for app chrome
  agent-protocol/          Tool schemas, patch schemas, run state types
  codegen/                 Framework adapters and source-diff generation
  design-tokens/           Token import/export, CSS/Tailwind/JSON transforms
  test-fixtures/           Golden documents, repos, eval tasks
infra/
  wrangler.jsonc           Control-plane deployment config (when implemented)
  migrations/              D1 migrations
docs/
  adr/                     Architecture decision records (proposed)
```

The prototype's `src/` maps to `packages/editor` + `packages/ui` + `apps/web` over time. We do **not** restructure until OPR-002/OPR-003 require it; early issues add new modules under `src/` behind clear boundaries.

---

## 4. Client architecture

### 4.1 Layers

| Layer | Responsibility | Proposed technology | Notes |
| --- | --- | --- | --- |
| **Document** | Schema, CRDT state, transactions, undo manager, snapshots, migrations | Yjs + `y-indexeddb` (web), SQLite or file-backed store (desktop) | Source of truth for all design data; no React state for document objects. |
| **Canvas engine** | Scene graph traversal, layout, rendering, hit testing, input state machine, selection overlay, viewport transforms | Canvas 2D/PixiJS/WebGL hybrid; DOM overlay for text editing and IME | Engine isolated behind `CanvasEngine` interface; OPR-001 spike decides renderer. |
| **Editor UI** | Sidebars, inspector, tabs, modals, tool dock, command palette | React 19 + TypeScript | Ephemeral UI state in a lightweight store; server state in query cache. |
| **Agent UI** | Threads, run timeline, patch review, attach context chips | React + streaming transport (SSE/WebSocket) | Renders server events; never owns run state authoritatively. |
| **Sync** | Realtime rooms, presence, offline queue, snapshot acknowledgments | y-websocket-compatible protocol to Durable Object | Awareness state is ephemeral; document updates are persisted. |
| **Platform** | Auth session, deep links, updater, crash reporting, local files | Tauri plugins + web equivalents | Capabilities minimized per platform. |

### 4.2 CRDT document layout (proposed)

```text
Y.Doc
  meta: Y.Map        schemaVersion, projectId, createdAt, updatedBy
  pages: Y.Map<PageId, Y.Map>
  nodes: Y.Map<NodeId, Y.Map>
  order: Y.Map<ParentId, Y.Array<NodeId>>        # z-order / children order
  components: Y.Map<ComponentId, Y.Map>
  tokenSets: Y.Map<TokenSetId, Y.Map>
  assets: Y.Map<AssetId, Y.Map>
  bindings: Y.Map<BindingId, Y.Map>              # sourceRef, route, branch binding metadata
  comments: Y.Map<CommentId, Y.Map>              # anchors use relative positions where possible
  motion: Y.Map<TrackId, Y.Map>
  threads: Y.Map<ThreadId, Y.Map>                # optional local mirror for offline threads
```

- **Transactions:** all document mutations go through command functions (`applyOps(doc, ops, origin)`) that validate invariants and are recorded by `Y.UndoManager` with a scoped origin. Agent patches use a distinct origin so user undo does not accidentally undo an unrelated agent run without review.
- **Snapshots:** `Y.encodeStateAsUpdate` binary snapshots plus periodic compacted state; snapshots are hashed and stored locally and in R2 for cloud projects.
- **Migrations:** `schemaVersion` with forward-only migration functions; opening a newer schema in an older client shows a read-only upgrade prompt.
- **Serialization for codegen:** deterministic traversal of page → node tree using plain JSON, ignoring ephemeral UI state.

### 4.3 Canvas engine

**Proposed shape (subject to OPR-001 spike):**

- **Scene graph:** normalized node records with transform (x, y, width, height, rotation), parent, children order, style refs, layout props, and type-specific data. Layout computed in a pure pass so it can be tested without rendering.
- **Renderer tiers:**
  1. WebGL/Canvas2D layer for shapes, images, text, and paths with viewport culling and retained draw commands.
  2. DOM/SVG overlay for selection handles, guides, remote cursors, comment pins, and active text inputs (for IME/accessibility).
  3. Offscreen canvas or worker for expensive effects (large images, blur/shaders later).
- **Coordinate spaces:** screen ↔ viewport ↔ page ↔ local node; all pointer math passes through explicit transform functions with unit tests.
- **Input state machine:** idle, panning, marquee, dragging, resizing, rotating, drawing path, text editing, placing component. Tool shortcuts and Escape are handled at the editor shell only when the state machine reports it is safe.
- **Hit testing:** reverse z-order traversal with bounds and path tests; spatial index (for example grid/R-tree) when nodes exceed 2,000.
- **Performance strategy:** dirty-rectangle or layer-cache invalidation, fixed timestep for drag previews, throttled CRDT writes during drag (commit on pointer-up), virtualization only when measured necessary. Budgets: 16.7 ms p95 frame at 1,000 nodes; 60 fps pan/zoom; cold document open ≤ 4 s at 10k nodes.

### 4.4 Local persistence

- **Web:** Yjs updates in IndexedDB; asset blobs in Cache Storage/IndexedDB with size limits; service worker optional for app shell offline, not for cloud auth.
- **Desktop:** local project directory containing `project.operotter` (manifest + document snapshots/updates + assets) under the app data directory or a user-selected workspace folder (FR-DESK-04). WAL-style append of updates; periodic compaction.
- **Cloud projects:** local cache remains authoritative for unsaved offline edits; sync engine replays queued updates to the project Durable Object, receives acknowledgments with server sequence numbers, and never discards local updates on conflict.

### 4.5 State ownership

| State | Owner | Examples |
| --- | --- | --- |
| Design data | Y.Doc (`packages/document`) | Pages, nodes, tokens, components, motion, comments |
| Ephemeral editor state | Editor store | Active tool, selected IDs, hover, panel sizes, zoom, local modal |
| Awareness | Awareness protocol | Cursors, selections, user colors, typing indicators |
| Server state | Query cache / sync engine | Project list, members, GitHub status, run history, entitlements |
| Run state | Server `RunCoordinator` Durable Object | Plan, current step, approvals, budget, stream cursor |
| Auth/session | Platform layer + httpOnly cookies | Current user, workspace, CSRF token |

---

## 5. Cloudflare control plane (proposed)

| Service | Responsibility | Data / state | Notes |
| --- | --- | --- | --- |
| **Workers (API/BFF)** | REST/GraphQL-style API, auth, RBAC, signed URLs, webhooks, rate limits, input validation | No durable state except caches | Use service bindings to internal Workers; never expose internal admin routes publicly. |
| **Durable Object: `ProjectRoom`** | Realtime collaboration, CRDT update relay, awareness, snapshot coordination, presence | In-memory doc cache; DO storage for recent updates; metadata in D1 | One DO per cloud project; SQLite-backed DO recommended. Hibernatable WebSockets for idle rooms. |
| **Durable Object + Agents SDK: `RunCoordinator`** | Agent run lifecycle, plan/tool loop, streaming to client, budgets, approvals, retries, alarms | Run state, step log, approval state, provider stream cursor | One DO per active run or per thread; D1 stores run summaries; DO storage keeps the active state durable. |
| **D1** | Relational metadata | Users, workspaces, projects, members, repo/branch bindings, threads, runs, patches, PR links, subscriptions, audit/usage summaries | Migrations versioned; per-workspace indexing; no large blobs. |
| **R2** | Durable object storage for assets and snapshots | Assets, document snapshots, sandbox artifacts, preview screenshots, exports | Keyed by workspace/project/hash; signed URLs for access; lifecycle rules for temporary artifacts. |
| **Queues** | Asynchronous work | Repo indexing jobs, codegen jobs, email sends, PR sync retries, cleanup | Idempotency keys; dead-letter queue with replay tooling. |
| **Cloudflare Sandbox** | Isolated codegen, installs, builds, tests, previews | Ephemeral workspace per run | Stable vs. next SDK decision: start on stable for predictability unless preview capabilities are required; load `sandbox-stable` or `sandbox-next` skill. See OPR-017. |
| **Turnstile** | Bot protection on waitlist, public forms, unauthenticated share-link views | Tokens verified server-side via Siteverify | Never trust a client-side pass; include action/hostname checks and replay protection. |
| **Email Service** | Invites, mentions, run/PR notifications, waitlist confirmation | Templates + delivery logs without secret content | User preferences and unsubscribe links; domain authentication (SPF/DKIM/DMARC). |
| **Workers Observability / external error tracking** | Logs, traces, metrics, error groups | Correlation IDs, redacted metadata | SLO dashboards and alerts for API, run latency, queue depth, room errors. |
| **Analytics (optional Basin)** | Product analytics pipeline into R2 Iceberg tables and Basin SQL | Event tables, aggregates | Use only if the team commits to the Basin workflow; otherwise a standard analytics provider until self-hosting is needed. |

> **SDK choice.** The agents-sdk, durable-objects, sandbox-* and workers-best-practices skills are bundled for agents implementing this control plane. Pin versions, verify current API docs, and record the compatibility date before coding. Nothing in this section is deployed today.

### 5.1 Request and event flows

**Canvas edit (cloud project):**

1. Client applies a local Yjs transaction and renders immediately.
2. Client sends the update over WebSocket to the project's `ProjectRoom` DO.
3. DO validates size/rate limits, persists the update (batched), broadcasts to other connected clients, and advances the sequence.
4. Client receives acknowledgment; local status changes from "Syncing" to "Saved".
5. Every N minutes or on a named snapshot/agent patch, DO writes a compacted snapshot to R2 and records metadata in D1.

**Agent run:**

1. Client sends `POST /projects/:id/runs` with idempotency key, thread, prompt, context selection, and budget.
2. API validates auth/RBAC, project status, provider connection, quota, and creates/loads the `RunCoordinator` DO.
3. DO writes the run, returns `202` with run ID and stream URL.
4. Client opens WebSocket/SSE stream. DO orchestrator calls provider through the model gateway, streams typed events (`plan`, `context`, `step`, `patch.proposed`, `message.delta`, `usage`, `error`, `done`).
5. Each tool call is schema-validated. Mutating tools produce `Patch` records; proposal evaluation uses a shadow document.
6. Client applies approved patches to the live Y.Doc (or asks the DO to apply via the document service with optimistic concurrency), then records an audit event.
7. Run completes; usage is metered; summary is persisted in D1; artifacts (if any) are stored in R2 with expiry.

**Code delivery:**

1. User clicks Create PR; client calls `POST /projects/:id/deliveries` with branch, patch IDs, title, and idempotency key.
2. API verifies the user can create PRs and the branch is not protected-locked; enqueues a codegen job.
3. Sandbox worker clones/installs the repo at the branch/base SHA using a short-lived installation token, applies adapter output, runs checks, captures diff/artifacts, and returns a signed result.
4. Coordinator asks user to review file list and checks (unless pre-approved policy allows direct draft creation).
5. GitHub service creates or updates a **draft** PR via GitHub App installation token; stores `PullRequestLink`; returns URL.
6. Webhooks keep PR/check/review state in sync; the UI shows the PR as the terminal delivery surface.

---

## 6. Model gateway and provider adapters

**Goal:** let users bring their own provider credentials or supported subscription access without exposing secrets to the client or coupling the run runtime to one vendor.

### 6.1 Components

- **Provider registry:** metadata for each provider adapter (id, display name, auth type, model list source, streaming support, tool-call format, moderation/safety notes).
- **Credential vault:** BYO API keys encrypted at rest with envelope encryption using a managed KMS key. OAuth tokens for supported subscription adapters stored encrypted with refresh handling. The client sees only connection metadata (provider, label, masked suffix, status, last checked).
- **Gateway service:** internal Worker/service binding that resolves a connection, injects credentials, translates a canonical chat/tool schema to provider APIs, enforces per-run token/tool budgets, and redacts logs.
- **Canonical schema:** messages, content parts (text, image metadata, tool calls/results), tool definitions, model config, usage. Provider-specific features not in the canonical schema are unsupported rather than passed through blindly.
- **Model allowlist:** only verified models appear in the picker; experimental models can be enabled behind a "show experimental" toggle with warnings.

### 6.2 Guardrails

- No client-side calls to model providers with stored Operotter credentials; if a future local-only mode uses a user-entered key in the desktop client, it is stored in the OS keychain and clearly labeled as local-only.
- No raw prompts/tool outputs in logs by default; optional debug capture requires per-run consent and expires automatically.
- Secret access is limited to the gateway; D1, audit events, crash reports, and analytics never contain secret values.
- Subscription-token adapters require legal/ToS review before release; if a provider prohibits third-party use of consumer subscription credentials, only API-key integration is offered.
- Budget checks happen before every model call; if the provider does not report cost, estimate from a maintained price table and mark as estimated.

### 6.3 Initial provider matrix (proposed)

| Adapter type | MVP (v0.3) | Notes |
| --- | --- | --- |
| API key, OpenAI-compatible chat completions/tools | Yes (first) | Covers many hosted and self-hosted gateways; careful with base URL SSRF validation. |
| API key, Anthropic | Yes (second) | Native tool-use and streaming. |
| API key, Google Gemini | P1 | Add after the first two pass the eval suite. |
| Subscription/OAuth adapter | Only after ToS review | Requires provider approval; not assumed at launch. |
| Local gateway (for example Ollama/LM Studio) | Post-v1 | Would require a desktop-local gateway; not in MVP. |

---

## 7. Agent runtime details

### 7.1 Run state machine

```mermaid
stateDiagram-v2
  [*] --> queued
  queued --> planning
  planning --> retrieving
  retrieving --> proposing
  proposing --> evaluating
  evaluating --> awaiting_approval: risk requires approval
  evaluating --> applying: low risk or auto-apply enabled
  awaiting_approval --> applying: approved
  awaiting_approval --> rejected: rejected / expired
  applying --> planning: more steps or follow-up
  planning --> completed: done
  applying --> completed: done
  queued --> cancelled
  planning --> cancelled
  retrieving --> cancelled
  proposing --> cancelled
  evaluating --> failed
  awaiting_approval --> cancelled
  applying --> failed
  completed --> [*]
  cancelled --> [*]
  rejected --> [*]
  failed --> [*]
```

- Transitions are emitted as typed events and persisted to the DO before being streamed, so a reconnect can replay from a cursor.
- Alarms enforce step timeouts, approval expiry (default 24 h), and overall run timeout (configurable by plan).
- `retry` creates a new attempt linked to the prior attempt; it never reuses partially applied patches without re-evaluating against the current document.

### 7.2 Tool contract (proposed)

| Tool | Mutates? | Allowlisted roles | Output / guardrail |
| --- | --- | --- | --- |
| `context.read` | No | All | Selection, page summary, node subtree, token/component lookup; redacted per permissions. |
| `repo.search` | No | Planner, Codegen, Reviewer | Read-only repo index queries; no raw token access. |
| `design_system.search` | No | Planner, Designer, Reviewer | Returns token/component IDs and metadata. |
| `patch.propose` | Proposal only | Designer, Motion, Accessibility | JSON Patch ops validated against schema + invariants; stored as `Patch`. |
| `motion.propose` | Proposal only | Motion Designer | Motion tracks tied to node/state; validated ranges. |
| `comment.add` | Yes (review) | Reviewer, Accessibility | Comment anchored to node/page; severity enum. |
| `snapshot.create` | Yes (metadata) | Orchestrator only | Named checkpoint before risky patches. |
| `sandbox.run_checks` | No (sandbox side effects only) | Codegen, Reviewer | Runs allowlisted commands in isolated sandbox; returns logs/status/artifacts. |
| `delivery.propose_pr` | Proposal only | Codegen | Creates a delivery proposal and diff preview; actual PR creation requires explicit user confirmation via API, not an agent tool. |
| `usage.report` | Internal | Orchestrator | Accounting event; never model-callable. |

The full JSON Schemas live in `packages/agent-protocol` when implemented (OPR-012).

### 7.3 Patch evaluation

1. **Schema validation:** ops match schema version; referenced IDs exist; no cycles; no orphan order entries.
2. **Invariant checks:** parent/child order, token references, component cycles, unique route bindings, protected subtrees.
3. **Design-system checks:** count bound vs. raw style values; flag replacements of existing tokens; allow explicit approved token creation.
4. **Accessibility heuristics (for UI patches):** contrast, minimum target size, missing text/label, heading order where inferable, motion without reduced-motion fallback.
5. **Code checks (for code-bound patches):** codegen dry run, sandbox install/typecheck/lint/tests where configured.
6. **Risk score:** combination of nodes touched, files touched, token violations, protected paths, and check failures determines auto-apply eligibility and review requirements.
7. **Staleness check:** compare `baseDocHash` and touched-node versions; stale patches cannot auto-apply.

---

## 8. GitHub integration

### 8.1 GitHub App permissions (least privilege)

| Permission | Access | Why |
| --- | --- | --- |
| Metadata | Read | Required by GitHub Apps; repo metadata. |
| Contents | Read & write | Read repo; write branches/files for PRs. Write happens only on Operotter-created branches or explicit user-approved branch pushes. |
| Pull requests | Read & write | Create/update draft PRs; read review/merge state. |
| Checks / Commit statuses | Read | Surface CI status in the project. |
| Issues | Read (optional) or none | Only if linking issues is supported; do not request write unless needed. |
| Webhooks | Repository events | Push, pull_request, check_run/check_suite, pull_request_review, installation changes. |

- Installation access tokens are minted on demand, expire quickly, are scoped to the installed repositories, and are never stored in plaintext in D1/R2/logs.
- OAuth user tokens (if used for identity/repo picker) are separate from installation tokens and have minimal scopes.
- Webhook payloads are verified with the App secret, size-limited, and processed idempotently by delivery ID.
- Branch protection on the default branch is treated as a hard boundary; Operotter refuses to attempt direct writes even if the API would allow them.

### 8.2 Repository indexing

1. Clone/fetch the selected ref shallowly into a sandbox or fetch a tarball via installation token.
2. Detect framework/package manager from manifests and config.
3. Parse routes/pages, components (exports, props, variants), token definitions (CSS custom properties, Tailwind config/theme, JSON tokens), and assets.
4. Store file paths, symbols, ranges, hashes, and summary metadata in D1; optionally cache a file tree/contents index in R2 for retrieval. Never store secrets found in `.env` files; exclude common secret paths and large/binary files.
5. Incremental refresh on push webhooks: compare changed paths, re-index affected units, update `indexedSha`, mark mappings stale if files moved/deleted.
6. Confidence scores and "unmatched" lists are surfaced in the UI rather than hidden.

### 8.3 Codegen and diff

- Adapters receive a normalized page/component subtree, token bindings, existing source context, framework conventions, and a target file plan.
- Codegen prefers minimal, localized edits over full-file rewrites. It uses existing components/imports/tokens when mapped; it creates new files only when needed and marks them as generated.
- Output is formatted with the repo's formatter when available; imports are sorted; no lockfile churn unless dependencies are explicitly approved.
- The sandbox runs an allowlisted command matrix from repo config (for example typecheck, lint, unit tests, build) with time and resource limits. Results are attached to the delivery proposal and PR description.
- A `SourceDiff` is stored with base SHA, head SHA, file list, unified diff, check results, and artifact keys. Updating a draft PR is idempotent per delivery key.

### 8.4 Conflict handling

- Before creating/updating a PR or pushing an approved branch, re-fetch the remote head and compare with the base/recorded SHA.
- If the remote moved, the job fails with `branch_moved`; the UI offers "pull and re-plan" or a guided conflict resolution. There is no force-push code path.
- Canvas-side stale patches are handled separately from Git conflicts; a canvas patch can be stale even when Git is clean.

---

## 9. Security architecture

### 9.1 Trust boundaries

```mermaid
flowchart TB
  subgraph Untrusted["Untrusted / semi-trusted"]
    Prompt["User prompts & uploads"]
    Repo["Repo content & dependencies"]
    Model["Model output"]
    Web["Public share visitors"]
  end

  subgraph Trusted["Trusted control plane"]
    API["API + auth + RBAC"]
    Vault["Secret vault / KMS"]
    GW["Model gateway"]
    Run["Run coordinator"]
    GH["GitHub service"]
  end

  subgraph Isolated["Isolated execution"]
    SB["Sandbox: no host mounts, restricted egress, quotas"]
  end

  Prompt --> API
  Repo --> SB
  Model --> Run
  Run --> GW --> Vault
  Run --> SB
  SB --> GH
  API --> Web
  Run -->|"schema-validated proposals only"| API
```

### 9.2 Threat model highlights

| Threat | Example | Controls |
| --- | --- | --- |
| Prompt injection via repo/attachment | A README tells the agent to exfiltrate keys or push to `main`. | Retrieved content is delimited/untrusted; tool allowlists; no secret access in prompts; no force-push/direct-default-branch tool; human approval for deliveries. |
| Secret exfiltration | Malicious codegen script posts env vars to an external URL. | Secrets never placed in sandbox; short-lived scoped tokens; restricted egress allowlist; log redaction; audit alerts. |
| SSRF via provider base URL or preview URL | User-supplied endpoint reaches cloud metadata/private network. | Scheme/host allowlist, DNS resolution checks, block link-local/private ranges, no redirects to disallowed hosts. |
| Malicious upload | SVG with scripts, oversized image, path traversal filename. | MIME/magic-byte checks, size limits, SVG sanitization, hashed storage keys, no direct filesystem path from user names. |
| Share-link abuse | Token guessing, scraping, spam comments. | High-entropy tokens stored hashed, expiry/passcode options, rate limits, Turnstile on public/guest actions, access audit. |
| Cross-tenant access | IDOR on project/run/PR endpoints. | Workspace-scoped authorization on every query; integration tests for role/action pairs; opaque IDs + server-side checks. |
| Token theft from client | XSS reads provider keys or GitHub token. | Keys/tokens never sent to client; strict CSP; HttpOnly cookies; short-lived signed URLs; dependency review. |
| Supply-chain compromise | Malicious npm package or GitHub Action. | Lockfiles, `npm audit`/Dependabot, pinned actions by SHA, minimal CI permissions, SBOM before release. |
| Denial of wallet | Run loops or huge repo indexing. | Per-run and per-workspace budgets, concurrency limits, alarms, indexing size caps, provider rate limits. |

### 9.3 Data protection

- TLS everywhere; encryption at rest via provider defaults plus application-level envelope encryption for provider credentials.
- PII minimization: no document content or prompts in analytics; IP addresses truncated/hashed for security logs; retention schedule published.
- Backups: D1 point-in-time recovery where available, R2 versioning/lifecycle, documented RPO/RTO and restore drills.
- Export/delete: project export in open formats; workspace/account deletion with a 30-day recovery window then verified purge from primary stores and backups per policy.

---

## 10. Reliability, observability, and operations

### 10.1 Environments

| Environment | Purpose | Data | Deploy trigger |
| --- | --- | --- | --- |
| Local | Prototype, unit/smoke tests, local Cloudflare dev (`wrangler`/`cf` per skill guidance) | Synthetic fixtures only | Manual |
| Preview | Per-PR control-plane and web preview | Isolated preview resources; synthetic/demo data | PR label/CI |
| Staging | End-to-end tests with GitHub test org and sandbox provider test keys | Test accounts only | Merge to `main` |
| Production | Customers | Real data with backups and audit | Tagged release with approvals |

### 10.2 Observability

- **Correlation IDs** propagate client → API → DO → sandbox → GitHub call; shown in error toasts and support reports.
- **Logs:** structured JSON, no secret/document content; redact authorization headers and provider payloads.
- **Traces:** spans for API route, DO run step, model call, sandbox job, GitHub operation.
- **Metrics/SLOs:** API availability and p95 latency; run first-token latency; run completion/failure rate by provider; queue depth/age; collaboration room errors; sync lag; PR creation success rate.
- **Alerts:** SLO burn, queue backlog, sandbox failure spike, provider auth failure spike, GitHub webhook failure, billing webhook failure.
- **Feature flags:** kill switches for agent runs, codegen, PR creation, sandbox, and collaboration; flags have owners and expiry dates.

### 10.3 Backup, restore, and incident response

- Restore drill before v0.6 exit: restore a deleted project snapshot from R2 + D1 within RTO; verify document hash and asset links.
- Incident runbooks before v1.0: leaked credential rotation, GitHub App compromise, sandbox escape suspicion, data deletion request, provider outage, billing webhook outage.
- Status page and user-facing incident communication for cloud outages.

---

## 11. CI/CD and quality gates

| Check | When | Blocking? |
| --- | --- | --- |
| TypeScript typecheck + Vite build | Every push/PR | Yes |
| Playwright smoke test (`scripts/smoke.mjs`) against dev/preview server | Every push/PR | Yes |
| Skill verification (`npm run verify:skills`) | When `.agents/`, docs, or AGENTS change | Yes |
| Issue seed verification (`npm run issues:verify`) | When `.github/issues/` or docs change | Yes |
| Unit tests for document, patch engine, codegen adapters | Every PR touching those packages | Yes (after OPR-002/012/027 land) |
| Canvas performance benchmark | Nightly + canvas PRs | Regression >15% blocks |
| Eval harness | Nightly + prompt/model changes | Below threshold blocks release, not every PR |
| Dependency/license scan + secret scan | Every PR and scheduled | Yes |
| Accessibility (axe) on core flows | Every UI PR + release | Critical issues block |
| Sandbox end-to-end on fixture repos | Nightly + GitHub integration PRs | Blocks v0.5+ release |
| Restore drill | Before v0.6 exit and quarterly | Blocks exit gate |

Deployment promotes the same build artifact from staging to production; database migrations are forward-compatible and run before code that depends on them. Rollback is by feature flag first, then previous Worker version; client auto-update supports rollback (FR-DESK-01).

---

## 12. Architecture decision log

| ID | Decision | Status | Rationale | Revisit trigger |
| --- | --- | --- | --- | --- |
| ADR-001 | Use Tauri 2 + React 19 + Vite + TypeScript for desktop/web client | **Accepted** (prototype) | Small bundle, Rust shell for filesystem/updater, reuse React skills and existing UI | If Tauri plugin gaps block required deep-linking/updater capability |
| ADR-002 | Use a Yjs CRDT document as the single design source of truth | Proposed | Realtime + offline convergence, undo manager, mature ecosystem | If engine spike shows unacceptable memory/latency at 10k nodes |
| ADR-003 | Build a custom editor surface on a pluggable canvas engine (hybrid Canvas/WebGL + DOM overlay) | Proposed | Control over performance, layer semantics, and code mapping; avoid license/feature lock-in | If OPR-001 spike shows an open-source engine meets budgets faster and can be extended safely |
| ADR-004 | Cloudflare control plane: Workers + Durable Objects (project room, run coordinator) + D1 + R2 + Queues + Sandbox | Proposed | Low fixed cost, durable coordination, sandbox isolation, edge delivery | If provider limits or pricing break SLO/cost targets; keep service interfaces portable |
| ADR-005 | Server-side model gateway with BYO credentials; never expose provider keys to the client | Proposed | Security and provider flexibility | If local-only model use becomes a separate desktop feature with OS-keychain storage |
| ADR-006 | Deliver code only through draft PRs (or explicitly guarded branch pushes); no direct default-branch writes, no force-push | Proposed | Matches user expectations, preserves code review, limits blast radius | None planned for v1.0 |
| ADR-007 | React + TypeScript + CSS Modules first; Tailwind second; other frameworks later | Proposed | Target audience concentration; smaller adapter surface to verify | Design-partner data shows another dominant stack |
| ADR-008 | Coding-agent skills live in `.agents/skills/` and are engineering-only, never product UI | **Accepted** | Keeps agent tooling separate from the product; standard discovery path | None |
| ADR-009 | Store assets/snapshots/artifacts in R2; relational metadata in D1; no large blobs in D1 | Proposed | Cost, size limits, signed access | If metadata queries need stronger relational features than D1 offers |
| ADR-010 | Stable Cloudflare Sandbox SDK for v0.3 unless a required preview capability justifies the preview SDK | Proposed | Predictability over preview features | Re-evaluate during OPR-017 spike |

Each accepted/proposed ADR will get its own file under `docs/adr/` when implementation begins (OPR-008 tooling work).

---

## 13. Failure modes and degradation

| Failure | User-visible behavior | System behavior |
| --- | --- | --- |
| Model provider down/rate-limited | Run stops with provider error and Retry action | DO records typed error, preserves plan/attempt, does not apply further patches; retry creates new attempt. |
| Control plane unreachable | Banner "Offline — edits saved locally"; agent composer queues or disables cloud runs | Local CRDT continues; cloud sync replay on reconnect; no silent data loss. |
| Realtime room unavailable | "Reconnecting…" status; editing continues locally | Client backs off and reconnects; DO reloads state from storage; snapshot fallback if needed. |
| GitHub API failure during PR | Delivery shows "Needs attention" with error and Retry | Job is idempotent; no partial branch writes are presented as success; user can open job log. |
| Branch moved during delivery | Conflict prompt in PR modal | Delivery fails with `branch_moved`; user must pull/rebase/re-plan; no force-push path. |
| Sandbox timeout/OOM | Checks show failed with logs excerpt | Sandbox killed; job records limit hit; allowed to retry with smaller scope. |
| Patch stale | "Patch out of date — review changes" | Shadow document rejects auto-apply; user may rebase or discard. |
| Corrupt local document | Recovery dialog with last good snapshot | App quarantines corrupt file, opens most recent valid snapshot, offers export of damaged copy. |
| Billing webhook failure | Plan remains unchanged; admin sees pending state | Idempotent retry via queue; entitlement only increases on verified payment event. |

---

## 14. Technical spikes required before commitments

1. **OPR-001/008 — Canvas engine spike:** prototype pan/zoom/selection with 1,000 and 10,000 nodes; compare custom Canvas2D/WebGL against an open-source engine; measure frame time, memory, bundle size, and accessibility overlay effort.
2. **OPR-002 — CRDT document spike:** model 1,000 nodes with nested order, run 1,000 random edits across two peers, verify convergence and undo/redo isolation by origin.
3. **OPR-010 — Agents SDK + Durable Object run:** implement a minimal streaming run with pause/cancel/reconnect and alarm timeout; verify hibernation and replay cursor behavior against current docs.
4. **OPR-017 — Sandbox:** run install/typecheck/test on a fixture React repo; verify no secret exposure, egress restrictions, timeouts, and artifact capture. Decide stable vs. next SDK.
5. **OPR-025/027 — GitHub App:** install on a test org; verify least-privilege token behavior, draft PR creation, webhook signature validation, and branch-protection refusal.
6. **OPR-031 — Realtime room:** connect three clients through a `ProjectRoom` DO with Yjs updates and awareness; test reconnect and offline merge.

Spikes are time-boxed and produce a short decision note appended to the relevant ADR and issue.
