import { cva } from 'class-variance-authority';
import {
  radiusClass,
  subtleEdgeClass,
  type Tone,
  type Variant,
  type Radius,
} from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

// Emphasis is ink, so neutral solid (surface-inverse, text-inverse) is the primary
// button. Hover and pressed are a translucent overlay (fill-hover, fill-pressed) over the face, never a separate colour:
// a filled face takes it as a background image on top of its colour, a transparent face takes it as its colour. Status
// tones are tone-solid / tone-on (solid), tone-wash + tone-text (soft), tone-wash + tone-text + tone edge (subtle), tone-edge + tone-text (outline), tone-text (ghost).
const OVERLAY_HOVER =
  'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';
const OVERLAY_PRESSED =
  'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';
const OVERLAY = `${OVERLAY_HOVER} ${OVERLAY_PRESSED}`;
const CLEAR = 'disabled:bg-transparent aria-disabled:bg-transparent';

type ButtonVariantAxes = {
  tone?: Tone;
  variant?: Variant;
  fieldHeight?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

export const buttonVariants: VariantFn<ButtonVariantAxes> = cva(
  [
    'relative inline-flex items-center justify-center whitespace-nowrap select-none',
    'font-ui transition-control press',
    'outline-none focus-visible:shadow-focus',
    // Disabled is a colour, not opacity: the tone drops out, and so does the subtle edge (an inset ring, which shadow-none leaves).
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:bg-none disabled:text-text-disabled disabled:shadow-none disabled:inset-ring-0',
    'aria-disabled:pointer-events-none aria-disabled:bg-surface-muted aria-disabled:bg-none aria-disabled:text-text-disabled aria-disabled:shadow-none aria-disabled:inset-ring-0',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      // Opt-in: the height of the Input of the same size name (field-xs 32, sm 36, md 40, lg 44; under data-density="desktop"
      // the fields take the control scale, so this changes nothing there) for a button beside a field.
      fieldHeight: { true: '', false: '' },
      size: {
        xs: 'h-control-sm gap-4 px-8 text-small font-medium rounded-sm [&_svg]:size-icon-sm',
        sm: 'h-control-md gap-6 px-10 text-body font-medium rounded-md [&_svg]:size-icon-md',
        md: 'h-control-lg gap-6 px-12 text-body font-medium rounded-md [&_svg]:size-icon-md',
        lg: 'h-control-xl gap-6 px-16 text-body font-medium rounded-md [&_svg]:size-icon-md',
      },
    },
    compoundVariants: [
      { fieldHeight: true, size: 'xs', className: 'h-field-xs' },
      { fieldHeight: true, size: 'sm', className: 'h-field-sm' },
      { fieldHeight: true, size: 'md', className: 'h-field-md' },
      { fieldHeight: true, size: 'lg', className: 'h-field-lg' },
      // solid: neutral = ink
      {
        variant: 'solid',
        tone: 'neutral',
        className: `bg-surface-inverse text-text-inverse ${OVERLAY}`,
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
      // subtle: the soft face (above) plus a 1px inside edge in the tone (neutral = border)
      {
        variant: 'subtle',
        tone: 'neutral',
        className: `bg-surface-muted text-text ${OVERLAY} ${subtleEdgeClass.neutral}`,
      },
      {
        variant: 'subtle',
        tone: 'success',
        className: `bg-success-wash text-success-text ${OVERLAY} ${subtleEdgeClass.success}`,
      },
      {
        variant: 'subtle',
        tone: 'warning',
        className: `bg-warning-wash text-warning-text ${OVERLAY} ${subtleEdgeClass.warning}`,
      },
      {
        variant: 'subtle',
        tone: 'danger',
        className: `bg-danger-wash text-danger-text ${OVERLAY} ${subtleEdgeClass.danger}`,
      },
      {
        variant: 'subtle',
        tone: 'info',
        className: `bg-info-wash text-info-text ${OVERLAY} ${subtleEdgeClass.info}`,
      },
      // outline: a 1px inside edge on the page face, the overlay on hover
      {
        variant: 'outline',
        tone: 'neutral',
        className: `bg-transparent text-text shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'outline',
        tone: 'success',
        className: `bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'outline',
        tone: 'warning',
        className: `bg-transparent text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'outline',
        tone: 'danger',
        className: `bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
      {
        variant: 'outline',
        tone: 'info',
        className: `bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] hover:bg-fill-hover active:bg-fill-pressed ${CLEAR}`,
      },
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

/** Radius token, applied after the button classes so an explicit value wins. No default: unset keeps the size radius. */
export const buttonFrameVariants: VariantFn<ButtonFrameVariantAxes> = cva('', {
  variants: {
    radius: radiusClass,
  },
});
