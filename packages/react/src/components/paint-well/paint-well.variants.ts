import { cva } from 'class-variance-authority';

/**
 * The paint row and its message: a bare column (variant ghost, the default). Common props (owner 2026-10-26): solid, soft
 * and outline put the row on a 6px-inset panel (surface.raised with a hairline, the tone's soft 3, or the tone's border 6
 * edge; a hue on solid draws its border 6); radius and shadow shape that panel. The tone never touches the paint itself.
 */
export const paintWellVariants = cva('flex min-w-0 flex-col gap-8', {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      variant: { solid: '', soft: '', outline: '', ghost: '' },
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'solid', tone: 'success', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'solid', tone: 'warning', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'solid', tone: 'danger', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'solid', tone: 'info', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-raised p-6 shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted p-6' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted p-6' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash p-6' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash p-6' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash p-6' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash p-6' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted p-6' },
    { variant: 'outline', tone: 'neutral', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'accent', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'outline', tone: 'agent', className: 'p-6 shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'ghost', radius: 'none', shadow: 'none' },
});

/** Well, hex and alpha (or Detach) in one row; the row is the height of the Input at that size (xs 32 · sm 36 · md 40 · lg 44) and the gap steps with it (8 · 8 · 10 · 12). */
export const paintWellRowVariants = cva('grid grid-cols-[auto_1fr_auto] items-center', {
  variants: { size: { xs: 'h-field-xs gap-8', sm: 'h-field-sm gap-8', md: 'h-field-md gap-10', lg: 'h-field-lg gap-12' } },
  defaultVariants: { size: 'md' },
});

/**
 * The swatch beside the fields: the field height minus a 4px inset on each side (24 · 28 · 32 · 36 for the 32 · 36 · 40 · 44
 * fields), always a square, sm radius. It sits flush with the field's top and bottom edge lines (the inset keeps it a touch
 * lighter than the field so it does not read as a second, bigger control). Round 5 (owner 2026-11-28).
 */
export const paintWellSwatchVariants = cva('shrink-0 rounded-sm', {
  variants: { size: { xs: 'size-24', sm: 'size-28', md: 'size-32', lg: 'size-36' } },
  defaultVariants: { size: 'md' },
});

/** The alpha column steps with the field: 64 · 68 · 72 · 80 (room for "100" and the % suffix at each type step). */
export const paintWellAlphaVariants = cva('', {
  variants: { size: { xs: 'w-64', sm: 'w-68', md: 'w-72', lg: 'w-80' } },
  defaultVariants: { size: 'md' },
});

/**
 * Bound (owner 2026-10-28, proposal A): the hex and alpha columns become one token chip row, not a field, so a bound
 * paint does not look editable: the accent chip look (accent.soft fill, a 1px accent.border edge, lg radius like the
 * fields), the mono Badge (link icon and the token path in mono, accent text) and Detach inside at its end.
 * Disabled is colour; reserved keeps the look and sets aria-busy.
 */
export const paintWellTokenVariants = cva([
  'col-span-2 flex h-full min-w-0 items-center gap-4 rounded-md bg-surface-muted pl-4 pr-2 shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  'data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  'data-[disabled]:[&_[data-slot^=badge]]:text-text-disabled',
]);

/**
 * The error message (owner 2026-10-28): one thin row in a box, no glyph. danger.soft fill with a 1px danger.border edge,
 * the fields' lg radius, 8px inline and 2px block padding around hint text in danger.text (22px, a control-sm row).
 */
export const paintWellMessageVariants = cva('animate-rise flex min-h-control-sm items-center rounded-md bg-danger-wash px-8 py-2 text-caption text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]');
