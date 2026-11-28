// G0 · Foundation integrity. Runs once per gate invocation; a failure stops every other gate.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Collector } from '../report.ts';
import { root, tokensDist } from '../paths.ts';
import { tokenIndex } from '../tokens.ts';
import { colorContrast } from './color-language.ts';

export async function g0(c: Collector): Promise<void> {
  // 1. Contrast gate and build integrity: rebuilding must succeed and leave dist unchanged.
  const before = readFileSync(join(tokensDist, 'caustic.css'), 'utf8') + readFileSync(join(tokensDist, 'theme.css'), 'utf8');
  try {
    execFileSync(process.execPath, [join(root, 'packages/tokens/src/build.mjs')], { stdio: 'pipe' });
  } catch (e: any) {
    c.fail({ gate: 'G0', check: 'contrast', message: 'Token build failed (contrast rule or token error).', actual: String(e.stdout || e.message).slice(0, 2000), fix: 'Fix foundation/tokens; components cannot be gated on a broken foundation.' });
    return;
  }
  const after = readFileSync(join(tokensDist, 'caustic.css'), 'utf8') + readFileSync(join(tokensDist, 'theme.css'), 'utf8');
  if (before !== after) c.warn({ gate: 'G0', check: 'dist-stale', message: 'dist/ was out of date and has been rebuilt from tokens.mjs. Commit the rebuilt files.' });

  const t = await tokenIndex();
  // 2. Naming: every semantic color is group.role in kebab-case and maps into theme.css.
  const theme = readFileSync(join(tokensDist, 'theme.css'), 'utf8');
  for (const name of t.colors) {
    if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) c.fail({ gate: 'G0', check: 'token-naming', message: `Semantic color "${name}" is not kebab-case.` });
    if (!theme.includes(`--color-${name.replace('.', '-')}:`)) c.fail({ gate: 'G0', check: 'theme-coverage', message: `theme.css does not expose ${name}.` });
  }
  // 3. Semantic layer references primitives only.
  for (const theme of Object.keys(t.raw.themes)) for (const [name, spec] of Object.entries<string>(t.raw.themes[theme])) {
    if (!/^(gray|green|yellow|coral|blue|purple|cobalt|teal|orange|pink)-\d+(\/[\d.]+)?$|^(white|black)\/[\d.]+$|^=[a-z][a-z0-9-]*$/.test(spec)) c.fail({ gate: 'G0', check: 'semantic-refs', message: `${theme}.${name} = "${spec}" does not reference a ramp step, white or black with alpha, or another semantic token.` });
  }
  // 4. Concentric studio chain: window - inset = panel; toolbar - 4 = toolbar-item.
  const s = t.studio;
  const chain: [string, number, number][] = [['window - inset = panel', s['window-radius']! - s['window-inset']!, s['panel-radius']!], ['toolbar - 4 = toolbar-item', s['toolbar-radius']! - 4, s['toolbar-item-radius']!]];
  for (const [label, got, want] of chain) if (got !== want) c.fail({ gate: 'G0', check: 'concentric-chain', message: `Concentric rule broken: ${label}.`, expected: String(want), actual: String(got) });
  // 6. Colour language CL7: slot contrast pairs (warnings unless contrastBlocking in src/color-language.json).
  colorContrast(c);
}
