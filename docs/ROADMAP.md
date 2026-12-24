# Roadmap — Operotter.design

| Field | Value |
| --- | --- |
| Status | Proposed; v0.1.0 prototype is the only shipped code |
| Last updated | 2026-12-25 |
| Related | [PRD](PRD.md) · [Architecture](ARCHITECTURE.md) · [Issues](ISSUES.md) · [Competitive analysis](COMPETITIVE_ANALYSIS.md) |

This roadmap turns the [PRD](PRD.md) into six delivery milestones. Each milestone ends with an **exit gate**: a set of demonstrable, tested outcomes. Issues are tracked in [ISSUES.md](ISSUES.md) and published to GitHub from `.github/issues/`.

**Ground rules**

- The current prototype is a visual and interaction shell. Nothing in a later milestone may be presented as working until its exit gate passes.
- Milestones are ordered by dependency, not by team size. Parallel work is possible inside a milestone, but a milestone is not "done" until its exit gate passes.
- Every milestone keeps `npm run build`, `npm run smoke`, `npm run verify:skills`, and `npm run issues:verify` green.
- Scope may be cut at a milestone boundary; it is not cut silently inside an issue. If scope changes, update [PRD.md](PRD.md) and the issue together.
- Dates are deliberately omitted. The roadmap is sequence-based; estimates belong on GitHub milestones once work is staffed.

---

## Milestone summary

| Milestone | Theme | Issues | Exit gate in one line |
| --- | --- | --- | --- |
| **v0.2 — Canvas core** | Replace the static preview with a real, local-first canvas editor | OPR-001 – OPR-008 | A user can open, edit, save, undo, and reload a real multi-page document at 60 fps |
| **v0.3 — Agent runtime** | Make agent runs real, durable, budgeted, and reversible | OPR-009 – OPR-018 | A prompt produces reviewed, reversible canvas patches streamed from a durable run with real usage accounting |
| **v0.4 — Design systems & motion** | Bind design to tokens, components, and motion | OPR-019 – OPR-024 | Edits are token-bound by default and motion can be authored, previewed, and generated |
| **v0.5 — GitHub sync** | Connect canvas work to a real repository safely | OPR-025 – OPR-030 | A canvas change becomes a checked draft PR on a real repo with no force-push path |
| **v0.6 — Collaboration & cloud** | Make it a team product with cloud projects | OPR-031 – OPR-035 | Two or more users collaborate in realtime on cloud-stored projects with roles and audit |
| **v1.0 — Launch readiness** | Harden, package, document, and launch | OPR-036 – OPR-042 | Signed desktop builds, security review, billing, accessibility audit, import/export, and launch docs are complete |

Totals: **42 issues** across **6 milestones** (36 `type:feature`, 4 `type:chore`, 1 `type:security`, 1 `type:docs` — see the live type breakdown and label legend in [ISSUES.md](ISSUES.md)).

---

## v0.2 — Canvas core

**Outcome:** the prototype stops being a static preview. All editing surfaces (canvas, layer tree, inspector, undo/redo, autosave) read and write one validated document. No backend is required.

**Key issues**

| Key | Title | Type |
| --- | --- | --- |
| OPR-001 | Infinite canvas viewport: pan, zoom, fit, minimap | feature |
| OPR-002 | Project document schema v1 with Yjs binding | feature |
| OPR-003 | Scene graph, selection, and layer tree sync | feature |
| OPR-004 | Direct manipulation: drag, resize, snap, align, multi-select | feature |
| OPR-005 | Core tools: frame, shape, pen, text, code/embed | feature |
| OPR-006 | Undo/redo, autosave, and crash recovery | feature |
| OPR-007 | Responsive breakpoints and layout constraints | feature |
| OPR-008 | Canvas performance harness and 60 fps budget tests | chore |

**Exit gate**

- [ ] A new project can be created, edited across at least two pages with 200+ nodes, closed, reopened, and recovered after a simulated crash with zero data loss.
- [ ] Pan, zoom, select, drag, resize, align, and snap work at 60 fps p95 on 1,000 nodes in the benchmark scene, with numbers recorded in CI.
- [ ] Undo/redo is origin-aware: a user undo does not reorder or discard unrelated changes, and an agent-origin transaction (later) is grouped separately.
- [ ] The existing smoke suite still passes, and new smoke checks cover viewport, selection, tools, persistence, and recovery.
- [ ] Document schema v1 is documented with a migration test fixture; opening an unknown newer schema shows a read-only message instead of corrupting data.

**Proposed / not yet real:** anything requiring a server. Agent simulation in `AgentPanel.tsx` stays clearly labelled until v0.3.

**Tracking:** GitHub milestone `v0.2 — Canvas core`.

---

## v0.3 — Agent runtime

**Outcome:** a prompt runs through a durable, budgeted state machine with real context assembly and produces reviewable, reversible canvas patches. Sandbox checks (later used by GitHub delivery) exist in basic form.

**Key issues**

| Key | Title | Type |
| --- | --- | --- |
| OPR-009 | Model provider gateway with BYO keys and OAuth connections | feature |
| OPR-010 | Durable agent sessions on Cloudflare Agents SDK + Durable Objects | feature |
| OPR-011 | Multi-agent orchestration: planner, designer, reviewer | feature |
| OPR-012 | Canvas mutation protocol and reversible patch engine | feature |
| OPR-013 | Agent context assembly: selection, page, tokens, repo summary | feature |
| OPR-014 | Streamed run progress with pause, cancel, resume, reconnect | feature |
| OPR-015 | Design review and accessibility comment generation | feature |
| OPR-016 | Prompt and eval regression harness | chore |
| OPR-017 | Sandbox preview builds on Cloudflare Sandbox | feature |
| OPR-018 | Usage limits, quotas, and cost telemetry | feature |

**Exit gate**

- [ ] A run survives a client disconnect and a Durable Object restart, replays from a cursor, and can be paused/cancelled within one event latency.
- [ ] Every mutating agent action is a schema-validated patch; stale patches cannot auto-apply; undo of an approved patch restores the exact prior document hash.
- [ ] Provider keys and tokens never appear in client bundles, logs, D1 rows, or error reports (verified by a test that scans recorded logs).
- [ ] The eval suite runs against at least two fixture prompts/projects and blocks releases below the agreed pass threshold.
- [ ] Per-run token/tool/time budgets stop runaway loops; usage records reconcile against provider-reported usage (or are marked estimated).
- [ ] `AgentPanel.tsx`'s timer simulation is removed and replaced by the real run stream; no fake run remains.

**Open decisions (must close here):** provider matrix for v0.3 (OPR-009), stable vs. next Sandbox SDK (OPR-017, ADR-010), and the subscription/OAuth ToS review before any non-API-key adapter ships.

**Tracking:** GitHub milestone `v0.3 — Agent runtime`.

---

## v0.4 — Design systems & motion

**Outcome:** the canvas is design-system-native and supports real motion authoring and preview, including agent-generated motion.

**Key issues**

| Key | Title | Type |
| --- | --- | --- |
| OPR-019 | Design token store and style inspector bindings | feature |
| OPR-020 | Component library, instances, variants, and props | feature |
| OPR-021 | Design system import/export (CSS variables, Tailwind, JSON tokens) | feature |
| OPR-022 | Motion inspector: timeline, easing, duration, preview | feature |
| OPR-023 | Agent-driven motion generation | feature |
| OPR-024 | SVG/icon editor and glass/shader effect pipeline | feature |

**Exit gate**

- [ ] Inspector edits in the prototype write token-bound values to real nodes; raw (unbound) values are explicitly flagged.
- [ ] A component with variants and props updates all instances when edited; detach/override survives undo and reload.
- [ ] Tokens round-trip through at least CSS variables and W3C JSON format without lossy renames; import conflicts are surfaced, not silently overwritten.
- [ ] Motion tracks play in a dedicated preview at correct timing and respect reduced-motion settings; agent-proposed motion is reviewable as a patch.
- [ ] The style/motion controls that were local-only in `AgentPanel.tsx` are either removed or wired to the document.

**Tracking:** GitHub milestone `v0.4 — Design systems & motion`.

---

## v0.5 — GitHub sync

**Outcome:** code leaves Operotter only through a reviewed, checked draft PR. The GitHub integration is least-privilege and refuses unsafe paths.

**Key issues**

| Key | Title | Type |
| --- | --- | --- |
| OPR-025 | GitHub App auth, installation, repo and branch picker | feature |
| OPR-026 | Repository indexing for pages, routes, components, tokens | feature |
| OPR-027 | Codegen pipeline: canvas patch to source diff | feature |
| OPR-028 | Draft PR flow with diff preview and checks | feature |
| OPR-029 | Branch sync, conflict resolution, and safe push rules | feature |
| OPR-030 | Preview deployments and visual diff | feature |

**Exit gate**

- [ ] Installing the app on a test repository with minimal permissions works; disconnecting revokes access and clears cached tokens.
- [ ] Repo indexing identifies routes, components, and tokens on a fixture repository within the time budget and refreshes on push webhooks.
- [ ] A canvas edit produces a minimal source diff; the sandbox runs the repo's configured checks; a draft PR is created with diff and check results attached.
- [ ] If the remote branch moves, delivery fails with a clear conflict state and offers re-plan; a code-level test proves no force-push path exists.
- [ ] Branch protection on the default branch is honored; Operotter never attempts a direct default-branch write.
- [ ] Webhook signatures are verified and duplicate deliveries are idempotent.

**Tracking:** GitHub milestone `v0.5 — GitHub sync`.

---

## v0.6 — Collaboration & cloud

**Outcome:** Operotter is a multi-user product. Projects can live in the cloud, sync in realtime, carry comments, and be shared safely with guests.

**Key issues**

| Key | Title | Type |
| --- | --- | --- |
| OPR-031 | Realtime multiplayer and presence via Durable Objects + Yjs | feature |
| OPR-032 | Comments, mentions, review mode, and notifications | feature |
| OPR-033 | Share links, roles, and guest access | feature |
| OPR-034 | Workspace tenancy, RBAC, and audit log | feature |
| OPR-035 | Cloud project storage, asset pipeline (R2), and backups | feature |

**Exit gate**

- [ ] Three clients edit the same cloud project concurrently through `ProjectRoom`; offline edits merge on reconnect without loss; presence clears on disconnect.
- [ ] Anonymous and signed-in share-link access works with expiry/passcode options; revoked links stop working immediately; public share actions are rate-limited and Turnstile-protected where applicable.
- [ ] Authorization tests cover every role × action pair across workspaces; cross-tenant access attempts fail.
- [ ] Comment threads anchor to nodes/pages, survive edits and reload, and mention notifications send through Cloudflare Email Service with unsubscribe.
- [ ] Cloud assets are content-hashed in R2 with signed access; snapshot backup and a restore drill succeed within the documented RTO.
- [ ] Audit log records membership, role, delivery, and share-link changes.

**Tracking:** GitHub milestone `v0.6 — Collaboration & cloud`.

---

## v1.0 — Launch readiness

**Outcome:** the product can be installed, paid for, audited, and supported. Launch scope is complete and documented.

**Key issues**

| Key | Title | Type |
| --- | --- | --- |
| OPR-036 | Tauri packaging, auto-update, deep links, offline queue | feature |
| OPR-037 | Security hardening: secrets vault, CSP, SSRF, sandboxing, threat model, license scan | security |
| OPR-038 | Billing, plans, entitlements, and Pro upgrade | feature |
| OPR-039 | Accessibility audit and full keyboard model | chore |
| OPR-040 | Observability, SLOs, error reporting, analytics, and feature flags | chore |
| OPR-041 | Figma import/export fidelity | feature |
| OPR-042 | Launch website, onboarding, demo project, docs, and project license decision | docs |

**Exit gate**

- [ ] Signed installers for supported desktop platforms install, launch, auto-update, and roll back; deep links open the right project; offline edits queue and sync.
- [ ] The security review closes all P0/P1 findings: external secret vault, strict CSP, SSRF validation, sandbox egress limits, dependency and license scan, and an incident runbook.
- [ ] Billing entitlements gate paid features correctly; failed payments downgrade safely; webhook handling is idempotent and tested.
- [ ] Accessibility audit on core flows passes with no critical/serious issues; the app is fully operable by keyboard.
- [ ] SLO dashboards, alerts, and feature-flag kill switches are live with owners.
- [ ] Figma frames/components/tokens import with a measured fidelity report; export round-trips basic structures.
- [ ] The launch site, onboarding, demo project, user docs, and a chosen project license are published. (No project license exists yet; see OPR-042.)

**Tracking:** GitHub milestone `v1.0 — Launch readiness`.

---

## Cross-milestone dependencies

```mermaid
flowchart LR
  M2["v0.2 Canvas core"] --> M3["v0.3 Agent runtime"]
  M2 --> M4["v0.4 Design systems & motion"]
  M3 --> M4
  M3 --> M5["v0.5 GitHub sync"]
  M4 --> M5
  M2 --> M6["v0.6 Collaboration & cloud"]
  M3 --> M6
  M5 --> M7["v1.0 Launch readiness"]
  M6 --> M7
```

| Dependency | Why |
| --- | --- |
| OPR-002 → OPR-003, OPR-004, OPR-006, OPR-012, OPR-031 | Nothing can be edited, patched, undone, or synced without the document schema. |
| OPR-001 → OPR-004, OPR-008 | Manipulation and performance budgets need the viewport and engine spike. |
| OPR-009 → OPR-010, OPR-011, OPR-013 | The gateway and provider adapters are the only path to models. |
| OPR-010 → OPR-014, OPR-016, OPR-018 | Streaming, evals, and metering read run state. |
| OPR-012 → OPR-023, OPR-027 | Motion and codegen changes flow through the patch contract. |
| OPR-019 → OPR-021, OPR-027 | Tokens must exist before import/export or token-aware codegen. |
| OPR-025, OPR-026 → OPR-027, OPR-028 | Delivery needs the GitHub App and repo index. |
| OPR-031, OPR-035 → OPR-033, OPR-034, OPR-038 | Sharing, RBAC, and paid cloud plans need rooms and cloud storage. |
| OPR-037 → v1.0 launch | Security hardening is a release blocker, not a follow-up. |

## Explicitly out of scope for v1.0

- Native mobile apps (the web client is responsive; a canvas editor on phones is not a target).
- Self-hosted control plane (interfaces should stay swappable, but no self-host packaging is promised).
- Local/offline model execution (post-v1; requires a desktop-local gateway).
- Real-time co-editing of source code inside Operotter (the repository remains the code surface; Operotter produces diffs and PRs).
- 3D/AR authoring, video editing, or a general-purpose prototyping logic language unless a future PRD revision adds them.
- Marketplace for third-party agents/templates.

## How roadmap changes are made

1. Open an issue (or comment on an existing one) describing the scope change and which exit gate or PRD requirement it affects.
2. Update [PRD.md](PRD.md) if requirements or acceptance criteria change.
3. Update the affected seed under `.github/issues/`, run `npm run issues:render` and `npm run issues:verify`, then `npm run issues:publish` to sync GitHub.
4. Never mark a milestone complete until its exit gate has evidence linked from the issues.
