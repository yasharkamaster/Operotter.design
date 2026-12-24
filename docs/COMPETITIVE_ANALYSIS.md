# Competitive Analysis — BoardUI Canvas and Operotter.design

| Field | Value |
| --- | --- |
| Prepared | 2026-12-25 |
| Reference reviewed | https://www.boardui.com/canvas |
| Method | Public marketing page, embedded product imagery, and on-page FAQ/feature copy |
| Limitation | This is not hands-on testing of a logged-in product. The page invites visitors to join a waitlist for early access, so some capabilities may be previews rather than generally available. Claims below are attributed to the public page. |
| Affiliation | None. Operotter.design is independent and not affiliated with, sponsored by, or endorsed by BoardUI. No BoardUI code, assets, or proprietary content is used. |

## 1. Executive summary

BoardUI Canvas is the clearest public reference for the category Operotter is entering. Its promise is concise: **"Design and ship to production in the same canvas."** The page shows a desktop-class canvas with a multi-agent chat sidebar, pages/layers, style and motion panels, GitHub integration, design-system awareness, layout and typography controls, breakpoints, SVG/icon creation, glass/shader effects, and a design-skill library. It also states that users can bring their own agent subscription or API, and paste Figma frames in and out as editable layers (live-site import is not available "yet").

The product is well positioned around **agent-assisted design that ends in a GitHub pull request**. For Operotter, matching the table stakes is necessary but not sufficient. The opportunity is to win on the parts that determine whether agent-generated design can be trusted in a real codebase:

1. **Reviewable agent work** — explicit proposals, reversible patches, diffs, and audit history.
2. **Repo fidelity** — real indexing, component/token mapping, sandboxed verification, and draft PRs that do not clobber hand-written code.
3. **Multi-agent quality** — planner, designer, accessibility reviewer, motion designer, codegen, and reviewer working from shared context rather than a single chat persona.
4. **Builder ownership** — local-first desktop use, BYO AI, open document/export formats, and a credible path to self-hosting.
5. **Measured quality** — an eval and design-regression harness that makes prompt/model improvements testable.

## 2. What the BoardUI Canvas page says

### 2.1 Positioning and audience

- Headline: **"Design and ship to production in the same canvas."**
- Subhead: **"Bring your favorite agents into Canvas and start designing together. Push updates to your repo when you're ready."**
- FAQ audience: **"Builders who design and ship their own product: designers, developers and founders. You design on a real canvas with your agents beside you, then push what you made to your repo."**
- Page tone and footer: **"An agentic design canvas for builders."**
- Availability signal: **"Join waitlist for early access"** and **"First come, first served."**
- Pricing signal: a **Pro** plan is shown with **"Unlimited agents and private canvases"** and an **"Upgrade to Pro"** action. The exact price was not reliably captured in the reviewed text and is not asserted here.

### 2.2 Observed feature themes

| Theme | What the page shows or states | Product implication |
| --- | --- | --- |
| **Canvas workspace** | Tabs for projects, a left sidebar with Pages/Library/Assets and Layers, a central canvas with frames and zoom (for example 48%, 1212 × 948), right-side Style/Agent/Motion tabs, Share, branch selector, and Create PR. | The table-stakes shell for this category is a three-pane desktop-style editor with project, branch, and PR context. Operotter's v0.1 prototype already resembles this structure. |
| **Multi-agent chat** | Conversation list with specialist names such as "SEO + Security + Product + Support", "customer success agent", "landing page designer", "content reviewer", "marketing bot", "seo bot", "research assistant"; empty state "A few minds. One conversation." | Users expect to configure specialist agents and see them collaborate in one thread. Differentiation must come from orchestration quality and control, not from merely having multiple agents. |
| **Agent configuration** | Fields visible in page imagery include name, label, description, language, notifications, voice, and playback speed; model shown as "Opus 5.5" and "Bypass all". | Agents are treated as configurable teammates with personas and models, not just system prompts. |
| **Skills library** | Categories include UI design, interaction, animation, styles, layout, typography and color, accessibility, UX writing, landing pages, frontend, and custom. Example skills include `frontend-design` (anthropics), `web-design-guidelines` (vercel-labs), `ui-ux-pro-max`, `gpt-tasteskill`, `emil-design-eng`, `impeccable`, `taste-skill-v1`, `make-interfaces-feel-better`, and `interface-design`. Copy: **"Turn on the skills you trust, or add your own. Your agents follow them in every design."** Custom skill includes name and instructions. | The product exposes curated agent playbooks as a first-class UI concept. Note: this is separate from Operotter's coding-agent skills in `.agents/skills/`, which are engineering tooling. |
| **AI motion** | **"Create motion with AI"**; select a part of the UI and let the agent create motion; fine-tune with sliders. Example tracks: "Reading the steps chart", "Timing the pill and the bars" (250 ms, ease out), "Tab sliding", "Bars rising" (532 ms, bouncy overshoot, scale 0.34), "Label swap" (332 ms, ease in). | Motion is scoped to a selected element and mixes agent generation with direct manipulation. This matches Operotter's FR-MOTION requirements. |
| **GitHub integration** | **"Connect your GitHub, pull your components"** — pull existing components and pages, edit them, push back to GitHub. FAQ: code stays in the user's GitHub repository; Canvas reads connected components and pushes changes back only when asked. | Repo-grounded design and explicit push consent are core expectations. Operotter adds draft-PR-only delivery, sandbox checks, and patch auditability. |
| **Design systems** | **"Connect your agent and start working with your design system or create a new one."** "Bring your current agent to the chat or use the MCP." "Works with your design system" example shows `button-primary-default` and `accent.400`. Create a system or pull an existing one, iterate, and push back. | Design tokens and components must be first-class inputs and outputs. |
| **Layouts** | Grid/Masonry, columns/rows, padding and gaps. | Layout containers, not only free-positioned rectangles. |
| **Typography and color** | Example type specimen with font size in pixels, line height, and tracking; page says fonts can be defined in `px`, `rem`, `em`, `%`, or `ch`. | Unit-aware typography and token binding are expected. |
| **Breakpoints** | Desktop/tablet/mobile preview controls (example widths 390 and 900 for desktop/mobile). | Responsive adaptation with per-breakpoint overrides is expected. |
| **SVG and icons** | Create and animate SVG icons with a pen tool or agent. | Vector editing plus motion is in scope for a mature product. |
| **Glass and shaders** | "Shaders are here"; glass effects with controls labeled Glass, Refract, Depth, Chroma, Frost; edit existing shaders or ask an agent to create one. | A differentiating visual-effects surface, but not an MVP requirement for Operotter. |
| **BYO agents and MCP** | FAQ: **"Can I use my own AI subscriptions or API? Yes. Bring the agent subscription you already pay for into the chat, or connect it through the MCP and start designs from wherever you work."** | BYO AI and interoperability are now baseline expectations for builders. |
| **Figma import/export** | Paste a Figma frame into Canvas as editable layers with auto layout, components, and fonts; export a Canvas frame back to Figma as editable layers. Live website import is **not available yet**. | Figma round-trip is valuable but can be P2 for Operotter; live-site import is explicitly not a v1 requirement. |
| **Repo storage and consent** | FAQ: **"Your code stays in your GitHub repository. Canvas reads the components you connect so you can design with them, and pushes changes back only when you ask it to."** | Consent and clear repo boundaries are trust differentiators. Operotter should make the same promise and back it with least-privilege implementation. |

## 3. What BoardUI appears to do well

1. **Clear, outcome-led positioning.** The headline names the outcome ("design and ship to production"), not the technology. A builder immediately understands why the product exists.
2. **A familiar desktop workspace.** The canvas, pages/layers sidebar, agent panel, branch selector, Share, and Create PR form a coherent mental model for designers and developers.
3. **Agents are visible and configurable.** Specialist agents are presented as named teammates with models, instructions, and voice/notification settings. The empty state sells "a few minds, one conversation" rather than a single chatbot.
4. **Skills are productized.** A library of design playbooks with trusted sources and custom instructions is easier to understand than a blank system-prompt field. It also creates a curation and ecosystem surface.
5. **Motion is grounded in a selection.** "Create motion" on a selected element, followed by sliders and concrete tracks (duration, easing, overshoot, scale), is a strong interaction model.
6. **GitHub is framed around the user's existing workflow.** Components and pages are pulled from a repo, edits are pushed back only on request, and the outcome is a pull request rather than a proprietary export.
7. **Design systems are central.** Both "create a new one" and "pull your existing system" are first-class paths, with token-like names shown in the UI.
8. **Breadth of craft controls.** Layout, typography units, breakpoints, SVG editing, and glass/shader effects signal that this is a real design tool, not only a prompt wrapper.
9. **BYO AI reduces adoption friction.** Users who already pay for an agent subscription or API are not forced into another model bill.
10. **Figma round-trip respects existing workflows.** Meeting designers where their files live lowers switching cost.

## 4. Where Operotter can differentiate

These are opportunities for Operotter relative to the public BoardUI page. They are **not** claims that BoardUI lacks these capabilities internally; the page simply does not state them.

### 4.1 Differentiation pillar 1 — Auditable, reversible agent work

**Position:** _Every agent change is a proposal with a diff, a rationale, and a one-click revert._

- A patch lifecycle (`proposed → approved → applied → reverted`) with a shadow document and invariant checks before anything touches the live canvas.
- Large or risky patches require explicit approval; small low-risk patches can auto-apply if the user opts in.
- A run timeline records plan steps, tool calls, model/provider, tokens, cost, affected nodes/files, and reviewer findings.
- Workspace audit log covers auth, repo/PR actions, admin changes, and secret events.

**Why it matters:** As agents become capable enough to make many edits, the bottleneck shifts from generation to trust. A visible, reversible change protocol is a reason to choose a tool for real product work.

### 4.2 Differentiation pillar 2 — Repo fidelity and safe delivery

**Position:** _Designed in the canvas, verified against your repo, delivered as a draft PR._

- Repository indexing produces a real component/token/route map with confidence and unmatched-item reports.
- Token-fidelity checks flag hard-coded replacements for existing design tokens before a patch is applied.
- Codegen is adapter-based (React + TypeScript first), with deterministic formatting and explicit unsupported-feature errors.
- Generated code is built and tested in an isolated Cloudflare Sandbox before a PR is updated.
- Operotter never writes directly to a protected default branch and never force-pushes. The default delivery is a draft PR with a summary, file diff, checks, preview evidence, and agent attribution.
- Pulling remote changes uses a three-way conflict flow; hand-written code outside the mapped surface requires explicit confirmation.

**Why it matters:** "Push to GitHub" is table stakes. "Open a draft PR that passes my checks and does not surprise my reviewers" is the harder, more valuable promise.

### 4.3 Differentiation pillar 3 — Multi-agent orchestration with specialist review

**Position:** _A team that plans, builds, reviews, and verifies — not one model improvising._

- Explicit roles: Planner, Product/UX, Visual Designer, Accessibility Reviewer, Motion Designer, Codegen Engineer, and Reviewer.
- Each role has a versioned prompt, tool allowlist, and output schema. The orchestrator routes work and shows which specialist did what.
- A Reviewer agent checks accessibility, responsiveness, token drift, and UX copy before "ready" status.
- Findings can block readiness until fixed or waived, creating a quality gate inside the design process.

**Why it matters:** Multiple chat personas are easy to copy; consistent orchestration, scoped permissions, and review gates are an engineering moat.

### 4.4 Differentiation pillar 4 — Local-first, BYO, open extension points

**Position:** _Your canvas works offline. Your models are your choice. Your data is exportable._

- Tauri desktop app with local projects, offline editing, and crash recovery; cloud sync and collaboration are opt-in for projects that need them.
- BYO API keys and supported subscription/OAuth adapters through a server-side model gateway that never exposes credentials to the client.
- Open document/export formats (`.operotter` archive, W3C-style design tokens JSON, SVG, CSS/Tailwind token exports) and a documented adapter interface.
- A credible post-v1 path to self-hosting the control plane rather than treating cloud-only as a requirement.

**Why it matters:** Builders and small teams increasingly resist lock-in and recurring AI costs. Ownership is a durable differentiator against closed, cloud-only tools.

### 4.5 Differentiation pillar 5 — Eval-backed quality

**Position:** _We can prove agent changes are getting better._

- Golden design/codegen tasks with automated checks and rubric scoring run on every prompt/model change.
- Token-fidelity, accessibility-finding recall, patch-application success, and codegen compile rates are tracked as release metrics.
- Regressions block release; pass rates are reported against the model and prompt version.

**Why it matters:** Agent demos are easy; reliability across real component systems is hard. A public, measurable quality bar builds trust with technical buyers.

### 4.6 Where Operotter should deliberately lag

| BoardUI strength | Operotter stance | Rationale |
| --- | --- | --- |
| Curated design-skills marketplace inside the product | Defer the marketplace; ship core canvas/agent/GitHub loop first. Product "playbooks" can be a P2 after v1.0. | A skill catalog only matters once the execution loop is reliable. Engineering skills for our own coding agents are already installed separately. |
| Glass/shader effects editor | P2, after core design system and motion. | High craft ceiling, low frequency for most product UI; not a v1 adoption driver. |
| Figma round-trip | P2 after v1.0 unless design partners block on it. | Valuable for designers, but repo-native builders can start from components/code and prompts. |
| Voice/notifications for agents | In-app and email notifications P1; voice is not planned for v1.0. | Voice is novel but not on the critical path to a merged PR. |
| SEO/security/marketing agent personas | Keep roles focused on product design and delivery; allow user-defined custom roles later. | Generic business agents dilute the wedge and add prompt/tool surface without improving design-to-PR outcomes. |

## 5. Feature parity matrix

Legend for Operotter column: **v0.2–v1.0** = targeted milestone; **Post-v1** = later; **Out** = explicit non-goal. BoardUI column reflects only what the public page states or shows.

| Capability | BoardUI Canvas (public page) | Operotter target | Operotter priority | Notes / issue |
| --- | --- | --- | --- | --- |
| Three-pane editable canvas workspace | Shown | v0.2 editable engine | P0 | OPR-001..008 |
| Project tabs, branch selector, Share, Create PR in top bar | Shown | v0.5–v0.6 | P0 | OPR-025, OPR-033 |
| Specialist agents in one chat | Shown | v0.3 orchestrator with explicit roles | P0 | OPR-011 |
| BYO agent subscription or API | Stated in FAQ | v0.3 provider gateway | P0 | OPR-009 |
| MCP interoperability | Stated | Post-v1 exploration | P2 | Not required for MVP |
| Product skills library with custom instructions | Shown | Deferred / optional playbooks | P2 | Engineering skills are separate |
| Agent-created motion scoped to selection | Shown | v0.4 | P1 | OPR-022, OPR-023 |
| Motion sliders for easing/duration | Shown | v0.4 timeline + controls | P0 | OPR-022 |
| Pull components/pages from GitHub | Stated | v0.5 indexing | P0 | OPR-026 |
| Push changes back to GitHub via pull request | Stated | v0.5 draft PR only | P0 | OPR-027, OPR-028 |
| Code remains in GitHub | Stated | Yes — repo is source of truth | P0 | OPR-025..029 |
| Existing or new design systems | Stated | v0.4 token/component model | P0 | OPR-019..021 |
| Token-bound styles and drift checks | Implied by design-system copy | v0.4 token binding + checks | P0 | OPR-019, OPR-027 |
| Grid/masonry and stack layouts | Shown | v0.2 stack; grid/masonry P1 | P0 / P1 | OPR-004, OPR-007 |
| Typography with px/rem/em/%/ch | Stated | v0.2 | P0 | OPR-005, OPR-019 |
| Desktop/tablet/mobile breakpoints | Shown | v0.2 | P1 | OPR-007 |
| Pen tool, SVG icons, icon animation | Shown | v0.4 | P1 / P2 | OPR-024 |
| Glass/shader editing | Shown | Post-v1 | P2 | Not scheduled for v1.0 |
| Figma paste-in and export | Stated; live website import not available "yet" | Post-v1 | P2 | OPR-041 |
| Realtime multi-user collaboration | Not stated on reviewed page | v0.6 CRDT collaboration | P0 | OPR-031 |
| Comments, mentions, review mode | Not stated | v0.6 | P1 | OPR-032 |
| Share links and roles | Share action shown; link behavior not detailed | v0.6 | P0 / P1 | OPR-033, OPR-034 |
| Local-first/offline desktop mode | Not stated | v0.2 local persistence; v0.6 offline cloud queue; v1.0 signed builds | P0 / P1 | OPR-002, OPR-006, OPR-036 |
| Public control-plane/self-host path | Not stated | Post-v1 evaluation | P2 | Architecture keeps interfaces portable |
| Agent patch proposal/review/revert + audit | Not stated | v0.3 + v0.6 | P0 | OPR-012, OPR-014, OPR-034 |
| Sandbox build/test/preview before PR | Not stated | v0.3 sandbox; v0.5 PR previews | P1 | OPR-017, OPR-030 |
| Prompt/eval regression harness | Not stated | v0.3 | P1 | OPR-016 |
| Free/Pro plans | Pro plan and "Upgrade to Pro" shown; exact price not captured | Defined before paid launch | P1 | OPR-038; Q5 in PRD |
| Availability | Waitlist for early access | Public prototype now; v1.0 launch later | — | See ROADMAP.md |

## 6. Positioning statement

**For** builders, designers, and frontend engineers who design and ship their own products,
**Operotter Studio** is an agentic design canvas
**that** turns ideas and repo-grounded design changes into reviewed, reversible draft pull requests,
**unlike** closed prompt-to-UI tools or canvas products that stop at visual output,
**because** it combines an editable canvas, a specialist multi-agent team, real design-system and repository context, sandboxed verification, and a local-first, bring-your-own-AI architecture.

### Message pillars

1. **"From canvas to draft PR — with the receipts."** Every change is reviewable, attributed, and reversible.
2. **"Your design system, actually used."** Agents retrieve real tokens and components and flag drift before code is generated.
3. **"Your agents, your models, your repo."** BYO AI, local-first projects, and GitHub as the source of truth.
4. **"A team of agents, not a slot machine."** Planner, designer, accessibility reviewer, motion designer, codegen, and reviewer with scoped tools.
5. **"Built for the last mile."** Indexing, codegen, checks, draft PRs, conflict-safe sync, and preview evidence.

## 7. Competitive risks and responses

| Risk | Signal | Response |
| --- | --- | --- |
| BoardUI ships a polished all-in-one experience first | Broad feature set and strong positioning | Do not race on breadth. Win on auditable patches, repo fidelity, draft-PR verification, and local-first/BYO ownership. |
| Design-tool incumbents add agent panels | Distribution and existing design-system lock-in | Emphasize repo-native delivery and open extension/adapter model; integrate with Figma rather than fight it. |
| Coding-agent CLIs/IDEs add visual canvases | Strong developer distribution | Offer a better visual editing surface plus multi-agent review and design-system awareness; keep code in GitHub. |
| Buyers see "another AI UI generator" | Crowded category | Lead with the outcome (merged draft PRs) and evidence (patch acceptance, eval pass rate, merge rate), not "AI-powered". |
| Trust incident with codegen or secrets | First-mover scrutiny | Draft PRs only, sandboxed builds, short-lived tokens, server-side vault, audit log, responsible disclosure policy. |
| Feature claims drift from reality | Prototype temptation | Keep the real-vs-simulated table in README and PRD current; every milestone exit gate requires replacing simulations explicitly. |

## 8. Research gaps to close before v1.0

- Hands-on trial of BoardUI Canvas if early access becomes available, using the same benchmark script as Operotter; do not rely on signup marketing alone.
- Pricing and packaging research with 10–15 target builders (willingness to pay, BYO AI preference, Pro triggers).
- Five design-partner interviews focused on codegen trust: what must a draft PR show for them to merge it?
- Framework adapter priority: survey target repos for React + TypeScript, Tailwind, CSS Modules, Next.js, and Vue usage.
- Support and legal review of subscription-token adapters for each model provider; terms vary and may prohibit third-party use of consumer subscription credentials.
- Accessibility and procurement requirements from at least three teams considering the Pro plan.

## 9. Source notes

All BoardUI claims in this document come from the public page at **https://www.boardui.com/canvas**, reviewed on **2026-12-25**, including its embedded product imagery, feature sections, FAQ, and footer. Page copy may change; re-verify before using these claims in external marketing. No claim is made about BoardUI's internal architecture, roadmap, security posture, or unreleased capabilities.

Operotter requirements referenced in the parity matrix are defined in [PRD.md](PRD.md) and tracked in [ISSUES.md](ISSUES.md).
