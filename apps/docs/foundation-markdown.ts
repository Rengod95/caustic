import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import tokens from '../../packages/tokens/dist/tokens.mjs';

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const getProp = (obj: unknown, key: string): unknown => (isRecord(obj) ? obj[key] : undefined);

const getRecord = (obj: unknown, key: string): Record<string, unknown> => {
  const val = getProp(obj, key);
  return isRecord(val) ? val : {};
};

const getArray = (obj: unknown, key: string): unknown[] => {
  const val = getProp(obj, key);
  return Array.isArray(val) ? val : [];
};

const getString = (obj: unknown, key: string, fallback = ''): string => {
  const val = getProp(obj, key);
  return typeof val === 'string' ? val : fallback;
};

const getNumber = (obj: unknown, key: string, fallback = 0): number => {
  const val = getProp(obj, key);
  return typeof val === 'number' ? val : fallback;
};

const readJson = (file: string): unknown => {
  if (!existsSync(file)) return {};
  return JSON.parse(readFileSync(file, 'utf8'));
};

const mdTable = (headers: readonly string[], rows: readonly (readonly string[])[]): string => {
  const head = `| ${headers.join(' | ')} |`;
  const sep = `| ${headers.map(() => '---').join(' | ')} |`;
  const body = rows.map((r) => `| ${r.map((c) => c.replace(/\|/g, '\\|')).join(' | ')} |`);
  return [head, sep, ...body].join('\n');
};

function renderRuleSection(id: string, ruleObj: unknown): string {
  const title = getString(ruleObj, 'title');
  const rule = getString(ruleObj, 'rule');
  const lines = [`### ${id}: ${title}`];
  if (rule) lines.push('', rule);
  return lines.join('\n');
}

export function buildFoundationMarkdownMap(repoRoot: string): Map<string, string> {
  const files = new Map<string, string>();
  const grammar = readJson(join(repoRoot, 'packages/catalog/dist/grammar.json'));
  const contrast = readJson(join(repoRoot, 'packages/tokens/dist/contrast.json'));
  const domains = getRecord(grammar, 'domains');
  const meta = getRecord(tokens, 'meta');
  const version = getString(meta, 'version', '1.0.0');

  // Direct copies of canonical docs
  for (const [out, src] of [
    ['principles.md', join(repoRoot, 'docs/PRINCIPLES.md')],
    ['design-language.md', join(repoRoot, 'docs/FOUNDATION.md')],
  ] as const) {
    if (existsSync(src)) {
      files.set(out, readFileSync(src, 'utf8'));
    }
  }

  // 1. foundation/color.md
  {
    const grayLight = Object.entries(getRecord(tokens, 'grayLight'));
    const grayDark = Object.entries(getRecord(tokens, 'grayDark'));
    const hues = Object.entries(getRecord(tokens, 'hues'));
    const hueRows = hues.map(([name, spec]) => {
      const angle = Array.isArray(spec) && typeof spec[0] === 'number' ? `${spec[0]}°` : '—';
      const stepsObj = Array.isArray(spec) && isRecord(spec[1]) ? spec[1] : {};
      return [`\`${name}\``, angle, Object.keys(stepsObj).join(', ')];
    });
    files.set(
      'foundation/color.md',
      [
        `# Color Primitives — Caustic (${version})`,
        '',
        'Pure-monochrome neutral ladders (Light and Dark) and nine OKLCH hues. UI code must read semantic color tokens rather than primitive steps directly.',
        '',
        '## Gray Ladders (OKLCH Lightness)',
        '',
        mdTable(
          ['Step', 'Light L', 'Dark L'],
          grayLight.map(([step, l], i) => {
            const darkEntry = grayDark[i];
            const darkVal = darkEntry && typeof darkEntry[1] === 'number' ? String(darkEntry[1]) : '—';
            return [`\`${step}\``, String(l), darkVal];
          }),
        ),
        '',
        '## Hues',
        '',
        mdTable(['Hue', 'Angle', 'Steps'], hueRows),
        '',
      ].join('\n'),
    );
  }

  // 2. foundation/semantic.md
  {
    const themes = getRecord(tokens, 'themes');
    const light = getRecord(themes, 'light');
    const dark = getRecord(themes, 'dark');
    const use = getRecord(tokens, 'semanticUse');
    const rows = Object.keys(light).map((k) => [
      `\`${k}\``,
      `\`${getString(light, k, '—')}\``,
      `\`${getString(dark, k, '—')}\``,
      getString(use, k, '—'),
    ]);
    files.set(
      'foundation/semantic.md',
      [
        `# Semantic Colors — Caustic (${version})`,
        '',
        'Role-named colors across Light and Dark themes. Never hardcode colors or write `dark:` overrides.',
        '',
        mdTable(['Token', 'Light', 'Dark', 'Role'], rows),
        '',
      ].join('\n'),
    );
  }

  // 3. foundation/contrast.md
  {
    const results = getArray(contrast, 'results');
    const failing = results.filter((r) => getProp(r, 'pass') === false).length;
    const warning = results.filter((r) => getProp(r, 'warn') === true).length;
    const rows = results.map((r) => [
      getString(r, 'theme'),
      `\`${getString(r, 'fg')}\` on \`${getString(r, 'bg')}\``,
      `${getNumber(r, 'ratio').toFixed(2)}:1`,
      `${getNumber(r, 'min')}:1`,
      getProp(r, 'pass') === true ? (getProp(r, 'warn') === true ? 'WARN' : 'PASS') : 'FAIL',
      getString(r, 'note'),
    ]);
    files.set(
      'foundation/contrast.md',
      [
        `# Contrast Checks — Caustic (${version})`,
        '',
        `Build-time WCAG contrast verification across Light and Dark themes (${results.length} checks, ${failing} fail, ${warning} warn). A failing check halts the token build.`,
        '',
        mdTable(['Theme', 'Pair', 'Ratio', 'Minimum', 'Status', 'Rule'], rows),
        '',
      ].join('\n'),
    );
  }

  // 4. foundation/typography.md
  {
    const typoDomain = getRecord(domains, 'typography');
    const typeScale = getRecord(tokens, 'type');
    const measure = getRecord(tokens, 'measure');
    const scaleRows = Object.entries(typeScale).map(([role, spec]) => {
      if (!Array.isArray(spec)) return [`\`${role}\``, '—', '—', '—', '—', '—'];
      return [
        `\`text-${role}\``,
        String(spec[0] ?? ''),
        `${String(spec[1] ?? '')}px`,
        `${String(spec[2] ?? '')}px`,
        String(spec[3] ?? ''),
        `${String(spec[4] ?? '')}em`,
      ];
    });
    const measureRows = Object.entries(measure).map(([k, v]) => [`\`max-w-measure-${k}\``, String(v)]);
    const tl3Pairings = getArray(getRecord(typoDomain, 'TL3'), 'pairings').map((p) => [
      `\`${getString(p, 'id')}\``,
      `\`${getString(p, 'primary')}\``,
      `\`${getString(p, 'secondary')}\``,
      getString(p, 'intent'),
    ]);
    files.set(
      'foundation/typography.md',
      [
        `# Typography — Caustic (${version})`,
        '',
        '12px-floor scale, 400/500 weights only, four ink contrast tiers, and semantic line-length measures (TL1–TL4).',
        '',
        '## Type Scale',
        '',
        mdTable(['Utility', 'Family', 'Size', 'Line Height', 'Weight', 'Tracking'], scaleRows),
        '',
        '## Measure Utilities',
        '',
        mdTable(['Utility', 'Max Width'], measureRows),
        '',
        '## Governance Rules (TL1–TL4)',
        '',
        renderRuleSection('TL1', getProp(typoDomain, 'TL1')),
        '',
        renderRuleSection('TL2', getProp(typoDomain, 'TL2')),
        '',
        renderRuleSection('TL3', getProp(typoDomain, 'TL3')),
        '',
        ...(tl3Pairings.length > 0
          ? [mdTable(['Pairing', 'Primary', 'Secondary', 'Intent'], tl3Pairings), '']
          : []),
        renderRuleSection('TL4', getProp(typoDomain, 'TL4')),
        '',
      ].join('\n'),
    );
  }

  // 5. foundation/space.md
  {
    const boundary = getRecord(domains, 'boundary');
    const spatial = getRecord(domains, 'spatial');
    const composition = getRecord(domains, 'composition');
    const policiesData = getRecord(grammar, 'pagePolicies');
    const space = getRecord(tokens, 'space');
    const spaceSemantic = getRecord(tokens, 'spaceSemantic');
    const stroke = getRecord(tokens, 'stroke');

    const sl3 = getRecord(spatial, 'SL3');
    const sl3Rows = getArray(sl3, 'matrix').map((m) => [
      getString(m, 'relationship'),
      `\`${getString(m, 'utility')}\``,
      getString(m, 'px'),
    ]);
    const bl2 = getRecord(boundary, 'BL2');
    const bl2Rows = getArray(bl2, 'modes').map((m) => [
      `\`${getString(m, 'mode')}\``,
      getString(m, 'outerSurface'),
      getString(m, 'innerSurface'),
      `\`${getString(m, 'gap')}\``,
      getString(m, 'boundaryCue'),
    ]);
    const pageWidths = getArray(policiesData, 'pageWidths').map((w) => [
      `\`max-w-${getString(w, 'token')}\``,
      getString(w, 'rem'),
      getString(w, 'px'),
      getString(w, 'useCase'),
    ]);
    const pagePolicies = getArray(policiesData, 'policies').map((p) => [
      `\`${getString(p, 'id')}\``,
      getString(p, 'title'),
      getString(p, 'rule'),
    ]);

    files.set(
      'foundation/space.md',
      [
        `# Space & Layout Governance — Caustic (${version})`,
        '',
        'Spacing scale, semantic surface paddings, page width tiers, and Design Grammar v2 spatial/boundary/layout governance (BL1–BL3, SL1–SL4, PL1–PL6).',
        '',
        '## Numeric Scale & Semantic Spacing',
        '',
        `Numeric steps (px): ${Object.entries(space).map(([k, v]) => `\`${k}\` (${String(v)}px)`).join(', ')}`,
        '',
        mdTable(
          ['Semantic Token', 'px'],
          Object.entries(spaceSemantic).map(([k, v]) => [`\`${k}\``, `${String(v)}px`]),
        ),
        '',
        `Hairline stroke tokens (never spacing): ${Object.entries(stroke).map(([k, v]) => `\`${k}\` (${String(v)}px)`).join(', ')}`,
        '',
        '## Governance: Spatial Laws (SL1–SL4)',
        '',
        renderRuleSection('SL1', getProp(spatial, 'SL1')),
        '',
        renderRuleSection('SL2', getProp(spatial, 'SL2')),
        '',
        renderRuleSection('SL3', sl3),
        '',
        ...(sl3Rows.length > 0 ? [mdTable(['Relationship', 'Utility', 'Px'], sl3Rows), ''] : []),
        renderRuleSection('SL4', getProp(spatial, 'SL4')),
        '',
        '## Governance: Boundary Escalation (BL1–BL3)',
        '',
        renderRuleSection('BL1', getProp(boundary, 'BL1')),
        '',
        renderRuleSection('BL2', bl2),
        '',
        ...(bl2Rows.length > 0
          ? [mdTable(['Mode', 'Outer', 'Inner', 'Gap', 'Boundary'], bl2Rows), '']
          : []),
        renderRuleSection('BL3', getProp(boundary, 'BL3')),
        '',
        '## Page Widths & Shell Policies (PL1–PL6)',
        '',
        ...(pageWidths.length > 0 ? [mdTable(['Token', 'rem', 'px', 'Use case'], pageWidths), ''] : []),
        ...(pagePolicies.length > 0 ? [mdTable(['ID', 'Policy', 'Rule'], pagePolicies), ''] : []),
        '## Composition Mood Invariants',
        '',
        ...getArray(composition, 'moodInvariants').map((m) => `- **${getString(m, 'name')}**: ${getString(m, 'rule')}`),
        '',
      ].join('\n'),
    );
  }

  // 6. foundation/radius.md
  {
    const geom = getRecord(domains, 'geometry');
    const radius = getRecord(tokens, 'radius');
    const studio = getRecord(tokens, 'studio');
    files.set(
      'foundation/radius.md',
      [
        `# Radius — Caustic (${version})`,
        '',
        'Squircle corner radii and concentric inner radius rules (GL1–GL2).',
        '',
        mdTable(
          ['Token', 'Value (px)'],
          Object.entries(radius).map(([k, v]) => [`\`rounded-${k}\``, `${String(v)}px`]),
        ),
        '',
        '## Shell & Studio Radii',
        '',
        mdTable(
          ['Token', 'Value (px)'],
          Object.entries(studio)
            .filter(([k]) => k.includes('radius'))
            .map(([k, v]) => [`\`${k}\``, `${String(v)}px`]),
        ),
        '',
        '## Governance (GL1–GL2)',
        '',
        renderRuleSection('GL1', getProp(geom, 'GL1')),
        '',
        renderRuleSection('GL2', getProp(geom, 'GL2')),
        '',
      ].join('\n'),
    );
  }

  // 7. foundation/sizes.md
  {
    const sizing = getRecord(domains, 'sizing');
    const size = getRecord(tokens, 'size');
    const shell = getRecord(tokens, 'shell');
    const rows = (groupKey: string) =>
      Object.entries(getRecord(size, groupKey)).map(([k, v]) => [`\`${k}\``, `${String(v)}px`]);
    files.set(
      'foundation/sizes.md',
      [
        `# Sizes — Caustic (${version})`,
        '',
        'Control heights, list row heights, icon boxes, and shell chrome dimensions (SZ1–SZ3, PL2).',
        '',
        '## Control & Field Heights',
        '',
        mdTable(['Step', 'Height'], rows('control')),
        '',
        '## Row Heights',
        '',
        mdTable(['Step', 'Height'], rows('row')),
        '',
        '## Icon Boxes',
        '',
        mdTable(['Step', 'Size'], rows('icon')),
        '',
        '## Shell Chrome Dimensions (PL2)',
        '',
        mdTable(
          ['Token', 'CSS Var', 'Px'],
          Object.entries(shell).map(([k, v]) => [`\`shell-${k}\``, `\`--cs-shell-${k}\``, `${String(v)}px`]),
        ),
        '',
        '## Governance (SZ1–SZ3)',
        '',
        renderRuleSection('SZ1', getProp(sizing, 'SZ1')),
        '',
        renderRuleSection('SZ2', getProp(sizing, 'SZ2')),
        '',
        renderRuleSection('SZ3', getProp(sizing, 'SZ3')),
        '',
      ].join('\n'),
    );
  }

  // 8. foundation/elevation.md
  {
    const elev = getRecord(tokens, 'elevation');
    const light = getRecord(elev, 'light');
    const dark = getRecord(elev, 'dark');
    files.set(
      'foundation/elevation.md',
      [
        `# Elevation — Caustic (${version})`,
        '',
        'Inset hairlines (`shadow-edge`) for resting surfaces and three shadow tiers (`shadow-sm/md/lg`) for floating layers.',
        '',
        mdTable(
          ['Token', 'Light', 'Dark'],
          Object.keys(light).map((k) => [
            `\`shadow-${k}\``,
            `\`${getString(light, k)}\``,
            `\`${getString(dark, k)}\``,
          ]),
        ),
        '',
        '## Rules',
        '',
        '- Resting cards and panels use `shadow-edge` (inset 1px hairline) or surface contrast.',
        '- Floating layers (popovers, menus, dialogs, toasts) use `shadow-sm`, `shadow-md`, or `shadow-lg`.',
        '- Never combine `shadow-edge` and a drop shadow on the same element.',
        '',
      ].join('\n'),
    );
  }

  // 9. foundation/surfaces.md
  {
    const use = getRecord(tokens, 'semanticUse');
    const surfaceTokens = [
      'bg',
      'bg-sunken',
      'surface',
      'surface-raised',
      'surface-muted',
      'surface-inverse',
      'fill-hover',
      'fill-pressed',
      'fill-selected',
    ];
    files.set(
      'foundation/surfaces.md',
      [
        `# Surfaces — Caustic (${version})`,
        '',
        'Four opaque monochrome background tiers and state overlay fills. No translucent frosted materials.',
        '',
        mdTable(
          ['Token', 'Purpose'],
          surfaceTokens.map((t) => [`\`bg-${t}\``, getString(use, t, '—')]),
        ),
        '',
      ].join('\n'),
    );
  }

  // 10. foundation/motion.md
  {
    const motion = getRecord(tokens, 'motion');
    const duration = getRecord(motion, 'duration');
    const easing = getRecord(motion, 'easing');
    const spring = getRecord(motion, 'spring');
    files.set(
      'foundation/motion.md',
      [
        `# Motion — Caustic (${version})`,
        '',
        'Durations, easing curves, calibrated critically-damped springs (damping ratio 1, zero overshoot), and `prefers-reduced-motion` support.',
        '',
        '## Durations',
        '',
        mdTable(
          ['Token', 'Duration (ms)'],
          Object.entries(duration).map(([k, v]) => [`\`duration-${k}\``, `${String(v)}ms`]),
        ),
        '',
        '## Easings',
        '',
        mdTable(
          ['Token', 'Curve'],
          Object.entries(easing).map(([k, v]) => [`\`ease-${k}\``, `\`${String(v)}\``]),
        ),
        '',
        '## Springs',
        '',
        mdTable(
          ['Name', 'Stiffness', 'Damping'],
          Object.entries(spring).map(([k, v]) => [
            `\`${k}\``,
            String(getNumber(v, 'stiffness')),
            String(getNumber(v, 'damping')),
          ]),
        ),
        '',
      ].join('\n'),
    );
  }

  // 11. foundation/icons.md
  {
    files.set(
      'foundation/icons.md',
      [
        `# Icons & Status Orbs — Caustic (${version})`,
        '',
        '330 MIT-licensed icons (`@caustic-ui/icons`) in outline and solid variants, plus animated agent orbs (`@caustic-ui/react/orbs`) and stateful glyphs (`@caustic-ui/react/icons`).',
        '',
        '## Usage Rules',
        '',
        '- Match icon box size tokens (`size-icon-xs` 12px, `sm` 14px, `md` 16px, `lg` 20px, `xl` 24px).',
        '- Always pair `DotOrb` / `ProgressOrb` with visible status copy.',
        '- All motion honors `prefers-reduced-motion: reduce`.',
        '',
      ].join('\n'),
    );
  }

  return files;
}
