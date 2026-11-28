import { cva } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// Layout and typography only: no band or radius. size steps the title (sm title-sm 15, md title 17, lg title-lg 21),
// the count and the description. divided draws the divider token (shadow-divider) under the header and keeps 12px below it.

export const sectionHeaderVariants: (props?: ({ divided?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('flex w-full', {
  variants: { divided: { true: 'pb-12 shadow-divider', false: '' } },
  defaultVariants: { divided: false },
});

/** The kicker: always muted (text-tertiary), uppercase caption type. */
export const sectionHeaderEyebrow: (props?: ClassProp | undefined) => string = cva('font-ui text-caption font-medium uppercase text-text-tertiary');

export const sectionHeaderTitle: (props?: ({ size?: "md" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('font-ui text-text text-balance', {
  variants: { size: { sm: 'text-title-sm', md: 'text-title', lg: 'text-title-lg' } },
  defaultVariants: { size: 'sm' },
});

export const sectionHeaderDescription: (props?: ({ size?: "md" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('max-w-[60ch] font-ui text-text-secondary', {
  variants: { size: { sm: 'text-body', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'sm' },
});

/** The count after the title: regular weight, text-tertiary, one step below the title on the same baseline. */
export const sectionHeaderCount: (props?: ({ size?: "md" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('flex-none font-ui font-normal text-text-tertiary', {
  variants: { size: { sm: 'text-body', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'sm' },
});
