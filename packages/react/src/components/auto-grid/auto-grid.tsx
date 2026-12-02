'use client';

import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  autoGridVariants,
  type AutoGridAlign,
  type AutoGridGap,
  type AutoGridMinItemWidth,
  type AutoGridMode,
} from './auto-grid.variants.ts';

export interface AutoGridProps extends ComponentProps<'div'> {
  /** Minimum column width before wrapping: xs (200px), sm (248px), md (320px, default), or lg (360px). */
  minItemWidth?: AutoGridMinItemWidth;
  /** Track repeat mode: fill (default, preserves trailing track width) or fit (expands items to fill sparse rows). */
  mode?: AutoGridMode;
  /** Gap between grid items: sm (8px), md (12px), lg (16px, default), or xl (24px). */
  gap?: AutoGridGap;
  /** Vertical alignment of items within each row: stretch (default) or start. */
  align?: AutoGridAlign;
}

/**
 * Intrinsic responsive grid container powered by CSS auto-fill and auto-fit tracks.
 * Wraps items cleanly at any container width without explicit viewport breakpoints.
 */
export function AutoGrid({
  minItemWidth,
  mode,
  gap,
  align,
  className,
  ...props
}: AutoGridProps): JSX.Element {
  const minW = minItemWidth ?? 'md';
  const m = mode ?? 'fill';
  const g = gap ?? 'lg';
  const al = align ?? 'stretch';

  return (
    <div
      data-slot="auto-grid"
      data-min-item-width={minW}
      data-mode={m}
      data-gap={g}
      data-align={al}
      className={cn(
        autoGridVariants({ minItemWidth: minW, mode: m, gap: g, align: al }),
        className,
      )}
      {...props}
    />
  );
}
