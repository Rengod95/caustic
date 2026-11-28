import { cva } from 'class-variance-authority';
import { radiusClass, shadowClass, subtleEdgeClass, type Tone } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Toast on foundation 2.0 (FOUNDATION elevation, D8). A toast floats, so it takes one height shadow and no edge: an opaque
// surface-raised panel (shadow-md by default, shadow-lg for a larger one). tone colours only the status glyph, in the
// status -text token; neutral is plain text with no glyph. The one surface has no tone fill.
// Enter (gentle, ease-out) rises 8px in from the starting style; exit (swift, shorter) drops 4px when Toaster sets
// data-state=closed. The store removes the toast after the same swift duration (toast.store.ts reads it). Reduced
// motion is global, so no variant is needed.
export const toastVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | null | undefined; tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; action?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'flex min-w-0 items-center font-ui text-text',
    'transition-[opacity,translate] duration-gentle ease-out starting:translate-y-8 starting:opacity-0',
    'data-[state=closed]:translate-y-4 data-[state=closed]:opacity-0 data-[state=closed]:duration-swift data-[state=closed]:ease-out',
  ],
  {
    variants: {
      // Look only (D8): solid = the raised panel (default); subtle = the tone wash with a 1px inside edge; soft = the tone
      // wash; outline = the raised panel with a 1px rim in the tone's edge colour. A floating panel is never see-through, so
      // there is no ghost.
      variant: { solid: 'bg-surface-raised', subtle: '', soft: '', outline: 'bg-surface-raised' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // A trailing xs button (action or close) ends the row: the end padding drops 4px so the button sits concentric with the corner.
      action: { true: '', false: '' },
      size: {
        xs: 'min-h-32 gap-6 py-4 ps-8 text-small font-medium',
        sm: 'min-h-40 gap-8 py-6 ps-10 text-body',
        md: 'min-h-48 gap-8 py-8 ps-12 text-body',
        lg: 'min-h-64 gap-10 py-10 ps-14 text-body font-medium',
      },
      radius: radiusClass,
      shadow: shadowClass,
    },
    compoundVariants: [
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
      { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
      { variant: 'outline', tone: 'neutral', className: 'inset-ring inset-ring-border' },
      { variant: 'outline', tone: 'success', className: 'inset-ring inset-ring-success-edge' },
      { variant: 'outline', tone: 'warning', className: 'inset-ring inset-ring-warning-edge' },
      { variant: 'outline', tone: 'danger', className: 'inset-ring inset-ring-danger-edge' },
      { variant: 'outline', tone: 'info', className: 'inset-ring inset-ring-info-edge' },
      { size: 'xs', action: false, className: 'pe-8' },
      { size: 'xs', action: true, className: 'pe-4' },
      { size: 'sm', action: false, className: 'pe-10' },
      { size: 'sm', action: true, className: 'pe-6' },
      { size: 'md', action: false, className: 'pe-12' },
      { size: 'md', action: true, className: 'pe-8' },
      { size: 'lg', action: false, className: 'pe-14' },
      { size: 'lg', action: true, className: 'pe-10' },
    ],
    defaultVariants: { variant: 'solid', tone: 'neutral', action: false, size: 'md', radius: 'md', shadow: 'md' },
  },
);

/** The text block: a mark column and the title/detail column, 8px apart (10 at lg). */
export const toastMain: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start break-keep wrap-anywhere', {
  variants: {
    size: { xs: 'gap-x-8', sm: 'gap-x-8', md: 'gap-x-8', lg: 'gap-x-10' },
  },
  defaultVariants: { size: 'md' },
});

/** The status mark: a bare glyph in the status text colour (no fill), in a box as tall as the title line (align start) or as the whole text block (align center). neutral has no mark. */
export const toastMark: (props?: ({ tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; align?: "start" | "center" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid flex-none place-items-center', {
  variants: {
    tone: { neutral: '', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text' },
    // start: the box is the first text line, so the glyph centres on the title. center: the box spans the whole text block (title and detail) and the glyph centres on it.
    align: { start: '', center: 'row-span-2 self-center' },
    size: {
      xs: '[&_svg]:size-icon-sm',
      sm: '[&_svg]:size-icon-md',
      md: '[&_svg]:size-icon-md',
      lg: '[&_svg]:size-icon-lg',
    },
  },
  compoundVariants: [
    { align: 'start', size: ['xs', 'sm', 'md'], className: 'h-line-body' },
    { align: 'start', size: 'lg', className: 'h-20' },
  ],
  defaultVariants: { tone: 'success', align: 'start', size: 'md' },
});

export const toastViewport: (props?: ClassProp | undefined) => string = cva(
  'fixed end-16 bottom-16 z-(--cs-z-toast) grid w-toast-w max-w-full gap-8',
);

/** Toast tone: the 2.0 status tones (neutral is plain text, no glyph). success is the default. */
export type ToastTone = Tone;
