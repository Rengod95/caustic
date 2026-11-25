import { cva, type VariantProps } from 'class-variance-authority';

// Foundation 2.0. One look: the rest fill is fill-pressed with a quiet fill-hover band that passes slowly over it (never
// the hover or selected interaction states, just their translucent layers). Under reduced motion the band stops and the
// block stays at the rest fill. Axes:
//   radius  corner token (full for text lines by default, so a line reads as text; md for tiles)
//   size    line height when no height is given: xs 6, sm 8, md 10 (default), lg 14
export const skeletonVariants = cva(
  [
    'block w-(--skeleton-w) shrink-0',
    'bg-fill-pressed bg-[length:300%_100%] motion-reduce:bg-none',
    'bg-[linear-gradient(90deg,var(--cs-color-fill-pressed)_25%,var(--cs-color-fill-hover)_50%,var(--cs-color-fill-pressed)_75%)]',
    'animate-slide [animation-duration:var(--cs-duration-shimmer)]',
  ],
  {
    variants: {
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
      size: { xs: 'h-6', sm: 'h-8', md: 'h-10', lg: 'h-14' },
    },
    defaultVariants: { radius: 'full', size: 'md' },
  },
);
export type SkeletonVariantProps = VariantProps<typeof skeletonVariants>;
