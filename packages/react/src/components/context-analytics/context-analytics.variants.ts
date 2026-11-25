import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type BlockRadius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). The round columns take variant (solid = ink, subtle = the track with a 1px edge, soft = the track
// (default), outline = a hairline, ghost = no column) and radius (BlockRadius2, sm by default). tone colours the share figure
// only. The series colours are category tokens: data, never the tone. The selected round is ringed in ink (surface-inverse).
export const contextAnalyticsVariants = cva('m-0 grid gap-14 font-ui');

/** 12 columns, 4px gap, aligned to the bottom; 80px high at md (48 · 64 · 80 · 80). */
export const contextAnalyticsRounds = cva('grid grid-cols-12 items-end gap-4', {
  variants: { roundsSize: { xs: 'h-48', sm: 'h-64', md: 'h-rounds-h', lg: 'h-rounds-h' } },
  defaultVariants: { roundsSize: 'md' },
});

/** The selectable cell of one round: the hit target, bottom-aligned. */
export const contextAnalyticsRoundButton = cva('flex h-full w-full cursor-pointer flex-col justify-end border-0 bg-transparent p-0 outline-none focus-visible:shadow-focus');

/** One round column. Its height (a percentage of the window) arrives as --ca-h. Selected: a 2px ring in ink (surface-inverse)
 * outside a 1px gap in the surface colour, so the ring reads as one crisp dark edge. The column's fill is data, so it cannot
 * invert and the ring carries the one selection colour. */
export const contextAnalyticsRound = cva('relative block h-[var(--ca-h)] w-full transition-[height,box-shadow] duration-base ease-standard', {
  variants: {
    column: {
      solid: 'bg-surface-inverse',
      subtle: `bg-fill-pressed ${subtleEdgeClass.neutral}`,
      soft: 'bg-fill-pressed',
      outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      ghost: 'bg-transparent',
    },
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
    selected: { true: 'shadow-[0_0_0_1px_var(--cs-color-surface),0_0_0_3px_var(--cs-color-surface-inverse)]', false: '' },
  },
  defaultVariants: { column: 'soft', radius: 'sm', selected: false },
});

/** Output share, filled from the bottom of the column. Its height (a percentage of the column) arrives as --ca-out. */
export const contextAnalyticsRoundOut = cva('absolute inset-x-0 bottom-0 block h-[var(--ca-out)] rounded-[inherit] bg-category-blue transition-[height] duration-base ease-standard');

export const contextAnalyticsSummary = cva('flex items-center justify-between text-small');

export const contextAnalyticsSummaryRound = cva('text-text-tertiary');

export const contextAnalyticsSummaryShare = cva('tabular-nums', {
  variants: {
    shareTone: {
      neutral: 'text-text', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text',
    },
  },
  defaultVariants: { shareTone: 'neutral' },
});

/** Stacked bar: 2px gap, fully rounded, clipped; 10px at md (6 · 8 · 10 · 12). */
export const contextAnalyticsComposition = cva('flex gap-2 overflow-hidden rounded-full', {
  variants: { barSize: { xs: 'h-6', sm: 'h-8', md: 'h-10', lg: 'h-12' } },
  defaultVariants: { barSize: 'md' },
});

/** One part of the context; its width (percent of the window) arrives as --ca-w. Free takes the rest. */
export const contextAnalyticsSegment = cva('block h-full transition-[width] duration-base ease-standard', {
  variants: {
    series: {
      scene: 'w-[var(--ca-w)] bg-category-blue',
      tokens: 'w-[var(--ca-w)] bg-category-teal',
      transcript: 'w-[var(--ca-w)] bg-category-green',
      tools: 'w-[var(--ca-w)] bg-category-yellow',
      free: 'flex-1 bg-fill-pressed',
    },
  },
  defaultVariants: { series: 'scene' },
});

export const contextAnalyticsLegend = cva('m-0 flex list-none flex-wrap gap-12 p-0 text-caption text-text-secondary');

export const contextAnalyticsLegendItem = cva('inline-flex items-center gap-6');

export const contextAnalyticsLegendSwatch = cva('block size-8 rounded-xs', {
  variants: {
    series: {
      scene: 'bg-category-blue',
      tokens: 'bg-category-teal',
      transcript: 'bg-category-green',
      tools: 'bg-category-yellow',
      free: 'bg-fill-pressed',
    },
  },
  defaultVariants: { series: 'scene' },
});

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)

/** accent and agent have no 2.0 name: they read as ink (neutral). */
export type LegacyTone = 'accent' | 'agent';
/** 1.0 radius names with no 2.0 name, mapped to the nearest 2.0 radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl, full→xl). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** 1.0 elevations, mapped to the 2.0 height shadows (1→sm, 2–3→md, 4–5→lg). */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

export function toBlockRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

export function toShadow2(shadow: Shadow2 | LegacyShadow | undefined): Shadow2 | undefined {
  switch (shadow) {
    case '1':
      return 'sm';
    case '2':
    case '3':
      return 'md';
    case '4':
    case '5':
      return 'lg';
    default:
      return shadow;
  }
}
