// The guidance sections of the written principles (how to choose, adapt and check), turned into standalone markdown for
// the generated files and the prompt. Taken from the document at build time so the two never drift; a missing section or a
// leftover cross-reference makes `catalog:check` fail.
import type { CatalogGuide } from './schema.ts';

/** The lines under the heading whose text matches `title`, up to the next heading of the same or a higher level. */
function section(lines: string[], title: RegExp): string[] | undefined {
  const start = lines.findIndex(
    (l) => /^#{2,4} /.test(l) && title.test(l.replace(/^#+ (?:\d+(?:\.\d+)* )?/, '')),
  );
  if (start < 0) return undefined;
  const level = lines[start]?.match(/^#+/)?.[0].length ?? 2;
  const out: string[] = [];
  for (const line of lines.slice(start + 1)) {
    const h = line.match(/^(#+) /);
    if (h && (h[1]?.length ?? 9) <= level) break;
    out.push(line);
  }
  while (out[0]?.trim() === '') out.shift();
  while (out[out.length - 1]?.trim() === '') out.pop();
  return out;
}

/** The cells of one markdown table row, trimmed. */
const cells = (l: string) =>
  l
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim());

/** A markdown table as bullets: `- **first column**: second column`. */
function tableToBullets(rows: string[]): string[] {
  return rows
    .filter((l) => l.trim().startsWith('|'))
    .slice(2)
    .map((l) => {
      const [a = '', ...rest] = cells(l);
      return `- **${a}**: ${rest.join(' ')}`;
    });
}

const dropReferences = (text: string): string =>
  text
    .replace(/Follow section 6\.4\./g, 'See "When no component fits" below.')
    .replace(/go to section 6\.4\./g, 'see "When no component fits".')
    .replace(/ \(section 7\)/g, '')
    .replace(/as section 5\.2 describes/g, 'as the list above describes');

export function extractGuide(principles: string): { guide: CatalogGuide; problems: string[] } {
  const lines = principles.split('\n');
  const problems: string[] = [];
  const need = (title: RegExp, label: string): string[] => {
    const body = section(lines, title);
    if (!body)
      problems.push(`guide: the section "${label}" is missing from the principles document`);
    return body ?? [];
  };
  const selection = need(/^Selection order$/, 'Selection order');
  const none = need(/^When no component fits$/, 'When no component fits');
  const parts = need(/^Parts and slots$/, 'Parts and slots');
  const adapt = need(/^Adapting a component$/, 'Adapting a component');
  const what = need(/^What to check on your screen$/, 'What to check on your screen');
  const check = need(/^`caustic check`$/, '`caustic check`');

  const checkProse = check.filter((l) => !l.trim().startsWith('|') && l.trim() !== '');
  const checkRules = check.filter((l) => l.trim().startsWith('|'));
  const guide: CatalogGuide = {
    choosing: dropReferences(
      [
        ...selection,
        '',
        '### When no component fits',
        '',
        ...tableToBullets(none.filter((l) => l.trim().startsWith('|'))),
        '',
        ...none.filter((l) => !l.trim().startsWith('|') && l.trim() !== '').slice(0, 1),
      ].join('\n'),
    ).trim(),
    adapting: dropReferences(
      [...parts, '', '### Adapting a component', '', ...adapt].join('\n'),
    ).trim(),
    checking: dropReferences(
      [
        what[0] ?? '',
        '',
        ...tableToBullets(what.filter((l) => l.trim().startsWith('|'))),
        '',
        '### `caustic check`',
        '',
        ...checkProse.flatMap((l) => [l, '']),
        ...tableToBullets(checkRules).map((b) => b.replace(/^- \*\*(.+?)\*\*:/, '- $1:')),
      ].join('\n'),
    ).trim(),
  };
  for (const [name, text] of Object.entries(guide)) {
    const m = /\bsections? \d/i.exec(text);
    if (m)
      problems.push(
        `guide.${name}: leftover cross-reference "${text.slice(m.index, m.index + 30)}"`,
      );
    if (!text) problems.push(`guide.${name} is empty`);
  }
  return { guide, problems };
}
