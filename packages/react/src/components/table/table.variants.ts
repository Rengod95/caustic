import { cva, type VariantProps } from 'class-variance-authority';

// The container. tone sets --tone-edge (outline hairline), --tone-fill (soft) and --tone-raised (solid); variant picks:
//   outline  surface.translucent fill + 1px tone edge (border.subtle when neutral): the specimen, one depth cue
//   soft     tone soft fill (neutral.well when neutral), no edge
//   solid    raised fill (surface.raised when neutral, tone tint otherwise), no edge
//   ghost    no fill, no edge: the grid sits on the page
// Selected rows always invert (selected utility) and the current page stays the control-raised thumb, in every tone.
export const tableVariants = cva('w-full overflow-hidden rounded-md font-ui text-text-primary', {
  variants: {
    tone: {
      neutral: '[--tone-edge:var(--cs-color-border-subtle)] [--tone-fill:var(--cs-color-neutral-well)] [--tone-raised:var(--cs-color-surface-raised)]',
      accent: '[--tone-edge:var(--cs-color-accent-border)] [--tone-fill:var(--cs-color-accent-soft)] [--tone-raised:var(--cs-color-accent-tint)]',
      success: '[--tone-edge:var(--cs-color-success-border)] [--tone-fill:var(--cs-color-success-soft)] [--tone-raised:var(--cs-color-success-tint)]',
      warning: '[--tone-edge:var(--cs-color-warning-border)] [--tone-fill:var(--cs-color-warning-soft)] [--tone-raised:var(--cs-color-warning-tint)]',
      danger: '[--tone-edge:var(--cs-color-danger-border)] [--tone-fill:var(--cs-color-danger-soft)] [--tone-raised:var(--cs-color-danger-tint)]',
      info: '[--tone-edge:var(--cs-color-info-border)] [--tone-fill:var(--cs-color-info-soft)] [--tone-raised:var(--cs-color-info-tint)]',
      agent: '[--tone-edge:var(--cs-color-agent-border)] [--tone-fill:var(--cs-color-agent-soft)] [--tone-raised:var(--cs-color-agent-tint)]',
    },
    variant: {
      outline: 'bg-surface-translucent shadow-[inset_0_0_0_1px_var(--tone-edge)]',
      soft: 'bg-(--tone-fill)',
      solid: 'bg-(--tone-raised)',
      ghost: 'bg-transparent',
    },
      // The default key keeps the component's own corner and shadow (''); every other key sets that token (the radiusClass / shadowClass names of common-props.ts, written out so Tailwind, which scans ./components only, generates them).
      radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': '', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { tone: 'neutral', variant: 'outline', radius: '2xl', shadow: 'none' },
});

/** Column header cell: 28 / 32 / 38 / 40px for xs / sm / md / lg. Sticky at the top of the scroll area with its raised
 *  (opaque) fill, so rows pass under it. The divider is an inset shadow, not a border: a collapsed border stays in the
 *  grid and would not travel with the sticky cell. */
export const tableHeadingVariants = cva('sticky top-0 z-10 whitespace-nowrap bg-surface-raised-translucent text-small font-medium text-text-tertiary shadow-[inset_0_-1px_0_var(--cs-color-border-subtle)]', {
  variants: {
    size: { xs: 'h-28 px-8', sm: 'h-32 px-10', md: 'h-table-head-h px-12', lg: 'h-40 px-16' },
    dividers: { true: '', false: 'shadow-none' },
  },
  defaultVariants: { size: 'md', dividers: true },
});

/** Body row: 32 / 40 / 48 / 64px; divider.line hairline (one step lighter than border.subtle, owner 2026-10-28); hover fill;
 *  a selected row inverts (owner 2026-10-26, proposal B). */
export const tableRowVariants = cva('transition-colors duration-quick ease-standard', {
  variants: {
    size: { xs: 'h-32', sm: 'h-40', md: 'h-48', lg: 'h-64' },
    // multiple (default, with or without checkboxes): the selected row inverts. single: the selected row is one raised surface,
    // the fill and edge of the current item (control-raised, control-edge) drawn on its cells so the corners round.
    selection: {
      multiple: 'aria-selected:selected aria-selected:hover:bg-selection-fill-hover',
      single: [
        'aria-selected:[&>td]:bg-control-raised aria-selected:hover:[&>td]:bg-control-raised-hover',
        'aria-selected:[&>td]:shadow-[inset_0_1px_0_var(--cs-color-control-edge),inset_0_-1px_0_var(--cs-color-control-edge)]',
        'aria-selected:[&>td:first-child]:rounded-s-md aria-selected:[&>td:first-child]:shadow-[inset_1px_0_0_var(--cs-color-control-edge),inset_0_1px_0_var(--cs-color-control-edge),inset_0_-1px_0_var(--cs-color-control-edge)]',
        'aria-selected:[&>td:last-child]:rounded-e-md aria-selected:[&>td:last-child]:shadow-[inset_-1px_0_0_var(--cs-color-control-edge),inset_0_1px_0_var(--cs-color-control-edge),inset_0_-1px_0_var(--cs-color-control-edge)]',
      ],
    },
    // false: no hairline between rows; the hover fill moves to the cells so it rounds like the chosen row.
    dividers: {
      true: 'border-b border-divider-line last:border-b-0 hover:bg-neutral-hover',
      false: 'border-b-0 [&>td:first-child]:rounded-s-md [&>td:last-child]:rounded-e-md hover:[&>td]:bg-neutral-hover',
    },
    pickable: { true: 'cursor-pointer outline-none focus-visible:focus-ring', false: '' },
  },
  defaultVariants: { size: 'md', selection: 'multiple', dividers: true, pickable: false },
});

/** Data cell: follows the row height, with matching padding and type. */
export const tableCellVariants = cva('text-text-primary transition-colors duration-quick ease-standard', {
  variants: { size: { xs: 'h-32 px-8 text-small font-medium', sm: 'h-40 px-10 text-small font-medium', md: 'h-48 px-12 text-body', lg: 'h-64 px-16 text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

export type TableVariantProps = VariantProps<typeof tableVariants>;
