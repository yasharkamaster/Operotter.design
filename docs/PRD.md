# Operotter.design — Product Requirements Document

| Field | Value |
| --- | --- |
| Product | Operotter Studio (`Operotter.design`) |
| Document version | 1.0 — build-ready draft |
| Status | Draft for implementation and issue grooming |
| Owner | Yasharka Bhattacharyya ([@yasharkamaster](https://github.com/yasharkamaster)) |
| Last updated | 2026-12-25 |
| Repository | https://github.com/yasharkamaster/Operotter.design |
| Implementation baseline | v0.1.0 front-end prototype (Tauri 2 + React 19 + Vite + TypeScript) |
| Reference reviewed | https://www.boardui.com/canvas (public page, 2026-12-25) |
| Related documents | [Competitive Analysis](COMPETITIVE_ANALYSIS.md) · [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md) · [Issue List](ISSUES.md) · [Engineering Skills](SKILLS.md) |

**Status legend:** **Shipped (prototype)** means the interaction exists in the v0.1.0 UI and works locally. **Simulated** means the UI is a timed or fixture-driven demonstration with no backend. **Planned** means specified here and tracked in the issue backlog.

---

## 1. Executive summary

Operotter Studio is an **agentic design canvas for builders**. It combines three things that are usually separated across a design tool, an AI chat window, a code editor, and GitHub:

1. **A real, editable canvas** with pages, layers, components, layout, typography, design tokens, breakpoints, and motion.
2. **A team of specialist agents** that plan work, change the canvas through reviewable patches, critique the result, and explain the tradeoffs.
3. **A repo-native delivery path** that indexes an existing GitHub codebase, maps designs to real components, generates a diff, and opens a draft pull request only when the user asks.

The v0.1.0 repository proves the interaction model: a desktop-class, dark, three-pane editor with a multi-agent dashboard preview, a simulated agent run and PR flow, and a 31-check smoke test. This PRD defines the production software: the canvas engine, agent runtime, design-system model, GitHub sync, collaboration, cloud services, desktop packaging, security, billing, and launch criteria.

**Product promise:** _Design with agents on a real canvas. Keep your design system. Ship a reviewed pull request._

**North-star metric:** the number of **merged pull requests per active project per month** that originated from an Operotter design change.

---

## 2. Problem and opportunity

### 2.1 The problem

Builders who design and ship their own products face a broken loop:

- **Tool sprawl.** Ideas start in a chat or a whiteboard, become mockups in a design tool, then get rebuilt by hand in a codebase. Each handoff loses spacing, states, tokens, and intent.
- **AI output is hard to trust and hard to edit.** Prompt-to-UI tools often generate a screenshot-like result or a one-shot page that ignores the existing component library, invents new tokens, and cannot be selectively edited afterward.
- **Agents do not know the codebase.** General chat assistants see snippets, not the relationship between a design token, a component prop, a route, and a pull request.
- **The repository is the real source of truth.** Design changes need to become a reviewable diff without force-pushing, clobbering hand-written code, or leaving the team's GitHub workflow behind.
- **Automation hides its reasoning.** When an agent changes a screen, users need to see the plan, the patch, the checks, and a one-click revert — not just a new canvas state.
- **Ownership and cost are unclear.** Teams want to bring their own model subscription or API key, keep code in GitHub, and understand what is stored where.

### 2.2 Why now

- Frontier models can reliably call tools, plan multi-step edits, and review UI when given structured context.
- Agent runtimes (for example the Cloudflare Agents SDK and Durable Objects) make long-running, stateful, resumable sessions practical at low fixed cost.
- Sandboxes make it possible to run real installs, builds, tests, and previews per change without exposing a user's machine.
- Builders already pay for agent subscriptions and expect to use them inside their tools.
- Designers and developers are converging on code-native design systems (tokens, component props, variants) that can be read and written by both humans and agents.

### 2.3 Opportunity

A canvas that is **editable like a design tool, grounded in a real repository, and operated by auditable agents** can become the place where a small product team decides what to build and ships it. The initial wedge is the solo builder or two-to-five-person product team that already uses GitHub and an AI coding agent.

---

## 3. Vision, principles, and non-goals

### 3.1 Vision

> Every product change starts on a canvas where humans and agents can see the same thing, argue about it, and turn it into a reviewed pull request.

### 3.2 Product principles

1. **The canvas is the shared spatial truth; GitHub is the source of truth for code.** Canvas state is never silently treated as merged code.
2. **Agents propose, humans approve, Git records.** No agent pushes directly to a protected branch or deploys to production.
3. **Everything is editable.** Any AI-created object, style, motion, or code change can be selected, adjusted, detached, or reverted.
4. **The design system is a first-class input, not a suggestion.** Agents retrieve and cite real tokens and components before inventing anything.
5. **Repo-native, not repo-hostile.** Existing hand-written code is preserved; generated changes are explicit and scoped.
6. **Local-first and BYO AI.** The desktop app remains useful offline and lets users connect their own model provider or subscription where legally and technically supported.
7. **Show the work.** Plans, tool calls, diffs, checks, and costs are visible and attributable.
8. **Accessible by default.** App chrome meets WCAG 2.2 AA; the agent flags accessibility issues in generated UI.
9. **Simulation is labeled.** Prototype or demo behavior must never be described as live functionality.
10. **Open extension points.** Document formats, component mappings, and codegen adapters are designed to be extended.

### 3.3 Non-goals for v1.0

- Replacing Figma for high-fidelity illustration, print, or large design-ops programs.
- Hosting production customer applications. Operotter previews and generates code; deployment remains in the customer's CI/CD.
- A general-purpose chat assistant unrelated to product design and code.
- Live-website-to-editable-canvas scraping in v1.0 (Figma import/export is a later P2; live-site import is out of scope).
- Building a foundation-model lab or training models on customer projects.
- Full enterprise procurement features (SCIM, custom DPAs, on-prem control plane) in v1.0; SSO and audit export are post-v1 candidates.
- Copying BoardUI's brand, visual assets, or proprietary implementation.

---

## 4. Target users and jobs to be done

| Persona | Context | Primary job | Pains today | Success looks like |
| --- | --- | --- | --- | --- |
| **Solo builder** (primary) | Founder or indie developer designing and shipping their own SaaS | "Turn a rough idea into a production screen without switching tools five times." | No designer; generic AI UI; hand-building every state | First useful screen and draft PR within 30 minutes of connecting a repo |
| **Product designer** (primary) | Designs flows and hands off to engineers | "Explore several directions on a real canvas and keep the implementation faithful." | Mockups drift from tokens and components; AI tools ignore the system | Design changes map to real components; fewer handoff corrections |
| **Frontend engineer** (primary) | Owns the app and reviews PRs | "Let agents draft UI changes in our codebase without breaking conventions." | Reviewing vague AI diffs; re-implementing mockups | Draft PRs with a scoped diff, passing checks, and clear generated-file boundaries |
| **Design systems lead** (secondary) | Maintains tokens and a component library | "Make every agent-generated screen use our system and flag drift." | One-off colors, spacing, and variants | Token usage is measured; new hard-coded values are flagged before PR |
| **Product team / agency** (secondary) | Several editors and reviewers | "Review AI-assisted design changes together and know who approved what." | Comments lost in chat; no audit trail | Shared projects, presence, comments, roles, and an audit log |

### Core jobs to be done

- **JTBD-1:** When I have a product idea, I want to describe it and get an editable, system-aware first draft so I can react to something concrete quickly.
- **JTBD-2:** When I already have a repo, I want to pull in my real components and tokens so the design matches production.
- **JTBD-3:** When an agent changes my canvas, I want to see and approve each meaningful change so I stay in control.
- **JTBD-4:** When a design is ready, I want a draft PR with a diff and checks so my team can review it normally.
- **JTBD-5:** When I select a component, I want the agent to generate and tune motion without hand-writing keyframes.
- **JTBD-6:** When a teammate shares a link, I want to view, comment, or edit without losing work.

---

## 5. Goals, success metrics, and non-goals

### 5.1 Goals

| ID | Goal | Measure |
| --- | --- | --- |
| G1 | Get a builder from connected repo to first draft PR quickly | Median time-to-first-draft-PR ≤ 30 minutes for activated users |
| G2 | Make agent output editable and trustworthy | ≥ 80% of proposed agent patches are applied or edited rather than discarded; every patch is revertible |
| G3 | Keep designs faithful to the repo's design system | ≥ 95% of color/spacing/type values in generated screens reference existing tokens or explicit new tokens approved by the user |
| G4 | Keep repo delivery safe | 0 direct pushes to protected branches by Operotter; 100% of code deliveries via draft PR or user-approved branch push |
| G5 | Make collaboration real | Multiplayer sessions converge without lost updates; p95 remote cursor latency < 250 ms in supported regions |
| G6 | Run a sustainable product | Free-to-Pro conversion, gross margin per active workspace, and support load tracked from beta |

### 5.2 Success metrics

| Metric | Definition | MVP target | v1.0 target |
| --- | --- | --- | --- |
| North Star | Merged PRs originating from Operotter per active project per month | Baseline instrumented | ≥ 1.0 |
| Activation | New user connects a repo (or creates a project) and applies first agent patch within 24 h | ≥ 35% | ≥ 50% |
| Time to first draft PR | Median from first project open to first draft PR created | ≤ 45 min | ≤ 30 min |
| Agent patch acceptance | Applied or edited-and-kept ÷ proposed patches | ≥ 65% | ≥ 80% |
| Eval pass rate | Golden design/codegen tasks passing automated + rubric checks | ≥ 70% | ≥ 85% |
| Draft PR merge rate | Draft PRs created by Operotter that are merged or closed as superseded | ≥ 45% | ≥ 60% |
| Crash-free sessions | Desktop + web sessions without a fatal error | ≥ 99.0% | ≥ 99.5% |
| Agent first response | p50 / p95 from run start to first visible token/tool event | ≤ 3 s / ≤ 8 s | ≤ 2 s / ≤ 5 s |
| Canvas interaction | Pan/zoom frame rate at 1,000 nodes (reference hardware) | ≥ 50 fps | ≥ 60 fps |
| Accessibility | Automated axe checks on core flows; manual keyboard audit | 0 critical issues | WCAG 2.2 AA for app chrome |
| Support load | Tickets per 100 active workspaces per month | Instrumented | ≤ 8 |

### 5.3 Non-goals (with rationale)

- **No production hosting or one-click deploy in v1.0.** It expands the security and reliability surface beyond a design-to-PR product. Preview deployments are in scope (OPR-030).
- **No model training on customer data.** BYO providers and opt-in evaluation datasets only.
- **No team billing, SCIM, or on-prem control plane before v1.0.** Keep the first paid plan simple.

---

## 6. Scope, assumptions, and baseline inventory

### 6.1 Assumptions

- Primary client is the Tauri desktop app on Windows and macOS; a browser client is supported for review and lightweight editing. Linux packaging is best-effort at v1.0.
- Projects are either **local** (stored on disk, optionally backed up) or **cloud** (synced to Operotter's control plane). Both use the same document schema.
- GitHub is the only supported code host in v1.0. The repository stays in GitHub; Operotter stores metadata, snapshots, and assets needed for collaboration.
- Users bring their own model credentials or connect a supported agent subscription. Operotter supplies no default frontier model in the free tier unless a low-cost hosted option is added later.
- Cloudflare is the proposed control-plane platform (Workers, Durable Objects, D1, R2, Queues, Sandbox, Turnstile, Email). See [Architecture](ARCHITECTURE.md).
- English-only UI at launch; strings are externalized so localization is possible later.

### 6.2 Baseline inventory (v0.1.0 prototype)

| Surface | Current file(s) | Behavior today | Status | Production requirements |
| --- | --- | --- | --- | --- |
| App shell and top bar | `src/App.tsx`, `components/TopBar.tsx` | Workspace tabs, avatars, Share, repo/branch display, Create PR | Shipped UI; switching and actions simulated | FR-PROJ, FR-GH, FR-COLLAB |
| Pages / Library / Assets sidebar | `components/LeftSidebar.tsx`, `src/data.ts` | Tab switching, static lists, toasts | UI works; no data operations | FR-CANVAS-06/07, FR-DS-04, FR-DS-07 |
| Layer tree | `components/LeftSidebar.tsx` | Expand/collapse, select, Escape to clear | Local UI works; static tree | FR-CANVAS-02/07 |
| Canvas stage | `components/CanvasStage.tsx`, `DashboardPreview.tsx` | Static dashboard preview, zoom levels 25/48/75/100, tool shortcuts V/F/R/P/T/C, selection outline | Local UI works; does not create objects | FR-CANVAS-01..10 |
| Agent panel | `components/AgentPanel.tsx` | Initial prompt, plan steps, timer-driven run, stop/restart, model picker, new chat | Simulated runtime | FR-AGENT-01..12 |
| Style and Motion panels | `components/AgentPanel.tsx` | Local tokens, radius, easing, duration, toasts | UI works; not applied to canvas | FR-DS-01/02, FR-MOTION-01..05 |
| Share and PR modals | `src/App.tsx` | Open/close, copy link, simulated PR state | Simulated | FR-COLLAB-03, FR-GH-01..10 |
| Tauri shell | `src-tauri/tauri.conf.json` | Window 1107×703, min 1000×640, bundle identifiers | Configured only | FR-DESK-01..05 |
| Persistence | none | State resets on reload | Not implemented | FR-CANVAS-08, FR-PROJ |
| Auth, cloud, billing, analytics | none | none | Not implemented | FR-SEC, FR-OPS |

The high-fidelity prototype is intentionally kept as the visual and interaction reference while the production engine is built behind it.

### 6.3 Release scope

| Capability | v0.2 Canvas core | v0.3 Agent runtime | v0.4 DS & motion | v0.5 GitHub sync | v0.6 Cloud & collab | v1.0 Launch |
| --- | --- | --- | --- | --- | --- | --- |
| Editable canvas, pages, layers, persistence | ● | ● | ● | ● | ● | ● |
| BYO model and durable agent runs | | ● | ● | ● | ● | ● |
| Tokens, components, motion | | | ● | ● | ● | ● |
| GitHub App, indexing, codegen, draft PRs | | | | ● | ● | ● |
| Realtime collaboration, cloud assets, RBAC | | | | | ● | ● |
| Desktop packaging, billing, hardening, launch | | | | | | ● |

● = in scope and expected complete by that milestone; later milestones harden earlier work.

---

## 7. Competitive context

The closest public reference reviewed is **BoardUI Canvas** (https://www.boardui.com/canvas), which positions itself as an agentic design canvas that lets builders bring agents into a canvas, pull components/pages from GitHub, edit them, create motion with an agent, and push back to a repo through a pull request. The page also shows a skills library for design playbooks, breakpoint previews, layout and typography controls, SVG/icon and glass/shader experiments, BYO agent subscription/MCP access, and Figma copy/paste in both directions.

**Operotter's position:** a local-first, BYO-agent, open-extension canvas with a stronger emphasis on multi-agent planning, reversible patch review, repo-grounded codegen, automated design regression checks, and self-hostable control-plane options. The detailed teardown and parity matrix are in [COMPETITIVE_ANALYSIS.md](COMPETITIVE_ANALYSIS.md).

We compete on **trustworthy delivery** (patches, checks, PRs), **fidelity to the existing system**, and **builder ownership**, not on having the longest feature checklist on day one.

---

## 8. Key user journeys

### Journey A — Repo to reviewed draft PR (primary)

1. User installs the GitHub App, picks a repository and base branch, and runs indexing.
2. Operotter shows the pages, routes, components, tokens, and framework it discovered, with confidence and unmatched items called out.
3. User opens or creates a canvas page mapped to a route, selects a component, and asks an agent for a change.
4. The planner shows 3–5 steps; the designer agent retrieves matching components/tokens and proposes a canvas patch.
5. User previews the patch, edits one value, applies it, and then asks for a pull request.
6. Operotter generates a scoped source diff, runs available checks in a sandbox, shows files changed and risks, and creates a **draft PR** with a summary and test plan.
7. User reviews on GitHub; status is synced back into the project. **Success:** mergeable draft PR within 30 minutes without touching `main` directly.

### Journey B — Idea to first editable screens

1. User creates a project from a blank canvas or example, types a prompt in the agent panel, and optionally attaches references.
2. Planner decomposes the request; designer and product agents propose frames for desktop and mobile using the selected design system.
3. Objects stream onto the canvas as an explicit proposed patch; the user can accept all, accept per frame, or reject.
4. User direct-manipulates the result; layer tree, inspector, and chat stay in sync. **Success:** user has an editable multi-frame draft and can describe what changed.

### Journey C — Review and revise

1. Reviewer opens a shared link or cloud project, sees live cursors and a review thread on a layer.
2. Reviewer leaves a comment with a severity ("blocker", "polish"), @mentions the owner, and resolves it after a change.
3. An agent responds to the comment by proposing a targeted patch with a diff summary and a before/after preview. **Success:** all blocking comments resolved before PR creation.

### Journey D — Motion on a selected element

1. User selects a stats card or tab bar and opens Motion.
2. "Create motion with AI" produces proposed tracks (for example bar rise 532 ms, overshoot ease; label swap 332 ms ease-in) with a loop preview.
3. User tunes duration, easing, and stagger with sliders or a timeline and applies the motion to the selected component state.
4. Codegen exports CSS/JS tokens and a `prefers-reduced-motion` fallback. **Success:** motion previews at 60 fps and appears in the generated diff.

### Journey E — Team workspace

1. Owner creates a cloud workspace, invites editors and viewers, connects the repo, and sets branch protection.
2. Members edit concurrently, see presence, and use comments. Roles limit who can create PRs or change billing.
3. Admin reviews the audit log and usage by member. **Success:** no lost updates; access and spend are attributable.

---

## 9. Information architecture and UX surfaces

### 9.1 Primary surfaces

| Surface | Purpose | Key components | Requirements |
| --- | --- | --- | --- |
| Top bar | Orientation and project-level actions | Workspace tabs, project switcher, repo/branch badge, collaborators, Share, Create PR, home | FR-PROJ-02, FR-GH-02/07, FR-COLLAB-03/04 |
| Left sidebar | Structure and assets | Pages, Library, Assets tabs; search; layer tree; drag/reorder | FR-CANVAS-06/07, FR-DS-04, FR-DS-07 |
| Canvas stage | Direct editing | Infinite grid, frames, selection handles, guides, size badge, zoom, minimap, tool dock, remote cursors | FR-CANVAS-01..10, FR-COLLAB-01 |
| Right panel | Agent and properties | Agent / Style / Motion tabs; conversation; plan card; composer; inspector controls | FR-AGENT, FR-DS-01/02, FR-MOTION |
| Modals and overlays | High-stakes actions | Share, Create PR, apply-patch review, repo connect, project settings, shortcuts, command palette | FR-COLLAB-03, FR-GH-06/07, FR-PROJ-03 |
| Onboarding | Activation | Create project, connect GitHub, choose design system, first prompt | FR-OPS-01 |
| Settings | Account and admin | Profile, AI providers, GitHub, members, billing, audit, privacy | FR-SEC, FR-OPS-03/04 |

### 9.2 Interaction model

- **Selection is shared across surfaces.** Selecting a layer highlights its canvas bounds; selecting on canvas updates the layer tree and inspector. Multi-select works with Shift/Cmd/Ctrl-click and marquee.
- **Tools are modes with a clear exit.** `V` Move, `F` Frame, `R` Rectangle, `P` Pen, `T` Text, `C` Code, `H` Hand (proposed), Space-drag pan, `⌘/Ctrl + scroll` zoom, `Escape` returns to Move or clears selection. Shortcuts are disabled while typing.
- **Agent changes are proposals by default.** The canvas renders a ghost/proposed state for agent patches that touch more than a threshold (for example >3 nodes or any component/code mapping). Small edits may be applied optimistically but stay listed in a run review tray with Undo.
- **Autosave is continuous; naming is explicit.** Document saves are debounced and always show a status ("Saved locally", "Syncing", "Offline — queued"). Version history creates named snapshots at milestones and before big agent patches.
- **Empty, loading, error, and offline states are designed.** Each surface has a skeleton/empty state, a recoverable error state, and an offline indicator.
- **Desktop-first density.** The reference window is 1107×703; minimum supported window is 960×640 for web and 1000×640 for Tauri. Panels can collapse; the canvas is never fully hidden by an overlay except for intentional modals.

### 9.3 Proposed keyboard map

| Action | Shortcut |
| --- | --- |
| Move / Hand | `V` / `H` or hold `Space` |
| Frame / Rectangle / Pen / Text / Code | `F` / `R` / `P` / `T` / `C` |
| Undo / Redo | `Ctrl/Cmd+Z` / `Ctrl/Cmd+Shift+Z` |
| Save snapshot | `Ctrl/Cmd+S` |
| Zoom to fit / 100% / zoom in / out | `Shift+1` / `Shift+0` / `+` / `-` |
| Group / Ungroup | `Ctrl/Cmd+G` / `Ctrl/Cmd+Shift+G` |
| Duplicate / Delete | `Ctrl/Cmd+D` / `Delete` |
| Command palette | `Ctrl/Cmd+K` |
| Create PR | `Ctrl/Cmd+Shift+P` |
| Ask agent about selection | `Ctrl/Cmd+I` |

---

## 10. Functional requirements

Priority: **P0** = required for the milestone/v1.0; **P1** = important, can ship shortly after; **P2** = later or optional. Each requirement is tracked by one or more issues in [ISSUES.md](ISSUES.md).

### 10.1 Projects and workspaces

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-PROJ-01 | P0 | Create, open, rename, duplicate, archive, and delete projects; show recent and example projects. | New project opens on a blank canvas; deleted project is recoverable for 30 days in cloud and requires confirmation; recent list resolves after restart. |
| FR-PROJ-02 | P0 | Workspace/project switcher and branch-binding indicator in the top bar. | Active project and branch are always visible; switching projects never loses unsaved work and warns on unsynced local-only projects. |
| FR-PROJ-03 | P0 | Project settings for name, icon, framework adapter, package manager, default branch, connected repo, and member access. | Changes persist; destructive repo reconnects require confirmation; settings are role-gated. |
| FR-PROJ-04 | P1 | Portable `.operotter` project archive import/export (document, assets, metadata, no secrets). | Export from project menu; import restores pages, layers, tokens, and asset references; secrets and tokens are excluded. |
| FR-PROJ-05 | P0 | Named version history snapshots with diff and restore. | User can create, name, preview-diff, and restore a snapshot; restore creates a new version and never destroys history. |

### 10.2 Canvas engine and navigation

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-CANVAS-01 | P0 | Infinite canvas with pan, zoom (1%–6400%), fit-to-screen, fit-selection, zoom presets, and minimap toggle. | Wheel/pinch zoom anchors at pointer; Space-drag and middle-drag pan; fit centers selected bounds with padding; zoom level is always readable. |
| FR-CANVAS-02 | P0 | Selection model supports click, Shift/Cmd-click, marquee, select-all, escape, and layer-tree sync. | Selection is identical across canvas, layer tree, and inspector; hidden/locked layers are not selectable on canvas. |
| FR-CANVAS-03 | P0 | Direct manipulation: move, resize, rotate, nudge, snapping, smart guides, alignment, and distribution. | Drag previews at 60 fps for 1,000 nodes; smart guides appear within 8 px; arrow keys nudge 1 px (Shift = 10 px); multi-select aligns/distributes. |
| FR-CANVAS-04 | P0 | Scene graph supports frames, groups, rectangles, ellipses, lines, paths, text, components, instances, and code-bound nodes with clipping and z-order. | Reparenting preserves visual position when constraints allow; cyclic nesting is rejected; code-bound nodes show their source mapping. |
| FR-CANVAS-05 | P0 | Drawing tools: frame, shape, pen/vector, text, and code placement, with contextual hints and cursor changes. | Drawing creates an undoable object with sensible defaults; Escape cancels; tool remains active only when the user pins it (sticky-tool preference). |
| FR-CANVAS-06 | P0 | Pages: create, rename, reorder, duplicate, delete, and bind to a route when a repo is connected. | Page operations are undoable; route binding is unique per branch unless explicitly duplicated with a suffix; active page persists per project. |
| FR-CANVAS-07 | P0 | Layer tree: expand/collapse, search, rename, visibility, lock, drag reorder, group/ungroup. | Changes mirror on canvas immediately; search highlights matches and expands ancestors; rename commits on Enter and cancels on Escape. |
| FR-CANVAS-08 | P0 | Undo/redo history, debounced autosave, and crash recovery. | At least 100 undo steps per session; reload restores the latest document within 2 s; a crash never loses more than 10 s of edits. |
| FR-CANVAS-09 | P1 | Responsive breakpoints (desktop/tablet/mobile) and per-breakpoint overrides and constraints. | Switching breakpoints previews at target width; overrides are scoped to the breakpoint; reset-to-base is explicit. |
| FR-CANVAS-10 | P0 | Canvas performance budget: 60 fps pan/zoom at 1,000 nodes; 10,000-node document opens in under 4 s on reference hardware. | Automated benchmark runs in CI on the reference fixture; p95 frame time ≤ 16.7 ms at 1,000 nodes; regressions >15% fail the check. |

### 10.3 Objects, layout, and visual properties

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-OBJ-01 | P0 | Geometry inspector for position, size, rotation, corner radius, constraints, and unit selection (px/%/rem). | Editing a field updates the canvas on commit; mixed multi-select shows "Mixed"; percent values resolve against the parent frame. |
| FR-OBJ-02 | P0 | Auto layout (stack) with direction, gap, padding, alignment, hug/fill/fixed sizing, and wrapping. | Reordering children updates layout; resizing a hug parent recomputes size; constraints never produce negative dimensions. |
| FR-OBJ-03 | P1 | Grid and masonry layout containers with columns/rows, gap, padding, and responsive column counts. | Changing column count reflows children without overlap; masonry height is measured from children; layout survives save/reload. |
| FR-OBJ-04 | P0 | Typography controls: font family, weight, size, line height, letter spacing, alignment, decoration, and units px/rem/em/%/ch. | Unit changes preserve visual size where possible; missing fonts fall back and are flagged; text auto-height matches rendered bounds. |
| FR-OBJ-05 | P0 | Visual styling: fills (solid/linear/radial), strokes, opacity, radius, shadows, blurs, blending, and border styles. | Inspector edits render immediately; styles can bind to tokens; copy/paste style works across compatible node types. |
| FR-OBJ-06 | P1 | Vector editing: point/handle editing, boolean operations, SVG import/export, and icon animation hooks. | Closing an open path fills correctly; boolean result is undoable; exported SVG contains no editor-only metadata. |
| FR-OBJ-07 | P0 | Canvas nodes map to source locations when repo-connected; inspector shows component name, file, and props. | Selecting a bound node highlights its layer and shows source; unbound nodes are labeled "Not in repo" with a create-new action. |
| FR-OBJ-08 | P0 | Inspector and agent patches reject invalid values and surface token mismatches before applying. | Out-of-range values are clamped or rejected with a message; hard-coded values replacing a token require an explicit "create token" or "one-off override" choice. |

### 10.4 Agent panel and multi-agent runtime

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-AGENT-01 | P0 | Agent chat with streamed text, tool events, plan steps, attachments, conversation history, and new/rename/delete thread actions. | Runs survive panel tab switches and reloads (cloud) or local resume; each run is attributable to a user and model; threads persist per project. |
| FR-AGENT-02 | P0 | Model/provider picker supporting multiple providers, BYO API keys, and supported subscription/OAuth adapters; connection health visible. | Keys are never sent to the client after save; disconnected providers show actionable errors; model picker only lists verified models. |
| FR-AGENT-03 | P0 | Specialist agent roles: Planner, Product/UX, Visual Designer, Accessibility Reviewer, Motion Designer, Codegen Engineer, and Reviewer; users can address roles or let the orchestrator route. | Each role has a versioned system prompt and tool allowlist; routing is visible in the run; agents cannot exceed their tool scopes. |
| FR-AGENT-04 | P0 | Real plan/step progress driven by runtime events, not timers; steps include status, duration, and compact evidence. | Plan updates are idempotent and replayable; failed steps show an error and recovery action; a finished run never claims success for skipped steps. |
| FR-AGENT-05 | P0 | Context assembly from selection, active page, layers, tokens, components, repo map, and user attachments, shown as removable context chips. | User can see and remove context before sending; token/component citations are included in proposals; context respects role permissions. |
| FR-AGENT-06 | P0 | Tool protocol for reading state, searching design system/repo, proposing/applying patches, running checks, creating snapshots, and proposing PRs. | Tools validate inputs with schemas; every mutating tool produces an auditable event; no tool can force-push or deploy. |
| FR-AGENT-07 | P0 | Reversible patch lifecycle: proposed → approved/rejected → applied → reverted; large or risky patches require approval. | Proposal shows before/after summary and affected nodes; partial apply is supported per frame/component; revert restores exact prior state. |
| FR-AGENT-08 | P0 | Pause, stop, retry, and resume for runs; cancellation is prompt and does not leave half-applied patches. | Stop acknowledges within 500 ms; no further patch is applied after stop; retry resumes from the last safe step or starts a new attempt with history. |
| FR-AGENT-09 | P0 | Usage metering, per-workspace budgets, quotas, and cost estimates per run. | Each run records tokens/tool units/cost where provider reports them; admin can set soft/hard caps; over-budget runs stop before the next model call. |
| FR-AGENT-10 | P1 | Prompt/eval harness with golden tasks for canvas edits, token fidelity, codegen, and review quality. | CI runs the eval suite nightly and on prompt changes; results are stored with version, model, and pass/fail reasons; regression blocks release. |
| FR-AGENT-11 | P1 | Sandboxed preview builds for generated code, with logs and screenshots returned to the run. | Build runs in an isolated sandbox with no user-machine access; timeouts and size limits are enforced; artifacts are downloadable and expire. |
| FR-AGENT-12 | P1 | Reviewer agent posts inline findings (accessibility, responsiveness, token drift, UX copy) with severity and suggested fixes. | Findings appear as comments tied to nodes; accept/dismiss is recorded; blocking findings prevent "ready" status until resolved or waived. |

### 10.5 Design systems and assets

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-DS-01 | P0 | Token store for color, typography, spacing, radius, shadow, and motion, with themes (light/dark) and aliases. | Token rename propagates to bound layers; circular aliases are rejected; tokens are versioned in the document and diffable. |
| FR-DS-02 | P0 | Style inspector binds fills, type, spacing, radius, and effects to tokens; allows explicit overrides and detach. | Bound layers show token names; a detached override is labeled as a one-off; inspector can rebind to a token in one action. |
| FR-DS-03 | P0 | Component library: create, import, and edit components; instances with props, variants, slots, and overrides. | Editing a main component updates instances unless an override exists; variant selection maps to a prop; detach keeps visual appearance. |
| FR-DS-04 | P0 | Library tab lists components and tokens with search, preview, and insert-on-canvas. | Insert places an instance in the viewport center or at a clicked point; search is keyboard accessible; empty/loading states exist. |
| FR-DS-05 | P1 | Import/export tokens as CSS custom properties, Tailwind theme, and JSON (W3C Design Tokens style). | Round-trip of supported token types is lossless; unsupported types produce warnings, not silent drops; export is deterministic. |
| FR-DS-06 | P0 | Repo design-system sync with drift detection and conflict reporting. | Indexing lists tokens/components found in code with confidence; manual overrides are flagged when code changes; sync never overwrites local edits without review. |
| FR-DS-07 | P0 | Asset manager for images, fonts, and SVGs with upload, preview, replace, optimize, and R2-backed cloud storage. | Uploads validate MIME/type and size; replacing an asset updates references; unused assets can be found and removed. |

### 10.6 Motion

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-MOTION-01 | P0 | Motion inspector for a selected layer/group/variant: preset list, timeline, and play/pause loop preview. | Selecting an element scopes motion to it; timeline scrubbing updates preview; motion is stored with the node and serialized in the document. |
| FR-MOTION-02 | P1 | Agent-driven motion generation for a selected element with proposed tracks and rationale. | Proposal names affected properties and timings; user can accept, edit, or reject; generated motion uses design-system motion tokens when present. |
| FR-MOTION-03 | P0 | Motion tuning controls for duration, delay, easing (presets and cubic-bezier/spring), stagger, and direction. | Slider/input changes preview live and are undoable; values clamp to safe ranges; multiple tracks can share or override easing. |
| FR-MOTION-04 | P0 | Export motion as CSS keyframes/transitions or JS tokens, with a `prefers-reduced-motion` fallback. | Export matches preview within 1 frame; reduced-motion fallback removes non-essential movement; exported code compiles in the target adapter. |
| FR-MOTION-05 | P1 | Apply motion to component states/variants (for example tab active, card hover, chart enter). | State-bound motion survives variant switching and codegen; deleting a variant cleans up orphan tracks with confirmation. |

### 10.7 GitHub integration and code delivery

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-GH-01 | P0 | GitHub App installation/OAuth; connect personal or organization repos; list repos with search and permissions. | OAuth state is validated; only installed repos are listed; tokens are stored server-side encrypted and never logged; disconnect revokes local tokens. |
| FR-GH-02 | P0 | Choose or create a branch; show branch binding in the top bar; switching branches reloads matching canvas state safely. | Unsaved work is never discarded silently; new branch names are validated against Git rules; default branch is never written directly by Operotter. |
| FR-GH-03 | P0 | Repository indexing for framework, routes/pages, components, tokens, assets, and package manager, with incremental refresh. | Indexing handles repos up to 50k files / 200 MB source within 5 minutes; status and failures are visible; a refreshed index records commit SHA. |
| FR-GH-04 | P0 | Mapping between canvas pages/nodes and source files/routes/components, with confidence and unmatched-item reports. | Each bound node shows file and symbol; renames are detected on refresh where possible; unmatched canvas nodes are clearly marked. |
| FR-GH-05 | P0 | Codegen adapter for React + TypeScript with CSS Modules or Tailwind tokens; deterministic formatting and import organization. | Generated files parse and pass the target project's typecheck/lint when the fixture supports it; unsupported canvas features cause explicit errors rather than silent drops. |
| FR-GH-06 | P0 | Diff preview before delivery: files changed, additions/deletions, generated-vs-hand-written boundaries, and warnings. | User can expand per-file diffs; edits to files outside the mapped surface are blocked or require explicit confirmation; no binary files are generated unexpectedly. |
| FR-GH-07 | P0 | Create a draft pull request with title, description (summary, changes, test plan, agent attribution), labels/assignee defaults, and idempotency. | Repeating "Create PR" for the same run updates/reuses the open draft; protected branch push attempts are impossible via the tool protocol; PR link is stored on the project. |
| FR-GH-08 | P0 | Pull remote changes and resolve conflicts with three-way UI or guided agent proposals; never force-push. | Conflicts show base/local/remote; unresolved conflicts block PR update; remote changes never overwrite local unsaved edits. |
| FR-GH-09 | P0 | Sync PR status, checks, reviews, and comments into the project activity view. | Status updates within 60 s of webhook; stale status is labeled; user can open the PR on GitHub in one click. |
| FR-GH-10 | P1 | Preview deployment and visual diff for PRs where the repo exposes a preview command/URL. | Preview URL is shown only after a successful sandbox build; before/after screenshots are attached to the PR summary; failures surface logs. |

### 10.8 Collaboration, sharing, and versioning

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-COLLAB-01 | P0 | Realtime collaborative editing with CRDT convergence, awareness (cursors, selections, names, colors), and reconnect. | Two clients editing concurrently converge to the same document; offline edits merge on reconnect; remote cursors are throttled and cleared on disconnect. |
| FR-COLLAB-02 | P1 | Threaded comments anchored to nodes/pages, with @mentions, resolve/reopen, and review mode. | Anchored comments follow nodes; orphaned anchors are shown in an "Unanchored" list; mention recipients get in-app/email notifications per preferences. |
| FR-COLLAB-03 | P0 | Share links and invites with view/comment/edit roles, optional expiry and passcode for public links. | Revoking a link blocks access within 5 s; guests see only allowed surfaces; copy-link works with clipboard fallback; analytics record views without PII. |
| FR-COLLAB-04 | P0 | Workspace roles: owner, admin, editor, commenter, viewer; repo/billing actions are owner/admin only. | Server-side authorization tests cover every role/action pair; UI hides unavailable actions but never relies on hiding alone. |
| FR-COLLAB-05 | P0 | Offline editing queue for cloud projects with clear sync status and safe merge. | Edits made offline persist locally and merge on reconnect; conflicts are surfaced, not dropped; user can export an offline copy. |
| FR-COLLAB-06 | P1 | Notification center and email digests for mentions, comments, run completion, PR status, and invites. | Users can mute per project/type; unsubscribe works; no notification body contains secret or token data. |
| FR-COLLAB-07 | P0 | Version history with named snapshots, autosave checkpoints, diff summary, and restore-as-new-version. | Restoring a snapshot affects all collaborators consistently; checkpoint retention follows plan limits; deleted projects retain history for 30 days. |

### 10.9 Desktop, offline, and local files

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-DESK-01 | P1 | Signed Tauri builds for Windows and macOS (Linux AppImage best-effort), with stable/beta update channels and rollback. | Installers pass platform signing checks; update prompt is non-blocking; failed update rolls back to the previous version. |
| FR-DESK-02 | P1 | Deep links (`operotter://project/...`) and `.operotter` file association. | Links open the correct project/page after auth; unknown or unauthorized links show a safe error; file open restores state. |
| FR-DESK-03 | P0 | Offline-capable local projects; cloud projects queue edits and agent run creation while offline. | App starts and edits with no network; queued actions are visible and replay safely; agent calls fail with a clear offline message. |
| FR-DESK-04 | P1 | Local filesystem workspace option: choose a folder for `.operotter` documents, assets, and exports. | Path traversal is prevented; file watcher handles external changes without clobbering; user controls retention. |
| FR-DESK-05 | P1 | Opt-in crash reports and diagnostics with PII redaction. | Crash dialog explains what is sent; users can inspect and clear logs; reports exclude document text and secrets by default. |

### 10.10 Security, privacy, and compliance

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-SEC-01 | P0 | Authentication for cloud features with secure sessions; email verification; MFA for owners/admins; SSO as a post-v1 extension. | Session cookies are HttpOnly/Secure/SameSite; stolen-session revocation exists; auth events are audit-logged. |
| FR-SEC-02 | P0 | Secrets vault for BYO model keys and provider OAuth tokens: envelope encryption at rest, never returned to clients, never logged. | Only a masked fingerprint is displayable; decrypt access is limited to the model gateway service; key rotation and deletion are audited. |
| FR-SEC-03 | P0 | Least-privilege GitHub App and OAuth scopes; short-lived installation tokens; user can revoke access. | Tokens are minted per operation, expire within an hour, and are never persisted in plaintext; webhook signatures are verified. |
| FR-SEC-04 | P0 | Sandbox isolation for agent codegen/builds: no host mounts, restricted network egress, CPU/memory/disk/time quotas, per-run cleanup. | A compromised build cannot read other runs' data or call metadata endpoints; SSRF protections block private IP ranges and redirects. |
| FR-SEC-05 | P0 | Application hardening: strict CSP, CSRF protection, schema validation, rate limits, file-type validation, and Turnstile + server-side Siteverify on public forms. | Security tests cover XSS/CSRF/SSRF/path traversal/upload abuse; Turnstile tokens are verified server-side and never trusted client-side. |
| FR-SEC-06 | P0 | Audit log for auth, project access, repo/PR actions, billing, admin changes, and secret events; export for admins. | Log entries are tamper-evident and retained per policy; users can filter by actor/action/date; logs never contain secret values. |
| FR-SEC-07 | P0 | Privacy program: retention schedule, export/delete account and project data, subprocessor list, telemetry opt-out, encrypted transport and storage. | Data deletion completes within 30 days including backups; export is machine-readable; privacy policy and DPA template are published before paid launch. |

### 10.11 Operations, billing, and growth

| ID | Priority | Requirement | Acceptance criteria |
| --- | --- | --- | --- |
| FR-OPS-01 | P0 | Onboarding that gets a user to a first meaningful result: create/import project, connect repo (optional), choose or create design system, send first prompt. | Onboarding completion is measured; user can skip steps and return later; a demo project is available without connecting external services. |
| FR-OPS-02 | P1 | Public site with product story, waitlist/early-access capture, Turnstile, changelog, and status page. | Waitlist submissions are validated and rate-limited; confirmation email works; page passes accessibility and performance budgets. |
| FR-OPS-03 | P1 | Plans and entitlements: Free and Pro (Pro includes unlimited agents and private canvases as the reference positioning), trial, seat/project limits defined by finance. | Entitlements are enforced server-side and reflected in UI; upgrade takes effect after payment webhook; no paywalled feature bypass. |
| FR-OPS-04 | P1 | Billing portal, invoices, plan changes, cancellation, and failed-payment handling through a PCI-compliant provider. | Card data never touches Operotter servers; webhooks are signature-verified and idempotent; cancellation preserves export access through the paid period. |
| FR-OPS-05 | P0 | Observability: structured logs, traces, error reporting, product analytics, feature flags, and SLO dashboards. | Every API request and agent run has a correlation ID; alerts fire on SLO burn; analytics excludes document content and secrets. |
| FR-OPS-06 | P1 | In-app support/feedback, help center, keyboard shortcut reference, and release notes. | Feedback includes app version and correlation ID with consent; help content is searchable; shortcuts are discoverable in-app. |

---

## 11. Data model

The document model is the backbone of editing, undo/redo, collaboration, agent patches, and codegen. The production model is a CRDT document (Yjs recommended) with a versioned schema and deterministic serialization for export/codegen.

| Entity | Key fields | Notes |
| --- | --- | --- |
| `User` | `id`, `email`, `name`, `avatarUrl`, `authProviders`, `locale`, `createdAt` | PII minimized; email verified for cloud features. |
| `Org` / `Workspace` | `id`, `name`, `slug`, `plan`, `seats`, `settings`, `ownerId` | Billing and membership boundary; a personal workspace exists for every user. |
| `Project` | `id`, `workspaceId`, `name`, `icon`, `mode` (`local`/`cloud`), `framework`, `packageManager`, `settings`, `createdAt`, `archivedAt` | Local projects have no cloud row until linked/uploaded. |
| `RepoBinding` | `projectId`, `installationId`, `repoFullName`, `defaultBranch`, `framework`, `indexedSha`, `indexedAt`, `status` | One active binding per project in v1. |
| `BranchBinding` | `projectId`, `branch`, `baseBranch`, `headSha`, `draftPrNumber?`, `status` | Maps a canvas branch state to Git. |
| `Document` | `id`, `projectId`, `schemaVersion`, `yDocState`, `hash`, `updatedAt` | CRDT state stored as binary snapshot + incremental updates. |
| `Page` | `id`, `name`, `order`, `route?`, `breakpoints`, `background`, `bounds` | Route binding is unique within a branch. |
| `Node` | `id`, `parentId`, `type`, `name`, `visible`, `locked`, `transform`, `size`, `constraints`, `styleRefs`, `props`, `text?`, `sourceRef?`, `motionIds`, `childrenOrder` | Tree stored relationally in the CRDT map; z-order from `childrenOrder`. |
| `ComponentDef` | `id`, `name`, `sourceRef?`, `propsSchema`, `variants`, `slots`, `defaultNodeIds` | Instances reference `ComponentDef.id` + prop overrides. |
| `TokenSet` | `id`, `name`, `theme`, `tokens` (`color`, `type`, `space`, `radius`, `shadow`, `motion`), `sourceRef?` | Bound styles reference token IDs, not raw values. |
| `Asset` | `id`, `projectId`, `kind`, `filename`, `mimeType`, `size`, `hash`, `r2Key?`, `localPath?`, `width?`, `height?` | R2 for cloud; hashed filenames; virus/type checks on upload. |
| `Thread` | `id`, `projectId`, `pageId?`, `title`, `createdBy`, `modelConfig`, `agentRoleIds`, `createdAt` | Agent conversations; messages stream and persist. |
| `Run` | `id`, `threadId`, `projectId`, `userId`, `status`, `plan`, `model`, `provider`, `usage`, `costEstimate`, `startedAt`, `endedAt`, `error?` | Durable Object coordinates active run; D1 stores summary. |
| `Patch` | `id`, `runId`, `projectId`, `baseDocHash`, `summary`, `ops`, `status`, `reviewedBy`, `appliedAt`, `revertedAt` | Ops are reversible canvas mutations; status lifecycle in FR-AGENT-07. |
| `SourceDiff` | `id`, `runId`, `projectId`, `branch`, `baseSha`, `files`, `checks`, `status` | Generated by codegen/sandbox; used for PR creation. |
| `PullRequestLink` | `id`, `projectId`, `repoFullName`, `number`, `url`, `state`, `isDraft`, `headRef`, `baseRef`, `checksStatus`, `updatedAt` | Synced from GitHub webhooks. |
| `Comment` | `id`, `projectId`, `pageId`, `anchorNodeId?`, `threadId?`, `authorId`, `body`, `status`, `mentions`, `createdAt` | Anchors are CRDT-relative when possible. |
| `ShareLink` | `id`, `projectId`, `tokenHash`, `role`, `expiresAt?`, `passcodeHash?`, `revokedAt?`, `createdBy` | Raw tokens are never stored. |
| `Subscription` | `workspaceId`, `plan`, `status`, `providerCustomerId`, `providerSubscriptionId`, `currentPeriodEnd`, `entitlements` | Billing provider IDs only; no card data. |
| `AuditEvent` | `id`, `workspaceId`, `actorId`, `action`, `targetType`, `targetId`, `metadata`, `ipHash`, `createdAt` | Append-only; exportable; redact secrets. |
| `UsageEvent` | `id`, `workspaceId`, `projectId`, `runId?`, `kind`, `quantity`, `unit`, `costMicros`, `createdAt` | Aggregated for quotas and billing dashboards. |

### 11.1 Document invariants

- Every node has exactly one parent (or is a page-level root) and appears once in its parent's `childrenOrder`.
- A node's `styleRefs` may point only to tokens in the project's token sets; raw values are kept as explicit overrides with a reason.
- Patches include `baseDocHash`. If the document has changed beyond the touched nodes since proposal, the patch is flagged as stale and must be rebased or rejected.
- Undo/redo and agent patch revert use the same inverse-op mechanism; no separate ad-hoc undo paths.
- Deleting a node removes or re-anchors dependent comments, motion tracks, and instance references atomically.
- Secrets, provider credentials, and ephemeral OAuth tokens are never stored in the document.

---

## 12. Agent system requirements and behavior

### 12.1 Roles and responsibilities

| Role | Responsibility | Tool allowlist (proposed) |
| --- | --- | --- |
| **Planner** | Decompose the request; decide which specialists are needed; define done criteria. | Read context, search design system/repo; no mutation. |
| **Product/UX agent** | Clarify flows, states, copy, and edge cases; write the UX brief. | Read context, propose notes/comments. |
| **Visual Designer** | Propose frames, layout, typography, color, and component choices grounded in tokens. | Read context, propose canvas patches. |
| **Accessibility Reviewer** | Check contrast, semantics, focus order, target sizes, labels, and reduced motion. | Read context, propose focused fixes and comments. |
| **Motion Designer** | Propose motion tracks for the selected element or state. | Read context, propose motion patches. |
| **Codegen Engineer** | Map applied canvas changes to source changes for the configured adapter. | Read context, propose source diff, run sandbox checks. |
| **Reviewer** | Inspect patch/diff and preview evidence; produce severity-ranked findings. | Read patch/diff/checks; add findings. |

The orchestrator is a Durable Object–backed run coordinator. Agents cannot call mutating tools outside the run's approval policy. Details are in [Architecture](ARCHITECTURE.md).

### 12.2 Run loop

1. **Intake:** validate prompt, attachments, budget, provider connection, and project permissions; create `Run` with an idempotency key.
2. **Plan:** Planner produces a short plan (3–7 steps) with explicit done criteria and a target set of pages/nodes.
3. **Retrieve:** assemble context (selection, page, tokens, components, repo map, relevant history) and show context chips to the user.
4. **Propose:** specialist produces a structured patch (and/or comments, motion, source diff) validated against JSON Schema and document invariants.
5. **Evaluate:** apply patch to a shadow document; dry-run invariants, token checks, accessibility heuristics, and (if code-bound) sandbox build/tests.
6. **Review/approve:** present diff summary. Auto-apply only patches under the low-risk threshold and only if the user has enabled auto-apply; otherwise wait for approval.
7. **Apply:** commit patch to the live CRDT with a snapshot checkpoint; emit an audit event.
8. **Iterate or finish:** allow follow-up turns; persist run summary, usage, and artifacts. PR creation is always an explicit user action (FR-GH-07).

### 12.3 Guardrails

- No destructive tool (delete page, overwrite hand-written file, force-push, merge PR, deploy) is callable by an agent directly.
- Every mutating tool is schema-validated, scoped to the project, and reversible.
- Prompt injection in repo content, attachments, or web content is treated as untrusted data and never grants new tools. Retrieved content is labeled with provenance.
- Agents must not invent token names or component props; when a match is missing they propose a new token/component explicitly for approval.
- Provider errors, rate limits, timeouts, and budget exhaustion end the run in a typed state with a retry path.
- Evaluation datasets use only projects/users that opted in; customer data is never used for training by default.

---

## 13. System architecture summary

The full design is in [ARCHITECTURE.md](ARCHITECTURE.md). The product-level boundaries are:

```mermaid
flowchart LR
  subgraph Client["Client (Tauri desktop / web)"]
    UI["React UI shell"] --> Canvas["Canvas engine & scene graph"]
    Canvas <--> Doc["Yjs document + local IndexedDB/SQLite"]
    UI --> AgentUI["Agent panel & run timeline"]
    Doc --> PatchEngine["Patch engine / undo-redo"]
  end

  subgraph Edge["Cloudflare control plane"]
    API["Workers API / BFF"] --> Auth["Auth & RBAC"]
    API --> CollabDO["Durable Object: project room"]
    API --> RunDO["Durable Object + Agents SDK: run coordinator"]
    API --> DB["D1: metadata, runs, audit, usage"]
    API --> R2["R2: assets, snapshots, artifacts"]
    API --> Queue["Queues: indexing, codegen, email"]
    RunDO --> ModelGW["Model gateway (BYO keys / OAuth)"]
    Queue --> Sandbox["Sandbox: codegen, build, tests, preview"]
    API --> GitHub["GitHub App"]
    RunDO --> GitHub
    RunDO --> DB
  end

  Doc <-->|"CRDT sync"| CollabDO
  AgentUI <-->|"WebSocket / SSE"| RunDO
  CollabDO --> DB
  Sandbox --> R2
  GitHub -->|"webhooks"| API
```

- **Client:** React + Vite + TypeScript; Tauri 2 shell; Yjs CRDT document; local persistence (IndexedDB for web, SQLite/files for desktop); canvas renderer behind an engine boundary so it can be benchmarked and swapped.
- **Control plane (proposed Cloudflare):** Workers for HTTP/BFF and webhooks; Durable Objects for realtime project rooms and per-run coordination; Agents SDK for model/tool orchestration; D1 for relational metadata; R2 for assets, snapshots, and artifacts; Queues for indexing/codegen/email; Cloudflare Sandbox for isolated commands; Turnstile for public forms; Email for notifications.
- **Model gateway:** server-side provider adapters for BYO API keys and supported subscription tokens. The client only selects a connection; it never receives decrypted credentials.
- **GitHub App:** least-privilege permissions, installation tokens minted per operation, webhooks for push/PR/check events, always draft PRs, never direct writes to protected branches.
- **Local project mode:** the desktop app can operate without the control plane for design-only work. Cloud sync, realtime collaboration, repo indexing, and agent runs with server-stored keys require connectivity; bring-your-own local provider gateways are a future option.

### 13.1 Non-functional requirements

| Category | Requirement |
| --- | --- |
| Performance | Canvas 60 fps at 1,000 nodes; local save acknowledgment < 100 ms; cloud sync acknowledgment p95 < 500 ms; first token p50 ≤ 2 s / p95 ≤ 5 s; cold desktop launch ≤ 3 s to interactive on reference hardware. |
| Scalability | 50k-file repo index in ≤ 5 min; 50 concurrent collaborators per project room (hard cap tested); 10k-node documents at v1.0. |
| Availability | Control plane 99.9% monthly for auth/sync/API; agent runs degrade gracefully when a model provider is down; local editing remains available offline. |
| Durability | Cloud document snapshots every 5 min and on every applied patch; RPO ≤ 5 min, RTO ≤ 4 h; asset storage 11 nines via R2; 30-day soft delete. |
| Security | OWASP ASVS Level 2 target for the control plane; threat model reviewed before beta; secrets never in logs/client; sandbox escape and SSRF tests in CI. |
| Accessibility | WCAG 2.2 AA for app chrome and public site; full keyboard operation of core canvas editing; visible focus; respect `prefers-reduced-motion`. |
| Privacy | Data minimization, telemetry opt-out, export/delete within 30 days, published subprocessor list, regional data residency evaluated post-v1. |
| Compatibility | Windows 10/11, macOS 13+, Linux AppImage (best effort); latest two versions of Chrome, Edge, Firefox, Safari for the web client. |
| Localization | All UI strings externalized; `en` at launch; layout tolerates 30% expansion. |
| Observability | Correlation IDs across client/API/run/sandbox; structured logs; traces for run steps; SLO dashboards and alerts. |
| Maintainability | Typed API contracts and schemas; document schema migrations; ADRs for irreversible decisions; dependency and license scanning in CI. |

---

## 14. Analytics and instrumentation

Events are privacy-preserving: no document text, prompts, file contents, or secrets in analytics. Raw events land in the analytics pipeline; product dashboards aggregate by workspace and plan.

| Event | Key properties | Purpose |
| --- | --- | --- |
| `project_created` | `mode`, `source` (`blank`/`example`/`import`) | Activation funnel |
| `repo_connected` | `provider`, `repo_visibility`, `framework` | Activation; repo mix |
| `repo_indexed` | `duration_ms`, `files`, `components`, `tokens`, `status` | Index quality and performance |
| `agent_run_started` | `run_id`, `thread_id`, `roles[]`, `provider`, `model` | Adoption; routing |
| `agent_run_step` | `run_id`, `step_id`, `role`, `status`, `duration_ms` | Reliability and latency |
| `agent_patch_proposed` | `run_id`, `patch_id`, `nodes_touched`, `risk_level` | Acceptance funnel |
| `agent_patch_resolved` | `patch_id`, `resolution` (`applied`/`edited`/`rejected`/`reverted`), `latency_ms` | Core quality metric |
| `token_fidelity_checked` | `bound`, `overrides`, `new_tokens_proposed` | G3 design-system fidelity |
| `motion_created` | `source` (`agent`/`manual`), `tracks`, `duration_ms` | Motion adoption |
| `pr_created` | `run_id`, `files_changed`, `additions`, `deletions`, `draft` | North-star leading indicator |
| `pr_status_changed` | `state`, `checks_status` | Merge-rate denominator/numerator |
| `share_link_created` / `share_viewed` | `role`, `surface` | Collaboration adoption |
| `quota_blocked` / `run_over_budget` | `limit_kind`, `plan` | Monetization and guardrails |
| `error_shown` | `surface`, `code`, `correlation_id` | Quality |

Instrumentation requirements: stable event names, typed schemas, workspace-level opt-out, IP truncation/hashing, and a data-retention schedule. Experiments use feature flags with a documented owner and expiry date.

---

## 15. Release plan and quality gates

The detailed timeline is in [ROADMAP.md](ROADMAP.md).

| Milestone | Outcome | Exit gate |
| --- | --- | --- |
| **v0.1.0** | Prototype + PRD + backlog + agent skills | `npm run build`, `npm run smoke` (31/31), docs complete, issues published |
| **v0.2 Canvas core** | A genuinely editable single-user canvas with local persistence | 20-step manual editing script + performance benchmark in CI; no data loss in crash test |
| **v0.3 Agent runtime** | Real BYO-agent runs applying reversible canvas patches | 3 providers pass smoke matrix; eval harness ≥70%; no direct destructive tools |
| **v0.4 Design systems & motion** | Token/component/motion model wired to canvas | Round-trip token test; component instance tests; motion export compiles in fixtures |
| **v0.5 GitHub sync** | Repo index → codegen → draft PR on test repos | 5 fixture repos (React/TS, Tailwind, CSS Modules) produce passing draft PRs; zero direct default-branch writes |
| **v0.6 Collaboration & cloud** | Realtime rooms, sharing, comments, RBAC, cloud storage | Concurrent edit fuzz test; RBAC matrix tests; restoration drill |
| **v1.0 Launch** | Signed desktop builds, billing, hardening, onboarding, support | Security review, accessibility audit, SLO dashboards, billing test-mode E2E, incident runbook |

### Definition of Done for any feature

- Acceptance criteria met and demonstrated on the target surface(s).
- Automated tests for logic and user-visible behavior; smoke test extended when the prototype surface changes.
- Empty/loading/error/offline states addressed.
- Keyboard and screen-reader behavior verified for UI.
- Telemetry events added where the metric table requires them.
- Docs and backlog updated; no unlabeled simulation remains.
- Security review for any new external integration, file upload, or code-execution path.

---

## 16. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Canvas engine scope balloons | High | High | Time-box the engine spike; ship a constrained node set in v0.2; keep the renderer behind an interface; benchmark from day one (OPR-001, OPR-008). |
| Codegen produces diffs that do not compile or clobber hand-written code | High | High | Start with one adapter and fixture repos; generated-file markers; sandbox typecheck/tests; diff preview; draft PR only (OPR-027, OPR-028). |
| Agent costs or latency are unacceptable | Medium | High | BYO keys; per-run budgets and caps; small context via retrieval; cache repo index; show cost estimate; pause/kill controls (OPR-009, OPR-018). |
| Prompt injection or malicious repo content hijacks agents | Medium | High | Untrusted-content labeling; tool allowlists; no destructive tools; sandbox egress limits; security review (OPR-037). |
| Realtime collaboration data loss | Medium | High | CRDT with invariant tests, snapshots, offline queue tests, restore drills (OPR-031, OPR-035). |
| Cloudflare vendor lock-in concerns | Medium | Medium | Abstract storage/auth/gateway behind service interfaces; export formats are open; document self-host path as post-v1 work. |
| BoardUI or other tools ship the same feature set faster | High | Medium | Differentiate on multi-agent review, patch auditability, repo fidelity, local-first/BYO, and eval-backed quality; avoid feature-list parity races. |
| Licensing and IP ambiguity | Medium | High | Choose a project license; keep third-party notices; do not copy competitor code/assets; track contributions (OPR-042). |
| GitHub token/secret leakage | Low | High | Server-side vault; short-lived installation tokens; secret scanning; least privilege; audit logs (OPR-025, OPR-037). |
| Accessibility regressions in app chrome or generated UI | Medium | Medium | Automated axe checks in CI + manual keyboard audits; accessibility reviewer agent findings; acceptance criteria per flow (OPR-039). |
| Solo-maintainer bandwidth | High | Medium | Milestone slicing; well-specified issues; good-first-issue label; contribution guide; avoid parallel rewrites of core areas. |

---

## 17. Open questions and decisions needed

| # | Question | Owner | Needed by | Default if undecided |
| --- | --- | --- | --- | --- |
| Q1 | Which license should the project use (for example Apache-2.0, MIT, AGPL-3.0, or source-available)? | Owner | Before public contribution launch | No root license; viewing/contribution only as stated in README (OPR-042). |
| Q2 | Build the canvas engine in-house on a CRDT scene graph or adopt an extensible open-source engine? | Engineering | v0.2 kickoff | Time-boxed spike comparing both against OPR-001/008 budgets. |
| Q3 | Which frameworks/adapters ship first? | Engineering | v0.5 kickoff | React + TypeScript with CSS Modules; Tailwind second. |
| Q4 | Which model providers and subscription adapters are supported at v0.3? | Product/Engineering | v0.3 kickoff | At least two API-key providers plus one OAuth-capable subscription provider; verify terms first. |
| Q5 | What are the Free/Pro limits and price? | Owner/Finance | v0.6 | Pro positioning: unlimited agents and private canvases; numeric limits TBD in OPR-038. |
| Q6 | Is Figma import/export required for v1.0? | Product | v0.6 | P2 after v1.0 unless design partners require it (OPR-041). |
| Q7 | What data residency regions are required? | Product/Legal | Before paid launch | US default; EU evaluation post-v1. |
| Q8 | Should cloud projects support guest editing without an account? | Product | v0.6 | View/comment via passcode-protected link; editing requires an account. |
| Q9 | Is local-only mode permanently free? | Owner | v1.0 pricing | Local design-only mode free; cloud collaboration and repo sync are paid entitlements. |
| Q10 | Should the Tauri app bundle a local model gateway for offline agents? | Engineering | Post-v1 | No; offline creation of runs is queued; agents require connectivity. |

---

## 18. Appendices

### 18.1 Glossary

| Term | Meaning |
| --- | --- |
| **Artboard / Frame** | A top-level or nested layout container with fixed or responsive dimensions. |
| **Canvas patch** | A validated, reversible set of mutations to the document proposed by an agent or user action. |
| **CRDT** | Conflict-free replicated data type used for realtime/offline convergence (Yjs recommended). |
| **Design system** | The combination of token sets, components, variants, and usage rules. |
| **Draft PR** | A GitHub pull request marked draft; required delivery mechanism for codegen in v1.0. |
| **Playbook** | Product-facing name for an agent instruction pack scoped to a design activity. Not to be confused with engineering skills in `.agents/skills/`. |
| **Run** | One agent execution attempt from intake to completion, failure, or cancellation. |
| **Shadow document** | A temporary copy of the CRDT used to evaluate a proposed patch before applying it. |
| **SourceRef** | Mapping from a canvas node/page/token to a file, symbol, and range in the connected repo. |
| **Token** | A named design decision (for example `color.text.primary`, `radius.md`). |

### 18.2 Requirement priority definitions

- **P0:** Blocks the milestone exit gate or creates a security/data-loss risk if omitted. Must be completed before the milestone is called done.
- **P1:** Important for adoption or quality; may slip one milestone with an explicit owner decision recorded on the issue.
- **P2:** Valuable but not required for v1.0; can be relabeled after design-partner feedback.

### 18.3 Baseline smoke coverage (v0.1.0)

`scripts/smoke.mjs` covers 31 checks: initial generating state, page switching, sidebar segments, layer selection, tool clicks and keyboard shortcuts, zoom selection and reset, right-panel tabs, task collapse/expand, prompt submission and simulated completion, model picker, share modal and Escape close, PR modal and simulated creation state, and workspace tab switching. `npm run build` type-checks and bundles the app. Any future engine work must keep these interactions green or intentionally replace the corresponding test with the production behavior.

### 18.4 Engineering skills note

The 22 skills in `.agents/skills/` (see [SKILLS.md](SKILLS.md)) are repository engineering tooling for AI coding agents. They are intentionally absent from the product requirements, data model, and application UI. Product-facing agent capabilities are specified in section 10.4 and section 12.
