# Contributing to Operotter.design

Thanks for helping build Operotter Studio. This repository is currently a high-fidelity front-end prototype plus a detailed product and engineering backlog.

## Before you start

1. Read [`README.md`](README.md), [`docs/PRD.md`](docs/PRD.md), and [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
2. Pick an issue from the [GitHub issue list](https://github.com/yasharkamaster/Operotter.design/issues) or from [`docs/ISSUES.md`](docs/ISSUES.md). Issues are grouped by milestone and keyed as `OPR-###`.
3. Comment on the issue with your intended approach before starting significant work. If an issue is not yet filed, open a feature request or bug report first.
4. For AI coding agents, follow [`AGENTS.md`](AGENTS.md) and load applicable skills from `.agents/skills/`.

## Local setup

Requirements:

- Node.js 20 or newer (Node 24 is used in development)
- npm 10 or newer
- Rust toolchain + Tauri prerequisites only if you are working on the desktop shell

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:1437`. In a second terminal, run the smoke test while the dev server is running:

```powershell
npm run smoke
```

Production checks:

```powershell
npm run build
npm run verify:skills
```

## What is real vs. simulated

Before changing behavior, read the status table in `README.md`. Agent runs, PR creation, share links, and workspace switching are currently simulated. Do not describe simulated behavior as production-ready in UI copy, docs, or pull requests.

If you replace a simulation with a real integration, update:

- the status table in `README.md`;
- the baseline inventory in `docs/PRD.md`;
- the relevant issue and milestone in `.github/issues/` and `docs/ISSUES.md`;
- tests in `scripts/smoke.mjs` or a new targeted test.

## Coding guidelines

- Use TypeScript and functional React components. Keep styles in `src/styles.css` and reuse the existing custom properties.
- Preserve keyboard and screen-reader affordances when changing controls.
- Keep unrelated refactors out of feature pull requests.
- Never commit tokens, `.env` files, customer data, or screenshots containing private information.
- Add or update tests for user-visible behavior. For pure logic, add unit tests alongside the first logic-heavy issue (see OPR-008 / OPR-016).
- Run `npm run build` and `npm run smoke` before opening a pull request.

## Issue and backlog workflow

The backlog is versioned in `.github/issues/` and rendered into `docs/ISSUES.md`.

```powershell
npm run issues:render
npm run issues:verify
```

Maintainers publish the backlog to GitHub with a token that has `repo` scope:

```powershell
$env:GITHUB_TOKEN = "<your token>"   # never commit this value
npm run issues:publish -- --repo yasharkamaster/Operotter.design
```

The publisher is idempotent per issue key. Do not rename issue keys after publication.

## Pull requests

- Link the issue (`Closes #123` when complete).
- Describe what changed, how it was verified, and any simulated or incomplete parts.
- Include screenshots for visual changes.
- Keep the PR focused; split large issues into smaller pull requests when possible.
- By contributing, you agree that your contribution may be distributed under the project's license once one is selected. Until a root `LICENSE` file is added, contributions are accepted only with the understanding that the owner may choose the final license (tracked as OPR-042).

## Security

Do not open public issues for vulnerabilities. Follow [`SECURITY.md`](SECURITY.md).
