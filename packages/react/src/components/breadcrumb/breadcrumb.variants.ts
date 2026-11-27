import { cva } from 'class-variance-authority';

// Common props (lib/common-props.ts); each axis' default is the trail's own look and adds no class:
//   variant  the face of the whole row (the nav): ghost = no face (own); soft = a muted surface; outline = a 1px border;
//            solid = a raised bar (surface, hairline and a small shadow; the shadow belongs to this variant, there is no shadow prop).
//   radius   the item corners and, one step up, the row corners (sm).
//   size     type and padding: xs ui-xs · sm ui-sm · md ui (own) · lg ui-lg.
export const breadcrumbVariants = cva('flex flex-wrap items-center font-ui', {
  variants: {
    variant: {
      ghost: '',
      soft: 'bg-surface-muted p-2',
      outline: 'bg-transparent p-2 shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      solid: 'bg-surface p-2 shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-elevation-1)]',
    },
    size: { xs: 'gap-2 text-caption', sm: 'gap-4 text-small font-medium', md: 'gap-4 text-body', lg: 'gap-6 text-body font-medium' },
    radius: {
      none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-md', md: 'rounded-md', lg: 'rounded-lg',
      xl: 'rounded-lg', '2xl': 'rounded-xl', '3xl': 'rounded-xl', '4xl': 'rounded-xl', full: 'rounded-full',
    },
  },
  defaultVariants: { variant: 'ghost', size: 'md', radius: 'sm' },
});

/** Item and current-page padding by size (md = the own 3px 6px). */
const pad = { xs: 'px-4 py-2', sm: 'px-6 py-2', md: 'px-6 py-4', lg: 'px-8 py-4' } as const;

/** Item radius (sm is the own radius; it adds no class). */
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

export const breadcrumbSeparator = cva('inline-flex size-icon-sm flex-none items-center justify-center text-text-tertiary [&_svg]:size-full');

export const breadcrumbCurrent = cva('rounded-sm font-medium text-text', {
  variants: { size: pad, radius: corner },
  defaultVariants: { size: 'md', radius: 'sm' },
});
