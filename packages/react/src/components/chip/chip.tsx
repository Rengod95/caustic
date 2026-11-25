'use client';
import { Check, X } from '../../icons/index.ts';
import { DotOrb } from '../../effects/dot-orb.tsx';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { radius2Class, type Radius2, type Tone2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { chipCheckVariants, chipCountVariants, chipIconVariants, chipRemoveVariants, chipVariants } from './chip.variants.ts';

/** The emphasis: solid, subtle, soft, outline and ghost are the common values; dashed (add-new) and surface (token form) are the chip's own. */
export type ChipVariant = 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost' | 'dashed' | 'surface';

/** Height: xs 20px, sm 24px. */
export type ChipSize = 'xs' | 'sm' | 'md' | 'lg';

/** @deprecated 1.0 value, removed in phase 5 */
export type ChipLegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5 */
export type ChipLegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';

export interface ChipProps extends Omit<ComponentProps<'button'>, 'children' | 'onToggle'> {
  /** Emphasis: soft (default), solid (ink), subtle (soft with a 1px tone edge), outline, ghost, dashed (add-new) or surface (token form). */
  variant?: ChipVariant;
  /** @deprecated use variant */
  appearance?: ChipVariant;
  /** Status hue. Emphasis is ink, so neutral (default) carries no status. */
  tone?: Tone2 | ChipLegacyTone;
  /** Corner radius. full (default) is the pill; any smaller radius is the token form (sm: removable references). */
  radius?: Radius2 | ChipLegacyRadius;
  /** @deprecated use radius: pill = full, rounded = sm */
  shape?: 'pill' | 'rounded';
  /** Height: xs 20px, sm 24px (default). */
  size?: ChipSize;
  /** Leading icon. */
  icon?: ReactNode;
  /** Leading status dot (in the text color). */
  dot?: boolean;
  /** Trailing count, inside the chip (a filter with a number). */
  count?: ReactNode;
  /** Controlled on state. Makes the chip a toggle button (aria-pressed). */
  pressed?: boolean;
  /** Uncontrolled initial on state. Also makes the chip a toggle. */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Shows the × button. Ignored on toggle chips (pressed/defaultPressed): a chip is a toggle or removable, never both. */
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** aria-label of the × button; the chip label is appended. */
  removeLabel?: string;
  children: ReactNode;
}

// Legacy values map to the nearest 2.0 value. Names that exist in both scales (tone none, radius xs/sm/md/lg/xl, size xs/sm)
// keep their 2.0 meaning, because the same string cannot carry both.
function toTone(tone: Tone2 | ChipLegacyTone | undefined): Tone2 {
  switch (tone) {
    case undefined:
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

function toRadius(radius: Radius2 | ChipLegacyRadius | undefined, shape: 'pill' | 'rounded' | undefined): Radius2 {
  switch (radius) {
    case undefined:
      return shape === 'rounded' ? 'sm' : 'full';
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
      return 'xl';
    default:
      return radius;
  }
}

function toSize(size: ChipSize | undefined): ChipSize {
  return size ?? 'sm';
}

/** The one chip: filter, quick option, toggle or removable reference. A button only when interactive. */
export function Chip({
  variant, appearance, tone, radius, shape, size, icon, dot = false, count, pressed, defaultPressed, onPressedChange, onRemove,
  removeLabel = 'Remove', className, children, onClick, ...props
}: ChipProps) {
  const toggle = pressed !== undefined || defaultPressed !== undefined;
  const [on, setOn] = useControllableState({ value: pressed, defaultValue: defaultPressed ?? false, onChange: onPressedChange });
  // A chip is a toggle OR removable, never both: a toggle chip ignores onRemove (a button cannot contain the × button).
  const removable = onRemove !== undefined && !toggle;
  const interactive = toggle || onClick !== undefined;
  const hue = toTone(tone);
  const corner = toRadius(radius, shape);
  // The token form is any corner below full (the removable reference). The pill is full.
  const token = corner !== 'full';
  const sz = toSize(size);
  const emphasis: ChipVariant = variant ?? appearance ?? (shape === 'rounded' ? 'surface' : 'soft');

  const content = (
    <>
      {/* The on state is carried by aria-pressed and this check, never by the fill alone. */}
      {toggle && on ? <span data-slot="chip-check" aria-hidden className={chipCheckVariants({ size: sz })}><Check aria-hidden /></span> : null}
      {icon ? <span data-slot="chip-icon" aria-hidden className={chipIconVariants({ size: sz, token })}>{icon}</span> : null}
      {dot ? <span data-slot="chip-dot" aria-hidden className="inline-flex size-icon-xs shrink-0 items-center justify-center"><DotOrb state="listening" tone="current" kind="mark" size={12} live={false} /></span> : null}
      <span data-slot="chip-label">{children}</span>
      {count !== undefined && count !== null ? <span data-slot="chip-count" className={chipCountVariants()}>{count}</span> : null}
      {removable ? (
        <button
          type="button"
          data-slot="chip-remove"
          aria-label={typeof children === 'string' ? `${removeLabel} ${children}` : removeLabel}
          className={chipRemoveVariants({ size: sz, token })}
          onClick={onRemove}
        >
          <X aria-hidden />
        </button>
      ) : null}
    </>
  );

  const common = {
    'data-variant': emphasis,
    'data-tone': hue,
    'data-radius': corner,
    'data-size': sz,
    className: cn(chipVariants({ variant: emphasis, tone: hue, size: sz, removable, token, interactive }), radius2Class[corner], className),
  };

  if (interactive) {
    return (
      <button
        type="button"
        data-slot="chip"
        {...common}
        aria-pressed={toggle ? on : undefined}
        onClick={(e: MouseEvent<HTMLButtonElement>) => { onClick?.(e); if (toggle) setOn(!on); }}
        {...props}
      >
        {content}
      </button>
    );
  }
  return (
    <span data-slot="chip" {...common} {...(props as ComponentProps<'span'>)} onClick={onClick as ComponentProps<'span'>['onClick']}>
      {content}
    </span>
  );
}
