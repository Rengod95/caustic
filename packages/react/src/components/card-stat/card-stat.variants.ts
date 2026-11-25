import { cva } from 'class-variance-authority';

// Foundation 2.0 (FOUNDATION 컴포넌트, D8). CardStat renders on Card, which owns the face: fill, hairline, tone, radius,
// elevation and inset. This file adds only what a KPI needs on top:
//   - overflow hidden, so the sparkline clips to the card corners;
//   - 8px between the sections (value block, delta row, sparkline);
//   - the colour of each part: the delta takes the tone text step (neutral text-secondary), the sparkline the tone mark
//     (neutral text-tertiary), and on a solid card every text part and the sparkline take the tone on colour.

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

/** The sparkline outside a solid card: the tone mark (a data graphic); neutral is text-tertiary. */
export const cardStatMarkVariants = cva('', {
  variants: {
    tone: {
      neutral: 'text-text-tertiary',
      success: 'text-success',
      warning: 'text-warning',
      danger: 'text-danger',
      info: 'text-info',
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

/** Sparkline bleeds to the sides and the bottom edge of the card by the inset of the card size. */
export const cardStatSparkVariants = cva(
  'block h-card-spark max-w-none',
  {
    variants: {
      size: {
        xs: '-mx-8 -mb-8 w-[calc(100%+var(--spacing) * 16)]',
        sm: '-mx-inset-compact-x -mb-inset-compact-y w-[calc(100%+2*var(--cs-inset-compact-x))]',
        md: '-mx-inset-regular-x -mb-inset-regular-y w-[calc(100%+2*var(--cs-inset-regular-x))]',
        lg: '-mx-20 -mb-20 w-[calc(100%+var(--spacing) * 40)]',
      },
    },
    defaultVariants: { size: 'md' },
  },
);
