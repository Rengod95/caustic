'use client';

import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  bentoGridVariants,
  bentoItemVariants,
  type BentoGridColumns,
  type BentoGridGap,
  type BentoGridVariant,
  type BentoItemColSpan,
  type BentoItemRowSpan,
} from './bento-grid.variants.ts';

export interface BentoGridProps extends ComponentProps<'div'> {
  /** Shell mode: tray (default, nested sunken bezel with locked 4px gap) or standalone (direct spaced card grid). */
  variant?: BentoGridVariant;
  /** Responsive desktop column count: 1, 2, 3 (default), or 4. */
  columns?: BentoGridColumns;
  /** Spacing between tiles in standalone mode: sm (8), md (12), lg (16, default), or xl (24). Locked to 4px in tray mode. */
  gap?: BentoGridGap;
}

/** Responsive asymmetric grid supporting both nested sunken trays and standalone card layouts. */
export function BentoGrid({
  variant,
  columns,
  gap,
  className,
  ...props
}: BentoGridProps): JSX.Element {
  const v = variant ?? 'tray';
  const cols = columns ?? 3;
  const g = gap ?? 'lg';

  return (
    <div
      data-slot="bento-grid"
      data-variant={v}
      data-columns={cols}
      data-gap={v === 'tray' ? 'tray' : g}
      className={cn(bentoGridVariants({ variant: v, columns: cols, gap: g }), className)}
      {...props}
    />
  );
}

export interface BentoItemProps extends ComponentProps<'div'> {
  /** Number of columns spanned on wider viewports: 1 (default), 2, 3, or 4. */
  colSpan?: BentoItemColSpan;
  /** Number of rows spanned on wider viewports: 1 (default) or 2. */
  rowSpan?: BentoItemRowSpan;
}

/** Spanning cell inside a BentoGrid that stretches a single child surface cleanly across rows and columns. */
export function BentoItem({ colSpan, rowSpan, className, ...props }: BentoItemProps): JSX.Element {
  const c = colSpan ?? 1;
  const r = rowSpan ?? 1;

  return (
    <div
      data-slot="bento-grid-item"
      data-col-span={c}
      data-row-span={r}
      className={cn(bentoItemVariants({ colSpan: c, rowSpan: r }), className)}
      {...props}
    />
  );
}
