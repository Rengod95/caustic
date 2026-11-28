import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass, sizeNoneClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/**
 * Measuring strip: thick-material fill over the canvas, a hairline on the inner edge and drawn ticks (5px every 10,
 * 9px every 100). size steps the strip thickness (xs 16, sm 18, md 20, lg 24) and the offset of the strips past the
 * corner block with it.
 */
export const canvasRulerVariants: (props?: ({ orientation?: "horizontal" | "vertical" | "corner" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | "xl" | null | undefined } & ClassProp) | undefined) => string = cva(
  'pointer-events-none absolute overflow-hidden bg-surface-raised tabular-nums text-code-sm text-text-tertiary backdrop-blur-ultrathin',
  {
    variants: {
      orientation: {
        horizontal:
          'top-0 right-0 left-control-xs z-10 h-control-xs border-b border-border bg-no-repeat [background-image:repeating-linear-gradient(90deg,var(--cs-color-border-strong)_0_1px,transparent_1px_calc(var(--spacing)*10)),repeating-linear-gradient(90deg,var(--cs-color-text-tertiary)_0_1px,transparent_1px_calc(var(--spacing)*100))] [background-position:0_100%,0_100%] [background-size:100%_5px,100%_9px]',
        vertical:
          'top-control-xs bottom-0 left-0 z-10 w-control-xs border-r border-border bg-no-repeat [background-image:repeating-linear-gradient(180deg,var(--cs-color-border-strong)_0_1px,transparent_1px_calc(var(--spacing)*10)),repeating-linear-gradient(180deg,var(--cs-color-text-tertiary)_0_1px,transparent_1px_calc(var(--spacing)*100))] [background-position:100%_0,100%_0] [background-size:5px_100%,9px_100%]',
        corner: 'top-0 left-0 z-20 size-control-xs border-r border-b border-border',
      },
      radius: radiusClass,
      size: sizeNoneClass,
    },
    compoundVariants: [
      { orientation: 'horizontal', size: 'xs', class: 'left-16 h-16' },
      { orientation: 'horizontal', size: 'sm', class: 'left-control-compact-xs h-control-compact-xs' },
      { orientation: 'horizontal', size: 'lg', class: 'left-control-sm h-control-sm' },
      { orientation: 'vertical', size: 'xs', class: 'top-16 w-16' },
      { orientation: 'vertical', size: 'sm', class: 'top-control-compact-xs w-control-compact-xs' },
      { orientation: 'vertical', size: 'lg', class: 'top-control-sm w-control-sm' },
      { orientation: 'corner', size: 'xs', class: 'size-16' },
      { orientation: 'corner', size: 'sm', class: 'size-control-compact-xs' },
      { orientation: 'corner', size: 'lg', class: 'size-control-sm' },
    ],
    defaultVariants: { orientation: 'horizontal', radius: 'none', size: 'md' },
  },
);

export type CanvasRulerVariantProps = VariantProps<typeof canvasRulerVariants>;

/** Number label at a position along the strip; vertical labels read bottom-to-top. */
export const canvasRulerMarkVariants: (props?: ({ orientation?: "horizontal" | "vertical" | "corner" | null | undefined } & ClassProp) | undefined) => string = cva('absolute', {
  variants: {
    orientation: {
      horizontal: 'top-2 left-(--at)',
      vertical: 'top-(--at) left-2 rotate-180 [writing-mode:vertical-rl]',
      corner: 'hidden',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});

/**
 * Selection range: the canvas marquee tint bounded by two lines in currentColor (info, the selection colour).
 * variant: soft = tint + lines (default), outline = lines only, ghost = tint only, solid = 2px lines.
 */
export const canvasRulerBandVariants: (props?: ({ orientation?: "horizontal" | "vertical" | "corner" | null | undefined; variant?: "outline" | "soft" | "solid" | "ghost" | null | undefined } & ClassProp) | undefined) => string = cva('absolute bg-canvas-marquee text-info', {
  variants: {
    orientation: {
      horizontal: 'inset-y-0 left-(--at) w-(--size) shadow-[inset_1px_0_currentColor,inset_-1px_0_currentColor]',
      vertical: 'inset-x-0 top-(--at) h-(--size) shadow-[inset_0_1px_currentColor,inset_0_-1px_currentColor]',
      corner: 'hidden',
    },
    variant: { soft: '', outline: 'bg-transparent', ghost: 'shadow-none', solid: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', variant: 'solid', class: 'shadow-[inset_2px_0_currentColor,inset_-2px_0_currentColor]' },
    { orientation: 'vertical', variant: 'solid', class: 'shadow-[inset_0_2px_currentColor,inset_0_-2px_currentColor]' },
  ],
  defaultVariants: { orientation: 'horizontal', variant: 'soft' },
});

/**
 * Range end values (owner B): the selection's start and end in the info text colour (text-info-text), set just outside each
 * end on the strip fill so the regular numbers under them drop out. Vertical labels read bottom-to-top like the marks.
 */
export const canvasRulerBandLabelVariants: (props?: ({ orientation?: "horizontal" | "vertical" | "corner" | null | undefined; edge?: "start" | "end" | null | undefined } & ClassProp) | undefined) => string = cva('absolute bg-surface-raised tabular-nums text-code-sm whitespace-nowrap text-info-text', {
  variants: {
    orientation: {
      horizontal: 'top-2 px-2',
      vertical: 'left-2 rotate-180 py-2 [writing-mode:vertical-rl]',
      corner: 'hidden',
    },
    edge: { start: '', end: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', edge: 'start', class: 'right-full' },
    { orientation: 'horizontal', edge: 'end', class: 'left-full' },
    { orientation: 'vertical', edge: 'start', class: 'bottom-full' },
    { orientation: 'vertical', edge: 'end', class: 'top-full' },
  ],
  defaultVariants: { orientation: 'horizontal', edge: 'start' },
});
