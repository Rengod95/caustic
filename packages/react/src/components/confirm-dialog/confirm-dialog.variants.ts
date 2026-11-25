import { cva } from 'class-variance-authority';

// ConfirmDialog is a preset over Dialog: Dialog draws the surface, the header band, the body band and the footer. These
// axes set the surface classes that ConfirmDialog owns (radius, shadow) and the spec defaults. tone picks the Dialog kind
// and the confirm button tone, and size is the Dialog width step, so both are read by the component and carry no class.
export const confirmDialogVariants = cva('', {
  variants: {
    tone: { neutral: '', danger: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
    shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
  },
  defaultVariants: { tone: 'neutral', size: 'sm', radius: 'lg', shadow: 'lg' },
});
