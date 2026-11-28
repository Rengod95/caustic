import { cva } from 'class-variance-authority';

// size steps the type and the row gap (md, the specimen size). The token names and the raw values set their own monospace.
export const tokenDiffVariants = cva('grid grid-cols-[1fr_auto_auto_auto] items-center gap-y-4', {
  variants: {
    size: { xs: 'gap-y-2 text-code-sm', sm: 'text-code-sm', md: 'text-code', lg: 'gap-y-6 text-title-lg' },
  },
  defaultVariants: { size: 'md' },
});

/** The token name cell (the free 1fr column), in text.secondary (the specimen). Every second
 * name sits on a neutral.well band (stripe) so the eye keeps the row across the wide gap (owner 2026-10-28). neutral.well, not
 * neutral.tint: tint equals bg.app, so the band vanished on the app background; well is opaque per surface (round 4). */
export const tokenDiffKeyVariants = cva('flex min-w-0 items-center gap-8 rounded-xs px-4 text-text-secondary', {
  variants: {
    stripe: { false: '', true: 'bg-bg-sunken' },
  },
  defaultVariants: { stripe: false },
});

/** A dotted divider.line leader from the end of the name to the values (2px dots every 6px), so a value reads back to its name. */
export const tokenDiffLeaderVariants = cva(
  'h-6 min-w-8 flex-1 bg-[radial-gradient(circle,var(--cs-color-border)_1px,transparent_1px)] bg-size-[calc(var(--spacing)*6)_calc(var(--spacing)*6)] bg-position-[right_center] bg-repeat-x',
);

// The old and new values. variant: soft = the diff fills and texts (the specimen); solid = danger.solid / success.solid with
// their on colours; outline = the diff texts in a 1px danger / success border; ghost = the diff texts alone.
// radius sets the corner of both values (xs, the own). Both values are raw values, so they take the monospace family.

export const tokenDiffFromVariants = cva('ml-8 rounded-xs px-4 line-through font-mono', {
  variants: {
    variant: { soft: '', solid: '', outline: '', ghost: '' },
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: '', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
  },
  compoundVariants: [
    { variant: 'soft', className: 'bg-danger-wash text-danger-text' },
    { variant: 'solid', className: 'bg-danger-solid text-danger-on' },
    { variant: 'outline', className: 'text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'ghost', className: 'text-danger-text' },
  ],
  defaultVariants: { variant: 'soft', radius: 'xs' },
});
export const tokenDiffArrowVariants = cva('ml-8 text-text-tertiary');
export const tokenDiffToVariants = cva('ml-8 rounded-xs px-4 no-underline font-mono', {
  variants: {
    variant: { soft: '', solid: '', outline: '', ghost: '' },
    radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: '', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
  },
  compoundVariants: [
    { variant: 'soft', className: 'bg-success-wash text-success-text' },
    { variant: 'solid', className: 'bg-success-solid text-success-on' },
    { variant: 'outline', className: 'text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'ghost', className: 'text-success-text' },
  ],
  defaultVariants: { variant: 'soft', radius: 'xs' },
});
