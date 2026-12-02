'use client';

import type { ComponentProps, JSX } from 'react';
import { cn } from '../../lib/cn.ts';
import {
  aspectFrameOverlayVariants,
  aspectFrameShellVariants,
  aspectFrameVariants,
  type AspectFrameFit,
  type AspectFrameOverlayPlacement,
  type AspectFrameRadius,
  type AspectFrameRatio,
} from './aspect-frame.variants.ts';

export interface AspectFrameProps extends ComponentProps<'div'> {
  /** Locked width-to-height ratio: 16/9 (default), 4/3, 1/1, 3/2, or 21/9. */
  ratio?: AspectFrameRatio;
  /** How direct media children (img, video, svg, canvas) fit inside the frame: cover (default) or contain. */
  fit?: AspectFrameFit;
  /** Outer corner radius: none, sm, md, lg (default), or xl. */
  radius?: AspectFrameRadius;
  /** Wrap the media viewport in a sunken 4px double-bezel frame with a subtle 1px border. */
  framed?: boolean;
}

/**
 * Aspect-ratio locked container for media and previews with an optional sunken double-bezel frame
 * and corner or center overlay slots via AspectFrameOverlay.
 */
export function AspectFrame({
  ratio,
  fit,
  radius,
  framed,
  className,
  children,
  ...props
}: AspectFrameProps): JSX.Element {
  const r = ratio ?? '16/9';
  const f = fit ?? 'cover';
  const rad = radius ?? 'lg';
  const isFramed = framed ?? false;

  if (isFramed) {
    return (
      <div
        data-slot="aspect-frame"
        data-ratio={r}
        data-fit={f}
        data-radius={rad}
        data-framed="true"
        className={cn(aspectFrameShellVariants({ radius: rad }), className)}
        {...props}
      >
        <div
          data-slot="aspect-frame-viewport"
          className={aspectFrameVariants({ ratio: r, fit: f, radius: rad, framed: true })}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      data-slot="aspect-frame"
      data-ratio={r}
      data-fit={f}
      data-radius={rad}
      data-framed="false"
      className={cn(
        aspectFrameVariants({ ratio: r, fit: f, radius: rad, framed: false }),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface AspectFrameOverlayProps extends ComponentProps<'div'> {
  /** Anchor corner or center position inside AspectFrame: top-start, top-end, bottom-start (default), bottom-end, or center. */
  placement?: AspectFrameOverlayPlacement;
}

/** Positioned overlay slot anchored to a corner or the center of an AspectFrame. */
export function AspectFrameOverlay({
  placement,
  className,
  ...props
}: AspectFrameOverlayProps): JSX.Element {
  const p = placement ?? 'bottom-start';
  return (
    <div
      data-slot="aspect-frame-overlay"
      data-placement={p}
      className={cn(aspectFrameOverlayVariants({ placement: p }), className)}
      {...props}
    />
  );
}
