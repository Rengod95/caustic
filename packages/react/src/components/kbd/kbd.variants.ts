import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass, type Tone, type Variant, type Radius } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

type KbdVariantAxes = {
  tone?: Tone;
  variant?: Variant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  radius?: Radius;
};

// Key cap. A key does not float, so it has no elevation shadow: its depth is the 1px bottom lip.
//   solid    neutral = ink (surface-inverse, text-inverse); a status tone = its solid fill with its on text
//   subtle   the soft face plus a 1px inside edge in the tone (neutral: border)
//   soft     neutral = surface-muted with tertiary text; a status tone = its wash with its text
//   outline  (default) the resting key. Neutral keeps the surface-muted face with a border hairline and a 1px bottom lip
//            in border. A status tone has no face: a 1px tone edge and lip, tone text.
//   ghost    text only
// size is the tag scale (20 / 24 / 28 / 32, xs default); the text steps 11 / 12 / 13 / 15 and an svg icon is the same
// px as the text (11 / 12 / 13 / 15), so an icon is about the cap height of the letters beside it and never larger. radius is a token, sm by default; full is allowed because a key
// is one piece. The glyphs of a chord sit a little apart: the caption tracking step (0.06em) on
// every size. The status tones are literal class names so Tailwind sees them.
export const kbdVariants: VariantFn<KbdVariantAxes> = cva(
  'inline-flex items-center justify-center gap-2 font-ui font-medium tracking-[var(--cs-text-caption-tracking)] text-text-tertiary [&_svg]:shrink-0',
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        solid: 'bg-surface-inverse text-text-inverse',
        subtle: 'bg-surface-muted',
        soft: 'bg-surface-muted',
        outline:
          'bg-surface-muted shadow-[inset_0_0_0_1px_var(--cs-color-border),inset_0_-1px_0_var(--cs-color-border)]',
        ghost: 'bg-transparent',
      },
      size: {
        xs: 'h-control-xs min-w-control-xs px-6 text-caption [&_svg]:size-kbd-icon-xs',
        sm: 'h-control-sm min-w-control-sm px-8 text-small [&_svg]:size-12',
        md: 'h-control-md min-w-control-md px-10 text-body [&_svg]:size-kbd-icon-md',
        lg: 'h-control-lg min-w-control-lg px-12 text-prose [&_svg]:size-kbd-icon-lg',
      },
      radius: radiusClass,
    },
    compoundVariants: [
      { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
      {
        variant: 'subtle',
        tone: 'neutral',
        className: 'text-text-tertiary inset-ring inset-ring-border',
      },
      {
        variant: 'subtle',
        tone: 'success',
        className: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge',
      },
      {
        variant: 'subtle',
        tone: 'warning',
        className: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge',
      },
      {
        variant: 'subtle',
        tone: 'danger',
        className: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge',
      },
      {
        variant: 'subtle',
        tone: 'info',
        className: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge',
      },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
      {
        variant: 'outline',
        tone: 'success',
        className:
          'bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),inset_0_-1px_0_var(--cs-color-success-edge)]',
      },
      {
        variant: 'outline',
        tone: 'warning',
        className:
          'bg-transparent text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),inset_0_-1px_0_var(--cs-color-warning-edge)]',
      },
      {
        variant: 'outline',
        tone: 'danger',
        className:
          'bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),inset_0_-1px_0_var(--cs-color-danger-edge)]',
      },
      {
        variant: 'outline',
        tone: 'info',
        className:
          'bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),inset_0_-1px_0_var(--cs-color-info-edge)]',
      },
      { variant: 'ghost', tone: 'success', className: 'text-success-text' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-text' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-text' },
      { variant: 'ghost', tone: 'info', className: 'text-info-text' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'outline', size: 'xs', radius: 'sm' },
  },
);

type KbdVariantProps = VariantProps<typeof kbdVariants>;
export type KbdSize = NonNullable<KbdVariantProps['size']>;
