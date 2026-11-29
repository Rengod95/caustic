// The prompt `caustic prompt <id|recipe>` prints and the documentation site's "Copy prompt" button copies. One generator,
// pure over the catalog and the optional source files, so both produce the same text.
import type { Catalog, CatalogComponent } from './schema.ts';
import { componentChecks, componentMd } from './markdown.ts';

export type SourceFile = { path: string; content: string };
export type PromptOptions = {
  /** The component's source files. Omitted: the prompt says how to get the source instead of including it. */
  source?: SourceFile[];
};
export type Prompt = { kind: 'component' | 'recipe'; id: string; text: string };

const fence = (lang: string, body: string) => {
  // A fence longer than any run of backticks inside the body keeps source code from ending it early.
  const longest = Math.max(2, ...[...body.matchAll(/`+/g)].map((m) => m[0].length));
  const ticks = '`'.repeat(longest + 1);
  return `${ticks}${lang}\n${body.replace(/\n$/, '')}\n${ticks}`;
};
const langOf = (path: string) =>
  path.endsWith('.tsx') ? 'tsx' : path.endsWith('.ts') ? 'ts' : path.endsWith('.css') ? 'css' : '';

/** Links to other generated files become plain text; a component id becomes code. */
function plain(md: string): string {
  return md.replace(/\[([^\]]+)\]\((?:\.\.\/|\.\/)?[^)\s]*\.md[^)]*\)/g, (_m, label: string) =>
    /^[a-z][a-z0-9-]*$/.test(label) ? `\`${label}\`` : label,
  );
}

/** The imports of the components a prompt names, e.g. `import { Button, Card } from '@caustic-ui/react';`. */
const importLine = (names: string[]) => `import { ${names.join(', ')} } from '@caustic-ui/react';`;

const BEFORE = [
  '## Before you start',
  '',
  '- Run `npx @caustic-ui/cli info`. It lists the installed Caustic packages. If `@caustic-ui/react` and `@caustic-ui/tokens` are missing, or the project has no Tailwind 4 setup that reads them, stop and tell the user what is missing instead of working around it.',
  '- Read how this project is organized first: where components live, how it imports, how it names files and how an existing screen is built. Follow those conventions.',
  '- Do not guess names. A component, prop, variant value or token that is not in the catalog does not exist: look it up with `npx @caustic-ui/cli show <id> --depth api` and `npx @caustic-ui/cli tokens`.',
  '',
];

const KEEP = [
  '## Do not change',
  '',
  '- Do not override the inner color, padding, type step or radius of a Caustic component with classes. Choose a `variant`, `size` or `radius` value, or fill a slot. Use `className` only for outer placement such as width or grid position.',
  '- Do not write literal colors or lengths, a `dark:` variant or an alpha modifier on a token color. Use token utilities only.',
  '- Do not add keyboard handling, focus rings or accessible names that the component already provides.',
  '- Do not edit files in `node_modules`, and do not edit other components, tokens or global styles beyond what this task needs.',
  '- If you copied the source with `npx @caustic-ui/cli add`, you own that copy. Keep its `data-slot` names, its exports and its token utilities when you edit it.',
  '',
];

function installSection(c: CatalogComponent): string[] {
  return [
    '## Install',
    '',
    'Use one of the two paths. Prefer the first unless the project already copies Caustic source into its own tree.',
    '',
    '1. Import from the package.',
    '',
    fence('bash', 'npm install @caustic-ui/react @caustic-ui/tokens'),
    '',
    fence('tsx', c.import),
    '',
    '2. Copy the source into the project and edit it there.',
    '',
    fence('bash', `npx @caustic-ui/cli add ${c.id}`),
    '',
    'Then import it from the path where the command put it.',
    '',
  ];
}

function sourceSection(c: CatalogComponent, opts: PromptOptions): string[] {
  if (!opts.source?.length) {
    return [
      '## Source',
      '',
      `The source is not included in this prompt. Run \`npx @caustic-ui/cli add ${c.id}\` to copy it into the project, or read it from the installed package.`,
      '',
    ];
  }
  const out = [
    '## Source',
    '',
    'This is the component as it ships. Read it before you adapt anything.',
    '',
  ];
  for (const f of opts.source) out.push(`### ${f.path}`, '', fence(langOf(f.path), f.content), '');
  return out;
}

function referenceOf(catalog: Catalog, c: CatalogComponent): string[] {
  const md = componentMd(catalog, c, 1)
    .replace(/^# .*\n\n> .*\n\n/, '')
    .replace(/\n## When to use[\s\S]*?(?=\n## )/, '')
    .replace(/\n## When not to use[\s\S]*?(?=\n## )/, '')
    .replace(/\n## What to check[\s\S]*$/, '\n');
  return [
    '## Reference',
    '',
    plain(md)
      .replace(/^(#+) /gm, '$1# ')
      .trim(),
    '',
  ];
}

export function componentPrompt(
  catalog: Catalog,
  c: CatalogComponent,
  opts: PromptOptions = {},
): string {
  const L: string[] = [`# Add the Caustic ${c.name} to this project`, '', `Goal: ${c.intent}`, ''];
  L.push(...BEFORE, ...installSection(c));
  L.push('## Fit it into this project', '');
  if (c.guidance.length)
    L.push(
      `Notes for ${c.name}:`,
      '',
      ...c.guidance.map((g) => `- ${g}`),
      '',
      'General rules:',
      '',
    );
  L.push(...plain(catalog.guide.adapting).replace(/^### /gm, '#### ').split('\n'), '');
  L.push(...KEEP);
  const alternatives = c.consider.filter((k) => catalog.components[k.id]);
  L.push('## Choose again if it does not fit', '');
  if (alternatives.length)
    L.push(
      ...alternatives.map((k) => `- Use \`${k.id}\` instead when ${k.when.replace(/\.$/, '')}.`),
    );
  L.push('', plain(catalog.guide.choosing.replace(/^### /gm, '#### ')), '');
  L.push(...referenceOf(catalog, c));
  L.push(
    '## Check before you finish',
    '',
    ...componentChecks(c).map((x) => `- ${x}`),
    '',
    plain(catalog.guide.checking.replace(/^### /gm, '#### ')),
    '',
    'When you report back, say which component you used, anything you stretched past its role and why, and the result of the last `npx @caustic-ui/cli check`.',
    '',
  );
  L.push(...sourceSection(c, opts));
  return `${L.join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()}\n`;
}

export function recipePrompt(catalog: Catalog, id: string): string {
  const r = catalog.recipes[id];
  if (!r) throw new Error(`unknown recipe ${id}`);
  const used = [...new Set(r.regions.flatMap((g) => g.suggested))]
    .map((s) => catalog.components[s])
    .filter((c): c is CatalogComponent => Boolean(c));
  const L: string[] = [`# Build the "${r.title}" screen with Caustic`, '', `Goal: ${r.intent}`, ''];
  L.push(...BEFORE);
  L.push(
    '## Install',
    '',
    'Use one of the two paths. Prefer the first unless the project already copies Caustic source into its own tree.',
    '',
    '1. Import from the package.',
    '',
    fence('bash', 'npm install @caustic-ui/react @caustic-ui/tokens'),
    '',
    fence('tsx', importLine(used.map((c) => c.name))),
    '',
    '2. Copy the sources into the project and edit them there.',
    '',
    fence('bash', `npx @caustic-ui/cli add recipe-${r.id}`),
    '',
    ...(used.length
      ? [
          `That copies the recipe notes and the components the screen uses: ${used.map((c) => `\`${c.id}\``).join(', ')}.`,
          '',
        ]
      : []),
  );
  L.push(
    '## Layout',
    '',
    'Divide the screen into these regions. Start from this layout and change it to fit the brief. Drop a region the screen does not need.',
    '',
  );
  for (const g of r.regions) {
    L.push(
      `### ${g.placement}`,
      '',
      g.purpose,
      '',
      `- Roles: ${g.roles.map((x) => `\`${x}\``).join(', ')}`,
    );
    const names = g.suggested
      .map((s) => catalog.components[s])
      .filter((c): c is CatalogComponent => Boolean(c));
    if (names.length)
      L.push('- Usually filled by:', ...names.map((c) => `  - \`${c.id}\`: ${c.intent}`));
    L.push('');
  }
  if (r.notes.length) L.push('## Notes', '', ...r.notes.map((n) => `- ${n}`), '');
  L.push(
    '## Fit it into this project',
    '',
    ...plain(catalog.guide.adapting).replace(/^### /gm, '#### ').split('\n'),
    '',
  );
  L.push(...KEEP);
  L.push(
    '## Choosing',
    '',
    plain(catalog.guide.choosing.replace(/^### /gm, '#### ')),
    '',
    'Read the props of each component you use before you write it: `npx @caustic-ui/cli show <id> --depth api`.',
    '',
  );
  L.push(
    '## Check before you finish',
    '',
    plain(catalog.guide.checking.replace(/^### /gm, '#### ')),
    '',
    'When you report back, say which regions you used, any component you stretched past its role and why, and the result of the last `npx @caustic-ui/cli check`.',
    '',
  );
  return `${L.join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()}\n`;
}

/** The prompt for a component id or a recipe id; a component wins when both exist. */
export function promptFor(
  catalog: Catalog,
  idOrRecipe: string,
  opts: PromptOptions = {},
): Prompt | undefined {
  const c = catalog.components[idOrRecipe];
  if (c) return { kind: 'component', id: c.id, text: componentPrompt(catalog, c, opts) };
  if (catalog.recipes[idOrRecipe])
    return { kind: 'recipe', id: idOrRecipe, text: recipePrompt(catalog, idOrRecipe) };
  return undefined;
}
