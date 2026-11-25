import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, type Radius2, type Tone2 } from '../../lib/common-props.ts';

// Key cap (FOUNDATION 2.0, D8). A key does not float, so it has no elevation shadow: its depth is the 1px bottom lip.
//   solid    neutral = ink (surface-inverse, text-inverse); a status tone = its solid fill with its on text
//   subtle   the soft face plus a 1px inside edge in the tone (neutral: border)
//   soft     neutral = surface-muted with tertiary text; a status tone = its wash with its text
//   outline  (default) the resting key. Neutral keeps the surface-muted face with a border hairline and a 1px bottom lip
//            in border. A status tone has no face: a 1px tone edge and lip, tone text.
//   ghost    text only
// size is the tag scale (20 / 24 / 28 / 32, xs default). radius is a token, sm by default; full is allowed because a key
// is one piece. The glyphs of a chord sit a little apart (owner 2026-10-27, B): the caption tracking step (0.06em) on
// every size. The status tones are literal class names so Tailwind sees them.
export const kbdVariants = cva('inline-flex items-center justify-center gap-2 font-ui font-medium tracking-[var(--cs-text-caption-tracking)] text-text-tertiary', {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      solid: 'bg-surface-inverse text-text-inverse',
      subtle: 'bg-surface-muted',
      soft: 'bg-surface-muted',
      outline: 'bg-surface-muted shadow-[inset_0_0_0_1px_var(--cs-color-border),inset_0_-1px_0_var(--cs-color-border)]',
      ghost: 'bg-transparent',
    },
    size: {
      xs: 'h-control-xs min-w-control-xs px-6 text-caption',
      sm: 'h-control-sm min-w-control-sm px-8 text-small',
      md: 'h-control-md min-w-control-md px-10 text-body',
      lg: 'h-control-lg min-w-control-lg px-12 text-body',
    },
    radius: radius2Class,
  },
  compoundVariants: [
    { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
    { variant: 'subtle', tone: 'neutral', className: 'text-text-tertiary inset-ring inset-ring-border' },
    { variant: 'subtle', tone: 'success', className: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge' },
    { variant: 'subtle', tone: 'warning', className: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge' },
    { variant: 'subtle', tone: 'danger', className: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge' },
    { variant: 'subtle', tone: 'info', className: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
    { variant: 'outline', tone: 'success', className: 'bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),inset_0_-1px_0_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'bg-transparent text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),inset_0_-1px_0_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),inset_0_-1px_0_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),inset_0_-1px_0_var(--cs-color-info-edge)]' },
    { variant: 'ghost', tone: 'success', className: 'text-success-text' },
    { variant: 'ghost', tone: 'warning', className: 'text-warning-text' },
    { variant: 'ghost', tone: 'danger', className: 'text-danger-text' },
    { variant: 'ghost', tone: 'info', className: 'text-info-text' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline', size: 'xs', radius: 'sm' },
});

export type KbdVariantProps = VariantProps<typeof kbdVariants>;
export type KbdSize = NonNullable<KbdVariantProps['size']>;

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva call, so the cva only sees 2.0 keys.

/** @deprecated 1.0 value, removed in phase 5. accent and agent have no 2.0 name: they read as neutral. */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5. 1.0 radius names without a 2.0 name, mapped to the nearest one. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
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
