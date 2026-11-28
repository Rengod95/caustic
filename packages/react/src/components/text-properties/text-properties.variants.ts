import { cva, type VariantProps } from 'class-variance-authority';

// variant is the section container: ghost = none (the specimen, the inspector panel draws it); soft = neutral.well fill;
// outline = border.subtle hairline; solid = surface.raised fill; the three containers pad 12px. size steps the row gap;
// the composed controls stay xs. The style-runs notice (textPropertiesNoticeVariants) is warning by default; its `status` prop sets a neutral look instead.
export const textPropertiesVariants = cva('flex min-w-0 flex-col gap-8 font-ui', {
  variants: {
    variant: {
      ghost: '',
      soft: 'bg-bg-sunken p-12',
      outline: 'p-12 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      solid: 'bg-surface-raised p-12',
    },
    size: { xs: 'gap-4', sm: 'gap-6', md: '', lg: 'gap-12' },
      // The default key keeps the component's own corner (''); every other key sets that token (the radiusClass names of common-props.ts, written out so Tailwind, which scans ./components only, generates them).
      radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
  },
  defaultVariants: { variant: 'ghost', size: 'md', radius: 'none' },
});

export const textPropertiesTwoColumnVariants = cva('grid grid-cols-2 gap-6');

export const textPropertiesRowVariants = cva('flex items-center justify-between gap-8');

export const textPropertiesNoticeVariants = cva('grid grid-cols-[auto_1fr] gap-8 rounded-md px-10 py-8 text-caption text-text', {
  variants: { status: { warning: 'bg-warning-wash', neutral: 'bg-surface-muted' } },
  defaultVariants: { status: 'warning' },
});

export const textPropertiesNoticeIconVariants = cva('mt-2 inline-flex size-icon-sm [&_svg]:size-full', {
  variants: { status: { warning: 'text-warning-text', neutral: 'text-text' } },
  defaultVariants: { status: 'warning' },
});

export type TextPropertiesVariantProps = VariantProps<typeof textPropertiesVariants>;
