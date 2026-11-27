'use client';
import type { ReactNode } from 'react';
import { NumberField, type NumberFieldProps } from '../number-field/number-field.tsx';
import { formatPercent, parsePercent } from './percent-format.ts';

export interface PercentFieldProps extends Omit<NumberFieldProps, 'unit' | 'parse' | 'formatValue'> {
  /** The percent as a number: 64 is "64%". Typed "64" and "64%" both read as 64. */
  value?: number | null | undefined;
  defaultValue?: number | null | undefined;
}

/**
 * The percent field: a NumberField whose text carries the sign ("64%") inside the input, with min 0 and max 100 unless
 * given. It is the numeric core with the percent format; for − and + buttons use NumberStepper with parsePercent and formatPercent.
 */
export function PercentField({ min = 0, max = 100, ...props }: PercentFieldProps): ReactNode {
  return <NumberField data-slot="percent-field" min={min} max={max} parse={parsePercent} formatValue={formatPercent} {...props} />;
}
