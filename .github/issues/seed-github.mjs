// Seed issues for milestone v0.5 — GitHub sync.

export default [
  {
    key: 'OPR-025',
    title: 'GitHub App authentication, installation, and repo/branch picker',
    milestone: 'v0.5 — GitHub sync',
    labels: ['type:feature', 'area:github', 'area:security', 'priority:P0'],
    context:
      'The prototype shows a "PR created" modal with a fake number and only attempts to copy a share link. Real delivery needs a least-privilege GitHub App installation flow, secure token handling, and a picker for repositories and branches the user is allowed to write to.',
    scope: [
      'Register a GitHub App with least-privilege permissions from `docs/ARCHITECTURE.md` §8.1 (Metadata read; Contents read/write; Pull requests read/write; Checks/statuses read) and document required webhook events.',
      'Installation flow: connect GitHub account, install/configure on repositories, list installations and repositories, pick default branch and target branch.',
      'Token service: mint short-lived installation access tokens on demand, cache in memory/encrypted store only, never send to client or log.',
      'Webhook intake endpoint with signature verification, size limit, event-type validation, and idempotent handling by delivery ID.',
      'Disconnect/revoke flow and cached metadata cleanup.',
      'Project binding metadata (`bindings` in document/D1) linking project ↔ installation ↔ repo ↔ branch with `indexedSha`.',
    ],
    acceptance: [
      'A user can connect a GitHub App installation, pick a repository and branch, and see it bound to the project.',
      'Installation tokens are scoped to the installed repositories, expire quickly, and never appear in client responses, database plaintext, or logs (verified by tests).',
      'Webhook deliveries with invalid signatures or replayed delivery IDs are rejected or ignored safely.',
      'Disconnecting removes the binding and cached tokens; subsequent delivery attempts fail with a re-auth prompt.',
      'Branch protection on the default branch is detected and recorded in binding metadata.',
    ],
    technical:
      'Use GitHub App installation tokens; do not store user OAuth tokens unless strictly required for identity. Follow the `workers-best-practices` and `cloudflare-one` skills as applicable for routing/access if deploying behind Zero Trust. Keep App private key and webhook secret in Cloudflare Secrets only. Document test-org setup steps for local development in `CONTRIBUTING.md` without committing any secrets.',
    dependencies: 'OPR-009 control-plane patterns, OPR-010 infrastructure; needs a test GitHub organization/repository for verification.',
    outOfScope: [
      'GitLab/Bitbucket or other forges (post-v1).',
      'Creating a GitHub account inside Operotter.',
    ],
  },
  {
    key: 'OPR-026',
    title: 'Repository indexing for pages, routes, components, and tokens',
    milestone: 'v0.5 — GitHub sync',
    labels: ['type:feature', 'area:github', 'priority:P0'],
    context:
      'Code-aware agents and codegen need to know what already exists in the repository: framework, routes, components with props, token definitions, and styling conventions. Blind generation creates duplicates and inconsistency.',
    scope: [
      'Indexing job triggered by binding and push webhooks: shallow clone/tarball fetch into a sandbox or worker-safe fetch using installation token.',
      'Framework/package-manager detection from manifests and config (React first; document supported frameworks).',
      'Parse route/page structure, component exports/props, token definitions (CSS variables, Tailwind theme, JSON tokens), and common asset references.',
      'Store file paths, symbols, ranges, hashes, and summary metadata in D1 (and cache file tree/contents index in R2 if needed); incremental re-index on changed paths.',
      'Explicit exclusions: `.env` and secret-like paths, lockfiles, large/binary files unless needed, with a size cap.',
      'Coverage/confidence report surfaced in the UI: mapped items, unmatched items, stale markers when files move or delete.',
    ],
    acceptance: [
      'On a fixture React repository, indexing identifies routes, components with props, and tokens within the configured time/size limits.',
      'A push webhook re-indexes only affected units and updates `indexedSha`; deleted components are marked stale or removed.',
      'Secret-like files are never stored in the index (test fixture with fake secrets proves exclusion).',
      'Unsupported or ambiguous files are listed as unmatched with reasons, not guessed silently.',
      'Index queries used by context assembly return results within latency budget.',
    ],
    technical:
      'Prefer deterministic parsers (TypeScript compiler API/Babel parsers, CSS parsers) over regex heuristics where feasible; keep heuristics isolated and tested. Index is a cache, not source of truth — it can be rebuilt from the repo at any commit. Rate-limit and bound job resources; follow OPR-017 sandbox isolation if running repo code, and never execute repo code during indexing.',
    dependencies: 'OPR-017 (sandbox infra, if used), OPR-025 (GitHub App auth). Feeds OPR-013 (repo context) and OPR-027.',
    outOfScope: [
      'Semantic code search across huge monorepos beyond bounded indexing.',
      'Non-JavaScript framework adapters in the first pass (documented as future).',
    ],
  },
  {
    key: 'OPR-027',
    title: 'Codegen pipeline: canvas patch to minimal source diff',
    milestone: 'v0.5 — GitHub sync',
    labels: ['type:feature', 'area:github', 'area:agents', 'priority:P0', 'needs:decision'],
    context:
      'Canvas edits are only useful to developers if they become clean code in their repository. The codegen pipeline maps document pages/components/tokens/motion to framework source changes using existing repo components and conventions, and produces a reviewable diff plus check results before anything reaches GitHub.',
    scope: [
      'Framework adapter interface and a first React + TypeScript + CSS Modules adapter (Tailwind adapter next if capacity allows; ADR-007).',
      'Deterministic document → source plan: reuse indexed components/imports/tokens where mapped, create new files only when needed, mark generated files.',
      'Minimal, localized edits over full-file rewrites; format with the repo formatter when available; no dependency/lockfile churn without explicit approval.',
      'Style/token output: emit or update token CSS/theme files from token bindings rather than hard-coded values when bound.',
      'Motion mapping for the supported subset (OPR-022) with reduced-motion fallback.',
      'Diff generation (`SourceDiff` with base SHA, head SHA, files, unified diff) and dry-run in sandbox; attach check commands and results.',
      'Golden-file tests on fixture documents and fixture repositories.',
    ],
    acceptance: [
      'A canvas edit to a fixture project produces a minimal diff limited to the relevant files, verified by golden tests.',
      'Token-bound styles emit token references/variables, not raw values; raw values emit literals with a warning.',
      'Existing components/props detected by indexing are reused in generated imports where confidence is high; unmatched cases are explicitly flagged in the plan.',
      'Codegen is deterministic: same document + repo SHA → identical diff.',
      'No dependency additions or lockfile changes occur without an explicit approval step.',
    ],
    technical:
      'Use AST-aware transforms (TypeScript compiler API / ts-morph) where practical rather than string replacement. Keep canvas→IR→framework emission split so other frameworks can be added. Codegen output must never contain secrets or execute untrusted templates. Sandbox formatting/checks go through OPR-017. Record adapter limitations in the docs.',
    dependencies: 'OPR-012 (patch/diff model), OPR-019/OPR-020 (tokens/components), OPR-022 (motion), OPR-025/OPR-026 (repo binding and index), OPR-017 (sandbox checks).',
    outOfScope: [
      'Round-trip code→canvas guaranteed fidelity (repo import beyond indexing is future).',
      'Arbitrary framework adapters without a design partner.',
      'Automatic commits without user review.',
    ],
  },
  {
    key: 'OPR-028',
    title: 'Draft PR flow with diff preview, check results, and idempotent creation',
    milestone: 'v0.5 — GitHub sync',
    labels: ['type:feature', 'area:github', 'priority:P0'],
    context:
      'The prototype PR modal fakes a PR number. This issue turns it into a truthful delivery flow: preview the files and checks, confirm, create or update a draft PR through the GitHub App, and reflect real PR status in the app.',
    scope: [
      'Replace the fake PR state in `src/App.tsx` / modal with a real delivery wizard: select patch(es) or page changes, target branch, title/description, diff preview, check command selection, and confirmation.',
      'Delivery API + queue job with idempotency key per delivery; invokes OPR-027 codegen and OPR-017 checks, stores `SourceDiff` and artifacts.',
      'GitHub service creates/updates a **draft** PR via installation token on an Operotter-created branch or user-approved branch; stores `PullRequestLink`.',
      'PR body includes summary, linked operotter run/patch IDs (no secrets), artifact/check summary, and a preview link when available.',
      'Webhook-driven status sync: PR state, reviews, and check runs shown in the project UI; merge/close handled accurately.',
      'Failure handling: partial failure states surface with logs and safe retry; no success message unless GitHub confirms.',
    ],
    acceptance: [
      'From the app, a user previews a diff, sees check results, confirms, and receives a real draft PR URL on a test repository.',
      'Repeating the same delivery (retry/double-click) updates or returns the existing PR instead of creating duplicates.',
      'PR status updates arrive through verified webhooks and display correctly after reload.',
      'Diff/check artifacts are stored with expiry; the PR body contains accurate check summaries.',
      'No fake PR number or "success" toast can appear without a GitHub-returned URL.',
    ],
    technical:
      'PR creation is a server-side API action requiring explicit user confirmation, not a model-callable agent tool (per `docs/ARCHITECTURE.md` §7.2). Draft PRs are the default; marking ready is a user action on GitHub or explicit app action. Branch naming convention is documented (for example `operotter/<project>-<shortkey>`). Never push to the default branch.',
    dependencies: 'OPR-025, OPR-026, OPR-027, OPR-017, OPR-012, OPR-014.',
    outOfScope: [
      'Auto-merging PRs.',
      'Reviewing/approving PRs on behalf of users.',
      'Issues integration beyond optional links.',
    ],
  },
  {
    key: 'OPR-029',
    title: 'Branch sync, conflict handling, and safe push rules',
    milestone: 'v0.5 — GitHub sync',
    labels: ['type:feature', 'area:github', 'area:security', 'priority:P1'],
    context:
      'Repositories move while users design. Delivery must never overwrite remote work, force-push, or write to protected branches. This issue makes branch movement a first-class, recoverable state.',
    scope: [
      'Base/head SHA tracking per binding and delivery; re-fetch remote head before creating/updating a PR or pushing an approved branch.',
      'Detect `branch_moved` and moved file conflicts; present a clear conflict state with options: pull latest and re-plan, update draft PR against new base, or discard delivery.',
      'Rebase/re-plan pipeline: re-run indexing delta and codegen against the new base SHA in the sandbox; never reuse patches blindly.',
      'Hard guards: refuse force-push, refuse direct writes to protected/default branches even if API permits; guarded branch-push mode only for explicit user-approved branches with non-fast-forward rejection.',
      'Pull-from-repo path: fetch remote changes to inform codegen/index (code→canvas import beyond indexing is out of scope and must not overwrite canvas edits).',
      'Tests using a fixture bare repo or GitHub test repo simulating concurrent pushes and protected branches.',
    ],
    acceptance: [
      'When the remote branch moves during delivery, the job fails with `branch_moved`, the UI explains it, and no stale diff is pushed.',
      'Re-plan produces a new diff against the latest base; the user reviews it before PR update.',
      'Automated tests prove no code path invokes force-push or writes to a protected/default branch.',
      'Branch protection refusals from GitHub are surfaced accurately with actionable guidance.',
      'Two consecutive deliveries to the same branch stay consistent and never duplicate commits/content.',
    ],
    technical:
      'Centralize all Git write operations in one service module with a single policy check function; unit test the policy exhaustively. Use GitHub API checks for protection and treat them as advisory plus a hard client-side rule. Document recovery UX states. Follow the `security` review checklist from OPR-037 when it lands.',
    dependencies: 'OPR-025, OPR-027, OPR-028.',
    outOfScope: [
      'In-app Git merge conflict editor for source files.',
      'Syncing code changes back into canvas design nodes.',
    ],
  },
  {
    key: 'OPR-030',
    title: 'Preview deployments and visual diff for deliveries',
    milestone: 'v0.5 — GitHub sync',
    labels: ['type:feature', 'area:github', 'area:cloud', 'priority:P2'],
    context:
      'Seeing a generated change running next to the current design (or previous deployment) catches issues that diffs miss. Sandbox preview artifacts (OPR-017) make visual diff feasible without hosting user apps on the control plane.',
    scope: [
      'Preview artifact flow: build the changed app (or the affected route/page) in the sandbox, serve or capture screenshots for the relevant canvas frames/breakpoints.',
      'Visual diff engine: pixel + structural diff with tolerances, side-by-side and overlay views, and recorded diff scores.',
      'Attach preview summary/diff images to the delivery proposal or PR comment (via signed, expiring artifact links or uploaded images where appropriate).',
      'Compare modes: new delivery vs. base branch build; canvas frame render vs. preview render (documented fidelity limits).',
      'Cost/time controls: preview builds are queued, size-limited, and expire; prefer static build capture over long-running servers unless serverless-compatible.',
      'Fallback when a repo cannot be built in sandbox: delivery still works with checks results and a clear "preview unavailable" state.',
    ],
    acceptance: [
      'On the fixture repo, a delivery produces preview screenshots and a visual diff attached to the review/PR flow.',
      'Preview artifacts are access-controlled and expire per lifecycle policy.',
      'Visual diff tolerances are configurable and covered by deterministic image-fixture tests.',
      'Preview failure never blocks core PR creation; the UI accurately shows preview status.',
      'Total preview cost/time per delivery stays within configured budgets (recorded in usage metering).',
    ],
    technical:
      'Reuse OPR-017 sandbox job machinery and OPR-018 metering. Headless browser capture inside the sandbox must run with the same security posture (no secrets, restricted egress). Store diff images in R2 with expiry. Be explicit in the UI about render-fidelity limits between canvas and real browser output.',
    dependencies: 'OPR-017, OPR-018, OPR-027, OPR-028.',
    outOfScope: [
      'Hosting long-lived public preview environments per branch (post-v1).',
      'A/B testing or analytics on previews.',
    ],
  },
];
