import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass, sizeNoneClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/**
 * One positioned rect over the canvas, drawn in currentColor: canvas.selection (select, marquee, draw) or canvas.hover
 * (hover); the handles, rotate ring and stem take the same colour.
 * mode select = a 1.5px outline hugging the object; hover = a 1.5px ring; marquee = the translucent canvas.marquee tint
 * with a dashed 1px edge inside the rect and square corners (a proposal, not yet a selection outline: owner A); draw =
 * the tint with a dashed 1.5px border and the xs radius (the ghost of a shape being created).
 * variant: outline = the line only (select and hover default; no tint for marquee and draw), soft = the line plus the
 * canvas.marquee tint (marquee and draw default), solid = a 2px line, ghost = no line (handles only, or the tint only).
 * CanvasSelection picks the variant default per mode. Only handles take the pointer.
 */
export const canvasSelectionVariants: (props?: ({ mode?: "marquee" | "select" | "hover" | "draw" | null | undefined; variant?: "outline" | "soft" | "solid" | "ghost" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | "xl" | null | undefined } & ClassProp) | undefined) => string = cva('pointer-events-none absolute top-(--rect-t) left-(--rect-l) z-10 h-(--rect-h) w-(--rect-w) rounded-xs', {
  variants: {
    mode: {
      select: 'text-info outline-[1.5px] outline-offset-0 outline-current outline-solid',
      hover: 'text-canvas-hover shadow-[0_0_0_1.5px_currentColor]',
      marquee: 'rounded-none bg-canvas-marquee text-info outline-1 -outline-offset-1 outline-current outline-dashed',
      draw: 'rounded-xs border-[1.5px] border-dashed border-current bg-canvas-marquee text-info',
    },
    variant: { outline: 'bg-transparent', soft: 'bg-canvas-marquee', solid: '', ghost: 'border-transparent shadow-none outline-0' },
    radius: radiusClass,
    size: sizeNoneClass,
  },
  compoundVariants: [
    { mode: 'select', variant: 'solid', class: 'outline-2' },
    { mode: 'hover', variant: 'solid', class: 'shadow-[0_0_0_2px_currentColor]' },
    { mode: 'marquee', variant: 'solid', class: 'outline-2 -outline-offset-2' },
    { mode: 'draw', variant: 'solid', class: 'border-2' },
  ],
  defaultVariants: { mode: 'select', variant: 'outline', size: 'md' },
});

export type CanvasSelectionVariantProps = VariantProps<typeof canvasSelectionVariants>;

/** A 7px square resize handle, centered on its corner or edge midpoint. Other sizes scale it about its centre. */
export const canvasSelectionHandleVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('pointer-events-auto absolute size-canvas-handle rounded-xs border-[1.5px] border-current bg-canvas-handle', {
  variants: { size: { xs: 'scale-70', sm: 'scale-85', md: '', lg: 'scale-130' } },
  defaultVariants: { size: 'md' },
});

export type CanvasSelectionHandle = 'tl' | 'tm' | 'tr' | 'ml' | 'mr' | 'bl' | 'bm' | 'br';

/** Position and resize cursor per handle (static literals so the scanner sees every class). */
export const canvasSelectionHandlePosition: Record<CanvasSelectionHandle, string> = {
  tl: '-top-4 -left-4 cursor-nwse-resize',
  tm: '-top-4 left-1/2 -ml-4 cursor-ns-resize',
  tr: '-top-4 -right-4 cursor-nesw-resize',
  ml: 'top-1/2 -left-4 -mt-4 cursor-ew-resize',
  mr: 'top-1/2 -right-4 -mt-4 cursor-ew-resize',
  bl: '-bottom-4 -left-4 cursor-nesw-resize',
  bm: '-bottom-4 left-1/2 -ml-4 cursor-ns-resize',
  br: '-right-4 -bottom-4 cursor-nwse-resize',
};

/** Rotate handle: a 14px circle 26px above the top edge, joined to the box by a 12px stem. Other sizes scale the circle. */
export const canvasSelectionRotateVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  'pointer-events-auto absolute -top-rotate-handle-offset left-1/2 size-icon-sm -translate-x-1/2 cursor-grab rounded-full bg-canvas-handle shadow-[0_0_0_1.5px_currentColor] after:absolute after:top-14 after:left-1/2 after:h-12 after:w-[1.5px] after:-translate-x-1/2 after:bg-current',
  {
    variants: { size: { xs: 'scale-70', sm: 'scale-85', md: '', lg: 'scale-130' } },
    defaultVariants: { size: 'md' },
  },
);

/**
 * CanvasSelectionLabel, the size chip, centered 24px below the bottom edge. At its default
 * (solid) the chip is the info fill with info-on text, 18px high, full radius (a pill, owner 2026-10-27), with tabular
 * figures. The chip axes are prefixed (chip*) so they stay apart from the root axes; CanvasSelectionLabel maps its
 * variant / radius / size props onto them, and CanvasSelection passes its size.
 */
export const canvasSelectionLabelVariants: (props?: ({ chipVariant?: "outline" | "soft" | "solid" | "ghost" | null | undefined; chipRadius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; chipSize?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('absolute -bottom-24 left-1/2 inline-flex -translate-x-1/2 items-center whitespace-nowrap rounded-full tabular-nums', {
  variants: {
    chipVariant: {
      solid: 'bg-info-solid text-info-on',
      soft: 'bg-surface-muted text-text',
      outline: 'bg-transparent text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      ghost: 'bg-transparent text-text',
    },
    chipRadius: radiusClass,
    chipSize: {
      xs: 'h-14 px-4 text-code-sm',
      sm: 'h-16 px-6 text-code-sm',
      md: 'h-control-compact-xs px-6 text-code-sm',
      lg: 'h-control-compact-sm px-8 text-code-sm',
    },
  },
  defaultVariants: { chipVariant: 'solid', chipRadius: 'full', chipSize: 'md' },
});
