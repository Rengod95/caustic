import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, subtleEdgeClass, type BlockRadius2, type Shadow2, type Tone2, type Variant2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). The box is a list container: variant boxes the tree (ghost = bare, the default; soft = the tone wash;
// subtle = the soft face plus a 1px tone edge; outline = a 1px tone edge). solid is not offered: the rows keep their own
// text colours, and a tree box is a tint or an edge, never a solid face (a 1.0 solid reads as soft). tone colours the box
// and the call glyphs. radius is the box corner (BlockRadius2, md by default). The status marks are DotOrb (D6), not colour.
export const activityTreeVariants = cva('grid gap-14', {
  variants: {
    variant: { subtle: 'p-12', soft: 'p-12', outline: 'p-12', ghost: '' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    radius: radius2Class,
  },
  compoundVariants: [
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
    { variant: 'outline', tone: 'neutral', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
  ],
  defaultVariants: { variant: 'ghost', tone: 'neutral', radius: 'md' },
});

/** The row list. gap: auto (unset) keeps the rows flush, as before; a token sets the space between rows (D8 gap axis). */
export const activityListVariants = cva('m-0 grid list-none p-0', {
  variants: { gap: gap2Class },
  defaultVariants: { gap: 'auto' },
});

/** List rows: glyph column, text, auto meta column. rise: a row that appears after the first paint rises in (see ActivityTree). */
export const activityStepVariants = cva('grid grid-cols-[var(--cs-size-check)_1fr_auto] items-center gap-8 text-text', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: { xs: 'min-h-24 text-caption', sm: 'min-h-24 text-small font-medium', md: 'min-h-28 text-body', lg: 'min-h-32 text-body' },
  },
  defaultVariants: { rise: true, size: 'md' },
});
export const activityCallVariants = cva('grid grid-cols-[var(--cs-size-check)_1fr_auto] items-center gap-8 pl-check text-text-secondary', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: { xs: 'min-h-24 text-caption', sm: 'min-h-24 text-small font-medium', md: 'min-h-28 text-body', lg: 'min-h-32 text-body' },
  },
  defaultVariants: { rise: true, size: 'md' },
});
/** Step label: a finished step steps back to secondary, the running one stays primary in medium weight (owner B). */
export const activityLabelVariants = cva('', {
  variants: { status: { done: 'text-text-secondary', active: 'font-medium text-text', failed: 'text-danger-text', pending: 'text-text-tertiary', skipped: 'text-text-tertiary line-through' } },
  defaultVariants: { status: 'done' },
});

export const activityStepGlyphVariants = cva('grid size-icon-md animate-pop place-items-center [&_svg]:size-icon-sm', {
  variants: { state: { done: 'text-success-text', failed: 'text-danger-text', quiet: 'text-text-tertiary' } },
  defaultVariants: { state: 'done' },
});
/** The 16px box of a status mark in the glyph column; it holds the 12px DotOrb of the active step, centred like the glyphs. */
export const activityOrbVariants = cva('grid size-icon-md place-items-center');
/** A collapsible step's label: a bare button in the label column with a trailing chevron that turns when the step is open. */
export const activityToggleVariants = cva('inline-flex min-w-0 cursor-pointer items-center gap-4 justify-self-start rounded-sm text-start outline-none focus-visible:shadow-focus');
export const activityChevronVariants = cva('size-icon-sm shrink-0 text-text-tertiary transition-control', {
  variants: { open: { true: '', false: '-rotate-90' } },
  defaultVariants: { open: true },
});
/** Call glyph: secondary, the status mark colour when a tone is set, danger when the call failed. */
export const activityCallGlyphVariants = cva('grid size-icon-md place-items-center [&_svg]:size-icon-sm', {
  variants: {
    tone: { neutral: 'text-text-secondary', success: 'text-success', warning: 'text-warning', danger: 'text-danger', info: 'text-info' },
    failed: { true: 'text-danger-text', false: '' },
  },
  defaultVariants: { tone: 'neutral', failed: false },
});

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva calls, so the cva only sees 2.0 keys.

/** accent and agent have no 2.0 name: they read as ink (neutral). */
export type LegacyTone = 'accent' | 'agent';
/** solid is not offered by this tree; it reads as soft. */
export type LegacyVariant = 'solid';
/** 1.0 radius names with no 2.0 container name: 2xs→xs, 2xl→md, 3xl→lg; 4xl and full (a pill) read as the largest container corner, xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** 1.0 elevations, mapped to the 2.0 height shadows (1→sm, 2–3→md, 4–5→lg). */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';
/** The emphasis values this tree offers: the 2.0 set without solid. */
export type ActivityVariant = Exclude<Variant2, 'solid'>;

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

export function toVariant2(variant: ActivityVariant | LegacyVariant | undefined): ActivityVariant | undefined {
  return variant === 'solid' ? 'soft' : variant;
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

