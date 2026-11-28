import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Empty state. Three groups stacked one gap apart: the mark (icon or media), the text (title and
// description) and the actions. The one variant axis is the region's outline: plain (default: no outline,
// no fill) or dashed. The icon is a bare glyph (no tile); tone colours it.
export const emptyStateVariants: (props?: ({ variant?: "dashed" | "plain" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('animate-enter grid w-full justify-items-center px-16 text-center', {
  variants: {
    // plain = no outline or fill (default); dashed = 1px dashed border-strong outline inside the edge.
    variant: {
      plain: '',
      dashed: 'outline-1 -outline-offset-1 outline-dashed outline-border-strong',
    },
    radius: radiusClass,
    // Padding and the gap between the groups (mark, text, actions) step with the size; md is the empty page, sm an empty
    // list result, xs an inline empty region, lg a hero.
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { size: 'xs', className: 'gap-8 px-12 py-12' },
    { size: 'sm', className: 'gap-12 py-20' },
    { size: 'md', className: 'gap-16 py-28' },
    { size: 'lg', className: 'gap-20 py-40' },
  ],
  defaultVariants: { variant: 'plain', radius: 'md', size: 'md' },
});

// The icon: a bare glyph, no tile or fill behind it. icon-md at xs, icon-lg at sm, icon-xl at md and lg. The tone colours it.
export const emptyStateIcon: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex flex-none items-center justify-center', {
  variants: {
    size: {
      xs: 'size-icon-md [&_svg]:size-icon-md',
      sm: 'size-icon-lg [&_svg]:size-icon-lg',
      md: 'size-icon-xl [&_svg]:size-icon-xl',
      lg: 'size-icon-xl [&_svg]:size-icon-xl',
    },
    tone: {
      neutral: 'text-text-secondary',
      success: 'text-success-text',
      warning: 'text-warning-text',
      danger: 'text-danger-text',
      info: 'text-info-text',
    },
  },
  defaultVariants: { size: 'md', tone: 'neutral' },
});

/** The title: sans in the root ink. md is one step up from title-sm; lg follows; xs keeps the list step. */
export const emptyStateTitle: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('text-text', {
  variants: {
    size: { xs: 'text-body font-medium', sm: 'text-title-sm', md: 'text-title-sm', lg: 'text-title-lg' },
  },
  defaultVariants: { size: 'md' },
});

/** Reason and next step: secondary body text at 40ch. */
export const emptyStateDescription: (props?: ClassProp | undefined) => string = cva('m-0 max-w-[40ch] text-body text-text-secondary');

/** Title and description: one group, tighter than the gap between the groups. */
export const emptyStateText: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid justify-items-center', {
  variants: { size: { xs: 'gap-2', sm: 'gap-4', md: 'gap-4', lg: 'gap-6' } },
  defaultVariants: { size: 'md' },
});

/** Media in place of the icon: icons and images in a centred row. Icons take text-secondary at the size's icon step. */
export const emptyStateMedia: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('flex items-center justify-center text-text-secondary', {
  variants: {
    size: {
      xs: 'gap-6 [&_img]:max-h-control-md [&_svg]:size-icon-md',
      sm: 'gap-8 [&_img]:max-h-control-lg [&_svg]:size-icon-lg',
      md: 'gap-8 [&_img]:max-h-control-2xl [&_svg]:size-icon-xl',
      lg: 'gap-12 [&_img]:max-h-control-2xl [&_svg]:size-icon-xl',
    },
  },
  defaultVariants: { size: 'md' },
});

/** One to three buttons, centred, wrapping, 8px gap. */
export const emptyStateActions: (props?: ClassProp | undefined) => string = cva('flex flex-wrap items-center justify-center gap-8');

export type EmptyStateVariantProps = VariantProps<typeof emptyStateVariants>;
