import { cva, type VariantProps } from 'class-variance-authority';

// Common props (lib/common-props.ts): radius, shadow and size on the root (size steps the stack gap; the graph, chips
// and field keep their own size); tone and variant on the preview ball, the one filled mark of the part.
// The root is the curve width (size-curve-w, at most its column), so the graph, the chips, the stage and the footer share
// one width and a longer cubic-bezier() text can no longer widen the part and shift the centred graph (owner 2026-10-27).
export const easingCurveVariants = cva('grid w-curve-w max-w-full min-w-0 gap-14 font-ui', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: 'gap-16' },
  },
  defaultVariants: { radius: 'none', shadow: 'none', size: 'md' },
});

export const easingCurveGraphVariants = cva('relative aspect-square w-full touch-none rounded-md bg-bg-sunken');

export const easingCurveSvgVariants = cva('absolute inset-0 size-full overflow-visible');

// SVG strokes take their color from currentColor: the token is the element's text color.
export const easingCurveGridLineVariants = cva('stroke-current text-border-subtle');
export const easingCurveDiagonalVariants = cva('stroke-current text-border');
export const easingCurveHandleLineVariants = cva('stroke-current text-text-tertiary');
export const easingCurvePathVariants = cva('fill-none stroke-current text-text');
export const easingCurveEndpointVariants = cva('fill-current text-text');

// The handles are ink like the curve and the ball (owner 2026-10-27, proposal A): accent reads as a selection elsewhere.
export const easingCurveHandleVariants = cva(
  'cursor-grab fill-control-thumb stroke-surface-inverse outline-none focus-visible:stroke-focus-ring focus-visible:shadow-focus active:cursor-grabbing aria-disabled:cursor-default',
);

// The row wraps and never clips: chips keep their natural width and a long label takes another row (K2e).
export const easingCurvePresetsVariants = cva('flex min-w-0 flex-wrap gap-6 [&>*]:shrink-0');

export const easingCurveStageVariants = cva('relative h-motion-stage-h overflow-hidden rounded-md bg-bg-sunken');

/** The ball's path (owner 2026-10-27, proposal B): a 1px border.subtle line through the middle of the stage, from the
 *  ball's start to its end, so the start and end of the motion read. */
export const easingCurveTrackVariants = cva('pointer-events-none absolute inset-x-12 top-1/2 h-px -translate-y-1/2 bg-border-subtle');

/** The ball travels with the edited curve and duration (runtime variables --p, --s, --o, --ease, --dur). */
// solid (default) is today's ink ball with elevation 2; a tone takes its solid fill.
export const easingCurveBallVariants = cva(
  [
    'absolute top-14 size-28 rounded-sm bg-surface-inverse shadow-2',
    'left-[calc(var(--spacing) * 12+(100%-var(--spacing) * 52)*var(--p))] scale-(--s) opacity-(--o)',
    'transition-[left,scale,opacity] [transition-duration:var(--dur)] [transition-timing-function:var(--ease)]',
  ],
  {
    variants: {
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      variant: { solid: '', soft: '', outline: '', ghost: '' },
    },
    compoundVariants: [
      { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse' },
      { variant: 'solid', tone: 'success', className: 'bg-success-solid' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid' },
      { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse' },
      { variant: 'soft', tone: 'neutral', className: 'bg-fill-pressed' },
      { variant: 'soft', tone: 'accent', className: 'bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
      { variant: 'soft', tone: 'agent', className: 'bg-surface-muted' },
      { variant: 'outline', tone: 'neutral', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-text-tertiary)]' },
      { variant: 'outline', tone: 'accent', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-text)]' },
      { variant: 'outline', tone: 'success', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-success)]' },
      { variant: 'outline', tone: 'warning', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-warning)]' },
      { variant: 'outline', tone: 'danger', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-danger)]' },
      { variant: 'outline', tone: 'info', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-info)]' },
      { variant: 'outline', tone: 'agent', className: 'bg-surface shadow-[inset_0_0_0_1.5px_var(--cs-color-text-tertiary)]' },
      { variant: 'ghost', tone: 'neutral', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'ghost', tone: 'accent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'ghost', tone: 'success', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'ghost', tone: 'warning', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'ghost', tone: 'danger', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'ghost', tone: 'info', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { variant: 'ghost', tone: 'agent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'solid' },
  },
);

export const easingCurveFooterVariants = cva('flex min-w-0 items-center justify-between gap-8');

export type EasingCurveVariantProps = VariantProps<typeof easingCurveVariants>;
