'use client';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { LoaderCircle } from '../../icons/index.ts';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Tone, Tone2, Variant, Variant2 } from '../../lib/common-props.ts';
import { TONES_2 } from '../../lib/common-props.ts';
import { scopedTone, useToneScope } from '../../lib/tone-scope.ts';
import { buttonFrameVariants, buttonVariants } from './button.variants.ts';

/** @deprecated 1.0 value, removed in phase 5. Each is a 2.0 tone + variant pair (accent and agent have no 2.0 colour: the ink button is the emphasis). */
type LegacyTone = 'ink' | 'secondary' | 'ghost' | 'destructive' | 'accent' | 'agent';
const LEGACY: Record<LegacyTone, { tone: Tone2; variant: Variant }> = {
  ink: { tone: 'neutral', variant: 'solid' },
  secondary: { tone: 'neutral', variant: 'outline' },
  ghost: { tone: 'neutral', variant: 'ghost' },
  destructive: { tone: 'danger', variant: 'solid' },
  accent: { tone: 'neutral', variant: 'solid' },
  agent: { tone: 'neutral', variant: 'outline' },
};
const isLegacyTone = (t: string | undefined): t is LegacyTone => t !== undefined && Object.hasOwn(LEGACY, t);

/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 radius. */
type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
const LEGACY_RADIUS: Record<LegacyRadius, Radius2> = { '2xs': 'xs', '2xl': 'md', '3xl': 'lg', '4xl': 'xl' };
const isLegacyRadius = (r: string | undefined): r is LegacyRadius => r !== undefined && Object.hasOwn(LEGACY_RADIUS, r);
const radius2 = (r: Radius2 | LegacyRadius | undefined): Radius2 | undefined => (isLegacyRadius(r) ? LEGACY_RADIUS[r] : r);

/** Narrows a scope tone (1.0 union) to a 2.0 tone; accent and agent read as neutral. */
const tone2 = (t: Tone | undefined): Tone2 | undefined => TONES_2.find(x => x === t) ?? (t === undefined ? undefined : 'neutral');

export interface ButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Status colour. Emphasis is the variant: solid neutral is the ink (primary) button. */
  tone?: Tone2 | LegacyTone;
  /** Emphasis: solid (default), subtle, soft, outline or ghost. */
  variant?: Variant2;
  /** Corner radius; unset keeps the size radius (xs sm, the others md). */
  radius?: Radius2 | LegacyRadius;
  /** Control height 24 · 28 · 32 · 40. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Takes the height of the Input of the same size name (32 · 36 · 40 · 44) for a button beside a field; off keeps the control height. */
  fieldHeight?: boolean;
  /** @deprecated 1.0 value, removed in phase 5: use radius="full" for the pill. */
  shape?: 'rounded' | 'pill';
  /** Shows a spinner, sets aria-busy and blocks activation. */
  loading?: boolean;
  /** Render the child element (e.g. a link) with button styling. */
  asChild?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  children?: ReactNode;
}

export function Button({ tone: toneProp, variant: variantProp, radius, shape, size, fieldHeight = false, loading = false, disabled = false, asChild = false, iconStart, iconEnd, className, children, onClick, ...props }: ButtonProps) {
  // Deprecated aliases: a legacy tone word is a tone + variant pair (an explicit variant wins); shape pill → radius full.
  const legacy = isLegacyTone(toneProp) ? LEGACY[toneProp] : undefined;
  const explicitTone: Tone2 | undefined = legacy?.tone ?? (isLegacyTone(toneProp) ? undefined : toneProp);
  // Inside a coloured container (Alert) a button without its own tone takes the container's tone (lib/tone-scope.ts).
  const scoped = scopedTone(useToneScope(), explicitTone, variantProp ?? legacy?.variant, 'soft');
  const tone: Tone2 = tone2(scoped.tone) ?? 'neutral';
  const variant: Variant2 = scoped.variant ?? 'solid';
  // The deprecated pill shape wins over the size radius but not over another explicit radius.
  const radiusKey = radius2(radius) ?? (shape === 'pill' ? 'full' : undefined);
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
      className={cn(buttonVariants({ tone, variant, size, fieldHeight }), buttonFrameVariants({ radius: radiusKey }), className)}
      onClick={inert ? undefined : onClick}
      {...props}
    >
      {loading ? (
        <span data-slot="button-spinner" className="inline-flex animate-enter [animation-duration:var(--cs-duration-quick)]"><LoaderCircle className="animate-spinner" aria-hidden /></span>
      ) : iconStart ? (
        <span data-slot="button-icon" aria-hidden className="inline-flex">{iconStart}</span>
      ) : null}
      <Slottable>{children}</Slottable>
      {iconEnd ? <span data-slot="button-icon" aria-hidden className="inline-flex">{iconEnd}</span> : null}
    </Comp>
  );
}
