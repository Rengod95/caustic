'use client';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Tone2 } from '../../lib/common-props.ts';
import { DotOrb, type DotOrbTone } from '../../icons/dot-orb.tsx';
import { loadingIndicatorFill, loadingIndicatorVariants } from './loading-indicator.variants.ts';

/** The orb of a ring, by size: xs 16, sm 20, md 24, lg 32 (it fills the ring box). */
const ORB_SIZE = { xs: 16, sm: 20, md: 24, lg: 32 } as const;
/** neutral is the ink orb; the status tones take their one hue from the root's text colour. */
const ORB_TONE: Record<Tone2, DotOrbTone> = { neutral: 'ink', success: 'success', warning: 'warning', danger: 'danger', info: 'info' };

export interface LoadingIndicatorProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** 'bar' (default) is a track with a fill sliding through it; 'ring' is the compact busy orb (the former Spinner). */
  layout?: 'bar' | 'ring' | undefined;
  /** Colour of the fill or the orb. neutral (default) is the ink. */
  tone?: Tone2 | undefined;
  /** Bar height 2 · 4 · 6 · 8 px; ring 16 · 20 · 24 · 32 px. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | undefined;
  /** Accessible name (aria-label). Unset is 'Loading'. */
  label?: string;
  /** aria-hidden with no role; use inside a control that already says it is busy. */
  decorative?: boolean;
}

/** Busy work with no known amount. For a known amount use Progress; never invent a number. */
export function LoadingIndicator({ layout, tone: toneProp, size, label, decorative = false, className, ...props }: LoadingIndicatorProps) {
  const kind = layout ?? 'bar';
  const tone: Tone2 = toneProp ?? 'neutral';
  const sz = size ?? 'md';
  return (
    <div
      role={decorative ? undefined : 'progressbar'} data-slot="loading-indicator" data-layout={kind} data-tone={tone} data-size={sz}
      aria-label={decorative ? undefined : (label ?? 'Loading')} aria-hidden={decorative || undefined}
      className={cn(loadingIndicatorVariants({ layout: kind, tone, size: sz }), className)} {...props}
    >
      {kind === 'ring'
        ? <DotOrb state="connecting" tone={ORB_TONE[tone]} size={ORB_SIZE[sz]} kind="progress" live />
        : <span data-slot="loading-indicator-fill" className={loadingIndicatorFill({ tone })} />}
    </div>
  );
}
