'use client';
import { Minus, Plus } from '../../icons/index.ts';
import type { ComponentProps, HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Tone2, Variant2 } from '../../lib/common-props.ts';
import { useFieldContext } from '../field/field-context.ts';
import type { FieldSize } from '../input/input.variants.ts';
import type { CommittedValueDraft } from '../number-field/use-committed-value.ts';
import { useNumericField } from '../number-field/use-numeric-field.ts';
import { numberStepperButtonVariants, numberStepperControlVariants, numberStepperVariants } from './number-stepper.variants.ts';

export interface NumberStepperProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'prefix' | 'size' | 'disabled' | 'min' | 'max' | 'step'> {
  /** Status colour: the wash of soft and subtle, the edge of solid, subtle and outline. Neutral is the default. */
  tone?: Tone2 | undefined;
  /** Field emphasis: outline (default, the form field), subtle, soft, solid or ghost. */
  variant?: Variant2 | undefined;
  /** Field height 32 · 36 · 40 · 44 (xs · sm · md · lg), the field family. Default md. */
  size?: FieldSize | undefined;
  value?: number | null | undefined;
  defaultValue?: number | null | undefined;
  /** The commit: a button or arrow step, or a committed edit. */
  onValueChange?: ((value: number) => void) | undefined;
  /** Text to value; null for unreadable text. Pass parsePercent for a percent value. */
  parse?: ((text: string) => number | null) | undefined;
  /** Value to text. Pass formatPercent for a percent value. */
  formatValue?: ((value: number) => string) | undefined;
  /** What each − and + press (and each arrow key) adds or takes away. Default 1; a decimal step (0.1, 0.25) keeps exact decimals. The result stays inside min and max. */
  step?: number | undefined;
  min?: number | undefined;
  max?: number | undefined;
  /** live (default): typed text is clamped on commit. release: typed text is a draft that is reported and never clamped or dropped. */
  commitMode?: 'live' | 'release' | undefined;
  mixed?: boolean | undefined;
  /** Text shown while mixed. Required whenever mixed can be true; there is no built-in default. */
  mixedLabel?: string | undefined;
  reserved?: boolean | undefined;
  disabled?: boolean | undefined;
  invalid?: boolean | undefined;
  onDraftChange?: ((draft: CommittedValueDraft<number>) => void) | undefined;
  /** aria-label of the minus button. Default "Decrease". */
  decrementLabel?: string | undefined;
  /** aria-label of the plus button. Default "Increase". */
  incrementLabel?: string | undefined;
  /** Class names for the outer group. */
  containerClassName?: string | undefined;
  /** Attributes for the outer group. */
  containerProps?: HTMLAttributes<HTMLElement> & { [key: `data-${string}`]: string | number | boolean | undefined } | undefined;
}

/** − value +: the stepper that was NumberField appearance="stepper". An empty field starts stepping from min. */
export function NumberStepper({
  value, defaultValue = null, onValueChange, parse, formatValue, step = 1, min, max, commitMode = 'live', mixed = false, mixedLabel, reserved = false,
  disabled, invalid, onDraftChange, decrementLabel = 'Decrease', incrementLabel = 'Increase', tone, variant, size: sizeProp, id, className, containerClassName, containerProps,
  onKeyDown, onBlur, ...props
}: NumberStepperProps): ReactNode {
  const field = useFieldContext();
  const size = sizeProp ?? field?.size;
  const isDisabled = disabled ?? field?.disabled ?? false;
  const { cv, current, stepBy, inputProps } = useNumericField({
    value, defaultValue, onValueChange, onDraftChange, parse, formatValue, step, min, max, commitMode, mixed, reserved,
    disabled: isDisabled, invalid: invalid ?? field?.invalid ?? false, startFromMin: true, onKeyDown, onBlur,
  });
  const button = numberStepperButtonVariants({ size });
  return (
    <div
      data-slot="number-stepper" role="group" data-size={size ?? 'md'}
      aria-busy={reserved || undefined}
      data-invalid={cv.invalid || undefined} data-mixed={mixed || undefined} data-reserved={reserved || undefined} data-disabled={isDisabled || undefined} data-dirty={cv.dirty || undefined}
      className={cn(numberStepperVariants({ tone, variant: variant ?? field?.variant ?? 'outline', size }), containerClassName)}
      {...containerProps}
    >
      <button type="button" tabIndex={-1} data-slot="number-stepper-decrement" aria-label={decrementLabel} disabled={isDisabled || reserved || (min !== undefined && current !== null && current <= min)} className={button} onClick={() => stepBy(-step)}><Minus aria-hidden /></button>
      <input
        data-slot="number-stepper-control" role="spinbutton" inputMode={Number.isInteger(step) ? 'numeric' : 'decimal'}
        aria-valuenow={current ?? undefined} aria-valuemin={min} aria-valuemax={max}
        aria-describedby={field?.describedBy} aria-required={field?.required || undefined} disabled={isDisabled}
        className={cn(numberStepperControlVariants({ size }), className)}
        {...props} {...inputProps()} id={id ?? field?.id} placeholder={mixed ? mixedLabel : undefined}
      />
      <button type="button" tabIndex={-1} data-slot="number-stepper-increment" aria-label={incrementLabel} disabled={isDisabled || reserved || (max !== undefined && current !== null && current >= max)} className={button} onClick={() => stepBy(step)}><Plus aria-hidden /></button>
    </div>
  );
}
