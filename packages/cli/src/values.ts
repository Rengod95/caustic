// `caustic tokens --values`: the semantic color tokens with their light and dark values and where to use each.
import type { Catalog, SemanticToken } from '@caustic-ui/catalog';
import { closest, str, UsageError, type Parsed } from './args.ts';
import { run } from './run.ts';

/** The tokens of one group id (`surface`, `text`, ...), or one token name; every token when no filter is given. */
export function semanticTokens(
  catalog: Catalog,
  filter: string | undefined,
): [string, SemanticToken][] {
  const semantic = catalog.semantic;
  if (!semantic)
    throw new UsageError('this catalog has no semantic token values; update @caustic-ui/catalog');
  const all = Object.entries(semantic.tokens);
  if (!filter) return all;
  const byGroup = all.filter(([, t]) => t.group === filter);
  if (byGroup.length) return byGroup;
  const byName = all.filter(([name]) => name === filter);
  if (byName.length) return byName;
  const prefix = all.filter(([name]) => name.startsWith(filter));
  if (prefix.length) return prefix;
  throw new UsageError(
    `unknown semantic token or group "${filter}"`,
    closest(filter, [...Object.keys(semantic.groups), ...Object.keys(semantic.tokens)]),
  );
}

export function valuesCommand(catalog: Catalog, p: Parsed, asJson: boolean): void {
  const filter = p.positionals[0];
  const theme = str(p.flags.theme);
  if (theme && theme !== 'light' && theme !== 'dark')
    throw new UsageError(
      `--theme must be light or dark, got "${theme}"`,
      closest(theme, ['light', 'dark']),
    );
  const picked = semanticTokens(catalog, filter);
  const semantic = catalog.semantic;
  if (asJson) {
    const pick = (t: SemanticToken) =>
      theme === 'light'
        ? { light: t.light }
        : theme === 'dark'
          ? { dark: t.dark }
          : { light: t.light, dark: t.dark };
    process.stdout.write(
      `${JSON.stringify({ name: semantic.name, version: semantic.version, groups: semantic.groups, tokens: Object.fromEntries(picked.map(([name, t]) => [name, { group: t.group, use: t.use, ...pick(t) }])) }, null, 2)}\n`,
    );
    return;
  }
  const w = Math.max(...picked.map(([n]) => n.length));
  const lines = [
    `semantic color tokens, ${semantic.name} ${semantic.version}${theme ? `, ${theme} only` : ' (light, dark)'}`,
  ];
  for (const [group, title] of Object.entries(semantic.groups)) {
    const members = picked.filter(([, t]) => t.group === group);
    if (!members.length) continue;
    lines.push('', `${group}: ${title}`);
    for (const [name, t] of members) {
      const values =
        theme === 'light'
          ? t.light.css
          : theme === 'dark'
            ? t.dark.css
            : `${t.light.css.padEnd(9)} ${t.dark.css.padEnd(9)}`;
      lines.push(`  ${name.padEnd(w)}  ${values}  ${t.use}`);
    }
  }
  lines.push(
    '',
    'use them as utilities: bg-<token>, text-<token>, border-<token> (for example bg-surface, text-text-secondary)',
    `next: ${run('tokens <group>')}   (utility names of other groups: size, spacing, radius, shadow, text, font, motion)`,
  );
  process.stdout.write(`${lines.join('\n')}\n`);
}
