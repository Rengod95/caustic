import type { FocusEvent, KeyboardEvent } from 'react';
import { useCommittedValue, type CommittedValueDraft } from './use-committed-value.ts';

/** The value-model props every numeric field (NumberField, NumberStepper, PercentField) takes. */
export interface NumericFieldOptions {
  value?: number | null | undefined;
  defaultValue?: number | null | undefined;
  onValueChange?: ((value: number) => void) | undefined;
  onDraftChange?: ((draft: CommittedValueDraft<number>) => void) | undefined;
  parse?: ((text: string) => number | null) | undefined;
  formatValue?: ((value: number) => string) | undefined;
  step?: number | undefined;
  min?: number | undefined;
  max?: number | undefined;
  commitMode?: 'live' | 'release' | undefined;
  mixed?: boolean | undefined;
  reserved?: boolean | undefined;
  disabled?: boolean | undefined;
  invalid?: boolean | undefined;
  /** An empty field starts a step from min (the stepper) instead of 0. */
  startFromMin?: boolean | undefined;
  onKeyDown?: ((e: KeyboardEvent<HTMLInputElement>) => void) | undefined;
  onBlur?: ((e: FocusEvent<HTMLInputElement>) => void) | undefined;
}

export const clampNumber = (v: number, min = -Infinity, max = Infinity): number => Math.min(max, Math.max(min, v));
export const parseNumber = (text: string): number | null => { const n = Number(text); return Number.isFinite(n) ? n : null; };

/**
 * The numeric value model shared by the numeric fields: the draft and commit model (useCommittedValue), the min and max
 * clamp, arrow-key and button steps, and the input props that are the same in every field. The look stays in each component.
 */
export function useNumericField(o: NumericFieldOptions) {
  const { step = 1, min, max, mixed = false, reserved = false, startFromMin = false, onKeyDown, onBlur } = o;
  const format = o.formatValue ?? String;
  const cv = useCommittedValue<number>({
    value: o.value, defaultValue: o.defaultValue, onValueChange: o.onValueChange, onDraftChange: o.onDraftChange,
    parse: o.parse ?? parseNumber, format,
    check: v => !((min !== undefined && v < min) || (max !== undefined && v > max)),
    normalize: v => clampNumber(v, min, max),
    commitMode: o.commitMode, mixed, reserved, disabled: o.disabled, invalid: o.invalid,
  });
  const current = cv.current;
  /** A discrete step (arrow key or stepper button). */
  const stepBy = (by: number) => cv.commitValue(clampNumber(Math.round(((current ?? (startFromMin ? min ?? 0 : 0)) + by) * 1000) / 1000, min, max));
  const keyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (cv.inert) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); stepBy((e.key === 'ArrowUp' ? 1 : -1) * step * (e.shiftKey ? 10 : e.altKey ? 0.1 : 1)); }
    cv.keyDown(e);
  };
  /** The props of the input, the same in every numeric field. `value` is the draft text unless a preview replaces it. */
  const inputProps = (preview: number | null = null) => ({
    'aria-invalid': cv.invalid ? ('true' as const) : ('false' as const),
    readOnly: reserved, 'aria-readonly': reserved || undefined,
    value: preview !== null ? format(preview) : cv.text,
    onChange: (e: { target: { value: string } }) => cv.change(e.target.value),
    onKeyDown: keyDown,
    onBlur: (e: FocusEvent<HTMLInputElement>) => { onBlur?.(e); cv.blur(); },
  });
  return { cv, current, step, min, max, format, stepBy, inputProps };
}
