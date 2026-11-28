import { cva, type VariantProps } from 'class-variance-authority';
import type { ClassProp, VariantFn } from '../../lib/cva-types.ts';

type EasingCurveVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

// size steps the stack gap (8, 12, 14, 16). The part is the graph and one duration field, so it takes none of the other
// common props. The root is the curve width (size-curve-w, at most its column), so the graph and the field share one width.
export const easingCurveVariants: VariantFn<EasingCurveVariantAxes> = cva('grid w-curve-w max-w-full min-w-0 gap-14 font-ui', {
  variants: { size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: 'gap-16' } },
  defaultVariants: { size: 'md' },
});

export const easingCurveGraphVariants: (props?: ClassProp | undefined) => string = cva('relative aspect-square w-full touch-none rounded-md bg-surface-muted');

export const easingCurveSvgVariants: (props?: ClassProp | undefined) => string = cva('absolute inset-0 size-full overflow-visible');

// SVG strokes take their color from currentColor: the token is the element's text color.
export const easingCurveGridLineVariants: (props?: ClassProp | undefined) => string = cva('stroke-current text-border-subtle');
export const easingCurveDiagonalVariants: (props?: ClassProp | undefined) => string = cva('stroke-current text-border');
export const easingCurveHandleLineVariants: (props?: ClassProp | undefined) => string = cva('stroke-current text-text-tertiary');
export const easingCurvePathVariants: (props?: ClassProp | undefined) => string = cva('fill-none stroke-current text-text');
export const easingCurveEndpointVariants: (props?: ClassProp | undefined) => string = cva('fill-current text-text');

// The handles are ink like the curve and the ball (owner 2026-10-27, proposal A): accent reads as a selection elsewhere.
export const easingCurveHandleVariants: (props?: ClassProp | undefined) => string = cva(
  'cursor-grab fill-control-thumb stroke-surface-inverse outline-none focus-visible:stroke-focus-ring focus-visible:shadow-focus active:cursor-grabbing aria-disabled:cursor-default',
);

/** The four control point fields (x1, y1, x2, y2) in one row under the graph: equal columns, 6px apart. The scrub label is the point's name. */
export const easingCurveBezierVariants: (props?: ClassProp | undefined) => string = cva('grid grid-cols-4 gap-6');
export const easingCurveBezierFieldVariants: (props?: ClassProp | undefined) => string = cva('w-full gap-2 px-6');
export const easingCurveBezierInputVariants: (props?: ClassProp | undefined) => string = cva('text-small');

/** The duration field takes the full width under the graph. */
export const easingCurveFieldVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0');

export type EasingCurveVariantProps = VariantProps<typeof easingCurveVariants>;
