import { cva, type VariantProps } from 'class-variance-authority';

// StatusDot (C-23): the tone is on the mark only; the label is always text.secondary.
// The mark is a 12px DotOrb, never a solid disc or a ring: FOUNDATION 2.0 (D6) draws every status dot as a DotOrb.
// Tone to DotOrb tone: neutral is 'ink' (greyscale, so no colour class); success, warning, danger and info are the DotOrb tones of the
// same name, each in one hue read from the mark's text colour (text-success, text-warning, text-danger, text-info).
// 'on' is the mark on a solid Badge: DotOrb tone 'current' with no colour class, so the orb takes the badge's own text colour.
export const statusDotVariants = cva('inline-flex items-center gap-6 whitespace-nowrap font-ui');

export const statusDotMarkVariants = cva('inline-flex size-12 flex-none items-center justify-center', {
  variants: {
    tone: {
      neutral: '',
      success: 'text-success',
      warning: 'text-warning',
      danger: 'text-danger',
      info: 'text-info',
      on: '',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

export const statusDotLabelVariants = cva('text-body text-text-secondary');

export type StatusDotVariantProps = VariantProps<typeof statusDotMarkVariants>;
