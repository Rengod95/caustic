import { cva, type VariantProps } from 'class-variance-authority';
import { gap2Class, radius2Class, type Radius2, type Tone2 } from '../../lib/common-props.ts';

// The field family (FOUNDATION D8 §5, 입력란 32 · 36 · 40 · 44): the look of Input, with the tags in a wrapping row.
// variant is the field face and tone its colour family. The tone sets two slots: --tone-edge (the outline edge and the
// subtle edge) and --tone-fill (the subtle and soft face).
//   outline (default)  surface face and a 1px edge (border; the tone's edge when toned)
//   subtle             the soft face and a 1px inside edge (border; the tone's edge when toned)
//   soft               the soft face (surface-muted; the tone's wash when toned), no edge
// Focus is a fill change (policy 5): outline turns bg-sunken, subtle and soft turn surface-raised, and focus-field is the one
// focus edge. Invalid is the danger edge, kept under focus with the focus ring added. Disabled is a colour, not opacity, and
// drops the tone. The tags are Chips (tag scale, sm) with their remove button.
export const tagInputVariants = cva(
  [
    'flex min-w-0 cursor-text flex-wrap items-center px-8 text-body text-text transition-control',
    'focus-within:shadow-focus-field',
    'data-[invalid]:not-data-[disabled]:[--tone-edge:var(--cs-color-danger-edge)]',
    'data-[invalid]:not-data-[disabled]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[disabled]:inset-ring-(color:--cs-color-border-subtle)',
    // Tags in a disabled field drop their colour with it (the chips are inert, not disabled), the remove glyph included.
    'data-[disabled]:[&_[data-slot=chip]]:text-text-disabled data-[disabled]:[&_[data-slot=chip]]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'data-[disabled]:[&_[data-slot=chip-remove]]:text-text-disabled',
  ],
  {
    variants: {
      tone: {
        neutral: '[--tone-edge:var(--cs-color-border)] [--tone-fill:var(--cs-color-surface-muted)]',
        success: '[--tone-edge:var(--cs-color-success-edge)] [--tone-fill:var(--cs-color-success-wash)]',
        warning: '[--tone-edge:var(--cs-color-warning-edge)] [--tone-fill:var(--cs-color-warning-wash)]',
        danger: '[--tone-edge:var(--cs-color-danger-edge)] [--tone-fill:var(--cs-color-danger-wash)]',
        info: '[--tone-edge:var(--cs-color-info-edge)] [--tone-fill:var(--cs-color-info-wash)]',
      },
      variant: {
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--tone-edge)] focus-within:bg-bg-sunken',
        subtle: 'bg-(--tone-fill) inset-ring inset-ring-(color:--tone-edge) focus-within:bg-surface-raised',
        soft: 'bg-(--tone-fill) focus-within:bg-surface-raised',
      },
      // The block padding of sm and md is a token (tag-input-pad-*), so the row fits the 36 / 40 field height.
      size: {
        xs: 'min-h-field-xs px-6 py-4 text-small font-medium',
        sm: 'min-h-field-sm py-tag-input-pad-sm',
        md: 'min-h-field-md py-tag-input-pad-md',
        lg: 'min-h-field-lg px-10 py-8 text-body font-medium',
      },
      radius: radius2Class,
      // Space between the tags (D8 gap axis). auto is the tag gap of 4.
      gap: { ...gap2Class, auto: 'gap-4' },
    },
    defaultVariants: { tone: 'neutral', variant: 'outline', size: 'md', radius: 'md', gap: 'auto' },
  },
);

export type TagInputVariantProps = VariantProps<typeof tagInputVariants>;

/** The field faces of the field family. */
export type TagInputVariant = 'outline' | 'subtle' | 'soft';

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva calls, so the cva only sees 2.0 keys.

/** @deprecated 1.0 value, removed in phase 5. accent and agent have no 2.0 colour and read as neutral. */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5. solid reads as outline and ghost as soft, as in Input. */
export type LegacyTagInputVariant = 'solid' | 'ghost';
/** @deprecated 1.0 radius names without a 2.0 name, mapped to the nearest 2.0 radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

export function toTagInputVariant(variant: TagInputVariant | LegacyTagInputVariant | undefined): TagInputVariant | undefined {
  if (variant === 'solid') return 'outline';
  if (variant === 'ghost') return 'soft';
  return variant;
}

export function toRadius2(radius: Radius2 | LegacyRadius | undefined): Radius2 | undefined {
  switch (radius) {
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
