// Gateway check runner: G0 (foundation, once) and G2 (static source rules, per component). No spec, no report files.
// Usage: tsx packages/gateway/src/check.ts [--json] [--rule=<check name>] [id…]
//   no ids: every folder of packages/react/src/components that holds <id>.tsx.
//   --rule=<check name> keeps the findings of one check (for example --rule=tone).
//   Exit 1 when anything blocks, else 0. Warnings print but do not block.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Collector, type Finding } from './report.ts';
import { componentsDir } from './paths.ts';
import { g0 } from './checks/g0-foundation.ts';
import { g2, g2Principles } from './checks/g2-static.ts';

const args = process.argv.slice(2);
const json = args.includes('--json');
const rule = args.find((a) => a.startsWith('--rule='))?.slice('--rule='.length) || undefined;
const named = args.filter((a) => !a.startsWith('--'));

interface Row {
  id: string;
  f: Finding;
}

const allIds = (): string[] =>
  readdirSync(componentsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(componentsDir, d.name, `${d.name}.tsx`)))
    .map((d) => d.name)
    .toSorted();

const errorText = (e: unknown) =>
  (e instanceof Error ? (e.stack ?? e.message) : String(e)).slice(0, 800);

const g0c = new Collector('foundation');
await g0(g0c);
const rows: Row[] = g0c.findings.map((f) => ({ id: 'foundation', f }));
// A broken foundation stops the run: no component is judged against it.
const g2Run = g0c.blocking.length === 0;
const ids = g2Run ? (named.length ? named : allIds()) : [];
if (g2Run) {
  if (!named.length) {
    const pc = new Collector('principles');
    g2Principles(pc);
    rows.push(...pc.findings.map((f) => ({ id: 'principles', f })));
  }
  // One after another: g2 compiles Tailwind, which is cached after the first run (parallel runs would compile it several times).
  const runOne = async (id: string): Promise<void> => {
    const c = new Collector(id);
    await g2(c, id).catch((e: unknown) =>
      c.fail({ gate: 'G2', check: 'crash', message: errorText(e) }),
    );
    rows.push(...c.findings.map((f) => ({ id, f })));
  };
  await ids.reduce<Promise<void>>((prev, id) => prev.then(() => runOne(id)), Promise.resolve());
}

const shown = rows.filter((r) => !rule || r.f.check === rule);
const g2Blocking = shown.filter((r) => r.id !== 'foundation' && r.f.blocking);
const blockingComponents = new Set(g2Blocking.map((r) => r.id)).size;
const checks = [...new Set(shown.map((r) => r.f.check))].toSorted();
const summary = checks.map((check) => {
  const rs = shown.filter((r) => r.f.check === check);
  return {
    check,
    blocking: rs.filter((r) => r.f.blocking).length,
    warnings: rs.filter((r) => !r.f.blocking).length,
    components: [...new Set(rs.filter((r) => r.f.blocking).map((r) => r.id))].toSorted(),
  };
});

if (json) {
  console.log(
    JSON.stringify(
      {
        rule: rule ?? null,
        g0: g2Run ? 'passed' : 'blocked',
        checked: ids.length,
        G2: { blocking: g2Blocking.length, components: blockingComponents },
        summary,
        findings: shown.map((r) => ({ id: r.id, ...r.f })),
      },
      null,
      2,
    ),
  );
} else {
  const lines: string[] = [];
  for (const s of summary) {
    const rs = shown.filter((r) => r.f.check === s.check);
    lines.push(
      `== ${s.check}  ${s.blocking} blocking, ${s.warnings} warnings, ${s.components.length} components`,
    );
    const fix = rs.find((r) => r.f.fix)?.f.fix;
    if (fix) lines.push(`   fix: ${fix}`);
    const byId = [...new Set(rs.map((r) => r.id))].toSorted();
    for (const id of byId)
      for (const r of rs.filter((x) => x.id === id)) {
        lines.push(
          `  ${r.id.padEnd(22)} ${r.f.where ?? ''}  ${r.f.blocking ? '' : '[warning] '}${r.f.message}`,
        );
      }
    lines.push('');
  }
  if (!g2Run) lines.push('G0 blocked: the foundation is broken. G2 was not run.');
  lines.push('summary');
  lines.push(
    `  ${'check'.padEnd(24)} ${'blocking'.padStart(8)} ${'warnings'.padStart(8)} ${'components'.padStart(10)}`,
  );
  for (const s of summary)
    lines.push(
      `  ${s.check.padEnd(24)} ${String(s.blocking).padStart(8)} ${String(s.warnings).padStart(8)} ${String(s.components.length).padStart(10)}`,
    );
  lines.push('');
  lines.push(
    `G2: ${g2Blocking.length} blocking in ${blockingComponents} components (${ids.length} checked)`,
  );
  console.log(lines.join('\n'));
}

process.exitCode = shown.some((r) => r.f.blocking) ? 1 : 0;
