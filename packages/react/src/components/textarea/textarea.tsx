'use client';
import { type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Shadow, Tone2 } from '../../lib/common-props.ts';
import { useFieldContext } from '../field/field-context.ts';
import { fieldTone, fieldVariant, legacyFrameClass, type FieldSize, type LegacyFieldVariant, type LegacyTone } from '../input/input.variants.ts';
import { textareaControlVariants, textareaVariants } from './textarea.variants.ts';

/** Field emphasis (2.0): outline (default), subtle (soft with a tone edge), or soft. */
export type TextareaVariant = 'outline' | 'subtle' | 'soft';

export interface TextareaProps extends Omit<ComponentProps<'textarea'>, 'size' | 'value' | 'defaultValue'> {
  /** Field size: md and lg are form fields, sm and xs the inspector size. */
  size?: FieldSize;
  /** Status colour: the edge of outline, the wash of soft. Neutral is the default. */
  tone?: Tone2 | LegacyTone;
  /** Field emphasis: outline (default), subtle or soft. */
  variant?: TextareaVariant | LegacyFieldVariant;
  /** @deprecated 1.0 radius, removed in phase 5. Keeps its look through the nearest 2.0 radius. */
  radius?: Radius;
  /** @deprecated 1.0 elevation, removed in phase 5. Maps to the nearest 2.0 shadow (1 → sm, 2–3 → md, 4–5 → lg). */
  shadow?: Shadow;
  value?: string;
  defaultValue?: string;
  invalid?: boolean;
  /** Footer toolbar content (icon buttons). */
  actions?: ReactNode;
  /** Footer submit control. */
  submit?: ReactNode;
  /** Called with the new string value on every edit. */
  onValueChange?: (value: string) => void;
  /** Class names for the outer container. */
  containerClassName?: string;
}

/** Multi-line text entry. The container owns the fill, edge and focus edge. Enter inserts a line break. */
export function Textarea({ tone, variant, radius, shadow, size, rows = 3, invalid, disabled, readOnly, actions, submit, id, onChange, onValueChange, className, containerClassName, ...props }: TextareaProps) {
  const field = useFieldContext();
  const isInvalid = invalid ?? field?.invalid ?? false;
  const isDisabled = disabled ?? field?.disabled ?? false;
  return (
    <div
      data-slot="textarea"
      data-size={size ?? 'md'}
      data-invalid={isInvalid || undefined}
      data-disabled={isDisabled || undefined}
      data-readonly={readOnly || undefined}
      className={cn(textareaVariants({ tone: fieldTone(tone), variant: fieldVariant(variant), size }), legacyFrameClass(radius, shadow), containerClassName)}
    >
      <textarea
        data-slot="textarea-control"
        id={id ?? field?.id}
        rows={rows}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field?.describedBy}
        aria-required={field?.required || undefined}
        disabled={isDisabled}
        readOnly={readOnly}
        className={cn(textareaControlVariants({ size }), className)}
        onChange={e => { onChange?.(e); onValueChange?.(e.target.value); }}
        {...props}
      />
      {(actions != null || submit != null) && (
        <div data-slot="textarea-footer" className="flex items-center justify-between pb-8 pl-12 pr-8 pt-6">
          <div data-slot="textarea-actions" className="flex items-center gap-2">{actions}</div>
          {submit != null && <span data-slot="textarea-submit" className="inline-flex">{submit}</span>}
        </div>
      )}
    </div>
  );
}
