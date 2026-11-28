'use client';
import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius } from '../../lib/common-props.ts';
import { skeletonVariants } from './skeleton.variants.ts';
import { cssVars } from '../../lib/css-vars.ts';

export interface SkeletonProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Corner radius; unset = full (a text line). Use md for tiles. */
  radius?: Radius;
  /** Pixels or any CSS length such as "70%". */
  width?: number | string;
  /** Pixels or any CSS length. Without it the block is a 10px line. */
  height?: number | string;
}

const len = (v: number | string) => (typeof v === 'number' ? `${v}px` : v);

/** Decorative loading placeholder; the surrounding region carries aria-busy. */
export function Skeleton({
  width = '100%',
  height,
  radius,
  className,
  style,
  ...props
}: SkeletonProps): JSX.Element {
  return (
    <div
      data-slot="skeleton"
      data-radius={radius ?? 'full'}
      aria-hidden="true"
      className={cn(
        skeletonVariants({ radius }),
        height !== undefined && 'h-(--skeleton-h)',
        className,
      )}
      style={{
        ...cssVars({
          '--skeleton-w': len(width),
          ...(height !== undefined ? { '--skeleton-h': len(height) } : {}),
        }),
        ...style,
      }}
      {...props}
    />
  );
}
