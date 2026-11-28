import { cva } from 'class-variance-authority';
import { sizeNoneClass } from '../../lib/common-props.ts';

/** Vertical stack, 12px gap. size steps the swatch and the readout; variant goes to the space switch (SegmentedControl). */
export const channelSliderVariants = cva('grid gap-12', {
  variants: {
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    size: sizeNoneClass,
  },
  defaultVariants: { variant: 'solid', size: 'md' },
});

/** Swatch of the current colour (the colour itself is the --c custom property), with an inset hairline. 40px, lg radius at md. */
export const channelSliderWellVariants = cva('shrink-0 bg-(color:--c) inset-ring inset-ring-border-subtle', {
  variants: {
    size: {
      xs: 'size-control-lg rounded-sm',
      sm: 'size-control-compact-xl rounded-sm',
      md: 'size-control-xl rounded-md',
      lg: 'size-control-2xl rounded-md',
    },
  },
  defaultVariants: { size: 'md' },
});

/** The readout: one pair per channel (letter, value), ui type with tabular figures, 10px apart. */
export const channelSliderReadoutVariants = cva('flex min-w-0 flex-wrap items-baseline gap-x-10 font-medium tabular-nums text-text', {
  variants: { size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-body font-medium', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

/** The channel letter of a readout pair: tertiary, regular weight. */
export const channelSliderChannelVariants = cva('font-normal text-text-tertiary');
