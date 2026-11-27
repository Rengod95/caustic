import { cva } from 'class-variance-authority';

export const colorWellVariants = cva(
  [
    'relative inline-block shrink-0 overflow-hidden align-middle transition-[box-shadow,scale,outline-color] duration-quick ease-standard',
    'shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]',
    // The checkerboard sits under every paint, so a translucent colour reads without a separate appearance.
    'checker',
    // Selected is the ink selection ring (selection.fill, 2px) set 2px off the swatch. It is an outline, so the gap is
    // transparent and reads on any surface, and it follows the swatch corner. Focus draws its own ring on the swatch inside it.
    'outline-2 outline-offset-2 outline-solid outline-transparent data-[selected]:outline-surface-inverse',
    // Disabled keeps the user paint; the disabled edge is drawn on the paint layers, which cover the root.
    'aria-disabled:cursor-default',
  ],
  {
    variants: {
      size: { xs: 'size-16 rounded-xs', sm: 'size-control-xs rounded-sm', md: 'size-control-lg rounded-sm', lg: 'size-control-xl rounded-md' },
      // Common props (lib/common-props.ts): variant and tone draw the edge on the paint layer (colorWellPaintVariants);
      // radius / shadow are applied by ColorWell with radiusClass / shadowClass after these classes.
      variant: { solid: '', soft: '', outline: '', ghost: '' },
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      radius: { none: '', '2xs': '', xs: '', sm: '', md: '', lg: '', xl: '', '2xl': '', '3xl': '', '4xl': '', full: '' },
      shadow: { none: '', '1': '', '2': '', '3': '', '4': '', '5': '' },
      interactive: { true: 'cursor-pointer focus-visible:shadow-focus active:scale-95', false: '' },
    },
    defaultVariants: { size: 'md', variant: 'outline', tone: 'neutral', radius: 'md', shadow: 'none', interactive: false },
  },
);

/**
 * The paint layer carries the visible edge: outline (default) = 1px (neutral: swatch.edge, a hue: its border 6), solid =
 * 2px in the graphic 8, soft = a 3px mat in the soft 3, ghost = none. Disabled always draws the disabled.border hairline.
 */
export const colorWellPaintVariants = cva(
  'absolute inset-0 rounded-[inherit] transition-colors duration-quick ease-standard in-aria-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  {
    variants: {
      mixed: { true: 'bg-surface bg-[repeating-linear-gradient(135deg,var(--cs-color-fill-selected)_0_calc(var(--spacing)*3),transparent_calc(var(--spacing)*3)_calc(var(--spacing)*6))]', false: '[background:var(--well-color)]' },
      edge: { solid: '', soft: '', outline: '', ghost: '' },
      edgeTone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    },
    compoundVariants: [
      { edge: 'outline', edgeTone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]' },
      { edge: 'outline', edgeTone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { edge: 'outline', edgeTone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { edge: 'outline', edgeTone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { edge: 'outline', edgeTone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { edge: 'outline', edgeTone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { edge: 'outline', edgeTone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { edge: 'solid', edgeTone: 'neutral', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-text-tertiary)]' },
      { edge: 'solid', edgeTone: 'accent', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-text)]' },
      { edge: 'solid', edgeTone: 'success', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-success)]' },
      { edge: 'solid', edgeTone: 'warning', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-warning)]' },
      { edge: 'solid', edgeTone: 'danger', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-danger)]' },
      { edge: 'solid', edgeTone: 'info', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-info)]' },
      { edge: 'solid', edgeTone: 'agent', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-text-tertiary)]' },
      { edge: 'soft', edgeTone: 'neutral', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-fill-pressed)]' },
      { edge: 'soft', edgeTone: 'accent', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-surface-muted)]' },
      { edge: 'soft', edgeTone: 'success', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-success-wash)]' },
      { edge: 'soft', edgeTone: 'warning', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-warning-wash)]' },
      { edge: 'soft', edgeTone: 'danger', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-danger-wash)]' },
      { edge: 'soft', edgeTone: 'info', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-info-wash)]' },
      { edge: 'soft', edgeTone: 'agent', className: 'shadow-[inset_0_0_0_calc(var(--spacing)*3)_var(--cs-color-surface-muted)]' },
    ],
    defaultVariants: { mixed: false, edge: 'outline', edgeTone: 'neutral' },
  },
);
