import { cva } from 'class-variance-authority';
import type { Tone2 } from '../../lib/common-props.ts';

// Toast on foundation 2.0 (FOUNDATION 깊이, D8). A toast floats, so it takes one height shadow and no edge: an opaque
// surface-raised panel (shadow-md by default, shadow-lg for a larger one). tone colours only the status glyph, in the
// status -text token; neutral is plain text with no glyph. The one surface has no tone fill, so every 1.0 variant
// (glass, solid, soft, outline, ghost) reads as this surface.
// Enter (gentle, ease-out) rises 8px in from the starting style; exit (swift, shorter) drops 4px when Toaster sets
// data-state=closed. The store removes the toast after the same swift duration (toast.store.ts reads it). Reduced
// motion is global, so no variant is needed.
export const toastVariants = cva(
  [
    'flex min-w-0 items-center bg-surface-raised font-ui text-text',
    'transition-[opacity,translate] duration-gentle ease-out starting:translate-y-8 starting:opacity-0',
    'data-[state=closed]:translate-y-4 data-[state=closed]:opacity-0 data-[state=closed]:duration-swift data-[state=closed]:ease-out',
  ],
  {
    variants: {
      // A trailing xs button (action or close) ends the row: the end padding drops 4px so the button sits concentric with the corner.
      action: { true: '', false: '' },
      size: {
        xs: 'min-h-32 gap-6 py-4 ps-8 text-small font-medium',
        sm: 'min-h-40 gap-8 py-6 ps-10 text-body',
        md: 'min-h-48 gap-8 py-8 ps-12 text-body',
        lg: 'min-h-64 gap-10 py-10 ps-14 text-body font-medium',
      },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      { size: 'xs', action: false, className: 'pe-8' },
      { size: 'xs', action: true, className: 'pe-4' },
      { size: 'sm', action: false, className: 'pe-10' },
      { size: 'sm', action: true, className: 'pe-6' },
      { size: 'md', action: false, className: 'pe-12' },
      { size: 'md', action: true, className: 'pe-8' },
      { size: 'lg', action: false, className: 'pe-14' },
      { size: 'lg', action: true, className: 'pe-10' },
    ],
    defaultVariants: { action: false, size: 'md', radius: 'md', shadow: 'md' },
  },
);

/** The text block: a mark column and the title/detail column, 6px apart (8 at lg). */
export const toastMain = cva('grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start break-keep wrap-anywhere', {
  variants: {
    size: { xs: 'gap-x-6', sm: 'gap-x-6', md: 'gap-x-6', lg: 'gap-x-8' },
  },
  defaultVariants: { size: 'md' },
});

/** The status mark: a bare glyph in the status text colour (no fill), in a box as tall as the title line. neutral has no mark. */
export const toastMark = cva('grid flex-none place-items-center', {
  variants: {
    tone: { neutral: '', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text' },
    size: {
      xs: 'h-18 [&_svg]:size-icon-sm',
      sm: 'h-18 [&_svg]:size-icon-md',
      md: 'h-18 [&_svg]:size-icon-md',
      lg: 'h-20 [&_svg]:size-icon-lg',
    },
  },
  defaultVariants: { tone: 'success', size: 'md' },
});

export const toastViewport = cva(
  'fixed end-16 bottom-16 z-(--cs-z-toast) grid w-toast-w max-w-full gap-8',
);

/** @deprecated 1.0 tones, removed in phase 5. accent becomes info (plain news with the info glyph); agent has no 2.0 mark and becomes neutral. */
export type ToastLegacyTone = 'accent' | 'agent';
/** Toast tone: the 2.0 status tones (neutral is plain text, no glyph) and the deprecated 1.0 tones. success is the default. */
export type ToastTone = Tone2 | ToastLegacyTone;
/** @deprecated 1.0 surfaces, removed in phase 5. Every surface is the one 2.0 surface (surface-raised), so the value has no effect. */
export type ToastVariant = 'glass' | 'solid' | 'soft' | 'outline' | 'ghost';
