'use client';

import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  coverBottomVariants,
  coverCenterVariants,
  coverTopVariants,
  coverVariants,
  type CoverGap,
  type CoverMinHeight,
  type CoverPadding,
  type CoverSurface,
} from './cover.variants.ts';

export interface CoverProps extends ComponentProps<'div'> {
  /** Minimum height preset: viewport (100dvh), contained (100%, default), or dialog (640px). */
  minHeight?: CoverMinHeight;
  /** Inner container padding: none (0px), md (16px), lg (24px, default), or xl (32px). */
  padding?: CoverPadding;
  /** Minimum vertical gap between top, center and bottom slots: md (16px), lg (24px, default), or xl (32px). */
  gap?: CoverGap;
  /** Background surface tone: bg (default), sunken, or surface. */
  surface?: CoverSurface;
}

/**
 * Full-height vertical centering container with optional pinned header and footer bands.
 * Compose with CoverTop, CoverCenter and CoverBottom.
 */
export function Cover({
  minHeight,
  padding,
  gap,
  surface,
  className,
  ...props
}: CoverProps): JSX.Element {
  const mh = minHeight ?? 'contained';
  const p = padding ?? 'lg';
  const g = gap ?? 'lg';
  const s = surface ?? 'bg';

  return (
    <div
      data-slot="cover"
      data-min-height={mh}
      data-padding={p}
      data-gap={g}
      data-surface={s}
      className={cn(coverVariants({ minHeight: mh, padding: p, gap: g, surface: s }), className)}
      {...props}
    />
  );
}

export type CoverTopProps = ComponentProps<'div'>;

/** Optional top header or brand slot pinned to the start edge of Cover. */
export function CoverTop({ className, ...props }: CoverTopProps): JSX.Element {
  return <div data-slot="cover-top" className={cn(coverTopVariants(), className)} {...props} />;
}

export type CoverCenterProps = ComponentProps<'div'>;

/** Primary focal content vertically centered within Cover via automatic vertical margins. */
export function CoverCenter({ className, ...props }: CoverCenterProps): JSX.Element {
  return (
    <div data-slot="cover-center" className={cn(coverCenterVariants(), className)} {...props} />
  );
}

export type CoverBottomProps = ComponentProps<'div'>;

/** Optional footer or legal slot pinned to the end edge of Cover. */
export function CoverBottom({ className, ...props }: CoverBottomProps): JSX.Element {
  return (
    <div data-slot="cover-bottom" className={cn(coverBottomVariants(), className)} {...props} />
  );
}
