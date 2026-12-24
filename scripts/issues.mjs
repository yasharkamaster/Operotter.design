#!/usr/bin/env node
// Operotter.design issue backlog CLI.
//
//   node scripts/issues.mjs render    -> writes docs/ISSUES.md from .github/issues/
//   node scripts/issues.mjs verify    -> validates the seed and checks docs are current
//   node scripts/issues.mjs publish   -> creates/updates GitHub labels, milestones, issues
//
// publish requires GITHUB_TOKEN (or GH_TOKEN) in the environment with repo scope.
// The token is never written to disk or printed.

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  REPO,
  MILESTONES,
  MILESTONE_TITLES,
  LABELS,
  LABEL_NAMES,
  REQUIRED_SECTIONS,
  ISSUE_KEY_PATTERN,
  MARKER_PREFIX,
  markerFor,
  githubIssueUrl,
} from '../.github/issues/config.mjs';
import { ISSUES } from '../.github/issues/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ISSUES_DOC = path.join(ROOT, 'docs', 'ISSUES.md');
const MAP_FILE = path.join(ROOT, 'docs', 'issue-map.json');

// ───────────────────────────── helpers ─────────────────────────────

function typeOf(issue) {
  return (issue.labels.find((l) => l.startsWith('type:')) || 'type:unknown').slice('type:'.length);
}

function priorityOf(issue) {
  return (issue.labels.find((l) => l.startsWith('priority:')) || 'priority:none').slice('priority:'.length);
}

function areasOf(issue) {
  return issue.labels.filter((l) => l.startsWith('area:'));
}

function escapeCell(text) {
  return String(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function normalizeNewlines(text) {
  return text.replace(/\r\n/g, '\n');
}

async function readMap() {
  try {
    const raw = await readFile(MAP_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : { repo: REPO, issues: {} };
  } catch (error) {
    if (error.code === 'ENOENT') return { repo: REPO, issues: {} };
    throw new Error(`Could not parse docs/issue-map.json: ${error.message}`);
  }
}

// ───────────────────────────── validation ─────────────────────────────

function validateIssues(issues) {
  const errors = [];
  const seen = new Set();

  if (!Array.isArray(issues) || issues.length === 0) {
    return ['Issue seed is empty.'];
  }

  issues.forEach((issue, index) => {
    const label = issue.key || `index ${index}`;
    const expectedKey = `OPR-${String(index + 1).padStart(3, '0')}`;

    if (!ISSUE_KEY_PATTERN.test(issue.key || '')) {
      errors.push(`${label}: key does not match OPR-000 pattern.`);
    } else if (issue.key !== expectedKey) {
      errors.push(`${label}: expected sequential key ${expectedKey} at position ${index + 1}.`);
    }
    if (seen.has(issue.key)) errors.push(`${label}: duplicate key.`);
    seen.add(issue.key);

    if (!issue.title || typeof issue.title !== 'string') errors.push(`${label}: missing title.`);
    if (!MILESTONE_TITLES.has(issue.milestone)) {
      errors.push(`${label}: unknown milestone "${issue.milestone}".`);
    }

    const labels = Array.isArray(issue.labels) ? issue.labels : [];
    if (labels.length === 0) errors.push(`${label}: no labels.`);
    for (const name of labels) {
      if (!LABEL_NAMES.has(name)) errors.push(`${label}: unknown label "${name}".`);
    }
    if (new Set(labels).size !== labels.length) errors.push(`${label}: duplicate labels.`);
    const types = labels.filter((l) => l.startsWith('type:'));
    if (types.length !== 1) errors.push(`${label}: must have exactly one type:* label (has ${types.length}).`);
    const priorities = labels.filter((l) => l.startsWith('priority:'));
    if (priorities.length !== 1) errors.push(`${label}: must have exactly one priority:* label (has ${priorities.length}).`);
    if (areasOf(issue).length === 0) errors.push(`${label}: must have at least one area:* label.`);

    for (const field of ['context', 'technical', 'dependencies']) {
      if (typeof issue[field] !== 'string' || issue[field].trim().length === 0) {
        errors.push(`${label}: missing ${field}.`);
      }
    }
    for (const field of ['scope', 'acceptance', 'outOfScope']) {
      const value = issue[field];
      if (!Array.isArray(value) || value.length === 0 || value.some((item) => typeof item !== 'string' || !item.trim())) {
        errors.push(`${label}: ${field} must be a non-empty array of strings.`);
      }
    }
  });

  // Milestone coverage: every milestone must have at least one issue.
  for (const milestone of MILESTONES) {
    if (!issues.some((issue) => issue.milestone === milestone.title)) {
      errors.push(`Milestone "${milestone.title}" has no issues.`);
    }
  }

  return errors;
}

// ───────────────────────────── rendering ─────────────────────────────

function buildBody(issue) {
  const lines = [
    markerFor(issue.key),
    '',
    `## ${REQUIRED_SECTIONS[0]}`,
    '',
    issue.context.trim(),
    '',
    `## ${REQUIRED_SECTIONS[1]}`,
    '',
    ...issue.scope.map((item) => `- [ ] ${item}`),
    '',
    `## ${REQUIRED_SECTIONS[2]}`,
    '',
    ...issue.acceptance.map((item) => `- [ ] ${item}`),
    '',
    `## ${REQUIRED_SECTIONS[3]}`,
    '',
    issue.technical.trim(),
    '',
    `## ${REQUIRED_SECTIONS[4]}`,
    '',
    issue.dependencies.trim(),
    '',
    `## ${REQUIRED_SECTIONS[5]}`,
    '',
    ...issue.outOfScope.map((item) => `- ${item}`),
    '',
  ];
  return lines.join('\n');
}

function renderDoc(issues, map) {
  const mapIssues = map.issues || {};
  const lines = [];

  lines.push('# Issue backlog — Operotter.design');
  lines.push('');
  lines.push(
    '> **Generated file.** Do not edit by hand. Edit the seed modules under `.github/issues/` and run `npm run issues:render`. Publish or sync with `npm run issues:publish`.',
  );
  lines.push('');
  lines.push('| Field | Value |');
  lines.push('| --- | --- |');
  lines.push('| Repository | `' + REPO + '` |');
  lines.push(`| Issues | ${issues.length} across ${MILESTONES.length} milestones |`);
  lines.push('| Seed | `.github/issues/` (versioned) |');
  lines.push('| Publisher | `scripts/issues.mjs` |');
  lines.push('| Related | [PRD](PRD.md) · [Roadmap](ROADMAP.md) · [Architecture](ARCHITECTURE.md) · [Competitive analysis](COMPETITIVE_ANALYSIS.md) |');
  lines.push('');

  // Summary table
  lines.push('## Summary');
  lines.push('');
  lines.push('| Milestone | Issues | Open | Closed | Not yet published |');
  lines.push('| --- | ---: | ---: | ---: | ---: |');
  let totalOpen = 0;
  let totalClosed = 0;
  let totalUnpublished = 0;
  MILESTONES.forEach((milestone) => {
    const inMilestone = issues.filter((issue) => issue.milestone === milestone.title);
    let open = 0;
    let closed = 0;
    let unpublished = 0;
    for (const issue of inMilestone) {
      const entry = mapIssues[issue.key];
      if (!entry || !entry.number) unpublished += 1;
      else if (entry.state === 'closed') closed += 1;
      else open += 1;
    }
    totalOpen += open;
    totalClosed += closed;
    totalUnpublished += unpublished;
    const mIndex = MILESTONES.indexOf(milestone) + 1;
    lines.push(
      `| [${escapeCell(milestone.title)}](#milestone-${mIndex}) | ${inMilestone.length} | ${open} | ${closed} | ${unpublished} |`,
    );
  });
  lines.push(`| **Total** | **${issues.length}** | **${totalOpen}** | **${totalClosed}** | **${totalUnpublished}** |`);
  lines.push('');

  // Type breakdown
  const typeCounts = new Map();
  for (const issue of issues) {
    const t = typeOf(issue);
    typeCounts.set(t, (typeCounts.get(t) || 0) + 1);
  }
  const typeOrder = ['feature', 'chore', 'research', 'bug', 'security', 'docs'];
  const typeList = [...typeCounts.entries()].sort(
    (a, b) => (typeOrder.indexOf(a[0]) + 1 || 99) - (typeOrder.indexOf(b[0]) + 1 || 99),
  );
  lines.push('**By type:** ' + typeList.map(([t, count]) => `${count} ${t}`).join(' · '));
  lines.push('');
  lines.push(
    '**Labels:** `type:*` (exactly one) · `area:*` (one or more) · `priority:P0|P1|P2` (exactly one) · plus optional `good first issue` and `needs:decision` flags.',
  );
  lines.push('');
  lines.push('**Issue body sections:** ' + REQUIRED_SECTIONS.map((s) => `\`${s}\``).join(' → ') + '.');
  lines.push('');

  // Contents
  lines.push('## Contents');
  lines.push('');
  MILESTONES.forEach((milestone, index) => {
    const inMilestone = issues.filter((issue) => issue.milestone === milestone.title);
    lines.push(`- [${milestone.title}](#milestone-${index + 1}) — ${inMilestone.length} issues`);
    for (const issue of inMilestone) {
      lines.push(`  - [${issue.key} · ${issue.title}](#${issue.key.toLowerCase()})`);
    }
  });
  lines.push('');
  lines.push('---');
  lines.push('');

  // Milestone sections
  MILESTONES.forEach((milestone, index) => {
    const inMilestone = issues.filter((issue) => issue.milestone === milestone.title);
    lines.push(`<a id="milestone-${index + 1}"></a>`);
    lines.push('');
    lines.push(`## ${milestone.title}`);
    lines.push('');
    lines.push(milestone.description);
    lines.push('');
    lines.push('| Key | Title | Type | Priority | GitHub |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const issue of inMilestone) {
      const entry = mapIssues[issue.key];
      const gh = entry && entry.number
        ? `[#${entry.number}](${entry.url || githubIssueUrl(entry.number)}) (${entry.state || 'open'})`
        : '—';
      lines.push(
        `| \`${issue.key}\` | [${escapeCell(issue.title)}](#${issue.key.toLowerCase()}) | \`${typeOf(issue)}\` | \`${priorityOf(issue)}\` | ${gh} |`,
      );
    }
    lines.push('');

    for (const issue of inMilestone) {
      lines.push(`<a id="${issue.key.toLowerCase()}"></a>`);
      lines.push('');
      lines.push(`### ${issue.key} · ${issue.title}`);
      lines.push('');
      lines.push(issue.labels.map((label) => `\`${label}\``).join(' '));
      lines.push('');
      const entry = mapIssues[issue.key];
      if (entry && entry.number) {
        lines.push(
          `**GitHub:** [#${entry.number}](${entry.url || githubIssueUrl(entry.number)}) · state: \`${entry.state || 'open'}\``,
        );
      } else {
        lines.push('**GitHub:** not published yet — run `npm run issues:publish`.');
      }
      lines.push('');
      // Demote body headings one level so the document outline stays intact.
      lines.push(buildBody(issue).replace(/^## /gm, '#### ').trimEnd());
      lines.push('');
    }
    lines.push('---');
    lines.push('');
  });

  lines.push('Generated by `scripts/issues.mjs` from `.github/issues/`.');

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n+$/, '') + '\n';
}

// ───────────────────────────── commands ─────────────────────────────

async function writeDoc(issues, map) {
  const doc = renderDoc(issues, map);
  await writeFile(ISSUES_DOC, doc, 'utf8');
  return doc;
}

async function cmdRender() {
  const errors = validateIssues(ISSUES);
  if (errors.length > 0) {
    console.error(`Issue seed is invalid (${errors.length} problem${errors.length === 1 ? '' : 's'}):`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  const map = await readMap();
  await writeDoc(ISSUES, map);
  console.log(`Wrote docs/ISSUES.md (${ISSUES.length} issues, ${MILESTONES.length} milestones).`);
}

async function cmdVerify() {
  const errors = validateIssues(ISSUES);

  // Map sanity (if present)
  const map = await readMap();
  const keys = new Set(ISSUES.map((issue) => issue.key));
  for (const [key, entry] of Object.entries(map.issues || {})) {
    if (!keys.has(key)) errors.push(`docs/issue-map.json references unknown issue key ${key}.`);
    if (!entry || !Number.isInteger(entry.number) || entry.number <= 0) {
      errors.push(`docs/issue-map.json entry ${key} has no valid issue number.`);
    }
  }

  // Docs up to date
  let currentDoc = null;
  try {
    currentDoc = normalizeNewlines(await readFile(ISSUES_DOC, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') errors.push('docs/ISSUES.md is missing. Run `npm run issues:render`.');
    else throw error;
  }
  if (currentDoc !== null && errors.length === 0) {
    const expected = normalizeNewlines(renderDoc(ISSUES, map));
    if (currentDoc !== expected) {
      errors.push('docs/ISSUES.md is out of date. Run `npm run issues:render`.');
    }
  }

  if (errors.length > 0) {
    console.error(`Issue verification failed (${errors.length} problem${errors.length === 1 ? '' : 's'}):`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }

  const milestoneCount = new Set(ISSUES.map((issue) => issue.milestone)).size;
  const published = Object.values(map.issues || {}).filter((entry) => entry && entry.number).length;
  console.log(
    `OK: ${ISSUES.length} issues across ${milestoneCount} milestones; labels, keys, sections, map, and docs/ISSUES.md are valid (${published} published on GitHub).`,
  );
}

// ───────────────────────────── GitHub publishing ─────────────────────────────

const API_BASE = 'https://api.github.com';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseArgs(argv) {
  const args = { repo: REPO, dryRun: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--repo') {
      args.repo = argv[++i];
      if (!args.repo || !/^[\w.-]+\/[\w.-]+$/.test(args.repo)) {
        throw new Error('--repo must be in owner/name form.');
      }
    } else if (arg === '--dry-run') {
      args.dryRun = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

async function github(token, method, endpoint, body) {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'operotter-issues-publisher',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const text = await response.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }

    if (response.ok) return response.status === 204 ? null : data;

    // Rate limiting / secondary limits
    const retryAfter = response.headers.get('retry-after');
    const remaining = response.headers.get('x-ratelimit-remaining');
    if ((response.status === 403 || response.status === 429) && (retryAfter || remaining === '0') && attempt < 4) {
      const reset = Number(response.headers.get('x-ratelimit-reset') || 0);
      const waitMs = retryAfter
        ? Number(retryAfter) * 1000
        : Math.max(1000, reset * 1000 - Date.now() + 1000);
      console.warn(`Rate limited on ${method} ${endpoint}; waiting ${Math.ceil(waitMs / 1000)}s...`);
      await sleep(Math.min(waitMs, 120000));
      continue;
    }
    // Transient server errors
    if (response.status >= 500 && attempt < 4) {
      await sleep(1500 * attempt);
      continue;
    }

    const message =
      data && typeof data === 'object'
        ? data.message || JSON.stringify(data.errors || data)
        : String(data || '').slice(0, 300);
    const error = new Error(`${method} ${endpoint} failed (${response.status}): ${message}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  throw new Error(`${method} ${endpoint} exhausted retries.`);
}

async function listAll(token, endpoint) {
  const results = [];
  const separator = endpoint.includes('?') ? '&' : '?';
  for (let page = 1; page <= 50; page += 1) {
    const batch = await github(token, 'GET', `${endpoint}${separator}per_page=100&page=${page}`);
    if (!Array.isArray(batch)) break;
    results.push(...batch);
    if (batch.length < 100) break;
  }
  return results;
}

async function cmdPublish(argv) {
  const args = parseArgs(argv);
  const repo = args.repo;
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

  const errors = validateIssues(ISSUES);
  if (errors.length > 0) {
    console.error('Issue seed is invalid; refusing to publish:');
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }

  if (!token) {
    if (args.dryRun) {
      console.log(`Dry run (no token): would publish ${ISSUES.length} issues, ${LABELS.length} labels, ${MILESTONES.length} milestones to ${repo}.`);
      for (const issue of ISSUES) {
        console.log(`  create/update ${issue.key} — ${issue.title} [${issue.milestone}]`);
      }
      return;
    }
    console.error('GITHUB_TOKEN (or GH_TOKEN) is required for publish. Set it in the environment for this command only; never commit it.');
    process.exit(1);
  }

  const [owner, name] = repo.split('/');
  console.log(`Publishing ${ISSUES.length} issues to ${repo}...`);

  // Verify token and repo access before mutating anything.
  const repoInfo = await github(token, 'GET', `/repos/${owner}/${name}`);
  if (repoInfo.full_name.toLowerCase() !== repo.toLowerCase()) {
    throw new Error(`Token resolves ${repoInfo.full_name} but --repo is ${repo}. Check access.`);
  }
  if (repoInfo.has_issues === false) {
    throw new Error(`Issues are disabled on ${repo}. Enable them before publishing.`);
  }

  // 1. Labels
  const existingLabels = await listAll(token, `/repos/${owner}/${name}/labels`);
  const existingLabelNames = new Map(existingLabels.map((label) => [label.name.toLowerCase(), label]));
  let labelsCreated = 0;
  let labelsUpdated = 0;
  for (const label of LABELS) {
    const existing = existingLabelNames.get(label.name.toLowerCase());
    if (!existing) {
      if (!args.dryRun) {
        await github(token, 'POST', `/repos/${owner}/${name}/labels`, label);
      }
      labelsCreated += 1;
    } else if (
      (existing.color || '').toLowerCase() !== label.color.toLowerCase() ||
      (existing.description || '') !== label.description
    ) {
      if (!args.dryRun) {
        await github(token, 'PATCH', `/repos/${owner}/${name}/labels/${encodeURIComponent(existing.name)}`, {
          new_name: label.name,
          color: label.color,
          description: label.description,
        });
      }
      labelsUpdated += 1;
    }
  }
  console.log(`Labels: ${labelsCreated} created, ${labelsUpdated} updated, ${LABELS.length - labelsCreated - labelsUpdated} unchanged.`);

  // 2. Milestones
  const existingMilestones = await listAll(token, `/repos/${owner}/${name}/milestones?state=all`);
  const milestoneNumbers = new Map(existingMilestones.map((milestone) => [milestone.title, milestone.number]));
  let milestonesCreated = 0;
  for (const milestone of MILESTONES) {
    if (!milestoneNumbers.has(milestone.title)) {
      if (args.dryRun) {
        milestoneNumbers.set(milestone.title, -milestoneNumbers.size - 1);
      } else {
        const created = await github(token, 'POST', `/repos/${owner}/${name}/milestones`, {
          title: milestone.title,
          description: milestone.description,
          state: 'open',
        });
        milestoneNumbers.set(milestone.title, created.number);
      }
      milestonesCreated += 1;
    } else {
      // Keep description in sync with the seed (title is the matching key).
      const existing = existingMilestones.find((m) => m.title === milestone.title);
      if (existing && (existing.description || '') !== milestone.description && !args.dryRun) {
        await github(token, 'PATCH', `/repos/${owner}/${name}/milestones/${existing.number}`, {
          description: milestone.description,
        });
      }
    }
  }
  console.log(`Milestones: ${milestonesCreated} created, ${MILESTONES.length - milestonesCreated} already present.`);

  // 3. Existing issues by hidden marker
  const allIssues = await listAll(token, `/repos/${owner}/${name}/issues?state=all`);
  const markerPattern = new RegExp(`<!-- ${MARKER_PREFIX}(OPR-\\d{3}) -->`);
  const existingByKey = new Map();
  for (const item of allIssues) {
    if (item.pull_request) continue;
    const match = markerPattern.exec(item.body || '');
    if (match) existingByKey.set(match[1], item);
  }

  // 4. Create / update issues
  let created = 0;
  let updated = 0;
  let unchanged = 0;
  const map = await readMap();
  map.repo = repo;
  map.issues = {};

  for (const issue of ISSUES) {
    const body = buildBody(issue);
    const labels = [...new Set(issue.labels)].sort();
    const milestoneNumber = milestoneNumbers.get(issue.milestone);
    const existing = existingByKey.get(issue.key);

    let result = existing;
    if (!existing) {
      if (args.dryRun) {
        console.log(`  would create ${issue.key} — ${issue.title}`);
        created += 1;
        map.issues[issue.key] = {
          number: null,
          url: null,
          state: 'planned',
          title: issue.title,
          milestone: issue.milestone,
        };
        continue;
      }
      result = await github(token, 'POST', `/repos/${owner}/${name}/issues`, {
        title: issue.title,
        body,
        labels,
        milestone: milestoneNumber,
      });
      created += 1;
      console.log(`  created #${result.number} ${issue.key} — ${issue.title}`);
    } else {
      const existingLabelsSorted = (existing.labels || [])
        .map((label) => (typeof label === 'string' ? label : label.name))
        .sort();
      const sameLabels =
        existingLabelsSorted.length === labels.length &&
        existingLabelsSorted.every((label, i) => label === labels[i]);
      const sameBody = normalizeNewlines(existing.body || '').trim() === normalizeNewlines(body).trim();
      const sameTitle = existing.title === issue.title;
      const sameMilestone = (existing.milestone && existing.milestone.number) === milestoneNumber;

      if (sameLabels && sameBody && sameTitle && sameMilestone) {
        unchanged += 1;
      } else {
        if (args.dryRun) {
          console.log(`  would update #${existing.number} ${issue.key} — ${issue.title}`);
        } else {
          result = await github(token, 'PATCH', `/repos/${owner}/${name}/issues/${existing.number}`, {
            title: issue.title,
            body,
            labels,
            milestone: milestoneNumber,
          });
          console.log(`  updated #${result.number} ${issue.key} — ${issue.title}`);
        }
        updated += 1;
      }
    }

    map.issues[issue.key] = {
      number: result && Number.isInteger(result.number) ? result.number : existing ? existing.number : null,
      url: result && result.html_url ? result.html_url : existing ? existing.html_url : null,
      state: result && result.state ? result.state : existing ? existing.state : 'planned',
      title: issue.title,
      milestone: issue.milestone,
    };
  }

  if (args.dryRun) {
    console.log(`Dry run complete: ${created} to create, ${updated} to update, ${unchanged} unchanged.`);
    return;
  }

  map.generatedAt = new Date().toISOString();
  // Deterministic key order in the map file.
  const orderedIssues = {};
  for (const issue of ISSUES) {
    if (map.issues[issue.key]) orderedIssues[issue.key] = map.issues[issue.key];
  }
  map.issues = orderedIssues;
  await writeFile(MAP_FILE, JSON.stringify(map, null, 2) + '\n', 'utf8');

  // Regenerate docs so links to GitHub issue numbers are embedded.
  const freshMap = await readMap();
  await writeDoc(ISSUES, freshMap);

  console.log(
    `Done: ${created} created, ${updated} updated, ${unchanged} unchanged on ${repo}. Wrote docs/issue-map.json and refreshed docs/ISSUES.md.`,
  );
}

// ───────────────────────────── entry ─────────────────────────────

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  switch (command) {
    case 'render':
      await cmdRender();
      break;
    case 'verify':
      await cmdVerify();
      break;
    case 'publish':
      await cmdPublish(rest);
      break;
    default:
      console.error('Usage: node scripts/issues.mjs <render|verify|publish> [--repo owner/name] [--dry-run]');
      process.exit(1);
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
