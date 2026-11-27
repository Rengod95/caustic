import { cva } from 'class-variance-authority';

/** The stage: a sunken well with a 1px border edge; radius comes from the radius prop (default lg). Side labels, divider and knob sit on tokens: 12px from the edges, a 28px knob. */
export const compareViewVariants = cva('relative h-compare-h w-full overflow-hidden rounded-lg border border-border bg-bg-sunken');

export const compareViewSideVariants = cva('absolute inset-0 grid place-items-center');

/** The after side: clipped from the divider in split mode, faded by --ov in overlay mode. */
export const compareViewAfterVariants = cva('bg-bg-sunken', {
  variants: {
    mode: {
      split: '[clip-path:inset(0_0_0_var(--split))]',
      overlay: 'opacity-(--ov)',
    },
  },
  defaultVariants: { mode: 'split' },
});

/** Caption pill: the thick glass material (it floats over any art), medium type; size steps its height, padding and type. */
export const compareViewLabelVariants = cva('pointer-events-none absolute top-12 z-10 inline-flex items-center rounded-full font-medium text-text glass glass-thick', {
  variants: {
    labelSize: {
      xs: 'h-16 px-6 text-caption',
      sm: 'h-control-compact-xs px-8 text-caption',
      md: 'h-control-xs px-8 text-caption',
      lg: 'h-control-sm px-10 text-small',
    },
    side: { before: 'left-12', after: 'right-12' },
  },
  defaultVariants: { side: 'before', labelSize: 'md' },
});

/** The divider: a 2px full-height line in the thumb colour with a 0.5px edge, the same at every position; focus adds the ring. */
export const compareViewDividerVariants = cva(
  'absolute top-0 bottom-0 left-(--split) z-20 w-2 -translate-x-1/2 cursor-ew-resize touch-none bg-control-thumb shadow-[0_0_0_0.5px_var(--cs-color-swatch-edge),var(--cs-elevation-2)] outline-none focus-visible:shadow-focus',
);

/** The handle: a 28px thumb circle centred on the line with the two direction chevrons (secondary, 12px), lifted by elevation 3. */
export const compareViewKnobVariants = cva('pointer-events-none absolute top-1/2 left-1/2 inline-flex size-28 -translate-1/2 items-center justify-center rounded-full bg-control-thumb text-text-secondary shadow-[0_0_0_0.5px_var(--cs-color-swatch-edge),var(--cs-elevation-3)]');
