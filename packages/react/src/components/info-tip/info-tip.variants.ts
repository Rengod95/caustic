import { cva } from 'class-variance-authority';

// The info icon button (FOUNDATION 크기, 아이콘 14·16). The button is the icon box, so its size is the icon size and it has no
// padding, fill or edge. An ::after pseudo-element extends the hit area to 24 × 24 without moving layout: -5px on each side at
// sm (14 + 10), -4px at md (16 + 8). Colour is text-tertiary at rest and text-secondary on hover; keyboard focus draws the
// focus ring like the other icon buttons.
export const infoTipVariants = cva(
  'relative inline-flex flex-none items-center justify-center border-0 bg-transparent p-0 text-text-tertiary outline-none transition-control after:absolute after:content-[""] hover:text-text-secondary focus-visible:shadow-focus',
  {
    variants: {
      size: {
        sm: 'size-icon-sm after:-inset-5',
        md: 'size-icon-md after:-inset-1',
      },
    },
    defaultVariants: { size: 'sm' },
  },
);
