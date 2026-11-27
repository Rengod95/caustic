'use client';
import { useRef, useState, type ComponentProps, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { useScrub } from '../../hooks/use-scrub.ts';
import type { Tone2 } from '../../lib/common-props.ts';
import { useFieldContext } from '../field/field-context.ts';
import type { FieldSize } from '../input/input.variants.ts';
import type { CommittedValueDraft } from './use-committed-value.ts';
import { clampNumber, useNumericField } from './use-numeric-field.ts';
import { numberFieldControlVariants, numberFieldUnitVariants, numberFieldVariants } from './number-field.variants.ts';

/** Field emphasis: solid (surface with a border edge), subtle (soft face with a tone edge), soft (the sunken well, the default), outline, ghost. */
export type NumberFieldVariant = 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost';

/** What the owner is told about the text of the field (K2d inspector value model). error range is release mode only. */
export type NumberFieldDraft = CommittedValueDraft<number>;

/** Attributes for the root element (data-*, focus and blur, a ref); a preset passes the rest of its own props here. */
export type NumberFieldContainerProps = HTMLAttributes<HTMLElement> & { [key: `data-${string}`]: string | number | boolean | undefined };

export interface NumberFieldProps extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'prefix' | 'size' | 'disabled'> {
  /** Status colour: the wash of soft and subtle, the edge of solid, subtle and outline. Neutral is the default. */
  tone?: Tone2 | undefined;
  /** Field emphasis: soft (default, the sunken well), subtle, solid, outline or ghost. */
  variant?: NumberFieldVariant | undefined;
  /** Field height 32 · 36 · 40 · 44 (xs · sm · md · lg), the field family. Default md. */
  size?: FieldSize | undefined;
  value?: number | null | undefined;
  defaultValue?: number | null | undefined;
  /** The commit: a step, a scrub (live: every step, release: once on release) or a committed edit. */
  onValueChange?: ((value: number) => void) | undefined;
  /** Text to value, replacing the format's parser; return null for unreadable text. */
  parse?: ((text: string) => number | null) | undefined;
  /** Value to text, replacing the format's formatter. */
  formatValue?: ((value: number) => string) | undefined;
  /** Optional scrub handle: a short label ("X", "W") or an icon. */
  label?: ReactNode;
  /** Unit shown after the value (px, %, °). */
  unit?: ReactNode;
  /** Trailing control, e.g. a clear button. */
  trailing?: ReactNode;
  step?: number | undefined;
  min?: number | undefined;
  max?: number | undefined;
  /** live (default): the behavior before K2d. release: typed text is a draft that is reported and never clamped or dropped; a scrub commits once on release. */
  commitMode?: 'live' | 'release' | undefined;
  /** Multi-selection with differing values: shows `mixedLabel`. */
  mixed?: boolean | undefined;
  /** Text shown while mixed. Required whenever mixed can be true; there is no built-in default. */
  mixedLabel?: string | undefined;
  /** Edited elsewhere (another window holds the reservation). */
  locked?: boolean | undefined;
  /** A write is in flight or another window holds the field: read-only, focusable, aria-busy. */
  reserved?: boolean | undefined;
  disabled?: boolean | undefined;
  invalid?: boolean | undefined;
  /** The text of the field changed (typing, paste, Escape) or a commit cleared it. */
  onDraftChange?: ((draft: NumberFieldDraft) => void) | undefined;
  /** release mode: a scrub is moving the value (not a commit); null when it ends or is cancelled. */
  onPreviewChange?: ((value: number | null) => void) | undefined;
  /** K2e: a pointer press on the scrub label starts (before any movement). */
  onScrubStart?: (() => void) | undefined;
  /** Class names for the outer container. */
  containerClassName?: string | undefined;
  /** Attributes for the outer container. */
  containerProps?: NumberFieldContainerProps | undefined;
  /** Root slot name of a preset built on NumberField (PercentField passes "percent-field"); the parts keep their number-field names. */
  'data-slot'?: string | undefined;
}

/** The plain numeric input: drag the optional label to scrub, arrows step, Enter commits. The − and + buttons are NumberStepper; a percent value is PercentField. */
export function NumberField({
  value, defaultValue = null, onValueChange, parse, formatValue, label, unit, trailing, step = 1, min, max, commitMode = 'live',
  mixed = false, mixedLabel, locked = false, reserved = false, disabled, invalid, onDraftChange, onPreviewChange, onScrubStart, tone, variant, size: sizeProp, id,
  className, containerClassName, containerProps, 'data-slot': rootSlot, onKeyDown, onBlur, ...props
}: NumberFieldProps): ReactNode {
  // The Field context (id, description ids, required, invalid, disabled and the face) wires the input inside a Field.
  const field = useFieldContext();
  const size = sizeProp ?? field?.size;
  const isDisabled = disabled ?? field?.disabled ?? false;
  const { cv, current, format, inputProps } = useNumericField({
    value, defaultValue, onValueChange, onDraftChange, parse, formatValue, step, min, max, commitMode, mixed, reserved,
    disabled: isDisabled, invalid: invalid ?? field?.invalid ?? false, onKeyDown, onBlur,
  });
  const [preview, setPreview] = useState<number | null>(null);
  const latest = useRef<number | null>(null);

  const { scrubbing, handlers } = useScrub(() => current ?? 0, v => {
    const n = clampNumber(v, min, max);
    if (cv.release) { latest.current = n; setPreview(n); onPreviewChange?.(n); } else cv.setCurrent(n);
  }, step, {
    onEnd: moved => {
      if (!cv.release) return;
      const n = latest.current; latest.current = null;
      setPreview(null);
      if (moved && n !== null) { cv.setCurrent(n); cv.setDraft(format(n)); }
      onPreviewChange?.(null);
    },
    onCancel: () => { latest.current = null; setPreview(null); if (cv.release) onPreviewChange?.(null); },
  });
  const control = { ...inputProps(preview), placeholder: mixed ? mixedLabel : undefined, id: id ?? field?.id, 'aria-describedby': field?.describedBy, 'aria-required': field?.required || undefined };

  return (
    <div
      data-slot="number-field" {...(rootSlot ? { 'data-slot': rootSlot } : null)}
      aria-busy={reserved || undefined} aria-disabled={isDisabled || undefined}
      data-invalid={cv.invalid || undefined} data-locked={locked || undefined} data-mixed={mixed || undefined} data-scrubbing={scrubbing || undefined}
      data-reserved={reserved || undefined} data-disabled={isDisabled || undefined} data-dirty={cv.dirty || undefined}
      className={cn(numberFieldVariants({ tone, variant: variant ?? field?.variant, size }), containerClassName)}
      {...containerProps}
    >
      {label != null && (
        <span data-slot="number-field-label" aria-hidden {...(locked || cv.inert ? {} : { ...handlers, onPointerDown: (e: PointerEvent<HTMLElement>) => { onScrubStart?.(); handlers.onPointerDown(e); } })}
          className={cn(
            'grid h-full min-w-24 shrink-0 cursor-ew-resize select-none place-items-center pl-6 pr-2 text-caption font-medium text-text-tertiary transition-control hover:text-text [&_svg]:size-icon-sm in-data-[scrubbing]:text-text in-data-[disabled]:text-text-disabled',
            // The drag cue: a 2px dotted border-strong underline under a live label on hover (not while locked, reserved or disabled).
            !(locked || cv.inert) && 'decoration-border-strong decoration-dotted decoration-2 underline-offset-3 hover:underline in-data-[scrubbing]:underline',
          )}>
          {label}
        </span>
      )}
      <input
        data-slot="number-field-control" inputMode="decimal" disabled={locked || isDisabled}
        {...control}
        className={cn(numberFieldControlVariants({ size }), className)}
        {...props}
      />
      {unit != null && <span data-slot="number-field-unit" className={numberFieldUnitVariants({ size })}>{unit}</span>}
      {trailing != null && <span data-slot="number-field-trailing" className="mr-2 inline-grid size-control-sm shrink-0 place-items-center rounded-sm text-text-tertiary in-data-[disabled]:text-text-disabled [&_svg]:size-icon-sm">{trailing}</span>}
      {locked && <span data-slot="number-field-lock" aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] outline-1 -outline-offset-1 outline-dashed outline-border-strong" />}
    </div>
  );
}
