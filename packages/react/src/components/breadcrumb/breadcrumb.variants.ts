import { cva } from 'class-variance-authority';

// Common props (lib/common-props.ts); each axis' default is the trail's own look and adds no class:
//   variant / tone  the current page: ghost = plain primary text (own); solid / soft / outline draw it as a chip in the tone.
//                   A tone also colours the separators (graphic step; neutral = neutral.graphic, own).
//   radius          the item and current-page corners (sm); shadow the current-page chip (flat).
//   size            type and padding: xs ui-xs · sm ui-sm · md ui (own) · lg ui-lg.
export const breadcrumbVariants = cva('flex flex-wrap items-center font-ui', {
  variants: { size: { xs: 'gap-2 text-caption', sm: 'gap-4 text-small font-medium', md: 'gap-4 text-body', lg: 'gap-6 text-body font-medium' } },
  defaultVariants: { size: 'md' },
});

/** Item and current-page padding by size (md = the own 3px 6px). */
const pad = { xs: 'px-4 py-2', sm: 'px-6 py-2', md: 'px-6 py-4', lg: 'px-8 py-4' } as const;

/** Item and current-page radius (sm is the own radius; it adds no class). */
const corner = {
  none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: '', md: 'rounded-sm', lg: 'rounded-md',
  xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
} as const;

// The ancestor just before the current page takes text.secondary (owner 2026-10-27, A): the likeliest step back stands out
// from the tertiary trail. Hover still lifts every item to primary.
export const breadcrumbItem = cva(
  'inline-flex items-center gap-6 rounded-sm text-text-tertiary no-underline outline-none transition-control group-data-[parent=true]/crumb:not-hover:text-text-secondary hover:bg-fill-hover hover:text-text focus-visible:shadow-focus',
  { variants: { size: pad, radius: corner }, defaultVariants: { size: 'md', radius: 'sm' } },
);

export const breadcrumbIcon = cva('inline-flex size-icon-sm flex-none items-center justify-center [&_svg]:size-full');

export const breadcrumbSeparator = cva('inline-flex size-icon-sm flex-none items-center justify-center [&_svg]:size-full', {
  variants: {
    tone: {
      neutral: 'text-text-tertiary', accent: 'text-text', success: 'text-success', warning: 'text-warning',
      danger: 'text-danger', info: 'text-info', agent: 'text-text-tertiary',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

export const breadcrumbCurrent = cva('rounded-sm font-medium text-text', {
  variants: {
    variant: { solid: '', soft: '', outline: '', ghost: '' },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    size: pad,
    radius: {
      none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: '', md: 'rounded-sm', lg: 'rounded-md',
      xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full',
    },
    shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  compoundVariants: [
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-inverse text-text-inverse' },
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
    { variant: 'ghost', tone: 'accent', className: 'bg-transparent text-text shadow-none' },
    { variant: 'ghost', tone: 'success', className: 'bg-transparent text-success-text shadow-none' },
    { variant: 'ghost', tone: 'warning', className: 'bg-transparent text-warning-text shadow-none' },
    { variant: 'ghost', tone: 'danger', className: 'bg-transparent text-danger-text shadow-none' },
    { variant: 'ghost', tone: 'info', className: 'bg-transparent text-info-text shadow-none' },
    { variant: 'ghost', tone: 'agent', className: 'bg-transparent text-text-secondary shadow-none' },
  ],
  defaultVariants: { variant: 'ghost', tone: 'neutral', size: 'md', radius: 'sm', shadow: 'none' },
});
