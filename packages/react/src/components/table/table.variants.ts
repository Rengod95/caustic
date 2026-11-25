import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, subtleEdgeClass, type Radius, type Radius2, type Size, type Tone, type Tone2, type Variant } from '../../lib/common-props.ts';

// Axes (FOUNDATION D8). Shadow is not an axis: a table rests on its edge, and only floating things take a height shadow.
// Row heights follow the row scale: md is row-md (32), the default.

const TABLE_VARIANTS = ['outline', 'subtle', 'soft', 'ghost'] as const;
export type TableVariant = (typeof TABLE_VARIANTS)[number];
const TABLE_SIZES = ['sm', 'md', 'lg', 'xl'] as const;
export type TableSize = (typeof TABLE_SIZES)[number];

/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 value at runtime. */
export type TableLegacyTone = Exclude<Tone, Tone2>;
/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 value at runtime. */
export type TableLegacyVariant = Exclude<Variant, TableVariant>;
/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 value at runtime. */
export type TableLegacyRadius = Exclude<Radius, Radius2>;
/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 value at runtime. */
export type TableLegacySize = Exclude<Size, TableSize>;

/** accent and agent are gone (emphasis is ink, D7); both read as neutral. */
export function resolveTableTone(tone: Tone2 | TableLegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

/** solid (a raised fill with no edge) looks like outline, which has the surface and the hairline. */
export function resolveTableVariant(variant: TableVariant | TableLegacyVariant | undefined): TableVariant | undefined {
  return variant === 'solid' ? 'outline' : variant;
}

export function resolveTableRadius(radius: Radius2 | TableLegacyRadius | undefined): Radius2 | undefined {
  switch (radius) {
    case '2xs': return 'xs';
    case '2xl': return 'md';
    case '3xl': return 'lg';
    case '4xl': return 'xl';
    default: return radius;
  }
}

/** The 1.0 xs row (32px) is the smallest row on the 2.0 scale. */
export function resolveTableSize(size: TableSize | TableLegacySize | undefined): TableSize | undefined {
  return size === 'xs' ? 'sm' : size;
}

// The container. tone sets --tone-edge (the outline hairline) and --tone-fill (soft); variant picks:
//   outline  surface fill + 1px inset edge (border-subtle when neutral, the status edge otherwise)
//   subtle   the soft fill + a 1px inset edge in the tone (border when neutral, the status edge otherwise)
//   soft     tone fill (bg-sunken when neutral, the status wash otherwise), no edge
//   ghost    no fill, no edge: the grid sits on the page
// Selected rows take fill-selected and the hover overlay is fill-hover, both translucent, so they stack.
export const tableVariants = cva('w-full overflow-hidden font-ui text-text', {
  variants: {
    tone: {
      neutral: '[--tone-edge:var(--cs-color-border-subtle)] [--tone-fill:var(--cs-color-bg-sunken)]',
      success: '[--tone-edge:var(--cs-color-success-edge)] [--tone-fill:var(--cs-color-success-wash)]',
      warning: '[--tone-edge:var(--cs-color-warning-edge)] [--tone-fill:var(--cs-color-warning-wash)]',
      danger: '[--tone-edge:var(--cs-color-danger-edge)] [--tone-fill:var(--cs-color-danger-wash)]',
      info: '[--tone-edge:var(--cs-color-info-edge)] [--tone-fill:var(--cs-color-info-wash)]',
    },
    variant: {
      outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--tone-edge)]',
      subtle: '',
      soft: 'bg-(--tone-fill)',
      ghost: 'bg-transparent',
    },
    radius: radius2Class,
  },
  compoundVariants: [
    { variant: 'subtle', tone: 'neutral', className: `bg-(--tone-fill) ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `bg-(--tone-fill) ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `bg-(--tone-fill) ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `bg-(--tone-fill) ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `bg-(--tone-fill) ${subtleEdgeClass.info}` },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline', radius: 'md' },
});

/** Column header cell, the height of a row of the same size. Sticky at the top of the scroll area with its opaque
 *  raised fill, so rows pass under it. The divider is an inset shadow, not a border: a collapsed border stays in the
 *  grid and would not travel with the sticky cell. */
export const tableHeadingVariants = cva('sticky top-0 z-10 whitespace-nowrap bg-surface-raised text-small font-medium text-text-tertiary', {
  variants: {
    size: { sm: 'h-row-sm px-8 py-4', md: 'h-row-md px-12 py-6', lg: 'h-row-lg px-12 py-8', xl: 'h-row-xl px-16 py-10' },
    dividers: { true: 'shadow-[inset_0_-1px_0_var(--cs-color-border-subtle)]', false: '' },
  },
  defaultVariants: { size: 'md', dividers: true },
});

/** Body row: the row scale (row-sm 28, row-md 32, row-lg 36, row-xl 40). A hairline sits between rows (border, one step
 *  above border-subtle). Hover is fill-hover; a selected row is fill-selected. */
export const tableRowVariants = cva('transition-colors duration-quick ease-standard', {
  variants: {
    size: { sm: 'h-row-sm', md: 'h-row-md', lg: 'h-row-lg', xl: 'h-row-xl' },
    // multiple (default, with or without checkboxes): the selected row takes fill-selected on the row itself.
    // single: the same fill on the cells, rounded at the row ends (a row cannot round its own corners).
    selection: {
      multiple: 'aria-selected:bg-fill-selected aria-selected:hover:bg-fill-selected',
      single: [
        'aria-selected:[&>td]:bg-fill-selected',
        'aria-selected:[&>td:first-child]:rounded-s-md',
        'aria-selected:[&>td:last-child]:rounded-e-md',
      ],
    },
    // false: no hairline between rows; the hover fill moves to the cells so it rounds like the chosen row.
    dividers: {
      true: 'border-b border-border last:border-b-0 hover:bg-fill-hover',
      false: 'border-b-0 [&>td:first-child]:rounded-s-md [&>td:last-child]:rounded-e-md hover:[&>td]:bg-fill-hover',
    },
    pickable: { true: 'cursor-pointer outline-none focus-visible:focus-ring', false: '' },
  },
  defaultVariants: { size: 'md', selection: 'multiple', dividers: true, pickable: false },
});

/** Data cell. The row height is a minimum (a table cell grows with its content); the block padding leaves the same 20px
 *  content box in every size (28 − 2 × 4, 32 − 2 × 6, 36 − 2 × 8, 40 − 2 × 10), so a one-line cell sits centred and a
 *  two-line cell (name over email, avatar beside) keeps the same space above and below instead of touching the hairlines.
 *  Cells are vertically centred; regular weight in every size (emphasis belongs to the content, not the size). */
export const tableCellVariants = cva('align-middle text-text transition-colors duration-quick ease-standard', {
  variants: {
    size: {
      sm: 'h-row-sm px-8 py-4 text-small',
      md: 'h-row-md px-12 py-6 text-body',
      lg: 'h-row-lg px-12 py-8 text-body',
      xl: 'h-row-xl px-16 py-10 text-body',
    },
  },
  defaultVariants: { size: 'md' },
});

export type TableVariantProps = VariantProps<typeof tableVariants>;
