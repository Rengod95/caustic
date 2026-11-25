'use client';
import { ArrowDownRight, ArrowUpRight } from '../../icons/index.ts';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { Card, cardSize, type CardSize, type CardSkinProps } from '../card/index.ts';
import {
  cardStatArrowVariants, cardStatDeltaInkVariants, cardStatDeltaVariants, cardStatMarkVariants, cardStatOnVariants, cardStatSparkVariants,
  cardStatVariants, toCardStatRadius, toCardStatShadow, toCardStatTone, type LegacyCardStatRadius, type LegacyCardStatShadow, type LegacyCardStatTone,
} from './card-stat.variants.ts';

/** The 2.0 sizes: the Card inset and gap steps. */
export type CardStatSize = Exclude<CardSize, 'regular' | 'compact'>;
/** @deprecated 1.0 names for md and sm, removed in phase 5. Not in the spec. */
export type LegacyCardStatSize = 'regular' | 'compact';
/** @deprecated 1.0 skins that Card still paints; they reach Card unchanged. Not in the spec. */
export type LegacyCardStatVariant = Extract<NonNullable<CardSkinProps['variant']>, 'plain' | 'glass' | 'agent' | 'spotlight' | 'feature'>;

export interface CardStatProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * surface (default) is the resting card frame: an opaque surface with the shadow-edge hairline. solid, subtle, soft and
   * outline paint the card in the tone; ghost has no face and no edge.
   */
  variant?: 'surface' | Variant2 | LegacyCardStatVariant;
  /**
   * Colour of the change, the sparkline and, on a painted card, the face. Unset: deltaTone decides (good success, bad
   * danger), else success, and the card stays neutral.
   */
  tone?: Tone2 | LegacyCardStatTone;
  /** @deprecated 1.0 value, removed in phase 5. Replaced by tone; read only when tone is unset. Not in the spec. */
  deltaTone?: 'good' | 'bad';
  /** Corner radius of the card. */
  radius?: BlockRadius2 | LegacyCardStatRadius;
  /** Height shadow for a KPI that floats above the page. none is flat. */
  shadow?: Shadow2 | LegacyCardStatShadow;
  /** Card inset and gap steps. regular and compact are deprecated names for md and sm. */
  size?: CardStatSize | LegacyCardStatSize;
  /** Metric name. May start with a DotOrb in an 18px box. */
  label: ReactNode;
  /** The figure. */
  value: ReactNode;
  /** Unit after the figure ("of 96"). */
  unit?: ReactNode;
  /** Change, e.g. "12.4%". */
  delta?: ReactNode;
  /** Arrow direction; the tone says good or bad. */
  deltaDirection?: 'up' | 'down';
  /** Comparison basis ("vs last week"). */
  deltaNote?: ReactNode;
  /** Sparkline values in 0..32 (higher is higher), spread across a 100 x 32 viewBox. */
  trend?: number[];
  /** Accessible label of the sparkline. */
  trendLabel?: string;
  /** Extra sections, e.g. a divided CardFooter. */
  children?: ReactNode;
}

const sparkPaths = (trend: number[]) => {
  const last = Math.max(trend.length - 1, 1);
  const pts = trend.map((v, i) => `${i === 0 ? 'M' : 'L'}${+((i / last) * 100).toFixed(2)} ${+(32 - v).toFixed(2)}`);
  const line = pts.join(' ');
  return { line, area: `${line} L100 32 L0 32Z` };
};

/** One KPI: label, large tabular value, a coloured delta with a note and an optional edge-to-edge sparkline. Renders on Card. */
export function CardStat({
  label, value, unit, delta, deltaTone, deltaDirection = 'up', deltaNote, trend, trendLabel, tone, variant, radius, shadow, size, className, children, ...props
}: CardStatProps) {
  const s = cardSize(size) ?? 'md';
  const gradId = useId();
  const Arrow = deltaDirection === 'down' ? ArrowDownRight : ArrowUpRight;
  const paths = trend && trend.length > 1 ? sparkPaths(trend) : null;
  // One colour family: tone, else deltaTone (good = success, bad = danger), else success.
  const t: Tone2 = tone !== undefined ? toCardStatTone(tone) : deltaTone === 'bad' ? 'danger' : 'success';
  const v = variant ?? 'surface';
  // Only a painted face takes the tone. The resting card and ghost keep the neutral hairline, and an unset tone keeps the card neutral.
  const painted = v === 'solid' || v === 'subtle' || v === 'soft' || v === 'outline';
  const face: Tone2 = tone !== undefined && painted ? t : 'neutral';
  // On a solid card every text part and the sparkline take the on colour of the face.
  const on = v === 'solid' ? cardStatOnVariants({ tone: face }) : undefined;
  return (
    <Card
      data-slot="card-stat" variant={v} tone={face} radius={toCardStatRadius(radius ?? 'md')} shadow={shadow === undefined ? undefined : toCardStatShadow(shadow)} size={s}
      className={cn(cardStatVariants(), className)} {...props}
    >
      <div className="grid gap-4">
        <span data-slot="card-stat-label" className={cn('flex items-start gap-4 font-ui text-body', on ?? 'text-text-tertiary')}>{label}</span>
        <span data-slot="card-stat-value" className={cn('font-ui text-stat tabular-nums', on ?? 'text-text')}>
          {value}
          {unit != null && <>{' '}<small data-slot="card-stat-unit" className={cn('font-ui text-small font-medium', on ?? 'text-text-tertiary')}>{unit}</small></>}
        </span>
      </div>
      {(delta != null || deltaNote != null) && (
        <span data-slot="card-stat-trend" className="flex items-baseline gap-8">
          {delta != null && (
            <span data-slot="card-stat-delta" data-tone={t} className={cn(cardStatDeltaVariants(), on ?? cardStatDeltaInkVariants({ tone: t }))}>
              <span className={cardStatArrowVariants()}>
                <Arrow className="size-12" aria-hidden />
              </span>
              {delta}
            </span>
          )}
          {deltaNote != null && <span data-slot="card-stat-delta-note" className={cn('font-ui text-small', on ?? 'text-text-tertiary')}>{deltaNote}</span>}
        </span>
      )}
      {paths && (
        <svg data-slot="card-stat-spark" viewBox="0 0 100 32" preserveAspectRatio="none" role="img" aria-label={trendLabel} className={cn(cardStatSparkVariants({ size: s }), on ?? cardStatMarkVariants({ tone: t }))}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={paths.area} fill={`url(#${gradId})`} />
          <path d={paths.line} className="fill-none stroke-current stroke-2 [vector-effect:non-scaling-stroke]" />
        </svg>
      )}
      {children}
    </Card>
  );
}
