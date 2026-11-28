'use client';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { LoaderCircle } from '../../icons/index.ts';
import type { ComponentProps, ReactNode, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Size, Tone, Variant } from '../../lib/common-props.ts';
import { TONES } from '../../lib/common-props.ts';
import { scopedTone, useToneScope } from '../../lib/tone-scope.ts';
import { buttonFrameVariants, buttonVariants } from './button.variants.ts';

/** Narrows a scope tone (1.0 union) to a 2.0 tone; accent and agent read as neutral. */
const tone2 = (t: Tone | undefined): Tone | undefined =>
  TONES.find((x) => x === t) ?? (t === undefined ? undefined : 'neutral');

export interface ButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Status colour. Emphasis is the variant: solid neutral is the ink (primary) button. */
  tone?: Tone;
  /** Emphasis: solid (default), subtle, soft, outline or ghost. */
  variant?: Variant;
  /** Corner radius; unset keeps the size radius (xs sm, the others md). */
  radius?: Radius;
  /** Control height 24, 28, 32 or 40. */
  size?: Exclude<Size, 'xl'>;
  /** Takes the height of the Input of the same size name (32, 36, 40, 44) for a button beside a field; off keeps the control height. */
  fieldHeight?: boolean;
  /** Shows a spinner, sets aria-busy and blocks activation. */
  loading?: boolean;
  /** Render the child element (e.g. a link) with button styling. */
  asChild?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  children?: ReactNode;
}

export function Button({
  tone: toneProp,
  variant: variantProp,
  radius,
  size,
  fieldHeight = false,
  loading = false,
  disabled = false,
  asChild = false,
  iconStart,
  iconEnd,
  className,
  children,
  onClick,
  ...props
}: ButtonProps): JSX.Element {
  // Inside a coloured container (Alert) a button without its own tone takes the container's tone (lib/tone-scope.ts).
  const scoped = scopedTone(useToneScope(), toneProp, variantProp, 'soft');
  const tone: Tone = tone2(scoped.tone) ?? 'neutral';
  const variant: Variant = scoped.variant ?? 'solid';
  const Comp = asChild ? Slot : 'button';
  const inert = disabled || loading;
  return (
    <Comp
      data-slot="button"
      data-tone={tone}
      data-variant={variant}
      data-size={size ?? 'md'}
      aria-busy={loading || undefined}
      disabled={asChild ? undefined : disabled}
      aria-disabled={asChild && inert ? true : undefined}
      className={cn(
        buttonVariants({ tone, variant, size, fieldHeight }),
        buttonFrameVariants({ radius }),
        className,
      )}
      onClick={inert ? undefined : onClick}
      {...props}
    >
      {loading ? (
        <span
          data-slot="button-spinner"
          className="inline-flex animate-enter [animation-duration:var(--cs-duration-quick)]"
        >
          <LoaderCircle className="animate-spinner" aria-hidden />
        </span>
      ) : iconStart ? (
        <span data-slot="button-icon" aria-hidden className="inline-flex">
          {iconStart}
        </span>
      ) : null}
      <Slottable>{children}</Slottable>
      {iconEnd ? (
        <span data-slot="button-icon" aria-hidden className="inline-flex">
          {iconEnd}
        </span>
      ) : null}
    </Comp>
  );
}
