'use client';
import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Shadow, Tone, Variant } from '../../lib/common-props.ts';
import { skeletonVariants } from './skeleton.variants.ts';

/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 radius. */
type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
const LEGACY_RADIUS: Record<LegacyRadius, Radius2> = { '2xs': 'xs', '2xl': 'md', '3xl': 'lg', '4xl': 'xl' };
const isLegacyRadius = (r: string | undefined): r is LegacyRadius => r !== undefined && Object.hasOwn(LEGACY_RADIUS, r);
const radius2 = (r: Radius2 | LegacyRadius | undefined): Radius2 | undefined => (isLegacyRadius(r) ? LEGACY_RADIUS[r] : r);

export interface SkeletonProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Corner radius; unset = full (a text line). Use md for tiles. */
  radius?: Radius2 | LegacyRadius;
  /** Line height when no height is given: xs 6 · sm 8 · md 10 (default) · lg 14. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Pixels or any CSS length such as "70%". */
  width?: number | string;
  /** Pixels or any CSS length. Without it the size sets the line height (md = 10px). */
  height?: number | string;
  /** @deprecated 1.0 value, removed in phase 5: the placeholder has one look. No effect. */
  tone?: Tone;
  /** @deprecated 1.0 value, removed in phase 5: the placeholder has one look. No effect. */
  variant?: Variant;
  /** @deprecated 1.0 value, removed in phase 5: a placeholder is flat. No effect. */
  shadow?: Shadow;
}

const len = (v: number | string) => (typeof v === 'number' ? `${v}px` : v);

/** Decorative loading placeholder; the surrounding region carries aria-busy. */
export function Skeleton({ width = '100%', height, radius, size, tone: _tone, variant: _variant, shadow: _shadow, className, style, ...props }: SkeletonProps) {
  const radiusKey = radius2(radius);
  return (
    <div
      data-slot="skeleton" data-radius={radiusKey ?? 'full'} aria-hidden="true"
      className={cn(skeletonVariants({ radius: radiusKey, size }), height !== undefined && 'h-(--skeleton-h)', className)}
      style={{ '--skeleton-w': len(width), ...(height !== undefined ? { '--skeleton-h': len(height) } : {}), ...style } as CSSProperties} {...props}
    />
  );
}
