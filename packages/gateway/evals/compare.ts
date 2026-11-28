// Compares two score files (from score.ts): per-brief and total deltas.
//   tsx packages/gateway/evals/compare.ts <before.json> <after.json> [--threshold <points>]
// Exit 0 when the total did not get worse by more than the threshold (default 2), 1 when it did, 2 on unreadable input.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { ScoreFile } from './score.ts';

export const DEFAULT_THRESHOLD = 2;

export type Delta = { id: string; before: number | null; after: number | null; delta: number };
export type Comparison = {
  total: { before: number; after: number; delta: number };
  briefs: Delta[];
  regressed: boolean;
  threshold: number;
};

const isScoreFile = (v: unknown): v is ScoreFile =>
  typeof v === 'object' &&
  v !== null &&
  'total' in v &&
  typeof v.total === 'number' &&
  'results' in v &&
  Array.isArray(v.results);

export function readScore(file: string): ScoreFile {
  const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'));
  if (!isScoreFile(parsed)) throw new Error(`${file} is not a score file.`);
  return parsed;
}

const round = (n: number) => Math.round(n * 10) / 10;

export function compareScores(
  before: ScoreFile,
  after: ScoreFile,
  threshold: number = DEFAULT_THRESHOLD,
): Comparison {
  const b = new Map(before.results.map((r) => [r.id, r.score]));
  const a = new Map(after.results.map((r) => [r.id, r.score]));
  const ids = [...new Set([...b.keys(), ...a.keys()])];
  const briefs = ids.map((id) => ({
    id,
    before: b.get(id) ?? null,
    after: a.get(id) ?? null,
    delta: round((a.get(id) ?? 0) - (b.get(id) ?? 0)),
  }));
  const delta = round(after.total - before.total);
  return {
    total: { before: before.total, after: after.total, delta },
    briefs,
    regressed: delta < -threshold,
    threshold,
  };
}

const fmt = (n: number | null): string => (n === null ? '-' : n.toFixed(1));
const sign = (n: number): string => (n > 0 ? `+${n.toFixed(1)}` : n.toFixed(1));

export function comparisonTable(c: Comparison): string {
  const w = Math.max(5, ...c.briefs.map((d) => d.id.length));
  const rows = c.briefs.map(
    (d) =>
      `${d.id.padEnd(w)}  ${fmt(d.before).padStart(6)}  ${fmt(d.after).padStart(6)}  ${sign(d.delta).padStart(6)}`,
  );
  return [
    `${'brief'.padEnd(w)}  ${'before'.padStart(6)}  ${'after'.padStart(6)}  ${'delta'.padStart(6)}`,
    ...rows,
    '',
    `total ${fmt(c.total.before)} -> ${fmt(c.total.after)} (${sign(c.total.delta)}), ${c.regressed ? `worse than the threshold of ${c.threshold}` : `within the threshold of ${c.threshold}`}`,
  ].join('\n');
}

/** The command: returns the exit code. */
export function main(argv: string[]): number {
  const args = [...argv];
  let threshold = DEFAULT_THRESHOLD;
  const i = args.indexOf('--threshold');
  if (i >= 0) {
    threshold = Number(args[i + 1]);
    args.splice(i, 2);
  }
  const [beforeFile, afterFile] = args;
  if (!beforeFile || !afterFile || !Number.isFinite(threshold) || threshold < 0) {
    console.error('usage: compare.ts <before.json> <after.json> [--threshold <points>]');
    return 2;
  }
  try {
    const c = compareScores(readScore(beforeFile), readScore(afterFile), threshold);
    console.log(comparisonTable(c));
    return c.regressed ? 1 : 0;
  } catch (e) {
    console.error(`compare: ${e instanceof Error ? e.message : String(e)}`);
    return 2;
  }
}

if (fileURLToPath(import.meta.url) === process.argv[1])
  process.exitCode = main(process.argv.slice(2));
