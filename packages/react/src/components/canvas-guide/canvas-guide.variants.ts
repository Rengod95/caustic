import { cva } from 'class-variance-authority';
import { radiusClass, type Radius } from '../../lib/common-props.ts';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

type CanvasGuideVariantAxes = {
  kind?: 'smart' | 'user' | 'measure' | 'snap';
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'soft' | 'outline' | 'ghost';
  radius?: Radius;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/**
 * Alignment aids: smart guide and measurement are the canvas guide magenta (canvas.guide), a user-placed guide is info blue (canvas.guide-user).
 * Position comes from the rect custom properties (--rect-*); the snap mark is centered on its point.
 * Common props (lib/common-props.ts); each axis' default is the own look and adds no class:
 *   variant         the line colour: solid = the kind's own colour, soft = border-strong, outline = border; ghost hides
 *                   the line (a measure keeps its label).
 *   radius          the line box (full: round line ends, owner B). size: the stroke, 1px up to md, 2px at lg.
 */
export const canvasGuideVariants: VariantFn<CanvasGuideVariantAxes> = cva(
  'pointer-events-none absolute top-(--rect-t) right-(--rect-r) bottom-(--rect-b) left-(--rect-l) z-10',
  {
    variants: {
      kind: {
        smart: 'bg-category-pink',
        user: 'bg-info',
        measure:
          'flex items-center justify-center bg-category-pink before:absolute before:bg-category-pink after:absolute after:bg-category-pink',
        snap: 'size-canvas-handle -translate-x-1/2 -translate-y-1/2 before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-guide-arm before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-45 before:bg-category-pink after:absolute after:top-1/2 after:left-1/2 after:h-[1.5px] after:w-guide-arm after:-translate-x-1/2 after:-translate-y-1/2 after:-rotate-45 after:bg-category-pink',
      },
      orientation: {
        horizontal: 'h-px w-(--rect-w)',
        vertical: 'h-(--rect-h) w-px',
      },
      variant: { solid: '', soft: '', outline: '', ghost: '' },
      radius: radiusClass,
      size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      {
        kind: 'measure',
        orientation: 'horizontal',
        class:
          'before:-top-4 before:left-0 before:h-guide-arm before:w-px after:-top-4 after:right-0 after:h-guide-arm after:w-px',
      },
      {
        kind: 'measure',
        orientation: 'vertical',
        class:
          'before:top-0 before:-left-4 before:h-px before:w-guide-arm after:-left-4 after:bottom-0 after:h-px after:w-guide-arm',
      },
      { kind: 'snap', class: 'h-canvas-handle w-canvas-handle' },
      { variant: 'soft', class: 'bg-border-strong before:bg-border-strong after:bg-border-strong' },
      { variant: 'outline', class: 'bg-border before:bg-border after:bg-border' },
      { variant: 'ghost', class: 'bg-transparent' },
      { orientation: 'horizontal', size: 'lg', class: 'h-2' },
      { orientation: 'vertical', size: 'lg', class: 'w-2' },
    ],
    defaultVariants: {
      kind: 'smart',
      orientation: 'horizontal',
      variant: 'solid',
      radius: 'full',
      size: 'md',
    },
  },
);

/** Measurement value, centered on the line, with a 1px canvas.artboard halo so its edge holds over busy work (owner A). */
export const canvasGuideLabelVariants: StaticVariantFn = cva(
  'relative z-10 inline-flex h-16 items-center rounded-xs bg-category-pink px-4 tabular-nums text-code-sm font-semibold whitespace-nowrap text-canvas-guide-on shadow-[0_0_0_1px_var(--cs-color-canvas-artboard)]',
);
