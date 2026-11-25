import { cva } from 'class-variance-authority';

// Disabled is a colour, not opacity: the fields and buttons draw their own disabled colours; the quiet labels take disabled text.
export const gridTracksVariants = cva('group/grid-tracks grid gap-12 font-ui');

/** Common radius / shadow (lib/common-props) of the root; unset keeps the frameless stack. */
export const gridTracksFrameVariants = cva('', {
  variants: {
    // Common radius / shadow (lib/common-props): the default key is the component's own look (no class).
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { radius: 'none', shadow: 'none' },
});

export const gridTracksHeading = cva('text-caption font-semibold text-text-tertiary group-aria-disabled/grid-tracks:text-text-disabled');

/** One track row: as tall as the NumberField beside the switch (32px); lg rows are 40px. */
export const gridTracksRow = cva('animate-rise flex items-center gap-6', {
  variants: { size: { xs: 'h-control-lg', sm: 'h-control-lg', md: 'h-control-lg', lg: 'h-control-xl' } },
  defaultVariants: { size: 'md' },
});

// Left-aligned in its 16px column (owner 2026-10-27: keep the numbers flush left, not centred), tabular so 1 and 10 share a start.
export const gridTracksIndex = cva('w-16 shrink-0 text-left font-mono text-code-sm tabular-nums text-text-tertiary group-aria-disabled/grid-tracks:text-text-disabled');

// A 32px track (md) so the switch lines up with the NumberField beside it; item radius = track radius - 2px inset (P5).
// The three units share one column width (owner 2026-10-27): equal grid columns, at least the item minimum below, so
// fr, px and Auto are the same size and every row's switch lines up.
export const gridTracksUnit = cva('inline-grid shrink-0 grid-flow-col auto-cols-fr gap-px bg-fill-pressed p-2', {
  variants: {
    size: {
      xs: 'h-control-sm rounded-sm',
      sm: 'h-control-md rounded-sm',
      md: 'h-control-lg rounded-sm',
      lg: 'h-control-xl rounded-md',
    },
  },
  defaultVariants: { size: 'md' },
});

// The chosen unit is the raised segment thumb (control.raised + control.edge), never the selected inversion.
export const gridTracksUnitItem = cva(
  [
    'cursor-pointer whitespace-nowrap bg-transparent px-8 font-ui font-medium text-text-tertiary outline-none',
    'transition-control hover:text-text focus-visible:shadow-focus',
    'aria-checked:bg-surface-raised aria-checked:text-text aria-checked:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
    'aria-checked:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
    'disabled:pointer-events-none disabled:text-text-disabled disabled:aria-checked:text-text-disabled',
  ],
  {
    variants: {
      size: {
        xs: 'h-control-xs min-w-28 rounded-xs text-caption font-semibold',
        sm: 'h-control-sm min-w-32 rounded-sm text-caption',
        md: 'h-control-md min-w-40 rounded-sm text-caption',
        lg: 'h-control-lg min-w-48 rounded-sm px-10 text-small font-medium',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

/**
 * The add row. The variant is its emphasis and the tone its colour family (lib/common-props): outline neutral is the
 * dashed border.strong row (today); hued outline = border 6 dashes and the tone text, tint 2 on hover; soft = soft 3 fill;
 * solid = solid 9 fill (neutral: ink); ghost = no edge until hover.
 */
export const gridTracksAdd = cva(
  [
    // mt-8: 12px from the last track (the list gap is 4), so the add row reads as its own part (owner 2026-10-27).
    'mt-8 flex w-full cursor-pointer items-center justify-center gap-6 rounded-sm border border-dashed px-12 font-ui outline-none',
    'transition-control focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:border-border-subtle disabled:bg-transparent disabled:text-text-disabled',
  ],
  {
    variants: {
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      variant: {
        solid: 'border-transparent bg-surface-inverse text-text-inverse hover:bg-surface-inverse',
        soft: 'border-transparent bg-surface-muted text-text hover:bg-surface-muted active:bg-surface-muted',
        outline: 'border-border-strong bg-transparent text-text-secondary hover:bg-fill-hover hover:text-text',
        ghost: 'border-transparent bg-transparent text-text-secondary hover:bg-fill-hover hover:text-text',
      },
      size: {
        xs: 'h-control-md text-caption [&_svg]:size-icon-xs',
        sm: 'h-control-lg text-small font-medium [&_svg]:size-icon-sm',
        md: 'h-add-row text-body [&_svg]:size-icon-sm',
        lg: 'h-control-2xl text-body font-medium [&_svg]:size-icon-md',
      },
    },
    compoundVariants: [
      // solid × tone
      { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse' },
      { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on hover:bg-success-solid' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on hover:bg-warning-solid' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on hover:bg-danger-solid' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on hover:bg-info-solid' },
      { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse text-text-inverse hover:bg-surface-inverse' },
      // soft × tone
      { variant: 'soft', tone: 'accent', className: 'bg-surface-muted text-text hover:bg-surface-muted active:bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text hover:bg-success-wash active:bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text hover:bg-warning-wash active:bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text hover:bg-danger-wash active:bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text hover:bg-info-wash active:bg-info-wash' },
      { variant: 'soft', tone: 'agent', className: 'bg-surface-muted text-text-secondary hover:bg-surface-muted active:bg-surface-muted' },
      // outline × tone
      { variant: 'outline', tone: 'accent', className: 'border-border text-text hover:bg-surface-muted hover:text-text' },
      { variant: 'outline', tone: 'success', className: 'border-success-edge text-success-text hover:bg-success-wash hover:text-success-text' },
      { variant: 'outline', tone: 'warning', className: 'border-warning-edge text-warning-text hover:bg-warning-wash hover:text-warning-text' },
      { variant: 'outline', tone: 'danger', className: 'border-danger-edge text-danger-text hover:bg-danger-wash hover:text-danger-text' },
      { variant: 'outline', tone: 'info', className: 'border-info-edge text-info-text hover:bg-info-wash hover:text-info-text' },
      { variant: 'outline', tone: 'agent', className: 'border-border text-text-secondary hover:bg-surface-muted hover:text-text-secondary' },
      // ghost × tone
      { variant: 'ghost', tone: 'accent', className: 'text-text hover:bg-surface-muted hover:text-text' },
      { variant: 'ghost', tone: 'success', className: 'text-success-text hover:bg-success-wash hover:text-success-text' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-text hover:bg-warning-wash hover:text-warning-text' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-text hover:bg-danger-wash hover:text-danger-text' },
      { variant: 'ghost', tone: 'info', className: 'text-info-text hover:bg-info-wash hover:text-info-text' },
      { variant: 'ghost', tone: 'agent', className: 'text-text-secondary hover:bg-surface-muted hover:text-text-secondary' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'outline', size: 'md' },
  },
);
