import { cva, type VariantProps } from 'class-variance-authority';

// variant is the capsule: glass = regular glass with elevation 3 (the specimen); solid = surface.raised; soft =
// neutral.track; outline = border.default hairline; ghost = no surface, no padding (the old appearance "bare", for use
// inside a FloatingBar). shadow drives the glass elevation (glass-shadow-N) and the plain shadow alike.
export const zoomControlVariants = cva(
  'inline-flex items-center gap-2 rounded-toolbar',
  {
    variants: {
      variant: {
        glass: 'glass p-4',
        solid: 'bg-surface-raised p-4',
        soft: 'bg-neutral-track p-4',
        outline: 'bg-transparent p-4 shadow-[inset_0_0_0_1px_var(--cs-color-border-default)]',
        ghost: 'bg-transparent p-0',
      },
      // The own corner is the toolbar radius (14px), which has no common key: xl stands for it and keeps it.
      radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: '', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
      shadow: {
        none: 'shadow-none [--cs-shadow:none]', '1': 'glass-shadow-1 shadow-1', '2': 'glass-shadow-2 shadow-2', '3': 'glass-shadow-3', '4': 'glass-shadow-4 shadow-4', '5': 'glass-shadow-5 shadow-5',
      },
    },
    defaultVariants: { variant: 'glass', radius: 'xl', shadow: '3' },
  },
);

export const zoomButtonVariants = cva(
  [
    'inline-grid shrink-0 place-items-center select-none rounded-toolbar-item bg-transparent text-text-secondary',
    'transition-control',
    // Pressed reads as neutral.pressed (owner 2026-10-28): the canvas may apply the zoom late, so the button answers the press itself.
    'outline-none hover:bg-neutral-hover hover:text-text-primary active:bg-neutral-pressed focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:text-disabled-text',
    '[&_svg]:size-icon-sm',
  ],
  {
    variants: { size: { xs: 'size-control-sm', sm: 'size-control-inline', md: 'size-control-md', lg: 'size-control-lg' } },
    defaultVariants: { size: 'md' },
  },
);

// tone colours the value (text.primary when neutral, the specimen).
export const zoomReadoutVariants = cva(
  'inline-flex items-center font-mono',
  {
    variants: {
      readout: {
        menu: [
          'group/zoom-readout gap-4 rounded-toolbar-item bg-transparent pl-10 pr-6 text-code font-medium select-none',
          'transition-control outline-none hover:bg-neutral-hover focus-visible:shadow-focus',
        ],
        static: 'h-control-inline px-4 text-code-sm',
      },
      tone: {
        neutral: 'text-text-primary',
        accent: 'text-accent-text',
        success: 'text-success-text',
        warning: 'text-warning-text',
        danger: 'text-danger-text',
        info: 'text-info-text',
        agent: 'text-agent-text',
      },
      size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { readout: 'menu', size: 'xs', className: 'h-control-sm' },
      { readout: 'menu', size: 'sm', className: 'h-control-inline' },
      { readout: 'menu', size: 'md', className: 'h-control-md' },
      { readout: 'menu', size: 'lg', className: 'h-control-lg' },
    ],
    defaultVariants: { readout: 'menu', tone: 'neutral', size: 'md' },
  },
);

export type ZoomControlVariantProps = VariantProps<typeof zoomControlVariants>;
