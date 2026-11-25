import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, subtleEdgeClass, type Variant2 } from '../../lib/common-props.ts';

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

/** The emphasis values this tree offers: the 2.0 set without solid. */
export type ActivityVariant = Exclude<Variant2, 'solid'>;
