'use client';
import { createContext, useContext, type ComponentProps, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { shadow2Class, type BlockRadius2, type Shadow2, type Size2, type Tone2, type Variant2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import {
  contextAnalyticsComposition, contextAnalyticsLegend, contextAnalyticsLegendItem, contextAnalyticsLegendSwatch,
  contextAnalyticsRound, contextAnalyticsRoundButton, contextAnalyticsRoundOut, contextAnalyticsRounds, contextAnalyticsSegment,
  contextAnalyticsSummary, contextAnalyticsSummaryRound, contextAnalyticsSummaryShare, contextAnalyticsVariants,
  toBlockRadius2, toShadow2, toTone2, type LegacyRadius, type LegacyShadow, type LegacyTone,
} from './context-analytics.variants.ts';

/** The series of a composition part (its chart colour). */
export type ContextAnalyticsSeries = 'scene' | 'tokens' | 'transcript' | 'tools' | 'free';
/** @deprecated use ContextAnalyticsSeries (tone is now the common colour-family prop). */
export type ContextAnalyticsTone = ContextAnalyticsSeries;

/** The chart sizes: the figure has no xl step. */
type ChartSize = Exclude<Size2, 'xl'>;

export interface ContextAnalyticsRoundData {
  /** Share of the window used by the round (0-100). */
  total: number;
  /** Output part of it (0-100 of the window); drawn as a share of the column. */
  out: number;
}

export interface ContextAnalyticsSegmentData {
  label: string;
  /** Percent of the window. */
  value: number;
  /** Series colour; scene when neither series nor tone is given. */
  series?: ContextAnalyticsSeries;
  /** @deprecated use series */
  tone?: ContextAnalyticsSeries;
}

/** Column look and corners from the figure's common props. */
const RoundCtx = createContext<{ variant?: Variant2 | undefined; radius?: BlockRadius2 | undefined }>({});

const COLUMNS = 12;

export interface ContextAnalyticsRoundProps extends Omit<ComponentProps<'i'>, 'children' | 'style'> {
  /** Share of the window used by the round (0-100); at least 4% is drawn. */
  total: number;
  /** Output part of the round (0-100 of the window). */
  out: number;
  /** Ring in ink (surface-inverse). */
  selected?: boolean;
}

/** The column of one round. Sized by custom properties so heights are runtime data, not classes. */
export function ContextAnalyticsRound({ total, out, selected = false, className, ...props }: ContextAnalyticsRoundProps) {
  const { variant, radius } = useContext(RoundCtx);
  return (
    <i
      data-slot="context-analytics-round" data-selected={selected ? '' : undefined}
      className={cn(contextAnalyticsRound({ column: variant, radius, selected }), className)}
      {...props}
      style={{ '--ca-h': `${Math.max(4, total)}%`, '--ca-out': `${total ? (out / total) * 100 : 0}%` } as CSSProperties}
    >
      <b data-slot="context-analytics-round-out" className={contextAnalyticsRoundOut()} />
    </i>
  );
}

export interface ContextAnalyticsSegmentProps extends Omit<ComponentProps<'i'>, 'children' | 'style'> {
  /** Series color. */
  series?: ContextAnalyticsSeries;
  /** @deprecated use series */
  tone?: ContextAnalyticsSeries;
  /** Percent of the window; Free takes the rest. */
  value?: number;
}

export function ContextAnalyticsSegment({ series: seriesProp, tone, value = 0, className, ...props }: ContextAnalyticsSegmentProps) {
  const series = seriesProp ?? tone ?? 'scene';
  return <i data-slot="context-analytics-segment" data-series={series} className={cn(contextAnalyticsSegment({ series }), className)} {...props} style={{ '--ca-w': `${value}%` } as CSSProperties} />;
}

/**
 * tone colours the share figure on the summary row (neutral = text). variant is the round columns (default soft, the neutral
 * track). size steps the rounds height and the composition bar thickness (default md: 80 / 10). radius is the column corners
 * (BlockRadius2, default sm). The series colours are data and never take the tone.
 */
export interface ContextAnalyticsProps extends Omit<ComponentProps<'figure'>, 'children'> {
  /** Accessible name of the figure. */
  'aria-label': string;
  /** Per round. Fixed 12 columns; missing rounds render as the 4% stub. */
  rounds: ContextAnalyticsRoundData[];
  /** Selected round index (controlled). */
  selectedRound?: number;
  /** Uncontrolled initial selection. */
  defaultSelectedRound?: number;
  onSelectedRoundChange?: (index: number) => void;
  /** Composition in percent of the window. A trailing Free segment is added. */
  segments: ContextAnalyticsSegmentData[];
  /** Series color of the first segment and legend item (fixture convention). */
  series?: ContextAnalyticsSeries;
  /** aria-label of the rounds group. */
  roundsLabel?: string;
  /** aria-label of one selectable round from its 1-based number and its share of the window. */
  roundLabel?: (round: number, percent: number) => string;
  /** Label of the trailing Free segment. */
  freeLabel?: string;
  /** Left summary text. */
  summary?: ReactNode;
  /** Right summary text. */
  share?: ReactNode;
  /** Colour of the share figure: neutral is text; a status tone takes its text colour (warning when the window is nearly full). */
  tone?: Tone2 | LegacyTone;
  /** The round columns: solid (ink), subtle (track with an edge), soft (track, default), outline (hairline), ghost (no column). */
  variant?: Variant2;
  /** Corner radius of the round columns (default sm). */
  radius?: BlockRadius2 | LegacyRadius;
  /** Row size: rounds height and bar thickness. */
  size?: ChartSize;
  /** @deprecated 1.0 value, removed in phase 5. Not in the spec: the figure is not floating. */
  shadow?: Shadow2 | LegacyShadow;
}

/** How much of the model context window a session uses: rounds, a summary row, the composition bar and its legend. */
export function ContextAnalytics({
  rounds, selectedRound, defaultSelectedRound, onSelectedRoundChange, segments, series, summary, share,
  roundsLabel = 'Rounds', roundLabel = (n, p) => `Round ${n}, ${p}% of window`, freeLabel = 'Free',
  tone, variant, radius, shadow, size, className, 'aria-label': ariaLabel, ...props
}: ContextAnalyticsProps) {
  const [selected, setSelected] = useControllableState<number | undefined>({ value: selectedRound, defaultValue: defaultSelectedRound, onChange: v => { if (v !== undefined) onSelectedRoundChange?.(v); } });
  const columns = Array.from({ length: COLUMNS }, (_, i) => rounds[i] ?? { total: 0, out: 0 });
  const withData = columns.map((r, i) => (r.total > 0 ? i : -1)).filter(i => i >= 0);
  const tabbable = selected !== undefined && withData.includes(selected) ? selected : withData[0];
  const boxShadow = toShadow2(shadow);

  const parts = segments.map((s, i) => ({ label: s.label, value: s.value, series: (i === 0 && series) || s.series || s.tone || 'scene' }));
  const used = parts.reduce((n, s) => n + s.value, 0);
  const all = [...parts, { label: freeLabel, value: Math.max(0, 100 - used), series: 'free' as const }];

  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const at = selected === undefined ? -1 : withData.indexOf(selected);
    let next: number | undefined;
    if (e.key === 'ArrowLeft') next = withData[Math.max(0, at <= 0 ? 0 : at - 1)];
    else if (e.key === 'ArrowRight') next = withData[Math.min(withData.length - 1, at + 1)];
    else if (e.key === 'Home') next = withData[0];
    else if (e.key === 'End') next = withData[withData.length - 1];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    e.currentTarget.querySelector<HTMLElement>(`[data-index="${next}"]`)?.focus();
  };

  return (
    <RoundCtx.Provider value={{ variant, radius: toBlockRadius2(radius) }}>
    <figure
      data-slot="context-analytics" aria-label={ariaLabel}
      className={cn(contextAnalyticsVariants(), boxShadow && boxShadow !== 'none' && shadow2Class[boxShadow], className)} {...props}
    >
      <div data-slot="context-analytics-rounds" role="group" aria-label={roundsLabel} onKeyDown={move} className={contextAnalyticsRounds({ roundsSize: size })}>
        {columns.map((r, i) => r.total > 0 ? (
          <button
            key={i} type="button" data-index={i} aria-pressed={selected === i}
            aria-label={roundLabel(i + 1, r.total)}
            tabIndex={tabbable === i ? 0 : -1}
            onClick={() => setSelected(i)}
            className={contextAnalyticsRoundButton()}
          >
            <ContextAnalyticsRound total={r.total} out={r.out} selected={selected === i} />
          </button>
        ) : (
          <ContextAnalyticsRound key={i} aria-hidden="true" total={0} out={0} />
        ))}
      </div>
      <div data-slot="context-analytics-summary" className={contextAnalyticsSummary()}>
        <span data-slot="context-analytics-summary-round" className={contextAnalyticsSummaryRound()}>{summary}</span>
        <span data-slot="context-analytics-summary-share" className={contextAnalyticsSummaryShare({ shareTone: toTone2(tone) })}>{share}</span>
      </div>
      <div
        data-slot="context-analytics-composition" role="img"
        aria-label={all.map(s => `${s.label} ${s.value}%`).join(', ')}
        className={contextAnalyticsComposition({ barSize: size })}
      >
        {all.map(s => <ContextAnalyticsSegment key={s.label} series={s.series} value={s.value} />)}
      </div>
      <ul data-slot="context-analytics-legend" className={contextAnalyticsLegend()}>
        {all.map(s => (
          <li key={s.label} data-slot="context-analytics-legend-item" className={contextAnalyticsLegendItem()}>
            <i data-slot="context-analytics-legend-swatch" aria-hidden="true" className={contextAnalyticsLegendSwatch({ series: s.series })} />
            {s.label}
          </li>
        ))}
      </ul>
    </figure>
    </RoundCtx.Provider>
  );
}
