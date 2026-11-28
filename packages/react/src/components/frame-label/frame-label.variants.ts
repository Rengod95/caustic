import { cva } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass, type Variant, type Radius } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

type FrameLabelVariantAxes = {
  kind?: 'artboard' | 'frame';
  variant?: Variant;
  radius?: Radius;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/** Name and size of a frame, written above it. Artboard labels are canvas.label with a diamond (canvas.selection when selected); frame labels are quieter. */
export const frameLabelVariants: VariantFn<FrameLabelVariantAxes> = cva(
  'pointer-events-none absolute top-(--rect-t) left-(--rect-l) flex items-center text-caption font-medium whitespace-nowrap transition-colors duration-quick ease-standard',
  {
    variants: {
      kind: {
        artboard: 'gap-6 text-text-tertiary',
        frame: 'gap-6 text-text-tertiary',
      },
      // Common props (lib/common-props.ts). Ghost is the plain label: text only, no fill or edge. Subtle is soft plus a 1px border edge. The other variants turn the
      // label into a tag in the neutral colour (fill or edge, 4px inline padding); its marker and size take the label colour.
      variant: {
        solid: 'bg-surface-inverse px-4 text-text-inverse *:text-current',
        subtle: `bg-fill-pressed px-4 text-text-secondary *:text-current ${subtleEdgeClass.neutral}`,
        soft: 'bg-fill-pressed px-4 text-text-secondary *:text-current',
        outline:
          'px-4 text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)] *:text-current',
        ghost: '',
      },
      radius: radiusClass,
      // The type steps; md is the canvas label (ui-xs).
      size: {
        xs: 'text-caption font-semibold',
        sm: 'text-caption',
        md: '',
        lg: 'text-small font-medium',
      },
    },
    defaultVariants: { kind: 'artboard', variant: 'ghost', radius: 'none', size: 'md' },
  },
);

/** Padding of the label box by step (inline and block); unset keeps the own padding (none on ghost, 4px inline on a tag). Applied after the variant so it wins. */
export const frameLabelPaddingClass = {
  none: 'p-0',
  xs: 'px-4 py-2',
  sm: 'px-6 py-3',
  md: 'px-8 py-4',
  lg: 'px-12 py-6',
} as const;
export type FrameLabelPadding = keyof typeof frameLabelPaddingClass;

type FrameLabelMarkerVariantAxes = { kind?: 'artboard' | 'frame' };

/** Marker: a 7px diamond (artboard) or a 12px frame icon (frame). The diamond is drawn by a rotated ring so the box stays 7px square. */
export const frameLabelMarkerVariants: VariantFn<FrameLabelMarkerVariantAxes> = cva(
  'relative inline-flex shrink-0',
  {
    variants: {
      kind: {
        artboard:
          'size-canvas-handle rounded-xs before:absolute before:inset-0 before:rotate-45 before:rounded-xs before:shadow-[inset_0_0_0_1.5px_currentColor]',
        frame: 'size-icon-xs text-text-tertiary [&_svg]:size-icon-xs',
      },
    },
    defaultVariants: { kind: 'artboard' },
  },
);

type FrameLabelSizeVariantAxes = { kind?: 'artboard' | 'frame' };

/** The dimensions: quiet text with tabular figures, so the numbers line up. An artboard sets them in the small code size; a frame sets them in the name's type. */
export const frameLabelSizeVariants: VariantFn<FrameLabelSizeVariantAxes> = cva('', {
  variants: {
    kind: {
      artboard: 'shrink-0 tabular-nums text-code-sm text-text-tertiary',
      frame: 'shrink-0 tabular-nums text-text-tertiary',
    },
  },
  defaultVariants: { kind: 'artboard' },
});
