import { Fragment, useMemo, useState, type CSSProperties, type ReactNode, type JSX } from 'react';
import tokens from '@caustic-ui/tokens/tokens';
import contrast from '@caustic-ui/tokens/contrast';
import {
  Badge,
  Button,
  Input,
  SegmentedControl,
  SegmentedControlItem,
  Table,
  type TableColumn,
  type TableRow,
} from '@caustic-ui/react';
import { CATEGORY_KINDS, DrawnCheck, KindGlyph } from '@caustic-ui/react/icons';
import { DotOrb, ProgressOrb } from '@caustic-ui/react/orbs';
import { foundationPages } from '../data.ts';
import { isTheme, useSettings } from '../settings.tsx';
import { Bullets, Chip, Mono, Page, PageHeader, Section } from '../ui.tsx';

const T = tokens;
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
  const grayText = Object.keys(T.gray);
  return (
    <>
      <Section
        id="gray"
        title="Gray"
        description="Neutral steps in OKLCH lightness with chroma 0. The lighter the shade, the smaller the number. The gaps between steps are intentional: a step exists only when a role needs it."
      >
        <StepRow name="gray" steps={grayText} />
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
      <p className="m-0 max-w-[66ch] font-ui text-prose text-text-secondary">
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

const samples = {
  ui: 'Sphinx of black quartz, judge my vow',
  mono: '--cs-color-surface-inverse',
} as const;
const roleGroups = [
  { title: 'General', family: 'ui' },
  { title: 'Code', family: 'mono' },
] as const;

function TypographyPage() {
  const roles = Object.entries(T.type);
  const ko = T.hangul.tracking[0]?.[1];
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
      {roleGroups.map(({ title, family }) => {
        const list = roles.filter(([, r]) => r[0] === family);
        return (
          <Section
            key={family}
            id={family === 'ui' ? 'roles' : 'code'}
            title={title}
            description={
              family === 'ui'
                ? `${roles.length} roles in two groups. Use text-<role> as a utility; it sets size, line height, weight and tracking together.`
                : 'Monospace roles for code blocks, command lines and paths. Numbers and names that are not code inherit the parent family; use tabular-nums to line digits up.'
            }
          >
            <div className="grid gap-8">
              {list.map(([role, [fam, size, lh, weight, tracking]]) => (
                <div
                  key={role}
                  className={`${card} grid items-center gap-8 min-[900px]:grid-cols-[13rem_minmax(0,1fr)]`}
                >
                  <div className="grid gap-2">
                    <Mono>text-{role}</Mono>
                    <span className="text-code-sm text-text-tertiary tabular-nums">
                      {size}/{lh}, weight {weight}, tracking {tracking}em
                    </span>
                  </div>
                  <div
                    className="min-w-0 break-words text-text"
                    style={{
                      font: `var(--cs-text-${role})`,
                      letterSpacing: `var(--cs-text-${role}-tracking)`,
                    }}
                  >
                    {samples[fam]}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        );
      })}
      <Section title="Usage">
        <Bullets
          items={[
            'Weights are 400, 500 and 600. Set a heavier weight with font-medium or font-semibold, not with a separate role.',
            'Functional text never goes below 11px.',
            ko === undefined
              ? 'Korean text keeps word-break: keep-all.'
              : `Korean text keeps word-break: keep-all and uses one tracking value for the general group (${ko}em).`,
          ]}
        />
      </Section>
    </>
  );
}

// ───────────────────────── Space, radius, sizes

const specRow =
  'grid grid-cols-[8rem_3.5rem_1fr] items-center gap-12 max-[520px]:grid-cols-[9rem_3rem_1fr]';

function SpacePage() {
  const entries = Object.entries(T.space).toSorted((a, b) => a[1] - b[1]);
  const semantic = Object.entries(T.spaceSemantic);
  return (
    <>
      <Section
        id="scale"
        title="Scale"
        description="The name is the pixel value: p-12 is 12px. Steps are 2px up to 16, 4px up to 48 and larger above. A value that is not on the scale has no class, so a mismatch shows up at once."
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
        id="semantic"
        title="Semantic spacing"
        description="Names for the gap between things and the padding inside them. Prefer these over a raw step when the role fits."
      >
        <div className="grid gap-6">
          {semantic.map(([k, px]) => (
            <div key={k} className={specRow}>
              <Mono>{k}</Mono>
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
        description="Compact for nested lists and inline cards. Regular for cards, dialogs and panels."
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
  const scale = Object.entries(T.radius).toSorted((a, b) => a[1] - b[1]);
  const studio = Object.entries(T.studio).filter(([k]) => k.endsWith('radius'));
  return (
    <>
      <Section
        id="scale"
        title="Scale"
        description="Cards use md. A corner inside another never exceeds the parent radius minus the parent padding. Where the browser supports CSS corner-shape (Chromium 139+), corners are squircles and the radius is multiplied by 1.2 so they do not look smaller. Elsewhere the multiplier is 0.684. The values shown are the nominal radii."
      >
        <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-16">
          {scale.map(([k, px]) => tile(`rounded-${k}`, px, `--cs-radius-${k}`))}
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

function SizesPage() {
  const { compact } = useSettings();
  const sz = (name: string) => T.size[name] ?? {};
  const groups = (['control', 'field'] as const).map((g) => ({ g, keys: Object.keys(sz(g)) }));
  const comp = Object.entries(T.size.component ?? {});
  const [q, setQ] = useState('');
  const shown = comp.filter(([k]) => k.includes(q.toLowerCase()));
  return (
    <>
      <Section
        id="control"
        title="Control & field heights"
        description={`Bars use the live tokens, so the density toggle in the top bar changes them. Density is ${compact ? 'compact' : 'regular'}.`}
      >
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
        id="rows"
        title="Row heights"
        description="List rows and table rows. A table row is row-md."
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
      <Section id="icon" title="Icons">
        <div className="flex flex-wrap items-end gap-20">
          {Object.entries(sz('icon')).map(([k, px]) => (
            <div key={k} className="grid justify-items-center gap-6">
              <span aria-hidden className="rounded-xs bg-text" style={{ width: px, height: px }} />
              <Mono>icon-{k}</Mono>
              <span className="text-code-sm text-text-tertiary tabular-nums">{px}px</span>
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
            <Button variant="outline" size="sm" onClick={() => setOn((o) => !o)}>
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
          <Button size="sm" variant="outline" onClick={() => setRun((n) => n + 1)}>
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
    lead: 'A 13px interface in one sans-serif, with a monospace face only for code.',
    view: TypographyPage,
  },
  space: {
    lead: 'A scale named in pixels, semantic gaps and paddings, and line widths.',
    view: SpacePage,
  },
  radius: {
    lead: 'Seven radius tokens with squircle corners, plus the shell radii.',
    view: RadiusPage,
  },
  sizes: {
    lead: 'Control, field, icon and component dimensions in two densities.',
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
