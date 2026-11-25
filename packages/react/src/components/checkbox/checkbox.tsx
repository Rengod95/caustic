'use client';
import { useState, type ComponentProps } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Shadow, Tone2, Variant2 } from '../../lib/common-props.ts';
import { DrawnCheck } from '../../effects/drawn-check.tsx';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { checkboxMarkVariants, checkboxShapeVariants, checkboxVariants, toRadius2, toShadow2, toTone2, type LegacyTone } from './checkbox.variants.ts';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps extends Omit<ComponentProps<'button'>, 'onChange' | 'value' | 'defaultValue' | 'checked' | 'defaultChecked'> {
  checked?: CheckedState;
  defaultChecked?: CheckedState;
  onCheckedChange?: (checked: CheckedState) => void;
  /** Colour of the checked and mixed box. neutral is ink, the default; the status tones colour the box only. */
  tone?: Tone2 | LegacyTone;
  /** Emphasis of the checked and mixed box: solid, subtle, soft, outline or ghost. */
  variant?: Variant2;
  /** Box size: xs 14, sm 16, md 18, lg 20 (default). */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** @deprecated 1.0 corner, removed in phase 5. Not in the spec; maps to the nearest 2.0 radius. */
  radius?: Radius;
  /** @deprecated 1.0 elevation, removed in phase 5. Not in the spec; maps to the nearest 2.0 shadow. */
  shadow?: Shadow;
  /** Danger edge (shown together with the focus ring); sets aria-invalid. */
  invalid?: boolean;
}

export function Checkbox({
  checked, defaultChecked = false, onCheckedChange, invalid = false, tone, variant, radius, shadow, size, disabled, className, onClick, ...props
}: CheckboxProps) {
  const [state, setState] = useControllableState<CheckedState>({ value: checked, defaultValue: defaultChecked, onChange: onCheckedChange });
  const on = state === true, mixed = state === 'indeterminate';
  // draw turns on in the render where the box becomes checked while mounted, so the check draws in. A box that starts checked
  // shows its finished check.
  const [wasOn, setWasOn] = useState(on);
  const [draw, setDraw] = useState(false);
  if (on !== wasOn) {
    setWasOn(on);
    setDraw(on);
  }
  return (
    <button
      type="button"
      role="checkbox"
      data-slot="checkbox"
      data-state={mixed ? 'indeterminate' : on ? 'checked' : 'unchecked'}
      aria-checked={mixed ? 'mixed' : on}
      aria-invalid={invalid || undefined}
      disabled={disabled}
      className={cn(checkboxVariants({ tone: toTone2(tone), variant, size }), checkboxShapeVariants({ radius: toRadius2(radius), shadow: toShadow2(shadow) }), className)}
      onClick={e => { onClick?.(e); if (!e.defaultPrevented) setState(mixed ? true : !on); }}
      {...props}
    >
      <span data-slot="checkbox-indicator" aria-hidden className="col-start-1 row-start-1 inline-grid place-items-center">
        {on && <DrawnCheck draw={draw} strokeWidth={3} className={checkboxMarkVariants({ size })} />}
        {mixed && <span className="h-2 w-8 rounded-xs bg-current animate-pop" />}
      </span>
    </button>
  );
}
