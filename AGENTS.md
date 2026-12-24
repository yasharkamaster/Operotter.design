# AGENTS.md — Operotter.design

This file is for AI coding agents working in this repository. It is **not** user-facing product copy and must never be rendered in the app.

## Start here

1. Read `README.md` and the relevant document in `docs/` before changing behavior.
2. Load the skills that apply to your task from `.agents/skills/<skill-name>/SKILL.md` **before** exploring or editing. If a skill applies, follow it; if one turns out to be wrong for the situation, say so and continue.
3. Keep changes scoped. Do not add new product surfaces unless the task or an accepted issue asks for them.
4. Run `npm run build` and `npm run smoke` before proposing a commit. The smoke test needs the dev server running on `http://127.0.0.1:1437`.
5. Update `.github/issues/` and `docs/PRD.md` when a change alters requirements, scope, or acceptance criteria. Do not silently change issue status in docs without checking GitHub.

## Engineering skills in this repository

The 22 skills under `.agents/skills/` are **coding-agent skills**. They help agents build and ship Operotter. They are not product features, not end-user UI, and must not be exposed through the Operotter Studio interface.

| Skill | Load it when | Key guardrail |
| --- | --- | --- |
| `using-superpowers` | Starting any substantial task, plan, or debugging session | Check for applicable skills before acting; process skills come before implementation skills. |
| `find-skills` | A task needs a capability that may exist as an installable skill | Verify a skill's source, installs, and fit before recommending it. |
| `frontend-design` | Building or reshaping product UI | Make intentional aesthetic choices; avoid generic template output. |
| `reverse-engineer-anything` | Explaining a shipped artifact, binary, Electron/browser bundle, or runtime behavior from evidence | Do not use it for ordinary source-repo architecture reading. |
| `agents-sdk` | Using or reviewing the Cloudflare Agents SDK (`agents` package) | Follow the SDK patterns in the skill; do not invent APIs. |
| `basin` | Streaming analytics into R2 Iceberg tables, catalogs, or Basin SQL | Use current Basin names and verify queries. |
| `cf-cli` | Finding or running `cf` CLI commands, or starting a new Cloudflare project | Prefer `cf` for new projects and projects without Wrangler config. |
| `cloudflare-email-service` | Sending or routing product email through Cloudflare | Verify domain and delivery configuration. |
| `cloudflare-one` | Zero Trust, SASE, Gateway, and access-policy work | Use `cloudflare-one-migrations` for migration planning. |
| `cloudflare-one-migrations` | Planning a VPN/SWG/SASE migration to Cloudflare One | Produce policy mapping, parity gaps, and rollout phases. |
| `durable-objects` | Persistent coordination, realtime rooms, or session state on Durable Objects | Keep per-object state explicit and test concurrency. |
| `gateway-workers` | Workers invoked by Gateway HTTP Forward policies | Use the Gateway middleware entrypoint and continuation contract. |
| `k2` | Durable log streams, retention, producers, and subscriptions | Confirm stream limits and retention before coding. |
| `nextjs-on-cloudflare` | Next.js on Workers, vinext, or OpenNext decisions | Prefer vinext for new Next.js-on-Workers work unless a constraint says otherwise. |
| `sandbox-migrate-to-next` | Porting stable `@cloudflare/sandbox` apps to the 1.0 preview | Use `sandbox-next` once on the preview. |
| `sandbox-next` | Building on the `@cloudflare/sandbox@next` preview SDK | Check preview API stability before depending on it. |
| `sandbox-stable` | Building on stable `@cloudflare/sandbox` | Use `sandbox-next` for preview apps. |
| `turnstile-spin` | Adding, repairing, or migrating Turnstile verification | Always verify tokens server-side with Siteverify. |
| `web-perf` | Auditing page load, Core Web Vitals, or Lighthouse performance | Measure before and after; report the environment. |
| `workers-best-practices` | Writing, reviewing, or configuring production Workers | Check compatibility dates, bindings, and observability. |
| `workers-profiling` | CPU or memory issues in deployed Workers or Durable Objects | Use deployment evidence rather than guesses. |
| `wrangler` | Projects that already have a Wrangler config, or explicit Wrangler requests | Do not add Wrangler to a new project that should use `cf`. |

When several skills apply, use process skills first (`using-superpowers`, `find-skills` when discovery is needed), then the domain skill, then `frontend-design` or `web-perf` for implementation and verification.

### Adding or updating a skill

- Add shared skills under `.agents/skills/<name>/SKILL.md` with valid `name` and `description` frontmatter.
- Record the upstream URL, license, and retrieval date in `docs/SKILLS.md` and add any required license text under `third_party/licenses/`.
- Do not paste credentials, customer data, or private harness instructions into a skill.
- Keep the skill catalog engineering-only. Product-facing agent behavior belongs in `docs/PRD.md` and `docs/ARCHITECTURE.md`.

## Current repository state

- `src/` is a React 19 + Vite + TypeScript prototype of Operotter Studio.
- `src-tauri/` is a Tauri 2 shell for the desktop app.
- `.github/issues/` is the source of truth for the backlog rendered into `docs/ISSUES.md` and published to GitHub.
- `docs/` holds the PRD, competitive analysis, architecture, roadmap, skill catalog, and issue documentation.

The prototype is **not** wired to a backend. Agent runs, PR creation, share links, and workspace switching are simulated unless an issue explicitly changes that. Never present simulated behavior as production behavior.

## Conventions

- TypeScript strict mode; functional React components; keep state local until a shared store is justified.
- No secrets in source, fixtures, issues, screenshots, or commit messages.
- Use the existing design tokens in `src/styles.css`; do not add a second styling system for a small change.
- Prefer small, focused components and pure helpers. Keep `App.tsx` from becoming the state owner for unrelated features.
- Tests: extend `scripts/smoke.mjs` for user-visible prototype behavior; pure logic should get unit tests once a test runner is added (see OPR-008 and OPR-016).
- Commit messages: imperative, scoped, e.g. `docs: add canvas requirements` or `feat(canvas): add viewport pan and zoom`.
- Do not rewrite unrelated user changes to make a diff prettier.
