import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type Tone, type Variant } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

type ProgressVariantAxes = {
  layout?: 'bar' | 'ring';
  tone?: Tone;
  variant?: Variant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

// Progress on foundation 2.0 (FOUNDATION colour and elevation, D8): a known amount only (busy work with no amount is LoadingIndicator; the former
// Meter is kind="meter"). layout is the inner shape: bar (horizontal track) or ring. tone is the status colour of the fill; neutral is the ink (surface-inverse), so ordinary progress is ink and
// only finished, at-risk and failed work takes a status colour. variant is the track: solid = fill-pressed with a 1px
// border-subtle edge on a bar (shadow-edge, the resting depth cue); subtle = the soft track plus a 1px inside edge in the tone (border for neutral); soft = the tone wash (surface-muted for neutral);
// outline = the tone edge on a bar, or the tone edge as the ring track, no fill; ghost = no track. The fill keeps the
// tone's solid. No radius or shadow axis: D8 gives those only to cards, chips, buttons and floating panels. A bar is
// radius sm and a ring is full. Ring sizes step the ring and its stroke (xs 12, sm 14, md 20, lg 28).
export const progressVariants: VariantFn<ProgressVariantAxes> = cva('relative overflow-hidden', {
  variants: {
    layout: { bar: 'block w-full rounded-sm', ring: 'inline-block shrink-0 rounded-full' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { layout: 'bar', size: 'xs', className: 'h-2' },
    { layout: 'bar', size: 'sm', className: 'h-4' },
    { layout: 'bar', size: 'md', className: 'h-progress-h' },
    { layout: 'bar', size: 'lg', className: 'h-8' },
    { layout: 'ring', size: 'xs', className: 'size-icon-xs' },
    { layout: 'ring', size: 'sm', className: 'size-icon-sm' },
    { layout: 'ring', size: 'md', className: 'size-icon-lg' },
    { layout: 'ring', size: 'lg', className: 'size-spinner-lg' },
    { layout: 'bar', variant: 'solid', className: 'bg-fill-pressed shadow-edge' },
    { layout: 'bar', variant: ['outline', 'ghost'], className: 'bg-transparent' },
    { layout: 'bar', variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { layout: 'bar', variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { layout: 'bar', variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { layout: 'bar', variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { layout: 'bar', variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    {
      layout: 'bar',
      variant: 'subtle',
      tone: 'neutral',
      className: `bg-surface-muted ${subtleEdgeClass.neutral}`,
    },
    {
      layout: 'bar',
      variant: 'subtle',
      tone: 'success',
      className: `bg-success-wash ${subtleEdgeClass.success}`,
    },
    {
      layout: 'bar',
      variant: 'subtle',
      tone: 'warning',
      className: `bg-warning-wash ${subtleEdgeClass.warning}`,
    },
    {
      layout: 'bar',
      variant: 'subtle',
      tone: 'danger',
      className: `bg-danger-wash ${subtleEdgeClass.danger}`,
    },
    {
      layout: 'bar',
      variant: 'subtle',
      tone: 'info',
      className: `bg-info-wash ${subtleEdgeClass.info}`,
    },
    {
      layout: 'bar',
      variant: 'outline',
      tone: 'neutral',
      className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
    },
    {
      layout: 'bar',
      variant: 'outline',
      tone: 'success',
      className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]',
    },
    {
      layout: 'bar',
      variant: 'outline',
      tone: 'warning',
      className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
    },
    {
      layout: 'bar',
      variant: 'outline',
      tone: 'danger',
      className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
    },
    {
      layout: 'bar',
      variant: 'outline',
      tone: 'info',
      className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]',
    },
  ],
  defaultVariants: { layout: 'bar', tone: 'neutral', variant: 'solid', size: 'md' },
});

type ProgressIndicatorVariantAxes = { tone?: Tone };

// --cs-progress is the value (a registered <percentage>, so the ring can transition it; see progressRingIndicator).
export const progressIndicator: VariantFn<ProgressIndicatorVariantAxes> = cva(
  'block h-full w-(--cs-progress) rounded-[inherit] transition-[width] duration-base ease-standard',
  {
    variants: {
      tone: {
        neutral: 'bg-surface-inverse',
        success: 'bg-success-solid',
        warning: 'bg-warning-solid',
        danger: 'bg-danger-solid',
        info: 'bg-info-solid',
      },
    },
  },
);

type ProgressRingTrackVariantAxes = {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: Tone;
  variant?: Variant;
};

// Ring track: solid = fill-pressed; soft = the tone wash; outline = the tone edge; ghost = no track (the arc alone).
// Stroke: xs / sm 1.5px, md / lg 2px (the former Spinner's hairlines).
export const progressRingTrack: VariantFn<ProgressRingTrackVariantAxes> = cva(
  'absolute inset-0 rounded-[inherit] border-solid',
  {
    variants: {
      size: { xs: 'border-[1.5px]', sm: 'border-[1.5px]', md: 'border-2', lg: 'border-2' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        solid: 'border-fill-pressed',
        subtle: '',
        soft: '',
        outline: '',
        ghost: 'border-transparent',
      },
    },
    compoundVariants: [
      { variant: 'soft', tone: 'neutral', className: 'border-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'border-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'border-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'border-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'border-info-wash' },
      {
        variant: 'subtle',
        tone: 'neutral',
        className: `border-surface-muted ${subtleEdgeClass.neutral}`,
      },
      {
        variant: 'subtle',
        tone: 'success',
        className: `border-success-wash ${subtleEdgeClass.success}`,
      },
      {
        variant: 'subtle',
        tone: 'warning',
        className: `border-warning-wash ${subtleEdgeClass.warning}`,
      },
      {
        variant: 'subtle',
        tone: 'danger',
        className: `border-danger-wash ${subtleEdgeClass.danger}`,
      },
      { variant: 'subtle', tone: 'info', className: `border-info-wash ${subtleEdgeClass.info}` },
      { variant: 'outline', tone: 'neutral', className: 'border-border' },
      { variant: 'outline', tone: 'success', className: 'border-success-edge' },
      { variant: 'outline', tone: 'warning', className: 'border-warning-edge' },
      { variant: 'outline', tone: 'danger', className: 'border-danger-edge' },
      { variant: 'outline', tone: 'info', className: 'border-info-edge' },
    ],
  },
);

type ProgressRingIndicatorVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg'; tone?: Tone };

// Ring arc: neutral = the ink (surface-inverse), a hue = its status solid. The whole ring is masked clockwise from 12 o'clock to the
// value (the mask only reads alpha; the colour var is any opaque token). The value is the registered --cs-progress, so a change
// sweeps the arc (duration-base) instead of jumping.
export const progressRingIndicator: VariantFn<ProgressRingIndicatorVariantAxes> = cva(
  'absolute inset-0 rounded-[inherit] border-solid [mask-image:conic-gradient(var(--cs-color-surface-inverse)_var(--cs-progress),transparent_0)] transition-[--cs-progress] duration-base ease-standard',
  {
    variants: {
      size: { xs: 'border-[1.5px]', sm: 'border-[1.5px]', md: 'border-2', lg: 'border-2' },
      tone: {
        neutral: 'border-surface-inverse',
        success: 'border-success-solid',
        warning: 'border-warning-solid',
        danger: 'border-danger-solid',
        info: 'border-info-solid',
      },
    },
  },
);
