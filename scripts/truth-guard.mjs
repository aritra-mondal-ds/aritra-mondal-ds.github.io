import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".md",
  ".json",
  ".yml",
  ".yaml",
  ".svg",
  ".txt",
  ".xml",
]);

const SCAN_TARGETS = [
  "app",
  "components",
  "data",
  "lib",
  "types",
  "README.md",
  ".github",
];

// Canonical forbidden global patterns + drift rules (truth_store.json schema_version 2026-12-23)
const FORBIDDEN_RULES = [
  // Work authorization & EU overclaim
  { id: "auth-eu-full", regex: /Full France\/EU right to work/i, reason: "RECE authorizes work in France only" },
  { id: "auth-france-ue", regex: /France\s*\/\s*UE\b/i, reason: "Do not claim France/UE right to work" },
  { id: "auth-france-amp-eu", regex: /France\s*&\s*EU\b/i, reason: "Use 'France' for RECE or 'France & Europe' for mobility/contracts" },
  { id: "auth-across-eu", regex: /across France and the European Union/i, reason: "RECE authorizes work in France only" },
  { id: "auth-dans-ue", regex: /dans l['’]UE\b/i, reason: "RECE authorizes work in France only" },
  { id: "auth-france-eu-slash", regex: /France\s*\/\s*EU\b/i, reason: "Avoid ambiguous France / EU phrasing" },

  // Availability phrasing
  { id: "notice-0day-en", regex: /0-day notice/i, reason: "Use 'Immediate (no notice period)'" },
  { id: "notice-0day-fr", regex: /préavis 0 jour/i, reason: "Use 'Immédiate (aucun préavis)'" },

  // Certifications
  { id: "aws-certified", regex: /AWS Solutions Architect.*Certified/i, reason: "AWS SAA is In Preparation, Target 2027" },
  { id: "aws-2026-en", regex: /In Progress \(2026\)/i, reason: "AWS SAA target is 2027" },
  { id: "aws-2026-fr", regex: /En cours \(2026\)/i, reason: "AWS SAA target is 2027" },

  // Forbidden tools & buzzwords
  { id: "delta-lake", regex: /Delta Lake/i, reason: "Forbidden global pattern" },
  { id: "ansible", regex: /Ansible/i, reason: "Forbidden global pattern" },
  { id: "wsus", regex: /\bWSUS\b/, reason: "Forbidden global pattern" },
  { id: "iis", regex: /\bIIS\b/, reason: "Forbidden global pattern" },
  { id: "itil", regex: /\bITIL\b/, reason: "Forbidden global pattern" },
  { id: "sla", regex: /\bSLAs?\b/, reason: "Forbidden global pattern" },
  { id: "openai-api", regex: /OpenAI API/i, reason: "Forbidden global pattern" },
  { id: "huggingface", regex: /HuggingFace/i, reason: "Forbidden global pattern" },
  { id: "owasp", regex: /OWASP Top 10/i, reason: "Forbidden global pattern" },
  { id: "junit", regex: /JUnit/i, reason: "Forbidden global pattern" },

  // Amadeus metric & attribution drift
  { id: "amadeus-latency-en", regex: /35% batch latency/i, reason: "Use '35% resource optimisation resulting in reduced AWS cost'" },
  { id: "amadeus-latency-fr", regex: /latence batch de 35%/i, reason: "Use 'optimisation de 35% des ressources réduisant les coûts AWS'" },
  { id: "amadeus-speedup", regex: /35%.*speedup/i, reason: "Use AWS resource optimisation wording" },
  { id: "etl-latency", regex: /ETL latency|latence ETL|latence batch/i, reason: "Do not claim ETL/batch latency reduction" },
  { id: "zero-copy", regex: /zero-copy/i, reason: "Unverified Amadeus claim" },
  { id: "parquet-drift", regex: /\bParquet\b/i, reason: "Do not claim Parquet as Amadeus deliverable" },
  { id: "airline-demand", regex: /Airline Demand Forecasting|Prévision de Demande Aérienne/i, reason: "Use 'Distributed Spark/Scala Data Pipelines & Predictive Modeling'" },
  { id: "systems-engineer", regex: /Systems Engineer/i, reason: "Forbidden attribution on Amadeus/title" },

  // Honors & degree drift
  { id: "valedictorian", regex: /Valedictorian/i, reason: "Forbidden honor claim" },
  { id: "major-promo", regex: /Major de promotion/i, reason: "Forbidden honor claim" },
  { id: "rank-1", regex: /Rank 1/i, reason: "Forbidden honor claim" },
  { id: "felicitations", regex: /Félicitations du Jury/i, reason: "Remove unverified honor" },
  { id: "mdis-campus", regex: /on campus at MDIS/i, reason: "Forbidden defensive qualifier" },
  { id: "mdis-dist-sys", regex: /Distributed Systems|Systèmes Distribués/i, reason: "Ensure zero Distributed Systems drift" },
  { id: "distinction-drift", regex: /\bDistinction\b/i, reason: "Remove unverified MDIS Distinction" },

  // UK residence claims
  { id: "uk-fr", regex: /poursuivre mon cursus universitaire au Royaume-Uni/i, reason: "Zero UK residence claims" },
  { id: "uk-en", regex: /higher education in the UK/i, reason: "Zero UK residence claims" },
  { id: "uk-lived", regex: /lived, studied, and worked.*United Kingdom/i, reason: "Zero UK residence claims" },

  // Mercor forbidden project codenames
  { id: "odin-writer", regex: /ODIN Writer/i, reason: "Forbidden Mercor codename" },
  { id: "dawn-reviewer", regex: /DAWN Reviewer/i, reason: "Forbidden Mercor codename" },
  { id: "odin", regex: /\bODIN\b/, reason: "Forbidden Mercor codename" },
  { id: "dawn", regex: /\bDAWN\b/, reason: "Forbidden Mercor codename" },

  // Project drift & unverified metrics
  { id: "records-10k", regex: /10[, ]?000\+?\s*(?:records|items|enregistrements)/i, reason: "Forbidden Book Rating metric" },
  { id: "treeshap", regex: /TreeSHAP/i, reason: "Remove TreeSHAP from portfolio claims" },
  { id: "hit-at-5", regex: /hit@5/i, reason: "Remove unverified RAG metric" },
  { id: "mrr", regex: /\bMRR\b/, reason: "Remove unverified RAG metric" },
  { id: "faithfulness-92", regex: /92%\s*(?:[Ff]aithfulness|de fidélité)|fidélité\s*92%/i, reason: "Remove unverified RAG metric" },
  { id: "prompt-injection", regex: /prompt-injection/i, reason: "Remove unverified RAG CI claim" },
  { id: "zero-leakage", regex: /0\s*leakage|0\s*fuite/i, reason: "Remove unverified leakage claim" },
  { id: "rtx-3060", regex: /RTX\s*3060/i, reason: "Remove RTX 3060 from Swarm project" },
  { id: "imap", regex: /\bIMAP\b/, reason: "Remove IMAP from Swarm project" },
  { id: "playwright", regex: /Playwright/i, reason: "Remove unverified Playwright claim" },
  { id: "sqlite", regex: /SQLite/i, reason: "Remove unverified SQLite claim" },
  { id: "ieee", regex: /\bIEEE\b/, reason: "Remove unverified IEEE claim" },

  // Location, date, salary & raw PII leaks
  { id: "loc-64200", regex: /Biarritz\s*\(64200\)|\b64200\b/i, reason: "Use 'Bayonne–Biarritz Area, France' / 'Secteur Bayonne / Biarritz, France'" },
  { id: "date-nov-2020", regex: /Nov\.?\s*2020/i, reason: "Jungleworks started Sep 2020" },
  { id: "salary-42-52", regex: /\b42\s?k\b|\b52\s?k\b|42[ ,]000|52[ ,]000/i, reason: "Remove public salary range" },
  { id: "raw-phone", regex: /\+?33\s*7\s*49\s*29\s*79\s*66|33749297966/, reason: "Keep raw phone number out of source/README/markup" },

  // Legacy canonical metadata regressions
  { id: "legacy-linkedin-slug", regex: /aritra-mondal-66702021/i, reason: "Use canonical LinkedIn slug 'aritra-mondal-ds'" },
  { id: "legacy-ceh-id", regex: /ECC904251/i, reason: "Use verified CEH v10 ID 'ECC9820153647'" },
];

function walkFiles(targetPath) {
  const fullPath = path.join(ROOT, targetPath);
  if (!fs.existsSync(fullPath)) return [];
  const stat = fs.statSync(fullPath);
  if (stat.isFile()) return [fullPath];
  const results = [];
  for (const entry of fs.readdirSync(fullPath, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "out") continue;
    const child = path.join(fullPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(path.relative(ROOT, child)));
    } else if (entry.isFile() && TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      results.push(child);
    }
  }
  return results;
}

function scanPdfMetadata(publicDir) {
  const violations = [];
  if (!fs.existsSync(publicDir)) return violations;

  const stack = [publicDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
        continue;
      }
      const rel = path.relative(ROOT, full);
      for (const rule of FORBIDDEN_RULES) {
        if (rule.regex.test(entry.name)) {
          violations.push({ file: rel, line: 0, rule: rule.id, reason: rule.reason, snippet: entry.name });
        }
      }
      if (path.extname(entry.name).toLowerCase() === ".pdf") {
        // Inspect PDF Info dictionary metadata fields without external dependencies
        const raw = fs.readFileSync(full).toString("latin1");
        const metaRegex = /\/(Title|Author|Subject|Keywords|Creator|Producer)\s*\(([^)]{0,500})\)/g;
        let match;
        while ((match = metaRegex.exec(raw)) !== null) {
          const val = match[2];
          for (const rule of FORBIDDEN_RULES) {
            if (rule.regex.test(val)) {
              violations.push({
                file: rel,
                line: 0,
                rule: rule.id,
                reason: `${rule.reason} (PDF /${match[1]})`,
                snippet: val.slice(0, 120),
              });
            }
          }
        }
      }
    }
  }
  return violations;
}

function getTrackedRootMarkdownFiles() {
  try {
    const out = execFileSync("git", ["ls-files", "--", "*.md"], {
      cwd: ROOT,
      encoding: "utf8",
    });
    return out
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((rel) => rel && !rel.includes("/") && fs.existsSync(path.join(ROOT, rel)))
      .map((rel) => path.join(ROOT, rel));
  } catch {
    return [];
  }
}

const filesToScan = [
  ...new Set([...SCAN_TARGETS.flatMap(walkFiles), ...getTrackedRootMarkdownFiles()]),
].sort();
const violations = [];

for (const filePath of filesToScan) {
  const rel = path.relative(ROOT, filePath);
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);

  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_RULES) {
      if (rule.regex.test(line)) {
        violations.push({
          file: rel,
          line: idx + 1,
          rule: rule.id,
          reason: rule.reason,
          snippet: line.trim().slice(0, 140),
        });
      }
    }
  });
}

violations.push(...scanPdfMetadata(path.join(ROOT, "public")));

if (violations.length > 0) {
  console.error(`\n[truth-guard] FAILED with ${violations.length} violation(s):\n`);
  for (const v of violations) {
    const loc = v.line > 0 ? `${v.file}:${v.line}` : v.file;
    console.error(`  - ${loc} [${v.rule}] ${v.reason}`);
    console.error(`    > ${v.snippet}`);
  }
  console.error("");
  process.exit(1);
}

console.log(
  `[truth-guard] PASSED — scanned ${filesToScan.length} source/doc files + public/ metadata against ${FORBIDDEN_RULES.length} rules (0 violations).`
);
