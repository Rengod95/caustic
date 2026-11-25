import { cva, type VariantProps } from 'class-variance-authority';

// Common props (lib/common-props.ts); each axis' default is the avatar's own look and adds no class:
//   variant / tone  solid with tone neutral = the identity colour (own: color picks the hue). Any other tone, or the soft /
//                   outline / ghost variants, replace the identity fill: solid = tone solid with on initials, soft = tone soft,
//                   outline = a 1px tone border on no fill, ghost = the initials alone in the tone text.
//   radius / shadow the circle (full) and its elevation (none: flat, no ring; owner 2026-10-27 dropped the 2px cut-out ring).
export const avatarVariants = cva('relative inline-grid shrink-0 select-none place-items-center rounded-full font-ui', {
  variants: {
    kind: { person: '', agent: 'bg-surface' },
    // Identity family: each hue's solid 9 per mode with its own on colour for the initials.
    color: {
      coral: 'bg-category-coral text-category-coral-ink',
      iris: 'bg-category-blue text-category-blue-ink',
      mint: 'bg-category-green text-category-green-ink',
      amber: 'bg-category-yellow text-category-yellow-ink',
      slate: 'bg-text-tertiary text-text-inverse',
    },
    size: { xs: 'size-avatar-xs text-caption font-semibold', sm: 'size-avatar-sm text-caption font-semibold', md: 'size-avatar-md text-small font-medium', lg: 'size-avatar-lg text-body font-medium' },
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    radius: {
      none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md',
      xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: '',
    },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  compoundVariants: [
    // The agent kind keeps surface.base over the identity colour (color sorts after kind).
    { kind: 'agent', className: 'bg-surface' },
    { variant: 'solid', tone: 'accent', className: 'bg-surface-inverse text-text-inverse' },
    { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
    { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },
    { variant: 'solid', tone: 'agent', className: 'bg-surface-inverse text-text-inverse' },
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted text-text' },
    { variant: 'soft', tone: 'accent', className: 'bg-surface-muted text-text' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text' },
    { variant: 'soft', tone: 'agent', className: 'bg-surface-muted text-text-secondary' },
    { variant: 'outline', tone: 'neutral', className: 'bg-transparent text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'accent', className: 'bg-transparent text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'bg-transparent text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
    { variant: 'outline', tone: 'agent', className: 'bg-transparent text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'ghost', tone: 'neutral', className: 'bg-transparent text-text shadow-none' },
    { variant: 'ghost', tone: 'accent', className: 'bg-transparent text-text shadow-none' },
    { variant: 'ghost', tone: 'success', className: 'bg-transparent text-success-text shadow-none' },
    { variant: 'ghost', tone: 'warning', className: 'bg-transparent text-warning-text shadow-none' },
    { variant: 'ghost', tone: 'danger', className: 'bg-transparent text-danger-text shadow-none' },
    { variant: 'ghost', tone: 'info', className: 'bg-transparent text-info-text shadow-none' },
    { variant: 'ghost', tone: 'agent', className: 'bg-transparent text-text-secondary shadow-none' },
  ],
  defaultVariants: { kind: 'person', color: 'coral', size: 'sm', variant: 'solid', tone: 'neutral', radius: 'full', shadow: 'none' },
});

/** The agent's spectrum core; only the agent kind renders it (P2). It follows the root radius. */
export const avatarCore = cva('absolute inset-4 rounded-[inherit]', {
  variants: { kind: { person: 'hidden', agent: 'spectrum-fill' } },
  defaultVariants: { kind: 'person' },
});
export type AvatarVariantProps = VariantProps<typeof avatarVariants>;
