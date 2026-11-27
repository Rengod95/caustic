import { cva } from 'class-variance-authority';

// Common props (lib/common-props.ts). The trigger is a PickerTrigger, which owns the look: variant, radius and size are
// forwarded to it unchanged, so these axes add no class of their own (they mirror the PickerTrigger values and defaults:
// outline, xl, md). shadow goes to the calendar panel. size also steps the gap between the trigger and the inline panel.
export const datePickerVariants = cva('grid gap-16', {
  variants: {
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    radius: { none: '', '2xs': '', xs: '', sm: '', md: '', lg: '', xl: '', '2xl': '', '3xl': '', '4xl': '', full: '' },
    shadow: { none: '', '1': '', '2': '', '3': '', '4': '', '5': '' },
    size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: '' },
  },
  defaultVariants: { variant: 'outline', radius: 'xl', shadow: 'none', size: 'md' },
});

/** The range length (“7 days”) at the right end of the trigger, left of the chevron: tertiary. */
export const datePickerLengthVariants = cva('text-text-tertiary');
