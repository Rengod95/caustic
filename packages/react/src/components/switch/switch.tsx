'use client';
import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Shadow, Tone2, Variant2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { switchThumb, switchVariants, toRadius2, toShadow2, toTone2, type LegacyTone } from './switch.variants.ts';

export interface SwitchProps extends Omit<ComponentProps<'button'>, 'onChange' | 'value' | 'defaultValue'> {
  /** Colour of the on state. neutral is ink, the default; the status tones colour the on state only. */
  tone?: Tone2 | LegacyTone;
  /** Emphasis of the on track: solid, subtle, soft, outline or ghost. */
  variant?: Variant2;
  /** Track size: xs and sm take the small track, md (default) and lg the medium one. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** @deprecated 1.0 corner, removed in phase 5. Not in the spec; maps to the nearest 2.0 radius. */
  radius?: Radius;
  /** @deprecated 1.0 elevation, removed in phase 5. Not in the spec; maps to the nearest 2.0 shadow. */
  shadow?: Shadow;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/** iOS 26 proportions: 64 × 28 track and a 40 × 24 capsule thumb that widens while pressed. */
export function Switch({ checked, defaultChecked = false, onCheckedChange, tone, variant, radius, shadow, size, disabled, className, onClick, ...props }: SwitchProps) {
  const [on, setOn] = useControllableState({ value: checked, defaultValue: defaultChecked, onChange: onCheckedChange });
  const state = on ? 'checked' : 'unchecked';
  return (
    <button
      type="button" role="switch" data-slot="switch" data-state={state} data-size={size ?? 'md'} aria-checked={on} disabled={disabled}
      className={cn(switchVariants({ tone: toTone2(tone), variant, size, radius: toRadius2(radius), shadow: toShadow2(shadow) }), className)}
      onClick={e => { onClick?.(e); if (!e.defaultPrevented) setOn(!on); }}
      {...props}
    >
      <span data-slot="switch-thumb" data-state={state} className={switchThumb({ variant, size })} />
    </button>
  );
}
