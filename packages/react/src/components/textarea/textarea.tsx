'use client';
import { type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Tone2 } from '../../lib/common-props.ts';
import { useFieldContext } from '../field/field-context.ts';
import type { FieldSize } from '../input/input.variants.ts';
import { textareaControlVariants, textareaVariants } from './textarea.variants.ts';

/** Field emphasis (2.0): outline (default), subtle (soft with a tone edge), soft, or sunken (the focused look at rest, for a chat composer on a dark app). */
export type TextareaVariant = 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost' | 'sunken';

export interface TextareaProps extends Omit<ComponentProps<'textarea'>, 'size' | 'value' | 'defaultValue'> {
  /** Field size: md and lg are form fields, sm and xs the inspector size. */
  size?: FieldSize;
  /** Status colour: the edge of outline, the wash of soft. Neutral is the default. */
  tone?: Tone2;
  /** Field emphasis: outline (default), subtle, soft or sunken. */
  variant?: TextareaVariant;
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
export function Textarea({ tone, variant: variantProp, size, rows = 3, invalid, disabled, readOnly, actions, submit, id, onChange, onValueChange, className, containerClassName, ...props }: TextareaProps) {
  const field = useFieldContext();
  const variant = variantProp ?? field?.variant;
  const isInvalid = invalid ?? field?.invalid ?? false;
  const isDisabled = disabled ?? field?.disabled ?? false;
  return (
    <div
      data-slot="textarea"
      data-size={size ?? 'md'}
      data-invalid={isInvalid || undefined}
      data-disabled={isDisabled || undefined}
      data-readonly={readOnly || undefined}
      className={cn(textareaVariants({ tone, variant, size }), containerClassName)}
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
      {/* The footer wraps when the field is narrow, so the submit control is never pushed out of the field. */}
      {(actions != null || submit != null) && (
        <div data-slot="textarea-footer" className="flex flex-wrap items-center justify-between gap-y-4 min-w-0 pb-8 pl-12 pr-8 pt-6">
          <div data-slot="textarea-actions" className="flex flex-wrap items-center gap-2 min-w-0">{actions}</div>
          {submit != null && <span data-slot="textarea-submit" className="inline-flex">{submit}</span>}
        </div>
      )}
    </div>
  );
}
