import { cva, type VariantProps } from 'class-variance-authority';

// StatusDot (C-23): the tone is on the mark only; the label is always text.secondary.
// The mark is a 6px ring with a 1.5px stroke, never a solid disc: FOUNDATION 2.0 draws every status dot as a DotOrb and
// has no solid status dot. DotOrb is not in packages/react (the app's canvas DotOrb lives in Fresnel), so this static ring
// stands in for it until a Caustic DotOrb exists.
export const statusDotVariants = cva('inline-flex items-center gap-6 whitespace-nowrap font-ui');

// "on" is for a mark on a solid Badge: the ring takes the badge's on colour so it does not sink into the solid fill.
export const statusDotMarkVariants = cva('inline-block size-6 flex-none rounded-full border-[1.5px]', {
  variants: {
    tone: {
      neutral: 'border-text-tertiary',
      success: 'border-success',
      warning: 'border-warning',
      danger: 'border-danger',
      info: 'border-info',
      on: 'border-current',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

export const statusDotLabelVariants = cva('text-body text-text-secondary');

export type StatusDotVariantProps = VariantProps<typeof statusDotMarkVariants>;
