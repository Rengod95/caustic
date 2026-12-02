'use client';

import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  masonryGridVariants,
  masonryItemVariants,
  type MasonryGridColumns,
  type MasonryGridGap,
} from './masonry-grid.variants.ts';

export interface MasonryGridProps extends ComponentProps<'div'> {
  /** Maximum desktop column count: 2, 3 (default), or 4. Steps up from 1 column on narrow viewports. */
  columns?: MasonryGridColumns;
  /** Gutter between columns and stacked items: sm (8px), md (12px), lg (16px, default), or xl (24px). */
  gap?: MasonryGridGap;
}

/** Pure CSS multi-column masonry layout that packs variable-height cards cleanly without row gaps. */
export function MasonryGrid({ columns, gap, className, ...props }: MasonryGridProps): JSX.Element {
  const cols = columns ?? 3;
  const g = gap ?? 'lg';

  return (
    <div
      data-slot="masonry-grid"
      data-columns={cols}
      data-gap={g}
      className={cn(masonryGridVariants({ columns: cols, gap: g }), className)}
      {...props}
    />
  );
}

export type MasonryItemProps = ComponentProps<'div'>;

/** Break-protected item wrapper inside a MasonryGrid so cards never split across columns. */
export function MasonryItem({ className, ...props }: MasonryItemProps): JSX.Element {
  return (
    <div
      data-slot="masonry-grid-item"
      className={cn(masonryItemVariants(), className)}
      {...props}
    />
  );
}
