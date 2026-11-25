import { cva, type VariantProps } from 'class-variance-authority';

// tone sets --tone-soft and --tone-text, the style-runs notice (warning by default). variant is the section container:
// ghost = none (the specimen, the inspector panel draws it); soft = neutral.well fill; outline = border.subtle hairline;
// solid = surface.raised fill; the three containers pad 12px. size steps the row gap; the composed controls stay xs.
export const textPropertiesVariants = cva('flex min-w-0 flex-col gap-8 font-ui', {
  variants: {
    tone: {
      neutral: '[--tone-soft:var(--cs-color-surface-muted)] [--tone-text:var(--cs-color-text)]',
      accent: '[--tone-soft:var(--cs-color-surface-muted)] [--tone-text:var(--cs-color-text)]',
      success: '[--tone-soft:var(--cs-color-success-wash)] [--tone-text:var(--cs-color-success-text)]',
      warning: '[--tone-soft:var(--cs-color-warning-wash)] [--tone-text:var(--cs-color-warning-text)]',
      danger: '[--tone-soft:var(--cs-color-danger-wash)] [--tone-text:var(--cs-color-danger-text)]',
      info: '[--tone-soft:var(--cs-color-info-wash)] [--tone-text:var(--cs-color-info-text)]',
      agent: '[--tone-soft:var(--cs-color-surface-muted)] [--tone-text:var(--cs-color-text-secondary)]',
    },
    variant: {
      ghost: '',
      soft: 'bg-bg-sunken p-12',
      outline: 'p-12 shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      solid: 'bg-surface-raised p-12',
    },
    size: { xs: 'gap-4', sm: 'gap-6', md: '', lg: 'gap-12' },
      // The default key keeps the component's own corner and shadow (''); every other key sets that token (the radiusClass / shadowClass names of common-props.ts, written out so Tailwind, which scans ./components only, generates them).
      radius: { none: '', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { tone: 'warning', variant: 'ghost', size: 'md', radius: 'none', shadow: 'none' },
});

export const textPropertiesTwoColumnVariants = cva('grid grid-cols-2 gap-6');

export const textPropertiesRowVariants = cva('flex items-center justify-between gap-8');

export const textPropertiesNoticeVariants = cva('grid grid-cols-[auto_1fr] gap-8 rounded-md bg-(--tone-soft) px-10 py-8 text-caption text-text');

export const textPropertiesNoticeIconVariants = cva('mt-2 inline-flex size-icon-sm text-(--tone-text) [&_svg]:size-full');

export type TextPropertiesVariantProps = VariantProps<typeof textPropertiesVariants>;
