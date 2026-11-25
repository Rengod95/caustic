import { cva, type VariantProps } from 'class-variance-authority';

// Common props (lib/common-props.ts): radius, shadow and size on the root (size steps the stack gap; the fields keep
// their own control size); tone and variant on the preview stage.
export const effectEditorVariants = cva('flex min-w-0 flex-col gap-14 font-ui', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: 'gap-16' },
  },
  defaultVariants: { radius: 'none', shadow: 'none', size: 'md' },
});

// soft (default) is today's bg.inset stage; a tone tints it (tint), solid takes the soft step, outline is an edge only.
export const effectEditorStageVariants = cva('relative grid h-effect-stage-h place-items-center rounded-md bg-bg-sunken', {
  variants: {
    clip: { true: 'overflow-hidden', false: '' },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    variant: { solid: '', soft: '', outline: '', ghost: '' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-fill-pressed' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-muted' },
    { variant: 'solid', tone: 'success', className: 'bg-success-wash' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'solid', tone: 'info', className: 'bg-info-wash' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted' },
    { variant: 'outline', tone: 'neutral', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'accent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'outline', tone: 'agent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'ghost', tone: 'neutral', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'accent', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'success', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'warning', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'danger', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'info', className: 'bg-transparent' },
    { variant: 'ghost', tone: 'agent', className: 'bg-transparent' },
  ],
  defaultVariants: { clip: false, tone: 'neutral', variant: 'soft' },
});

/** The sample object. The edited effect is runtime data (--fx, --blur); the hairline ring is a token. */
export const effectEditorCardVariants = cva(
  'relative h-64 w-pad-box rounded-toolbar shadow-[0_0_0_1px_var(--cs-color-border-subtle),var(--fx)]',
  {
    variants: {
      kind: {
        shadow: 'bg-surface',
        layer: 'bg-surface blur-(--blur)',
        backdrop: 'bg-surface backdrop-blur-(--blur)',
      },
    },
    defaultVariants: { kind: 'shadow' },
  },
);

/** The two-tone backdrop that a background blur is seen against: the checker pattern pair, not status hues. */
export const effectEditorBackdropVariants = cva('absolute inset-0 bg-surface');

export const effectEditorBackdropHalfVariants = cva('absolute inset-y-0 right-0 w-1/2 bg-surface-muted');

export const effectEditorFieldsVariants = cva('grid grid-cols-2 gap-6');

export const effectEditorBehindVariants = cva('flex items-center justify-between gap-8 text-small text-text');

export type EffectEditorVariantProps = VariantProps<typeof effectEditorVariants>;
