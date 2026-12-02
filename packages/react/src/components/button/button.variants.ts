import { cva } from 'class-variance-authority';
import { radiusClass, type Tone, type Radius } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

/** Button emphasis tiers: solid (primary pill), soft (secondary matte fill), ghost (quiet action). */
export type ButtonVariant = 'solid' | 'soft' | 'ghost';

// Emphasis is ink, so neutral solid (surface-inverse, text-inverse) is the primary
// button. Hover and pressed are a translucent overlay (fill-hover, fill-pressed) over the face, never a separate colour:
// a filled face takes it as a background image on top of its colour, a transparent face takes it as its colour. Status
// tones are tone-solid / tone-on (solid), tone-wash + tone-text (soft), tone-text (ghost).
const OVERLAY_HOVER =
  'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';
const OVERLAY_PRESSED =
  'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';
const OVERLAY = `${OVERLAY_HOVER} ${OVERLAY_PRESSED}`;
const CLEAR = 'disabled:bg-transparent aria-disabled:bg-transparent';

type ButtonVariantAxes = {
  tone?: Tone;
  variant?: ButtonVariant;
  fieldHeight?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

export const buttonVariants: VariantFn<ButtonVariantAxes> = cva(
  [
    'relative inline-flex items-center justify-center whitespace-nowrap select-none rounded-full',
    'font-ui transition-control press',
    'outline-none focus-visible:shadow-focus',
    // Disabled is a colour, not opacity: the tone drops out.
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:bg-none disabled:text-text-disabled disabled:shadow-none disabled:inset-ring-0',
    'aria-disabled:pointer-events-none aria-disabled:bg-surface-muted aria-disabled:bg-none aria-disabled:text-text-disabled aria-disabled:shadow-none aria-disabled:inset-ring-0',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: '', soft: '', ghost: '' },
      // Kept for compatibility; default heights already match the Input field scale (xs 28, sm 32, md 36, lg 40).
      fieldHeight: { true: '', false: '' },
      size: {
        xs: 'h-field-xs gap-4 px-12 text-small font-medium [&_svg]:size-icon-sm',
        sm: 'h-field-sm gap-8 px-16 text-body font-medium [&_svg]:size-icon-md',
        md: 'h-field-md gap-8 px-16 text-body font-medium [&_svg]:size-icon-md',
        lg: 'h-field-lg gap-8 px-24 text-prose font-medium [&_svg]:size-icon-lg',
      },
    },
    compoundVariants: [
      // solid: neutral = ink with crisp opacity settle on hover
      {
        variant: 'solid',
        tone: 'neutral',
        className: 'bg-surface-inverse text-text-inverse hover:opacity-85 active:opacity-80',
      },
      {
        variant: 'solid',
        tone: 'success',
        className: `bg-success-solid text-success-on ${OVERLAY}`,
      },
      {
        variant: 'solid',
        tone: 'warning',
        className: `bg-warning-solid text-warning-on ${OVERLAY}`,
      },
      { variant: 'solid', tone: 'danger', className: `bg-danger-solid text-danger-on ${OVERLAY}` },
      { variant: 'solid', tone: 'info', className: `bg-info-solid text-info-on ${OVERLAY}` },
      // soft: the wash (neutral = surface-muted)
      { variant: 'soft', tone: 'neutral', className: `bg-surface-muted text-text ${OVERLAY}` },
      {
        variant: 'soft',
        tone: 'success',
        className: `bg-success-wash text-success-text ${OVERLAY}`,
      },
      {
        variant: 'soft',
        tone: 'warning',
        className: `bg-warning-wash text-warning-text ${OVERLAY}`,
      },
      { variant: 'soft', tone: 'danger', className: `bg-danger-wash text-danger-text ${OVERLAY}` },
      { variant: 'soft', tone: 'info', className: `bg-info-wash text-info-text ${OVERLAY}` },
      // ghost: no face until hover
      {
        variant: 'ghost',
        tone: 'neutral',
        className: `bg-transparent text-text-secondary hover:bg-fill-hover hover:text-text active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'ghost',
        tone: 'success',
        className: `bg-transparent text-success-text hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'ghost',
        tone: 'warning',
        className: `bg-transparent text-warning-text hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'ghost',
        tone: 'danger',
        className: `bg-transparent text-danger-text hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'ghost',
        tone: 'info',
        className: `bg-transparent text-info-text hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
    ],
    defaultVariants: { tone: 'neutral', variant: 'solid', size: 'md', fieldHeight: false },
  },
);

type ButtonFrameVariantAxes = { radius?: Radius };

/** Radius token, applied after the button classes so an explicit value wins. Defaults to full (pill). */
export const buttonFrameVariants: VariantFn<ButtonFrameVariantAxes> = cva('', {
  variants: {
    radius: radiusClass,
  },
  defaultVariants: { radius: 'full' },
});
