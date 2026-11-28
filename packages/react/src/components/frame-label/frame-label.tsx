'use client';
import { Frame } from '../../icons/index.ts';
import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import type { Radius, Size, Variant } from '../../lib/common-props.ts';
import { overlayRectStyle, type OverlayRect } from '../../lib/overlay-rect.ts';
import {
  frameLabelMarkerVariants,
  frameLabelPaddingClass,
  type FrameLabelPadding,
  frameLabelSizeVariants,
  frameLabelVariants,
} from './frame-label.variants.ts';

export interface FrameLabelProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** artboard = canvas label with a diamond and a small size readout; frame = quiet label with a frame icon. */
  kind?: 'artboard' | 'frame';
  /** Frame name. */
  name: string;
  /** Dimensions text, e.g. "960 × 600". */
  dimensions?: string | undefined;
  /** Type step of the label (xs | sm | md | lg; md is the canvas label). */
  size?: Exclude<Size, 'xl'> | undefined;
  /** ghost (default) = text only; solid, subtle, soft and outline turn the label into a tag. */
  variant?: Variant | undefined;
  /** Corner radius of the label tag; unset = none. */
  radius?: Radius | undefined;
  /** Padding of the label box (visible on the tag variants): none 0, xs 4/2, sm 6/3, md 8/4, lg 12/6 px (inline/block). Unset keeps the own padding. */
  padding?: FrameLabelPadding | undefined;
  /** The frame is selected: the label takes canvas.selection, the colour of the selection outline (artboard only). */
  selected?: boolean;
  /** Position in px from the canvas host origin. */
  rect?: OverlayRect;
}

/** The name and size of a frame, written above it on the canvas. Decorative over the canvas: the name is also the layer name. */
export function FrameLabel({
  kind = 'artboard',
  name,
  dimensions,
  size,
  selected = false,
  rect,
  variant,
  radius,
  padding,
  className,
  style,
  ...props
}: FrameLabelProps): JSX.Element {
  return (
    <div
      aria-hidden
      data-slot="frame-label"
      data-kind={kind}
      data-state={selected ? 'selected' : undefined}
      className={cn(
        frameLabelVariants({ kind, variant, radius, size }),
        padding !== null && padding !== undefined && frameLabelPaddingClass[padding],
        kind === 'artboard' && selected && 'text-info',
        className,
      )}
      style={overlayRectStyle(rect, style)}
      {...props}
    >
      <span data-slot="frame-label-marker" className={frameLabelMarkerVariants({ kind })}>
        {kind === 'frame' && <Frame />}
      </span>
      {/* A long name ends in an ellipsis at popover-sm; the size stays visible (owner B); the full name is the layer name. */}
      <span data-slot="frame-label-name" className="max-w-popover-sm min-w-0 truncate">
        {name}
      </span>
      {dimensions !== null && dimensions !== undefined && (
        <span data-slot="frame-label-size" className={frameLabelSizeVariants({ kind })}>
          {dimensions}
        </span>
      )}
    </div>
  );
}
