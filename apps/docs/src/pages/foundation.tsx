import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import tokens from '@caustic/tokens/tokens';
import contrast from '@caustic/tokens/contrast';
import { Badge, Button, Input, SegmentedControl, SegmentedControlItem, Table, type TableColumn, type TableRow } from '@caustic/react';
import { CATEGORY_KINDS, DrawnCheck, KindGlyph } from '@caustic/react/icons';
import { DotOrb, ProgressOrb } from '@caustic/react/orbs';
import { foundationPages } from '../data.ts';
import { useSettings } from '../settings.tsx';
import { Bullets, Chip, Mono, Page, PageHeader, Section } from '../ui.tsx';

const T = tokens;
const grid = 'grid grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*200)),1fr))] gap-12';
const card = 'rounded-md bg-surface p-14 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]';

/** A color from resolved token data, drawn over a checker so alpha stays visible. */
const rgba = (c: { hex: string; alpha: number }) => `color-mix(in srgb, ${c.hex} ${Math.round(c.alpha * 100)}%, transparent)`;
function Swatch({ color, className = 'h-32 w-full' }: { color: string; className?: string }) {
  return (
    <span aria-hidden className={`checker block overflow-hidden rounded-sm shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)] ${className}`}>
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
      {steps.map(s => (
        <div key={s} className="grid min-w-0 gap-4">
          <Swatch color={`var(--cs-${name}-${s})`} className="h-48 w-full" />
          <span className="font-mono text-code-sm text-text">{s}</span>
          <span className="truncate font-mono text-code-sm text-text-tertiary">{T.primitiveHex[`${name}-${s}`]}</span>
        </div>
      ))}
    </div>
  );
}

function ColorPage() {
  const grayText = Object.keys(T.gray);
  return (
    <>
      <Section id="gray" title="Gray" description="Neutral steps in OKLCH lightness with chroma 0. The lighter the shade, the smaller the number. The gaps between steps are intentional: a step exists only when a role needs it.">
        <StepRow name="gray" steps={grayText} />
      </Section>
      <Section id="hues" title="Hues" description="Each step number plays the same role in every hue. State hues have the full set of steps. Category hues have only the steps they need.">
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
        <Bullets items={Object.entries(stepRole).map(([step, role]) => <><Mono>{step}</Mono> {role}</>)} />
      </Section>
      <Section id="spectrum" title="Agent spectrum" description="Three stops that only mark agent presence, work or provenance (P2). Never decoration.">
        <div className="grid gap-8">
          <div aria-hidden className="h-40 rounded-md" style={{ background: 'var(--cs-spectrum-linear)' }} />
          <div className="grid grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <div key={i} className="grid gap-4"><Swatch color={`var(--cs-spectrum-${i})`} className="h-32 w-full" /><span className="font-mono text-code-sm text-text-tertiary">--cs-spectrum-{i}</span></div>)}
          </div>
        </div>
      </Section>
      <Section title="Usage">
        <Bullets items={[
          <>Components read semantic tokens (<Mono>bg-surface</Mono>), never primitive steps.</>,
          'State hues (green, yellow, coral, blue) show state only. Category hues show category only. Do not use either as decoration.',
        ]} />
      </Section>
    </>
  );
}

// ───────────────────────── Semantic colors

function SemanticPage() {
  const light = T.themes.light;
  const names = Object.keys(light);
  const groups = useMemo(() => {
    const out: Record<string, string[]> = {};
    for (const n of names) (out[n.split('.')[0]!] ??= []).push(n);
    return Object.entries(out);
  }, [names]);
  const cell = (theme: 'light' | 'dark', name: string) => {
    const c = T.resolved[theme][name];
    const ref = T.themes[theme][name];
    return (
      <div className="grid min-w-0 gap-4">
        <Swatch color={c ? rgba(c) : 'transparent'} />
        <span className="truncate font-mono text-code-sm text-text-secondary">{ref}</span>
        <span className="truncate font-mono text-code-sm text-text-tertiary">{c ? `${c.hex}${c.alpha < 1 ? ` at ${c.alpha}` : ''}` : ''}</span>
      </div>
    );
  };
  return (
    <>
      <p className="m-0 max-w-[66ch] font-ui text-prose text-text-secondary">{names.length} roles. Each one points at a primitive per theme; light and dark are shown side by side regardless of the global theme.</p>
      {groups.map(([group, list]) => (
        <Section key={group} id={group} title={group}>
          <div className="grid gap-8">
            {list.map(n => (
              <div key={n} className={`${card} grid items-start gap-12 min-[700px]:grid-cols-[minmax(8rem,12rem)_1fr_1fr]`}>
                <Mono>{n}</Mono>
                <div className="grid grid-cols-2 gap-12 min-[700px]:col-span-2">{cell('light', n)}{cell('dark', n)}</div>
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
  const failing = all.filter(r => !r.pass).length;
  const rows = useMemo<TableRow[]>(() => all.filter(r => r.theme === theme).map((r, i) => ({ id: `${theme}-${i}`, ...r })), [all, theme]);
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE));
  const slice = rows.slice((page - 1) * PAGE, page * PAGE);
  const res = T.resolved[theme];
  const renderCell = (row: TableRow, col: TableColumn): ReactNode => {
    const r = row as unknown as (typeof all)[number];
    switch (col.key) {
      case 'pair': return <span className="font-mono text-code">{r.fg} <span className="text-text-tertiary">on</span> {r.bg}</span>;
      case 'sample': {
        const fg = res[r.fg]; const bg = res[r.bg];
        return <span className="inline-flex h-24 min-w-40 items-center justify-center rounded-sm px-8 font-ui text-body font-medium shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]" style={{ background: bg ? rgba(bg) : undefined, color: fg ? rgba(fg) : undefined }}>Aa</span>;
      }
      case 'min': return `${r.min}:1`;
      case 'ratio': return `${r.ratio.toFixed(2)}:1`;
      case 'result': return r.pass ? <Badge tone="success" dot>Pass</Badge> : <Badge tone="danger" dot>Fail</Badge>;
      default: return <span className="text-text-secondary">{r.note}{r.sweep ? `, worst hue ${r.worstHue}°` : ''}</span>;
    }
  };
  return (
    <>
      <Section id="rules" title="Rules" description={`${all.length} checks across both themes; ${failing === 0 ? 'every one passes' : `${failing} fail`}. Pairs marked with a hue are checked across a ${contrast.hueSweep.length}-step sweep of the accent hue and report the worst case.`}>
        <div className="flex flex-wrap items-center gap-12">
          <SegmentedControl aria-label="Theme" value={theme} onValueChange={v => { setTheme(v as 'light' | 'dark'); setPage(1); }}>
            <SegmentedControlItem value="light">Light</SegmentedControlItem>
            <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
          </SegmentedControl>
          <Badge tone={failing === 0 ? 'success' : 'danger'} dot>{failing === 0 ? 'All pass' : `${failing} failing`}</Badge>
        </div>
        <Table aria-label={`Contrast rules, ${theme}`} columns={contrastColumns} rows={slice} renderCell={renderCell} page={page} pageCount={pageCount} onPageChange={setPage} pagerLabel="Contrast pages" summary={`${rows.length} rules in ${theme}`} />
      </Section>
      <Section title="Thresholds">
        <Bullets items={['Body text 7:1 (AAA). Secondary and meta text 4.5:1 (AA).', 'Control borders, focus rings and selection 3:1.', 'A new color pairing needs a rule in tokens.mjs before it ships (P6).']} />
      </Section>
    </>
  );
}

// ───────────────────────── Typography

const samples = { ui: 'Design with the agent beside you', voice: 'I tried a calmer layout first, then tightened the spacing.', mono: '--cs-color-surface-inverse' } as const;

function TypographyPage() {
  return (
    <>
      <Section id="families" title="Families" description="UI for people, voice for the agent’s prose, mono for machine values (P4).">
        <div className={grid}>
          {(Object.keys(T.font) as ('ui' | 'voice' | 'mono')[]).map(k => (
            <div key={k} className={`${card} grid gap-4`}>
              <span className="font-ui text-body font-medium">font-{k}</span>
              <span className="text-title-sm" style={{ fontFamily: `var(--cs-font-${k})` }}>Aa Gg 한글 123</span>
              <span className="truncate font-mono text-code-sm text-text-tertiary">{T.font[k].split(',')[0]}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="roles" title="Roles" description={`${Object.keys(T.type).length} roles. Use text-<role> as a utility; it sets size, line height, weight and tracking together.`}>
        <div className="grid gap-8">
          {Object.entries(T.type).map(([role, [family, size, lh, weight, tracking, transform]]) => (
            <div key={role} className={`${card} grid items-center gap-8 min-[900px]:grid-cols-[13rem_minmax(0,1fr)]`}>
              <div className="grid gap-2">
                <Mono>text-{role}</Mono>
                <span className="font-mono text-code-sm text-text-tertiary">{family}, {size}/{lh}, weight {weight}, {tracking}em{transform ? `, ${transform}` : ''}</span>
              </div>
              <div className="min-w-0 break-words text-text" style={{ font: `var(--cs-text-${role})`, letterSpacing: `var(--cs-text-${role}-tracking)`, textTransform: transform === 'uppercase' ? 'uppercase' : undefined, fontStyle: transform === 'italic' ? 'italic' : undefined }}>
                {samples[family]}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Usage">
        <Bullets items={['Functional text never goes below 11px.', 'font-voice only on agent prose slots; text-prose* and text-prose require it.', 'Korean headings tighten tracking to at most −0.01em.']} />
      </Section>
    </>
  );
}

// ───────────────────────── Space, radius, sizes

function SpacePage() {
  const entries = Object.entries(T.space).sort((a, b) => a[1] - b[1]);
  return (
    <Section id="scale" title="Scale" description="A 4px base. Fractions exist for hairline and optical adjustments; prefer whole steps.">
      <div className="grid gap-6">
        {entries.map(([k, px]) => (
          <div key={k} className="grid grid-cols-[6rem_3.5rem_1fr] items-center gap-12 max-[520px]:grid-cols-[4.5rem_3rem_1fr]">
            <Mono>space-{k}</Mono>
            <span className="font-mono text-code-sm text-text-tertiary">{px}px</span>
            <span aria-hidden className="h-12 max-w-full rounded-xs bg-border-strong" style={{ width: Math.max(px, 1) }} />
          </div>
        ))}
      </div>
      <div className={grid}>
        {Object.entries(T.inset).map(([k, [x, y]]) => (
          <div key={k} className={card}><Mono>inset-{k}</Mono><p className="m-0 font-ui text-body text-text-secondary">{x}px horizontal, {y}px vertical</p></div>
        ))}
      </div>
    </Section>
  );
}

function RadiusPage() {
  const scale = Object.entries(T.radius).sort((a, b) => a[1] - b[1]);
  const studio = Object.entries(T.studio).filter(([k]) => k.endsWith('radius'));
  const tile = (name: string, px: number, varName: string) => (
    <div key={name} className="grid justify-items-start gap-6">
      <span aria-hidden className="size-72 bg-fill-selected" style={{ borderRadius: `var(${varName})`, cornerShape: px === 999 ? undefined : 'squircle' } as CSSProperties} />
      <Mono>{name}</Mono><span className="font-mono text-code-sm text-text-tertiary">{px === 999 ? 'full' : `${px}px`}</span>
    </div>
  );
  return (
    <>
      <Section id="scale" title="Scale" description="Concentric corners (P5): an inner radius never exceeds its parent radius minus the parent padding. Where the browser supports CSS corner-shape (Chromium 139+), corners are squircles and the radii are scaled 1.2x so they do not look smaller; the values shown are the nominal radii.">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-16">{scale.map(([k, px]) => tile(`rounded-${k}`, px, `--cs-radius-${k}`))}</div>
      </Section>
      <Section id="shell" title="Studio shell" description="Named radii for the app shell.">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-16">{studio.map(([k, px]) => tile(k.replace('-radius', ''), px, `--cs-studio-${k}`))}</div>
      </Section>
    </>
  );
}

function SizesPage() {
  const { compact } = useSettings();
  const groups = (['control', 'field'] as const).map(g => ({ g, keys: Object.keys(T.size[g] ?? {}) }));
  const comp = Object.entries(T.size.component ?? {});
  const [q, setQ] = useState('');
  const shown = comp.filter(([k]) => k.includes(q.toLowerCase()));
  return (
    <>
      <Section id="control" title="Control & field heights" description={`Bars use the live tokens, so the density toggle in the top bar changes them. Density is ${compact ? 'compact' : 'regular'}.`}>
        <div className={grid}>
          {groups.map(({ g, keys }) => (
            <div key={g} className={`${card} grid gap-8`}>
              <span className="font-ui text-body font-medium">{g}</span>
              {keys.map(k => (
                <div key={k} className="grid grid-cols-[4.5rem_1fr] items-center gap-12">
                  <span className="font-mono text-code-sm text-text-secondary">{g}-{k}<br /><span className="text-text-tertiary">{T.size[g]![k]} / {T.size[`${g}-compact`]![k]}</span></span>
                  <span aria-hidden className="block rounded-sm bg-fill-pressed shadow-[inset_0_0_0_1px_var(--cs-color-border)]" style={{ height: `var(--cs-${g}-${k})` }} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="m-0 font-ui text-small text-text-tertiary">Values shown as regular / compact.</p>
      </Section>
      <Section id="icon" title="Icons">
        <div className="flex flex-wrap items-end gap-20">
          {Object.entries(T.size.icon ?? {}).map(([k, px]) => (
            <div key={k} className="grid justify-items-center gap-6"><span aria-hidden className="rounded-xs bg-text" style={{ width: px, height: px }} /><Mono>icon-{k}</Mono><span className="font-mono text-code-sm text-text-tertiary">{px}px</span></div>
          ))}
        </div>
      </Section>
      <Section id="component" title="Component dimensions" description={`${comp.length} named sizes components read as utilities (h-switch-md-h, w-dialog-md…).`}>
        <div className="max-w-288"><Input aria-label="Filter sizes" placeholder="Filter, e.g. switch" value={q} onValueChange={setQ} /></div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-x-16 gap-y-4">
          {shown.map(([k, px]) => <div key={k} className="flex items-baseline justify-between gap-8 border-b border-border-subtle py-4"><Mono>{k}</Mono><span className="font-mono text-code-sm text-text-tertiary">{px}px</span></div>)}
        </div>
      </Section>
    </>
  );
}

// ───────────────────────── Elevation & materials

function ElevationPage() {
  const { theme } = useSettings();
  const levels = Object.keys(T.elevation.light);
  return (
    <>
      <Section id="levels" title="Levels" description={`A short contact shadow plus a wide diffuse one. Strings below are the ${theme} values; switch the theme in the top bar to compare.`}>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13rem),1fr))] gap-20 rounded-lg bg-bg-sunken p-20">
          {levels.map(k => (
            <div key={k} className="grid gap-8">
              <div className="grid h-80 place-items-center rounded-md bg-surface font-mono text-code text-text-secondary" style={{ boxShadow: `var(--cs-elevation-${k})` }}>shadow-{k}</div>
              <span className="break-words font-mono text-code-sm text-text-tertiary">{T.elevation[theme][k]}</span>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function MaterialsPage() {
  const tiles = [
    { name: 'glass-ultrathin', cls: 'glass glass-ultrathin', blur: T.blur.ultrathin },
    { name: 'glass-thin', cls: 'glass glass-thin', blur: T.blur.thin },
    { name: 'glass', cls: 'glass', blur: T.blur.regular },
    { name: 'glass-thick', cls: 'glass glass-thick', blur: T.blur.thick },
  ];
  return (
    <>
      <Section id="glass" title="Floating surfaces" description="Anything that floats (menus, popovers, toolbars, dialogs) is a solid fill with one elevation shadow. No blur, no translucency, no rim. The glass* class names are kept as aliases.">
        <div className="canvas-grid relative isolate overflow-hidden rounded-lg p-20">
          <span aria-hidden className="absolute left-[8%] top-48 size-112 rounded-full bg-surface-inverse" />
          <span aria-hidden className="absolute left-[34%] top-80 size-96 rounded-full bg-success-solid" />
          <span aria-hidden className="absolute left-[58%] top-48 size-112 rounded-full bg-warning-solid" />
          <span aria-hidden className="absolute left-[80%] top-80 size-96 rounded-full bg-danger-solid" />
          <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-12 pt-40">
            {tiles.map(t => (
              <div key={t.name} className={`${t.cls} grid h-128 content-end gap-2 rounded-md p-12`}>
                <span className="font-ui text-body font-medium text-text">{t.name}</span>
                <span className="font-mono text-code-sm text-text-secondary">solid</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section id="blur" title="Blur (retired)">
        <div className="flex flex-wrap gap-6">{Object.entries(T.blur).map(([k, px]) => <Chip key={k}>blur-{k}, {px}px</Chip>)}</div>
        <Bullets items={[
          'The blur scale is kept for compatibility. No component uses it.',
          <>The <Mono>frost</Mono> utility was removed. Controls are solid.</>,
          'One depth cue per surface: a hairline for things that rest, a shadow for things that float. Never both.',
        ]} />
      </Section>
    </>
  );
}

// ───────────────────────── Motion

const demoDurations = ['quick', 'swift', 'base', 'gentle', 'slow'] as const;
const demoEasings = ['standard', 'out', 'in-out', 'drawer', 'snappy', 'spring', 'bounce'] as const;
// A spring has no curve in the source (the build turns it into linear()); its label says how it is set.
const easeLabel = (k: string) => {
  const s = T.motion.spring[k];
  return s ? `spring, stiffness ${s.stiffness}, ζ ${s.damping}` : (T.motion.easing[k] ?? '').slice(0, 40);
};

function MotionPage() {
  const [dur, setDur] = useState<(typeof demoDurations)[number]>('base');
  const [ease, setEase] = useState<(typeof demoEasings)[number]>('out');
  const [on, setOn] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dotStyle: CSSProperties = {
    left: on ? 'calc(100% - 2.25rem)' : '0.25rem',
    transition: reduced ? 'none' : `left var(--cs-duration-${dur}) var(--cs-ease-${ease})`,
  };
  const maxFinite = 400; // the largest non-loop duration (duration-slow)
  return (
    <>
      <Section id="demo" title="Try it" description="Pick a duration and an easing, then play. With reduced motion on, the dot jumps instead of travelling.">
        <div className={`${card} grid gap-16`}>
          <div className="flex flex-wrap items-center gap-16">
            <SegmentedControl aria-label="Duration" size="xs" value={dur} onValueChange={v => setDur(v as typeof dur)}>
              {demoDurations.map(d => <SegmentedControlItem key={d} value={d}>{d}</SegmentedControlItem>)}
            </SegmentedControl>
            <SegmentedControl aria-label="Easing" size="xs" value={ease} onValueChange={v => setEase(v as typeof ease)}>
              {demoEasings.map(d => <SegmentedControlItem key={d} value={d}>{d}</SegmentedControlItem>)}
            </SegmentedControl>
            <Button variant="outline" size="sm" onClick={() => setOn(o => !o)}>Play</Button>
          </div>
          <div className="relative h-40 rounded-md bg-bg-sunken">
            <span aria-hidden data-testid="motion-dot" className="absolute top-4 size-32 rounded-full bg-surface-inverse shadow-1" style={dotStyle} />
          </div>
          <p className="m-0 font-mono text-code-sm text-text-tertiary">{T.motion.duration[dur]}ms, {easeLabel(ease)}{reduced ? ', reduced motion: no transition' : ''}</p>
        </div>
      </Section>
      <Section id="durations" title="Durations" description="Feedback is fast, position changes use the spring, loops belong to the agent (P8).">
        <div className="grid gap-6">
          {Object.entries(T.motion.duration).map(([k, ms]) => (
            <div key={k} className="grid grid-cols-[6rem_4rem_1fr] items-center gap-12">
              <Mono>duration-{k}</Mono><span className="font-mono text-code-sm text-text-tertiary">{ms}ms</span>
              <span aria-hidden className="block h-8 rounded-full bg-surface-inverse" style={{ width: `${Math.min(100, (ms / maxFinite) * 100)}%`, minWidth: 2 }} />
            </div>
          ))}
        </div>
      </Section>
      <Section id="easings" title="Easings">
        <div className="grid gap-6">
          {Object.entries(T.motion.easing).map(([k, v]) => <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]"><Mono>ease-{k}</Mono><span className="break-all font-mono text-code-sm text-text-tertiary">{v.length > 90 ? `${v.slice(0, 90)}…` : v}</span></div>)}
        </div>
        <Bullets items={['Reduced motion stops all animation and transition: the base layer zeroes durations.', 'Infinite animation is reserved for the agent signature and spinners (flags.agent, flags.motionLoop).']} />
      </Section>
      <Section id="springs" title="Springs" description="Move only: position, size and scale. Each spring is a curve plus a settle time, so ease-<name> and duration-<name> always pair.">
        <div className="grid gap-6">
          {Object.entries(T.motion.spring).map(([k, s]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]">
              <Mono>spring-{k}</Mono><span className="font-mono text-code-sm text-text-tertiary">stiffness {s.stiffness}, ζ {s.damping}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="scale" title="Scale, shift and stagger" description="Press and enter scales, offsets in px, and the delay between list items.">
        <div className="grid gap-6">
          {Object.entries(T.motion.scale).map(([k, n]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]"><Mono>scale-{k}</Mono><span className="font-mono text-code-sm text-text-tertiary">{n}</span></div>
          ))}
          {Object.entries(T.motion.shift).map(([k, px]) => (
            <div key={k} className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]"><Mono>shift-{k}</Mono><span className="font-mono text-code-sm text-text-tertiary">{px}px</span></div>
          ))}
          <div className="grid items-baseline gap-x-12 min-[700px]:grid-cols-[6rem_1fr]"><Mono>stagger</Mono><span className="font-mono text-code-sm text-text-tertiary">{T.motion.stagger.step}ms per item, at most {T.motion.stagger.max} items</span></div>
        </div>
      </Section>
    </>
  );
}

// ───────────────────────── Icons

const ORB_STATES = ['connecting', 'listening', 'working'] as const;
const ORB_TONES = ['ink', 'success', 'warning', 'danger', 'info'] as const;
const ORB_TONE_CLASS: Record<(typeof ORB_TONES)[number], string> = { ink: 'text-text', success: 'text-success', warning: 'text-warning', danger: 'text-danger', info: 'text-info' };

function IconsPage() {
  const [run, setRun] = useState(0);
  return (
    <>
      <Section id="dot-orb" title="DotOrb and ProgressOrb" description="Dotted orbs for agent states and statuses. A graphic: write the state in words beside it. Sizes 12, 14 and 16 fill icon slots, 20 sits inline with text, 24 and 32 are the large rings. The status tones take their hue from the text colour.">
        <div className="grid gap-16">
          {ORB_STATES.map(state => (
            <div key={state} className="flex flex-wrap items-center gap-24">
              <span className="w-96"><Mono>{state}</Mono></span>
              {ORB_TONES.map(tone => (
                <span key={tone} className="grid justify-items-center gap-6">
                  <DotOrb state={state} tone={tone} size={20} kind="mark" className={ORB_TONE_CLASS[tone]} />
                  <span className="font-mono text-code-sm text-text-tertiary">{tone}</span>
                </span>
              ))}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-24">
            <span className="w-96"><Mono>ProgressOrb</Mono></span>
            <ProgressOrb size="sm" />
            <ProgressOrb size="md" />
          </div>
        </div>
      </Section>
      <Section id="drawn-check" title="DrawnCheck" description="A check that draws its stroke on the render where the state changes. Checkbox uses it.">
        <div className="flex items-center gap-24">
          <span key={run} className="size-24 text-success"><DrawnCheck draw={run > 0} strokeWidth={2} className="size-24" /></span>
          <Button size="sm" variant="outline" onClick={() => setRun(n => n + 1)}>Draw again</Button>
        </div>
      </Section>
      <Section id="kind-glyph" title="KindGlyph" description="Plugin kind marks on a 12-unit grid, 1px stroke at every size.">
        <div className="grid gap-16">
          {(['xs', 'sm', 'md', 'lg'] as const).map(size => (
            <div key={size} className="flex flex-wrap items-center gap-24">
              <span className="w-96"><Mono>{size}</Mono></span>
              {CATEGORY_KINDS.map(kind => (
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
  color: { lead: 'A gray scale and nine hues, written as OKLCH values. Components read semantic tokens, not these steps.', view: ColorPage },
  semantic: { lead: 'Role-named colors for light and dark, side by side.', view: SemanticPage },
  contrast: { lead: 'Contrast is a build gate: if any rule fails, the tokens do not build.', view: ContrastPage },
  typography: { lead: 'A 13px interface, a serif voice for the agent, and mono for machine values.', view: TypographyPage },
  space: { lead: 'A 4px scale and two container insets.', view: SpacePage },
  radius: { lead: 'Concentric corners from xs to full, plus the studio shell radii.', view: RadiusPage },
  sizes: { lead: 'Control, field, icon and component dimensions in two densities.', view: SizesPage },
  elevation: { lead: 'Five levels plus named shadows for cards, thumbs and artboards.', view: ElevationPage },
  materials: { lead: 'Solid floating surfaces. The old glass classes remain as aliases.', view: MaterialsPage },
  icons: { lead: 'Animated and custom icons: the agent orbs, the drawn check and the plugin kind marks.', view: IconsPage },
  motion: { lead: 'Durations, curves and springs, with a demo that honors reduced motion.', view: MotionPage },
};

export function FoundationPage({ slug }: { slug: string }) {
  const meta = foundationPages.find(p => p.slug === slug);
  const body = bodies[slug];
  if (!meta || !body) return <Page><PageHeader title="Not found" lead={`There is no foundation page “${slug}”.`} /></Page>;
  const View = body.view;
  return (
    <Page>
      <PageHeader eyebrow={<>Foundation, tokens {T.meta.version}</>} title={meta.title} lead={body.lead} />
      <View />
    </Page>
  );
}
