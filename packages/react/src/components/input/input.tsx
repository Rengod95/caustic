'use client';
import { useRef, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Shadow, Tone2 } from '../../lib/common-props.ts';
import { useFieldContext } from '../field/field-context.ts';
import { fieldTone, fieldVariant, inputAddonVariants, inputPrefixVariants, inputSuffixClass, inputVariants, legacyFrameClass, type FieldSize, type LegacyFieldVariant, type LegacyTone } from './input.variants.ts';
import { IconEmphasisProvider } from '../../icons/index.ts';

/** Field emphasis (2.0): outline (default), subtle (soft with a tone edge), soft, or sunken (the 32px inspector well that sits on grey). */
export type InputVariant = 'outline' | 'subtle' | 'soft' | 'sunken';

export interface InputProps extends Omit<ComponentProps<'input'>, 'size' | 'prefix'> {
  /** Field height 32 · 36 · 40 · 44 (xs · sm · md · lg). */
  size?: FieldSize;
  /** Status colour: the edge of outline, the wash of soft. Neutral is the default. */
  tone?: Tone2 | LegacyTone;
  /** Field emphasis: outline (default), subtle, soft, or sunken (the 32px inspector well). */
  variant?: InputVariant | LegacyFieldVariant;
  /** @deprecated 1.0 radius, removed in phase 5. Keeps its look through the nearest 2.0 radius. */
  radius?: Radius;
  /** @deprecated 1.0 elevation, removed in phase 5. Maps to the nearest 2.0 shadow (1 → sm, 2–3 → md, 4–5 → lg). */
  shadow?: Shadow;
  /** @deprecated use variant: "default" is variant="outline", "sunken" is variant="sunken". */
  appearance?: 'default' | 'sunken';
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

export function Input({ size, tone, variant: variantProp, appearance, radius, shadow, prefix, suffix, addons = false, invalid, disabled, readOnly, id, onChange, onValueChange, className, containerClassName, ...props }: InputProps) {
  const field = useFieldContext();
  const ref = useRef<HTMLInputElement>(null);
  const isInvalid = invalid ?? field?.invalid ?? false;
  const isDisabled = disabled ?? field?.disabled ?? false;
  // Deprecated alias: appearance default / sunken → variant outline / sunken.
  const variant = fieldVariant(variantProp ?? (appearance === 'sunken' ? 'sunken' : appearance === 'default' ? 'outline' : undefined));
  return (
    <div
      data-slot="input"
      data-size={size ?? 'md'}
      data-variant={variant ?? 'outline'}
      data-invalid={isInvalid || undefined}
      data-disabled={isDisabled || undefined}
      data-readonly={readOnly || undefined}
      aria-disabled={isDisabled || undefined}
      className={cn(inputVariants({ tone: fieldTone(tone), variant, size, addons }), legacyFrameClass(radius, shadow), containerClassName)}
      // A press focuses the control; an add-on may hold its own control (a Copy button), which keeps its press.
      onMouseDown={e => { if (e.target !== ref.current && !(addons && (e.target as HTMLElement).closest('button,a,input,select,textarea,[role=button]'))) { e.preventDefault(); ref.current?.focus(); } }}
    >
      {prefix != null && <span data-slot="input-prefix" className={addons ? cn(inputAddonVariants({ side: 'start', size })) : inputPrefixVariants({ variant })}>{addons ? prefix : <IconEmphasisProvider value="muted">{prefix}</IconEmphasisProvider>}</span>}
      <input
        ref={ref}
        data-slot="input-control"
        id={id ?? field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field?.describedBy}
        aria-required={field?.required || undefined}
        disabled={isDisabled}
        readOnly={readOnly}
        className={cn('h-full w-full min-w-0 flex-1 border-0 bg-transparent px-2 text-text outline-none placeholder:text-text-tertiary in-data-[readonly]:not-disabled:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled', addons && 'px-12', className)}
        onChange={e => { onChange?.(e); onValueChange?.(e.target.value); }}
        {...props}
      />
      {suffix != null && <span data-slot="input-suffix" className={addons ? cn(inputAddonVariants({ side: 'end', size })) : inputSuffixClass}>{suffix}</span>}
    </div>
  );
}
