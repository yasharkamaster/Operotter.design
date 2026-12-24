# Third-Party Notices

Operotter.design vendors agent skill instructions under `.agents/skills/` for use by AI coding agents. These files are not part of the Operotter Studio application runtime.

## Agent skills

| Component | Upstream | License | Files |
| --- | --- | --- | --- |
| `agents-sdk`, `basin`, `cf-cli`, `cloudflare-email-service`, `cloudflare-one`, `cloudflare-one-migrations`, `durable-objects`, `gateway-workers`, `k2`, `nextjs-on-cloudflare`, `sandbox-migrate-to-next`, `sandbox-next`, `sandbox-stable`, `turnstile-spin`, `web-perf`, `workers-best-practices`, `workers-profiling`, `wrangler` | https://github.com/cloudflare/skills | Apache-2.0 | `.agents/skills/<name>/` |
| `frontend-design` | https://github.com/anthropics/skills/tree/main/skills/frontend-design | Apache-2.0 | `.agents/skills/frontend-design/` |
| `find-skills` | https://github.com/vercel-labs/skills/tree/main/skills/find-skills | MIT | `.agents/skills/find-skills/` |
| `reverse-engineer-anything` | https://github.com/morluto/rea/tree/main/.agents/skills/reverse-engineer-anything | MIT | `.agents/skills/reverse-engineer-anything/` |
| `using-superpowers` | https://github.com/obra/superpowers/tree/main/skills/using-superpowers | MIT | `.agents/skills/using-superpowers/` |

Full license texts are stored in `third_party/licenses/`. The skills were retrieved on 2026-12-25. Each skill's `SKILL.md` and referenced files remain subject to their own copyright and license terms.

## Application dependencies

Operotter Studio uses the npm packages declared in `package.json` and their transitive dependencies. Their license terms are provided by their respective packages in `node_modules/` after installation and are not reproduced in this repository. Run a license scanner before distributing binary builds; see OPR-037 and OPR-042 in the backlog.

## Reference

The public BoardUI Canvas page (`https://www.boardui.com/canvas`) was reviewed on 2026-12-25 for product research. BoardUI is a third-party product; Operotter.design is not affiliated with, endorsed by, or a copy of BoardUI. No BoardUI code or proprietary assets are included in this repository. See `docs/COMPETITIVE_ANALYSIS.md`.
