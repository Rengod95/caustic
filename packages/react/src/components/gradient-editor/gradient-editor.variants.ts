import { cva } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// size steps the gap between the canvas and the stop list. variant is the face of every field inside the editor (passed to
// NumberField and Input, the shared field faces); the controls keep their own xs size. The preview frame is always the 1px
// swatch.edge hairline: the gradient itself is data.
export const gradientEditorVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  'grid grid-cols-[repeat(auto-fit,minmax(min(100%,calc(var(--spacing)*300)),1fr))] gap-16 text-body text-text',
  {
    variants: {
      size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: 'gap-20' },
    },
    defaultVariants: { size: 'md' },
  },
);

// The canvas column: the preview and its strip read as one block (10px from the preview to the bar), then 16px after
// the hanging stop handles to the controls (owner 2026-10-27: clearer sections).
export const gradientCanvasVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 flex-col');

/** The strip in the editor: 10px under the preview (the 4px wrapper margin plus the strip's own 6px top margin). */
export const gradientStripSlotVariants: (props?: ClassProp | undefined) => string = cva('mt-10');

export const gradientPreviewVariants: (props?: ClassProp | undefined) => string = cva([
  'relative h-gradient-preview-h touch-none rounded-md select-none',
  'shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]',
  'bg-[image:var(--gradient),conic-gradient(var(--cs-color-surface-muted)_25%,var(--cs-color-surface)_0_50%,var(--cs-color-surface-muted)_0_75%,var(--cs-color-surface)_0)]',
  'bg-size-[100%_100%,calc(var(--spacing)*10)_calc(var(--spacing)*10)]',
]);

export const gradientGuideVariants: (props?: ClassProp | undefined) => string = cva([
  'pointer-events-none absolute inset-0 size-full overflow-visible',
  '[&_line]:stroke-canvas-handle [&_line]:stroke-[1.5px] [&_line]:[filter:drop-shadow(0_0_1px_var(--cs-color-media-scrim))]',
  '[&_circle]:fill-none [&_circle]:stroke-canvas-handle [&_circle]:stroke-1 [&_circle]:[stroke-dasharray:4_4] [&_circle]:[filter:drop-shadow(0_0_1px_var(--cs-color-media-scrim))]',
]);

export const gradientHandleVariants: (props?: ({ end?: boolean | null | undefined; mixed?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'absolute top-(--hy) left-(--hx) z-10 size-icon-md -translate-1/2 cursor-grab touch-none rounded-full outline-none active:cursor-grabbing',
    'data-[disabled]:pointer-events-none',
    // On a stop (data-on-stop, a stop at 0 % or 100 %): a 4px transparent border shrinks the drawn mark to 8px inside the
    // stop diamond; the box, the hit area and the focus ring stay 16px.
    'data-[on-stop]:border-4 data-[on-stop]:border-solid data-[on-stop]:border-transparent data-[on-stop]:bg-clip-padding',
  ],
  {
    variants: {
      end: {
        false: 'bg-canvas-handle shadow-thumb-sm focus-visible:shadow-focus data-[on-stop]:not-focus-visible:shadow-none data-[disabled]:bg-surface-muted data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        // The ring is --ring wide: 3px, 2px inside a stop diamond.
        true: '[--ring:calc(var(--spacing)*3)] data-[on-stop]:[--ring:calc(var(--spacing)*2)] bg-transparent shadow-[inset_0_0_0_var(--ring)_var(--cs-color-canvas-handle),var(--cs-elevation-thumb-sm)] focus-visible:shadow-[inset_0_0_0_var(--ring)_var(--cs-color-canvas-handle),var(--cs-focus)] data-[on-stop]:not-focus-visible:shadow-[inset_0_0_0_var(--ring)_var(--cs-color-canvas-handle)] data-[disabled]:shadow-[inset_0_0_0_3px_var(--cs-color-surface-muted),inset_0_0_0_4px_var(--cs-color-border-subtle)]',
      },
      // A mixed handle has no position to show; it stays reachable and appears while focused.
      mixed: { true: 'opacity-0 focus-visible:opacity-100', false: '' },
    },
    defaultVariants: { end: false, mixed: false },
  },
);

// The stop diamond, the batch thumb on paint (owner 2026-10-27): a 1.5px canvas.handle ring (thinner than 2px) and the
// stronger thumb shadow (thumb + thumb-sm). Selected: the ink ring outside it, no check.
export const gradientDotVariants: (props?: ClassProp | undefined) => string = cva([
  'absolute top-(--dy) left-(--dx) size-14 -translate-1/2 rotate-45 cursor-grab touch-none rounded-xs bg-(--stop-color) transition-control active:cursor-grabbing',
  'shadow-[0_0_0_1.5px_var(--cs-color-canvas-handle),var(--cs-elevation-thumb),var(--cs-elevation-thumb-sm)]',
  'data-[selected]:shadow-[0_0_0_1.5px_var(--cs-color-canvas-handle),0_0_0_3px_var(--cs-color-surface-inverse),var(--cs-elevation-thumb),var(--cs-elevation-thumb-sm)]',
  'data-[disabled]:pointer-events-none',
]);

export const gradientReadoutVariants: (props?: ClassProp | undefined) => string = cva(
  'glass glass-thick pointer-events-none absolute top-(--ry) left-(--rx) -translate-x-1/2 -translate-y-[calc(100%+var(--spacing)*12)] rounded-sm px-8 py-4 text-center tabular-nums text-code-sm whitespace-nowrap text-text',
);

export const gradientControlsVariants: (props?: ClassProp | undefined) => string = cva('mt-14 flex items-center justify-between gap-8');

// The stops column: head (8px under it), rows, and Start & end right after the rows (4px), one block (owner 2026-10-27).
export const gradientStopsVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 content-start gap-4');

/** Section titles of the stops column ("Stops", "Start & end"): one type, ui-xs semibold tertiary. */
export const gradientSectionTitleVariants: (props?: ClassProp | undefined) => string = cva('text-caption font-semibold text-text-tertiary');

/** One stop row. The selected row keeps its fields readable: a surface face with the 1.5px ink selection ring (the one selection colour); in a disabled editor it drops to disabled.fill.
 *  A row added after the first render rises once (enter); a removed row plays its exit and takes no pointer (leaving). */
export const gradientRowVariants: (props?: ({ enter?: boolean | null | undefined; leaving?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  'transition-control grid grid-cols-[calc(var(--spacing)*72)_auto_1fr_auto] items-center gap-8 rounded-md p-4 data-[selected]:not-in-data-[disabled]:bg-surface data-[selected]:not-in-data-[disabled]:shadow-[inset_0_0_0_1.5px_var(--cs-color-surface-inverse)] in-data-[disabled]:data-[selected]:bg-surface-muted',
  {
    variants: {
      enter: { true: 'animate-rise', false: '' },
      leaving: { true: 'animate-exit pointer-events-none [--cs-enter-x:0] [--cs-enter-y:0] [--cs-enter-scale:1]', false: '' },
    },
    defaultVariants: { enter: false, leaving: false },
  },
);

export const gradientSummaryVariants: (props?: ClassProp | undefined) => string = cva(
  'flex h-control-sm cursor-pointer list-none items-center gap-4 text-caption font-semibold text-text-tertiary outline-none focus-visible:shadow-focus [&::-webkit-details-marker]:hidden',
);
