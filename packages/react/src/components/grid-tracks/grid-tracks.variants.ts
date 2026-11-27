import { cva } from 'class-variance-authority';

// Disabled is a colour, not opacity: the fields and buttons draw their own disabled colours; the quiet labels take disabled text.
export const gridTracksVariants = cva('group/grid-tracks grid gap-12 font-ui');

export const gridTracksHeading = cva('text-caption font-semibold text-text-tertiary group-aria-disabled/grid-tracks:text-text-disabled');

/** One track row: as tall as the NumberField beside the switch (32px); lg rows are 40px. */
export const gridTracksRow = cva('animate-rise flex items-center gap-6', {
  variants: { size: { xs: 'h-control-lg', sm: 'h-control-lg', md: 'h-control-lg', lg: 'h-control-xl' } },
  defaultVariants: { size: 'md' },
});

// Left-aligned in its 16px column (owner 2026-10-27: keep the numbers flush left, not centred), inherits the font (no mono), tabular so 1 and 10 share a start.
export const gridTracksIndex = cva('w-16 shrink-0 text-left text-caption tabular-nums text-text-tertiary group-aria-disabled/grid-tracks:text-text-disabled');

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

/** The footer slot: layout space only. The caller places its own Button (for example "Add column") here. */
export const gridTracksFooter = cva('flex min-w-0 items-center');
