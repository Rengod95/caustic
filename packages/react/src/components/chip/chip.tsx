'use client';
import { Check, X } from '../../icons/index.ts';
import { DotOrb } from '../../effects/dot-orb.tsx';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { cn } from '../../lib/cn.ts';
import { radius2Class, type Radius2, type Tone2 } from '../../lib/common-props.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { categoryKey, type CategoryIndex, type CategoryKind } from '../kind-glyph/category.ts';
import {
  chipCategoryClass, chipCheckVariants, chipCountVariants, chipIconVariants, chipLabelVariants, chipRemoveVariants, chipVariants,
} from './chip.variants.ts';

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
  /** Status hue. Emphasis is ink, so neutral (default) carries no status. category takes one of the nine category hues, chosen with category, for a plugin kind or group; never for a status. */
  tone?: Tone2 | 'category' | ChipLegacyTone;
  /** The hue of tone category: 1 to 9 (1 green … 9 pink), or a kind: inject cobalt, hook yellow, drive purple, tool green, block neutral. Unset is blue. Ignored unless tone is category. */
  category?: CategoryIndex | CategoryKind;
  /** Corner radius. full (default) is the pill; any smaller radius is the token form (sm: removable references). */
  radius?: Radius2 | ChipLegacyRadius;
  /** @deprecated use radius: pill = full, rounded = sm */
  shape?: 'pill' | 'rounded';
  /** Height: xs 20px, sm 24px (default). */
  size?: ChipSize;
  /** Leading icon. */
  icon?: ReactNode;
  /** Leading status dot (in the text color). With live it is the live orb of a running item. */
  dot?: boolean;
  /** A token or file name: the label is in the mono face (the tag-scale size stays) and the leading icon dims like the token form. */
  mono?: boolean;
  /** A running item: the label shimmers, the root is aria-busy, and a dot becomes the live orb. */
  live?: boolean;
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
function toTone(tone: Tone2 | 'category' | ChipLegacyTone | undefined): Tone2 | 'category' {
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
  variant, appearance, tone, category, radius, shape, size, icon, dot = false, mono = false, live = false, count, pressed, defaultPressed,
  onPressedChange, onRemove, removeLabel = 'Remove', className, children, onClick, ...props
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
  // Category: the hue of the index or kind (blue when unset). block is the neutral kind, so it takes the neutral classes.
  const key = hue === 'category' ? categoryKey(category) : undefined;
  const hueClass = key !== undefined && key !== 'block' ? chipCategoryClass(emphasis, key) : '';
  const colour: Tone2 | 'category' = hue === 'category' && hueClass === '' ? 'neutral' : hue;

  const content = (
    <>
      {/* The on state is carried by aria-pressed and this check, never by the fill alone. */}
      {toggle && on ? <span data-slot="chip-check" aria-hidden className={chipCheckVariants({ size: sz })}><Check aria-hidden /></span> : null}
      {icon ? <span data-slot="chip-icon" aria-hidden className={chipIconVariants({ size: sz, token, mono })}>{icon}</span> : null}
      {dot ? (
        <span data-slot="chip-dot" aria-hidden className="inline-flex size-icon-xs shrink-0 items-center justify-center">
          {/* A running item moves: the live orb. Otherwise the still mark (D6). */}
          {live ? <DotOrb state="working" tone="current" kind="progress" size={12} /> : <DotOrb state="listening" tone="current" kind="mark" size={12} live={false} />}
        </span>
      ) : null}
      <span data-slot="chip-label" className={chipLabelVariants({ mono, live })}>{children}</span>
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
    'data-category': key,
    'data-radius': corner,
    'data-size': sz,
    'data-live': live || undefined,
    'aria-busy': live || undefined,
    className: cn(chipVariants({ variant: emphasis, tone: colour, size: sz, removable, token, interactive }), hueClass, radius2Class[corner], className),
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
