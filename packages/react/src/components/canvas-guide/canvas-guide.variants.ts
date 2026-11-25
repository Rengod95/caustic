import { cva } from 'class-variance-authority';

/**
 * Alignment aids: smart guide and measurement are the canvas guide magenta (canvas.guide), a user-placed guide is info blue (canvas.guide-user).
 * Position comes from the rect custom properties (--rect-*); the snap mark is centered on its point.
 * Common props (lib/common-props.ts); each axis' default is the own look and adds no class:
 *   tone / variant  the line colour: solid neutral = the kind's own colour; solid in a tone = its solid, soft = its
 *                   border-strong, outline = its border; ghost hides the line (a measure keeps its label).
 *   radius / shadow the line box (full: round line ends, owner B; flat). size: the stroke, 1px up to md, 2px at lg.
 */
export const canvasGuideVariants = cva('pointer-events-none absolute top-(--rect-t) right-(--rect-r) bottom-(--rect-b) left-(--rect-l) z-10 rounded-full', {
  variants: {
    kind: {
      smart: 'bg-category-pink',
      user: 'bg-info',
      measure: 'flex items-center justify-center bg-category-pink before:absolute before:bg-category-pink after:absolute after:bg-category-pink',
      snap: 'size-7 -translate-x-1/2 -translate-y-1/2 before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-9 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-45 before:bg-category-pink after:absolute after:top-1/2 after:left-1/2 after:h-[1.5px] after:w-9 after:-translate-x-1/2 after:-translate-y-1/2 after:-rotate-45 after:bg-category-pink',
    },
    orientation: {
      horizontal: 'h-px w-(--rect-w)',
      vertical: 'h-(--rect-h) w-px',
    },
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    radius: {
      none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
      xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: '',
    },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { kind: 'measure', orientation: 'horizontal', class: 'before:-top-4 before:left-0 before:h-9 before:w-px after:-top-4 after:right-0 after:h-9 after:w-px' },
    { kind: 'measure', orientation: 'vertical', class: 'before:top-0 before:-left-4 before:h-px before:w-9 after:-left-4 after:bottom-0 after:h-px after:w-9' },
    { kind: 'snap', class: 'h-7 w-7' },
    { variant: 'solid', tone: 'accent', class: 'bg-surface-inverse before:bg-surface-inverse after:bg-surface-inverse' },
    { variant: 'solid', tone: 'success', class: 'bg-success-solid before:bg-success-solid after:bg-success-solid' },
    { variant: 'solid', tone: 'warning', class: 'bg-warning-solid before:bg-warning-solid after:bg-warning-solid' },
    { variant: 'solid', tone: 'danger', class: 'bg-danger-solid before:bg-danger-solid after:bg-danger-solid' },
    { variant: 'solid', tone: 'info', class: 'bg-info-solid before:bg-info-solid after:bg-info-solid' },
    { variant: 'solid', tone: 'agent', class: 'bg-surface-inverse before:bg-surface-inverse after:bg-surface-inverse' },
    { variant: 'soft', tone: 'neutral', class: 'bg-border-strong before:bg-border-strong after:bg-border-strong' },
    { variant: 'soft', tone: 'accent', class: 'bg-border-strong before:bg-border-strong after:bg-border-strong' },
    { variant: 'soft', tone: 'success', class: 'bg-success-edge before:bg-success-edge after:bg-success-edge' },
    { variant: 'soft', tone: 'warning', class: 'bg-warning-edge before:bg-warning-edge after:bg-warning-edge' },
    { variant: 'soft', tone: 'danger', class: 'bg-danger-edge before:bg-danger-edge after:bg-danger-edge' },
    { variant: 'soft', tone: 'info', class: 'bg-info-edge before:bg-info-edge after:bg-info-edge' },
    { variant: 'soft', tone: 'agent', class: 'bg-border-strong before:bg-border-strong after:bg-border-strong' },
    { variant: 'outline', tone: 'neutral', class: 'bg-border before:bg-border after:bg-border' },
    { variant: 'outline', tone: 'accent', class: 'bg-border before:bg-border after:bg-border' },
    { variant: 'outline', tone: 'success', class: 'bg-success-edge before:bg-success-edge after:bg-success-edge' },
    { variant: 'outline', tone: 'warning', class: 'bg-warning-edge before:bg-warning-edge after:bg-warning-edge' },
    { variant: 'outline', tone: 'danger', class: 'bg-danger-edge before:bg-danger-edge after:bg-danger-edge' },
    { variant: 'outline', tone: 'info', class: 'bg-info-edge before:bg-info-edge after:bg-info-edge' },
    { variant: 'outline', tone: 'agent', class: 'bg-border before:bg-border after:bg-border' },
    { variant: 'ghost', class: 'bg-transparent' },
    { orientation: 'horizontal', size: 'lg', class: 'h-2' },
    { orientation: 'vertical', size: 'lg', class: 'w-2' },
  ],
  defaultVariants: { kind: 'smart', orientation: 'horizontal', variant: 'solid', tone: 'neutral', radius: 'full', shadow: 'none', size: 'md' },
});

/** Measurement value, centered on the line, with a 1px canvas.artboard halo so its edge holds over busy work (owner A). */
export const canvasGuideLabelVariants = cva('relative z-10 inline-flex h-16 items-center rounded-xs bg-category-pink px-4 font-mono text-code-sm font-semibold whitespace-nowrap text-canvas-guide-on shadow-[0_0_0_1px_var(--cs-color-canvas-artboard)]');
