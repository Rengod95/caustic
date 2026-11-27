import { cva } from 'class-variance-authority';

// Layout and typography only: no band, tone or radius. size steps the title (sm title-sm 15, md title 17, lg title-lg 21),
// the count and the description. divided draws the divider token (shadow-divider) under the header and keeps 12px below it.

export const sectionHeaderVariants = cva('flex w-full', {
  variants: { divided: { true: 'pb-12 shadow-divider', false: '' } },
  defaultVariants: { divided: false },
});

/** The kicker: always muted (text-tertiary), uppercase caption type. */
export const sectionHeaderEyebrow = cva('font-ui text-caption font-medium uppercase text-text-tertiary');

export const sectionHeaderTitle = cva('font-ui text-text text-balance', {
  variants: { size: { sm: 'text-title-sm', md: 'text-title', lg: 'text-title-lg' } },
  defaultVariants: { size: 'sm' },
});

export const sectionHeaderDescription = cva('max-w-[60ch] font-ui text-text-secondary', {
  variants: { size: { sm: 'text-body', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'sm' },
});

/** The count after the title: regular weight, text-tertiary, one step below the title on the same baseline. */
export const sectionHeaderCount = cva('flex-none font-ui font-normal text-text-tertiary', {
  variants: { size: { sm: 'text-body', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'sm' },
});
