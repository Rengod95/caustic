'use client';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Tone2, Variant2 } from '../../lib/common-props.ts';
import { DotOrb, type DotOrbTone } from '../../effects/dot-orb.tsx';
import { progressIndicator, progressRingIndicator, progressRingTrack, progressVariants } from './progress.variants.ts';

/** @deprecated 1.0 values, removed in phase 5. The ink fill (accent), the spectrum (agent) and the old default have no 2.0 colour of their own, so they read as neutral. */
type LegacyTone = 'accent' | 'agent' | 'default';
const LEGACY_TONE: Record<LegacyTone, Tone2> = { accent: 'neutral', agent: 'neutral', default: 'neutral' };
const isLegacyTone = (t: string): t is LegacyTone => Object.hasOwn(LEGACY_TONE, t);
const toneOf = (t: Tone2 | LegacyTone | undefined): Tone2 => (t === undefined ? 'neutral' : isLegacyTone(t) ? LEGACY_TONE[t] : t);

/** The orb of an indeterminate ring, by ring size: xs 12, sm 14, md and lg 20 (the largest orb). */
const ORB_SIZE = { xs: 12, sm: 14, md: 20, lg: 20 } as const;
/** neutral is the ink orb; the status tones take their one hue from the indicator's text colour (progressRingIndicator). */
const ORB_TONE: Record<Tone2, DotOrbTone> = { neutral: 'ink', success: 'success', warning: 'warning', danger: 'danger', info: 'info' };

export interface ProgressProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** 0–100. Omit (or set indeterminate) when progress is unknown; never invent a number. */
  value?: number | undefined;
  indeterminate?: boolean;
  /** 'bar' (default) is a horizontal track; 'ring' is the compact busy ring (the former Spinner). */
  layout?: 'bar' | 'ring' | undefined;
  /** @deprecated 1.0 name of `layout`, removed in phase 5. `layout` wins when both are set. */
  shape?: 'bar' | 'ring' | undefined;
  /** Status colour of the fill. neutral (default) is the ink; the status tones fill with the status solid. */
  tone?: Tone2 | LegacyTone | undefined;
  /** Track emphasis: solid (default), subtle, soft, outline or ghost. The fill keeps the tone's solid. */
  variant?: Variant2 | undefined;
  /** Bar height 2 · 4 · 6 · 8 px; ring 12 · 14 · 20 · 28 px. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | undefined;
  /** Accessible name (aria-label). Unset is 'Loading' on a ring; a bar takes aria-label or aria-labelledby. */
  label?: string;
  /** aria-hidden with no role; use inside a control that already says it is busy. */
  decorative?: boolean;
}

export function Progress({
  value, indeterminate, layout, shape, tone: toneProp, variant, size, label, decorative = false, className, ...props
}: ProgressProps) {
  const kind = layout ?? shape ?? 'bar';
  const ring = kind === 'ring';
  const tone = toneOf(toneProp);
  const unknown = indeterminate ?? value === undefined;
  const pct = Math.max(0, Math.min(100, value ?? 0));
  const fill = unknown ? undefined : { ['--cs-progress' as string]: `${pct}%` };
  const name = label ?? (ring ? 'Loading' : undefined);
  return (
    <div
      role={decorative ? undefined : 'progressbar'} data-slot="progress" data-layout={kind} data-tone={tone}
      data-size={size ?? 'md'} data-state={unknown ? 'indeterminate' : 'determinate'}
      aria-label={decorative ? undefined : name} aria-hidden={decorative || undefined}
      aria-valuemin={decorative ? undefined : 0} aria-valuemax={decorative ? undefined : 100}
      aria-valuenow={decorative || unknown ? undefined : pct}
      className={cn(progressVariants({ layout: kind, tone, variant, size }), className)} {...props}
    >
      {ring ? (
        <>
          {unknown ? null : <span data-slot="progress-track" className={progressRingTrack({ size: size ?? 'md', tone, variant: variant ?? 'solid' })} />}
          <span data-slot="progress-indicator" className={progressRingIndicator({ size: size ?? 'md', tone, indeterminate: unknown })} style={fill}>
            {unknown ? <DotOrb state="connecting" tone={ORB_TONE[tone]} size={ORB_SIZE[size ?? 'md']} kind="progress" live /> : null}
          </span>
        </>
      ) : (
        <span data-slot="progress-indicator" className={progressIndicator({ tone, indeterminate: unknown })} style={fill} />
      )}
    </div>
  );
}
