'use client';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Tone, Tone2, Variant2 } from '../../lib/common-props.ts';
import { TONES_2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { scopedTone, useToneScope } from '../../lib/tone-scope.ts';
import { iconButtonFrameVariants, iconButtonIconVariants, iconButtonToggleVariants, iconButtonVariants } from './icon-button.variants.ts';

/** @deprecated 1.0 value, removed in phase 5. ghost and ink are variant ghost and solid; accent and agent have no 2.0 colour and read as neutral. */
type LegacyTone = 'ghost' | 'ink' | 'accent' | 'agent';
const isLegacyTone = (t: string | undefined): t is LegacyTone => t === 'ghost' || t === 'ink' || t === 'accent' || t === 'agent';

/** @deprecated 1.0 value, removed in phase 5. Mapped to the nearest 2.0 radius. */
type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
const LEGACY_RADIUS: Record<LegacyRadius, Radius2> = { '2xs': 'xs', '2xl': 'md', '3xl': 'lg', '4xl': 'xl' };
const isLegacyRadius = (r: string | undefined): r is LegacyRadius => r !== undefined && Object.hasOwn(LEGACY_RADIUS, r);
const radius2 = (r: Radius2 | LegacyRadius | undefined): Radius2 | undefined => (isLegacyRadius(r) ? LEGACY_RADIUS[r] : r);

/** Narrows a scope tone (1.0 union) to a 2.0 tone; accent and agent read as neutral. */
const tone2 = (t: Tone | undefined): Tone2 | undefined => TONES_2.find(x => x === t) ?? (t === undefined ? undefined : 'neutral');

export interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Accessible name; rendered as aria-label. */
  label: string;
  /** Status colour of the emphasis. */
  tone?: Tone2 | LegacyTone;
  /** Emphasis: ghost (default, quiet), subtle, soft, outline or solid (neutral solid is the ink action). */
  variant?: Variant2;
  /** Corner radius; unset keeps the size radius (xs sm, the others md). full is the circle. */
  radius?: Radius2 | LegacyRadius;
  /** Hit target 24 · 28 · 32 · 40. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** @deprecated 1.0 value, removed in phase 5: use radius="full" (circle) or leave radius unset (rounded). */
  shape?: 'rounded' | 'circle';
  /** Controlled on state. Makes the button a toggle (aria-pressed, data-state). */
  pressed?: boolean;
  /** Uncontrolled initial on state. Also makes the button a toggle. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean;
  /** The icon. */
  children: ReactNode;
}

/**
 * Square, frameless icon action. Pair with Tooltip for the name and shortcut. With pressed / defaultPressed it is a toggle
 * (aria-pressed): a ghost toggle rests on the neutral well and inverts when on (the former IconToggle). A toggle defaults to
 * sm (28px, 16px icon, md radius; owner 2026-10-28, icon-toggle proposal 2); a plain IconButton keeps md. Dense inspector
 * rows pass size="xs".
 */
export function IconButton({
  label, tone: toneProp, variant: variantProp, radius, shape, size, pressed, defaultPressed, onPressedChange, disabled = false, className, children, onClick, ...props
}: IconButtonProps) {
  const toggle = pressed !== undefined || defaultPressed !== undefined;
  const [on, setOn] = useControllableState({ value: pressed, defaultValue: defaultPressed ?? false, onChange: onPressedChange });
  // Deprecated aliases: tone ghost / ink → variant ghost / solid; accent / agent → neutral; shape circle → radius full.
  const legacy = isLegacyTone(toneProp) ? toneProp : undefined;
  const explicitTone: Tone2 | undefined = isLegacyTone(toneProp) ? (legacy === 'accent' || legacy === 'agent' ? 'neutral' : undefined) : toneProp;
  // Inside a coloured container (Alert) an icon button without its own tone takes the container's tone (lib/tone-scope.ts).
  // A legacy tone counts as its own tone. On a solid container an icon button keeps its own look (the dismiss stays as it was).
  const scopeAll = useToneScope();
  const scope = scopeAll?.variant === 'solid' ? null : scopeAll;
  const scoped = legacy === 'ghost' || legacy === 'ink'
    ? { tone: undefined, variant: variantProp ?? (legacy === 'ink' ? 'solid' as const : legacy) }
    : scopedTone(scope, explicitTone, variantProp, 'ghost');
  const tone = tone2(scoped.tone);
  const variant = scoped.variant;
  const radiusKey = radius2(radius) ?? (shape === 'circle' ? 'full' : undefined);
  const sized = size ?? (toggle ? 'sm' : undefined);
  return (
    <button
      type="button"
      data-slot="icon-button"
      data-tone={tone ?? 'neutral'}
      data-variant={variant ?? 'ghost'}
      data-size={sized ?? 'md'}
      data-state={toggle ? (on ? 'on' : 'off') : undefined}
      aria-label={label}
      aria-pressed={toggle ? on : undefined}
      disabled={disabled}
      className={cn(iconButtonVariants({ tone, variant, size: sized }), toggle && iconButtonToggleVariants({ variant }), iconButtonFrameVariants({ radius: radiusKey }), className)}
      onClick={(e: MouseEvent<HTMLButtonElement>) => { onClick?.(e); if (toggle) setOn(!on); }}
      {...props}
    >
      <span data-slot="icon-button-icon" aria-hidden className={iconButtonIconVariants({ size: sized, variant })}>{children}</span>
    </button>
  );
}
