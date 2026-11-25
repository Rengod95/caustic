'use client';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import { meterIndicator, meterVariants } from './meter.variants.ts';

/** Status tone of the bar: neutral (ink, the normal reading), warning or danger. */
export type MeterTone = 'neutral' | 'warning' | 'danger';

/** @deprecated 1.0 value (level normal), removed in phase 5. Maps to neutral. */
export type MeterLegacyLevel = 'normal';

export interface MeterProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Current measurement, 0 to max. */
  value: number;
  /** Upper bound (default 100). A value at or over max reads danger. */
  max?: number;
  /** A value at or under this reads warning (a quota that is running out). */
  low?: number;
  /** A value at or over this reads warning (a budget half spent). */
  high?: number;
  /** Forces the bar tone; unset resolves it from value, low, high and max. */
  tone?: MeterTone;
  /** @deprecated use tone; removed in phase 5 */
  level?: MeterTone | MeterLegacyLevel;
  /** Bar height: sm 4px, md 6px. */
  size?: 'sm' | 'md';
  /** Accessible name (aria-label). */
  label?: string;
  /** Human text for the value (aria-valuetext). */
  valueText?: string;
}

/** The tone a measurement reads as, from the thresholds. */
export function meterTone(value: number, max: number, low?: number, high?: number): MeterTone {
  if (value >= max) return 'danger';
  if (high !== undefined && value >= high) return 'warning';
  if (low !== undefined && value <= low) return 'warning';
  return 'neutral';
}

function legacyTone(level: MeterTone | MeterLegacyLevel | undefined): MeterTone | undefined {
  switch (level) {
    case undefined:
      return undefined;
    case 'normal':
      return 'neutral';
    default:
      return level;
  }
}

export function Meter({ value, max = 100, low, high, tone: toneProp, level, size, label, valueText, className, ...props }: MeterProps) {
  const clamped = Math.max(0, Math.min(max, value));
  const tone = toneProp ?? legacyTone(level) ?? meterTone(value, max, low, high);
  const pct = max > 0 ? (clamped / max) * 100 : 0;
  const fill = { ['--cs-meter' as string]: `${pct}%` };
  return (
    <div
      role="meter" data-slot="meter" data-tone={tone} data-size={size ?? 'md'}
      aria-label={label} aria-valuetext={valueText} aria-valuemin={0} aria-valuemax={max} aria-valuenow={clamped}
      className={cn(meterVariants({ size }), className)} {...props}
    >
      <span data-slot="meter-indicator" className={meterIndicator({ tone })} style={fill} />
    </div>
  );
}
