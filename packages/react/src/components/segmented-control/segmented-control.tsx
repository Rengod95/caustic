'use client';
import * as R from '@radix-ui/react-radio-group';
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { useIndicator } from '../../hooks/use-indicator.ts';
import type { Radius2, Size2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { segmentedControlVariants, segmentedItemVariants, segmentedThumbVariants } from './segmented-control.variants.ts';

type Orientation = 'horizontal' | 'vertical';
/** The segment has no xl step. */
type SegmentSize = Exclude<Size2, 'xl'>;

interface Ctx { variant: Variant2;tone: Tone2 | undefined; radius: Radius2 | undefined; size: SegmentSize; orientation: Orientation }
const SegCtx = createContext<Ctx>({ variant: 'solid', tone: 'neutral', radius: undefined, size: 'md', orientation: 'horizontal' });

/** The snappy duration in ms (--cs-duration-snappy, read from the stylesheet; 210 when none defines it). */
function snappyMs(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--cs-duration-snappy').trim();
  const value = Number.parseFloat(raw);
  return Number.isFinite(value) ? (raw.endsWith('ms') ? value : raw.endsWith('s') ? value * 1000 : value) : 210;
}

export interface SegmentedControlProps extends Omit<ComponentProps<typeof R.Root>, 'value' | 'defaultValue' | 'onValueChange' | 'orientation' | 'dir'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Colour of the checked segment. neutral is ink; a status tone takes its wash and text colour. */
  tone?: Tone2;
  /** Track and selection treatment. */
  variant?: Variant2;
  /** Track radius. md is the default; full is the pill track. */
  radius?: Radius2;
  /** Track fill: sunken (default, the bg-sunken track) or overlay (a translucent track for a control on the app background or a grey panel, where sunken disappears). Solid, subtle and soft only. */
  track?: 'sunken' | 'overlay';
  size?: SegmentSize;
  orientation?: Orientation;
  disabled?: boolean;
}

/** A radio group drawn as a segmented track. Compose with SegmentedControlItem. */
export function SegmentedControl({
  value, defaultValue = '', onValueChange, onKeyDown, size = 'md', variant = 'solid', tone = 'neutral', radius,
  track = 'sunken', orientation = 'horizontal', disabled = false, className, children, ...props
}: SegmentedControlProps) {
  const [current, setCurrent] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const ref = useRef<HTMLDivElement>(null);
  // The checked segment's box. The thumb is drawn there once measured; null until then, so nothing slides in on mount.
  const box = useIndicator(ref, '[role="radio"]', '[role="radio"][data-state="checked"]', current);
  // A pointer press flags the next selection as a pointer move, which slides the thumb (data-moving on the track). A
  // keyboard press clears the flag, so keyboard selections stay as they are.
  const pointer = useRef(false);
  const [moves, setMoves] = useState(0);
  useLayoutEffect(() => {
    if (!pointer.current) return;
    pointer.current = false;
    setMoves(n => n + 1);
  }, [current]);
  // Each pointer move re-arms the guard: the thumb is done after its translate transition, or after snappy + 50 ms.
  useEffect(() => {
    if (!moves) return;
    const timer = window.setTimeout(() => setMoves(0), snappyMs() + 50);
    return () => window.clearTimeout(timer);
  }, [moves]);
  // Arrow keys and Home/End select synchronously, so the selection never lags behind roving focus.
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (disabled) return;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step && e.key !== 'Home' && e.key !== 'End') return;
    const items = [...(ref.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)') ?? [])];
    if (!items.length) return;
    const i = items.findIndex(el => el === document.activeElement);
    const next = e.key === 'Home' ? items[0] : e.key === 'End' ? items[items.length - 1] : items[(i + (step ?? 0) + items.length) % items.length];
    e.preventDefault();
    next?.focus();
    if (next?.dataset.value !== undefined) setCurrent(next.dataset.value);
  };
  return (
    <SegCtx.Provider value={{ variant, tone, radius, size, orientation }}>
      <R.Root
        ref={ref} onKeyDown={handleKeyDown}
        onPointerDownCapture={() => { pointer.current = true; }} onKeyDownCapture={() => { pointer.current = false; }}
        data-slot="segmented-control" data-size={size} data-variant={variant} data-tone={tone}
        data-moving={moves ? '' : undefined}
        value={current} onValueChange={setCurrent} orientation={orientation} disabled={disabled}
        className={cn(segmentedControlVariants({ variant, tone, size, orientation, radius: radius ?? null, track }), 'relative group/seg', className)}
        {...props}
      >
        {box && (
          <span
            aria-hidden
            onTransitionEnd={e => { if (e.target === e.currentTarget && e.propertyName === 'translate') setMoves(0); }}
            className={segmentedThumbVariants({ variant, tone })}
            style={{ '--thumb-x': `${box.x}px`, '--thumb-y': `${box.y}px`, '--thumb-w': `${box.w}px`, '--thumb-h': `${box.h}px`, '--thumb-r': box.r } as CSSProperties}
          />
        )}
        {children}
      </R.Root>
    </SegCtx.Provider>
  );
}

export interface SegmentedControlItemProps extends Omit<ComponentProps<typeof R.Item>, 'children'> {
  /** Leading icon (@caustic/react/icons). */
  icon?: ReactNode;
  /** Trailing count, pushed to the end of a vertical item. */
  count?: ReactNode;
  children?: ReactNode;
}

export function SegmentedControlItem({ icon, count, className, children, ...props }: SegmentedControlItemProps) {
  const ctx = useContext(SegCtx);
  // An icon-only segment (an icon and no children) takes the compact inline padding.
  const compact = icon != null && children == null;
  return (
    <R.Item
      data-slot="segmented-control-item" data-value={props.value}
      className={cn(segmentedItemVariants({ variant: ctx.variant, tone: ctx.tone, size: ctx.size, orientation: ctx.orientation, radius: ctx.radius ?? null }), compact && 'px-8', className)}
      {...props}
    >
      {icon != null && <span data-slot="segmented-control-icon" aria-hidden className={cn('inline-grid place-items-center', ctx.orientation === 'vertical' ? 'size-icon-sm' : 'size-icon-md')}>{icon}</span>}
      {children}
      {count != null && <span data-slot="segmented-control-count" className="ml-auto text-caption font-normal text-text-tertiary">{count}</span>}
    </R.Item>
  );
}
