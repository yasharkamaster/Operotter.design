// Shared configuration for the Operotter.design issue backlog.
// Imported by the seed modules, scripts/issues.mjs, and any docs renderer.

export const REPO = 'yasharkamaster/Operotter.design';

export const MILESTONES = [
  {
    title: 'v0.2 — Canvas core',
    description:
      'Replace the static preview with a real, local-first canvas editor: document schema, viewport, scene graph, tools, undo/autosave, breakpoints, and performance budgets.',
  },
  {
    title: 'v0.3 — Agent runtime',
    description:
      'Make agent runs real, durable, budgeted, and reversible: provider gateway, durable runs, orchestration, patch engine, context assembly, streaming, review, evals, sandbox checks, and usage metering.',
  },
  {
    title: 'v0.4 — Design systems & motion',
    description:
      'Bind design to tokens and components, and support motion authoring, preview, and agent-driven motion generation.',
  },
  {
    title: 'v0.5 — GitHub sync',
    description:
      'Connect canvas work to a real repository safely: GitHub App auth, repo indexing, codegen diffs, draft PRs with checks, branch sync, and preview deployments.',
  },
  {
    title: 'v0.6 — Collaboration & cloud',
    description:
      'Make Operotter a multi-user product: realtime multiplayer, comments, share links, workspace RBAC and audit, and cloud project storage with backups.',
  },
  {
    title: 'v1.0 — Launch readiness',
    description:
      'Harden, package, document, and launch: desktop packaging and auto-update, security hardening, billing, accessibility, observability, Figma import/export, and launch docs.',
  },
];

export const LABELS = [
  // Type
  { name: 'type:feature', color: '1d76db', description: 'New product capability' },
  { name: 'type:chore', color: 'cfd3da', description: 'Tooling, tests, refactoring, or maintenance' },
  { name: 'type:research', color: 'd4c5f9', description: 'Spike or decision research with a written outcome' },
  { name: 'type:bug', color: 'd73a4a', description: 'Defect in existing or shipped behavior' },
  { name: 'type:security', color: 'b60205', description: 'Security, privacy, or abuse-prevention work' },
  { name: 'type:docs', color: '0075ca', description: 'Documentation, guides, or launch copy' },
  // Area
  { name: 'area:canvas', color: '0e8a16', description: 'Viewport, scene graph, tools, and editor canvas' },
  { name: 'area:agents', color: '5319e7', description: 'Agent runtime, orchestration, prompts, and evals' },
  { name: 'area:design-system', color: 'fbca04', description: 'Tokens, components, and design-system import/export' },
  { name: 'area:motion', color: 'f9d0c4', description: 'Motion inspector, timeline, easing, and preview' },
  { name: 'area:github', color: '24292f', description: 'GitHub App, indexing, codegen, PRs, and sync' },
  { name: 'area:collab', color: 'bfdadc', description: 'Multiplayer, presence, comments, and sharing' },
  { name: 'area:cloud', color: '006b75', description: 'Control plane, Durable Objects, D1, R2, storage, and backups' },
  { name: 'area:desktop', color: 'c5def5', description: 'Tauri shell, packaging, auto-update, and deep links' },
  { name: 'area:security', color: 'b60205', description: 'Auth, secrets, CSP, SSRF, sandboxing, and audits' },
  { name: 'area:growth', color: 'f9d0c4', description: 'Billing, onboarding, launch, and activation' },
  { name: 'area:developer-experience', color: 'cfd3da', description: 'Tooling, CI, benchmarks, and tests' },
  { name: 'area:docs', color: '0075ca', description: 'Product docs, PRD, roadmap, and contributor docs' },
  // Priority & flags
  { name: 'priority:P0', color: 'b60205', description: 'Blocks the milestone exit gate' },
  { name: 'priority:P1', color: 'd93f0b', description: 'Important for the milestone; may slip with an explicit note' },
  { name: 'priority:P2', color: 'fbca04', description: 'Nice to have; schedule when capacity allows' },
  { name: 'good first issue', color: '7057ff', description: 'Scoped, well-specified, and suitable for a new contributor' },
  { name: 'needs:decision', color: '000000', description: 'Requires an explicit decision before or during implementation' },
];

export const LABEL_NAMES = new Set(LABELS.map((label) => label.name));
export const MILESTONE_TITLES = new Set(MILESTONES.map((milestone) => milestone.title));

// Required sections in every issue body, in order.
export const REQUIRED_SECTIONS = [
  'Context',
  'Scope',
  'Acceptance criteria',
  'Technical notes',
  'Dependencies',
  'Out of scope',
];

export const ISSUE_KEY_PATTERN = /^OPR-(\d{3})$/;
export const MARKER_PREFIX = 'operotter-issue:';

export function markerFor(key) {
  return `<!-- ${MARKER_PREFIX}${key} -->`;
}

export function githubIssueUrl(number) {
  return `https://github.com/${REPO}/issues/${number}`;
}
