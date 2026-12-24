import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = path.join(root, ".agents", "skills");

const EXPECTED = [
  "agents-sdk",
  "basin",
  "cf-cli",
  "cloudflare-email-service",
  "cloudflare-one",
  "cloudflare-one-migrations",
  "durable-objects",
  "find-skills",
  "frontend-design",
  "gateway-workers",
  "k2",
  "nextjs-on-cloudflare",
  "reverse-engineer-anything",
  "sandbox-migrate-to-next",
  "sandbox-next",
  "sandbox-stable",
  "turnstile-spin",
  "using-superpowers",
  "web-perf",
  "workers-best-practices",
  "workers-profiling",
  "wrangler",
];

const LICENSE_FILES = [
  "cloudflare-skills.LICENSE",
  "anthropic-frontend-design.LICENSE.txt",
  "vercel-labs-skills.LICENSE",
  "morluto-rea.LICENSE",
  "obra-superpowers.LICENSE",
];

const problems = [];

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) fields[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

if (!fs.existsSync(skillsDir)) {
  problems.push("Missing .agents/skills directory.");
} else {
  const installed = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const name of EXPECTED) {
    if (!installed.includes(name)) problems.push(`Missing skill directory: ${name}`);
  }
  for (const name of installed) {
    if (!EXPECTED.includes(name)) problems.push(`Unexpected skill directory: ${name}`);
  }

  for (const name of EXPECTED) {
    const file = path.join(skillsDir, name, "SKILL.md");
    if (!fs.existsSync(file)) {
      problems.push(`Missing SKILL.md for ${name}`);
      continue;
    }
    const fm = parseFrontmatter(fs.readFileSync(file, "utf8"));
    if (!fm) {
      problems.push(`No YAML frontmatter in ${name}/SKILL.md`);
      continue;
    }
    if (fm.name !== name) problems.push(`Frontmatter name mismatch in ${name}: got "${fm.name ?? ""}"`);
    if (!fm.description || fm.description.length < 20) problems.push(`Missing or too-short description in ${name}`);
  }
}

for (const file of LICENSE_FILES) {
  const full = path.join(root, "third_party", "licenses", file);
  if (!fs.existsSync(full) || fs.statSync(full).size < 500) problems.push(`Missing or empty license file: ${file}`);
}

const catalogPath = path.join(root, "docs", "SKILLS.md");
if (!fs.existsSync(catalogPath)) {
  problems.push("Missing docs/SKILLS.md catalog.");
} else {
  const catalog = fs.readFileSync(catalogPath, "utf8");
  for (const name of EXPECTED) {
    if (!catalog.includes(`.agents/skills/${name}/SKILL.md`)) problems.push(`Catalog does not link ${name}`);
  }
}

const agentsPath = path.join(root, "AGENTS.md");
if (!fs.existsSync(agentsPath)) {
  problems.push("Missing AGENTS.md routing file.");
} else {
  const agents = fs.readFileSync(agentsPath, "utf8");
  for (const name of EXPECTED) {
    if (!agents.includes(`\`${name}\``)) problems.push(`AGENTS.md routing table does not mention ${name}`);
  }
}

if (problems.length) {
  console.error(`Skill verification failed (${problems.length} problem${problems.length === 1 ? "" : "s"}):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(`Skill verification passed: ${EXPECTED.length} skills, ${LICENSE_FILES.length} license files, catalog and routing complete.`);
