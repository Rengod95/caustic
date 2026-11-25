'use client';
import { ChevronDown, Minus, Plus } from '../../icons/index.ts';
import type { ComponentProps, MouseEvent } from 'react';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { zoomButtonVariants, zoomControlVariants, zoomReadoutVariants, type ZoomSize } from './zoom-control.variants.ts';

export interface ZoomControlProps extends Omit<ComponentProps<'div'>, 'aria-label'> {
  /** The formatted zoom level, e.g. "100%". */
  value: string;
  /** solid (default) = raised capsule with the height shadow; subtle = soft face with a 1px edge; soft = soft face; outline = 1px border edge; ghost = no surface, for use inside a FloatingBar. */
  variant?: Variant2 | undefined;
  /** Status colour of the value text; subtle also draws the tone edge. Default neutral. */
  tone?: Tone2 | undefined;
  /** Capsule corner. Default md, the 14px toolbar corner. */
  radius?: BlockRadius2 | undefined;
  /** Capsule elevation. Default md on solid, none on the other variants unless set. */
  shadow?: Shadow2 | undefined;
  /** menu = the value is a button the consumer wires to the zoom menu; static = plain text. */
  readout?: 'menu' | 'static' | undefined;
  /** The zoom menu is open (the consumer's state): aria-expanded and data-state on the menu readout; its chevron turns. */
  open?: boolean | undefined;
  /** Control height 24, 26, 28, 32 for xs, sm, md, lg. Default md. */
  size?: ZoomSize | undefined;
  /** aria-label of the group; supplied by the consumer (no built-in text). */
  label: string;
  /** aria-label of the minus button. */
  zoomOutLabel: string;
  /** aria-label of the plus button. */
  zoomInLabel: string;
  onZoomOut?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  onZoomIn?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
  onReadoutClick?: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined;
}

/** Zoom out, the current zoom and zoom in in one capsule. */
export function ZoomControl({
  value = '100%', variant, readout = 'menu', open, tone, radius, shadow, size = 'md', label, zoomOutLabel, zoomInLabel, className, onZoomOut, onZoomIn, onReadoutClick, ...props
}: ZoomControlProps) {
  const look = variant ?? 'solid';
  const colour = tone;
  // Only the solid capsule carries a shadow by default; the others sit flat unless a shadow is given.
  const elevation = shadow ?? (look === 'solid' ? undefined : 'none');
  return (
    <div data-slot="zoom-control" data-variant={look} data-size={size} role="group" aria-label={label} className={cn(zoomControlVariants({ variant: look, tone: colour, radius, shadow: elevation }), className)} {...props}>
      <button type="button" data-slot="zoom-control-zoom-out" aria-label={zoomOutLabel} className={zoomButtonVariants({ size })} onClick={onZoomOut}>
        <Minus aria-hidden />
      </button>
      {readout === 'menu' ? (
        <button
          type="button" data-slot="zoom-control-readout" aria-haspopup="menu" aria-expanded={open} data-state={open === undefined ? undefined : open ? 'open' : 'closed'}
          className={zoomReadoutVariants({ readout, tone: colour, size })} onClick={onReadoutClick}
        >
          {value}
          <ChevronDown data-slot="zoom-control-chevron" aria-hidden className="size-icon-xs text-text-tertiary transition-[rotate] duration-quick ease-out group-data-[state=open]/zoom-readout:rotate-180" />
        </button>
      ) : (
        <span data-slot="zoom-control-readout" className={zoomReadoutVariants({ readout, tone: colour, size })}>{value}</span>
      )}
      <button type="button" data-slot="zoom-control-zoom-in" aria-label={zoomInLabel} className={zoomButtonVariants({ size })} onClick={onZoomIn}>
        <Plus aria-hidden />
      </button>
    </div>
  );
}
