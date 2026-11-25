import { cva, type VariantProps } from 'class-variance-authority';

// Five common props (lib/common-props.ts). Each axis' default is the group's own look and adds no class:
//   variant / tone  the track: soft neutral = the own neutral.track; soft in a tone = its tint; solid = an opaque surface
//                   (surface.base, or the tone soft); outline = a 1px tone border, no fill; ghost = no track.
//   radius / shadow the track (lg, flat); size steps the items that set no size of their own (IconButton / Button
//                   xs 24 · sm 28 · md 32 · lg 40) and the separator.
// density stays its own axis: the track padding (regular 2px, tight 1px) and, at tight, 14px icons in the items.
// A ghost item hovers as a raised shape lifted off the track (control.raised + the control edge; owner 2026-10-27, B,
// from align-bar): neutral.hover sits too close to the track fill to read.
export const buttonGroupVariants = cva(
  [
    'inline-flex items-stretch gap-px rounded-md bg-fill-pressed font-ui',
    // Items nest in the track: md = the track radius minus its padding (Buttons alone are one step rounder).
    '*:data-[slot=button-group-item]:rounded-sm',
    '*:data-[variant=ghost]:hover:bg-surface-raised *:data-[variant=ghost]:hover:text-text',
    '*:data-[variant=ghost]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  ],
  {
    variants: {
      density: { regular: 'p-2', tight: 'p-px [&_[data-slot=icon-button-icon]]:size-icon-sm' },
      variant: { solid: '', soft: '', outline: '', ghost: '' },
      tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
      radius: {
        none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: '',
        xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
      },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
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
    defaultVariants: { density: 'regular', variant: 'soft', tone: 'neutral', radius: 'lg', shadow: 'none' },
  },
);

/** Vertical hairline between two runs of actions: the divider role (PROPOSAL E15). Its height follows the items.
 *  6px each side (owner 2026-10-27, A, from align-bar) so the two groups read apart. */
export const buttonGroupSeparatorVariants = cva('mx-6 my-4 w-px self-center bg-border', {
  variants: { size: { xs: 'h-16', sm: 'h-20', md: 'h-24', lg: 'h-32' } },
  defaultVariants: { size: 'md' },
});

export type ButtonGroupVariantProps = Pick<VariantProps<typeof buttonGroupVariants>, 'density'>;
