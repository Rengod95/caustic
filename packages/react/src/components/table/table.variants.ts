import { cva } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass, type Radius } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

// Axes (FOUNDATION D8). Shadow is not an axis: a table rests on its edge, and only floating things take a height shadow.
// Row heights follow the row scale: md is row-md (32), the default.

const TABLE_VARIANTS = ['outline', 'subtle', 'soft', 'ghost'] as const;
export type TableVariant = (typeof TABLE_VARIANTS)[number];
const TABLE_SIZES = ['sm', 'md', 'lg', 'xl'] as const;
export type TableSize = (typeof TABLE_SIZES)[number];

type TableVariantAxes = { variant?: 'subtle' | 'soft' | 'outline' | 'ghost'; radius?: Radius };

// The container. variant picks the face:
//   outline  surface fill + 1px inset edge (border-subtle)
//   subtle   the sunken fill + a 1px inset edge (border)
//   soft     sunken fill, no edge
//   ghost    no fill, no edge: the grid sits on the page
// A table is a layout component: it has no tone. Selected rows take fill-selected and the hover overlay is fill-hover,
// both translucent, so they stack.
export const tableVariants: VariantFn<TableVariantAxes> = cva(
  'w-full overflow-hidden font-ui text-text',
  {
    variants: {
      variant: {
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        subtle: `bg-bg-sunken ${subtleEdgeClass.neutral}`,
        soft: 'bg-bg-sunken',
        ghost: 'bg-transparent',
      },
      radius: radiusClass,
    },
    defaultVariants: { variant: 'outline', radius: 'md' },
  },
);

type TableHeadingVariantAxes = {
  variant?: 'subtle' | 'soft' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  dividers?: boolean;
};

/** Column header cell, the height of a row of the same size. Sticky at the top of the scroll area with its opaque
 *  raised fill, so rows pass under it. The divider is an inset shadow, not a border: a collapsed border stays in the
 *  grid and would not travel with the sticky cell. */
export const tableHeadingVariants: VariantFn<TableHeadingVariantAxes> = cva(
  'sticky top-0 z-10 whitespace-nowrap text-small font-medium text-text-tertiary',
  {
    variants: {
      // The header reflects the face: outline = raised fill, set off by a line; subtle = muted fill and a line;
      // soft = a darker tint of the sunken fill, no line; ghost = no fill (page colour so rows pass under it), a hairline only.
      variant: {
        outline: 'bg-surface-raised',
        subtle: 'bg-surface-muted',
        soft: 'bg-fill-pressed',
        ghost: 'bg-bg',
      },
      size: {
        sm: 'h-row-sm px-8 py-4',
        md: 'h-row-md px-12 py-6',
        lg: 'h-row-lg px-12 py-8',
        xl: 'h-row-xl px-16 py-10',
      },
      dividers: { true: '', false: '' },
    },
    compoundVariants: [
      {
        variant: ['outline', 'subtle', 'ghost'],
        dividers: true,
        className: 'shadow-[inset_0_-1px_0_var(--cs-color-border)]',
      },
    ],
    defaultVariants: { variant: 'outline', size: 'md', dividers: true },
  },
);

type TableRowVariantAxes = {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  selection?: 'multiple' | 'single';
  dividers?: boolean;
  pickable?: boolean;
};

/** Body row: the row scale (row-sm 28, row-md 32, row-lg 36, row-xl 40). A hairline sits between rows (border, one step
 *  above border-subtle). Hover is fill-hover; a selected row is fill-selected. */
export const tableRowVariants: VariantFn<TableRowVariantAxes> = cva(
  'transition-colors duration-quick ease-standard',
  {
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
        false:
          'border-b-0 [&>td:first-child]:rounded-s-md [&>td:last-child]:rounded-e-md hover:[&>td]:bg-fill-hover',
      },
      pickable: { true: 'cursor-pointer outline-none focus-visible:focus-ring', false: '' },
    },
    defaultVariants: { size: 'md', selection: 'multiple', dividers: true, pickable: false },
  },
);

type TableCellVariantAxes = { size?: 'sm' | 'md' | 'lg' | 'xl' };

/** Data cell. The row height is a minimum (a table cell grows with its content); the block padding leaves the same 20px
 *  content box in every size (28 − 2 × 4, 32 − 2 × 6, 36 − 2 × 8, 40 − 2 × 10), so a one-line cell sits centred and a
 *  two-line cell (name over email, avatar beside) keeps the same space above and below instead of touching the hairlines.
 *  Cells are vertically centred; regular weight in every size (emphasis belongs to the content, not the size). */
export const tableCellVariants: VariantFn<TableCellVariantAxes> = cva(
  'align-middle text-text transition-colors duration-quick ease-standard',
  {
    variants: {
      size: {
        sm: 'h-row-sm px-8 py-4 text-small',
        md: 'h-row-md px-12 py-6 text-body',
        lg: 'h-row-lg px-12 py-8 text-body',
        xl: 'h-row-xl px-16 py-10 text-body',
      },
    },
    defaultVariants: { size: 'md' },
  },
);
