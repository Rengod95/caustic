import { cva } from 'class-variance-authority';

/**
 * A titled stack is a padded section with a hairline under it (none on the last one). Common props (owner
 * 2026-10-26), unset = today: variant ghost (default) is the bare section (a hue colours the title); solid puts it on
 * surface.raised (a hue adds its border 6 edge), soft on the tone's soft 3, outline draws the tone's border 6 edge. radius
 * and shadow shape that panel. size sets the section rhythm itself: xs 8 / 6 · sm 10 / 8 · lg 16 / 12 (padding / gap);
 * md (default) is 12 / 8.
 */
export const propertyStackVariants = cva('grid content-start gap-8 border-b border-border-subtle bg-inherit p-12 last:border-b-0', {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-6 p-8', sm: 'gap-8 p-10', md: '', lg: 'gap-12 p-16' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-raised' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'solid', tone: 'success', className: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'solid', tone: 'warning', className: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'solid', tone: 'danger', className: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'solid', tone: 'info', className: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted' },
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'outline', tone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'ghost', tone: 'accent', className: '[&_[data-slot=property-stack-title]]:text-text' },
    { variant: 'ghost', tone: 'success', className: '[&_[data-slot=property-stack-title]]:text-success-text' },
    { variant: 'ghost', tone: 'warning', className: '[&_[data-slot=property-stack-title]]:text-warning-text' },
    { variant: 'ghost', tone: 'danger', className: '[&_[data-slot=property-stack-title]]:text-danger-text' },
    { variant: 'ghost', tone: 'info', className: '[&_[data-slot=property-stack-title]]:text-info-text' },
    { variant: 'ghost', tone: 'agent', className: '[&_[data-slot=property-stack-title]]:text-text-secondary' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'ghost', radius: 'none', shadow: 'none', size: 'md' },
});

/**
 * An untitled stack is the bare list (the former EffectsStack): no section and no box of its own. radius and shadow style
 * the root (unset: none); tone, variant and size are forwarded to every StackRow (see the component).
 */
export const propertyStackBareVariants = cva('', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { radius: 'none', shadow: 'none' },
});

/**
 * The row list. paint: a grid, rows 8px apart. effect: one list, rows 4px apart (owner 2026-10-27, proposal A: the
 * section spacing belongs between the stack and the editor, not between rows); in the bare stack size steps that gap
 * (xs 0, sm 2, md 4, lg 8).
 */
export const propertyStackListVariants = cva('', {
  variants: {
    kind: { paint: 'grid gap-8', effect: 'flex flex-col gap-4' },
    bare: { true: '', false: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { kind: 'effect', bare: true, size: 'xs', className: 'gap-0' },
    { kind: 'effect', bare: true, size: 'sm', className: 'gap-2' },
    { kind: 'effect', bare: true, size: 'lg', className: 'gap-8' },
  ],
  defaultVariants: { kind: 'paint', bare: false, size: 'md' },
});

/** The section title in the inspector caption style (owner 2026-10-28): uppercase caption type
 *  with the caption tracking, text.tertiary, at every size; a ghost hued stack colours it with the tone text. */
export const propertyStackTitleVariants = cva('text-caption font-medium uppercase text-text-tertiary');

/** The item being edited (aria-current): the selected inversion (ink fill, paper text; the utility re-points the text
 *  tokens so the name, meta and actions invert with it), and the icon tile drops its track fill so it does not sit as a
 *  pale square on the ink. Owner 2026-10-27: the preview filled the row in the text colour; the text must invert. */
export const propertyStackRowSelectedVariants = cva('selected hover:bg-surface-inverse [&_[data-slot=stack-row-icon]]:bg-transparent');

/** A row added after the first render rises once (enter); the rows present at mount stay still. A removed row plays its exit and
 *  takes no pointer while it leaves (leaving). */
export const propertyStackRowMotionVariants = cva('', {
  variants: {
    enter: { true: 'animate-rise', false: '' },
    leaving: { true: 'animate-exit pointer-events-none [--cs-enter-x:0] [--cs-enter-y:0] [--cs-enter-scale:1]', false: '' },
  },
  defaultVariants: { enter: false, leaving: false },
});

/** The open inline editor under its row: a grid, 8px gap. It mounts when it opens and rises once (a keyboard open is instant). */
export const propertyStackDetailVariants = cva('grid gap-8', { variants: { enter: { true: 'animate-rise', false: '' } }, defaultVariants: { enter: false } });
