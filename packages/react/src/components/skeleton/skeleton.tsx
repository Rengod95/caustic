'use client';
import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2 } from '../../lib/common-props.ts';
import { skeletonVariants } from './skeleton.variants.ts';

export interface SkeletonProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Corner radius; unset = full (a text line). Use md for tiles. */
  radius?: Radius2;
  /** Line height when no height is given: xs 6 · sm 8 · md 10 (default) · lg 14. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Pixels or any CSS length such as "70%". */
  width?: number | string;
  /** Pixels or any CSS length. Without it the size sets the line height (md = 10px). */
  height?: number | string;
}

const len = (v: number | string) => (typeof v === 'number' ? `${v}px` : v);

/** Decorative loading placeholder; the surrounding region carries aria-busy. */
export function Skeleton({ width = '100%', height, radius, size, className, style, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton" data-radius={radius ?? 'full'} aria-hidden="true"
      className={cn(skeletonVariants({ radius, size }), height !== undefined && 'h-(--skeleton-h)', className)}
      style={{ '--skeleton-w': len(width), ...(height !== undefined ? { '--skeleton-h': len(height) } : {}), ...style } as CSSProperties} {...props}
    />
  );
}
