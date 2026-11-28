import { cva } from 'class-variance-authority';
import type { ClassProp, VariantFn } from '../../lib/cva-types.ts';

type DatePickerVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

// The trigger is a PickerTrigger, which owns the look: variant, radius and size are forwarded to it unchanged, and shadow
// goes to the calendar panel. This root adds no class of its own except the gap between the trigger and the inline panel.
export const datePickerVariants: VariantFn<DatePickerVariantAxes> = cva('grid gap-16', {
  variants: {
    size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: '' },
  },
  defaultVariants: { size: 'md' },
});

/** The range length (“7 days”) at the right end of the trigger, left of the chevron: tertiary. */
export const datePickerLengthVariants: (props?: ClassProp | undefined) => string = cva('text-text-tertiary');
