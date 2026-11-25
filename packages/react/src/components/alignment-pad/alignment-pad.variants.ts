import { cva, type VariantProps } from 'class-variance-authority';

// Rest is the neutral well; disabled is a colour (disabled fill and edge, marks in disabled slots), not opacity.
// Five common props (lib/common-props.ts); each axis' default is the pad's own look and adds no class:
//   variant / tone  the well: soft = neutral.well with the hairline (own; in another tone its tint), solid = an opaque surface
//                   (surface.base, or the tone soft), outline = the tone border only, ghost = no well. The tone also fills
//                   the selected bars (accent by default: the own look).
//   radius / shadow the well (lg, flat). size: the pad box, lg = the own 96px; md 72, sm 64, xs 48 (dense: cells under 24px).
export const alignmentPadVariants = cva(
  'group/pad grid shrink-0 grid-cols-3 grid-rows-3 rounded-md bg-bg-sunken font-ui shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] aria-disabled:pointer-events-none aria-disabled:bg-surface-muted aria-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  {
    variants: {
      variant: { solid: '', soft: '', outline: '', ghost: '' },
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      radius: {
        none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: '',
        xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
      },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
      size: { xs: 'size-48 gap-px p-4', sm: 'size-64 gap-2 p-4', md: 'size-72 gap-2 p-6', lg: 'size-pad-box gap-2 p-6' },
    },
    compoundVariants: [
      { variant: 'solid', tone: 'neutral', className: 'bg-surface' },
      { variant: 'solid', tone: 'accent', className: 'bg-surface-muted' },
      { variant: 'solid', tone: 'success', className: 'bg-success-wash' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'solid', tone: 'info', className: 'bg-info-wash' },
      { variant: 'solid', tone: 'agent', className: 'bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
      { variant: 'soft', tone: 'agent', className: 'bg-surface-muted' },
      { variant: 'outline', tone: 'neutral', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'accent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'outline', tone: 'success', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { variant: 'outline', tone: 'agent', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { variant: 'ghost', tone: 'neutral', className: 'bg-transparent shadow-none' },
      { variant: 'ghost', tone: 'accent', className: 'bg-transparent shadow-none' },
      { variant: 'ghost', tone: 'success', className: 'bg-transparent shadow-none' },
      { variant: 'ghost', tone: 'warning', className: 'bg-transparent shadow-none' },
      { variant: 'ghost', tone: 'danger', className: 'bg-transparent shadow-none' },
      { variant: 'ghost', tone: 'info', className: 'bg-transparent shadow-none' },
      { variant: 'ghost', tone: 'agent', className: 'bg-transparent shadow-none' },
    ],
    defaultVariants: { variant: 'soft', tone: 'accent', radius: 'lg', shadow: 'none', size: 'lg' },
  },
);

// The selected cell is the current-position thumb (owner 2026-10-27, B): control.raised with the control edge, as the
// segmented thumb, so the bars do not have to carry the selection alone at small sizes. Focus keeps the edge; a disabled
// pad drops the thumb.
export const alignmentPadCell = cva([
  'group grid cursor-pointer place-items-center rounded-xs bg-transparent outline-none focus-visible:shadow-focus transition-control',
  'aria-checked:bg-surface-raised aria-checked:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  'aria-checked:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
  'group-aria-disabled/pad:aria-checked:bg-transparent group-aria-disabled/pad:aria-checked:shadow-none',
]);

// Off: a dot (neutral graphic); hovering an off cell previews the selection colour on the dot (owner 2026-10-27, A): the
// tone graphic step (neutral: text.secondary, as the ink bars have no graphic step). On: three bars along the flow in accent solid; the centre bar is the mark, the other two are its pseudo-elements.
export const alignmentPadMark = cva('relative block transition-colors duration-quick ease-standard', {
  variants: {
    checked: {
      false: 'size-4 rounded-full bg-text-tertiary group-aria-disabled/pad:bg-border-subtle',
      true: 'rounded-xs bg-surface-inverse before:absolute before:rounded-xs before:bg-surface-inverse after:absolute after:rounded-xs after:bg-surface-inverse group-aria-disabled/pad:bg-text-disabled group-aria-disabled/pad:before:bg-text-disabled group-aria-disabled/pad:after:bg-text-disabled',
    },
    orientation: { row: '', column: '' },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
  },
  compoundVariants: [
    // Hover preview on an off dot: the tone graphic.
    { checked: false, tone: 'neutral', className: 'group-hover:bg-text-secondary' },
    { checked: false, tone: 'accent', className: 'group-hover:bg-text' },
    { checked: false, tone: 'success', className: 'group-hover:bg-success' },
    { checked: false, tone: 'warning', className: 'group-hover:bg-warning' },
    { checked: false, tone: 'danger', className: 'group-hover:bg-danger' },
    { checked: false, tone: 'info', className: 'group-hover:bg-info' },
    { checked: false, tone: 'agent', className: 'group-hover:bg-text-tertiary' },
    // The selected bars take the tone solid (accent is the own look, in the checked base).
    { checked: true, tone: 'neutral', className: 'bg-surface-inverse before:bg-surface-inverse after:bg-surface-inverse' },
    { checked: true, tone: 'success', className: 'bg-success-solid before:bg-success-solid after:bg-success-solid' },
    { checked: true, tone: 'warning', className: 'bg-warning-solid before:bg-warning-solid after:bg-warning-solid' },
    { checked: true, tone: 'danger', className: 'bg-danger-solid before:bg-danger-solid after:bg-danger-solid' },
    { checked: true, tone: 'info', className: 'bg-info-solid before:bg-info-solid after:bg-info-solid' },
    { checked: true, tone: 'agent', className: 'bg-surface-inverse before:bg-surface-inverse after:bg-surface-inverse' },
    { checked: true, orientation: 'row', className: 'h-12 w-2 before:-left-4 before:h-12 before:w-2 after:-right-4 after:h-12 after:w-2' },
    { checked: true, orientation: 'column', className: 'h-2 w-12 before:-top-4 before:h-2 before:w-12 after:-bottom-4 after:h-2 after:w-12' },
  ],
  defaultVariants: { checked: false, orientation: 'row', tone: 'accent' },
});

export type AlignmentPadVariantProps = VariantProps<typeof alignmentPadVariants>;
