'use client';
import { createContext, useContext, useEffect, useRef, type ComponentProps, type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { IconEmphasisProvider } from '../../icons/index.ts';
import {
  floatingBarBadgeVariants, floatingBarGroupVariants, floatingBarIconVariants, floatingBarItemVariants, floatingBarSeparatorVariants, floatingBarShortcutVariants, floatingBarVariants,
  toRadius2, toShadow2, toTone2, type FloatingBarSize, type LegacyRadius, type LegacyShadow, type LegacyTone,
} from './floating-bar.variants.ts';

const SizeContext = createContext<FloatingBarSize>('lg');
const OrientationContext = createContext<'horizontal' | 'vertical'>('horizontal');

const FOCUSABLE = 'button:not(:disabled)';

export interface FloatingBarProps extends Omit<ComponentProps<'div'>, 'aria-label'> {
  /** Accessible name of the toolbar. */
  label: string;
  /** Item size 34, 30, 28, 24 (lg, md, sm, xs); capsule padding 4 (2 at xs); icon 16, 14, 14, 12. */
  size?: FloatingBarSize | undefined;
  /** Status colour: a 1px edge (solid, outline), a wash (soft) or a wash with an edge (subtle). ghost has no surface, so tone does not apply. */
  tone?: Tone2 | LegacyTone | undefined;
  /** solid (default) = raised fill with the height shadow; subtle = soft face with a 1px inside edge; soft = soft face; outline = raised fill with a 1px edge; ghost = transparent, no shadow. */
  variant?: Variant2 | undefined;
  /** Corner radius of the capsule; the items keep their own corner. Default md, the 14px toolbar corner. */
  radius?: BlockRadius2 | LegacyRadius | undefined;
  /** Elevation of the capsule. Default md; a ghost capsule defaults to none. */
  shadow?: Shadow2 | LegacyShadow | undefined;
  /** Layout axis, arrow-key axis and aria-orientation. */
  orientation?: 'horizontal' | 'vertical' | undefined;
  children: ReactNode;
}

/** A capsule toolbar floating over the canvas. Compose with FloatingBarGroup, FloatingBarItem and FloatingBarSeparator. */
export function FloatingBar({ label, size = 'lg', orientation = 'horizontal', tone, variant, radius, shadow, className, children, onKeyDown, onFocus, ...props }: FloatingBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const stop = useRef<HTMLElement | null>(null);

  const sync = () => {
    const items = Array.from(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (!stop.current || !items.includes(stop.current)) stop.current = items[0] ?? null;
    items.forEach(i => i.setAttribute('tabindex', i === stop.current ? '0' : '-1'));
  };
  useEffect(sync);

  const handleFocus = (e: FocusEvent<HTMLDivElement>) => {
    onFocus?.(e);
    const t = e.target as HTMLElement;
    if (t.matches(FOCUSABLE)) { stop.current = t; sync(); }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const next = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
    const prev = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
    if (![next, prev, 'Home', 'End'].includes(e.key)) return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE));
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    e.preventDefault();
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (at + (e.key === next ? 1 : -1) + items.length) % items.length;
    items[to]?.focus();
  };

  // A ghost capsule sits flat: unless a shadow is given, the elevation drops with the variant.
  const elevation = toShadow2(shadow) ?? (variant === 'ghost' ? 'none' : undefined);

  return (
    <SizeContext.Provider value={size}>
      <OrientationContext.Provider value={orientation}>
      <div
        ref={ref}
        data-slot="floating-bar"
        data-size={size}
        role="toolbar"
        aria-label={label}
        aria-orientation={orientation}
        className={cn(floatingBarVariants({ size, orientation, tone: toTone2(tone), variant, radius: toRadius2(radius), shadow: elevation }), className)}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        {...props}
      >
        {children}
      </div>
      </OrientationContext.Provider>
    </SizeContext.Provider>
  );
}

export interface FloatingBarGroupProps extends ComponentProps<'span'> {}

/** A run of items. */
export function FloatingBarGroup({ className, ...props }: FloatingBarGroupProps) {
  const orientation = useContext(OrientationContext);
  return <span data-slot="floating-bar-group" role="group" className={cn(floatingBarGroupVariants({ orientation }), className)} {...props} />;
}

export interface FloatingBarItemProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** Icon (@caustic/react/icons). Drawn with emphasis "selected" (a bolder stroke) while the item is active or pressed. */
  icon?: ReactNode | undefined;
  /** One-letter shortcut hint. */
  shortcut?: string | undefined;
  /** The current tool: a location (fill-selected, primary text), not a selection. */
  active?: boolean | undefined;
  /** A toggle that is on (controlled). Inverts to ink. */
  pressed?: boolean | undefined;
  defaultPressed?: boolean | undefined;
  onPressedChange?: ((pressed: boolean) => void) | undefined;
  /** @deprecated 1.0 value, removed in phase 5. No visual effect: the agent tool has no rim or colour in 2.0. */
  agent?: boolean | undefined;
  /** Small count on the item's top end corner (pending requests). Decorative: put the number in aria-label as well. */
  badge?: ReactNode | undefined;
  disabled?: boolean | undefined;
}

/** One tool or toggle. aria-label is required by the toolbar contract. */
export function FloatingBarItem({
  icon, shortcut, active, pressed, defaultPressed, onPressedChange, agent: _agent, badge, disabled = false, className, onClick, ...props
}: FloatingBarItemProps) {
  const size = useContext(SizeContext);
  const toggle = pressed !== undefined || defaultPressed !== undefined;
  const [on, setOn] = useControllableState({ value: pressed, defaultValue: defaultPressed ?? false, onChange: onPressedChange });
  const marked = active !== undefined ? active : toggle ? on : undefined;
  return (
    <button
      type="button"
      data-slot="floating-bar-item"
      data-active={active ? true : undefined}
      data-pressed={toggle && on ? true : undefined}
      aria-pressed={marked}
      disabled={disabled}
      className={cn(floatingBarItemVariants({ size }), className)}
      onClick={(e: MouseEvent<HTMLButtonElement>) => { onClick?.(e); if (toggle) setOn(!on); }}
      {...props}
    >
      {icon != null && <span data-slot="floating-bar-icon" aria-hidden className={floatingBarIconVariants({ size })}><IconEmphasisProvider value={marked ? 'selected' : undefined}>{icon}</IconEmphasisProvider></span>}
      {shortcut != null && <span data-slot="floating-bar-shortcut" aria-hidden className={floatingBarShortcutVariants({ disabled })}>{shortcut}</span>}
      {badge != null && <span data-slot="floating-bar-badge" aria-hidden className={floatingBarBadgeVariants()}>{badge}</span>}
    </button>
  );
}

export interface FloatingBarSeparatorProps extends ComponentProps<'span'> {}

/** The hairline divider, perpendicular to the bar. */
export function FloatingBarSeparator({ className, ...props }: FloatingBarSeparatorProps) {
  const orientation = useContext(OrientationContext);
  return <span data-slot="floating-bar-separator" role="separator" aria-orientation={orientation === 'vertical' ? 'horizontal' : 'vertical'} className={cn(floatingBarSeparatorVariants({ orientation }), className)} {...props} />;
}
