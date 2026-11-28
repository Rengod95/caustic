'use client';
import { useRef, type ComponentProps, type ReactNode, type JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import { useFieldContext } from '../field/field-context.ts';
import {
  inputAddonVariants,
  inputPrefixVariants,
  inputSuffixClass,
  inputVariants,
  type FieldSize,
} from './input.variants.ts';
import { IconEmphasisProvider } from '../../icons/index.ts';

/** Field emphasis (2.0): outline (default), solid (raised face with the edge), subtle (soft with a 1px edge), soft, or ghost (no face until hover). Inside a Field the Field's variant is the default. */
type InputVariant = 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost';

export interface InputProps extends Omit<ComponentProps<'input'>, 'size' | 'prefix' | 'value'> {
  /** The text. null is a mixed or empty value: the field is blank and shows its placeholder. */
  value?: string | number | readonly string[] | null | undefined;
  /** Field height 32, 36, 40, 44 (xs, sm, md, lg). */
  size?: FieldSize;
  /** Field emphasis: outline (default), solid, subtle, soft, or ghost. Unset inside a Field = the Field's variant. */
  variant?: InputVariant;
  /** Leading content: an icon or a short text such as "$". */
  prefix?: ReactNode;
  /** Trailing content: a unit, a clear button or a Kbd hint. */
  suffix?: ReactNode;
  /** Add-on mode: prefix and suffix become full-height segments set off by a hairline divider ("https://" … ".co"), for a fixed scheme, host or unit the user must not retype. */
  addons?: boolean | undefined;
  invalid?: boolean;
  /** Called with the new string value on every edit. */
  onValueChange?: ((value: string) => void) | undefined;
  /** Class names for the outer field container. */
  containerClassName?: string;
}

export function Input({
  size: sizeProp,
  variant: variantProp,
  prefix,
  suffix,
  addons = false,
  invalid,
  disabled,
  readOnly,
  id,
  value,
  onChange,
  onValueChange,
  className,
  containerClassName,
  ...props
}: InputProps): JSX.Element {
  const field = useFieldContext();
  const variant = variantProp ?? field?.variant;
  const size = sizeProp ?? field?.size;
  const ref = useRef<HTMLInputElement>(null);
  const isInvalid = invalid ?? field?.invalid ?? false;
  const isDisabled = disabled ?? field?.disabled ?? false;
  return (
    <div
      data-slot="input"
      data-size={size ?? 'md'}
      data-variant={variant ?? 'outline'}
      data-invalid={isInvalid || undefined}
      data-disabled={isDisabled || undefined}
      data-readonly={readOnly || undefined}
      aria-disabled={isDisabled || undefined}
      className={cn(inputVariants({ variant, size, addons }), containerClassName)}
      // A press focuses the control; an add-on may hold its own control (a Copy button), which keeps its press.
      onMouseDown={(e) => {
        if (
          e.target !== ref.current &&
          !(
            addons &&
            e.target instanceof Element &&
            e.target.closest('button,a,input,select,textarea,[role=button]')
          )
        ) {
          e.preventDefault();
          ref.current?.focus();
        }
      }}
    >
      {prefix !== null && prefix !== undefined && (
        <span
          data-slot="input-prefix"
          className={
            addons
              ? cn(inputAddonVariants({ side: 'start', size }))
              : inputPrefixVariants({ variant })
          }
        >
          {addons ? prefix : <IconEmphasisProvider value="muted">{prefix}</IconEmphasisProvider>}
        </span>
      )}
      <input
        ref={ref}
        data-slot="input-control"
        id={id ?? field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field?.describedBy}
        aria-required={field?.required || undefined}
        disabled={isDisabled}
        readOnly={readOnly}
        {...(value === undefined ? {} : { value: value ?? '' })}
        className={cn(
          'h-full w-full min-w-0 flex-1 border-0 bg-transparent px-2 text-text outline-none placeholder:text-text-tertiary in-data-[readonly]:not-disabled:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
          addons && 'px-12',
          className,
        )}
        onChange={(e) => {
          onChange?.(e);
          onValueChange?.(e.target.value);
        }}
        {...props}
      />
      {suffix !== null && suffix !== undefined && (
        <span
          data-slot="input-suffix"
          className={addons ? cn(inputAddonVariants({ side: 'end', size })) : inputSuffixClass}
        >
          {suffix}
        </span>
      )}
    </div>
  );
}
