import { cva, type VariantProps } from 'class-variance-authority';

// One surface, three placements and two frames (round 3: Modal folded in, Sheet became a preset over placement).
// - frame "compact": the parts-only centred dialog (padded stack, 10px gap); width steps 280 · 320 · 480 · 640.
// - frame "sectioned": header, scrolling body and footer bands. Used when the title prop is given (the former Modal,
//   width steps 320 · 380 · 480 · 640) and always for the edge placements (the former Sheet).
// The frame is not a prop; Dialog derives it (placement !== 'center' || title given).
// Foundation 2.0: the surface is opaque (surface-raised) and lifted by one height shadow (axis shadow: none, sm, md, lg;
// lg default). Axes: placement, kind, size, radius, shadow. radius unset keeps the placement radius (centre and right: lg
// on every corner; bottom: xl top corners, lg bottom corners); another key rounds every corner with that token.
// The radius variant comes after placement so an explicit key wins (tailwind-merge in cn).
export const dialogVariants = cva(
  'bg-surface-raised text-text outline-none',
  {
    variants: {
      // Motion by placement: a centred dialog fades in at gentle from the centre (scale 0.96); a side sheet slides in from
      // its edge on the drawer curve (enter gentle, exit base).
      placement: {
        center: 'w-full rounded-lg data-[state=open]:animate-enter-dialog data-[state=closed]:animate-exit enter-scale',
        right: 'z-60 inset-y-10 right-10 rounded-lg data-[state=open]:animate-enter-panel data-[state=closed]:animate-exit-panel enter-from-end',
        bottom: 'z-60 inset-x-8 bottom-8 max-h-[70dvh] rounded-t-xl rounded-b-lg data-[state=open]:animate-enter-panel data-[state=closed]:animate-exit-panel enter-from-bottom',
      },
      frame: { compact: 'grid gap-10 px-inset-compact-x py-inset-compact-y', sectioned: 'flex flex-col overflow-hidden' },
      kind: { dialog: '', alert: '' },
      size: { xs: '', sm: '', md: '', lg: '' },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      // Centred widths: the compact frame keeps the Dialog steps (xs adds the compact inset), the sectioned frame the Modal steps.
      { placement: 'center', frame: 'compact', size: 'xs', className: 'max-w-popover-md gap-8 px-10 py-10' },
      { placement: 'center', frame: 'compact', size: 'sm', className: 'max-w-dialog-sm' },
      { placement: 'center', frame: 'sectioned', size: 'xs', className: 'max-w-dialog-sm' },
      { placement: 'center', frame: 'sectioned', size: 'sm', className: 'max-w-modal-sm' },
      { placement: 'center', size: 'md', className: 'max-w-dialog-md' },
      { placement: 'center', size: 'lg', className: 'max-w-dialog-lg' },
    ],
    defaultVariants: { placement: 'center', frame: 'compact', kind: 'dialog', size: 'md', shadow: 'lg' },
  },
);
export type DialogVariantProps = VariantProps<typeof dialogVariants>;

/**
 * Header band of the sectioned frame. Centre: 18px inset, items start (icon tile, heading, close); a hairline only with
 * dividers. Edge: the former Sheet band, padding steps with size, a transparent hairline that shows with dividers
 * (owner 2026-10-28: off by default).
 */
export const dialogHeaderVariants = cva('flex shrink-0', {
  variants: {
    placement: { center: 'items-start gap-12 px-16 pt-16', right: 'items-center gap-10 border-b has-data-[slot=dialog-description]:items-start has-data-[slot=dialog-description]:[&>[data-slot=dialog-close]]:-mt-1', bottom: 'items-center gap-10 border-b has-data-[slot=dialog-description]:items-start has-data-[slot=dialog-description]:[&>[data-slot=dialog-close]]:-mt-1' },
    dividers: { true: 'border-border-subtle', false: 'border-transparent' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { placement: 'center', dividers: true, className: 'border-b pb-14' },
    { placement: ['right', 'bottom'], size: 'xs', className: 'px-10 py-6' },
    { placement: ['right', 'bottom'], size: 'sm', className: 'px-12 py-8' },
    { placement: ['right', 'bottom'], size: 'md', className: 'px-14 py-12' },
    { placement: ['right', 'bottom'], size: 'lg', className: 'px-16 py-14' },
  ],
  defaultVariants: { placement: 'center', dividers: false, size: 'md' },
});

/**
 * Title. Compact frame: title-3. Sectioned centre: title-2. Edge: steps with size; a bottom sheet takes one step up
 * (title-2 at md) next to its 28px top corners.
 */
export const dialogTitleVariants = cva('text-text', {
  variants: {
    placement: { center: '', right: '', bottom: '' },
    frame: { compact: 'text-title-sm', sectioned: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { placement: 'center', frame: 'sectioned', className: 'text-title-sm' },
    { placement: 'right', size: 'xs', className: 'text-body font-medium' },
    { placement: 'right', size: 'sm', className: 'text-title-sm' },
    { placement: 'right', size: 'md', className: 'text-title-sm' },
    { placement: 'right', size: 'lg', className: 'text-title-sm' },
    { placement: 'bottom', size: 'xs', className: 'text-title-sm' },
    { placement: 'bottom', size: 'sm', className: 'text-title-sm' },
    { placement: 'bottom', size: 'md', className: 'text-title-sm' },
    { placement: 'bottom', size: 'lg', className: 'text-title-lg' },
  ],
  defaultVariants: { placement: 'center', frame: 'compact', size: 'md' },
});

/** Description: compact and edge ui-dense; the sectioned centre ui-relaxed (13px / 19). */
export const dialogDescriptionVariants = cva('text-text-secondary', {
  variants: {
    placement: { center: '', right: 'text-body', bottom: 'text-body' },
    frame: { compact: 'text-body', sectioned: '' },
  },
  compoundVariants: [{ placement: 'center', frame: 'sectioned', className: 'text-body' }],
  defaultVariants: { placement: 'center', frame: 'compact' },
});

/**
 * Body: scrolls. Compact: a plain stack inside the padded surface. Sectioned centre: 24px under the heading (owner
 * 2026-10-28; 16 with dividers). Edge: fills the height; half a step under the header without dividers (md 8px).
 */
export const dialogBodyVariants = cva('grid min-h-0 overflow-y-auto', {
  variants: {
    placement: { center: '', right: 'flex-1 content-start', bottom: 'flex-1 content-start' },
    frame: { compact: 'gap-10', sectioned: '' },
    dividers: { true: '', false: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { placement: 'center', frame: 'sectioned', className: 'gap-12 px-16 pb-14' },
    { placement: 'center', frame: 'sectioned', dividers: false, className: 'pt-20' },
    { placement: 'center', frame: 'sectioned', dividers: true, className: 'pt-14' },
    { placement: ['right', 'bottom'], size: 'xs', className: 'gap-8 px-10' },
    { placement: ['right', 'bottom'], size: 'sm', className: 'gap-10 px-12' },
    { placement: ['right', 'bottom'], size: 'md', className: 'gap-12 px-14' },
    { placement: ['right', 'bottom'], size: 'lg', className: 'gap-14 px-16' },
    { placement: ['right', 'bottom'], dividers: true, size: 'xs', className: 'pt-10 pb-10' },
    { placement: ['right', 'bottom'], dividers: true, size: 'sm', className: 'pt-12 pb-12' },
    { placement: ['right', 'bottom'], dividers: true, size: 'md', className: 'pt-14 pb-14' },
    { placement: ['right', 'bottom'], dividers: true, size: 'lg', className: 'pt-16 pb-16' },
    { placement: ['right', 'bottom'], dividers: false, size: 'xs', className: 'pt-2 pb-2' },
    { placement: ['right', 'bottom'], dividers: false, size: 'sm', className: 'pt-4 pb-4' },
    { placement: ['right', 'bottom'], dividers: false, size: 'md', className: 'pt-6 pb-8' },
    { placement: ['right', 'bottom'], dividers: false, size: 'lg', className: 'pt-8 pb-10' },
  ],
  defaultVariants: { placement: 'center', frame: 'compact', dividers: false, size: 'md' },
});

/**
 * Footer. Compact: a 4px top margin puts the actions 16px below the body (12px stack gap + 4; owner 2026-10-27).
 * Sectioned centre: 36px from the body content (body 16 + footer 20; owner 2026-10-28); a hairline only with dividers.
 * Edge: the former Sheet band with a transparent hairline that shows with dividers.
 */
export const dialogFooterVariants = cva('flex items-center justify-end gap-8 [&>[data-slot=button]]:h-control-md', {
  variants: {
    placement: { center: '', right: 'shrink-0 border-t', bottom: 'shrink-0 border-t' },
    frame: { compact: 'mt-4 flex-wrap', sectioned: '' },
    dividers: { true: 'border-border-subtle', false: 'border-transparent' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { placement: 'center', frame: 'sectioned', className: 'shrink-0 px-16 pb-14' },
    { placement: 'center', frame: 'sectioned', dividers: false, className: 'pt-16' },
    { placement: 'center', frame: 'sectioned', dividers: true, className: 'border-t pt-14' },
    { placement: ['right', 'bottom'], size: 'xs', className: 'px-10 py-6' },
    { placement: ['right', 'bottom'], size: 'sm', className: 'px-12 py-8' },
    { placement: ['right', 'bottom'], size: 'md', className: 'px-14 py-10' },
    { placement: ['right', 'bottom'], size: 'lg', className: 'px-16 py-12' },
  ],
  defaultVariants: { placement: 'center', frame: 'compact', dividers: false, size: 'md' },
});
