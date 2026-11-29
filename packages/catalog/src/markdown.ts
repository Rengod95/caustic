// Markdown for agents, generated from catalog.json and nothing else: one file per component, role and recipe, the index
// (llms.txt), the same content in one file (llms-full.txt), the guide and the token tables. Pure functions over the catalog,
// so the build, the CLI and the documentation site produce identical text.
import type { Catalog, CatalogComponent, CatalogProp, SemanticValue } from './schema.ts';

const link = (label: string, path: string) => `[${label}](${path})`;
const code = (s: string) => `\`${s}\``;
/** A value list, with `*` on the default value. */
const fmtValues = (values: string[], dflt?: string): string =>
  values.map((v) => (v === dflt ? `${v}*` : v)).join(', ');
/** The part exports that own some of the items, in first-seen order ('root' is not a part). */
const owners = (items: { owner: string }[]): string[] =>
  [...new Set(items.map((i) => i.owner))].filter((o) => o !== 'root');
/** Root lines first, then one `On <Part>:` block per owning part. */
function grouped<T extends { owner: string }>(
  entries: [string, T][],
  line: (e: [string, T]) => string,
  rootExtra: string[] = [],
): string[] {
  const out = [...entries.filter(([, v]) => v.owner === 'root').map(line), ...rootExtra];
  for (const owner of owners(entries.map(([, v]) => v)))
    out.push(
      ...(out.length ? [''] : []),
      `On ${code(owner)}:`,
      ...entries.filter(([, v]) => v.owner === owner).map(line),
    );
  return out;
}
const fmtDefault = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v));
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
const MAX_EXAMPLES = 2;

/** The top of llms.txt and llms-full.txt: what an agent does first and what it never does. */
export const AGENT_HEADER: string[] = [
  '## For agents',
  '',
  'Read this before you write code with Caustic.',
  '',
  `1. **Read in this order.** This index first. Then ${code('components/<id>.md')} for every candidate you consider, and ${code('recipes/<id>.md')} when you build a whole screen. Run ${code('npx @caustic-ui/cli info')} once at the start of a session for the installed versions.`,
  `2. **Do not guess names.** A component, prop, variant value or token that is not written in these files does not exist. Look it up with ${code('npx @caustic-ui/cli find "<need>"')}, ${code('npx @caustic-ui/cli show <id> --depth api')} and ${code('npx @caustic-ui/cli tokens')}.`,
  `3. **Describe the need as a task, not as a widget name**, then compare the candidates. Each component file has a "When not to use" list. If one line describes your situation, switch to that component.`,
  `4. **Do not force a component into a place it does not fit.** If nothing fits, compose existing components or build the smallest part from tokens. See ${link('Choosing', 'guide.md#choosing')}.`,
  `5. **Style with token utilities only.** No literal colors or lengths and no ${code('dark:')} variant. The values are in ${link('tokens.md', 'tokens.md')} and ${link('DESIGN.md', 'DESIGN.md')}.`,
  `6. **Check your work.** Run ${code('npx @caustic-ui/cli check <files>')} and fix every error. Then check alignment, spacing, states and both themes by eye against ${link('Checking', 'guide.md#checking')}.`,
];

// ---- guide, tokens ----

export function guideMd(catalog: Catalog): string {
  return [
    '# Caustic guide',
    '',
    '> How to choose a component, fit it into a screen and check the result.',
    '',
    '## Choosing',
    '',
    catalog.guide.choosing.replace(/^### /gm, '#### '),
    '',
    '## Adapting',
    '',
    catalog.guide.adapting.replace(/^### /gm, '#### '),
    '',
    '## Checking',
    '',
    catalog.guide.checking.replace(/^### /gm, '#### '),
    '',
  ]
    .join('\n')
    .replace('#### When no component fits', '### When no component fits');
}

const cell = (v: SemanticValue) => code(v.css);

export function tokensMd(catalog: Catalog): string {
  const s = catalog.semantic;
  const lines = [
    `# Caustic semantic tokens`,
    '',
    `> The semantic colors of ${s.name} ${s.version} with their light and dark values and where to use each. Components read only these. Use them as utilities: ${code('bg-surface')}, ${code('text-text-secondary')}, ${code('border-border')}.`,
    '',
  ];
  for (const [group, title] of Object.entries(s.groups)) {
    const members = Object.entries(s.tokens).filter(([, t]) => t.group === group);
    if (!members.length) continue;
    lines.push(`## ${title}`, '', '| Token | Light | Dark | Use |', '|---|---|---|---|');
    for (const [name, t] of members)
      lines.push(
        `| ${code(name)} | ${cell(t.light)} | ${cell(t.dark)} | ${t.use.replace(/\|/g, '\\|')} |`,
      );
    lines.push('');
  }
  lines.push(
    'The other token groups (size, spacing, radius, shadow, text, font, motion) are listed by `npx @caustic-ui/cli tokens`.',
    '',
  );
  return lines.join('\n');
}

// ---- components ----

function propLine(name: string, p: CatalogProp): string {
  const type = p.values ? p.values.map((v) => `'${v}'`).join(' | ') : p.type;
  const dflt = p.default !== undefined ? `, default ${code(fmtDefault(p.default))}` : '';
  const flags = `${p.required ? ', required' : ''}${p.deprecated ? ', deprecated' : ''}`;
  const desc = p.description ? ` ${oneLine(p.description)}` : '';
  return `- ${code(name)}: ${code(type)}${dflt}${flags}.${desc}`;
}

/** The checks that belong to one component, then the shared ones. */
export function componentChecks(c: CatalogComponent): string[] {
  const out: string[] = [];
  if (c.a11y.labelRequired)
    out.push('Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.');
  const nested = c.parts.filter((p) => p.parent);
  if (nested.length)
    out.push(
      `Place each part inside its parent: ${nested.map((p) => `${code(p.name)} in ${code(p.parent ?? '')}`).join(', ')}.`,
    );
  if (Object.keys(c.keyboard).length)
    out.push('Keyboard handling is built in. Do not add the same key handling again.');
  if (c.flags.floating) out.push('It floats: use one elevation shadow and no extra edge line.');
  if (c.flags.field) out.push('It owns its focus look: do not add a focus ring around it.');
  const deprecated = Object.entries(c.props)
    .filter(([, p]) => p.deprecated)
    .map(([k]) => k);
  if (deprecated.length)
    out.push(`Do not use the deprecated props ${deprecated.map(code).join(', ')}.`);
  out.push(
    `Run ${code(`npx @caustic-ui/cli check <file>`)} after you write the code and fix every error.`,
  );
  return out;
}

export function componentMd(
  catalog: Catalog,
  c: CatalogComponent,
  maxExamples: number = MAX_EXAMPLES,
): string {
  const L: string[] = [`# ${c.name}`, '', `> ${c.intent}`, ''];
  L.push(`- Import: ${code(c.import)}`);
  L.push(`- Copy the source instead: ${code(`npx @caustic-ui/cli add ${c.id}`)}`);
  L.push(`- Id: ${code(c.id)}, category ${c.category}`);
  L.push(
    `- Roles: ${c.roles.map(code).join(', ')}${c.alsoFits.length ? `, also fits ${c.alsoFits.map(code).join(', ')}` : ''}`,
  );
  L.push(`- Placement: ${c.placement.join(', ')}`);
  if (c.keywords.length) L.push(`- Also known as: ${c.keywords.join(', ')}`);
  L.push('');

  L.push('## When to use', '');
  if (c.guidance.length) for (const g of c.guidance) L.push(`- ${g}`);
  else L.push(`- ${c.intent}`);
  const pairs = c.pairs.filter((id) => catalog.components[id]);
  if (pairs.length)
    L.push(`- Often placed with ${pairs.map((id) => link(id, `${id}.md`)).join(', ')}.`);
  L.push('');

  L.push('## When not to use', '');
  const alternatives = c.consider.filter((k) => catalog.components[k.id]);
  if (alternatives.length) {
    for (const k of alternatives)
      L.push(`- Use ${link(k.id, `${k.id}.md`)} instead when ${k.when.replace(/\.$/, '')}.`);
  } else {
    L.push('- No closer alternative is listed.');
  }
  L.push(
    `- If nothing here fits your situation, see ${link('When no component fits', '../guide.md#when-no-component-fits')} and do not force this component in.`,
    '',
  );

  const variantKeys = new Set([
    ...Object.entries(c.variants)
      .filter(([, v]) => v.owner === 'root')
      .map(([k]) => k),
    ...(c.sizes ? ['size'] : []),
  ]);
  if (Object.keys(c.variants).length || c.sizes) {
    L.push('## Variants', '', 'The default value is marked with *.', '');
    const variantLine = ([k, v]: [string, CatalogComponent['variants'][string]]) =>
      `- ${code(k)}: ${fmtValues(v.values, v.default)}.${v.description ? ` ${oneLine(v.description)}` : ''}`;
    L.push(
      ...grouped(
        Object.entries(c.variants),
        variantLine,
        c.sizes && !c.variants.size
          ? [`- ${code('size')}: ${fmtValues(c.sizes.values, c.sizes.default)}.`]
          : [],
      ),
    );
    L.push('');
  }

  const props = Object.entries(c.props).filter(([k]) => !variantKeys.has(k) && !c.events[k]);
  if (props.length) {
    L.push(`## Props of ${code(c.name)}`, '', ...props.map(([k, p]) => propLine(k, p)), '');
  }
  const events = Object.entries(c.events);
  if (events.length) {
    const eventLine = ([k, e]: [string, CatalogComponent['events'][string]]) =>
      `- ${code(`${k}(${e.payload})`)}: ${oneLine(e.when)}`;
    L.push('## Events', '', ...grouped(events, eventLine));
    L.push('');
  }

  const named = c.parts.filter((p) => p.slot);
  if (c.parts.length > 1 || named.some((p) => p.parent)) {
    L.push('## Parts', '');
    for (const p of c.parts) {
      const own = Object.keys(c.exportProps[p.name] ?? {});
      L.push(
        `- ${code(p.name)}${p.parent ? ` (inside ${code(p.parent)})` : ''}${p.slot && !p.required ? ', optional' : ''}.${p.description ? ` ${oneLine(p.description)}` : ''}${p.name !== c.name && own.length ? ` Props: ${own.slice(0, 12).map(code).join(', ')}${own.length > 12 ? ', ...' : ''}.` : ''}`,
      );
    }
    L.push('');
  }

  if (Object.keys(c.keyboard).length)
    L.push(
      '## Keyboard',
      '',
      ...Object.entries(c.keyboard).map(([k, v]) => `- ${code(k)}: ${v}`),
      '',
    );
  if (c.pointer.length) L.push('## Pointer and motion', '', ...c.pointer.map((p) => `- ${p}`), '');
  if (c.a11y.labelRequired || c.a11y.notes.length) {
    L.push('## Accessibility', '');
    if (c.a11y.labelRequired)
      L.push('- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.');
    for (const n of c.a11y.notes) L.push(`- ${n}`);
    L.push('');
  }
  if (c.detail) L.push('## Details', '', c.detail.trim(), '');

  const examples = c.examples.filter((e) => e.code);
  if (examples.length) {
    L.push(examples.length > 1 ? '## Examples' : '## Example', '');
    for (const ex of examples.slice(0, maxExamples))
      L.push(`${ex.title}:`, '', '```tsx', ex.code ?? '', '```', '');
    const rest = c.examples.slice(maxExamples);
    if (rest.length)
      L.push(
        `More examples: ${rest.map((e) => e.title).join('; ')}. Read them with ${code(`npx @caustic-ui/cli show ${c.id} --depth full`)}.`,
        '',
      );
  }

  const links = [
    c.uses.length ? `Built from ${c.uses.map((id) => link(id, `${id}.md`)).join(', ')}.` : '',
    c.usedBy.length ? `Used by ${c.usedBy.map((id) => link(id, `${id}.md`)).join(', ')}.` : '',
  ].filter(Boolean);
  if (links.length) L.push('## Related', '', ...links, '');

  L.push(
    '## What to check',
    '',
    ...componentChecks(c).map((x) => `- ${x}`),
    `- Then check alignment, spacing, states and both themes by eye: ${link('Checking', '../guide.md#checking')}.`,
    '',
  );
  return L.join('\n');
}

// ---- roles, recipes ----

export function roleMd(catalog: Catalog, role: string): string {
  const r = catalog.roles[role];
  if (!r) throw new Error(`unknown role ${role}`);
  const comps = Object.values(catalog.components);
  const also = comps.filter((c) => c.alsoFits.some((f) => f === role));
  const recipes = Object.values(catalog.recipes).filter((rc) =>
    rc.regions.some((g) => g.roles.some((f) => f === role)),
  );
  const L = [`# ${role}`, '', `> ${r.description}`, ''];
  L.push(
    '## Components',
    '',
    ...(r.components.length
      ? r.components.map(
          (id) =>
            `- ${link(catalog.components[id]?.name ?? id, `../components/${id}.md`)}: ${catalog.components[id]?.intent ?? ''}`,
        )
      : ['- None has this as its main role.']),
    '',
  );
  if (also.length)
    L.push(
      '## Also fits',
      '',
      ...also.map((c) => `- ${link(c.name, `../components/${c.id}.md`)}: ${c.intent}`),
      '',
    );
  if (recipes.length)
    L.push(
      '## Used in recipes',
      '',
      ...recipes.map((rc) => `- ${link(rc.title, `../recipes/${rc.id}.md`)}`),
      '',
    );
  L.push(
    'Compare the components before you pick one: read the "When not to use" list of each.',
    '',
  );
  return L.join('\n');
}

export function recipeMd(catalog: Catalog, id: string): string {
  const r = catalog.recipes[id];
  if (!r) throw new Error(`unknown recipe ${id}`);
  const L = [
    `# ${r.title}`,
    '',
    `> ${r.intent}`,
    '',
    `Recipe id: ${code(id)}. Get a prompt for it with ${code(`npx @caustic-ui/cli prompt ${id}`)}.`,
    '',
    '## Regions',
    '',
  ];
  for (const g of r.regions) {
    L.push(`### ${g.placement}`, '', g.purpose, '', `- Roles: ${g.roles.map(code).join(', ')}`);
    const suggested = g.suggested.filter((s) => catalog.components[s]);
    if (suggested.length)
      L.push(
        `- Usually filled by: ${suggested.map((s) => link(s, `../components/${s}.md`)).join(', ')}`,
      );
    L.push('');
  }
  if (r.notes.length) L.push('## Notes', '', ...r.notes.map((n) => `- ${n}`), '');
  L.push(
    'Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.',
    '',
  );
  return L.join('\n');
}

// ---- indexes ----

function indexTop(catalog: Catalog): string[] {
  const count = Object.keys(catalog.components).length;
  return [
    '# Caustic',
    '',
    `> ${count} React components and a token set for product screens and agent tools, imported from '@caustic-ui/react'. Styles come from Tailwind 4 and the semantic tokens of '@caustic-ui/tokens'.`,
    '',
    ...AGENT_HEADER,
    '',
  ];
}

export function llmsTxt(catalog: Catalog): string {
  const L = indexTop(catalog);
  L.push(
    '## Guide and design',
    '',
    `- ${link('Guide', 'guide.md')}: how to choose, adapt and check.`,
    `- ${link('DESIGN.md', 'DESIGN.md')}: the design language with token values, usage, do and don't.`,
    `- ${link('Tokens', 'tokens.md')}: every semantic color with its light and dark value and where to use it.`,
    `- ${link('Everything in one file', 'llms-full.txt')}: all of the files below, for an agent with a large context.`,
    '',
  );
  L.push(
    '## Commands',
    '',
    `- ${code('npx @caustic-ui/cli find "<need>"')}: route a need to fitting components. ${code('npx @caustic-ui/cli list --tree')} shows the whole set.`,
    `- ${code('npx @caustic-ui/cli show <id> --depth api')}: props, variants and events. ${code('--depth full')} adds example code.`,
    `- ${code('npx @caustic-ui/cli prompt <id|recipe>')}: a ready prompt that installs and fits a component or a screen.`,
    `- ${code('npx @caustic-ui/cli tokens [group]')}: token utilities. ${code('npx @caustic-ui/cli tokens --values')}: semantic colors with values.`,
    `- ${code('npx @caustic-ui/cli check <files>')}: check code against the tokens and the component API.`,
    `- ${code('npx @caustic-ui/cli info')}: installed versions, catalog digest and skill.`,
    'Every command takes `--json`.',
    '',
  );
  L.push('## Components by role', '');
  for (const [role, { description }] of Object.entries(catalog.roles)) {
    const members = Object.values(catalog.components).filter((c) => c.roles[0] === role);
    if (!members.length) continue;
    L.push(`### ${link(role, `roles/${role}.md`)}: ${description}`, '');
    for (const c of members) L.push(`- ${link(c.name, `components/${c.id}.md`)}: ${c.intent}`);
    L.push('');
  }
  const recipes = Object.values(catalog.recipes);
  if (recipes.length)
    L.push(
      '## Screen recipes',
      '',
      ...recipes.map((r) => `- ${link(r.title, `recipes/${r.id}.md`)}: ${r.intent}`),
      '',
    );
  return `${L.join('\n').trimEnd()}\n`;
}

/** Every file in one text: the header, the guide, the tokens, the roles, the recipes and every component. */
export function llmsFullTxt(catalog: Catalog, files: Map<string, string>): string {
  const pick = (dir: string) =>
    [...files]
      .filter(([path]) => path.startsWith(`${dir}/`))
      .toSorted(([a], [b]) => a.localeCompare(b))
      .map(([, text]) => text);
  const parts = [
    indexTop(catalog).join('\n'),
    guideMd(catalog),
    tokensMd(catalog),
    ...pick('recipes'),
    ...pick('roles'),
    ...Object.values(catalog.components)
      .toSorted((a, b) => a.id.localeCompare(b.id))
      .map((c) => componentMd(catalog, c, 1)),
  ];
  return `${parts.map((p) => p.trimEnd()).join('\n\n---\n\n')}\n`;
}

/** Every markdown file the package ships, keyed by path under dist/ (DESIGN.md is added by the build). */
export function markdownFiles(catalog: Catalog): Map<string, string> {
  const files = new Map<string, string>();
  for (const c of Object.values(catalog.components))
    files.set(`components/${c.id}.md`, componentMd(catalog, c));
  for (const role of Object.keys(catalog.roles))
    files.set(`roles/${role}.md`, roleMd(catalog, role));
  for (const id of Object.keys(catalog.recipes))
    files.set(`recipes/${id}.md`, recipeMd(catalog, id));
  files.set('guide.md', guideMd(catalog));
  files.set('tokens.md', tokensMd(catalog));
  files.set('llms.txt', llmsTxt(catalog));
  files.set('llms-full.txt', llmsFullTxt(catalog, files));
  return files;
}
