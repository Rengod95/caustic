import { cva } from 'class-variance-authority';
import type { VariantFn } from '../../lib/cva-types.ts';

/** Aspect ratio locked on the frame container. */
export type AspectFrameRatio = '16/9' | '4/3' | '1/1' | '3/2' | '21/9';

/** Object-fit rule applied to direct media children (img, video, svg, canvas). */
export type AspectFrameFit = 'cover' | 'contain';

/** Outer corner radius on the token scale. */
export type AspectFrameRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl';

/** Corner or center placement for an AspectFrameOverlay slot. */
export type AspectFrameOverlayPlacement =
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end'
  | 'center';

type AspectFrameVariantAxes = {
  ratio?: AspectFrameRatio;
  fit?: AspectFrameFit;
  radius?: AspectFrameRadius;
  framed?: boolean;
};

/**
 * Aspect-ratio locked media viewport. In framed mode, concentric inner radii step down one notch inside the outer bezel.
 */
export const aspectFrameVariants: VariantFn<AspectFrameVariantAxes> = cva(
  'relative w-full min-w-0 overflow-hidden',
  {
    variants: {
      ratio: {
        '16/9': 'aspect-16/9',
        '4/3': 'aspect-4/3',
        '1/1': 'aspect-1/1',
        '3/2': 'aspect-3/2',
        '21/9': 'aspect-21/9',
      },
      fit: {
        cover:
          '[&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover [&>svg]:size-full [&>svg]:object-cover [&>canvas]:size-full [&>canvas]:object-cover',
        contain:
          '[&>img]:size-full [&>img]:object-contain [&>video]:size-full [&>video]:object-contain [&>svg]:size-full [&>svg]:object-contain [&>canvas]:size-full [&>canvas]:object-contain',
      },
      radius: {
        none: '',
        sm: '',
        md: '',
        lg: '',
        xl: '',
      },
      framed: {
        false: 'bg-bg-sunken',
        true: 'bg-surface',
      },
    },
    compoundVariants: [
      { framed: false, radius: 'none', className: 'rounded-none' },
      { framed: false, radius: 'sm', className: 'rounded-sm' },
      { framed: false, radius: 'md', className: 'rounded-md' },
      { framed: false, radius: 'lg', className: 'rounded-lg' },
      { framed: false, radius: 'xl', className: 'rounded-xl' },
      { framed: true, radius: 'none', className: 'rounded-none' },
      { framed: true, radius: 'sm', className: 'rounded-xs' },
      { framed: true, radius: 'md', className: 'rounded-sm' },
      { framed: true, radius: 'lg', className: 'rounded-md' },
      { framed: true, radius: 'xl', className: 'rounded-lg' },
    ],
    defaultVariants: {
      ratio: '16/9',
      fit: 'cover',
      radius: 'lg',
      framed: false,
    },
  },
);

type AspectFrameShellVariantAxes = {
  radius?: AspectFrameRadius;
};

/** Outer double-bezel tray rendered when AspectFrame framed is enabled. */
export const aspectFrameShellVariants: VariantFn<AspectFrameShellVariantAxes> = cva(
  'w-full min-w-0 border border-border-subtle bg-bg-sunken p-4',
  {
    variants: {
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
      },
    },
    defaultVariants: {
      radius: 'lg',
    },
  },
);

type AspectFrameOverlayVariantAxes = {
  placement?: AspectFrameOverlayPlacement;
};

/** Positioned corner or center overlay slot inside an AspectFrame. */
export const aspectFrameOverlayVariants: VariantFn<AspectFrameOverlayVariantAxes> = cva(
  'absolute z-10 flex items-center gap-8',
  {
    variants: {
      placement: {
        'top-start': 'top-12 start-12',
        'top-end': 'top-12 end-12',
        'bottom-start': 'bottom-12 start-12',
        'bottom-end': 'bottom-12 end-12',
        center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
      },
    },
    defaultVariants: {
      placement: 'bottom-start',
    },
  },
);
