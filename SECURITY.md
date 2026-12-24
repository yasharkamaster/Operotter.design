# Security Policy

## Supported versions

Operotter.design is pre-1.0 prototype software. Security fixes are applied to the `main` branch only.

## Reporting a vulnerability

**Do not open a public GitHub issue for security problems.**

Use GitHub's private vulnerability reporting on this repository (Security → Advisories → Report a vulnerability). If private reporting is unavailable, contact the repository owner, [@yasharkamaster](https://github.com/yasharkamaster), through a private channel listed on their GitHub profile.

Include:

- a description of the issue and its impact;
- affected commit, branch, or release;
- reproduction steps or a proof of concept;
- any suggested mitigation;
- whether you intend to publish.

Please allow up to 5 business days for an initial response. Do not access other users' data, degrade the service, or publish details before a fix is available.

## Scope notes for the prototype

- The current prototype has no backend, authentication, or real GitHub integration. Issues that require a live Operotter service are out of scope until those services exist.
- Secrets accidentally committed to the repository, dependency confusion, and credential leakage are in scope.
- Vulnerabilities in third-party agent skills should be reported to their upstream projects and also flagged privately here so the vendored copy can be updated.

## Security expectations for future integrations

The production design in `docs/PRD.md` and `docs/ARCHITECTURE.md` requires encrypted secret storage, short-lived GitHub App installation tokens, sandboxed code generation, server-side Siteverify for Turnstile, and least-privilege scopes. See OPR-009, OPR-025, OPR-037, and OPR-040.
