// DESIGN.md: the design language as one file in the Google Labs DESIGN.md format (YAML tokens, then prose sections in a
// fixed order). Every value is read from the token source (packages/tokens dist) and the catalog's semantic tokens; the
// prose states rules and refers to values by name, so nothing is copied by hand.
import { designGrammar, type DesignGrammar } from './grammar.ts';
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
  spaceCanonical?: number[] | undefined;
  spaceSemantic: Record<string, number>;
  size: {
    control: Record<string, number>;
    field?: Record<string, number> | undefined;
    'field-compact'?: Record<string, number> | undefined;
    row?: Record<string, number> | undefined;
    'row-compact'?: Record<string, number> | undefined;
    icon: Record<string, number>;
  };
  tracking?: Record<string, number> | undefined;
  measure?: Record<string, string> | undefined;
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
      height: px(t.size.field?.md ?? t.size.control.md ?? 0),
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

export function designMd(
  catalog: Catalog,
  t: TokensSource,
  grammar: DesignGrammar = designGrammar,
): { text: string; problems: string[] } {
  const tree = designTree(catalog, t);
  const problems = designTokenProblems(tree);
  const s = catalog.semantic;
  const g = grammar.domains;
  const groupTitle = (gKey: string) => s.groups[gKey] ?? gKey;
  const names = (group: string) =>
    Object.entries(s.tokens)
      .filter(([, v]) => v.group === group)
      .map(([k]) => inline(k));
  const radiusList = Object.entries(t.radius)
    .filter(([k]) => k !== 'none')
    .map(([k, v]) => `${inline(k)} ${v === 999 ? 'full pill' : px(v)}`);
  const canonicalSteps = (t.spaceCanonical ?? g.spatial.SL4.canonicalLadderPx).join(', ');
  const gaps = Object.entries(t.spaceSemantic).map(([k, v]) => `${inline(k)} ${px(v)}`);
  const fieldHeights = Object.entries(t.size.field ?? g.sizing.SZ1.families[0]?.heightsPx ?? {})
    .map(([k, v]) => `${inline(k)} ${v}`)
    .join(', ');
  const rowHeights = Object.entries(t.size.row ?? g.sizing.SZ1.families[3]?.heightsPx ?? {})
    .map(([k, v]) => `${inline(k)} ${v}`)
    .join(', ');
  const measureList = Object.entries(t.measure ?? g.typography.TL4.measureTokens)
    .map(([k, v]) => `${inline(`max-w-measure-${k}`)} (${v})`)
    .join(', ');
  const concentricList = Object.entries(g.geometry.GL2.concentricInnerRadius)
    .map(([outer, inner]) => `${inline(outer)} -> ${inline(inner)}`)
    .join(', ');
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
    `${s.name} is a calm, neutral interface language for product screens and tools that host agents. The chrome is monochrome gray. Emphasis is ink: at most one primary solid action per viewport band (${inline('surface-inverse')} + ${inline('text-inverse')}), with no tinted brand accent. Color carries meaning only: status colors show state, category colors show category. Surfaces form an opaque four-step matte ladder (${inline('bg-sunken')} -> ${inline('bg')} -> ${inline('surface')} -> ${inline('surface-raised')}), each element shows depth with one cue, diagrams use 1px non-scaling strokes with dotted guides and hollow junction nodes, and typography stays calm at weights 400 and 500. Everything works in a light and a dark theme from the same token names.`,
    '',
    `Read the values in this file, then use the utilities of the same names (${inline('bg-surface')}, ${inline('text-text-secondary')}, ${inline('rounded-md')}). Do not write literal colors or lengths. The full component list is in ${inline('llms.txt')} and the typed generative design rules (v${grammar.version}) are in ${inline('grammar.md')} and ${inline('grammar.json')}.`,
    '',
    '## Colors',
    '',
    `Every color is a semantic token with a light and a dark value (${s.name} ${s.version}). Components read only these tokens. The theme changes the value; the name stays. Never use a ${inline('dark:')} variant.`,
    '',
    `- **Surfaces.** Four opaque matte depths: ${inline('bg-sunken')} below ${inline('bg')} below ${inline('surface')}, below floating ${inline('surface-raised')}. Two fills: the pale ${inline('surface-muted')} and the deep ${inline('surface-inverse')}.`,
    `- **Text (4-tier ink hierarchy).** ${names('text').join(', ')}. Step cleanly from ${inline('text')} (primary) -> ${inline('text-secondary')} (descriptions, subtitles, table headers) -> ${inline('text-tertiary')} (metadata, timestamps) -> ${inline('text-placeholder')} (empty field placeholders) -> ${inline('text-disabled')}. Containers never override a child slot's ink color through descendant selectors.`,
    `- **Lines and states.** ${names('line').join(', ')}. Hover, pressed and selected resolve to surface-relative opaque fills; never define a separate hover color per surface.`,
    '- **Status.** `success`, `warning`, `danger` and `info`, each with a mark, `-text`, `-wash`, `-edge`, `-solid` and `-on` token. Status colors show state and nothing else.',
    `- **Category.** Nine hues, each with a mark, \`-face\` and \`-ink\` token, for dots, tiles and chips that name a category. The name beside a dot is set in ${inline('text')}.`,
    `- **Primary.** ${inline('primary')} is the ink fill, the same value as ${inline('surface-inverse')} in each theme.`,
    '',
    ...colorTables,
    '## Typography',
    '',
    `All human-readable text uses one sans-serif, ${family(t.font.ui)}, with ${inline('SUIT Variable')} for Hangul (loaded via ${inline('npx @caustic-ui/cli fonts')}, with OS fallbacks when omitted; ${inline('word-break: keep-all')}, ${inline('-0.01em')} tracking under ${inline('[lang|="ko"]')}). Code uses ${family(t.font.mono)} and only code does. Numbers and names that are not code inherit the parent typeface; use ${inline('tabular-nums')} on ${inline('text-stat')}, counters, timestamps and numeric table columns. There are ${Object.keys(t.type).length} text styles with a ${g.typography.TL1.minFloorPx}px floor, used as ${inline('text-<name>')}: ${Object.keys(t.type).map(inline).join(', ')}. Below ${g.typography.TL1.responsiveBreakpointPx}px, the top four roles (${inline('display-lg')}, ${inline('display')}, ${inline('stat')}, ${inline('title-lg')}) automatically step down one tier.`,
    '',
    `Keep weight calm: ${inline('font-normal')} (400) for display roles, headings, body copy, stats and table cells; ${inline('font-medium')} (500) for control labels, ${inline('title-sm')}, KPI eyebrows and row labels; never use ${inline('font-semibold')} or ${inline('font-bold')}. Apply ${inline('text-balance')} to headings (standard ligatures suppressed at >= 24px with ${inline('liga 0')}), ${inline('text-pretty')} and semantic measure caps (${measureList}) to descriptions and prose, and ${inline('tracking-kicker')} (${t.tracking?.kicker ?? g.typography.TL4.kickerTracking.latinEm}em Latin, 0em Korean) to uppercase eyebrows.`,
    '',
    '## Layout',
    '',
    `Spacing names are pixels: ${inline('p-12')} is 12px. Layout gaps and paddings follow the 10-step canonical ladder (${canonicalSteps} px). Semantic tokens: ${gaps.join(', ')}. Separate siblings exclusively with parent ${inline('gap-*')}, never positive sibling margins (${inline('mt-*')}, ${inline('mb-*')}, ${inline('ml-*')}, ${inline('space-y-*')}). Margin is restricted to four legal exemptions: zero resets (${inline('m-0')}), auto alignment (${inline('mx-auto')}, ${inline('ml-auto')}), negative optical bleed (${inline('-mx-*')}), and audited component geometry exceptions. Maintain at least a ${g.spatial.SL2.minTierJumpRatio}x jump ratio between hierarchy tiers and a ${g.spatial.SL2.lockupToControlJumpRatio}x jump (${inline('gap-4')} -> ${inline('gap-16')}) from a text lockup to a stacked input or content block.`,
    '',
    `Escalate boundaries in strict order (${inline('Space -> Surface -> 1px Hairline')}) and never duplicate signals. Choose among three surface modes: **M1 Unframed** (direct on ${inline('bg-bg')}, ${inline('gap-24')} blocks / ${inline('gap-48')} sections, optional 1:1 symmetric ${inline('gap-24 + border-t pt-24')} hairlines), **M2 Standalone Matte** (${inline('bg-surface')} on ${inline('bg-bg')}, ${inline('gap-16')} grid / ${inline('gap-24')} editorial, ${inline('p-card')} 24px, no default outline border), and **M3 Framed Bento Shell** (${inline('bg-bg-sunken')} + 1px ${inline('border-subtle')} tray with ${inline('p-4')} bezel and ${inline('gap-4')} inner tile gaps around ${inline('bg-surface')} ${inline('p-card')} sheets). Divided card footers bleed with ${inline('-mx-[calc(inset-1px)]')} and ${inline('py-16')}; table headers stay light with a 1px ${inline('border-border-subtle')} rule rather than a ${inline('bg-bg-sunken')} fill.`,
    '',
    `Sizing families couple height, padding, text and icons together: Field & Button (${fieldHeights} px, default ${inline('md')} 36px; inside horizontal ${inline('SettingsRow')} ${inline('layout="inline"')} controls automatically step down one notch, 36px -> 32px), Static Badge (20, 24, 28, 32 px), Interactive Chip (24, 28, 32, 36 px), Row (${rowHeights} px, -4px under ${inline('data-density="compact"')}), and Switch Track (16, 20, 24, 28 px). Icons are ${Object.values(t.size.icon).join(', ')} px inside a ${inline('1lh')} box, aligned with ${inline('items-start')} whenever accompanying text can wrap. Every interactive target meets the >= ${g.sizing.SZ3.hitTargetFloorPx}px floor under ${inline('box-sizing: border-box')}.`,
    '',
    '## Elevation & Depth',
    '',
    `Surfaces are opaque and each element uses at most one depth cue per state (${inline('shadow-edge')} XOR ${inline('shadow-sm')} / ${inline('shadow-md')} / ${inline('shadow-lg')}). A resting element that sits on a same-luminance surface uses ${inline('shadow-edge')}, a 1px inset line. A floating element (${inline('bg-surface-raised')}) uses one elevation shadow and no edge line. Stacking order, lowest to highest: ${Object.keys(t.z).map(inline).join(', ')}.`,
    '',
    '```text',
    ...shadows('light').map((l) => `light  ${l}`),
    ...shadows('dark').map((l) => `dark   ${l}`),
    '```',
    '',
    '## Shapes',
    '',
    `Corners come from the radius tokens: ${radiusList.join(', ')}, rendered with ${g.geometry.GL1.squircleMultiplier}x ${inline('corner-shape: squircle')} smoothing (${g.geometry.GL1.fallbackScale}x circular fallback). A standalone card uses ${inline('md')} (14px). Nested layers obey concentricity (${inline('outer - 4px = inner')}: ${concentricList}; e.g. ${inline('lg')} 18px bento tray wrapping ${inline('md')} 14px sheets). Sliding thumbs and active indicators inherit the concentric inner radius and corner shape of their track. Only single-piece controls (button, badge, chip, input, switch, avatar) may use ${inline('rounded-full')}.`,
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
      .map((gKey) => groupTitle(gKey).toLowerCase())
      .join(', ')}.`,
    '- Keep at most one primary solid action per viewport band and step secondary actions down to outline or ghost.',
    '- Escalate boundaries cleanly as Space -> Surface -> 1px Hairline, and pick a composition archetype from `grammar.md` before laying out a screen.',
    '- Give every area that can lack data an empty, a loading and an error state.',
    `- Check contrast in both themes. Text and secondary text on the background and surfaces need ${t.contrastRules[0]?.[2] ?? 4.5} to 1.`,
    '- Compose existing components. Build the smallest part from tokens only when nothing fits.',
    '',
    "### Don't",
    '',
    `- Do not write literal colors or lengths, ${inline('dark:')} variants or alpha modifiers on token colors.`,
    '- Do not use status or category colors for decorative chrome (Decorative Chromaticity).',
    '- Do not wrap every section in a bordered card or nest cards inside cards (Card Soup).',
    '- Do not combine a resting edge line with a floating elevation shadow on the same element (Double Depth).',
    '- Do not invert proximity ratios (inner gap >= outer gap) or push siblings apart with positive margins (Proximity Inversion, Margin Drift).',
    `- Do not use ${inline('font-semibold')} / ${inline('font-bold')}, raw ${inline('max-w-[Nch]')} widths, ${inline('items-center')} on wrapping multi-line rows (Multi-Line Centering), or ancestor ${inline('[&_[data-slot=...]]')} color overrides.`,
    '- Do not override the inner color, padding, type step or radius of a component with classes. Choose an axis or a slot instead.',
    '- Do not use the monospace family outside code.',
    '',
  ];
  return { text: [...front, '', ...body].join('\n'), problems };
}
