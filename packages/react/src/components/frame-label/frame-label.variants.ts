import { cva } from 'class-variance-authority';

/** Name and size of a frame, written above it. Artboard labels are canvas.label with a diamond (canvas.selection when selected); frame labels are quieter. */
export const frameLabelVariants = cva('pointer-events-none absolute top-(--rect-t) left-(--rect-l) flex items-center text-caption font-medium whitespace-nowrap transition-colors duration-quick ease-standard', {
  variants: {
    kind: {
      artboard: 'gap-6 text-text-tertiary',
      frame: 'gap-6 text-text-tertiary',
    },
    // Common props (lib/common-props.ts). Ghost is today's label: text only, no fill or edge. The other variants turn the
    // label into a tag (fill or edge, 4px inline padding) and its marker and size take the label colour.
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    // The type steps; md is the canvas label (ui-xs).
    size: { xs: 'text-caption font-semibold', sm: 'text-caption', md: '', lg: 'text-small font-medium' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse px-4 text-text-inverse *:text-current' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse px-4 text-text-inverse *:text-current' },
    { variant: 'solid', tone: 'success', className: 'bg-success-solid px-4 text-success-on *:text-current' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid px-4 text-warning-on *:text-current' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid px-4 text-danger-on *:text-current' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid px-4 text-info-on *:text-current' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse px-4 text-text-inverse *:text-current' },
    { variant: 'soft', tone: 'neutral', className: 'bg-fill-pressed px-4 text-text-secondary *:text-current' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted px-4 text-text *:text-current' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash px-4 text-success-text *:text-current' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash px-4 text-warning-text *:text-current' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash px-4 text-danger-text *:text-current' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash px-4 text-info-text *:text-current' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted px-4 text-text-secondary *:text-current' },
    { variant: 'outline', tone: 'neutral', className: 'px-4 text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)] *:text-current' },
    { variant: 'outline', tone: 'accent', className: 'px-4 text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)] *:text-current' },
    { variant: 'outline', tone: 'success', className: 'px-4 text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] *:text-current' },
    { variant: 'outline', tone: 'warning', className: 'px-4 text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] *:text-current' },
    { variant: 'outline', tone: 'danger', className: 'px-4 text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] *:text-current' },
    { variant: 'outline', tone: 'info', className: 'px-4 text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] *:text-current' },
    { variant: 'outline', tone: 'agent', className: 'px-4 text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)] *:text-current' },
    { variant: 'ghost', tone: 'accent', className: 'text-text *:text-current' },
    { variant: 'ghost', tone: 'success', className: 'text-success-text *:text-current' },
    { variant: 'ghost', tone: 'warning', className: 'text-warning-text *:text-current' },
    { variant: 'ghost', tone: 'danger', className: 'text-danger-text *:text-current' },
    { variant: 'ghost', tone: 'info', className: 'text-info-text *:text-current' },
    { variant: 'ghost', tone: 'agent', className: 'text-text-secondary *:text-current' },
  ],
  defaultVariants: { kind: 'artboard', tone: 'neutral', variant: 'ghost', radius: 'none', shadow: 'none', size: 'md' },
});

/** Padding of the label box by step (inline and block); unset keeps the own padding (none on ghost, 4px inline on a tag). Applied after the variant so it wins. */
export const frameLabelPaddingClass = {
  none: 'p-0', xs: 'px-4 py-2', sm: 'px-6 py-3', md: 'px-8 py-4', lg: 'px-12 py-6',
} as const;
export type FrameLabelPadding = keyof typeof frameLabelPaddingClass;

/** Marker: a 7px diamond (artboard) or a 12px frame icon (frame). The diamond is drawn by a rotated ring so the box stays 7px square. */
export const frameLabelMarkerVariants = cva('relative inline-flex shrink-0', {
  variants: {
    kind: {
      artboard: 'size-7 rounded-xs before:absolute before:inset-0 before:rotate-45 before:rounded-xs before:shadow-[inset_0_0_0_1.5px_currentColor]',
      frame: 'size-icon-xs text-text-tertiary [&_svg]:size-icon-xs',
    },
  },
  defaultVariants: { kind: 'artboard' },
});

/** The dimensions: mono and quiet on an artboard, the same type as the name on a frame. */
export const frameLabelSizeVariants = cva('', {
  variants: {
    kind: {
      artboard: 'shrink-0 font-mono text-code-sm text-text-tertiary',
      frame: 'shrink-0 text-text-tertiary',
    },
  },
  defaultVariants: { kind: 'artboard' },
});
