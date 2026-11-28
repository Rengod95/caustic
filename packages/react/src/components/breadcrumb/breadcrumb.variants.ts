import { cva } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Common props (lib/common-props.ts); each axis' default is the trail's own look and adds no class:
//   variant  the face of the whole row (the nav): ghost = no face (own); soft = a muted surface; outline = a 1px border;
//            solid = a raised bar (surface, hairline and a small elevation; the elevation belongs to this variant).
//   radius   the item corners (sm, the own look); the row takes the corner one step up (rowCorner).
//   size     type and padding: xs ui-xs, sm ui-sm, md ui (own), lg ui-lg.

/** The row corner for an item corner: one step up. xs and xl hold (xl has no step above it). */
const rowCorner: Record<BlockRadius, string> = {
  none: blockRadiusClass.none, xs: blockRadiusClass.xs, sm: blockRadiusClass.md, md: blockRadiusClass.lg, lg: blockRadiusClass.xl, xl: blockRadiusClass.xl,
};

export const breadcrumbVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva('flex flex-wrap items-center font-ui', {
  variants: {
    variant: {
      ghost: '',
      soft: 'bg-surface-muted p-2',
      outline: 'bg-transparent p-2 shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      solid: 'bg-surface p-2 shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-elevation-sm)]',
    },
    size: { xs: 'gap-2 text-caption', sm: 'gap-4 text-small font-medium', md: 'gap-4 text-body', lg: 'gap-6 text-body font-medium' },
    radius: rowCorner,
  },
  defaultVariants: { variant: 'ghost', size: 'md', radius: 'sm' },
});

/** Item and current-page padding by size (md = the own 3px 6px). */
const pad = { xs: 'px-4 py-2', sm: 'px-6 py-2', md: 'px-6 py-4', lg: 'px-8 py-4' } as const;

// The ancestor just before the current page takes text.secondary (owner 2026-10-27, A): the likeliest step back stands out
// from the tertiary trail. Hover still lifts every item to primary.
export const breadcrumbItem: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva(
  'inline-flex items-center gap-6 text-text-tertiary no-underline outline-none transition-control group-data-[parent=true]/crumb:not-hover:text-text-secondary hover:bg-fill-hover hover:text-text focus-visible:shadow-focus',
  { variants: { size: pad, radius: blockRadiusClass }, defaultVariants: { size: 'md', radius: 'sm' } },
);

export const breadcrumbIcon: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-sm flex-none items-center justify-center [&_svg]:size-full');

export const breadcrumbSeparator: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-sm flex-none items-center justify-center text-text-tertiary [&_svg]:size-full');

export const breadcrumbCurrent: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva('font-medium text-text', {
  variants: { size: pad, radius: blockRadiusClass },
  defaultVariants: { size: 'md', radius: 'sm' },
});
