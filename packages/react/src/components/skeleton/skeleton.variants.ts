import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Foundation 2.0. One look: the rest fill is fill-pressed with a quiet fill-hover band that passes slowly over it (never
// the hover or selected interaction states, just their translucent layers). Under reduced motion the band stops and the
// block stays at the rest fill. Axes:
//   radius  corner token (full for text lines by default, so a line reads as text; md for tiles)
// There is no size axis: the shape comes from width and height (a line is 10px high when no height is given).
export const skeletonVariants: (props?: ({ radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'block h-10 w-(--skeleton-w) shrink-0',
    'bg-fill-pressed bg-[length:300%_100%] motion-reduce:bg-none',
    'bg-[linear-gradient(90deg,var(--cs-color-fill-pressed)_25%,var(--cs-color-fill-hover)_50%,var(--cs-color-fill-pressed)_75%)]',
    'animate-slide [animation-duration:var(--cs-duration-shimmer)]',
  ],
  {
    variants: {
      radius: radiusClass,
    },
    defaultVariants: { radius: 'full' },
  },
);
export type SkeletonVariantProps = VariantProps<typeof skeletonVariants>;
