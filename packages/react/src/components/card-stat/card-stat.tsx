'use client';
import { ArrowDownRight, ArrowUpRight } from '../../icons/index.ts';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { Card, type CardSize } from '../card/index.ts';
import {
  cardStatArrowVariants, cardStatBarVariants, cardStatBarsVariants, cardStatDeltaInkVariants, cardStatDeltaVariants, cardStatOnVariants,
  cardStatVariants,
} from './card-stat.variants.ts';

/** The Card inset and gap steps. */
export type CardStatSize = CardSize;

export interface CardStatProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /**
   * surface (default) is the resting card frame: an opaque surface with the shadow-edge hairline. solid is ink, subtle and soft
   * are the soft face, outline has an edge only; ghost has no face and no edge.
   */
  variant?: 'surface' | Variant2;
  /**
   * Colour of the change only. Unset: success. The card face and the bars stay neutral.
   */
  tone?: Tone2;
  /** Corner radius of the card. */
  radius?: BlockRadius2;
  /** Height shadow for a KPI that floats above the page. none is flat. */
  shadow?: Shadow2;
  /** Card inset and gap steps. */
  size?: CardStatSize;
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
  /** Bar values (higher is higher), one slim rounded bar each, scaled to the largest value. The last bar is the accent, the others are muted. */
  trend?: number[];
  /** Accessible label of the bars. */
  trendLabel?: string;
  /** Extra sections, e.g. a divided CardFooter. */
  children?: ReactNode;
}

/** One KPI: label, large tabular value, a coloured delta with a note and an optional row of slim bars with the last one highlighted. Renders on Card. */
export function CardStat({
  label, value, unit, delta, deltaDirection = 'up', deltaNote, trend, trendLabel, tone, variant, radius, shadow, size, className, children, ...props
}: CardStatProps) {
  const s = size ?? 'md';
  const Arrow = deltaDirection === 'down' ? ArrowDownRight : ArrowUpRight;
  const peak = trend ? Math.max(...trend, 1) : 1;
  // One colour family: tone, else success.
  const t: Tone2 = tone ?? 'success';
  const v = variant ?? 'surface';
  // The card face is never tinted: the tone colours the change only. A solid card is ink, so its text and bars take the neutral on colour.
  const on = v === 'solid' ? cardStatOnVariants({ tone: 'neutral' }) : undefined;
  return (
    <Card
      data-slot="card-stat" variant={v} radius={radius ?? 'md'} shadow={shadow} size={s}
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
      {trend && trend.length > 1 && (
        <div data-slot="card-stat-spark" role="img" aria-label={trendLabel} className={cn(cardStatBarsVariants({ size: s }), on)}>
          {trend.map((v, i) => (
            <i
              // The index is the identity: the values are a series in time order.
              key={i} data-last={i === trend.length - 1 || undefined} style={{ ['--h' as string]: `${Math.max(8, Math.round((v / peak) * 100))}%` }}
              className={cardStatBarVariants({ on: on != null })}
            />
          ))}
        </div>
      )}
      {children}
    </Card>
  );
}
