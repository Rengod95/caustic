// Scores a run directory laid out as <run>/<brief-id>/**/*.tsx against briefs.json.
//   tsx packages/gateway/evals/score.ts <run-dir> [--briefs file] [--json]
// Writes <run-dir>/score.json and prints a table. See README.md for the formula.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkPath,
  HAND_BUILT,
  loadBriefs,
  loadCatalog,
  runCheck,
  sourceFiles,
  type Brief,
  type Catalog,
} from './lib.ts';

export type BriefScore = {
  id: string;
  score: number;
  filesParsed: number;
  errors: number;
  warnings: number;
  byRule: Record<string, number>;
  expectedUsed: string[];
  expectedMissing: string[];
  handBuilt: { component: string; hits: number }[];
  composeReinvented: number;
};
export type ScoreFile = {
  version: 1;
  total: number;
  briefs: number;
  missing: string[];
  results: BriefScore[];
};

// Formula (points out of 100 per brief; the total is the mean over all briefs).
export const WEIGHTS = {
  coverage: 40,
  errors: 40,
  errorEach: 8,
  warnings: 10,
  warningEach: 2,
  handBuilt: 30,
  handBuiltEach: 10,
} as const;

/** Removes comments so a pattern in a comment does not count. Keeps strings (a role="dialog" attribute is a string). */
export function stripComments(text: string): string {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
}

const words = (text: string): Set<string> => new Set(text.match(/[A-Za-z_$][\w$]*/g) ?? []);

export function scoreBrief(
  brief: Brief,
  runDir: string,
  catalog: Catalog,
  findings: { rule: string; severity: string; file: string }[],
): BriefScore {
  const files = sourceFiles(join(runDir, brief.id));
  const prefixes = new Set(files.map(checkPath));
  const mine = findings.filter((f) => prefixes.has(f.file));
  const text = stripComments(files.map((f) => readFileSync(f, 'utf8')).join('\n'));
  const used = words(text);

  const byRule: Record<string, number> = {};
  let errors = 0,
    warnings = 0;
  for (const f of mine) {
    if (f.severity === 'error') errors++;
    else if (f.severity === 'warning' && f.rule !== 'compose-reinvented') warnings++;
    byRule[f.rule] = (byRule[f.rule] ?? 0) + 1;
  }
  const composeReinvented = mine.filter((f) => f.rule === 'compose-reinvented').length;

  const expectedUsed = brief.expect.filter((id) =>
    (catalog.components[id]?.exports ?? []).some((e) => used.has(e)),
  );
  const expectedMissing = brief.expect.filter((id) => !expectedUsed.includes(id));
  const handBuilt = brief.forbidHandBuilt
    .map((component) => ({
      component,
      hits: (text.match(HAND_BUILT[component] ?? /$^/g) ?? []).length,
    }))
    .filter((h) => h.hits > 0);
  const handBuiltCount = handBuilt.reduce((n, h) => n + h.hits, 0) + composeReinvented;

  const W = WEIGHTS;
  const coverage = brief.expect.length ? expectedUsed.length / brief.expect.length : 1;
  const raw =
    files.length === 0
      ? 0
      : 100 -
        W.coverage * (1 - coverage) -
        Math.min(W.errors, W.errorEach * errors) -
        Math.min(W.warnings, W.warningEach * warnings) -
        Math.min(W.handBuilt, W.handBuiltEach * handBuiltCount);
  return {
    id: brief.id,
    score: Math.round(Math.max(0, raw) * 10) / 10,
    filesParsed: files.length,
    errors,
    warnings,
    byRule,
    expectedUsed,
    expectedMissing,
    handBuilt,
    composeReinvented,
  };
}

export function scoreRun(
  runDir: string,
  briefs: Brief[] = loadBriefs(),
  catalog: Catalog = loadCatalog(),
): ScoreFile {
  const all = briefs.flatMap((b) => sourceFiles(join(runDir, b.id)));
  const findings = runCheck(all);
  const results = briefs.map((b) => scoreBrief(b, runDir, catalog, findings));
  const total = results.length
    ? Math.round((results.reduce((s, r) => s + r.score, 0) / results.length) * 10) / 10
    : 0;
  return {
    version: 1,
    total,
    briefs: results.length,
    missing: results.filter((r) => r.filesParsed === 0).map((r) => r.id),
    results,
  };
}

export function table(s: ScoreFile): string {
  const rows = s.results.map((r) => [
    r.id,
    r.score.toFixed(1),
    String(r.filesParsed),
    String(r.errors),
    String(r.warnings),
    `${r.expectedUsed.length}/${r.expectedUsed.length + r.expectedMissing.length}`,
    String(r.handBuilt.reduce((n, h) => n + h.hits, 0) + r.composeReinvented),
  ]);
  const head = ['brief', 'score', 'files', 'err', 'warn', 'expect', 'handbuilt'];
  const widths = head.map((h, i) => Math.max(h.length, ...rows.map((r) => (r[i] ?? '').length)));
  const line = (cells: string[]) =>
    cells
      .map((c, i) => c.padEnd(widths[i] ?? 0))
      .join('  ')
      .trimEnd();
  return [
    line(head),
    ...rows.map(line),
    '',
    `total ${s.total.toFixed(1)} over ${s.briefs} briefs${s.missing.length ? `, no files for: ${s.missing.join(', ')}` : ''}`,
  ].join('\n');
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2);
  const take = (flag: string): string | undefined => {
    const i = args.indexOf(flag);
    if (i < 0) return undefined;
    const v = args[i + 1];
    args.splice(i, 2);
    return v;
  };
  const briefsPath = take('--briefs');
  const asJson = args.includes('--json');
  const dir = args.find((a) => !a.startsWith('--'));
  if (!dir) {
    console.error('usage: score.ts <run-dir> [--briefs file] [--json]');
    process.exit(2);
  }
  const runDir = resolve(dir);
  const score = scoreRun(runDir, loadBriefs(briefsPath ? resolve(briefsPath) : undefined));
  writeFileSync(join(runDir, 'score.json'), `${JSON.stringify(score, null, 2)}\n`);
  console.log(asJson ? JSON.stringify(score, null, 2) : table(score));
}
