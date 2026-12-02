import { Fragment, useMemo, useState, type CSSProperties, type ReactNode, type JSX } from 'react';
import tokens from '@caustic-ui/tokens/tokens';
import contrast from '@caustic-ui/tokens/contrast';
import grammar from '../../../../packages/catalog/dist/grammar.json';
import {
  Badge,
  Button,
  Chip as CausticChip,
  Input,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SelectOption,
  SettingsList,
  SettingsRow,
  Table,
  type TableColumn,
  type TableRow,
} from '@caustic-ui/react';
import { CATEGORY_KINDS, DrawnCheck, Info, KindGlyph } from '@caustic-ui/react/icons';
import { DotOrb, ProgressOrb } from '@caustic-ui/react/orbs';
import { foundationPages } from '../data.ts';
import { hrefFor } from '../router.ts';
import { isTheme, useSettings } from '../settings.tsx';
import { Bullets, Chip, Mono, Page, PageHeader, Section } from '../ui.tsx';

const T = tokens;
const G = grammar.domains;

interface PageWidthEntry {
  readonly token: string;
  readonly rem: string;
  readonly px: string;
  readonly useCase: string;
}

interface ShellDimensionEntry {
  readonly token: string;
  readonly cssVar: string;
  readonly px: number;
  readonly role: string;
}

interface PagePolicyRule {
  readonly id: string;
  readonly title: string;
  readonly rule: string;
}

interface LayoutFamilyItem {
  readonly id: string;
  readonly role: string;
  readonly defaultWidth: string;
}

interface LayoutFamilyGroup {
  readonly group: string;
  readonly items: readonly LayoutFamilyItem[];
}

interface PagePoliciesData {
  readonly title: string;
  readonly summary: string;
  readonly pageWidths: readonly PageWidthEntry[];
  readonly shellDimensions: readonly ShellDimensionEntry[];
  readonly policies: readonly PagePolicyRule[];
  readonly layoutFamilies: readonly LayoutFamilyGroup[];
}

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const isPageWidthEntry = (v: unknown): v is PageWidthEntry =>
  isObj(v) &&
  typeof v.token === 'string' &&
  typeof v.rem === 'string' &&
  typeof v.px === 'string' &&
  typeof v.useCase === 'string';

const isShellDimensionEntry = (v: unknown): v is ShellDimensionEntry =>
  isObj(v) &&
  typeof v.token === 'string' &&
  typeof v.cssVar === 'string' &&
  typeof v.px === 'number' &&
  typeof v.role === 'string';

const isPagePolicyRule = (v: unknown): v is PagePolicyRule =>
  isObj(v) && typeof v.id === 'string' && typeof v.title === 'string' && typeof v.rule === 'string';

const isLayoutFamilyItem = (v: unknown): v is LayoutFamilyItem =>
  isObj(v) &&
  typeof v.id === 'string' &&
  typeof v.role === 'string' &&
  typeof v.defaultWidth === 'string';

const isLayoutFamilyGroup = (v: unknown): v is LayoutFamilyGroup =>
  isObj(v) &&
  typeof v.group === 'string' &&
  Array.isArray(v.items) &&
  v.items.every(isLayoutFamilyItem);

const isPagePoliciesData = (v: unknown): v is PagePoliciesData =>
  isObj(v) &&
  typeof v.title === 'string' &&
  typeof v.summary === 'string' &&
  Array.isArray(v.pageWidths) &&
  v.pageWidths.every(isPageWidthEntry) &&
  Array.isArray(v.shellDimensions) &&
  v.shellDimensions.every(isShellDimensionEntry) &&
  Array.isArray(v.policies) &&
  v.policies.every(isPagePolicyRule) &&
  Array.isArray(v.layoutFamilies) &&
  v.layoutFamilies.every(isLayoutFamilyGroup);

const FALLBACK_PAGE_POLICIES: PagePoliciesData = {
  title: 'Page Layouts & Shells (PL1-PL6)',
  summary:
    'Three layered tiers (6 App & Workspace Shells, 18 SaaS Purpose Layouts, and 8 Core Structural Primitives) governed by semantic page widths, shell chrome proportions, responsive collapse breakpoints, and single-scroll-owner panes.',
  pageWidths: [
    {
      token: 'page-narrow',
      rem: '52rem',
      px: '832px',
      useCase: 'Focused reading, status pages, settings forms, single-step wizards, feeds',
    },
    {
      token: 'page-md',
      rem: '64rem',
      px: '1024px',
      useCase: 'Checkout flows, resource details, split wizards, standard editorial pages',
    },
    {
      token: 'page-lg',
      rem: '72rem',
      px: '1152px',
      useCase: 'Pricing comparison grids, documentation pages with outline rail, catalogs',
    },
    {
      token: 'page-xl',
      rem: '80rem',
      px: '1280px',
      useCase: 'Executive dashboards, telemetry consoles, wide collections, galleries',
    },
    {
      token: 'full',
      rem: '100%',
      px: '100%',
      useCase: 'Full-viewport shells, Kanban boards, calendars, diff studios, infinite canvases',
    },
  ],
  shellDimensions: [
    {
      token: 'shell-header-h',
      cssVar: '--cs-shell-header-h',
      px: 48,
      role: 'Sticky top chrome header and AppShellSidebarHeader baseline height',
    },
    {
      token: 'shell-rail',
      cssVar: '--cs-shell-rail',
      px: 60,
      role: 'Optional far-left icon and workspace switcher rail via AppShellRail',
    },
    {
      token: 'shell-sidebar-sm',
      cssVar: '--cs-shell-sidebar-sm',
      px: 220,
      role: 'Compact AppShellSidebar width and secondary navigation rail',
    },
    {
      token: 'shell-sidebar-md',
      cssVar: '--cs-shell-sidebar-md',
      px: 248,
      role: 'Default AppShellSidebar width and AutoGrid small item minimum width',
    },
    {
      token: 'shell-list',
      cssVar: '--cs-shell-list',
      px: 320,
      role: 'AutoGrid medium item width and master list pane width in caustic-pro blocks',
    },
    {
      token: 'shell-list-lg',
      cssVar: '--cs-shell-list-lg',
      px: 360,
      role: 'AutoGrid large item width and wide master list pane in caustic-pro blocks',
    },
    {
      token: 'shell-inspector',
      cssVar: '--cs-shell-inspector',
      px: 320,
      role: 'Trailing detail inspector panel in AppShellAside (width="inspector")',
    },
    {
      token: 'shell-toc',
      cssVar: '--cs-shell-toc',
      px: 200,
      role: 'Right-hand On this page outline rail in AppShellAside (width="toc") and SplitLayout',
    },
  ],
  policies: [
    {
      id: 'PL1',
      title: 'Page Width 4-Tier Tokens',
      rule: 'Constrain centered page canvases with PageContainer or max-w-page-narrow/md/lg/xl (52 / 64 / 72 / 80rem) instead of arbitrary width literals.',
    },
    {
      id: 'PL2',
      title: 'Shell Chrome Proportions',
      rule: 'Size chrome rails, sidebars, lists, inspectors, outline rails, and the 48px sticky header strictly through --cs-shell-* tokens (48 / 60 / 220 / 248 / 320 / 360 / 320 / 200).',
    },
    {
      id: 'PL3',
      title: 'Responsive Collapse & Gutters',
      rule: 'Step down display typography below 720px, collapse AppShell sidebars to Sheet and stack SplitLayout/ResizableSplit below 900px, stack inspector splits below 1024px, and hide AppShellAside rails below 1280px; gutters scale from 16px to 32px (product) or 48px (editorial).',
    },
    {
      id: 'PL4',
      title: 'Single Scroll Owner & Sticky Offset',
      rule: 'Give each independent column a single scroll owner (AppShellMain contained or overflow-y-auto panes) so workspaces never nest double scrollbars, and offset sticky rails by var(--cs-shell-header-h, 48px).',
    },
    {
      id: 'PL5',
      title: 'Core Structure vs. Domain Blocks',
      rule: 'Core @caustic-ui/react ships only domain-agnostic Layout Primitives (11) and unified AppShell. Domain shells and SaaS templates live in the private caustic-pro repository outside the MIT Core release.',
    },
    {
      id: 'PL6',
      title: 'Grid-Track vs Page-Width Policy',
      rule: 'Custom CSS grid track templates (grid-cols-[...], grid-rows-[...]) are legitimate layout geometry, whereas outer page container widths must always use max-w-page-* tokens.',
    },
  ],
  layoutFamilies: [
    {
      group: 'Core Structural Primitives (11)',
      items: [
        {
          id: 'page-container',
          role: 'Centered page canvas with semantic widths and gutters',
          defaultWidth: 'page-lg',
        },
        {
          id: 'bento-grid',
          role: 'Asymmetric metric and feature grid in tray or standalone mode',
          defaultWidth: 'full',
        },
        {
          id: 'split-layout',
          role: 'Two-column responsive split with optional sticky column',
          defaultWidth: 'full',
        },
        {
          id: 'auto-grid',
          role: 'Zero-breakpoint intrinsic auto-fill/auto-fit grid constrained by shell width tokens',
          defaultWidth: 'full',
        },
        {
          id: 'resizable-split',
          role: 'Interactive draggable/keyboard split composing ResizeHandle with persistence',
          defaultWidth: 'full',
        },
        {
          id: 'scroll-rail',
          role: 'Horizontal scroll rail with snap, edge fade masks, and optional step controls',
          defaultWidth: 'full',
        },
        {
          id: 'cover',
          role: 'Optical vertical-centering frame with pinned top and bottom bands',
          defaultWidth: 'full',
        },
        {
          id: 'aspect-frame',
          role: 'Locked aspect-ratio media frame with Polar double bezel and corner overlays',
          defaultWidth: 'inherit',
        },
        {
          id: 'masonry-grid',
          role: 'Pure CSS multi-column masonry flow with item break protection',
          defaultWidth: 'full',
        },
        {
          id: 'overflow-cluster',
          role: 'ResizeObserver single-row chip cluster collapsing extras into +N Popover',
          defaultWidth: 'inherit',
        },
        {
          id: 'switcher',
          role: 'Container-query row-to-column switcher reacting to parent box width',
          defaultWidth: 'full',
        },
      ],
    },
    {
      group: 'Unified Application Shell (1)',
      items: [
        {
          id: 'app-shell',
          role: 'Collapsible sidebar + optional 60px AppShellRail, Electron connected/full-span chrome + trafficLightInset, standalone panel triggers, and trailing aside',
          defaultWidth: 'full',
        },
      ],
    },
    {
      group: 'Private Domain Blocks (caustic-pro, 12)',
      items: [
        {
          id: 'master-detail-shell',
          role: 'Independent scrollable list, detail, and optional inspector panes',
          defaultWidth: 'full',
        },
        {
          id: 'document-shell',
          role: 'Page tree, centered prose canvas, and 200px outline rail',
          defaultWidth: 'full',
        },
        {
          id: 'workbench-layout',
          role: 'Split prompt or editor pane beside live preview and bottom console',
          defaultWidth: 'full',
        },
        {
          id: 'auth-layout',
          role: 'Centered matte card or split form-and-media authentication',
          defaultWidth: 'page-narrow',
        },
        {
          id: 'wizard-layout',
          role: 'Multi-step flow with progress header, step body, and footer',
          defaultWidth: 'page-md',
        },
        {
          id: 'settings-layout',
          role: 'Sticky 220px section nav, narrow settings stack, and save bar',
          defaultWidth: 'page-lg',
        },
        {
          id: 'checkout-layout',
          role: 'Sticky order summary beside payment form and trust footer',
          defaultWidth: 'page-md',
        },
        {
          id: 'comparison-layout',
          role: 'Two-tone header, equal-height tier cards, matrix, and FAQ',
          defaultWidth: 'page-lg',
        },
        {
          id: 'status-page-layout',
          role: 'Centered uptime portal with health banner and incident log',
          defaultWidth: 'page-narrow',
        },
        {
          id: 'calendar-layout',
          role: 'Scheduling workspace with calendar rail, grid, and inspector',
          defaultWidth: 'full',
        },
        {
          id: 'diff-review-layout',
          role: 'Code or doc review with decision bar, file tree, and comments',
          defaultWidth: 'full',
        },
        {
          id: 'catalog-gallery-layout',
          role: 'Featured band, sticky facet filters, and responsive card grid',
          defaultWidth: 'page-xl',
        },
      ],
    },
  ],
};

function readPagePolicies(raw: unknown): PagePoliciesData {
  if (isObj(raw)) {
    if ('pagePolicies' in raw && isPagePoliciesData(raw.pagePolicies)) return raw.pagePolicies;
    if ('domains' in raw && isObj(raw.domains) && 'pagePolicies' in raw.domains) {
      const candidate: unknown = raw.domains.pagePolicies;
      if (isPagePoliciesData(candidate)) return candidate;
    }
  }
  return FALLBACK_PAGE_POLICIES;
}

const PAGE_POLICIES: PagePoliciesData = readPagePolicies(grammar);

const PAGE_WIDTH_BAR_PCT: Record<string, number> = {
  'page-narrow': 65,
  'page-md': 80,
  'page-lg': 90,
  'page-xl': 100,
  full: 100,
};
const grid =
  'grid grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*200)),1fr))] gap-12';
const card = 'rounded-md bg-surface p-14 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]';

/** A color from resolved token data, drawn over a checker so alpha stays visible. */
const rgba = (c: { hex: string; alpha: number }) =>
  `color-mix(in srgb, ${c.hex} ${Math.round(c.alpha * 100)}%, transparent)`;
function Swatch({ color, className = 'h-32 w-full' }: { color: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`checker block overflow-hidden rounded-sm shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)] ${className}`}
    >
      <span className="block size-full" style={{ background: color }} />
    </span>
  );
}

// ───────────────────────── Color primitives

/** What each hue step is for (FOUNDATION.md, Color). */
const stepRole: Record<string, string> = {
  50: 'Pale wash in the light theme',
  100: 'Face, and edge in the light theme',
  200: 'Text on dark backgrounds',
  300: 'Marks: dots, icons, charts',
  400: 'Fill that carries white text, and state marks in the light theme',
  500: 'Text on light backgrounds',
  600: 'Edge in the dark theme',
  800: 'Wash in the dark theme',
  900: 'Ink on surfaces',
};
const stepGrid = 'grid grid-cols-[repeat(auto-fill,minmax(calc(var(--spacing)*64),1fr))] gap-8';

/** One row of swatches: the primitive steps of a gray scale or a hue, read from the token source. */
function StepRow({ name, steps }: { name: string; steps: string[] }) {
  return (
    <div className={stepGrid}>
      {steps.map((s) => (
        <div key={s} className="grid min-w-0 gap-4">
          <Swatch color={`var(--cs-${name}-${s})`} className="h-48 w-full" />
          <span className="text-code-sm text-text tabular-nums">{s}</span>
          <span className="truncate font-mono text-code-sm text-text-tertiary">
            {T.primitiveHex[`${name}-${s}`]}
          </span>
        </div>
      ))}
    </div>
  );
}

function ColorPage() {
  const lightSteps = Object.keys(T.grayLight);
  const darkSteps = Object.keys(T.grayDark);
  return (
    <>
      <Section
        id="gray"
        title="Neutrals"
        description="Dedicated 11-step pure-monochrome neutral ladders in OKLCH lightness (chroma 0) for Light and Dark themes. Both scales run symmetrically from background and surfaces (50–300) to primary ink (950)."
      >
        <div className="grid gap-24">
          <div className="grid gap-8">
            <div className="flex flex-wrap items-baseline gap-8">
              <h3 className="m-0 font-ui text-title-sm">Light neutral</h3>
              <span className="font-mono text-code-sm text-text-tertiary">
                gray-light-* (50 surface → 950 ink)
              </span>
            </div>
            <StepRow name="gray-light" steps={lightSteps} />
          </div>
          <div className="grid gap-8">
            <div className="flex flex-wrap items-baseline gap-8">
              <h3 className="m-0 font-ui text-title-sm">Dark neutral</h3>
              <span className="font-mono text-code-sm text-text-tertiary">
                gray-dark-* (50 background → 950 ink)
              </span>
            </div>
            <StepRow name="gray-dark" steps={darkSteps} />
          </div>
        </div>
      </Section>
      <Section
        id="hues"
        title="Hues"
        description="Each step number plays the same role in every hue. State hues have the full set of steps. Category hues have only the steps they need."
      >
        <div className="grid gap-24">
          {Object.entries(T.hues).map(([name, [hue, steps]]) => (
            <div key={name} className="grid gap-8">
              <div className="flex flex-wrap items-baseline gap-8">
                <h3 className="m-0 font-ui text-title-sm capitalize">{name}</h3>
                <span className="font-ui text-body text-text-tertiary">hue {hue}°</span>
              </div>
              <StepRow name={name} steps={Object.keys(steps)} />
            </div>
          ))}
        </div>
      </Section>
      <Section id="step-roles" title="Step roles">
        <Bullets
          items={Object.entries(stepRole).map(([step, role]) => (
            <Fragment key={step}>
              <Mono>{step}</Mono> {role}
            </Fragment>
          ))}
        />
      </Section>
      <Section title="Usage">
        <Bullets
          items={[
            <Fragment key="semantic-tokens">
              Components read semantic tokens (<Mono>bg-surface</Mono>), never primitive steps.
            </Fragment>,
            'State hues (green, yellow, coral, blue) show state only. Category hues show category only. Do not use either as decoration.',
            'Agents have no color of their own. Do not mark an agent with a hue.',
          ]}
        />
      </Section>
    </>
  );
}

// ───────────────────────── Semantic colors

function SemanticPage() {
  const light = T.themes.light;
  const names = Object.keys(light);
  const groups = Object.entries(T.semanticGroups)
    .map(([id, title]) => ({ id, title, list: names.filter((n) => T.semanticGroupOf[n] === id) }))
    .filter((g) => g.list.length > 0);
  const cell = (theme: 'light' | 'dark', name: string) => {
    const c = T.resolved[theme][name];
    const ref = T.themes[theme][name];
    return (
      <div className="grid min-w-0 gap-4">
        <Swatch color={c ? rgba(c) : 'transparent'} />
        <span className="truncate font-mono text-code-sm text-text-secondary">{ref}</span>
        <span className="truncate font-mono text-code-sm text-text-tertiary">
          {c ? `${c.hex}${c.alpha < 1 ? ` at ${c.alpha}` : ''}` : ''}
        </span>
      </div>
    );
  };
  return (
    <>
      <p className="m-0 max-w-measure-prose font-ui text-prose text-text-secondary text-pretty">
        {names.length} roles. Each one points at a primitive per theme; light and dark are shown
        side by side regardless of the global theme.
      </p>
      {groups.map(({ id, title, list }) => (
        <Section key={id} id={id} title={title}>
          <div className="grid gap-8">
            {list.map((n) => (
              <div
                key={n}
                className={`${card} grid items-start gap-12 min-[700px]:grid-cols-[minmax(8rem,12rem)_1fr_1fr]`}
              >
                <div className="grid gap-4">
                  <Mono>{n}</Mono>
                  {T.semanticUse[n] ? (
                    <span className="font-ui text-small text-text-tertiary">
                      {T.semanticUse[n]}
                    </span>
                  ) : null}
                </div>
                <div className="grid grid-cols-2 gap-12 min-[700px]:col-span-2">
                  {cell('light', n)}
                  {cell('dark', n)}
                </div>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}

// ───────────────────────── Contrast

const contrastColumns: TableColumn[] = [
  { key: 'pair', header: 'Pair' },
  { key: 'sample', header: 'Sample' },
  { key: 'min', header: 'Required', align: 'end' },
  { key: 'ratio', header: 'Ratio', align: 'end' },
  { key: 'result', header: 'Result' },
  { key: 'note', header: 'Rule' },
];
const PAGE = 15;

function ContrastPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [page, setPage] = useState(1);
  const all = contrast.results;
  const failing = all.filter((r) => !r.pass && !r.warn).length;
  const warning = all.filter((r) => !r.pass && r.warn).length;
  const scoped = useMemo(
    () => all.filter((r) => r.theme === theme).map((r, i) => ({ id: `${theme}-${i}`, r })),
    [all, theme],
  );
  // The table keys rows by id only; renderCell reads each rule from resultById.
  const rows = useMemo<TableRow[]>(() => scoped.map(({ id }) => ({ id })), [scoped]);
  const resultById = useMemo(() => new Map(scoped.map(({ id, r }) => [id, r] as const)), [scoped]);
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE));
  const slice = rows.slice((page - 1) * PAGE, page * PAGE);
  const res = T.resolved[theme];
  const renderCell = (row: TableRow, col: TableColumn): ReactNode => {
    const r = resultById.get(row.id);
    if (!r) throw new Error(`no contrast rule for row ${row.id}`);
    switch (col.key) {
      case 'pair':
        return (
          <span className="font-mono text-code">
            {r.fg} <span className="text-text-tertiary">on</span> {r.bg}
          </span>
        );
      case 'sample': {
        const fg = res[r.fg];
        const bg = res[r.bg];
        return (
          <span
            className="inline-flex h-24 min-w-40 items-center justify-center rounded-sm px-8 font-ui text-body font-medium shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]"
            style={{ background: bg ? rgba(bg) : undefined, color: fg ? rgba(fg) : undefined }}
          >
            Aa
          </span>
        );
      }
      case 'min':
        return `${r.min}:1`;
      case 'ratio':
        return `${r.ratio.toFixed(2)}:1`;
      case 'result':
        return r.pass ? (
          <Badge tone="success" dot>
            Pass
          </Badge>
        ) : r.warn ? (
          <Badge tone="warning" dot>
            Warning
          </Badge>
        ) : (
          <Badge tone="danger" dot>
            Fail
          </Badge>
        );
      default:
        return <span className="text-text-secondary">{r.note}</span>;
    }
  };
  return (
    <>
      <Section
        id="rules"
        title="Rules"
        description={`${all.length} checks across both themes; ${failing === 0 ? 'none fails' : `${failing} fail`}${warning > 0 ? `, ${warning} miss a minimum and are reported as warnings` : ''}. A failing rule stops the token build. A warning is reported and does not.`}
      >
        <div className="flex flex-wrap items-center gap-12">
          <SegmentedControl
            aria-label="Theme"
            value={theme}
            onValueChange={(v) => {
              if (isTheme(v)) {
                setTheme(v);
                setPage(1);
              }
            }}
          >
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
          </SegmentedControl>
          <Badge tone={failing === 0 ? 'success' : 'danger'} dot>
            {failing === 0 ? 'No failures' : `${failing} failing`}
          </Badge>
        </div>
        <Table
          aria-label={`Contrast rules, ${theme}`}
          columns={contrastColumns}
          rows={slice}
          renderCell={renderCell}
          page={page}
          pageCount={pageCount}
          onPageChange={setPage}
          pagerLabel="Contrast pages"
          summary={`${rows.length} rules in ${theme}`}
        />
      </Section>
      <Section title="Thresholds">
        <Bullets
          items={[
            'These pairs fail the build, each at 4.5:1: primary, secondary and tertiary text on the surfaces they are used on (including a selected or pressed row), the label on the primary button, the label on a status fill (including the canvas selection label), info text on the canvas ruler band, code on a diff line, initials on a category mark (avatar), and the canvas smart guide label.',
            'Every other pair is measured and reported as a warning without failing the build: status text on its wash and on surfaces, syntax colors on the code surface, text on sunken and selected rows, ink on category faces (4.5:1), and status marks, category marks and the focus ring (3:1).',
            'A new color pairing needs a rule in tokens.mjs before it ships. Components use color only through tokens.',
          ]}
        />
      </Section>
    </>
  );
}

// ───────────────────────── Typography

const samples: Record<string, string> = {
  ui: 'Sphinx of black quartz, judge my vow',
  mono: '--cs-color-surface-inverse',
};

const MEASURE_SPECIMENS: Record<string, { maxClass: string; use: string; sample: string }> = {
  narrow: {
    maxClass: 'max-w-measure-narrow',
    use: 'Dialog descriptions, card descriptions, compact callouts',
    sample:
      'Confirm before rotating the workspace signing secret. Active tokens expire immediately across connected deployments.',
  },
  body: {
    maxClass: 'max-w-measure-body',
    use: 'Section descriptions, settings guidance, general UI paragraphs',
    sample:
      'Caustic uses solid opaque surfaces and ink contrast to separate hierarchy cleanly without translucent materials or decorative borders.',
  },
  prose: {
    maxClass: 'max-w-measure-prose',
    use: 'Long-form reading, agent responses, documentation prose',
    sample:
      'Every token pair in the color system is verified against OKLCH contrast thresholds in both Light and Dark themes before the package builds, keeping reading surfaces calm over long sessions.',
  },
};

const INK_TIER_CLASS: Record<string, string> = {
  text: 'text-text',
  'text-secondary': 'text-text-secondary',
  'text-tertiary': 'text-text-tertiary',
  'text-placeholder': 'text-text-placeholder',
  'text-disabled': 'text-text-disabled',
};

const PAIRING_TABLE_ROWS = [
  { name: 'Event ingestion', meta: 'us-east-1', requests: '1,482,910', latency: '18 ms' },
  { name: 'Webhook relay', meta: 'eu-central-1', requests: '428,304', latency: '24 ms' },
  { name: 'Billing ledger', meta: 'global', requests: '92,140', latency: '31 ms' },
] as const;

function PairingSpecimen({ id }: { id: string }) {
  switch (id) {
    case 'editorial-2-tone':
      return (
        <div className="grid gap-0 rounded-md bg-bg p-24">
          <span className="font-ui text-title-lg font-normal text-text text-balance">
            Real-time usage metering
          </span>
          <span className="font-ui text-title-lg font-normal text-text-secondary text-pretty">
            Built for calm billing consoles
          </span>
        </div>
      );
    case 'control-settings-row':
      return (
        <div className="grid gap-16 rounded-md bg-bg p-24">
          <div className="grid gap-4">
            <span className="font-ui text-body font-medium text-text">Webhook endpoint</span>
            <span className="font-ui text-small font-normal text-text-secondary text-pretty">
              Signed payloads are delivered over HTTPS with automatic exponential retries.
            </span>
          </div>
          <Input
            aria-label="Webhook endpoint example"
            defaultValue="https://hooks.example.com/v2/events"
          />
        </div>
      );
    case 'kpi-metric-card':
      return (
        <div className="grid gap-16 rounded-md bg-bg p-24">
          <div className="grid gap-4">
            <span className="font-ui text-small font-medium text-text-secondary">
              Monthly recurring volume
            </span>
            <span className="font-ui text-stat font-normal text-text tabular-nums">$48,920</span>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <Badge size="xs" tone="success">
              +14.2%
            </Badge>
            <span className="font-ui text-small font-normal text-text-tertiary">
              Compared to the previous 30-day cycle
            </span>
          </div>
        </div>
      );
    default:
      return (
        <div className="overflow-x-auto rounded-md bg-bg px-16 py-8">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="py-8 pr-12 font-ui text-caption font-medium text-text-secondary">
                  Pipeline
                </th>
                <th className="py-8 pr-12 text-right font-ui text-caption font-medium text-text-secondary">
                  Events
                </th>
                <th className="py-8 text-right font-ui text-caption font-medium text-text-secondary">
                  P95 latency
                </th>
              </tr>
            </thead>
            <tbody>
              {PAIRING_TABLE_ROWS.map((row) => (
                <tr
                  key={row.name}
                  className="h-row-md border-b border-border-subtle last:border-b-0"
                >
                  <td className="py-6 pr-12">
                    <div className="grid gap-2">
                      <span className="font-ui text-body font-normal text-text">{row.name}</span>
                      <span className="font-ui text-small font-normal text-text-tertiary">
                        {row.meta}
                      </span>
                    </div>
                  </td>
                  <td className="py-6 pr-12 text-right font-ui text-body font-normal text-text tabular-nums">
                    {row.requests}
                  </td>
                  <td className="py-6 text-right font-ui text-body font-normal text-text-secondary tabular-nums">
                    {row.latency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function readCompactStep(entry: object): { sizePx: number; lineHeightPx: number } | undefined {
  if (!('compactBelow720Px' in entry)) return undefined;
  const step: unknown = entry.compactBelow720Px;
  if (
    typeof step === 'object' &&
    step !== null &&
    'sizePx' in step &&
    'lineHeightPx' in step &&
    typeof step.sizePx === 'number' &&
    typeof step.lineHeightPx === 'number'
  ) {
    return { sizePx: step.sizePx, lineHeightPx: step.lineHeightPx };
  }
  return undefined;
}

function TypographyPage() {
  const { TL1, TL2, TL3, TL4 } = G.typography;
  const ligatureRoles = new Set<string>(TL4.ligatureSuppression.roles);
  const scaleGroups = [
    {
      id: 'roles',
      title: `General (${TL1.minFloorPx}px floor, ${TL1.uiScale.length} roles)`,
      description: `Use text-<role> to set size, line height, weight and tracking together. ${TL1.responsiveRule} Roles at or above ${TL4.ligatureSuppression.fromSizePx}px suppress ligatures (liga 0).`,
      items: TL1.uiScale,
    },
    {
      id: 'code',
      title: 'Code',
      description: TL4.monospaceRule,
      items: TL1.codeScale,
    },
  ];
  return (
    <>
      <Section
        id="families"
        title="Families"
        description="One sans-serif for everything people read. A monospace face only for code."
      >
        <div className={grid}>
          {(['ui', 'mono'] as const).map((k) => (
            <div key={k} className={`${card} grid gap-4`}>
              <span className="font-ui text-body font-medium">font-{k}</span>
              <span className="text-title-sm" style={{ fontFamily: `var(--cs-font-${k})` }}>
                Aa Gg 한글 123
              </span>
              <span className="truncate font-mono text-code-sm text-text-tertiary">
                {T.font[k]?.split(',')[0]}
              </span>
            </div>
          ))}
        </div>
      </Section>
      {scaleGroups.map((group) => (
        <Section key={group.id} id={group.id} title={group.title} description={group.description}>
          <div className="grid gap-8">
            {group.items.map((entry) => {
              const isHeading = ligatureRoles.has(entry.role);
              const compactStep = readCompactStep(entry);
              return (
                <div
                  key={entry.role}
                  className={`${card} grid items-center gap-12 min-[900px]:grid-cols-[15rem_minmax(0,1fr)]`}
                >
                  <div className="grid gap-4">
                    <div className="flex flex-wrap items-center gap-8">
                      <Mono>text-{entry.role}</Mono>
                      {compactStep ? (
                        <Badge size="xs" variant="soft">
                          {`<${TL1.responsiveBreakpointPx}px: ${compactStep.sizePx}/${compactStep.lineHeightPx}`}
                        </Badge>
                      ) : null}
                    </div>
                    <span className="text-code-sm text-text-tertiary tabular-nums">
                      {entry.sizePx}/{entry.lineHeightPx}, weight {entry.weight}, tracking{' '}
                      {entry.trackingEm}em
                    </span>
                  </div>
                  <div
                    className="min-w-0 break-words text-text"
                    style={{
                      font: `var(--cs-text-${entry.role}, ${entry.weight} ${entry.sizePx}px/${entry.lineHeightPx}px var(--cs-font-${entry.family}))`,
                      letterSpacing: `var(--cs-text-${entry.role}-tracking, ${entry.trackingEm}em)`,
                      fontVariantLigatures: isHeading ? 'none' : undefined,
                      fontFeatureSettings: isHeading ? '"liga" 0, "ss01"' : undefined,
                    }}
                  >
                    {samples[entry.family] ?? samples.ui}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>
      ))}
      <Section
        id="ink-weights"
        title={TL2.title}
        description="Hierarchy comes from size, measure, and four-tier ink contrast with regular (400) and medium (500) weights only. Heavy weights are banned."
      >
        <div className="grid gap-16">
          <div className="grid gap-12 min-[760px]:grid-cols-2">
            <div className={`${card} grid content-start gap-8`}>
              <div className="flex items-center justify-between gap-8">
                <span className="font-ui text-body font-medium text-text">
                  Regular ({TL2.weights.regular.value})
                </span>
                <Mono>{TL2.weights.regular.utility}</Mono>
              </div>
              <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                {TL2.weights.regular.uses}
              </p>
            </div>
            <div className={`${card} grid content-start gap-8`}>
              <div className="flex items-center justify-between gap-8">
                <span className="font-ui text-body font-medium text-text">
                  Medium ({TL2.weights.medium.value})
                </span>
                <Mono>{TL2.weights.medium.utility}</Mono>
              </div>
              <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                {TL2.weights.medium.uses}
              </p>
            </div>
          </div>
          <div className={`${card} flex flex-wrap items-center justify-between gap-12`}>
            <span className="font-ui text-small font-medium text-text">Banned weights</span>
            <div className="flex flex-wrap items-center gap-8">
              {TL2.weights.banned.map((w) => (
                <Badge key={w} size="sm" tone="danger" variant="soft">
                  {w}
                </Badge>
              ))}
            </div>
          </div>
          <div className={`${card} grid gap-16`}>
            <div className="grid gap-4">
              <span className="font-ui text-body font-medium text-text">
                4-Tier Ink Hierarchy (+ disabled)
              </span>
              <span className="font-ui text-small text-text-secondary text-pretty">
                {TL2.slotSpecificityRule}
              </span>
            </div>
            <div className="grid gap-8">
              {TL2.inkHierarchy.map((ink) => (
                <div
                  key={ink.token}
                  className="grid items-baseline gap-8 border-b border-border-subtle pb-8 last:border-b-0 last:pb-0 min-[760px]:grid-cols-[12rem_minmax(0,1fr)]"
                >
                  <div className="flex items-center gap-8">
                    <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
                      0{ink.tier}
                    </span>
                    <Mono>{ink.token}</Mono>
                  </div>
                  <div className="grid gap-2">
                    <span
                      className={`font-ui text-body ${INK_TIER_CLASS[ink.token] ?? 'text-text'}`}
                    >
                      Calm monochrome typography in tier {ink.tier} ({ink.token})
                    </span>
                    <span className="font-ui text-small text-text-tertiary text-pretty">
                      {ink.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-8 rounded-md bg-bg p-16">
              <span className="font-ui text-caption font-medium text-text-secondary">
                Live text-placeholder specimen
              </span>
              <div className="max-w-measure-narrow">
                <Input
                  aria-label="Placeholder ink example"
                  placeholder="Search workspace tokens or components..."
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section id="pairings" title={TL3.title} description={TL3.rule}>
        <div className="grid gap-16">
          {TL3.pairings.map((pairing) => {
            const tertiarySlot = 'tertiarySlot' in pairing ? pairing.tertiarySlot : undefined;
            return (
              <div key={pairing.code} className={`${card} grid gap-16`}>
                <div className="flex flex-wrap items-center justify-between gap-8">
                  <div className="flex flex-wrap items-center gap-8">
                    <Badge size="xs" variant="soft">
                      {pairing.code}
                    </Badge>
                    <h3 className="m-0 font-ui text-title-sm font-medium text-text text-balance">
                      {pairing.name}
                    </h3>
                  </div>
                  <Mono>{pairing.gapRule}</Mono>
                </div>
                <PairingSpecimen id={pairing.id} />
                <div className="grid gap-6 border-t border-border-subtle pt-12">
                  <div className="grid gap-4 min-[760px]:grid-cols-[8rem_minmax(0,1fr)]">
                    <span className="font-ui text-caption font-medium text-text-secondary">
                      Primary slot
                    </span>
                    <span className="font-mono text-code-sm text-text">{pairing.primarySlot}</span>
                  </div>
                  <div className="grid gap-4 min-[760px]:grid-cols-[8rem_minmax(0,1fr)]">
                    <span className="font-ui text-caption font-medium text-text-secondary">
                      Secondary slot
                    </span>
                    <span className="font-mono text-code-sm text-text-secondary">
                      {pairing.secondarySlot}
                    </span>
                  </div>
                  {tertiarySlot ? (
                    <div className="grid gap-4 min-[760px]:grid-cols-[8rem_minmax(0,1fr)]">
                      <span className="font-ui text-caption font-medium text-text-secondary">
                        Supporting slot
                      </span>
                      <span className="font-mono text-code-sm text-text-tertiary">
                        {tertiarySlot}
                      </span>
                    </div>
                  ) : null}
                  <p className="m-0 font-ui text-small text-text-tertiary text-pretty">
                    {pairing.notes}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
      <Section
        id="wrapping"
        title="Text wrapping & kickers"
        description="Apply text-balance to headings, text-pretty to prose and descriptions, and tracking-kicker to uppercase eyebrows."
      >
        <div className="grid gap-12 min-[760px]:grid-cols-2">
          <div className={`${card} grid content-start gap-12`}>
            <div className="flex items-center justify-between gap-8">
              <Mono>text-balance</Mono>
              <Badge variant="soft">title-sm to display-lg</Badge>
            </div>
            <div className="grid gap-6 rounded-sm bg-bg-sunken p-16">
              <p className="m-0 max-w-[24ch] font-ui text-title font-normal text-text text-balance">
                Calm, neutral interfaces built for focused product work
              </p>
              <p
                lang="ko"
                className="m-0 max-w-[22ch] font-ui text-title-sm font-medium text-text-secondary text-balance"
              >
                한글 제목에서도 어절 단위 균형을 유지합니다
              </p>
            </div>
            <span className="font-ui text-small text-text-tertiary text-pretty">
              {TL4.headingWrap}
            </span>
          </div>
          <div className={`${card} grid content-start gap-12`}>
            <div className="flex items-center justify-between gap-8">
              <Mono>text-pretty</Mono>
              <Badge variant="soft">prose, descriptions, messages</Badge>
            </div>
            <div className="rounded-sm bg-bg-sunken p-16">
              <p className="m-0 max-w-measure-narrow font-ui text-body text-text-secondary text-pretty">
                Descriptions, dialog copy, and agent responses use pretty wrapping so the final line
                never leaves an isolated trailing word hanging at the edge of the column.
              </p>
            </div>
            <span className="font-ui text-small text-text-tertiary text-pretty">
              {TL4.descriptionWrap}
            </span>
          </div>
        </div>
        <div className={`${card} grid gap-12`}>
          <div className="flex flex-wrap items-center justify-between gap-8">
            <Mono>{TL4.kickerTracking.token}</Mono>
            <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
              Latin {TL4.kickerTracking.latinEm}em / Korean {TL4.kickerTracking.koreanEm}em
            </span>
          </div>
          <div className="grid gap-12 rounded-sm bg-bg-sunken p-16 min-[760px]:grid-cols-2">
            <div className="grid gap-4">
              <span className="font-ui text-caption font-medium tracking-kicker uppercase text-text-secondary">
                Design Grammar v2
              </span>
              <span className="font-ui text-small text-text-tertiary">
                English uppercase kicker uses +{TL4.kickerTracking.latinEm}em tracking.
              </span>
            </div>
            <div lang="ko" className="grid gap-4">
              <span className="font-ui text-caption font-medium tracking-kicker text-text-secondary">
                디자인 문법 시스템
              </span>
              <span className="font-ui text-small text-text-tertiary">
                한국어 키커는 0em 자간과 word-break: keep-all을 유지합니다.
              </span>
            </div>
          </div>
        </div>
      </Section>
      <Section
        id="measure"
        title="Reading measure"
        description="Cap line lengths across three semantic tiers rather than writing ad-hoc column widths."
      >
        <div className="grid gap-12">
          {Object.entries(TL4.measureTokens).map(([tierKey, width]) => {
            const spec = MEASURE_SPECIMENS[tierKey];
            if (!spec) return null;
            return (
              <div key={tierKey} className={`${card} grid gap-10`}>
                <div className="flex flex-wrap items-center justify-between gap-8">
                  <div className="flex flex-wrap items-center gap-8">
                    <Mono>measure-{tierKey}</Mono>
                    <Badge variant="soft">{width}</Badge>
                  </div>
                  <span className="font-ui text-small text-text-tertiary">{spec.use}</span>
                </div>
                <div className="grid gap-6">
                  <div
                    aria-hidden
                    className={`${spec.maxClass} h-4 w-full rounded-full bg-border-strong`}
                  />
                  <p
                    className={`${spec.maxClass} m-0 font-ui text-body text-text-secondary text-pretty`}
                  >
                    {spec.sample}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
      <Section title="Usage">
        <Bullets
          items={[
            `Minimum functional type size is ${TL1.minFloorPx}px (caption 12/16). ${TL1.responsiveRule}`,
            `Only two weights are legal: ${TL2.weights.regular.value} (${TL2.weights.regular.utility}) and ${TL2.weights.medium.value} (${TL2.weights.medium.utility}). ${TL2.weights.banned.join(', ')} are banned.`,
            `Roles at or above ${TL4.ligatureSuppression.fromSizePx}px (${TL4.ligatureSuppression.roles.join(', ')}) suppress standard ligatures (${TL4.ligatureSuppression.cssRule}).`,
            TL4.tabularNumeralsRule,
            TL4.hangulRule,
          ]}
        />
      </Section>
    </>
  );
}

// ───────────────────────── Space, radius, sizes

const specRow =
  'grid grid-cols-[8rem_3.5rem_1fr] items-center gap-12 max-[520px]:grid-cols-[9rem_3rem_1fr]';

const ESCALATION_COPY: Record<string, { label: string; cue: string }> = {
  space: {
    label: '1. Space first',
    cue: 'Start with open rhythm on bg-bg (gap-24 / gap-48) whenever proximity alone makes grouping clear.',
  },
  surface: {
    label: '2. Surface contrast',
    cue: 'Lift peer groups onto opaque bg-surface sheets (M2 / M3) with no default outline border.',
  },
  hairline: {
    label: '3. 1px Hairline',
    cue: 'Reach for a 1px border-border-subtle rule only when equal bands or same-luminance sheets require a seam.',
  },
};

const SURFACE_PAD_UTILITY: Record<string, string> = {
  'card-sm': 'p-card-sm',
  card: 'p-card',
  panel: 'p-panel',
  section: 'py-section',
  'section-lg': 'py-section-lg',
  page: 'px-page',
  'pad-control-x': 'px-pad-control-x',
  'pad-control-y': 'py-pad-control-y',
};

function SpacePage() {
  const { BL1, BL2, BL3 } = G.boundary;
  const { SL1, SL2, SL3, SL4 } = G.spatial;
  const { moodInvariants, archetypes, antiPatterns } = G.composition;
  const entries = Object.entries(T.space).toSorted((a, b) => a[1] - b[1]);
  return (
    <>
      <Section
        id="boundary-escalation"
        title={`Boundary Escalation (${BL1.title}) & Hairlines`}
        description={BL1.rule}
      >
        <div className="grid gap-12 min-[760px]:grid-cols-3">
          {BL1.escalationOrder.map((step, index) => {
            const copy = ESCALATION_COPY[step];
            return (
              <div key={step} className={`${card} grid content-start gap-12`}>
                <div className="flex items-center justify-between gap-8">
                  <Badge size="xs" variant="soft">
                    Step {index + 1}
                  </Badge>
                  <Mono>{step}</Mono>
                </div>
                {step === 'space' ? (
                  <div className="grid gap-24 rounded-sm bg-bg p-16">
                    <div className="h-8 w-2/3 rounded-full bg-border-strong" />
                    <div className="h-8 w-1/2 rounded-full bg-border-strong" />
                  </div>
                ) : step === 'surface' ? (
                  <div className="grid gap-8 rounded-sm bg-bg p-12">
                    <div className="rounded-md bg-surface p-12 font-ui text-caption text-text-secondary">
                      Opaque bg-surface on bg-bg
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-12 rounded-sm bg-bg p-16">
                    <span className="font-ui text-caption text-text-secondary">Band A</span>
                    <div className="border-t border-border-subtle pt-12 font-ui text-caption text-text-secondary">
                      Band B (1:1 rule)
                    </div>
                  </div>
                )}
                <div className="grid gap-4">
                  <span className="font-ui text-body font-medium text-text">
                    {copy ? copy.label : step}
                  </span>
                  <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                    {copy ? copy.cue : ''}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <Bullets items={BL1.neverDuplicate} />
        <div className="grid gap-12 min-[760px]:grid-cols-2">
          <div className={`${card} grid content-start gap-8`}>
            <div className="flex items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">
                Symmetric band divider (BL3)
              </span>
              <Badge size="xs" variant="soft">
                {BL3.symmetricBandRule.gapPx}px / {BL3.symmetricBandRule.paddingTopPx}px
              </Badge>
            </div>
            <Mono>{BL3.symmetricBandRule.classes}</Mono>
            <p className="m-0 font-ui text-small text-text-secondary text-pretty">
              {BL3.symmetricBandRule.rule}
            </p>
          </div>
          <div className={`${card} grid content-start gap-8`}>
            <div className="flex items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">
                Divided footer bleed (BL3)
              </span>
              <Mono>{BL3.dividedFooterBleed.verticalPadToken}</Mono>
            </div>
            <Mono>{BL3.dividedFooterBleed.bleedFormula}</Mono>
            <p className="m-0 font-ui text-small text-text-secondary text-pretty">
              {BL3.dividedFooterBleed.rule}
            </p>
            <div className="flex flex-wrap gap-8">
              {Object.entries(BL3.dividedFooterBleed.bleedTokens).map(([name, px]) => (
                <Chip key={name}>
                  {name} {px}px
                </Chip>
              ))}
            </div>
          </div>
          <div className={`${card} grid content-start gap-8`}>
            <span className="font-ui text-body font-medium text-text">Resting card borders</span>
            <p className="m-0 font-ui text-small text-text-secondary text-pretty">
              {BL3.cardBorderRule}
            </p>
          </div>
          <div className={`${card} grid content-start gap-8`}>
            <span className="font-ui text-body font-medium text-text">Table header hairlines</span>
            <p className="m-0 font-ui text-small text-text-secondary text-pretty">
              {BL3.tableHeaderRule}
            </p>
          </div>
        </div>
      </Section>

      <Section id="surface-gap-matrix" title={`BL2: ${BL2.title}`} description={BL2.rule}>
        <div className="overflow-x-auto rounded-md bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Mode
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Surfaces
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Outer Bezel
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Gap
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Inner Pad
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Concentric
                </th>
              </tr>
            </thead>
            <tbody>
              {BL2.modes.map((mode) => (
                <tr key={mode.code} className="border-b border-border-subtle last:border-b-0">
                  <td className="whitespace-nowrap px-16 py-12">
                    <div className="flex items-center gap-8">
                      <Badge size="xs" variant="soft">
                        {mode.code}
                      </Badge>
                      <span className="font-ui text-body font-medium text-text">{mode.name}</span>
                    </div>
                  </td>
                  <td className="px-16 py-12 font-ui text-small text-text-secondary">
                    {mode.surfaces}
                  </td>
                  <td className="whitespace-nowrap px-16 py-12 font-mono text-code-sm text-text tabular-nums">
                    {mode.outerBezelPx !== null
                      ? `${mode.outerBezelPx}px (${mode.outerBezelToken ?? ''})`
                      : 'none'}
                  </td>
                  <td className="px-16 py-12 font-mono text-code-sm text-text">{mode.gapTokens}</td>
                  <td className="whitespace-nowrap px-16 py-12 font-mono text-code-sm text-text tabular-nums">
                    {mode.innerPadPx !== null
                      ? `${mode.innerPadPx}px (${mode.innerPadToken ?? ''})`
                      : 'none'}
                  </td>
                  <td className="px-16 py-12 font-ui text-small text-text-tertiary">
                    {mode.concentricRule}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-16 min-[900px]:grid-cols-3">
          <div className="grid content-start gap-12">
            <div className="flex items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">M1 Unframed</span>
              <Mono>gap-24</Mono>
            </div>
            <div className="grid gap-24 rounded-lg border border-border-subtle bg-bg p-24">
              <div className="grid gap-4">
                <span className="font-ui text-body font-medium text-text">Event metering</span>
                <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                  Open 24px whitespace separates peers directly on bg-bg.
                </p>
              </div>
              <div className="grid gap-4 border-t border-border-subtle pt-24">
                <span className="font-ui text-body font-medium text-text">Automated invoicing</span>
                <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                  Symmetric 1:1 hairlines divide equal bands without cards.
                </p>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-12">
            <div className="flex items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">M2 Standalone Matte</span>
              <Mono>gap-16 + p-card</Mono>
            </div>
            <div className="grid gap-16 rounded-lg bg-bg-sunken p-16">
              <div className="grid gap-4 rounded-md bg-surface p-card">
                <span className="font-ui text-body font-medium text-text">Active meters</span>
                <span className="font-ui text-small text-text-secondary">
                  Opaque bg-surface sheet, no outline border, 24px p-card.
                </span>
              </div>
              <div className="grid gap-4 rounded-md bg-surface p-card">
                <span className="font-ui text-body font-medium text-text">Billing cycles</span>
                <span className="font-ui text-small text-text-secondary">
                  Separated by 16px grid gap (24px editorial).
                </span>
              </div>
            </div>
          </div>

          <div className="grid content-start gap-12">
            <div className="flex items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">M3 Framed Bento Shell</span>
              <Mono>p-4 + gap-4</Mono>
            </div>
            <div className="rounded-lg border border-border-subtle bg-bg-sunken p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-16 rounded-md bg-surface p-card">
                  <div className="grid gap-4">
                    <span className="font-ui text-small font-medium text-text-secondary">
                      Net volume
                    </span>
                    <span className="font-ui text-title font-normal text-text tabular-nums">
                      $18,420
                    </span>
                  </div>
                  <span className="font-ui text-caption text-text-tertiary">p-card (24px)</span>
                </div>
                <div className="grid gap-16 rounded-md bg-surface p-card">
                  <div className="grid gap-4">
                    <span className="font-ui text-small font-medium text-text-secondary">
                      Events
                    </span>
                    <span className="font-ui text-title font-normal text-text tabular-nums">
                      42.8M
                    </span>
                  </div>
                  <span className="font-ui text-caption text-text-tertiary">lg to md corners</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="relationship-matrix" title={`SL3: ${SL3.title}`} description={SL3.rule}>
        <div className={`${card} flex flex-wrap items-center justify-between gap-12`}>
          <div className="grid gap-4">
            <span className="font-ui text-body font-medium text-text">
              SL2: {SL2.title} ({`>= ${SL2.minTierJumpRatio}x`} tier jump,{' '}
              {`${SL2.lockupToControlJumpRatio}x`} lockup to control)
            </span>
            <span className="font-ui text-small text-text-secondary text-pretty">{SL2.rule}</span>
          </div>
          <Mono>{SL2.lockupToControlExample}</Mono>
        </div>
        <div className="overflow-x-auto rounded-md bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Relationship
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Tier
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Product Default
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Spacious
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Compact
                </th>
              </tr>
            </thead>
            <tbody>
              {SL3.matrix.map((row) => (
                <tr key={row.id} className="border-b border-border-subtle last:border-b-0">
                  <td className="px-16 py-10 font-ui text-body text-text">{row.relationship}</td>
                  <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text-secondary">
                    {row.tier}
                  </td>
                  <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text tabular-nums">
                    {row.productDefault}
                  </td>
                  <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text-secondary tabular-nums">
                    {row.spacious}
                  </td>
                  <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text-tertiary tabular-nums">
                    {row.compact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="canonical-scale" title={`SL4: ${SL4.title}`} description={SL4.rule}>
        <div className="grid gap-8">
          {Object.entries(SL4.semanticGapAliases).map(([alias, px]) => (
            <div
              key={alias}
              className={`${card} grid items-center gap-12 min-[760px]:grid-cols-[12rem_4rem_minmax(0,1fr)]`}
            >
              <Mono>
                gap-{alias} / p-{px}
              </Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
              <span
                aria-hidden
                className="h-12 max-w-full rounded-xs bg-border-strong"
                style={{ width: Math.max(px, 2) }}
              />
            </div>
          ))}
        </div>
        <div className={grid}>
          {Object.entries(SL4.surfacePaddingsPx).map(([name, px]) => (
            <div key={name} className={`${card} grid content-start gap-8`}>
              <div className="flex items-center justify-between gap-8">
                <Mono>{SURFACE_PAD_UTILITY[name] ?? name}</Mono>
                <Badge variant="soft">{px}px</Badge>
              </div>
              <span className="font-mono text-code-sm text-text-tertiary">{name}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="margin-exemptions" title={`SL1: ${SL1.title}`} description={SL1.rule}>
        <div className={`${card} flex flex-wrap items-center justify-between gap-12`}>
          <span className="font-ui text-small font-medium text-text">
            Forbidden sibling utilities
          </span>
          <div className="flex flex-wrap gap-8">
            {SL1.forbiddenSiblingUtilities.map((util) => (
              <Badge key={util} size="sm" tone="danger" variant="soft">
                {util}
              </Badge>
            ))}
          </div>
        </div>
        <div className="grid gap-12 min-[760px]:grid-cols-2">
          {SL1.legalMarginExemptions.map((ex, index) => (
            <div key={ex.id} className={`${card} grid content-start gap-8`}>
              <div className="flex items-center justify-between gap-8">
                <span className="font-ui text-body font-medium text-text">
                  {index + 1}. {ex.id}
                </span>
                <Badge size="xs" variant="soft">
                  Legal exemption
                </Badge>
              </div>
              <Mono>{ex.pattern}</Mono>
              <p className="m-0 font-ui text-small text-text-secondary text-pretty">{ex.purpose}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="composition-playbook"
        title="Creative Composition Playbook (CG)"
        description="Five non-negotiable Mood Invariants hold brand coherence while seven Generative Composition Archetypes and eight Anti-Patterns guide expressive layout design."
      >
        <div className="grid gap-12">
          <h3 className="m-0 font-ui text-title-sm font-medium text-text">Five Mood Invariants</h3>
          <div className="grid gap-8">
            {moodInvariants.map((inv, index) => (
              <div
                key={inv.id}
                className={`${card} grid gap-8 min-[760px]:grid-cols-[2.5rem_minmax(0,1fr)] min-[760px]:items-start`}
              >
                <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
                  0{index + 1}
                </span>
                <div className="grid gap-4">
                  <span className="font-ui text-body font-medium text-text">{inv.title}</span>
                  <p className="m-0 max-w-measure-body font-ui text-small text-text-secondary text-pretty">
                    {inv.rule}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-12">
          <h3 className="m-0 font-ui text-title-sm font-medium text-text">
            Seven Generative Composition Archetypes
          </h3>
          <div className="grid gap-12 min-[760px]:grid-cols-2">
            {archetypes.map((arch) => (
              <div key={arch.id} className={`${card} grid content-start gap-10`}>
                <div className="flex flex-wrap items-center justify-between gap-8">
                  <span className="font-ui text-body font-medium text-text">{arch.name}</span>
                  <Badge size="xs" variant="soft">
                    {arch.surfaceMode}
                  </Badge>
                </div>
                <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                  {arch.summary}
                </p>
                <div className="grid gap-4 border-t border-border-subtle pt-10">
                  <Mono>{arch.spatialSignature}</Mono>
                  <span className="font-ui text-caption text-text-tertiary text-pretty">
                    Best for: {arch.bestFor}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-12">
          <h3 className="m-0 font-ui text-title-sm font-medium text-text">
            Eight Creative Anti-Patterns
          </h3>
          <div className="grid gap-12 min-[760px]:grid-cols-2">
            {antiPatterns.map((ap) => (
              <div key={ap.id} className={`${card} grid content-start gap-8`}>
                <div className="flex flex-wrap items-center justify-between gap-8">
                  <span className="font-ui text-body font-medium text-text">{ap.name}</span>
                  <Badge size="xs" tone="danger" variant="soft">
                    Violates {ap.violates}
                  </Badge>
                </div>
                <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                  {ap.symptom}
                </p>
                <p className="m-0 border-t border-border-subtle pt-8 font-ui text-small text-text text-pretty">
                  Remedy: {ap.remedy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="page-layouts"
        title="Page Layouts & Shells (PL1-PL6)"
        description={PAGE_POLICIES.summary}
      >
        <div className="grid gap-12">
          <h3 className="m-0 font-ui text-title-sm font-medium text-text">
            PL1 Page Width Tiers (max-w-page-*)
          </h3>
          <div className="overflow-x-auto rounded-md bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                    Token
                  </th>
                  <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                    Width
                  </th>
                  <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                    Proportion
                  </th>
                  <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                    Primary use
                  </th>
                </tr>
              </thead>
              <tbody>
                {PAGE_POLICIES.pageWidths.map((tier) => (
                  <tr key={tier.token} className="border-b border-border-subtle last:border-b-0">
                    <td className="whitespace-nowrap px-16 py-10">
                      <Mono>{tier.token === 'full' ? 'max-w-none' : `max-w-${tier.token}`}</Mono>
                    </td>
                    <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text tabular-nums">
                      {tier.rem === tier.px ? tier.rem : `${tier.rem} (${tier.px})`}
                    </td>
                    <td className="w-160 px-16 py-10">
                      <span
                        aria-hidden
                        className="block h-8 rounded-full bg-border-strong"
                        style={{ width: `${PAGE_WIDTH_BAR_PCT[tier.token] ?? 80}%` }}
                      />
                    </td>
                    <td className="px-16 py-10 font-ui text-small text-text-secondary text-pretty">
                      {tier.useCase}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-12">
          <h3 className="m-0 font-ui text-title-sm font-medium text-text">
            Six Layout &amp; Shell Policies (PL1-PL6)
          </h3>
          <div className="grid gap-12 min-[760px]:grid-cols-2">
            {PAGE_POLICIES.policies.map((policy) => (
              <div key={policy.id} className={`${card} grid content-start gap-8`}>
                <div className="flex flex-wrap items-center gap-8">
                  <Badge size="xs" variant="soft">
                    {policy.id}
                  </Badge>
                  <span className="font-ui text-body font-medium text-text">{policy.title}</span>
                </div>
                <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                  {policy.rule}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-16">
          <div className="grid gap-4">
            <h3 className="m-0 font-ui text-title-sm font-medium text-text">
              32-Component Layout &amp; Shell Directory
            </h3>
            <p className="m-0 max-w-measure-body font-ui text-small text-text-secondary text-pretty">
              Start with an App Shell for viewport chrome, place a SaaS Purpose Layout inside its
              main stage, and compose bands, grids, and scroll panes with Core Structural
              Primitives.
            </p>
          </div>
          <div className="grid gap-16">
            {PAGE_POLICIES.layoutFamilies.map((family) => (
              <div key={family.group} className="grid gap-10">
                <div className="flex flex-wrap items-center justify-between gap-8">
                  <span className="font-ui text-body font-medium text-text">{family.group}</span>
                  <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
                    {family.items.length} components
                  </span>
                </div>
                <div className="grid gap-10 min-[760px]:grid-cols-2">
                  {family.items.map((item) => (
                    <a
                      key={item.id}
                      href={hrefFor.component(item.id)}
                      className={`${card} grid content-start gap-6 no-underline transition-colors duration-quick hover:bg-fill-hover`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-8">
                        <Mono>{item.id}</Mono>
                        <Badge size="xs" variant="soft">
                          {item.defaultWidth}
                        </Badge>
                      </div>
                      <span className="font-ui text-small text-text-secondary text-pretty">
                        {item.role}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="scale"
        title="Raw Pixel Scale"
        description="The full numeric pixel allowlist (p-12 is 12px). Intermediate steps (2, 6, 10, 14, 20, 28, 36, 40, 44, 56, 80) support micro-geometry and component internals; values outside this list have no utility class."
      >
        <div className="grid gap-6">
          {entries.map(([k, px]) => (
            <div key={k} className={specRow}>
              <Mono>p-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
              <span
                aria-hidden
                className="h-12 max-w-full rounded-xs bg-border-strong"
                style={{ width: Math.max(px, 1) }}
              />
            </div>
          ))}
        </div>
      </Section>
      <Section
        id="insets"
        title="Container insets"
        description="Synced 1:1 with unified surface paddings: compact matches card-sm (16px) and regular matches card/panel (24px)."
      >
        <div className={grid}>
          {Object.entries(T.inset).map(([k, [x, y]]) => (
            <div key={k} className={card}>
              <Mono>inset-{k}</Mono>
              <p className="m-0 font-ui text-body text-text-secondary tabular-nums">
                {x}px horizontal, {y}px vertical
              </p>
            </div>
          ))}
        </div>
      </Section>
      <Section
        id="lines"
        title="Line widths"
        description="Hairlines, inset lines and icon strokes only. Never use them as spacing."
      >
        <div className="flex flex-wrap gap-6">
          {Object.entries(T.stroke)
            .toSorted((a, b) => a[1] - b[1])
            .map(([k, px]) => (
              <Chip key={k}>{px}px</Chip>
            ))}
        </div>
      </Section>
    </>
  );
}

/** CSS corner-shape is newer than the React style types, so this style type adds it. */
type CornerStyle = CSSProperties & { cornerShape?: string | undefined };

/** One radius sample: a square with the token as its corner radius. */
const tile = (name: string, px: number, varName: string) => {
  const style: CornerStyle = {
    borderRadius: `var(${varName})`,
    cornerShape: px === 999 ? undefined : 'squircle',
  };
  return (
    <div key={name} className="grid justify-items-start gap-6">
      <span aria-hidden className="size-72 bg-fill-selected" style={style} />
      <Mono>{name}</Mono>
      <span className="text-code-sm text-text-tertiary tabular-nums">
        {px === 999 ? 'full' : `${px}px`}
      </span>
    </div>
  );
};

function RadiusPage() {
  const { GL1, GL2 } = G.geometry;
  const scale = Object.entries(T.radius).toSorted((a, b) => a[1] - b[1]);
  const studio = Object.entries(T.studio).filter(([k]) => k.endsWith('radius'));
  return (
    <>
      <Section
        id="scale"
        title={`GL1: ${GL1.title}`}
        description={`Cards use md (14px). Where CSS corner-shape is supported (Chromium 139+), corners are squircles multiplied by ${GL1.squircleMultiplier}x; elsewhere the fallback multiplier is ${GL1.fallbackScale}x. ${GL1.fullRadiusRule}`}
      >
        <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-16">
          {scale.map(([k, px]) => tile(`rounded-${k}`, px, `--cs-radius-${k}`))}
        </div>
      </Section>
      <Section
        id="concentric"
        title={`GL2: ${GL2.title}`}
        description={`${GL2.formula}. ${GL2.slidingThumbSyncRule}`}
      >
        <div className="flex flex-wrap gap-8">
          {Object.entries(GL2.concentricInnerRadius).map(([outer, inner]) => (
            <Chip key={outer}>
              {outer} to {inner}
            </Chip>
          ))}
        </div>
      </Section>
      <Section
        id="shell"
        title="Shell radii"
        description="Named radii for the window, panel, toolbar and toast shells. Each is a fixed integer drawn like the scale above."
      >
        <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-16">
          {studio.map(([k, px]) => tile(k.replace('-radius', ''), px, `--cs-studio-${k}`))}
        </div>
      </Section>
    </>
  );
}

const FOUR_SIZES = ['xs', 'sm', 'md', 'lg'] as const;

function formatHeights(heightsPx: Record<string, number | undefined>): string {
  return Object.entries(heightsPx)
    .filter((entry): entry is [string, number] => typeof entry[1] === 'number')
    .map(([step, px]) => `${step} ${px}px`)
    .join(', ');
}

function SizesPage() {
  const { compact } = useSettings();
  const { SZ1, SZ2, SZ3 } = G.sizing;
  const sz = (name: string) => T.size[name] ?? {};
  const groups = (['field', 'control'] as const).map((g) => ({ g, keys: Object.keys(sz(g)) }));
  const comp = Object.entries(T.size.component ?? {});
  const [q, setQ] = useState('');
  const [standaloneEnv, setStandaloneEnv] = useState('production');
  const [inlineEnv, setInlineEnv] = useState('production');
  const shown = comp.filter(([k]) => k.includes(q.toLowerCase()));
  const badgeFamily = SZ1.families.find((f) => f.id === 'static-badge');
  const chipFamily = SZ1.families.find((f) => f.id === 'interactive-chip');
  return (
    <>
      <Section id="families" title={`SZ1: ${SZ1.title}`} description={SZ1.rule}>
        <div className="overflow-x-auto rounded-md bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Family
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Scale
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Default
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Compact
                </th>
                <th className="px-16 py-10 font-ui text-caption font-medium text-text-secondary">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {SZ1.families.map((fam) => (
                <tr key={fam.id} className="border-b border-border-subtle last:border-b-0">
                  <td className="whitespace-nowrap px-16 py-10 font-ui text-body font-medium text-text">
                    {fam.name}
                  </td>
                  <td className="px-16 py-10 font-mono text-code-sm text-text tabular-nums">
                    {formatHeights(fam.heightsPx)}
                  </td>
                  <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text-secondary">
                    {fam.defaultSize}
                  </td>
                  <td className="whitespace-nowrap px-16 py-10 font-mono text-code-sm text-text-tertiary tabular-nums">
                    {fam.compactDeltaPx !== null ? `${fam.compactDeltaPx}px` : 'n/a'}
                  </td>
                  <td className="px-16 py-10 font-ui text-small text-text-secondary text-pretty">
                    {fam.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="control"
        title="Field & Button Ladder (28 / 32 / 36 / 40, md = 36px)"
        description={`Fields, buttons, icon buttons, and pickers share the 28 / 32 / 36 / 40 ladder (md = 36px) so adjacent controls align 1:1. Density is ${compact ? 'compact (-4px)' : 'regular'}.`}
      >
        <div className={`${card} grid gap-12`}>
          {FOUR_SIZES.map((s) => (
            <div
              key={s}
              className="grid items-center gap-12 min-[760px]:grid-cols-[8rem_minmax(0,1fr)_auto]"
            >
              <div className="flex items-center gap-8">
                <Mono>size=&quot;{s}&quot;</Mono>
                <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
                  {sz('field')[s]}px
                </span>
              </div>
              <Input
                size={s}
                aria-label={`Field size ${s}`}
                placeholder={`Input ${s} (${sz('field')[s]}px)`}
              />
              <Button size={s} variant={s === 'md' ? 'solid' : 'soft'}>
                Button {s}
              </Button>
            </div>
          ))}
        </div>
        <div className={grid}>
          {groups.map(({ g, keys }) => (
            <div key={g} className={`${card} grid gap-8`}>
              <span className="font-ui text-body font-medium">{g}</span>
              {keys.map((k) => (
                <div key={k} className="grid grid-cols-[4.5rem_1fr] items-center gap-12">
                  <span className="text-code-sm text-text-secondary tabular-nums">
                    {g}-{k}
                    <br />
                    <span className="text-text-tertiary">
                      {sz(g)[k]} / {sz(`${g}-compact`)[k]}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="block rounded-sm bg-fill-pressed shadow-[inset_0_0_0_1px_var(--cs-color-border)]"
                    style={{ height: `var(--cs-${g}-${k})` }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="m-0 font-ui text-small text-text-tertiary">
          Values shown as regular / compact.
        </p>
      </Section>

      <Section
        id="badge-vs-chip"
        title="Static Badge (20/24/28/32) vs Interactive Chip (24/28/32/36)"
        description="Badges are static status and count pills starting at 20px; Chips are interactive filter, toggle, and removable pills starting at the 24px hit-target floor."
      >
        <div className="grid gap-16 min-[760px]:grid-cols-2">
          <div className={`${card} grid content-start gap-16`}>
            <div className="grid gap-4">
              <div className="flex items-center justify-between gap-8">
                <span className="font-ui text-body font-medium text-text">
                  {badgeFamily ? badgeFamily.name : 'Static Badge'}
                </span>
                <Mono>20 / 24 / 28 / 32px</Mono>
              </div>
              <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                {badgeFamily ? badgeFamily.notes : ''}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-12 rounded-md bg-bg p-16">
              {FOUR_SIZES.map((s) => (
                <div key={s} className="grid justify-items-center gap-6">
                  <Badge size={s} tone="success" dot>
                    Active {s}
                  </Badge>
                  <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
                    {s} ({badgeFamily ? badgeFamily.heightsPx[s] : ''}px)
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${card} grid content-start gap-16`}>
            <div className="grid gap-4">
              <div className="flex items-center justify-between gap-8">
                <span className="font-ui text-body font-medium text-text">
                  {chipFamily ? chipFamily.name : 'Interactive Chip'}
                </span>
                <Mono>24 / 28 / 32 / 36px</Mono>
              </div>
              <p className="m-0 font-ui text-small text-text-secondary text-pretty">
                {chipFamily ? chipFamily.notes : ''}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-12 rounded-md bg-bg p-16">
              {FOUR_SIZES.map((s) => (
                <div key={s} className="grid justify-items-center gap-6">
                  <CausticChip size={s} defaultPressed={s === 'sm'}>
                    Filter {s}
                  </CausticChip>
                  <span className="font-mono text-code-sm text-text-tertiary tabular-nums">
                    {s} ({chipFamily ? chipFamily.heightsPx[s] : ''}px)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="contextual-scaling" title={`SZ2: ${SZ2.title}`} description={SZ2.rule}>
        <div className="grid gap-16">
          <div className={`${card} grid gap-12`}>
            <div className="flex flex-wrap items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">
                Standalone md controls (36px)
              </span>
              <Badge size="xs" variant="soft">
                36px default
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-12 rounded-md bg-bg p-16">
              <div className="w-200 max-w-full">
                <Input
                  size="md"
                  aria-label="Standalone workspace slug"
                  defaultValue="caustic-prod"
                />
              </div>
              <div className="w-160 max-w-full">
                <Select
                  size="md"
                  aria-label="Standalone deployment environment"
                  value={standaloneEnv}
                  onValueChange={setStandaloneEnv}
                >
                  <SelectOption value="production">Production</SelectOption>
                  <SelectOption value="staging">Staging</SelectOption>
                  <SelectOption value="preview">Preview</SelectOption>
                </Select>
              </div>
              <Button size="md" variant="soft">
                Rotate key
              </Button>
            </div>
          </div>

          <div className="grid gap-12">
            <div className="flex flex-wrap items-center justify-between gap-8">
              <span className="font-ui text-body font-medium text-text">
                Same md props inside SettingsList + SettingsRow layout=&quot;inline&quot; (32px)
              </span>
              <Badge size="xs" tone="info" variant="soft">
                Auto downshift: 36px to 32px
              </Badge>
            </div>
            <SettingsList label="Contextual inline scaling demo">
              <SettingsRow
                layout="inline"
                label="Workspace slug"
                description="Identical size='md' Input automatically renders at 32px inside an inline row."
              >
                <Input
                  size="md"
                  aria-label="Inline workspace slug"
                  defaultValue="caustic-prod"
                  className="w-200 max-w-full"
                />
              </SettingsRow>
              <SettingsRow
                layout="inline"
                label="Target environment"
                description="Identical size='md' Select steps down from 36px to 32px without manual prop overrides."
              >
                <Select
                  size="md"
                  aria-label="Inline deployment environment"
                  value={inlineEnv}
                  onValueChange={setInlineEnv}
                  className="w-160 max-w-full"
                >
                  <SelectOption value="production">Production</SelectOption>
                  <SelectOption value="staging">Staging</SelectOption>
                  <SelectOption value="preview">Preview</SelectOption>
                </Select>
              </SettingsRow>
              <SettingsRow
                layout="inline"
                label="Signing secret"
                description="Identical size='md' Button matches the 32px inline row rhythm."
              >
                <Button size="md" variant="soft">
                  Rotate key
                </Button>
              </SettingsRow>
            </SettingsList>
          </div>

          <div className={`${card} grid gap-8`}>
            <div className="flex flex-wrap items-center justify-between gap-8">
              <span className="font-ui text-small font-medium text-text">
                Zero-specificity CSS remap
              </span>
              <div className="flex flex-wrap gap-8">
                {Object.entries(SZ2.stepDownPx).map(([k, step]) => (
                  <Chip key={k}>
                    {k}: {step.from}px to {step.to}px
                  </Chip>
                ))}
              </div>
            </div>
            <Mono>{SZ2.selector}</Mono>
            <span className="font-mono text-code-sm text-text-tertiary">{SZ2.tokenRemap}</span>
          </div>
        </div>
      </Section>

      <Section
        id="rows"
        title="Row heights"
        description='List rows and table rows match 14/21 body text and 36px default controls. A table row is row-md (36px); data-density="compact" steps rows down by 4px.'
      >
        <div className="flex flex-wrap items-end gap-20">
          {Object.entries(sz('row')).map(([k, px]) => (
            <div key={k} className="grid justify-items-center gap-6">
              <span
                aria-hidden
                className="w-48 rounded-sm bg-fill-pressed shadow-[inset_0_0_0_1px_var(--cs-color-border)]"
                style={{ height: px }}
              />
              <Mono>row-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="icon"
        title={`SZ3: ${SZ3.title}`}
        description={`${SZ3.iconBoxRule} ${SZ3.multiLineAlignment}`}
      >
        <div className="flex flex-wrap items-end gap-20">
          {Object.entries(SZ3.iconScalePx).map(([k, px]) => (
            <div key={k} className="grid justify-items-center gap-6">
              <span aria-hidden className="rounded-xs bg-text" style={{ width: px, height: px }} />
              <Mono>icon-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
            </div>
          ))}
        </div>
        <div className="grid gap-12 min-[760px]:grid-cols-2">
          <div className={`${card} grid content-start gap-8`}>
            <Mono>items-start + h-[1lh]</Mono>
            <div className="flex items-start gap-8 rounded-sm bg-bg p-12">
              <span className="inline-flex h-[1lh] shrink-0 items-center justify-center text-text-secondary">
                <Info size={16} aria-hidden />
              </span>
              <p className="m-0 font-ui text-body text-text text-pretty">
                Multi-line copy keeps the leading icon anchored optically to the first line cap
                height instead of drifting between lines.
              </p>
            </div>
          </div>
          <div className={`${card} grid content-start gap-8`}>
            <div className="flex flex-wrap items-center gap-8">
              <Chip>Hit floor &gt;= {SZ3.hitTargetFloorPx}px</Chip>
              <Chip>box-sizing: {SZ3.boxSizingInvariant}</Chip>
            </div>
            <p className="m-0 font-ui text-small text-text-secondary text-pretty">
              Every interactive target meets the {SZ3.hitTargetFloorPx}px floor (min-h-hit /
              min-w-hit), and global {SZ3.boxSizingInvariant} ensures 1px borders never inflate
              coupled heights.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="shell-dimensions"
        title="PL2: Shell Chrome Proportions (--cs-shell-*)"
        description="Fixed chrome dimensions (48 / 60 / 220 / 248 / 320 / 360 / 320 / 200) shared across App Shells, Pane columns, and sticky headers so application chrome stays consistent across every workspace."
      >
        <div className="grid gap-8">
          {PAGE_POLICIES.shellDimensions.map((dim) => (
            <div
              key={dim.token}
              className={`${card} grid items-center gap-12 min-[760px]:grid-cols-[12rem_4rem_minmax(0,1fr)]`}
            >
              <div className="grid gap-2">
                <Mono>{dim.token}</Mono>
                <span className="font-mono text-code-sm text-text-tertiary">{dim.cssVar}</span>
              </div>
              <span className="font-mono text-code-sm text-text tabular-nums">{dim.px}px</span>
              <div className="grid min-w-0 gap-6">
                <span
                  aria-hidden
                  className="block h-10 max-w-full rounded-xs bg-border-strong"
                  style={{ width: `${Math.round((dim.px / 360) * 100)}%` }}
                />
                <span className="font-ui text-small text-text-secondary text-pretty">
                  {dim.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="component"
        title="Component dimensions"
        description={`${comp.length} named sizes components read as utilities (h-switch-md-h, w-dialog-md…).`}
      >
        <div className="max-w-288">
          <Input
            aria-label="Filter sizes"
            placeholder="Filter, e.g. switch"
            value={q}
            onValueChange={setQ}
          />
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-x-16 gap-y-4">
          {shown.map(([k, px]) => (
            <div
              key={k}
              className="flex items-baseline justify-between gap-8 border-b border-border-subtle py-4"
            >
              <Mono>{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

// ───────────────────────── Elevation & surfaces

/** What each documented shadow is for (FOUNDATION.md, Depth). */
const shadowUse: Record<string, string> = {
  edge: '1px inset line in place of a border (cards)',
  'edge-strong': 'Emphasized inset line',
  outline: '1px outer line (selection)',
  divider: 'Line below a header band',
  sm: 'Elements raised slightly',
  md: 'Menus, popovers, floating bars',
  lg: 'Dialogs, sheets',
};

function ElevationPage() {
  const { theme } = useSettings();
  const levels = Object.keys(shadowUse).filter((k) => k in T.elevation.light);
  const named = Object.keys(T.elevation.light).filter((k) => !(k in shadowUse));
  return (
    <>
      <Section
        id="levels"
        title="Levels"
        description={`Strings below are the ${theme} values; switch the theme in the top bar to compare. Resting elements use shadow-edge. Floating elements use one elevation shadow. Never both on one element.`}
      >
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-20 rounded-lg bg-bg-sunken p-20">
          {levels.map((k) => (
            <div key={k} className="grid gap-8">
              <div
                className="grid h-80 place-items-center rounded-md bg-surface font-mono text-code text-text-secondary"
                style={{ boxShadow: `var(--cs-elevation-${k})` }}
              >
                shadow-{k}
              </div>
              <span className="font-ui text-small text-text-secondary">{shadowUse[k]}</span>
              <span className="break-words font-mono text-code-sm text-text-tertiary">
                {T.elevation[theme][k]}
              </span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="other" title="Other names">
        <div className="flex flex-wrap gap-6">
          {named.map((k) => (
            <Chip key={k}>shadow-{k}</Chip>
          ))}
        </div>
        <Bullets
          items={[
            'Keyboard focus uses shadow-focus. Fields show their own focus with focus-field.',
            'The numbered and named shadows read the nearest level. thumb, thumb-sm and thumb-swatch are component geometry.',
          ]}
        />
      </Section>
    </>
  );
}

function SurfacesPage() {
  const tiles = [
    { name: 'bg-sunken', cls: 'bg-bg-sunken', note: 'Wells, code blocks, tracks' },
    { name: 'bg', cls: 'bg-bg', note: 'Page background' },
    { name: 'surface', cls: 'bg-surface', note: 'Cards, panels, fields' },
    { name: 'surface-raised', cls: 'bg-surface-raised', note: 'Floating surfaces' },
    { name: 'surface-muted', cls: 'bg-surface-muted', note: 'Pale fill for a quiet control' },
    {
      name: 'surface-inverse',
      cls: 'bg-surface-inverse text-text-inverse',
      note: 'Deep fill, the primary button',
    },
  ];
  return (
    <>
      <Section
        id="depths"
        title="Depths and fills"
        description="Four surface depths, from bg-sunken up to surface-raised, and two fills. Every surface is opaque."
      >
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,10rem),1fr))] gap-12">
          {tiles.map((t) => (
            <div
              key={t.name}
              className={`${t.cls} grid h-96 content-end gap-2 rounded-md p-12 shadow-[inset_0_0_0_1px_var(--cs-color-border)]`}
            >
              <span className="font-ui text-body font-medium">{t.name}</span>
              <span className="font-ui text-small opacity-80">{t.note}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="rules" title="Rules">
        <Bullets
          items={[
            'No translucent surfaces and no backdrop blur. A floating surface is a solid fill with one elevation shadow.',
            'A resting surface shows depth with a 1px edge. A floating surface shows it with a shadow. Never both.',
            'Hover, pressed and selected states are translucent layers (fill-hover, fill-pressed, fill-selected) laid over the surface below. There is no per-surface variant.',
          ]}
        />
      </Section>
    </>
  );
}

// ───────────────────────── Motion

const demoDurations = ['quick', 'swift', 'base', 'gentle', 'slow'] as const;
const demoEasings = ['standard', 'out', 'in-out', 'drawer', 'snappy', 'spring', 'bounce'] as const;
/** Narrows a control's string value to one of the listed options, so no cast is needed. */
const isOneOf = <T extends string>(options: readonly T[], value: string): value is T =>
  options.some((o) => o === value);
// A spring has no curve in the source (the build turns it into linear()); its label says how it is set.
const durationUse: Record<string, string> = {
  instant: 'No motion',
  quick: 'Immediate response (hover, press), and exit',
  swift: 'Short transitions, small elements appearing',
  base: 'Standard transitions',
  gentle: 'Large areas or large elements',
  slow: 'The slowest transition',
};
const easingUse: Record<string, string> = {
  standard: 'Color, size and changes that stay on screen',
  out: 'Appearance',
  'in-out': 'Movement within the screen',
  drawer: 'Sheets and side panels',
  in: 'Disappearance',
  'spring-soft': 'Soft overshoot, only on directly manipulated inputs such as the slider thumb',
  linear: 'Constant rate',
};
const easeLabel = (k: string) => {
  const s = T.motion.spring[k];
  return s
    ? `spring, stiffness ${s.stiffness}, ζ ${s.damping}`
    : (T.motion.easing[k] ?? '').slice(0, 40);
};

function MotionPage() {
  const [dur, setDur] = useState<(typeof demoDurations)[number]>('base');
  const [ease, setEase] = useState<(typeof demoEasings)[number]>('out');
  const [on, setOn] = useState(false);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dotStyle: CSSProperties = {
    left: on ? 'calc(100% - 2.25rem)' : '0.25rem',
    transition: reduced ? 'none' : `left var(--cs-duration-${dur}) var(--cs-ease-${ease})`,
  };
  const maxFinite = T.motion.duration.slow ?? 1; // the largest non-loop duration
  return (
    <>
      <Section
        id="demo"
        title="Try it"
        description="Pick a duration and an easing, then play. With reduced motion on, the dot jumps instead of travelling."
      >
        <div className={`${card} grid grid-cols-[minmax(0,1fr)] gap-16`}>
          <div className="flex min-w-0 flex-wrap items-center gap-16">
            <div className="max-w-full overflow-x-auto">
              <SegmentedControl
                aria-label="Duration"
                size="xs"
                value={dur}
                onValueChange={(v) => {
                  if (isOneOf(demoDurations, v)) setDur(v);
                }}
              >
                {demoDurations.map((d) => (
                  <SegmentedControlItem key={d} value={d}>
                    {d}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
            <div className="max-w-full overflow-x-auto">
              <SegmentedControl
                aria-label="Easing"
                size="xs"
                value={ease}
                onValueChange={(v) => {
                  if (isOneOf(demoEasings, v)) setEase(v);
                }}
              >
                {demoEasings.map((d) => (
                  <SegmentedControlItem key={d} value={d}>
                    {d}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>
            <Button variant="soft" size="sm" onClick={() => setOn((o) => !o)}>
              Play
            </Button>
          </div>
          <div className="relative h-40 rounded-md bg-bg-sunken">
            <span
              aria-hidden
              data-testid="motion-dot"
              className="absolute top-4 size-32 rounded-full bg-surface-inverse shadow-1"
              style={dotStyle}
            />
          </div>
          <p className="m-0 font-mono text-code-sm text-text-tertiary">
            {T.motion.duration[dur]}ms, {easeLabel(ease)}
            {reduced ? ', reduced motion: no transition' : ''}
          </p>
        </div>
      </Section>
      <Section
        id="durations"
        title="Durations"
        description="Six steps for transitions and responses, then names for repeating motion. An exit runs at about 60% of its enter."
      >
        <div className="grid gap-12">
          {Object.entries(T.motion.duration).map(([k, ms]) => (
            <div
              key={k}
              className="grid grid-cols-[9rem_4rem_1fr] items-start gap-12 max-[520px]:grid-cols-[7rem_3.5rem_1fr]"
            >
              <Mono>duration-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{ms}ms</span>
              <span className="grid min-w-0 gap-4">
                <span
                  aria-hidden
                  className="block h-8 rounded-full bg-surface-inverse"
                  style={{ width: `${Math.min(100, (ms / maxFinite) * 100)}%`, minWidth: 2 }}
                />
                {durationUse[k] ? (
                  <span className="font-ui text-small text-text-tertiary">{durationUse[k]}</span>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="easings" title="Easings">
        <div className="grid gap-6">
          {Object.entries(T.motion.easing).map(([k, v]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[8rem_1fr]">
              <Mono>ease-{k}</Mono>
              <span className="grid gap-2">
                {easingUse[k] ? (
                  <span className="font-ui text-small text-text-secondary">{easingUse[k]}</span>
                ) : null}
                <span className="break-all font-mono text-code-sm text-text-tertiary">
                  {v.length > 90 ? `${v.slice(0, 90)}…` : v}
                </span>
              </span>
            </div>
          ))}
        </div>
        <Bullets
          items={[
            'Under prefers-reduced-motion, or with data-motion="reduce" on the root, all animation and transition stop.',
            'Repeating motion is only for indicators of running work. Do not repeat it as decoration.',
            'Nothing passes its target, except directly manipulated inputs through ease-spring-soft.',
          ]}
        />
      </Section>
      <Section
        id="springs"
        title="Springs"
        description="Springs move position, size and scale. Colors and opacity use curves. Each spring is a curve plus a settle time, so ease-<name> and duration-<name> always pair. Every spring has mass 1 and damping ratio 1, so none overshoots. bounce keeps its name and does not bounce."
      >
        <div className="grid gap-6">
          {Object.entries(T.motion.spring).map(([k, s]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]">
              <Mono>spring-{k}</Mono>
              <span className="font-mono text-code-sm text-text-tertiary">
                stiffness {s.stiffness}, ζ {s.damping}
              </span>
            </div>
          ))}
        </div>
      </Section>
      <Section
        id="scale"
        title="Scale, shift and stagger"
        description="Press scales an element down by 2%. Hover never changes size or position. An element that appears starts at the enter scale and moves by the enter shift. List items stagger in sequence."
      >
        <div className="grid gap-6">
          {Object.entries(T.motion.scale).map(([k, n]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]">
              <Mono>scale-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{n}</span>
            </div>
          ))}
          {Object.entries(T.motion.shift).map(([k, px]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]">
              <Mono>shift-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
            </div>
          ))}
          <div className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]">
            <Mono>stagger</Mono>
            <span className="text-code-sm text-text-tertiary tabular-nums">
              {T.motion.stagger.step}ms per item, at most {T.motion.stagger.max} items
            </span>
          </div>
        </div>
      </Section>
    </>
  );
}

// ───────────────────────── Icons

const ORB_STATES = ['connecting', 'listening', 'working'] as const;
const ORB_TONES = ['ink', 'success', 'warning', 'danger', 'info'] as const;
const ORB_TONE_CLASS: Record<(typeof ORB_TONES)[number], string> = {
  ink: 'text-text',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
};

function IconsPage() {
  const [run, setRun] = useState(0);
  return (
    <>
      <Section
        id="dot-orb"
        title="DotOrb and ProgressOrb"
        description="Dotted orbs for agent states and statuses. A graphic: write the state in words beside it. Sizes 12, 14 and 16 fill icon slots, 20 sits inline with text, 24 and 32 are the large rings. The status tones take their hue from the text colour."
      >
        <div className="grid gap-16">
          {ORB_STATES.map((state) => (
            <div key={state} className="flex flex-wrap items-center gap-24">
              <span className="w-96">
                <Mono>{state}</Mono>
              </span>
              {ORB_TONES.map((tone) => (
                <span key={tone} className="grid justify-items-center gap-6">
                  <DotOrb
                    state={state}
                    tone={tone}
                    size={20}
                    kind="mark"
                    className={ORB_TONE_CLASS[tone]}
                  />
                  <span className="font-mono text-code-sm text-text-tertiary">{tone}</span>
                </span>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-24">
            <span className="w-96">
              <Mono>ProgressOrb</Mono>
            </span>
            <ProgressOrb size="sm" />
            <ProgressOrb size="md" />
          </div>
        </div>
      </Section>
      <Section
        id="drawn-check"
        title="DrawnCheck"
        description="A check that draws its stroke on the render where the state changes. Checkbox uses it."
      >
        <div className="flex items-center gap-24">
          <span key={run} className="size-24 text-success">
            <DrawnCheck draw={run > 0} strokeWidth={2} className="size-24" />
          </span>
          <Button size="sm" variant="soft" onClick={() => setRun((n) => n + 1)}>
            Draw again
          </Button>
        </div>
      </Section>
      <Section
        id="kind-glyph"
        title="KindGlyph"
        description="Plugin kind marks on a 12-unit grid, 1px stroke at every size."
      >
        <div className="grid gap-16">
          {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
            <div key={size} className="flex flex-wrap items-center gap-24">
              <span className="w-96">
                <Mono>{size}</Mono>
              </span>
              {CATEGORY_KINDS.map((kind) => (
                <span key={kind} className="grid justify-items-center gap-6">
                  <KindGlyph kind={kind} size={size} title={kind} />
                  <span className="font-mono text-code-sm text-text-tertiary">{kind}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

// ───────────────────────── Page switch

const bodies: Record<string, { lead: string; view: () => ReactNode }> = {
  color: {
    lead: 'A gray scale and nine hues, written as OKLCH values. Components read semantic tokens, not these steps.',
    view: ColorPage,
  },
  semantic: { lead: 'Role-named colors for light and dark, side by side.', view: SemanticPage },
  contrast: {
    lead: 'Contrast is a build gate. A rule that misses its minimum stops the token build; a warning does not.',
    view: ContrastPage,
  },
  typography: {
    lead: '12px-floor type scale, 400/500 weight governance, four-tier ink hierarchy, and four canonical typographic pairings (TL1-TL4).',
    view: TypographyPage,
  },
  space: {
    lead: 'Design Grammar v2: Boundary Escalation, 3-Mode Surface-Gap Inversion, Spatial Decision Matrix, Polar 10-step ladder, Creative Composition Playbook, and Page Layout Policies (BL / SL / CG / PL).',
    view: SpacePage,
  },
  radius: {
    lead: 'Seven 1.65x squircle radius tokens, universal concentricInnerRadius map, and shell radii (GL1-GL2).',
    view: RadiusPage,
  },
  sizes: {
    lead: 'Six coupled sizing families, 28/32/36/40 field-button ladder, Badge vs Chip comparison, contextual inline SettingsRow downshift, and Shell Chrome Proportions (SZ1-SZ3, PL2).',
    view: SizesPage,
  },
  elevation: {
    lead: 'Inset lines for resting elements and three elevation shadows for floating ones.',
    view: ElevationPage,
  },
  surfaces: {
    lead: 'Four opaque depths and two fills. Depth comes from one cue per element.',
    view: SurfacesPage,
  },
  icons: {
    lead: 'Animated and custom icons: the agent orbs, the drawn check and the plugin kind marks.',
    view: IconsPage,
  },
  motion: {
    lead: 'Durations, curves and springs, with a demo that honors reduced motion.',
    view: MotionPage,
  },
};

export function FoundationPage({ slug }: { slug: string }): JSX.Element {
  const meta = foundationPages.find((p) => p.slug === slug);
  const body = bodies[slug];
  if (!meta || !body)
    return (
      <Page>
        <PageHeader title="Not found" lead={`There is no foundation page “${slug}”.`} />
      </Page>
    );
  const View = body.view;
  return (
    <Page>
      <PageHeader
        eyebrow={<>Foundation, tokens {T.meta.version}</>}
        title={meta.title}
        lead={body.lead}
      />
      <View />
    </Page>
  );
}
