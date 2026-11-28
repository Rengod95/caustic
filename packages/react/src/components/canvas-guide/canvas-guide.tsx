'use client';
import type { ComponentProps, ReactNode, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Size, Variant } from '../../lib/common-props.ts';
import { overlayRectStyle, type OverlayRect } from '../../lib/overlay-rect.ts';
import { canvasGuideLabelVariants, canvasGuideVariants } from './canvas-guide.variants.ts';

/** Common props: variant colours the line, radius rounds its box, size sets the stroke (2px at lg). */
export interface CanvasGuideProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The line colour: solid (default) = the kind's own colour; soft = border-strong; outline = border; ghost hides the line (a measure keeps its label). */
  variant?: Exclude<Variant, 'subtle'> | undefined;
  /** The line box. Unset keeps full (round line ends). */
  radius?: Radius | undefined;
  /** The stroke: 1px up to md, 2px at lg. */
  size?: Exclude<Size, 'xl'> | undefined;
  /** smart = canvas guide magenta snap guide, user = info blue guide placed by the person, measure = distance with a value, snap = mark at a snapped corner. */
  kind?: 'smart' | 'user' | 'measure' | 'snap';
  orientation?: 'horizontal' | 'vertical';
  /** Position and length in px from the canvas host origin. */
  rect?: OverlayRect;
  /** Measure only: the value text. */
  children?: ReactNode;
}

/** A guide, measurement or snap mark drawn over the canvas. Decorative; the measured value is also in the inspector. */
export function CanvasGuide({
  kind = 'smart',
  orientation = 'horizontal',
  rect,
  variant,
  radius,
  size,
  children,
  className,
  style,
  ...props
}: CanvasGuideProps): JSX.Element {
  return (
    <div
      aria-hidden
      data-slot="canvas-guide"
      data-kind={kind}
      data-orientation={orientation}
      className={cn(canvasGuideVariants({ kind, orientation, variant, radius, size }), className)}
      style={overlayRectStyle(rect, style)}
      {...props}
    >
      {kind === 'measure' && children !== null && children !== undefined && (
        <b data-slot="canvas-guide-label" className={canvasGuideLabelVariants()}>
          {children}
        </b>
      )}
    </div>
  );
}
