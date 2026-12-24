# Operotter.design

**Operotter Studio** is an agentic design canvas for builders: design on a real, editable canvas with a team of specialist agents beside you, pull your existing components and design system from GitHub, and push reviewed changes back as a pull request.

This repository contains the **v0.1.0 high-fidelity prototype** (React 19 + Vite + TypeScript, wrapped by Tauri 2), the **product requirements and architecture** for the production build, and a **detailed, issue-ready engineering backlog**.

![Operotter Studio prototype showing the top bar, pages and layers sidebar, canvas with a multi-agent dashboard preview, and agent panel](docs/assets/studio.png)

> **Prototype status.** The UI and local interactions are real, but there is no backend yet. Agent runs, PR creation, share links, and workspace switching are simulated. See [Real vs. simulated](#real-vs-simulated) before relying on any behavior.

## Product snapshot

| Area | What exists today | What the PRD specifies |
| --- | --- | --- |
| Canvas | Static dashboard preview inside a scalable stage; zoom, tool shortcuts, layer selection, and selection outlines work | Editable scene graph, direct manipulation, frames, shapes, pen, text, code, breakpoints, multiplayer |
| Agents | Simulated multi-step run with plan steps, model picker, stop/restart, chat bubbles | Durable multi-agent sessions, BYO model gateway, context assembly, reversible canvas patches, review agent |
| Design systems | Style tab with local token controls | Token store, component library, instance props, import/export, repo sync |
| Motion | Local easing/duration controls and a preview strip | Selection-scoped motion generation, timeline, easing and duration controls, preview |
| GitHub | PR modal with simulated "Create pull request" state | GitHub App, repo indexing, codegen, draft PRs with checks, conflict-safe branch sync |
| Collaboration | Avatar groups, "You" cursor, share modal and copy-link demo | Realtime rooms with presence, comments, roles, share links, org tenancy |
| Desktop | Tauri 2 shell and bundle configuration | Signed builds, auto-update, offline queue, deep links |

## Documentation

| Document | What it covers |
| --- | --- |
| [Product Requirements Document](docs/PRD.md) | Vision, users, goals, functional requirements (FR IDs), data model, agent behavior, security, NFRs, metrics, risks, and open questions |
| [Competitive Analysis](docs/COMPETITIVE_ANALYSIS.md) | Public BoardUI Canvas teardown (reviewed 2026-12-25), parity matrix, and Operotter positioning |
| [Architecture](docs/ARCHITECTURE.md) | Current prototype structure, target system design, Cloudflare and GitHub flows, document model, and proposed decisions |
| [Roadmap](docs/ROADMAP.md) | Milestones from v0.2 to v1.0, exit criteria, and release gates |
| [Issue List](docs/ISSUES.md) | All 42 issues with priority, labels, milestone, scope, acceptance criteria, and key dependencies; mirrored to [GitHub Issues](https://github.com/yasharkamaster/Operotter.design/issues) |
| [Engineering Skills](docs/SKILLS.md) | The 22 coding-agent skills installed for this repository and how they are routed |
| [Contributing](CONTRIBUTING.md) | Setup, checks, backlog workflow, and pull-request expectations |
| [Security](SECURITY.md) | Private vulnerability reporting and current scope |
| [Changelog](CHANGELOG.md) | Repository and prototype changes |

## Real vs. simulated

| Prototype behavior | Status | Notes |
| --- | --- | --- |
| Pages, Library, Assets tabs and lists | **UI works; data static** | Lists come from `src/data.ts` and hard-coded arrays. |
| Page switching, layer tree expand/select, Escape to deselect | **Works locally** | Updates labels and selection state; no document editing. |
| Tool dock, V shortcut/T/F/R/P/C shortcuts, zoom menu | **Works locally** | Selecting a tool shows a hint; it does not place objects yet. |
| Agent prompt, model picker, plan steps, stop and completion reply | **Simulated** | Timers in `AgentPanel.tsx`; no model call leaves the app. |
| Style and Motion panels | **UI works locally** | Controls update local state and show a toast; nothing is applied to canvas layers. |
| Share modal and copy link | **Simulated** | Copy uses the real clipboard when permitted; no share service exists. |
| Create PR modal | **Simulated** | Shows a fake PR #128; no GitHub API call is made. |
| Workspace tabs | **Demo** | `crystal-ui` is the default; switching shows a demo toast. |
| Tauri desktop shell | **Configured** | `npm run tauri dev` opens the shell; no signed release or updater yet. |

## Quick start

Requirements: Node.js 20+ and npm 10+ (developed with Node 24). Rust and the platform prerequisites for [Tauri 2](https://v2.tauri.app/start/prerequisites/) are needed only for the desktop shell.

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:1437`.

With the dev server running, verify the prototype in a second terminal:

```powershell
npm run smoke
```

Other useful commands:

| Command | Purpose |
| --- | --- |
| `npm run build` | Type-check and build the web bundle into `dist/` |
| `npm run preview` | Preview the production bundle on `http://127.0.0.1:4173` |
| `npm run tauri dev` | Launch the Tauri desktop shell (requires Rust toolchain) |
| `npm run tauri build` | Build desktop installers/bundles |
| `npm run verify:skills` | Validate the 22 bundled coding-agent skills and their licenses |
| `npm run issues:render` | Regenerate `docs/ISSUES.md` from `.github/issues/` |
| `npm run issues:verify` | Validate the issue seed and rendered document |
| `npm run issues:publish -- --repo yasharkamaster/Operotter.design` | Create missing labels, milestones, and issues on GitHub (requires `GITHUB_TOKEN`) |

## How the prototype is organized

```text
.
├─ .agents/skills/            22 coding-agent skills (not loaded by the app)
├─ .github/
│  ├─ ISSUE_TEMPLATE/         Bug/feature forms and contact links
│  ├─ issues/                 Versioned backlog source of truth
│  └─ PULL_REQUEST_TEMPLATE.md
├─ docs/
│  ├─ assets/                 Product screenshots
│  ├─ ARCHITECTURE.md
│  ├─ COMPETITIVE_ANALYSIS.md
│  ├─ ISSUES.md               Rendered backlog with GitHub links
│  ├─ PRD.md
│  ├─ ROADMAP.md
│  └─ SKILLS.md
├─ scripts/
│  ├─ issues.mjs              Render / verify / publish the backlog
│  ├─ smoke.mjs               Playwright smoke test (31 checks)
│  └─ verify-skills.mjs       Skill and license validator
├─ src/                       React prototype
│  ├─ components/             TopBar, LeftSidebar, CanvasStage, AgentPanel, DashboardPreview, AgentGlyph, Logo
│  ├─ App.tsx                 Shell state, modals, toast, shortcuts
│  ├─ data.ts                 Static agents, pages, layers, task steps
│  └─ styles.css              All prototype styling and tokens
├─ src-tauri/                 Tauri 2 desktop shell and bundle config
├─ third_party/licenses/      Full license texts for vendored skills
├─ AGENTS.md                  Instructions and skill routing for coding agents
└─ package.json
```

## Coding-agent skills

All 22 requested skills are installed under [`.agents/skills/`](.agents/skills/) so this agent and future coding agents can load them while building Operotter:

- **18 Cloudflare skills:** `agents-sdk`, `basin`, `cf-cli`, `cloudflare-email-service`, `cloudflare-one`, `cloudflare-one-migrations`, `durable-objects`, `gateway-workers`, `k2`, `nextjs-on-cloudflare`, `sandbox-migrate-to-next`, `sandbox-next`, `sandbox-stable`, `turnstile-spin`, `web-perf`, `workers-best-practices`, `workers-profiling`, `wrangler`.
- **4 workflow and design skills:** `find-skills`, `reverse-engineer-anything`, `using-superpowers`, `frontend-design`.

[`AGENTS.md`](AGENTS.md) maps each skill to when it should be loaded. [`docs/SKILLS.md`](docs/SKILLS.md) records sources, licenses, and verification. These are **engineering tools for agents**, not features of Operotter Studio, and the application does not display or execute them.

## Backlog and GitHub issues

The source of truth for the backlog is the versioned seed in [`.github/issues/`](.github/issues/). It contains 42 issues across six delivery milestones, with labels for type, area, and priority. [`docs/ISSUES.md`](docs/ISSUES.md) is rendered from that seed; the published issues are at:

**https://github.com/yasharkamaster/Operotter.design/issues**

The publisher is idempotent: it embeds a hidden `operotter-issue:OPR-###` marker in each issue body and updates/reuses the matching issue instead of creating duplicates. See [CONTRIBUTING.md](CONTRIBUTING.md#issue-and-backlog-workflow).

## Reference and independence

[BoardUI Canvas](https://www.boardui.com/canvas) was reviewed on 2026-12-25 as a public product reference for workflow and feature-benchmarking. Operotter.design is an independent project and is not affiliated with, sponsored by, or endorsed by BoardUI. No BoardUI source code, brand assets, or proprietary content is included. See [docs/COMPETITIVE_ANALYSIS.md](docs/COMPETITIVE_ANALYSIS.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## License

No license has been selected for the Operotter.design project itself yet. Until a root `LICENSE` file is added, the code is made available for viewing and contribution only; the owner should choose a license before distributing binaries or accepting external contributions at scale (tracked as OPR-042). Vendored skills remain under their upstream licenses in [`third_party/licenses/`](third_party/licenses/).
