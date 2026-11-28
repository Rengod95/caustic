import { cva, type VariantProps } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// Layout only: the hit strip is 8px across the splitter axis; the line inside it is 2px. There are no look props.
export const resizeHandleVariants: (props?: ({ orientation?: "horizontal" | "vertical" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group/resize-handle flex touch-none select-none items-center justify-center outline-none',
    'focus-visible:shadow-focus',
    'aria-disabled:cursor-default',
  ],
  {
    variants: {
      orientation: {
        vertical: 'w-8 cursor-col-resize',
        horizontal: 'h-8 cursor-row-resize',
      },
    },
    defaultVariants: { orientation: 'vertical' },
  },
);

// The one look: no line at rest, the border line on hover, the ink line on keyboard focus and drag. Hover is the soft step and
// focus / drag the solid one, so aiming and dragging read apart. A disabled handle draws no line: disabled is the absence of
// the affordance, not a faded one.
export const resizeHandleLineVariants: (props?: ({ disabled?: boolean | null | undefined; orientation?: "horizontal" | "vertical" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'flex-none rounded-full transition-colors duration-quick ease-standard',
  ],
  {
    variants: {
      disabled: {
        false: 'group-hover/resize-handle:bg-border group-focus-visible/resize-handle:bg-surface-inverse group-active/resize-handle:bg-surface-inverse',
        true: 'bg-transparent',
      },
      orientation: { vertical: 'h-full w-2', horizontal: 'h-2 w-full' },
    },
    defaultVariants: { orientation: 'vertical', disabled: false },
  },
);

export type ResizeHandleVariantProps = VariantProps<typeof resizeHandleVariants>;
