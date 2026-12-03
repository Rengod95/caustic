// `caustic`: query the Caustic component catalog and check code against it. Every command takes --json.
// Exit codes: 0 ok, 1 bad usage or unknown id (closest ids printed), 2 the catalog (or check input) could not be read.
import { cpSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import type { Catalog, CatalogComponent, Recipe } from '@caustic-ui/catalog';
import { closest, parseArgs, str, UsageError, type Parsed } from './args.ts';
import { find } from './find.ts';
import {
  catalogFile,
  collectInfo,
  grammarDomainMarkdown,
  infoLines,
  readGrammarJson,
  readGrammarMarkdown,
} from './info.ts';
import { promptCommand } from './prompt.ts';
import { planFor, planLines } from './plan.ts';
import { run } from './run.ts';
import { component, DEPTHS, showData, type Depth } from './show.ts';
import { MCP_RUN, parseClient, writeClient, type ClientResult } from './client.ts';
import {
  FontError,
  detectFontMode,
  formatFontsLines,
  parseFontMode,
  runFonts,
} from './fonts.ts';
import { valuesCommand } from './values.ts';
import {
  AUTH_COMMANDS,
  INIT_FLAGS,
  REGISTRY_COMMANDS,
  authCommand,
  initProject,
  registryCommand,
} from './registry/commands.ts';

class CatalogError extends Error {}

/** How an author spells each token group in a className. */
const TOKEN_USE: Record<string, string> = {
  color: 'bg-* text-* border-* fill-* stroke-* ring-* outline-* divide-*',
  size: 'h-* w-* size-* min-h-* min-w-* max-h-* max-w-* (named sizes; also p-*, gap-* where a size fits)',
  spacing: 'p-* m-* gap-* space-* inset-* (scale steps; 1 step = 4px)',
  radius: 'rounded-*',
  shadow: 'shadow-*',
  text: 'text-* (a type role sets size, line height, tracking and weight)',
  font: 'font-* (ui | voice | mono family; normal | medium | semibold weight)',
  motion: 'full utilities: duration-*, ease-*, animate-*',
  material: 'full utilities (glass and the agent spectrum only where a component allows them)',
};

const NEXT: readonly (readonly [string, string])[] = [
  [run('list --tree'), 'the whole component set by category and role'],
  [run('find "<need>"'), 'route a need to fitting components'],
  [run('show <id…> --depth api'), 'props, variants, events (full: + example code)'],
  [
    run('roles | recipes | tokens | grammar'),
    'the role taxonomy, screen layouts, tokens and design grammar',
  ],
  [run('prompt <id|recipe>'), 'a ready prompt that installs and fits a component or a screen'],
  [run('plan "<requirement>"'), 'a screen composition: recipe, components, install, prompts'],
  [run('info'), 'installed versions, catalog digest, tokens and skill'],
  [run('check <files…>'), 'check code against the tokens and the component API'],
];

/** Usage lines of the help text: the command to run (after the package prefix) and, when it needs one, a description. */
const USAGE: readonly (readonly [string, string?])[] = [
  ['', 'status and next commands'],
  ['list [--tree] [--role r] [--category c] [--placement p]'],
  ['find "<need>" [--role r] [--placement p] [--limit n]'],
  ['show <id…> [--depth brief|api|full]'],
  ['roles [role]'],
  ['recipes [id]'],
  [
    'tokens [group] [--values [--theme light|dark]]',
    '--values: semantic colors with light and dark values',
  ],
  [
    'grammar [domain]',
    'the design grammar (markdown, or --json for the typed schema; domain: boundary, spatial, sizing, typography, geometry, composition)',
  ],
  [
    'prompt <id|recipe> [--no-source] [--registry dir]',
    'one prompt that installs and fits a component or a screen',
  ],
  [
    'plan "<requirement>"',
    'a screen composition: recipe, components with roles, install commands, prompts',
  ],
  [
    'mcp',
    'run the local MCP server on stdio (list, find, info, prompt, tokens, grammar, check, plan)',
  ],
  [
    'fonts [cdn|local|next|system] [--dir path] [--force]',
    'configure Geist and SUIT Variable fonts (auto-detects Electron, Next.js, or web)',
  ],
  ['info', 'installed versions, catalog digest, tokens and skill'],
  [
    'docs <guide|tokens|design|llms|llms-full>',
    'a bundled doc as plain text (the same text the Caustic block points to)',
  ],
  ['check <files…> [--rules a,b] [--github] [--advisory] [--list-rules]'],
  [
    'init [--dir path] [--force] [--no-skill] [--target dir] [--alias a] [--css file] [--registry url] [--fonts cdn|local|next|system]',
    'install the caustic skill (default .claude/skills/caustic) and write caustic.json',
  ],
  [
    'init --client claude|agents|cursor [--dry-run]',
    'write (or refresh) the Caustic block in CLAUDE.md, AGENTS.md or .cursor/rules/caustic.mdc; only the text between the caustic markers is ever replaced; --dry-run prints the diff. claude and cursor also set mcpServers.caustic in .mcp.json or .cursor/mcp.json; other servers stay',
  ],
  [
    'login <license-key> [--registry url]',
    'save a Caustic Pro license key (~/.caustic/auth.json) for authenticated pro/* installs',
  ],
  ['logout', 'remove saved Caustic Pro credentials'],
  [
    'add <id…> [--force] [--install] [--registry location]',
    'copy components (and what they use) from the registry into the app; prefix pro/<id> for Caustic Pro blocks',
  ],
  ['diff [id…]', "show how the app's copies differ from the registry"],
  [
    'update [id…] [--force] [--dry-run] [--install]',
    'bring copies up to date; files you edited are not overwritten without --force',
  ],
];

const HELP = [
  'caustic: the Caustic component catalog for agents',
  '',
  'usage',
  ...USAGE.flatMap(([cmd, what]) => {
    const usage = `  ${run(cmd).trimEnd()}`;
    return what ? [usage, `      ${what}`] : [usage];
  }),
  '',
  'Every command takes --json. A role filter also takes a family (--role choice).',
  'find never drops a component for its role; --role and --placement only raise matching ones.',
  'exit: 0 ok, 1 bad usage or unknown id, 2 catalog or input unreadable',
].join('\n');

// ---- catalog ----

/** The two fields every command reads first. The rest of catalog.json is the generated file, taken as written. */
function isCatalog(v: unknown): v is Catalog {
  return (
    typeof v === 'object' &&
    v !== null &&
    'components' in v &&
    'roles' in v &&
    Boolean(v.components) &&
    Boolean(v.roles)
  );
}

function loadCatalog(): Catalog {
  let path = process.env.CAUSTIC_CATALOG;
  try {
    path ??= createRequire(import.meta.url).resolve('@caustic-ui/catalog/catalog.json');
    const catalog: unknown = JSON.parse(readFileSync(path, 'utf8'));
    if (!isCatalog(catalog)) throw new Error('not a Caustic catalog');
    return catalog;
  } catch (e) {
    throw new CatalogError(
      `catalog unreadable${path ? ` (${path})` : ''}: ${e instanceof Error ? e.message : String(e)}. In the Caustic repo run \`pnpm catalog\`; otherwise reinstall @caustic-ui/cli.`,
    );
  }
}

// ---- helpers ----

const out = (lines: string[]) => process.stdout.write(`${lines.join('\n')}\n`);
const json = (v: unknown) => process.stdout.write(`${JSON.stringify(v, null, 2)}\n`);
const pad = (s: string, n: number) => s.padEnd(n);
const width = (xs: string[]) => Math.max(0, ...xs.map((x) => x.length));
const valueList = (values: string[], dflt?: unknown) =>
  values.map((v) => (v === dflt ? `${v}*` : v)).join(' | ');
const fmtDefault = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v));
/** Orders `Object.entries` pairs by key in code-unit order, the order `Array#sort()` gives strings. */
const byKey = ([a]: [string, unknown], [b]: [string, unknown]): number =>
  a < b ? -1 : a > b ? 1 : 0;

/** Exact role, or a family prefix ("choice" → choice.*). */
function roleFilter(catalog: Catalog, role: string): (r: string) => boolean {
  const roles = Object.keys(catalog.roles);
  if (roles.includes(role)) return (r) => r === role;
  if (roles.some((r) => r.startsWith(`${role}.`))) return (r) => r.startsWith(`${role}.`);
  const families = [...new Set(roles.map((r) => r.split('.')[0] ?? r))];
  throw new UsageError(`unknown role "${role}"`, closest(role, [...families, ...roles]));
}

function oneOf(kind: string, value: string, allowed: string[]): string {
  if (allowed.includes(value)) return value;
  throw new UsageError(`unknown ${kind} "${value}"`, closest(value, allowed));
}

const roleTag = (c: { roles: readonly string[]; alsoFits: readonly string[] }) =>
  c.roles.join(', ') + (c.alsoFits.length ? ` (+${c.alsoFits.join(', ')})` : '');

// ---- commands ----

function status(catalog: Catalog, asJson: boolean) {
  const comps = Object.values(catalog.components);
  const data = {
    version: catalog.version,
    generatedFrom: catalog.generatedFrom,
    components: comps.length,
    categories: [...new Set(comps.map((c) => c.category))].toSorted(),
    roles: Object.keys(catalog.roles).length,
    recipes: Object.keys(catalog.recipes).length,
    tokens: Object.fromEntries(
      Object.entries(catalog.tokens).map(([g, names]) => [g, names.length]),
    ),
    next: NEXT.map(([command, what]) => ({ command, what })),
  };
  if (asJson) return json(data);
  const w = width(NEXT.map((n) => n[0]));
  return out([
    `Caustic catalog ${data.version}, ${data.components} components, ${data.roles} roles, ${data.recipes} recipes, ${data.categories.length} categories`,
    `import { … } from '@caustic-ui/react'   (${data.generatedFrom})`,
    '',
    'next:',
    ...NEXT.map(([cmd, what]) => `  ${pad(cmd, w)}  ${what}`),
  ]);
}

function list(catalog: Catalog, p: Parsed, asJson: boolean) {
  let comps = Object.values(catalog.components);
  const categories = [...new Set(comps.map((c) => c.category))].toSorted();
  const categoryArg = str(p.flags.category);
  const category = categoryArg && oneOf('category', categoryArg, categories);
  const placementArg = str(p.flags.placement);
  const placement =
    placementArg && oneOf('placement', placementArg, Object.keys(catalog.placements));
  const roleArg = str(p.flags.role);
  const roleOk = roleArg ? roleFilter(catalog, roleArg) : undefined;
  if (category) comps = comps.filter((c) => c.category === category);
  if (placement) comps = comps.filter((c) => c.placement.some((where) => where === placement));
  // A role filter keeps primary members first, then the ones that also fit (marked ~).
  const also = new Set<string>();
  if (roleOk) {
    const primary = comps.filter((c) => c.roles.some(roleOk));
    const soft = comps.filter((c) => !c.roles.some(roleOk) && c.alsoFits.some(roleOk));
    soft.forEach((c) => also.add(c.id));
    comps = [...primary, ...soft];
  }
  const filters = [
    category && `category ${category}`,
    roleArg && `role ${roleArg}`,
    placement && `placement ${placement}`,
  ]
    .filter(Boolean)
    .join(', ');

  if (p.flags.tree) {
    const tree: Record<string, Record<string, string[]>> = {};
    for (const c of comps) {
      const role = (roleOk && c.roles.find(roleOk)) || c.roles[0] || '-';
      ((tree[c.category] ??= {})[role] ??= []).push(c.id);
    }
    if (asJson) return json({ filters: filters || null, count: comps.length, tree });
    const lines = [
      `${comps.length} components${filters ? ` (${filters})` : ''}, by category → role`,
    ];
    for (const [cat, roles] of Object.entries(tree).toSorted(byKey)) {
      lines.push('', `${cat} (${Object.values(roles).flat().length})`);
      for (const [role, ids] of Object.entries(roles).toSorted(byKey)) {
        lines.push(`  ${role}`);
        for (const id of ids) {
          const c = catalog.components[id];
          if (!c) throw new Error(`the tree lists "${id}", which is not in the catalog`);
          lines.push(`    ${also.has(id) ? '~' : '-'} ${c.id} (${c.name}): ${c.intent}`);
        }
      }
    }
    lines.push('', `next: ${run('show <id> --depth api')}; ${run('find "<need>"')}`);
    return out(lines);
  }

  if (!roleOk) comps.sort((a, b) => a.id.localeCompare(b.id));
  if (asJson)
    return json({
      filters: filters || null,
      count: comps.length,
      components: comps.map((c) => ({
        id: c.id,
        name: c.name,
        category: c.category,
        roles: c.roles,
        alsoFits: c.alsoFits,
        placement: c.placement,
        intent: c.intent,
        ...(also.has(c.id) ? { match: 'alsoFits' } : {}),
      })),
    });
  const wId = width(comps.map((c) => c.id));
  const wName = width(comps.map((c) => c.name));
  const wRole = width(comps.map((c) => c.roles.join(',')));
  return out([
    `${comps.length} components${filters ? ` (${filters})` : ''}${also.size ? '; ~ = also fits the role' : ''}`,
    ...comps.map(
      (c) =>
        `${also.has(c.id) ? '~' : ' '} ${pad(c.id, wId)}  ${pad(c.name, wName)}  ${pad(c.roles.join(','), wRole)}  ${c.intent}`,
    ),
    `next: ${run('show <id> --depth api')}; ${run('list --tree')}`,
  ]);
}

function findCmd(catalog: Catalog, p: Parsed, asJson: boolean) {
  const query = p.positionals.join(' ').trim();
  if (!query)
    throw new UsageError(`find needs a need in words: ${run('find "pick one of a few modes"')}`);
  const roleArg = str(p.flags.role);
  if (roleArg) roleFilter(catalog, roleArg);
  const placementArg = str(p.flags.placement);
  const placement =
    placementArg && oneOf('placement', placementArg, Object.keys(catalog.placements));
  const limitArg = str(p.flags.limit);
  const limit = limitArg ? Number(limitArg) : 8;
  if (!Number.isInteger(limit) || limit < 1)
    throw new UsageError(`--limit must be a positive integer, got "${limitArg}"`);
  const r = find(catalog, query, {
    ...(roleArg ? { role: roleArg } : {}),
    ...(placement ? { placement } : {}),
    limit,
  });
  if (asJson) return json(r);
  const lines = [
    `find "${query}"${r.roles.length ? `, roles: ${r.roles.map((x) => x.role).join(', ')}` : ''}`,
  ];
  if (!r.results.length) {
    lines.push(
      `no match. Try other words, \`${run('roles')}\` for the taxonomy, or \`${run('list --tree')}\`.`,
    );
    return out(lines);
  }
  const wId = width(r.results.map((x) => x.id));
  r.results.forEach((x, i) =>
    lines.push(
      `${String(i + 1).padStart(2)}. ${pad(x.id, wId)}  ${x.name}, ${roleTag(x)}`,
      `      ${x.intent}`,
    ),
  );
  if (r.alsoConsider.length) {
    lines.push('also consider:');
    for (const a of r.alsoConsider) lines.push(`  - ${a.id}: ${a.when} (from ${a.from})`);
  }
  lines.push(
    `next: ${run(
      `show ${r.results
        .slice(0, 2)
        .map((x) => x.id)
        .join(' ')} --depth api`,
    )}`,
  );
  return out(lines);
}

/** The bundled docs, next to catalog.json in @caustic-ui/catalog. Keys are the names `caustic docs` takes. */
const DOC_FILES: Record<string, string> = {
  guide: 'guide.md',
  tokens: 'tokens.md',
  design: 'DESIGN.md',
  llms: 'llms.txt',
  'llms-full': 'llms-full.txt',
};

function docs(p: Parsed, asJson: boolean) {
  const names = Object.keys(DOC_FILES);
  const name = p.positionals[0];
  if (!name) throw new UsageError(`docs needs a name: caustic docs <${names.join('|')}>`, names);
  const file = DOC_FILES[name];
  if (!file)
    throw new UsageError(
      `unknown doc "${name}"; use one of ${names.join(', ')}`,
      closest(name, names),
    );
  const catalogJson = catalogFile();
  const path = catalogJson ? join(dirname(catalogJson), file) : undefined;
  if (!path || !existsSync(path))
    throw new CatalogError(
      `${file} is missing from the installed @caustic-ui/catalog; reinstall @caustic-ui/cli`,
    );
  const text = readFileSync(path, 'utf8');
  if (asJson) json({ name, file, text });
  else process.stdout.write(text);
}

function grammarCmd(p: Parsed, asJson: boolean): void {
  let grammar;
  try {
    grammar = readGrammarJson();
  } catch (e) {
    throw new CatalogError(e instanceof Error ? e.message : String(e));
  }
  const arg = p.positionals[0];
  if (!arg) {
    if (asJson) {
      json(grammar);
      return;
    }
    let md: string;
    try {
      md = readGrammarMarkdown();
    } catch (e) {
      throw new CatalogError(e instanceof Error ? e.message : String(e));
    }
    process.stdout.write(md);
    return;
  }
  const domain = oneOf('grammar domain', arg, Object.keys(grammar.domains));
  const section = grammar.domains[domain];
  if (!section) throw new CatalogError(`grammar domain "${domain}" is missing`);
  if (asJson) {
    json(section);
    return;
  }
  let md: string;
  try {
    md = readGrammarMarkdown();
  } catch (e) {
    throw new CatalogError(e instanceof Error ? e.message : String(e));
  }
  const title = typeof section.title === 'string' ? section.title : domain;
  process.stdout.write(grammarDomainMarkdown(md, title));
}

function showText(c: CatalogComponent, depth: Depth): string[] {
  const lines = [
    `${c.name} (${c.id}), ${c.category}`,
    c.intent,
    `roles: ${c.roles.join(', ')}${c.alsoFits.length ? `, also fits: ${c.alsoFits.join(', ')}` : ''}`,
    `placement: ${c.placement.join(', ')}`,
    c.import,
  ];
  const parts = c.parts.filter((p) => p.slot);
  const extra = c.parts.filter((p) => !p.slot);
  if (parts.length)
    lines.push(
      `parts: ${parts.map((p) => `${p.name}${p.parent ? ` (in ${p.parent})` : ''}`).join(', ')}`,
    );
  if (extra.length) lines.push(`also exported: ${extra.map((p) => p.name).join(', ')}`);
  if (depth === 'brief') return lines;

  const full = depth === 'full';
  const variantKeys = new Set([
    ...Object.entries(c.variants)
      .filter(([, v]) => v.owner === 'root')
      .map(([k]) => k),
    ...(c.sizes ? ['size'] : []),
  ]);
  if (Object.keys(c.variants).length || c.sizes) {
    lines.push('variants (* = default):');
    for (const [k, v] of Object.entries(c.variants)) {
      lines.push(
        `  ${k}: ${valueList(v.values, v.default)}${v.owner !== 'root' ? `  (on ${v.owner})` : ''}`,
      );
      if (full && v.description) lines.push(`      ${v.description}`);
    }
    if (c.sizes) lines.push(`  size: ${valueList(c.sizes.values, c.sizes.default)}`);
  }
  const props = Object.entries(c.props).filter(([k]) => !variantKeys.has(k));
  if (props.length || c.exportProps?.[c.name]) {
    lines.push('props:');
    for (const [k, v] of props) {
      const type = v.values ? valueList(v.values, v.default) : v.type;
      const dflt = v.default !== undefined && !v.values ? ` = ${fmtDefault(v.default)}` : '';
      const deprecated = v.deprecated || /^deprecated/i.test(v.description) ? '  (deprecated)' : '';
      lines.push(`  ${k}${v.required ? '' : '?'}: ${type}${dflt}${deprecated}`);
      if (full && v.description && !deprecated) lines.push(`      ${v.description}`);
    }
  }
  // Props the code accepts beyond the documented ones, and each part's own props.
  const rootExtra = Object.keys(c.exportProps?.[c.name] ?? {}).filter(
    (k) => !c.props[k] && !variantKeys.has(k) && !c.events[k],
  );
  if (rootExtra.length) lines.push(`  also accepts: ${rootExtra.join(', ')}`);
  const partProps = c.parts
    .map((p) => [p.name, Object.entries(c.exportProps?.[p.name] ?? {})] as const)
    .filter(([, ps]) => ps.length);
  if (partProps.length) {
    lines.push('part props:');
    for (const [name, ps] of partProps) {
      lines.push(
        `  ${name}: ${ps.map(([k, v]) => (v.values && v.values.length <= 6 ? `${k}(${v.values.join('|')})` : k) + (v.deprecated ? '†' : '')).join(', ')}`,
      );
    }
  }
  const events = Object.entries(c.events);
  if (events.length) {
    lines.push('events:');
    for (const [k, e] of events)
      lines.push(`  ${k}(${e.payload})${e.owner !== 'root' ? ` [on ${e.owner}]` : ''}: ${e.when}`);
  }
  if (c.a11y.labelRequired)
    lines.push('a11y: needs an accessible name (aria-label, aria-labelledby or label)');
  const flags = [
    c.flags.floating && 'floating (may use glass)',
    c.flags.agent && 'agent (may use the spectrum)',
    c.flags.field && 'field (owns its focus)',
  ].filter(Boolean);
  if (flags.length) lines.push(`flags: ${flags.join(', ')}`);
  if (!full) return lines;

  const keys = Object.entries(c.keyboard);
  if (keys.length) lines.push('keyboard:', ...keys.map(([k, v]) => `  ${k}: ${v}`));
  if (c.a11y.notes.length) lines.push('a11y notes:', ...c.a11y.notes.map((n) => `  - ${n}`));
  if (parts.length)
    lines.push(
      'anatomy:',
      ...parts.map(
        (p) => `  ${p.name} [${p.slot}${p.required ? '' : ', optional'}]: ${p.description}`,
      ),
    );
  const links = [
    c.uses.length ? `uses: ${c.uses.join(', ')}` : '',
    c.usedBy.length ? `used by: ${c.usedBy.join(', ')}` : '',
  ].filter(Boolean);
  if (links.length) lines.push(links.join(', '));
  if (c.pairs.length) lines.push(`pairs with: ${c.pairs.join(', ')}`);
  if (c.consider.length)
    lines.push('also consider:', ...c.consider.map((k) => `  - ${k.id}: ${k.when}`));
  if (c.guidance.length) lines.push('guidance:', ...c.guidance.map((g) => `  - ${g}`));
  if (c.detail)
    lines.push(
      'detail:',
      ...c.detail
        .trim()
        .split('\n')
        .map((l) => `  ${l}`),
    );
  if (c.examples.length) {
    lines.push('examples:');
    for (const ex of c.examples) {
      lines.push(`  ${ex.id}: ${ex.title}`);
      if (ex.code) lines.push('```tsx', ex.code, '```');
    }
  }
  return lines;
}

function show(catalog: Catalog, p: Parsed, asJson: boolean) {
  if (!p.positionals.length)
    throw new UsageError(`show needs at least one id: ${run('show button tabs --depth api')}`);
  const depthArg = str(p.flags.depth) ?? 'brief';
  const depth = DEPTHS.find((d): d is Depth => d === depthArg);
  if (!depth)
    throw new UsageError(
      `--depth must be brief, api or full, got "${depthArg}"`,
      closest(depthArg, DEPTHS),
    );
  const comps = p.positionals.map((id) => component(catalog, id));
  const [first] = comps;
  if (asJson)
    return json(
      comps.length === 1 && first ? showData(first, depth) : comps.map((c) => showData(c, depth)),
    );
  const blocks = comps.map((c) => showText(c, depth).join('\n'));
  const next =
    depth === 'brief'
      ? `next: ${run(`show ${comps.map((c) => c.id).join(' ')} --depth api`)}`
      : depth === 'api'
        ? `next: --depth full for example code, guidance and alternatives`
        : `next: ${run('check <file>')} after writing the code`;
  return out([blocks.join('\n\n---\n\n'), next]);
}

function rolesCmd(catalog: Catalog, p: Parsed, asJson: boolean) {
  const comps = Object.values(catalog.components);
  const arg = p.positionals[0];
  if (!arg) {
    const data = Object.entries(catalog.roles).map(([role, r]) => ({
      role,
      description: r.description,
      components: r.components,
      alsoFits: comps.filter((c) => c.alsoFits.some((x) => x === role)).map((c) => c.id),
    }));
    if (asJson) return json(data);
    const w = width(data.map((d) => d.role));
    return out([
      `${data.length} roles (a role is the job on screen, not the ARIA role); members are primary`,
      ...data.map(
        (d) => `${pad(d.role, w)}  ${d.description}  →  ${d.components.join(', ') || '-'}`,
      ),
      `next: ${run('roles <role>')}; ${run('list --role <role>')}`,
    ]);
  }
  const ok = roleFilter(catalog, arg);
  const picked = Object.entries(catalog.roles).filter(([r]) => ok(r));
  const data = picked.map(([role, r]) => ({
    role,
    description: r.description,
    components: r.components.map((id) => ({
      id,
      name: catalog.components[id]?.name ?? id,
      intent: catalog.components[id]?.intent ?? '',
    })),
    alsoFits: comps
      .filter((c) => c.alsoFits.some((x) => x === role))
      .map((c) => ({ id: c.id, name: c.name, intent: c.intent })),
    recipes: Object.values(catalog.recipes)
      .filter((rc) => rc.regions.some((g) => g.roles.some((x) => x === role)))
      .map((rc) => rc.id),
  }));
  if (asJson) return json(picked.length === 1 ? data[0] : data);
  const lines: string[] = [];
  for (const d of data) {
    lines.push(`${d.role}: ${d.description}`);
    for (const c of d.components) lines.push(`  - ${c.id} (${c.name}): ${c.intent}`);
    if (d.alsoFits.length)
      lines.push('  also fits:', ...d.alsoFits.map((c) => `  ~ ${c.id} (${c.name}): ${c.intent}`));
    if (d.recipes.length) lines.push(`  in recipes: ${d.recipes.join(', ')}`);
    lines.push('');
  }
  lines.push(`next: ${run('show <id> --depth api')}`);
  return out(lines);
}

function recipeText(r: Omit<Recipe, 'reference'>): string[] {
  const lines = [`${r.title} (${r.id})`, r.intent];
  for (const g of r.regions) {
    lines.push(
      `  ${g.placement}: ${g.purpose}`,
      `      roles: ${g.roles.join(', ')}${g.suggested.length ? `, suggested: ${g.suggested.join(', ')}` : ''}`,
    );
  }
  if (r.notes.length) lines.push('  notes:', ...r.notes.map((n) => `  - ${n}`));
  return lines;
}

function recipesCmd(catalog: Catalog, p: Parsed, asJson: boolean) {
  const recipes = Object.values(catalog.recipes);
  const arg = p.positionals[0];
  if (!arg) {
    if (asJson) return json(recipes.map((r) => ({ id: r.id, title: r.title, intent: r.intent })));
    if (!recipes.length) return out(['no recipes in this catalog yet']);
    const w = width(recipes.map((r) => r.id));
    return out([
      `${recipes.length} recipes (screen layouts by region)`,
      ...recipes.map((r) => `${pad(r.id, w)}  ${r.title}: ${r.intent}`),
      `next: ${run('recipes <id>')}`,
    ]);
  }
  const r = catalog.recipes[arg];
  if (!r)
    throw new UsageError(`unknown recipe "${arg}"`, closest(arg, Object.keys(catalog.recipes)));
  if (asJson) return json(r);
  return out([
    ...recipeText(r),
    `next: ${run(`show ${[...new Set(r.regions.flatMap((g) => g.suggested))].slice(0, 4).join(' ') || '<id>'}`)}`,
  ]);
}

function tokensCmd(catalog: Catalog, p: Parsed, asJson: boolean) {
  const arg = p.positionals[0];
  if (!arg) {
    if (asJson)
      return json(
        Object.fromEntries(
          Object.entries(catalog.tokens).map(([g, names]) => [
            g,
            { use: TOKEN_USE[g] ?? '', count: names.length, names },
          ]),
        ),
      );
    const w = width(Object.keys(catalog.tokens));
    return out([
      'token groups (the theme resets every Tailwind namespace: only these names compile)',
      ...Object.entries(catalog.tokens).map(
        ([g, names]) =>
          `${pad(g, w)}  ${String(names.length).padStart(3)}  ${TOKEN_USE[g] ?? ''}\n${' '.repeat(w + 7)}e.g. ${names.slice(0, 6).join(' ')}`,
      ),
      'no literal colours or lengths (hairlines 0.5px–2px and var(--cs-*) are fine), no dark: variant, no /alpha modifiers',
      `next: ${run('tokens <group>')}`,
    ]);
  }
  const group = oneOf('token group', arg, Object.keys(catalog.tokens));
  const names = catalog.tokens[group];
  if (!names) throw new Error(`token group "${group}" is listed in the catalog but has no names`);
  if (asJson) return json({ group, use: TOKEN_USE[group] ?? '', names });
  const lines = [`${group} (${names.length}): ${TOKEN_USE[group] ?? ''}`, names.join('  ')];
  if (group === 'font')
    lines.push(
      `next: ${run('fonts')}   (configure Geist and SUIT Variable for web, Next.js, Electron/offline, or system)`,
    );
  return out(lines);
}

async function checkCmd(catalog: Catalog, p: Parsed, asJson: boolean): Promise<number> {
  const rules = str(p.flags.rules)
    ?.split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!p.positionals.length && !p.flags['list-rules'])
    throw new UsageError(`check needs files: ${run('check src/App.tsx')}`);
  const { check } = await import('./check/index.ts');
  return check(
    p.positionals,
    {
      ...(rules ? { rules } : {}),
      json: asJson,
      github: Boolean(p.flags.github),
      advisory: Boolean(p.flags.advisory),
      listRules: Boolean(p.flags['list-rules']),
      cwd: process.cwd(),
    },
    catalog,
  );
}

// ---- dispatch ----

// ---- init: copy the skill into the consumer project ----

/** The skill ships inside the package (skills/, copied at prepack); in the repo it is the root skills/ folder. */
function skillSource(): string {
  for (let dir = dirname(fileURLToPath(import.meta.url)); ; dir = dirname(dir)) {
    const candidate = join(dir, 'skills/caustic');
    if (existsSync(join(candidate, 'SKILL.md'))) return candidate;
    if (dirname(dir) === dir)
      throw new CatalogError('the caustic skill is missing from this install');
  }
}

/** One status line per file a client write touched: the instruction file and, for claude and cursor, the MCP config. */
function clientFileLines(r: ClientResult): string[] {
  return [r, ...(r.mcp ? [r.mcp] : [])].map(
    (f) => `${f.changed ? (f.created ? 'created' : 'updated') : 'already up to date:'} ${f.file}`,
  );
}

async function init(p: Parsed, asJson: boolean) {
  const clientArg = str(p.flags.client);
  const client = clientArg ? parseClient(clientArg) : undefined;
  const fontsArg = str(p.flags.fonts);
  const fontMode = fontsArg ? parseFontMode(fontsArg) : undefined;
  if (p.flags['dry-run'] && !client)
    throw new UsageError(`--dry-run needs --client: ${run('init --client claude --dry-run')}`);
  const cwd = resolve(str(p.flags.cwd) ?? '.');
  if (client && p.flags['dry-run']) {
    const r = writeClient(cwd, client, { dryRun: true });
    if (asJson) return json({ dryRun: true, ...r });
    const files = [r, ...(r.mcp ? [r.mcp] : [])];
    return out(
      files.flatMap((f) => {
        const head = f.changed
          ? `would ${f.created ? 'create' : 'update'} ${f.file}:`
          : `${f.file} is already up to date`;
        return f.diff ? [head, f.diff] : [head];
      }),
    );
  }
  // Check the client files before anything is written. A damaged file (bad JSON, broken markers) then leaves the project
  // untouched: no skill, no caustic.json, no instruction file.
  if (client) writeClient(cwd, client, { dryRun: true });
  // With --client, an existing caustic.json (and skill) is kept so the command can be run again to refresh the block.
  if (client && existsSync(join(cwd, 'caustic.json')) && !p.flags.force) {
    const r = writeClient(cwd, client);
    const fontResult = fontMode
      ? await runFonts({ mode: fontMode, cwd, force: Boolean(p.flags.force) })
      : undefined;
    if (asJson)
      return json({
        kept: ['caustic.json'],
        ...r,
        ...(fontResult ? { fonts: fontResult } : {}),
      });
    return out([
      ...clientFileLines(r),
      'caustic.json already exists and was kept (pass --force to rewrite it)',
      ...(fontResult ? formatFontsLines(fontResult) : []),
    ]);
  }
  const target = resolve(str(p.flags.dir) ?? '.claude/skills/caustic');
  const skill = !p.flags['no-skill'];
  if (skill) {
    if (existsSync(target) && !p.flags.force)
      throw new UsageError(
        `${relative('.', target) || '.'} already exists; pass --force to replace it (or --no-skill to write only caustic.json)`,
      );
    cpSync(skillSource(), target, { recursive: true, force: true });
  }
  const project = await initProject(p, cwd);
  const { dir, alias, css, registry } = project.config;
  const written = client ? writeClient(cwd, client) : undefined;
  const fontResult = fontMode
    ? await runFonts({ mode: fontMode, cwd, force: Boolean(p.flags.force) })
    : undefined;
  const recommended = fontMode ? undefined : detectFontMode(cwd);
  if (asJson)
    return json({
      installed: skill ? target : undefined,
      file: project.path,
      config: project.config,
      ...(written ? { client: written } : {}),
      ...(fontResult
        ? { fonts: fontResult }
        : recommended
          ? {
              recommendedFonts: {
                mode: recommended.mode,
                reason: recommended.reason,
                command: run(`fonts ${recommended.mode}`),
              },
            }
          : {}),
    });
  return out([
    ...(written ? clientFileLines(written) : []),
    ...(skill ? [`installed the caustic skill in ${relative('.', target)}`] : []),
    `wrote caustic.json (folder ${dir}, ${alias ? `alias ${alias}` : 'relative imports'}, css ${css}, registry ${registry})`,
    ...(fontResult
      ? formatFontsLines(fontResult)
      : recommended
        ? [
            `fonts: ${recommended.mode} recommended (${recommended.reason}) — run \`${run(`fonts ${recommended.mode}`)}\``,
          ]
        : []),
    `next: ${run('add <id…>')}   (copy components into the app)   or   ${run('').trimEnd()}   (status and the commands to run)`,
  ]);
}

type StartMcp = (catalog: Catalog, cwd: string) => Promise<void>;

/** `caustic mcp` serves on stdio. The MCP SDK is an optional peer of @caustic-ui/cli, so when it is missing the command says
 *  how to run it and exits 2; any other failure to load the server is rethrown. */
async function mcpCommand(catalog: Catalog): Promise<number> {
  let startMcp: StartMcp;
  try {
    ({ startMcp } = await import('./mcp.ts'));
  } catch (e) {
    if (!(e instanceof Error && e.message.includes('@modelcontextprotocol/sdk'))) throw e;
    console.error(
      `${run('mcp')} needs @modelcontextprotocol/sdk, which is not installed. Run it with: ${MCP_RUN}`,
    );
    return 2;
  }
  await startMcp(catalog, process.cwd());
  return 0;
}

const COMMANDS: Record<string, { bools: string[]; values: string[] }> = {
  list: { bools: ['tree'], values: ['role', 'category', 'placement'] },
  find: { bools: [], values: ['role', 'placement', 'limit'] },
  show: { bools: [], values: ['depth'] },
  roles: { bools: [], values: [] },
  recipes: { bools: [], values: [] },
  tokens: { bools: ['values'], values: ['theme'] },
  grammar: { bools: [], values: [] },
  prompt: { bools: ['no-source'], values: ['registry'] },
  plan: { bools: [], values: [] },
  mcp: { bools: [], values: [] },
  fonts: { bools: ['force'], values: ['dir', 'cwd'] },
  docs: { bools: [], values: [] },
  info: { bools: [], values: [] },
  check: { bools: ['github', 'advisory', 'list-rules'], values: ['rules'] },
  init: {
    bools: ['force', 'dry-run', ...INIT_FLAGS.bools],
    values: ['dir', 'client', 'fonts', ...INIT_FLAGS.values],
  },
  login: { bools: [...AUTH_COMMANDS.login.bools], values: [...AUTH_COMMANDS.login.values] },
  logout: { bools: [...AUTH_COMMANDS.logout.bools], values: [...AUTH_COMMANDS.logout.values] },
  add: { bools: [...REGISTRY_COMMANDS.add.bools], values: [...REGISTRY_COMMANDS.add.values] },
  diff: { bools: [...REGISTRY_COMMANDS.diff.bools], values: [...REGISTRY_COMMANDS.diff.values] },
  update: {
    bools: [...REGISTRY_COMMANDS.update.bools],
    values: [...REGISTRY_COMMANDS.update.values],
  },
  help: { bools: [], values: [] },
};

export async function main(argv: string[]): Promise<number> {
  const first = argv[0];
  const isCommand = first !== undefined && !first.startsWith('-');
  const name = isCommand ? first : '';
  const spec = name ? COMMANDS[name] : { bools: [], values: [] };
  let asJson = argv.includes('--json');
  try {
    if (!spec)
      throw new UsageError(`unknown command "${name}"`, closest(name, Object.keys(COMMANDS)));
    const p = parseArgs(
      isCommand ? argv.slice(1) : argv,
      ['json', 'help', ...spec.bools],
      spec.values,
    );
    asJson = Boolean(p.flags.json);
    if (p.flags.help || name === 'help') {
      out([HELP]);
      return 0;
    }
    if (name === 'init') {
      await init(p, asJson);
      return 0;
    }
    if (name === 'fonts') {
      if (p.positionals.length > 1)
        throw new UsageError(`unexpected "${p.positionals[1]}"`, ['cdn', 'local', 'next', 'system']);
      const modeArg = p.positionals[0];
      const mode = modeArg ? parseFontMode(modeArg) : undefined;
      const result = await runFonts({
        mode,
        cwd: resolve(str(p.flags.cwd) ?? '.'),
        dir: str(p.flags.dir),
        force: Boolean(p.flags.force),
      });
      if (asJson) json(result);
      else out(formatFontsLines(result));
      return 0;
    }
    if (name === 'login' || name === 'logout') return authCommand(name, p);
    if (name === 'add' || name === 'diff' || name === 'update')
      return await registryCommand(name, p);
    if (name === 'docs') {
      docs(p, asJson);
      return 0;
    }
    if (name === 'grammar') {
      grammarCmd(p, asJson);
      return 0;
    }
    const catalog = loadCatalog();
    switch (name) {
      case '':
        if (p.positionals.length) throw new UsageError(`unexpected "${p.positionals[0]}"`);
        status(catalog, asJson);
        return 0;
      case 'list':
        list(catalog, p, asJson);
        return 0;
      case 'find':
        findCmd(catalog, p, asJson);
        return 0;
      case 'show':
        show(catalog, p, asJson);
        return 0;
      case 'roles':
        rolesCmd(catalog, p, asJson);
        return 0;
      case 'recipes':
        recipesCmd(catalog, p, asJson);
        return 0;
      case 'tokens':
        if (p.flags.values) valuesCommand(catalog, p, asJson);
        else tokensCmd(catalog, p, asJson);
        return 0;
      case 'prompt':
        promptCommand(catalog, p, asJson);
        return 0;
      case 'mcp':
        return await mcpCommand(catalog);
      case 'plan': {
        const plan = planFor(catalog, p.positionals.join(' '));
        if (asJson) json(plan);
        else out(planLines(plan));
        return 0;
      }
      case 'info': {
        const info = collectInfo(catalog, catalogFile(), process.cwd());
        if (asJson) json(info);
        else out(infoLines(info));
        return 0;
      }
      case 'check':
        return await checkCmd(catalog, p, asJson);
    }
    return 0;
  } catch (e) {
    if (e instanceof UsageError) {
      if (asJson) json({ error: e.message, suggestions: e.suggestions });
      else
        console.error(
          `caustic: ${e.message}${e.suggestions.length ? `\n  closest: ${e.suggestions.join(', ')}` : ''}\n  see: ${run('help')}`,
        );
      return 1;
    }
    if (e instanceof CatalogError || e instanceof FontError) {
      if (asJson) json({ error: e.message });
      else console.error(`caustic: ${e.message}`);
      return 2;
    }
    throw e;
  }
}
