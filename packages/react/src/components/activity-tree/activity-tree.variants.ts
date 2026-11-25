import { cva } from 'class-variance-authority';

// Five common props (lib/common-props.ts). Each axis' default is the tree's own look and adds no class.
// variant boxes the tree (ghost = bare, the default; solid = opaque tone soft, soft = tone tint, outline = tone edge);
// tone colours the box and the call glyphs; size steps the row height and type.
export const activityTreeVariants = cva('grid gap-14', {
  variants: {
    variant: { solid: 'rounded-md p-12', soft: 'rounded-md p-12', outline: 'rounded-md p-12', ghost: '' },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    radius: {
      none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
      xl: '', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
    },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-base' },
    { variant: 'solid', tone: 'accent', className: 'bg-accent-soft' },
    { variant: 'solid', tone: 'success', className: 'bg-success-soft' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-soft' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-soft' },
    { variant: 'solid', tone: 'info', className: 'bg-info-soft' },
    { variant: 'solid', tone: 'agent', className: 'bg-agent-soft' },
    { variant: 'soft', tone: 'neutral', className: 'bg-neutral-tint' },
    { variant: 'soft', tone: 'accent', className: 'bg-accent-tint' },
    { variant: 'soft', tone: 'success', className: 'bg-success-tint' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-tint' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-tint' },
    { variant: 'soft', tone: 'info', className: 'bg-info-tint' },
    { variant: 'soft', tone: 'agent', className: 'bg-agent-tint' },
    { variant: 'outline', tone: 'neutral', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-neutral-border)]' },
    { variant: 'outline', tone: 'accent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-accent-border)]' },
    { variant: 'outline', tone: 'success', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-success-border)]' },
    { variant: 'outline', tone: 'warning', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-warning-border)]' },
    { variant: 'outline', tone: 'danger', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-danger-border)]' },
    { variant: 'outline', tone: 'info', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-info-border)]' },
    { variant: 'outline', tone: 'agent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-agent-border)]' },
  ],
  defaultVariants: { variant: 'ghost', tone: 'neutral', radius: 'xl', shadow: 'none' },
});


/** List rows: glyph column, text, auto meta column. rise: a row that appears after the first paint rises in (see ActivityTree). */
export const activityStepVariants = cva('grid grid-cols-[var(--cs-size-check)_1fr_auto] items-center gap-8 text-text-primary', {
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
  variants: { status: { done: 'text-text-secondary', active: 'font-medium text-text-primary', failed: 'text-danger-text', pending: 'text-text-tertiary', skipped: 'text-text-tertiary line-through' } },
  defaultVariants: { status: 'done' },
});

export const activityStepGlyphVariants = cva('grid size-icon-md animate-pop place-items-center [&_svg]:size-icon-sm', {
  variants: { state: { done: 'text-success-text', failed: 'text-danger-text', quiet: 'text-text-tertiary' } },
  defaultVariants: { state: 'done' },
});
/** A collapsible step's label: a bare button in the label column with a trailing chevron that turns when the step is open. */
export const activityToggleVariants = cva('inline-flex min-w-0 cursor-pointer items-center gap-4 justify-self-start rounded-sm text-start outline-none focus-visible:shadow-focus');
export const activityChevronVariants = cva('size-icon-sm shrink-0 text-text-tertiary transition-control', {
  variants: { open: { true: '', false: '-rotate-90' } },
  defaultVariants: { open: true },
});
/** Call glyph: secondary, the tone graphic when a tone is set, danger when the call failed. */
export const activityCallGlyphVariants = cva('grid size-icon-md place-items-center [&_svg]:size-icon-sm', {
  variants: {
    tone: {
      neutral: 'text-text-secondary', accent: 'text-accent-graphic', success: 'text-success-graphic', warning: 'text-warning-graphic',
      danger: 'text-danger-graphic', info: 'text-info-graphic', agent: 'text-agent-graphic',
    },
    failed: { true: 'text-danger-text', false: '' },
  },
  defaultVariants: { tone: 'neutral', failed: false },
});

export const activityOrbVariants = cva('mx-2 orb orb-sm');
export const activityWorkerOrbVariants = cva('orb orb-dot animate-none');
