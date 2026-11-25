import { cva } from 'class-variance-authority';

// size steps the mono type and the row gap (mono-relaxed at md, the specimen); shadow lifts the list (none: flat).
export const tokenDiffVariants = cva('grid grid-cols-[1fr_auto_auto_auto] items-center gap-y-4 font-mono', {
  variants: {
    size: { xs: 'gap-y-2 font-mono text-code-sm', sm: 'text-code-sm', md: 'text-code', lg: 'gap-y-6 text-title-lg' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { size: 'md', shadow: 'none' },
});

/** The token name cell (the free 1fr column); tone colours it (text.secondary when neutral, the specimen). Every second
 * name sits on a neutral.well band (stripe) so the eye keeps the row across the wide gap (owner 2026-10-28). neutral.well, not
 * neutral.tint: tint equals bg.app, so the band vanished on the app background; well is opaque per surface (round 4). */
export const tokenDiffKeyVariants = cva('flex min-w-0 items-center gap-8 rounded-xs px-4', {
  variants: {
    stripe: { false: '', true: 'bg-neutral-well' },
    tone: {
      neutral: 'text-text-secondary',
      accent: 'text-accent-text',
      success: 'text-success-text',
      warning: 'text-warning-text',
      danger: 'text-danger-text',
      info: 'text-info-text',
      agent: 'text-agent-text',
    },
  },
  defaultVariants: { tone: 'neutral', stripe: false },
});

/** A dotted divider.line leader from the end of the name to the values (2px dots every 6px), so a value reads back to its name. */
export const tokenDiffLeaderVariants = cva(
  'h-6 min-w-8 flex-1 bg-[radial-gradient(circle,var(--cs-color-divider-line)_1px,transparent_1px)] bg-size-[calc(var(--spacing) * 6)_calc(var(--spacing) * 6)] bg-position-[right_center] bg-repeat-x',
);

// The old and new values. variant: soft = the diff fills and texts (the specimen); solid = danger.solid / success.solid with
// their on colours; outline = the diff texts in a 1px danger / success border; ghost = the diff texts alone.
// radius sets the corner of both values (xs, the own).

export const tokenDiffFromVariants = cva('ml-8 rounded-xs px-4 line-through', {
  variants: {
    variant: { soft: '', solid: '', outline: '', ghost: '' },
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: '', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
  },
  compoundVariants: [
    { variant: 'soft', className: 'bg-diff-remove-bg text-diff-remove-text' },
    { variant: 'solid', className: 'bg-danger-solid text-danger-on' },
    { variant: 'outline', className: 'text-diff-remove-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-border)]' },
    { variant: 'ghost', className: 'text-diff-remove-text' },
  ],
  defaultVariants: { variant: 'soft', radius: 'xs' },
});
export const tokenDiffArrowVariants = cva('ml-8 text-text-tertiary');
export const tokenDiffToVariants = cva('ml-8 rounded-xs px-4 no-underline', {
  variants: {
    variant: { soft: '', solid: '', outline: '', ghost: '' },
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: '', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
  },
  compoundVariants: [
    { variant: 'soft', className: 'bg-diff-add-bg text-diff-add-text' },
    { variant: 'solid', className: 'bg-success-solid text-success-on' },
    { variant: 'outline', className: 'text-diff-add-text shadow-[inset_0_0_0_1px_var(--cs-color-success-border)]' },
    { variant: 'ghost', className: 'text-diff-add-text' },
  ],
  defaultVariants: { variant: 'soft', radius: 'xs' },
});
