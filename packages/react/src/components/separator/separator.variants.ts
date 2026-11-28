import { cva, type VariantProps } from 'class-variance-authority';
import { sizeNoneClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// A layout primitive: it always stretches to its container (horizontal = the full width, vertical = the full height of the
// flex or grid row it sits in). The look axes are only the line strength and thickness; there is no tone, radius or shadow.
//   variant  solid = the default line (border.default); soft = a lighter line (border.subtle); outline = a stronger line
//            (border.strong)
//   size     line thickness (xs 0.5px, sm and md 1px, lg 2px) and the label type and gap
//   spacing  the space kept on both sides across the line (above and below a horizontal rule, left and right of a vertical one):
//            none 0, xs 4, sm 8, md 12, lg 16, xl 24
export const separatorVariants: (props?: ({ orientation?: "horizontal" | "vertical" | null | undefined; labeled?: boolean | null | undefined; variant?: "outline" | "soft" | "solid" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | "xl" | null | undefined; spacing?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | null | undefined } & ClassProp) | undefined) => string = cva('shrink-0', {
  variants: {
    orientation: {
      horizontal: 'w-full',
      vertical: 'h-full self-stretch',
    },
    labeled: {
      true: 'h-auto flex items-center bg-transparent font-normal text-text-tertiary',
      false: '',
    },
    variant: { solid: '', soft: '', outline: '' },
    size: sizeNoneClass,
    spacing: { none: '', xs: '', sm: '', md: '', lg: '', xl: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', labeled: false, size: 'xs', className: 'h-[0.5px]' },
    { orientation: 'horizontal', labeled: false, size: ['sm', 'md'], className: 'h-px' },
    { orientation: 'horizontal', labeled: false, size: 'lg', className: 'h-2' },
    { orientation: 'vertical', size: 'xs', className: 'w-[0.5px]' },
    { orientation: 'vertical', size: ['sm', 'md'], className: 'w-px' },
    { orientation: 'vertical', size: 'lg', className: 'w-2' },
    { labeled: true, size: 'xs', className: 'gap-6 text-caption font-medium' },
    { labeled: true, size: 'sm', className: 'gap-8 text-caption' },
    { labeled: true, size: 'md', className: 'gap-12 text-small font-medium' },
    { labeled: true, size: 'lg', className: 'gap-16 text-body' },
    { labeled: false, variant: 'solid', className: 'bg-border' },
    { labeled: false, variant: 'soft', className: 'bg-border-subtle' },
    { labeled: false, variant: 'outline', className: 'bg-border-strong' },
    { orientation: 'horizontal', spacing: 'xs', className: 'my-4' },
    { orientation: 'horizontal', spacing: 'sm', className: 'my-8' },
    { orientation: 'horizontal', spacing: 'md', className: 'my-12' },
    { orientation: 'horizontal', spacing: 'lg', className: 'my-16' },
    { orientation: 'horizontal', spacing: 'xl', className: 'my-24' },
    { orientation: 'vertical', spacing: 'xs', className: 'mx-4' },
    { orientation: 'vertical', spacing: 'sm', className: 'mx-8' },
    { orientation: 'vertical', spacing: 'md', className: 'mx-12' },
    { orientation: 'vertical', spacing: 'lg', className: 'mx-16' },
    { orientation: 'vertical', spacing: 'xl', className: 'mx-24' },
  ],
  defaultVariants: { orientation: 'horizontal', labeled: false, variant: 'solid', size: 'md', spacing: 'none' },
});

/** The two flexible lines either side of a label: the same colour and thickness as a plain rule. */
export const separatorLineVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('flex-1', {
  variants: {
    variant: { solid: 'bg-border', soft: 'bg-border-subtle', outline: 'bg-border-strong' },
    size: { xs: 'h-[0.5px]', sm: 'h-px', md: 'h-px', lg: 'h-2' },
  },
  defaultVariants: { variant: 'solid', size: 'md' },
});

/** The label reads as a section heading (owner 2026-10-28, proposal A): uppercase with the caption tracking, like a
 *  SectionHeader eyebrow; the size keeps its type step and the root's text.tertiary. */
export const separatorLabelVariants: (props?: ClassProp | undefined) => string = cva('uppercase tracking-[var(--cs-text-caption-tracking)]');

export type SeparatorVariantProps = VariantProps<typeof separatorVariants>;
