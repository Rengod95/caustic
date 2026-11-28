'use client';
import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Size, Variant } from '../../lib/common-props.ts';
import {
  canvasRulerBandLabelVariants,
  canvasRulerBandVariants,
  canvasRulerMarkVariants,
  canvasRulerVariants,
} from './canvas-ruler.variants.ts';
import { cssVars } from '../../lib/css-vars.ts';

export interface CanvasRulerProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Which strip: the top ruler, the left ruler or the corner block between them. */
  orientation?: 'horizontal' | 'vertical' | 'corner';
  /** Labels and their positions along the strip, in px from its start. */
  marks?: { at: number; label: string }[];
  /**
   * Selection range in px along the strip. startLabel / endLabel are the selection's start and end values (e.g. "258",
   * "438"), drawn in the band colour just outside each end, like a design tool's ruler. The host computes them.
   */
  band?: { start: number; size: number; startLabel?: string; endLabel?: string };
  /** Emphasis of the selection range: soft (tint and lines, default), outline (lines only), ghost (tint only) or solid (2px lines). */
  variant?: Exclude<Variant, 'subtle'>;
  /** Corner radius of the strips, by radius token (default none). */
  radius?: Radius;
  /** Strip thickness: xs, sm, md (default) or lg. */
  size?: Exclude<Size, 'xl'>;
}

/** One measuring strip of the canvas (top, left or the corner between them). Decorative: exact values are in the inspector. */
export function CanvasRuler({
  orientation = 'horizontal',
  marks,
  band,
  variant,
  radius,
  size,
  className,
  ...props
}: CanvasRulerProps): JSX.Element {
  const o = orientation;
  const strip = o !== 'corner';
  return (
    <div
      aria-hidden
      data-slot="canvas-ruler"
      data-orientation={o}
      className={cn(canvasRulerVariants({ orientation: o, radius, size }), className)}
      {...props}
    >
      {strip &&
        marks?.map((m) => (
          <span
            key={m.at}
            data-slot="canvas-ruler-mark"
            className={canvasRulerMarkVariants({ orientation: o })}
            style={cssVars({ '--at': `${m.at}px` })}
          >
            {m.label}
          </span>
        ))}
      {strip && band && (
        <span
          data-slot="canvas-ruler-band"
          className={cn(canvasRulerBandVariants({ orientation: o, variant }))}
          style={cssVars({ '--at': `${band.start}px`, '--size': `${band.size}px` })}
        >
          {band.startLabel !== null && band.startLabel !== undefined && (
            <span
              data-slot="canvas-ruler-band-label"
              data-edge="start"
              className={canvasRulerBandLabelVariants({ orientation: o, edge: 'start' })}
            >
              {band.startLabel}
            </span>
          )}
          {band.endLabel !== null && band.endLabel !== undefined && (
            <span
              data-slot="canvas-ruler-band-label"
              data-edge="end"
              className={canvasRulerBandLabelVariants({ orientation: o, edge: 'end' })}
            >
              {band.endLabel}
            </span>
          )}
        </span>
      )}
    </div>
  );
}
