import { cva, type VariantProps } from 'class-variance-authority';

// LoadingIndicator: busy work with no known amount. A different behaviour from Progress, so a different component.
// bar = a horizontal track with a 35% fill sliding through it; ring = a centred DotOrb (connecting, live) with no track.
// tone colours the fill (bar) or the orb (ring); neutral is the ink. Bar height 2 · 4 · 6 · 8 px; ring 12 · 14 · 20 · 28 px.
export const loadingIndicatorVariants = cva('relative overflow-hidden', {
  variants: {
    layout: { bar: 'block w-full rounded-sm bg-fill-pressed', ring: 'inline-grid shrink-0 place-items-center rounded-full' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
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
    { layout: 'ring', tone: 'success', className: 'text-success-solid' },
    { layout: 'ring', tone: 'warning', className: 'text-warning-solid' },
    { layout: 'ring', tone: 'danger', className: 'text-danger-solid' },
    { layout: 'ring', tone: 'info', className: 'text-info-solid' },
  ],
  defaultVariants: { layout: 'bar', tone: 'neutral', size: 'md' },
});

/** The sliding fill of the bar. */
export const loadingIndicatorFill = cva('block h-full w-[35%] animate-indeterminate rounded-[inherit]', {
  variants: {
    tone: { neutral: 'bg-surface-inverse', success: 'bg-success-solid', warning: 'bg-warning-solid', danger: 'bg-danger-solid', info: 'bg-info-solid' },
  },
  defaultVariants: { tone: 'neutral' },
});

export type LoadingIndicatorVariantProps = VariantProps<typeof loadingIndicatorVariants>;
