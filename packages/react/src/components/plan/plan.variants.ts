import { cva } from 'class-variance-authority';

// The plan card: the live checklist of what the agent will do. tone sets --tone-solid (the live mark's colour); neutral is ink.
// The root is the surface, a 6px inset, a 1px gap, clipping the progress edge. Its corner and depth come from planShape.
export const planVariants = cva('relative grid w-full gap-px overflow-hidden bg-surface p-6 text-text', {
  variants: {
    tone: {
      neutral: '[--tone-solid:var(--cs-color-surface-inverse)]',
      success: '[--tone-solid:var(--cs-color-success-solid)]',
      warning: '[--tone-solid:var(--cs-color-warning-solid)]',
      danger: '[--tone-solid:var(--cs-color-danger-solid)]',
      info: '[--tone-solid:var(--cs-color-info-solid)]',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/**
 * Plan card shape. radius sets the corner: md (14) is the card default, and the inset rows take sm (14 − 6 = 8).
 * shadow sets the depth: none is the 1px inset edge (shadow-edge), an elevation replaces the edge (one depth cue).
 */
export const planShape = cva('', {
  variants: {
    radius: {
      none: 'rounded-none [--plan-r:0px]',
      xs: 'rounded-xs [--plan-r:var(--cs-radius-xs)]',
      sm: 'rounded-sm [--plan-r:var(--cs-radius-sm)]',
      md: 'rounded-md [--plan-r:var(--cs-radius-md)]',
      lg: 'rounded-lg [--plan-r:var(--cs-radius-lg)]',
      xl: 'rounded-xl [--plan-r:var(--cs-radius-xl)]',
    },
    shadow: { none: 'shadow-edge', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
  },
  defaultVariants: { radius: 'md', shadow: 'none' },
});

/** No card of its own (no fill, edge, corner, inset or progress band), for use inside a well or panel that already draws one. */
export const planBareClass = 'rounded-none bg-transparent p-0 shadow-none';

/** The step list: one column, 1px gap. */
export const planSteps = 'm-0 grid w-full list-none gap-px p-0';

/**
 * Progress along the card's top: a 2px fill-pressed track with a success-solid fill to done / total. It reads as an inner
 * border: a clip box inset 1px inside the card's edge, with the concentric corner (card radius − 1px), holds the track at
 * its top. --plan-r is the card radius (md unless radius sets it).
 */
export const planProgressClipClass = 'pointer-events-none absolute inset-px overflow-hidden rounded-[calc(var(--plan-r,var(--cs-radius-md))-1px)]';
export const planProgressClass = 'block h-2 bg-fill-pressed';
export const planProgressFillClass = 'block h-full w-(--plan-progress) bg-success-solid transition-[width] duration-base ease-standard';

/** Header: title row, space-between, padding 4px 6px 6px, small semibold; the count is tertiary tabular numerals. */
export const planHeaderClass = 'flex items-center justify-between px-6 pb-6 pt-4 text-small font-semibold text-text';
export const planCountClass = 'font-normal tabular-nums text-text-tertiary';

/**
 * One row. size steps its height and type: xs 24 / caption · sm 26 / small (medium) · md 28 / body · lg 32 / body.
 * A done row steps one type size down and is struck through; the current row sits on bg-sunken; a failed row keeps the
 * danger text.
 */
export const planItem = cva('flex animate-rise items-center gap-8 rounded-sm px-6 transition-control', {
  variants: {
    status: {
      done: 'text-text-tertiary',
      current: 'bg-bg-sunken font-medium',
      upcoming: '',
      failed: 'text-danger-text',
      skipped: 'text-text-tertiary',
    },
    size: { xs: 'min-h-24 text-caption', sm: 'min-h-26 text-small font-medium', md: 'min-h-28 text-body', lg: 'min-h-32 text-body' },
  },
  // A done row steps one type size down (and one text step dimmer, above): finished work recedes.
  compoundVariants: [
    { status: 'done', size: 'sm', className: 'text-caption' },
    { status: 'done', size: 'md', className: 'text-small font-medium' },
    { status: 'done', size: 'lg', className: 'text-body' },
  ],
  defaultVariants: { status: 'upcoming', size: 'md' },
});

/** The 16px mark box: success check disc (done), the now mark, the danger glyph (failed) or a dashed circle (todo). */
export const planIndicator = cva('grid size-icon-md shrink-0 place-items-center transition-control', {
  variants: {
    status: {
      done: 'rounded-full bg-success-wash text-success-text [&_svg]:size-icon-xs',
      current: '',
      upcoming: '',
      failed: 'text-danger-text [&_svg]:size-icon-sm',
      skipped: 'text-text-tertiary [&_svg]:size-icon-sm',
    },
  },
  defaultVariants: { status: 'upcoming' },
});

/** The now mark: the default particles or the app's own mark, 14px. It moves only while its step is busy. */
export const planLiveClass = 'grid size-icon-sm place-items-center';

export const planTodoRingClass = 'size-icon-sm rounded-full border border-dashed border-border-strong';

/** Done labels are struck through in border-subtle. */
export const planLabel = cva('', {
  variants: { status: { done: 'line-through decoration-border-subtle', current: '', upcoming: '', failed: '', skipped: 'line-through decoration-border-subtle' } },
  defaultVariants: { status: 'upcoming' },
});
/** End note ("Card form"): caption, text-tertiary. */
export const planDetailClass = 'ms-auto text-caption font-normal text-text-tertiary';

/** A pressable row (onRowPress): the row body as a button filling the row. */
export const planPressRowClass = 'press flex min-w-0 flex-1 cursor-pointer items-center gap-8 self-stretch rounded-sm text-left';
