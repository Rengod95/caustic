import { cva } from 'class-variance-authority';

// Five common props (lib/common-props.ts); each axis' default is the dial's own look and adds no class:
//   variant / tone  the face: soft = neutral.well with the border.default ring (own; in a tone, its tint); solid = an
//                   opaque surface (surface.base, or the tone soft); outline = the tone border, no fill; ghost = no face.
//                   The tone also colours the needle and hub (graphic step; neutral = neutral.graphic, own).
//   radius / shadow the face (full, flat). size: the dial and needle, xs 24 · sm 28 · md 32 (own) · lg 40.
export const angleDialVariants = cva(
  [
    'group/dial relative inline-block shrink-0 cursor-grab touch-none select-none rounded-full bg-bg-sunken align-middle outline-none',
    'shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
    'active:cursor-grabbing focus-visible:shadow-focus transition-control',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      variant: { solid: '', soft: '', outline: '', ghost: '' },
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      radius: {
        none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
        xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: '',
      },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
      size: { xs: 'size-control-sm', sm: 'size-control-md', md: 'size-control-lg', lg: 'size-control-xl' },
    },
    compoundVariants: [
      { variant: 'solid', tone: 'neutral', className: 'bg-surface' },
      { variant: 'solid', tone: 'accent', className: 'bg-surface-muted' },
      { variant: 'solid', tone: 'success', className: 'bg-success-wash' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'solid', tone: 'info', className: 'bg-info-wash' },
      { variant: 'solid', tone: 'agent', className: 'bg-surface-muted' },
      { variant: 'soft', tone: 'accent', className: 'bg-surface-muted' },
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
    defaultVariants: { variant: 'soft', tone: 'neutral', radius: 'full', shadow: 'none', size: 'md' },
  },
);

/** Needle and hub colour: the tone graphic (neutral = neutral.graphic); disabled.text when disabled. */
const markTone = {
  neutral: 'bg-text-tertiary', accent: 'bg-text', success: 'bg-success', warning: 'bg-warning',
  danger: 'bg-danger', info: 'bg-info', agent: 'bg-text-tertiary',
} as const;

// While the dial has keyboard focus the needle and hub take accent.graphic (owner 2026-10-27, proposal B): the part that
// answers the arrow keys is marked, not only ringed.
export const angleDialNeedleVariants = cva(
  'pointer-events-none absolute top-1/2 left-1/2 h-2 origin-left rounded-xs transition-colors duration-quick ease-standard group-focus-visible/dial:bg-text in-data-[disabled]:bg-text-disabled [transform:rotate(calc(var(--dial-angle)_-_90deg))]',
  {
    variants: {
      tone: markTone,
      size: { xs: 'w-8', sm: 'w-8', md: 'w-10', lg: 'w-14' },
    },
    defaultVariants: { tone: 'neutral', size: 'md' },
  },
);

export const angleDialHubVariants = cva(
  'pointer-events-none absolute top-1/2 left-1/2 size-4 -translate-1/2 rounded-full transition-colors duration-quick ease-standard group-focus-visible/dial:bg-text in-data-[disabled]:bg-text-disabled',
  { variants: { tone: markTone }, defaultVariants: { tone: 'neutral' } },
);

/** Quarter ticks (owner 2026-10-27, proposal A): 1 × 3px border.strong marks just inside the face at 0, 90, 180 and 270°,
 *  so the quarter angles read without the field. disabled.border when disabled. */
export const angleDialTickVariants = cva('pointer-events-none absolute bg-border-strong in-data-[disabled]:bg-border-subtle', {
  variants: {
    at: {
      0: 'top-2 left-1/2 h-3 w-px -translate-x-1/2',
      90: 'top-1/2 right-2 h-px w-3 -translate-y-1/2',
      180: 'bottom-2 left-1/2 h-3 w-px -translate-x-1/2',
      270: 'top-1/2 left-2 h-px w-3 -translate-y-1/2',
    },
  },
  defaultVariants: { at: 0 },
});
