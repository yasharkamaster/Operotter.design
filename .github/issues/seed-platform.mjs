// Seed issues for milestones v0.6 — Collaboration & cloud, and v1.0 — Launch readiness.

export default [
  // ───────────────────────── v0.6 — Collaboration & cloud ─────────────────────────
  {
    key: 'OPR-031',
    title: 'Realtime multiplayer and presence via Durable Objects + Yjs',
    milestone: 'v0.6 — Collaboration & cloud',
    labels: ['type:feature', 'area:collab', 'area:cloud', 'priority:P0'],
    context:
      'The prototype shows a fake presence cursor. Once documents are CRDTs (OPR-002), realtime collaboration becomes a transport problem: a per-project Durable Object room that relays Yjs updates, manages awareness/presence, persists updates, and supports offline reconnection.',
    scope: [
      '`ProjectRoom` Durable Object with y-websocket-compatible protocol: auth on upgrade, workspace/project authorization, update size/rate limits, persistence of updates (SQLite-backed DO storage, batched), sequence acknowledgment.',
      'Awareness relay: cursors, selections, user colors, typing indicators; ephemeral, cleared on disconnect.',
      'Client sync engine: connect/disconnect, offline queue replay, reconnect backoff, sync status states ("Syncing…", "Saved", "Offline"), no local update loss on conflict.',
      'Invite/membership gate: only authorized members can connect; read-only role connections receive updates but cannot write.',
      'Snapshot coordination: periodic compaction and on-demand named snapshots to R2 with metadata in D1 (together with OPR-035).',
      'Load/latency test: three clients editing concurrently plus reconnect/offline merge scenario; record results.',
    ],
    acceptance: [
      'Three clients editing the same document concurrently converge with no lost updates; presence appears and clears correctly.',
      'A client that edits offline merges on reconnect without discarding either side’s work, and sync status is accurate throughout.',
      'Unauthorized users cannot open a room socket or read updates; read-only members cannot mutate the document.',
      'Oversized or malformed updates are rejected without crashing the room; room state reloads correctly after DO restart.',
      'Sync latency and memory at the agreed node count are documented against budgets.',
    ],
    technical:
      'Load the `durable-objects` skill before coding. Use hibernatable WebSockets for idle rooms per `docs/ARCHITECTURE.md` §5. Auth via short-lived room token minted by the API, checked on WebSocket upgrade. Awareness data is never persisted as document content. Local-first remains the rule: cloud sync never blocks local editing.',
    dependencies: 'OPR-002, OPR-010 (DO/Worker infrastructure), OPR-034 (auth/RBAC for membership checks); OPR-035 for sharing cloud storage.',
    outOfScope: [
      'Real-time co-editing of source code files.',
      'Voice/video or screen sharing.',
      'Peer-to-peer transport without a server.',
    ],
  },
  {
    key: 'OPR-032',
    title: 'Comments, mentions, review mode, and notifications',
    milestone: 'v0.6 — Collaboration & cloud',
    labels: ['type:feature', 'area:collab', 'priority:P1'],
    context:
      'Review is a core design-team loop. Agent review comments (OPR-015) established anchored comment data; this issue adds human threads, mentions, a review mode that filters unresolved feedback, and email/in-app notifications.',
    scope: [
      'Comment threads anchored to nodes/pages/zones with replies, resolve/reopen, emoji/reaction optional, and author/role metadata; anchoring robust to edits (documented behavior when anchored node is deleted).',
      'Mentions (`@member`) with autocomplete and mention notifications; assignment to members optional.',
      'Review mode: filter pins/list by unresolved, severity, author, or agent/human; keyboard navigation between comments.',
      'Notification delivery: in-app inbox + email through Cloudflare Email Service (transactional templates, user preferences, unsubscribe), respecting workspace permissions — never include document content beyond a minimal summary.',
      'Realtime updates for comments via the `ProjectRoom` DO; offline comment creation queues.',
      'Persistence and tests for threads, mentions, permissions, and notification dedupe.',
    ],
    acceptance: [
      'Comments and replies sync live between clients, persist in the document, and survive reload and undo rules documented for comment ops.',
      'Mentions notify only users with access to the project, once per mention, with working unsubscribe/preferences.',
      'Review mode filters and navigates comments accurately across breakpoints/pages.',
      'Deleting an anchored node marks its thread orphaned rather than silently deleting feedback.',
      'Email delivery is verified in a test/staging configuration with domain authentication notes.',
    ],
    technical:
      'Load the `cloudflare-email-service` skill before implementing email. Comment ops use the document patch/command pipeline so agent and human comments share storage and undo semantics. Rate-limit comment creation and emails. Avoid sending email bodies containing sensitive design content by default; link to the project instead.',
    dependencies: 'OPR-015 (comment model/heuristics), OPR-031 (realtime transport), OPR-034 (membership), OPR-035 (cloud projects). Email domain setup is a prerequisite for delivery tests.',
    outOfScope: [
      'Slack/Teams integrations (post-v1 unless trivial via webhooks).',
      'Full approval workflows with regulated sign-off.',
    ],
  },
  {
    key: 'OPR-033',
    title: 'Share links, roles, and guest access',
    milestone: 'v0.6 — Collaboration & cloud',
    labels: ['type:feature', 'area:collab', 'area:security', 'priority:P1'],
    context:
      'The prototype has a Share modal that copies a link (where supported) but there is no sharing backend. Teams need to share a project read-only or for commenting with external guests, safely and revocably, with abuse protection on public surfaces.',
    scope: [
      'Share-link creation/revocation with high-entropy tokens stored hashed; options: view-only or comment, expiry, optional passcode, optional domain/email restriction.',
      'Guest access flow: unauthenticated or minimally authenticated visitors can view an interactive read-only canvas (and comment if allowed) without seeing other workspace data.',
      'Abuse protection: rate limits, Turnstile on public/guest actions (sign-in for commenting, passcode attempts, comment submission where applicable) with server-side Siteverify.',
      'Access audit events for link create/revoke/view/comment actions; owner visibility of active links.',
      'Role enforcement on every shared-project API and room socket; immediate revocation.',
      'Replace the prototype Share modal’s fake behavior with real link issuance and state.',
    ],
    acceptance: [
      'A viewer link opens a read-only project; a comment link allows commenting without edit rights; revoked or expired links fail immediately.',
      'Share tokens are never stored in plaintext and cannot be enumerated (tests + rate-limit checks).',
      'Turnstile-protected guest actions validate tokens server-side with action/hostname checks; invalid tokens are rejected.',
      'Guests cannot access workspace metadata, other projects, or agent run endpoints beyond what the link permits.',
      'Share modal shows real state (active/expired/revoked, last viewed) and errors are accurate.',
    ],
    technical:
      'Load the `turnstile-spin` skill before implementing Turnstile. Tokens: 256-bit random, hashed at rest, constant-time compare not needed for random hashes but use parameterized lookups. Public share page should run with restrictive CSP and no third-party scripts beyond what is essential. Comment-only guests are represented as scoped principals in RBAC checks.',
    dependencies: 'OPR-031, OPR-034, OPR-035, OPR-032 (for comment-enabled links).',
    outOfScope: [
      'Public marketplace/gallery of shared designs.',
      'Custom domains for share pages (post-v1).',
    ],
  },
  {
    key: 'OPR-034',
    title: 'Workspace tenancy, RBAC, and audit log',
    milestone: 'v0.6 — Collaboration & cloud',
    labels: ['type:feature', 'area:collab', 'area:security', 'area:cloud', 'priority:P0'],
    context:
      'Cloud projects, GitHub bindings, and agent runs need a clear tenant boundary and role model. Without server-side authorization on every query, one IDOR or missing check exposes another customer’s work.',
    scope: [
      'Data model and migrations: users, workspaces, memberships, projects, invitations; workspace-scoped queries everywhere.',
      'Roles and permission matrix (Owner, Admin, Editor, Commenter, Viewer at minimum) covering project read/write, agent runs, GitHub binding/delivery, members, billing, share links.',
      'Auth session flow (sign-in, session cookies HttpOnly/Secure/SameSite, CSRF protection for state-changing requests, session revocation) using the chosen identity method — decide and record method in an ADR.',
      'Invitations via Cloudflare Email Service with expiring single-use tokens; accepting joins the workspace with the invited role.',
      'Authorization middleware/policy module with deny-by-default, plus an integration test matrix covering every role × action pair and cross-workspace access attempts.',
      'Append-only audit log for membership, role, project, binding, delivery, share-link, and billing-relevant changes (who, what, when, correlation ID).',
    ],
    acceptance: [
      'Every API route and room socket enforces workspace scoping; the cross-tenant test suite passes.',
      'Role × action permission matrix is implemented and tested; role changes take effect on the next request.',
      'Session cookies are HttpOnly/Secure/SameSite, CSRF-protected, and revocable; sign-out invalidates sessions.',
      'Invitation emails are single-use, expire, and cannot escalate role beyond inviter permissions.',
      'Audit log entries are queryable by workspace admins and contain no secrets or document content.',
    ],
    technical:
      'Load the `cloudflare-email-service` and `workers-best-practices` skills. Choose an auth approach explicitly (for example GitHub OAuth for identity + own session layer, or email magic links); record the ADR. Do not roll bespoke password storage. Opaque IDs (ULID/UUID) plus server-side ownership checks. Rate-limit auth endpoints.',
    dependencies: 'Foundational — should start early in v0.6 alongside OPR-031/OPR-035. OPR-025 (GitHub App) may supply identity linking.',
    outOfScope: [
      'Enterprise SSO/SAML/SCIM (post-v1).',
      'Granular per-node permissions.',
    ],
  },
  {
    key: 'OPR-035',
    title: 'Cloud project storage, asset pipeline in R2, and backups with restore drills',
    milestone: 'v0.6 — Collaboration & cloud',
    labels: ['type:feature', 'area:cloud', 'area:collab', 'priority:P0'],
    context:
      'Cloud projects need durable storage beyond the realtime room: metadata in D1, blobs/assets/snapshots/artifacts in R2, a safe asset upload pipeline, and tested backups so a bad deploy or deletion does not lose customer work.',
    scope: [
      'D1 schema for projects, snapshots metadata, assets metadata, and workspace storage usage; R2 buckets/prefixes per environment with lifecycle rules.',
      'Project snapshot service: compacted document snapshots on schedule and on demand, hashed and addressable, listed in project history; restore to a new or existing project.',
      'Asset pipeline: upload via signed URL or API, MIME/magic-byte validation, size limits, SVG sanitization, content-hash keys, signed read URLs with expiry; variant/thumbnail generation where feasible.',
      'Client sync integration: snapshot acknowledgment, offline/reconnect behavior with `ProjectRoom`, and project list/dashboard backed by real API.',
      'Backups and restore: documented RPO/RTO, D1 recovery procedure, R2 versioning/lifecycle, and a restore drill test restoring a deleted project and asset.',
      'Storage quotas per workspace wired to entitlements (usage tracking; plan enforcement via OPR-018/OPR-038).',
    ],
    acceptance: [
      'A cloud project persists documents, snapshots, and assets across room restarts and can be restored from snapshot to a new project with identical document hash and working asset links.',
      'Malicious uploads (script SVG, oversize file, mismatched MIME, path traversal filename) are rejected; stored keys are hashed, not user-controlled paths.',
      'Signed URLs expire and unauthorized users cannot fetch assets.',
      'The restore drill is automated or scripted and documented; results are linked from this issue before the milestone exits.',
      'Storage usage per workspace is tracked and visible to admins.',
    ],
    technical:
      'Load the `workers-best-practices` skill. Never store large blobs in D1. Use `crypto.subtle` hashing/signing per Cloudflare guidance. R2 lifecycle rules expire temporary delivery/preview artifacts. Document backup cadence and retention in `docs/ARCHITECTURE.md` §9.3/§10.3. Deleting user data must be confirmed and follow the retention policy.',
    dependencies: 'OPR-002, OPR-006 (snapshots/hashing), OPR-031 (room snapshot coordination), OPR-034 (tenancy for quotas/ownership).',
    outOfScope: [
      'Multi-region active-active replication.',
      'Bring-your-own-bucket storage for customers.',
    ],
  },

  // ───────────────────────── v1.0 — Launch readiness ─────────────────────────
  {
    key: 'OPR-036',
    title: 'Tauri packaging, auto-update, deep links, and offline queue',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:feature', 'area:desktop', 'priority:P0'],
    context:
      '`src-tauri/` is a debug shell with basic bundle metadata; there are no signed releases, updater, deep links, or offline sync queue. A desktop product must install cleanly, update safely, open project/auth links, and keep working offline.',
    scope: [
      'Release builds for supported desktop platforms (document target OS/architectures) with code signing/notarization as required per platform.',
      'Auto-updater with signed update manifest, staged rollout, background download, and rollback to previous version on failure; document the process.',
      'Deep links / protocol handler for project, share, and auth callbacks with allowlisted route parsing.',
      'Offline queue: offline edits and queued agent/share actions sync when connectivity returns; clear offline indicator and conflict-safe replay.',
      'Tauri capabilities/permissions minimized to what features need; CSP locked down for the desktop webview.',
      'Local project file association (`.operotter`) and recent-projects list; crash reporting hookup with explicit consent per OPR-040.',
      'Release notes and versioning workflow tied to `CHANGELOG.md`.',
    ],
    acceptance: [
      'Signed installers build from CI on the supported platforms and pass an install → launch → edit → update → rollback test.',
      'Malformed or tampered update manifests are rejected; update signatures are verified before install.',
      'Deep links open the intended project/auth flow and reject unknown or injected routes.',
      'Offline edits queue and sync on reconnect with no data loss in the test scenario.',
      'Capability review confirms the webview cannot access arbitrary filesystem paths or shell.',
    ],
    technical:
      'Follow Tauri 2 updater/signing documentation and keep signing keys in CI secrets only. Load the `workers-best-practices`/Tauri guidance as relevant; this repo already has `src-tauri/` config. Deep-link route parsing must not trust arbitrary URLs. The desktop client remains local-first; cloud features degrade gracefully.',
    dependencies: 'OPR-006 (local persistence), OPR-031/OPR-035 (cloud sync), OPR-037 (CSP/security hardening), OPR-040 (crash reporting consent).',
    outOfScope: [
      'Mobile app stores.',
      'Linux distro-specific packaging beyond one standard format if not required for launch.',
    ],
  },
  {
    key: 'OPR-037',
    title: 'Security hardening: secrets vault, CSP, SSRF, sandboxing, threat model, and license scan',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:security', 'area:security', 'priority:P0'],
    context:
      'Operotter handles model credentials, GitHub repository access, customer documents, and untrusted repo/model output. This issue is the release-blocking security workstream that verifies the trust boundaries in `docs/ARCHITECTURE.md` §9 before public launch.',
    scope: [
      'Externalize and audit the secrets vault (provider keys, GitHub App key, webhook secrets, signing keys) with rotation/revocation procedures and access logging.',
      'Strict CSP for web/desktop plus security headers (HSTS, frame-ancestors, referrer policy, permissions policy); dependency and supply-chain review (lockfiles, pinned CI actions, `npm audit`, SBOM artifact).',
      'SSRF validation review across all user-supplied URLs (provider base URLs, preview/share fetches, webhooks) with tests for loopback/private/link-local/redirect attacks.',
      'Sandbox hardening review: egress restrictions, no secrets in env, resource/time limits, artifact sanitization; document residual risks.',
      'Threat model review and penetration-test style suite: prompt injection via repo/attachments, secret exfiltration, IDOR/cross-tenant, share-link abuse, XSS in rendered content/SVG, CSRF, file upload attacks.',
      'License scan of application and vendored dependencies/skills (including `third_party/licenses/`) with third-party notices complete.',
      'Incident response runbooks (leaked credential rotation, GitHub App compromise, sandbox escape suspicion, data deletion request) and a security contact/disclosure policy aligned with `SECURITY.md`.',
    ],
    acceptance: [
      'All P0/P1 findings from the review and test suite are closed or explicitly accepted with owner and rationale before launch.',
      'Security headers/CSP pass an automated scan in preview/production; no inline script exemptions are added without ADR.',
      'SSRF and upload attack test suites are in CI and passing.',
      'Secret scanning and dependency/license checks run in CI and fail closed.',
      'Runbooks and disclosure process are published in `docs/` and linked from `SECURITY.md`.',
    ],
    technical:
      'Load the `workers-best-practices`, `cloudflare-one`, and `turnstile-spin` skills as relevant. Treat model and repo output as untrusted data everywhere (no permission expansion). Use least-privilege bindings in `wrangler.jsonc`. Coordinate with OPR-009, OPR-017, OPR-029, OPR-033, and OPR-034; this issue verifies them end-to-end rather than replacing them.',
    dependencies: 'OPR-009, OPR-017, OPR-025, OPR-029, OPR-033, OPR-034, OPR-035, OPR-036.',
    outOfScope: [
      'Third-party formal certifications (SOC 2/ISO 27001) — can follow after launch.',
      'Bug bounty program launch (recommended post-launch).',
    ],
  },
  {
    key: 'OPR-038',
    title: 'Billing, plans, entitlements, and Pro upgrade',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:feature', 'area:growth', 'area:cloud', 'priority:P0', 'needs:decision'],
    context:
      'Usage metering (OPR-018) and workspace quotas (OPR-035) exist, but there is no way to pay, upgrade, or enforce plan features. Billing must be idempotent, tamper-resistant, and degrade safely when payment fails.',
    scope: [
      'Plan definitions (Free and Pro at minimum) with entitlement matrix: agent run limits, cloud projects, storage, history retention, preview builds, collaboration seats/features.',
      'Billing provider integration decision (ADR) and implementation: checkout, customer portal, subscription state stored on workspace.',
      'Entitlement service used by API/run runtime/UI: enforce limits server-side, show remaining usage, and present upgrade prompts in-product.',
      'Webhook handling with signature verification, idempotency by event ID, and retry-safe state transitions; only verified payment events grant entitlements.',
      'Failed payment/dunning flow: grace state, downgrade to Free limits without deleting user data, clear UI messaging.',
      'Test-mode billing flow with test cards and entitlement tests; refund/cancellation behavior documented.',
    ],
    acceptance: [
      'A workspace can upgrade to Pro in test mode, entitlements increase immediately after verified webhook, and usage limits enforce correctly.',
      'Replayed or forged billing webhooks do not grant entitlements; duplicate events are idempotent.',
      'Cancellation/failed payment downgrades safely with no data loss and accurate UI messaging.',
      'Free workspace limits are enforced server-side with clear upgrade errors.',
      'Billing state is visible to workspace owners and recorded in audit events without storing card data.',
    ],
    technical:
      'Do not store card data; use provider-hosted checkout/portal. Load the `workers-best-practices` skill. Decide provider as an ADR weighing fees, merchant-of-record vs. payment processor, and required global tax handling. Entitlements must be derived from the stored subscription state, never trusted from the client.',
    dependencies: 'OPR-018 (usage), OPR-034 (workspaces/roles), OPR-035 (storage quotas).',
    outOfScope: [
      'Usage-based per-token billing for model calls in v1 (meter first; revisit after launch).',
      'Enterprise invoicing/contracts workflow.',
      'Affiliate/referral programs.',
    ],
  },
  {
    key: 'OPR-039',
    title: 'Accessibility audit and full keyboard model',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:chore', 'area:canvas', 'area:developer-experience', 'priority:P0'],
    context:
      'The app chrome is mostly semantic, but the canvas is pointer-first and the prototype has no complete keyboard model. A design tool cannot ship without keyboard operability, screen-reader access to core flows, sufficient contrast, and reduced-motion support (including the canvas itself).',
    scope: [
      'Automated axe checks across core flows (project open, canvas editing, layer tree, inspector, agent panel, share/PR modals) in CI and smoke tests.',
      'Full keyboard model: focus order, skip links, shortcuts for tools/panels/selection/nudge/undo/zoom, roving tabindex or equivalent in layer tree and lists, visible focus styles, escape/cancel consistency, no keyboard traps.',
      'Canvas accessibility: node tree exposed through accessible layer tree/list with roles and names; keyboard move/resize alternatives; announcements for selection changes and agent stream updates.',
      'Screen-reader pass on at least the primary flows with documented results and fixed issues.',
      'Color contrast audit of design tokens/UI chrome; reduced-motion handling across editor UI and motion preview (respecting OS pref).',
      'Accessibility statement/limitations documented for users.',
    ],
    acceptance: [
      'Automated checks report zero critical/serious issues on core flows in CI.',
      'Every core flow can be completed by keyboard alone, verified by a documented manual test script.',
      'Layer tree and selection expose names/roles/states to assistive technology; agent streaming announcements are polite and non-spammy.',
      'Reduced-motion preference disables non-essential animation in the app and preview.',
      'Audit report, fixes, and remaining limitations are published in `docs/`.',
    ],
    technical:
      'Load the `frontend-design` skill for implementation quality and reuse existing tokens in `src/styles.css`. Do not rely solely on automated tools; manual keyboard/screen-reader passes are required. Avoid `tabindex > 0`; use semantic elements before ARIA. Canvas text editing overlay should be a real accessible input.',
    dependencies: 'OPR-014 (agent UI), OPR-022 (motion preview), OPR-033 (share pages), OPR-036 (desktop webview); can start audit earlier and track findings here.',
    outOfScope: [
      'WCAG certification by an external auditor (recommended post-launch).',
      'Accessibility of user-generated designs (though review heuristics in OPR-015 help).',
    ],
  },
  {
    key: 'OPR-040',
    title: 'Observability, SLOs, error reporting, analytics, and feature flags',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:chore', 'area:cloud', 'area:developer-experience', 'priority:P1'],
    context:
      'Before launch, the team needs to know when things break and how well core flows perform, without leaking customer content. This issue adds structured logs, traces, SLOs/alerts, privacy-respecting error reporting and analytics, and kill switches.',
    scope: [
      'Structured logging and correlation IDs propagated client → API → DO → sandbox → GitHub; redaction rules for headers, prompts, and content.',
      'Distributed tracing spans for API routes, run steps, model calls, sandbox jobs, and GitHub operations; dashboard views for the metrics in `docs/ARCHITECTURE.md` §10.2.',
      'SLO definitions and alerting: API availability/p95 latency, run first-token latency and failure rate by provider, queue depth/age, room errors, sync lag, PR success rate.',
      'Error reporting in client and workers with consent/notice, source maps upload, grouping, and no document/prompt content in payloads.',
      'Privacy-respecting product analytics with an explicit event schema (no design content/PII), retention policy, and opt-out where required.',
      'Feature flags/kill switches for agent runs, codegen, PR creation, sandbox, and collaboration, with owners and expiry dates; admin toggle endpoint protected by RBAC.',
    ],
    acceptance: [
      'An injected failing request produces a correlated log/trace visible in the dashboard with a support-usable correlation ID and no secret/content leakage.',
      'Each defined SLO has a dashboard and an alert with a tested notification path.',
      'Error reports exclude document content, prompts, and credentials (verified by inspecting payloads in tests).',
      'Analytics events match the documented schema; opting out stops collection.',
      'Kill switches disable their respective features within one config propagation window and are covered by smoke/manual checks.',
    ],
    technical:
      'Use Cloudflare Workers observability/logpush/tail where applicable plus a chosen error/analytics provider; keep vendor choice swappable. Sampling should not hide all errors. Alerts need owners — do not create alert noise without runbook links. Load the `workers-profiling` skill if investigating CPU/memory issues with deployment evidence.',
    dependencies: 'OPR-010, OPR-031, OPR-035, OPR-036 (client reporting); coordinate with OPR-037 for privacy.',
    outOfScope: [
      'Building a full customer-facing analytics product.',
      'On-call rotation tooling or status page vendor selection if not needed for launch.',
    ],
  },
  {
    key: 'OPR-041',
    title: 'Figma import and export fidelity',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:feature', 'area:canvas', 'area:design-system', 'priority:P1', 'needs:decision'],
    context:
      'Teams evaluating Operotter usually have existing Figma files. Import is an adoption lever; export is an escape hatch that builds trust. This issue delivers a measured, honest import/export rather than an overpromised "one-click migration".',
    scope: [
      'Choose and record the import path (Figma REST API file import with user token, plugin export JSON, or file paste) in an ADR considering terms of service and rate limits.',
      'Import mapping: pages, frames, auto-layout basics, shapes, text styles, fills/strokes/effects subset, components/instances (basic), variables/tokens (where accessible), images.',
      'Fidelity report: imported counts, approximations, unsupported features, and linked warnings per node — shown to the user, never hidden.',
      'Export: canvas → Figma-compatible structure via the chosen supported path with documented subset, preserving frames, text, components, and token-bound colors where feasible.',
      'Round-trip tests with a public/synthetic Figma fixture and snapshot comparisons for supported features.',
      'Documentation of supported matrix and known limitations.',
    ],
    acceptance: [
      'A representative Figma file imports with frames, text, components, and tokens mapped; unsupported items appear in the fidelity report.',
      'Import is idempotent and safe on large files (size/time limits with progress and cancel).',
      'Export round-trips supported structures with measured fidelity documented in tests.',
      'Access tokens are never stored in logs or client responses and can be used once-off for import without workspace-wide storage.',
      'Fidelity matrix and limitations are documented in `docs/`.',
    ],
    technical:
      'Load the `reverse-engineer-anything` skill only if analyzing exported formats/plugin payloads from evidence is required; otherwise follow public schema documentation. Import maps into the OPR-002 document via validated commands so it is undoable as one operation. Be conservative with auto-layout mapping and flag approximations.',
    dependencies: 'OPR-019, OPR-020, OPR-022, OPR-024; benefits from OPR-005 tools complete.',
    outOfScope: [
      'Live bidirectional sync with Figma files.',
      'Figma plugin publishing or Slides/Figma Make content.',
      'Adobe XD/Sketch/Illustrator import.',
    ],
  },
  {
    key: 'OPR-042',
    title: 'Launch website, onboarding, demo project, user docs, and project license decision',
    milestone: 'v1.0 — Launch readiness',
    labels: ['type:docs', 'area:growth', 'area:docs', 'priority:P0', 'needs:decision', 'good first issue'],
    context:
      'The repository has no project license yet, the README is developer-focused, and there is no onboarding or user documentation. Launch needs a truthful public surface that clearly distinguishes shipped features from planned/simulated behavior, plus a license decision for the project.',
    scope: [
      'Decide and add the project license (for example MIT, Apache-2.0, or AGPL-3.0 — requires owner decision; record rationale in README/`docs/`). Verify compatibility with all third-party skill licenses in `third_party/licenses/` and `THIRD_PARTY_NOTICES.md`.',
      'Launch/waitlist page (within this repo or a documented sub-site) with accurate product story, real screenshots from current builds, and clearly labelled roadmap; waitlist form protected by Turnstile and Cloudflare Email Service confirmation if hosted.',
      'First-run onboarding: create/open project, connect a model provider, try the agent, connect GitHub (when available) — with honest empty/disabled states where a feature is not yet available in the build.',
      'Demo project fixture that showcases canvas, tokens, components, motion, and a sample agent run result; linked from onboarding and docs.',
      'User docs: getting started, canvas shortcuts, agent runs and approvals, GitHub delivery, share links, billing/plans, FAQ, troubleshooting, accessibility statement link.',
      'README refresh: current status matrix (real vs. simulated vs. planned), repo map, quick start, links to PRD/roadmap/issues.',
    ],
    acceptance: [
      'A license file exists at repository root and is referenced by README and `package.json`; third-party notices remain accurate. (Until this lands, the repo is public without a license.)',
      'Launch page claims match shipped functionality with no simulated feature presented as production.',
      'A new user can complete onboarding with a demo project and understand exactly which steps are available in their build.',
      'User docs cover all shipped flows and are linked from the app/README; broken-link check passes.',
      'Demo project opens cleanly and exercises the listed features without console errors.',
    ],
    technical:
      'Keep launch content in-repo unless a separate site is explicitly chosen. Screenshots must be captured from the current build (update `docs/assets/`). If the site collects emails, load the `turnstile-spin` and `cloudflare-email-service` skills and follow OPR-037 privacy rules. Never present simulated agent runs as production behavior in copy.',
    dependencies: 'Launches alongside OPR-036 – OPR-041; copy must reflect what actually shipped.',
    outOfScope: [
      'Paid advertising campaigns or SEO content program.',
      'Multi-language localization (post-v1).',
      'Choosing a license on the owner’s behalf without explicit approval.',
    ],
  },
];
