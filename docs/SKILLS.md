# Engineering Skills for Operotter.design

> **Scope.** These are skills for AI coding agents working on this repository. They are not Operotter Studio features, not UI copy, and not end-user capabilities. The application does not read or display this directory.

## Summary

- **Installed:** 22 skills
- **Location:** `.agents/skills/<name>/SKILL.md` (plus each skill's own `references/` files)
- **Installed on:** 2026-12-25
- **Discovery:** harnesses that read the Agent Skills convention discover `.agents/skills/` automatically; other agents are routed by [`AGENTS.md`](../AGENTS.md)
- **Notices:** [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) and [`third_party/licenses/`](../third_party/licenses/)

Every skill keeps its upstream `SKILL.md` content and resource files. Nothing in the product UI was changed for these skills.

## What was added

### Cloudflare platform skills (18)

Source: [`cloudflare/skills`](https://github.com/cloudflare/skills), directory `skills/<name>`, retrieved 2026-12-25. License: Apache-2.0.

| Skill | What it equips the agent to do | Typical use in Operotter |
| --- | --- | --- |
| [`agents-sdk`](../.agents/skills/agents-sdk/SKILL.md) | Build, debug, and review Cloudflare Agents SDK applications using the `agents` package. | Agent sessions, stateful planners, streaming run state. |
| [`basin`](../.agents/skills/basin/SKILL.md) | Stream analytics into R2 Iceberg tables, manage catalogs, and query with Basin SQL. | Product usage analytics, run telemetry, cost reporting. |
| [`cf-cli`](../.agents/skills/cf-cli/SKILL.md) | Find and run `cf` CLI commands against the Cloudflare API and Workers projects. | New Cloudflare services and projects that do not have a Wrangler config. |
| [`cloudflare-email-service`](../.agents/skills/cloudflare-email-service/SKILL.md) | Implement Cloudflare Email Sending, Email Routing, and delivery configuration. | Review-ready notifications, invitations, and share-link email. |
| [`cloudflare-one`](../.agents/skills/cloudflare-one/SKILL.md) | Design, configure, and troubleshoot Cloudflare One Zero Trust/SASE. | Protecting internal admin surfaces and team access. |
| [`cloudflare-one-migrations`](../.agents/skills/cloudflare-one-migrations/SKILL.md) | Plan migrations from VPN/SWG/SASE platforms to Cloudflare One. | Future enterprise access migration guidance. |
| [`durable-objects`](../.agents/skills/durable-objects/SKILL.md) | Build and review Durable Objects for persistent state and coordination. | Realtime canvas rooms, presence, agent session state. |
| [`gateway-workers`](../.agents/skills/gateway-workers/SKILL.md) | Build Workers invoked by Gateway HTTP Forward policies. | Egress policy middleware for model and GitHub requests, if adopted. |
| [`k2`](../.agents/skills/k2/SKILL.md) | Build and troubleshoot K2 / K2 Streams durable logs. | Durable audit and run-event streams, if adopted. |
| [`nextjs-on-cloudflare`](../.agents/skills/nextjs-on-cloudflare/SKILL.md) | Build, migrate, and deploy Next.js apps on Workers with vinext. | Marketing site or future web client hosted on Workers. |
| [`sandbox-migrate-to-next`](../.agents/skills/sandbox-migrate-to-next/SKILL.md) | Migrate stable `@cloudflare/sandbox` apps to the 1.0 preview. | Only when moving an existing Sandbox integration to the preview. |
| [`sandbox-next`](../.agents/skills/sandbox-next/SKILL.md) | Build on the `@cloudflare/sandbox@next` 1.0 preview SDK. | Isolated codegen, install, build, and test jobs on the preview SDK. |
| [`sandbox-stable`](../.agents/skills/sandbox-stable/SKILL.md) | Build on the stable `@cloudflare/sandbox` package. | Isolated codegen and preview jobs on the stable SDK. |
| [`turnstile-spin`](../.agents/skills/turnstile-spin/SKILL.md) | Set up, repair, or migrate Turnstile, including server-side Siteverify. | Waitlist, public share-link abuse protection, sign-up forms. |
| [`web-perf`](../.agents/skills/web-perf/SKILL.md) | Audit loading, interaction performance, Core Web Vitals, and Lighthouse scores. | Prototype and marketing-site performance work. |
| [`workers-best-practices`](../.agents/skills/workers-best-practices/SKILL.md) | Production Workers patterns for code, config, and bindings. | API gateway, webhooks, and background jobs. |
| [`workers-profiling`](../.agents/skills/workers-profiling/SKILL.md) | Profile CPU and memory allocation in deployed Workers and Durable Objects. | Diagnosing slow agent runs or hot realtime rooms. |
| [`wrangler`](../.agents/skills/wrangler/SKILL.md) | Run or troubleshoot Wrangler in projects that have a Wrangler config. | Existing Workers packages with `wrangler.jsonc`/`wrangler.toml`. |

### Design and agent-workflow skills (4)

| Skill | Upstream | License | What it equips the agent to do |
| --- | --- | --- | --- |
| [`frontend-design`](../.agents/skills/frontend-design/SKILL.md) | [`anthropics/skills`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Apache-2.0 | Make distinctive, intentional UI decisions with typography, color, composition, and motion direction that avoid generic AI defaults. |
| [`find-skills`](../.agents/skills/find-skills/SKILL.md) | [`vercel-labs/skills`](https://github.com/vercel-labs/skills/tree/main/skills/find-skills) | MIT | Discover and install additional agent skills when a task needs a new capability, and verify source reputation before recommending them. |
| [`reverse-engineer-anything`](../.agents/skills/reverse-engineer-anything/SKILL.md) | [`morluto/rea`](https://github.com/morluto/rea/tree/main/.agents/skills/reverse-engineer-anything) | MIT | Explain shipped artifacts, bundles, or runtime behavior from evidence using the REA workflow and its reference guides. |
| [`using-superpowers`](../.agents/skills/using-superpowers/SKILL.md) | [`obra/superpowers`](https://github.com/obra/superpowers/tree/main/skills/using-superpowers) | MIT | Enforce checking and loading applicable skills before substantial work, and prioritizing process skills over implementation skills. |

## How to use a skill

1. Open `.agents/skills/<name>/SKILL.md` and read the full instructions plus any files it points to under `references/`.
2. Follow the skill's own guardrails. `AGENTS.md` contains the routing table and repo-specific constraints.
3. Do not modify an upstream skill in place to fit this repo. Put repo-specific rules in `AGENTS.md`; if a skill needs an upstream update, pull the new upstream version and record the change in this document.
4. Skills are guidance, not tool installations. For example, `reverse-engineer-anything` supplies instructions; it does not install REA engines or an MCP server.

## Verification

Run this from the repository root to confirm the installed set:

```powershell
(Get-ChildItem .agents/skills -Directory).Name | Sort-Object
```

Expected: the 22 names in the tables above. Every directory must contain `SKILL.md` with `name` and `description` frontmatter; `node scripts/verify-skills.mjs` checks this and can be wired into CI.

## Attribution and licenses

- **Cloudflare skills** — Apache-2.0, Copyright Cloudflare, Inc. License text: `third_party/licenses/cloudflare-skills.LICENSE`.
- **frontend-design** — Apache-2.0, Copyright Anthropic, PBC. License text: `third_party/licenses/anthropic-frontend-design.LICENSE.txt` (also kept beside the skill as `LICENSE.txt`).
- **find-skills** — MIT, Copyright Vercel Labs. License text: `third_party/licenses/vercel-labs-skills.LICENSE`.
- **reverse-engineer-anything** — MIT, Copyright morluto/rea contributors. License text: `third_party/licenses/morluto-rea.LICENSE`.
- **using-superpowers** — MIT, Copyright Jesse Vincent. License text: `third_party/licenses/obra-superpowers.LICENSE`.

No endorsement by these projects or their maintainers is implied. The full notice is in [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md).
