// DESIGN.md: the design language as one file in the Google Labs DESIGN.md format (YAML tokens, then prose sections in a
// fixed order). Every value is read from the token source (packages/tokens dist) and the catalog's semantic tokens; the
// prose states rules and refers to values by name, so nothing is copied by hand.
import type { Catalog } from './schema.ts';

/** The part of dist/tokens.mjs this file reads. */
export type TokensSource = {
  meta: { name: string; version: string };
  font: Record<string, string>;
  type: Record<
    string,
    [family: string, size: number, lineHeight: number, weight: number, tracking: number]
  >;
  radius: Record<string, number>;
  spaceSemantic: Record<string, number>;
  size: { control: Record<string, number>; icon: Record<string, number> };
  elevation: { light: Record<string, string>; dark: Record<string, string> };
  motion: {
    duration: Record<string, number>;
    easing: Record<string, string>;
    scale: Record<string, number>;
    shift: { enter: number };
    stagger: { step: number; max: number };
  };
  z: Record<string, number>;
  contrastRules: [string, string, number, ...unknown[]][];
};

type Tree = { [key: string]: string | number | Tree };

const px = (n: number) => `${n}px`;
const family = (stack: string | undefined) =>
  (stack ?? '').split(',')[0]?.trim().replace(/^"|"$/g, '') ?? '';

// ---- YAML (the subset the format needs) ----

const plainKey = /^[A-Za-z_][A-Za-z0-9_-]*$/;
const key = (k: string) => (plainKey.test(k) ? k : JSON.stringify(k));
const scalar = (v: string | number) => (typeof v === 'number' ? String(v) : JSON.stringify(v));

function yaml(tree: Tree, indent = 0): string[] {
  const pad = '  '.repeat(indent);
  const out: string[] = [];
  for (const [k, v] of Object.entries(tree)) {
    if (typeof v === 'object') out.push(`${pad}${key(k)}:`, ...yaml(v, indent + 1));
    else out.push(`${pad}${key(k)}: ${scalar(v)}`);
  }
  return out;
}

/** Leaf paths of a tree, dot separated, with their values. */
function leaves(tree: Tree, prefix = ''): [string, string | number][] {
  const out: [string, string | number][] = [];
  for (const [k, v] of Object.entries(tree)) {
    if (typeof v === 'object') out.push(...leaves(v, `${prefix}${k}.`));
    else out.push([`${prefix}${k}`, v]);
  }
  return out;
}

/** Every `{path}` reference must name a leaf; a reference to a group, or to nothing, is an error. */
function designTokenProblems(tree: Tree): string[] {
  const all = leaves(tree);
  const paths = new Set(all.map(([p]) => p));
  const groups = new Set(
    all.flatMap(([p]) =>
      p
        .split('.')
        .slice(0, -1)
        .map((_, i, a) => a.slice(0, i + 1).join('.')),
    ),
  );
  const problems: string[] = [];
  for (const [path, v] of all) {
    for (const m of typeof v === 'string' ? v.matchAll(/\{([^}]+)\}/g) : []) {
      const ref = m[1] ?? '';
      // Inside components a reference may name a whole typography style.
      const wholeStyle = path.startsWith('components.') && ref.startsWith('typography.');
      if (groups.has(ref) && !wholeStyle)
        problems.push(`DESIGN.md token ${path}: reference {${ref}} points to a group`);
      else if (!paths.has(ref) && !(wholeStyle && groups.has(ref)))
        problems.push(`DESIGN.md token ${path}: reference {${ref}} does not exist`);
    }
  }
  return problems;
}

// ---- tokens ----

/** Purpose-named motion: which duration and easing token each purpose uses. */
const motionPurposes: Record<string, { duration: string; easing: string }> = {
  'state-change': { duration: 'quick', easing: 'standard' },
  'surface-enter': { duration: 'swift', easing: 'out' },
  'surface-exit': { duration: 'quick', easing: 'in' },
  'layout-move': { duration: 'base', easing: 'in-out' },
  'panel-enter': { duration: 'gentle', easing: 'drawer' },
};

function designTree(catalog: Catalog, t: TokensSource): Tree {
  const light: Tree = {};
  const dark: Tree = {};
  for (const [name, tok] of Object.entries(catalog.semantic.tokens)) {
    light[name] = tok.light.css;
    dark[name] = tok.dark.css;
  }
  // The emphasis color is the ink fill; the primary palette of the format points at it in each theme.
  light.primary = '{colors.light.surface-inverse}';
  dark.primary = '{colors.dark.surface-inverse}';
  const colors: Tree = { light, dark };

  const typography: Tree = {};
  for (const [name, [fam, size, lh, weight, tracking]] of Object.entries(t.type)) {
    typography[name] = {
      fontFamily: family(t.font[fam]),
      fontSize: px(size),
      fontWeight: weight,
      lineHeight: Math.round((lh / size) * 1000) / 1000,
      ...(tracking ? { letterSpacing: `${tracking}em` } : {}),
    };
  }
  const rounded: Tree = Object.fromEntries(Object.entries(t.radius).map(([k, v]) => [k, px(v)]));
  const spacing: Tree = Object.fromEntries(
    Object.entries(t.spaceSemantic).map(([k, v]) => [k, px(v)]),
  );
  const motion: Tree = {};
  for (const [name, m] of Object.entries(motionPurposes)) {
    const duration = t.motion.duration[m.duration];
    const easing = t.motion.easing[m.easing];
    if (duration !== undefined && easing)
      motion[name] = { duration: `${duration}ms`, delay: '0ms', timingFunction: easing };
  }
  const components: Tree = {
    'button-primary': {
      backgroundColor: '{colors.light.surface-inverse}',
      textColor: '{colors.light.text-inverse}',
      typography: '{typography.body}',
      rounded: '{rounded.md}',
      height: px(t.size.control.md ?? 0),
    },
    card: {
      backgroundColor: '{colors.light.surface}',
      textColor: '{colors.light.text}',
      rounded: '{rounded.md}',
      padding: '{spacing.pad-card}',
    },
    popover: {
      backgroundColor: '{colors.light.surface-raised}',
      textColor: '{colors.light.text}',
      rounded: '{rounded.md}',
      padding: '{spacing.pad-card}',
    },
    'alert-danger': {
      backgroundColor: '{colors.light.danger-wash}',
      textColor: '{colors.light.danger-text}',
      rounded: '{rounded.md}',
      padding: '{spacing.pad-card}',
    },
    'dialog-scrim': { backgroundColor: '{colors.light.scrim}' },
  };
  return { colors, typography, rounded, spacing, motion, components };
}

// ---- document ----

const inline = (s: string) => `\`${s}\``;

export function designMd(catalog: Catalog, t: TokensSource): { text: string; problems: string[] } {
  const tree = designTree(catalog, t);
  const problems = designTokenProblems(tree);
  const s = catalog.semantic;
  const groupTitle = (g: string) => s.groups[g] ?? g;
  const names = (group: string) =>
    Object.entries(s.tokens)
      .filter(([, v]) => v.group === group)
      .map(([k]) => inline(k));
  const radiusList = Object.entries(t.radius)
    .filter(([k]) => k !== 'none')
    .map(([k, v]) => `${inline(k)} ${v === 999 ? 'full pill' : px(v)}`);
  const gaps = Object.entries(t.spaceSemantic).map(([k, v]) => `${inline(k)} ${px(v)}`);
  const durations = Object.entries(motionPurposes).map(
    ([k, m]) => `${inline(k)} (${m.duration} ${t.motion.duration[m.duration]}ms, ${m.easing})`,
  );
  const shadows = (theme: 'light' | 'dark') =>
    Object.entries(t.elevation[theme])
      .filter(([k]) => ['edge', 'sm', 'md', 'lg'].includes(k))
      .map(([k, v]) => `${k}: ${v}`);

  const front = [
    '---',
    'version: alpha',
    `name: ${s.name}`,
    `description: ${JSON.stringify('A calm, neutral design language for product screens and agent tools. Emphasis is ink, color means state or category, depth has one cue per element.')}`,
    ...yaml(tree),
    '---',
  ];

  const colorTables: string[] = [];
  for (const [group, title] of Object.entries(s.groups)) {
    const members = Object.entries(s.tokens).filter(([, v]) => v.group === group);
    if (!members.length) continue;
    colorTables.push(`### ${title}`, '', '| Token | Light | Dark | Use |', '|---|---|---|---|');
    for (const [name, v] of members)
      colorTables.push(
        `| ${inline(name)} | ${inline(v.light.css)} | ${inline(v.dark.css)} | ${v.use.replace(/\|/g, '\\|')} |`,
      );
    colorTables.push('');
  }

  const body = [
    `# ${s.name} design language`,
    '',
    '## Overview',
    '',
    `${s.name} is a calm, neutral interface language for product screens and tools that host agents. The chrome is gray. Emphasis is ink: the primary action is the inverse of the page, dark on a light page and light on a dark page, and there is no tinted accent. Color carries meaning only: status colors show state, category colors show category. Surfaces are opaque, and each element shows depth with one cue. Motion is quick and has a job. Everything works in a light and a dark theme from the same token names.`,
    '',
    `Read the values in this file, then use the utilities of the same names (${inline('bg-surface')}, ${inline('text-text-secondary')}, ${inline('rounded-md')}). Do not write literal colors or lengths. The full list of components is in ${inline('llms.txt')}.`,
    '',
    '## Colors',
    '',
    `Every color is a semantic token with a light and a dark value (${s.name} ${s.version}). Components read only these tokens. The theme changes the value; the name stays. Never use a ${inline('dark:')} variant.`,
    '',
    `- **Surfaces.** Four depths: ${inline('bg-sunken')} below ${inline('bg')} below ${inline('surface')}, which is level with ${inline('surface-raised')}. Two fills: the pale ${inline('surface-muted')} and the deep ${inline('surface-inverse')}.`,
    `- **Text.** ${names('text').join(', ')}. Use ${inline('text')} for primary text, ${inline('text-secondary')} for descriptions and ${inline('text-tertiary')} for metadata.`,
    `- **Lines and states.** ${names('line').join(', ')}. Hover, pressed and selected are translucent layers over the surface below; never define a hover color per surface.`,
    '- **Status.** `success`, `warning`, `danger` and `info`, each with a mark, `-text`, `-wash`, `-edge`, `-solid` and `-on` token. Status colors show state and nothing else.',
    `- **Category.** Nine hues, each with a mark, \`-face\` and \`-ink\` token, for dots, tiles and chips that name a category. The name beside a dot is set in ${inline('text')}.`,
    `- **Primary.** ${inline('primary')} is the ink fill, the same value as ${inline('surface-inverse')} in each theme.`,
    '',
    ...colorTables,
    '## Typography',
    '',
    `All human-readable text uses one sans-serif, ${family(t.font.ui)}, with a fallback for Korean text. Code uses ${family(t.font.mono)} and only code does. Numbers and names that are not code inherit the parent typeface; use ${inline('tabular-nums')} to align digits. There are ${Object.keys(t.type).length} text styles, used as ${inline('text-<name>')}: ${Object.keys(t.type).map(inline).join(', ')}. A style sets size, line height, tracking and weight together. Use ${inline('font-medium')} or ${inline('font-semibold')} for a heavier weight inside a style.`,
    '',
    '## Layout',
    '',
    `Spacing names are pixels: ${inline('p-12')} is 12px. Gaps and padding use only the scale steps, and a value off the scale has no class. Between things use the gap tokens, inside things use the padding tokens: ${gaps.join(', ')}. Separate siblings with ${inline('gap')}, never with a margin on each element. Use one gap step between the sections of a screen.`,
    '',
    `Controls come in fixed heights (${Object.entries(t.size.control)
      .map(([k, v]) => `${inline(k)} ${v}`)
      .join(
        ', ',
      )}). Icons are ${Object.values(t.size.icon).join(', ')} px, and an icon sits in a box as tall as the line of the text beside it. When the text can wrap, align the icon to the first line.`,
    '',
    '## Elevation & Depth',
    '',
    `Surfaces are opaque and there is one way to show depth per element. A resting element is drawn with ${inline('shadow-edge')}, a 1px inset line. A floating element uses one elevation shadow (${inline('shadow-sm')}, ${inline('shadow-md')} or ${inline('shadow-lg')}) and no edge line. Stacking order, lowest to highest: ${Object.keys(t.z).map(inline).join(', ')}.`,
    '',
    '```text',
    ...shadows('light').map((l) => `light  ${l}`),
    ...shadows('dark').map((l) => `dark   ${l}`),
    '```',
    '',
    '## Shapes',
    '',
    `Corners come from the radius tokens: ${radiusList.join(', ')}. A card uses ${inline('md')}. An inner radius is never larger than the outer one. Only single-piece components, such as a button, a chip or an input, may be fully round.`,
    '',
    '## Motion & Micro-interaction',
    '',
    `Motion is quick and understated. Purpose names: ${durations.join('; ')}. Pressing scales an element down to ${t.motion.scale.press ?? 1}; hovering never moves or resizes it. An element that appears starts at ${t.motion.scale.enter ?? 1} and moves ${inline(px(t.motion.shift.enter))}. Stagger list items ${t.motion.stagger.step}ms apart, up to ${t.motion.stagger.max} items. Animate only ${inline('transform')}, ${inline('opacity')} and colors, never ${inline('transition: all')}. Do not animate keyboard-driven or high-frequency moments. Nothing overshoots, except a directly manipulated input such as a slider thumb, through the ${inline('ease-spring-soft')} token. Repeating motion is only for loading indicators. Honor ${inline('prefers-reduced-motion')}.`,
    '',
    '## Components',
    '',
    `${Object.keys(catalog.components).length} components in two tiers. A primitive is a part for any screen: choose its look with ${inline('variant')}, ${inline('size')} and ${inline('radius')}. A composite has its layout fixed for one situation: use it as it is and fill it through props and slots. Components own their keyboard behavior, focus and accessible names. To choose among them, describe the need as a task and run ${inline('npx @caustic-ui/cli find "<need>"')}, then read the component file. Only the status components and a few controls take a ${inline('tone')}. Only floating components and cards take a ${inline('shadow')}.`,
    '',
    "## Do's and Don'ts",
    '',
    '### Do',
    '',
    `- Use tokens through utilities and use each semantic token for the job its description names. The groups are ${Object.keys(
      s.groups,
    )
      .map((g) => groupTitle(g).toLowerCase())
      .join(', ')}.`,
    '- Keep one primary (solid) action per area.',
    '- Give every area that can lack data an empty, a loading and an error state.',
    `- Check contrast in both themes. Text and secondary text on the background and surfaces need ${t.contrastRules[0]?.[2] ?? 4.5} to 1.`,
    '- Compose existing components. Build the smallest part from tokens only when nothing fits.',
    '',
    "### Don't",
    '',
    `- Do not write literal colors or lengths, ${inline('dark:')} variants or alpha modifiers on token colors.`,
    '- Do not use a status color for decoration or a category color for state.',
    '- Do not put a card inside a card, or build a whole screen from only cards and buttons.',
    '- Do not add a shadow to a resting element, or an edge line to a floating one.',
    '- Do not override the inner color, padding, type step or radius of a component with classes. Choose an axis or a slot instead.',
    '- Do not use the monospace family outside code.',
    '',
  ];
  return { text: [...front, '', ...body].join('\n'), problems };
}
