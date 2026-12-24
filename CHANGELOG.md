# Changelog

All notable changes to this repository are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Product Requirements Document (`docs/PRD.md`), competitive analysis (`docs/COMPETITIVE_ANALYSIS.md`), architecture (`docs/ARCHITECTURE.md`), and roadmap (`docs/ROADMAP.md`).
- Detailed, milestone-based backlog in `.github/issues/`, rendered to `docs/ISSUES.md` and published as GitHub issues.
- 22 coding-agent skills vendored under `.agents/skills/` with routing rules in `AGENTS.md`, catalog in `docs/SKILLS.md`, and licenses under `third_party/licenses/`.
- Contributor, security, notice, and GitHub issue/PR templates.
- Backlog render/verify/publish scripts and a skill verification script.

### Changed

- Repository hygiene: reference captures and working artifacts are excluded from version control.

## [0.1.0] - 2026-12-23

### Added

- Initial Operotter Studio high-fidelity prototype: React 19 + Vite + TypeScript UI and Tauri 2 shell.
- Top bar with workspace tabs, collaborator avatars, Share and Create PR actions.
- Left sidebar with Pages, Library, and Assets tabs, page switcher, and collapsible layer tree.
- Canvas stage with zoom menu, tool dock, keyboard shortcuts, presence cursor, and multi-agent dashboard preview.
- Agent panel with simulated multi-step run, model picker, style tokens, and motion inspector.
- Share and pull-request modals, with simulated PR creation.
- Playwright smoke test covering 31 prototype interactions.
