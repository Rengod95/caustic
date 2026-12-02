import { cva } from 'class-variance-authority';
import type { VariantFn } from '../../lib/cva-types.ts';

/** Maximum desktop column count for the responsive multi-column masonry flow. */
export type MasonryGridColumns = 2 | 3 | 4;

/** Horizontal and vertical gutter size between masonry items on the canonical spacing ladder. */
export type MasonryGridGap = 'sm' | 'md' | 'lg' | 'xl';

type MasonryGridVariantAxes = {
  columns?: MasonryGridColumns;
  gap?: MasonryGridGap;
};

/**
 * Pure CSS multi-column masonry container. Uses column-gap for horizontal gutters paired with matching
 * child bottom padding and a negative bottom bleed so column rhythm matches standard grids cleanly.
 */
export const masonryGridVariants: VariantFn<MasonryGridVariantAxes> = cva('w-full min-w-0', {
  variants: {
    columns: {
      2: 'columns-1 min-[640px]:columns-2',
      3: 'columns-1 min-[640px]:columns-2 min-[1024px]:columns-3',
      4: 'columns-1 min-[640px]:columns-2 min-[1024px]:columns-4',
    },
    gap: {
      sm: 'gap-x-8 -mb-8 [&>*]:pb-8',
      md: 'gap-x-12 -mb-12 [&>*]:pb-12',
      lg: 'gap-x-16 -mb-16 [&>*]:pb-16',
      xl: 'gap-x-24 -mb-24 [&>*]:pb-24',
    },
  },
  defaultVariants: {
    columns: 3,
    gap: 'lg',
  },
});

/** Single item wrapper inside MasonryGrid that prevents fragmentation across columns. */
export const masonryItemVariants: VariantFn<Record<string, never>> = cva(
  'block w-full min-w-0 break-inside-avoid',
);
