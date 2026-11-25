import { cva } from 'class-variance-authority';

/** Vertical stack, 12px gap. size steps the swatch and the readout; tone and variant go to the space switch (SegmentedControl). */
export const channelSliderVariants = cva('grid gap-12', {
  variants: {
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  defaultVariants: { tone: 'neutral', variant: 'solid', size: 'md' },
});

/** Explicit radius and elevation of the editor, applied after it so an explicit value wins. */
export const channelSliderShapeVariants = cva('', {
  variants: {
    radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    shadow: { 'none': '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { radius: 'none', shadow: 'none' },
});

/** Swatch of the current colour (the colour itself is the --c custom property), with an inset hairline. 40px, lg radius at md. */
export const channelSliderWellVariants = cva('shrink-0 bg-(color:--c) shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]', {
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
export const channelSliderReadoutVariants = cva('flex min-w-0 flex-wrap items-baseline gap-x-10 font-medium tabular-nums text-text-primary', {
  variants: { size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-body font-medium', lg: 'text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

/** The channel letter of a readout pair: tertiary, regular weight. */
export const channelSliderChannelVariants = cva('font-normal text-text-tertiary');
