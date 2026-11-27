import { cva } from 'class-variance-authority';

// Foundation 2.0 (FOUNDATION 컴포넌트, D8). CardStat renders on Card, which owns the face: fill, hairline, tone, radius,
// elevation and inset. This file adds only what a KPI needs on top:
//   - overflow hidden, so the content clips to the card corners;
//   - 8px between the sections (value block, delta row, bars);
//   - the colour of each part: the delta takes the tone text step (neutral text-secondary); the bars are neutral (muted
//     fill, the last bar in ink) and never take the tone; on a solid card every part takes the neutral on colour.

export const cardStatVariants = cva('gap-8 overflow-hidden');

/** radius and shadow are Card's (passed through); the axes are declared here for the spec. */
export const cardStatShapeVariants = cva('', {
  variants: {
    radius: { none: '', xs: '', sm: '', md: '', lg: '', xl: '' },
    shadow: { none: '', sm: '', md: '', lg: '' },
  },
  defaultVariants: { radius: 'md', shadow: 'none' },
});

/** The change: caption type, semibold. Its colour is cardStatDeltaInkVariants, or the on colour on a solid card. */
export const cardStatDeltaVariants = cva('inline-flex items-center gap-4 font-ui text-caption font-semibold');

/** The arrow box: 12px square, centred on the caption line, so the arrow sits level with the delta text (D8 §6). */
export const cardStatArrowVariants = cva('inline-flex size-12 shrink-0 items-center justify-center');

/** The delta outside a solid card: the tone text step (neutral is text-secondary, the text is not a graphic). */
export const cardStatDeltaInkVariants = cva('', {
  variants: {
    tone: {
      neutral: 'text-text-secondary',
      success: 'text-success-text',
      warning: 'text-warning-text',
      danger: 'text-danger-text',
      info: 'text-info-text',
    },
  },
  defaultVariants: { tone: 'success' },
});

/** A solid card: label, value, unit, delta, note and sparkline take the on colour of the face (neutral is text-inverse). */
export const cardStatOnVariants = cva('', {
  variants: {
    tone: {
      neutral: 'text-text-inverse',
      success: 'text-success-on',
      warning: 'text-warning-on',
      danger: 'text-danger-on',
      info: 'text-info-on',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/**
 * The bars: slim pills (8px wide at most), spread along the row with at least 3px between them, 48px high, along the baseline, inside the card inset (the card gap puts them 8px
 * under the delta row). The height of each bar is its share of the largest value (--h).
 */
export const cardStatBarsVariants = cva('flex h-48 items-end justify-between gap-3', {
  variants: { size: { xs: 'h-40', sm: 'h-44', md: '', lg: 'h-56' } },
  defaultVariants: { size: 'md' },
});

/** One bar: a muted fill (border); the last bar is the accent, in ink. On a solid card the bars use the on colour at 30%, the last at full. */
export const cardStatBarVariants = cva('h-(--h) min-w-0 max-w-8 flex-1 rounded-full', {
  variants: { on: { true: 'bg-current/30 data-[last]:bg-current', false: 'bg-border data-[last]:bg-text' } },
  defaultVariants: { on: false },
});
