'use client';
import { type ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Tone2 } from '../../lib/common-props.ts';
import { useFieldContext } from '../field/field-context.ts';
import type { FieldSize } from '../input/input.variants.ts';
import { textareaControlVariants, textareaVariants } from './textarea.variants.ts';

/** Field emphasis (2.0): outline (default), solid, subtle (soft with a tone edge), soft or ghost. */
export type TextareaVariant = 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost';

export interface TextareaProps extends Omit<ComponentProps<'textarea'>, 'size' | 'value' | 'defaultValue'> {
  /** Field size: md and lg are form fields, sm and xs the inspector size. */
  size?: FieldSize;
  /** Status colour: the edge of outline, the wash of soft. Neutral is the default. */
  tone?: Tone2;
  /** Field emphasis: outline (default), solid, subtle, soft or ghost. */
  variant?: TextareaVariant;
  value?: string;
  defaultValue?: string;
  invalid?: boolean;
  /** Called with the new string value on every edit. */
  onValueChange?: (value: string) => void;
  /** Class names for the outer container. */
  containerClassName?: string;
}

/** Multi-line text entry for forms. The container owns the fill, edge and focus ring. Enter inserts a line break. A chat prompt box with send, attach and mode controls is Composer. */
export function Textarea({ tone, variant: variantProp, size: sizeProp, rows = 3, invalid, disabled, readOnly, id, onChange, onValueChange, className, containerClassName, ...props }: TextareaProps) {
  const field = useFieldContext();
  const variant = variantProp ?? field?.variant;
  const size = sizeProp ?? field?.size;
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
    </div>
  );
}
