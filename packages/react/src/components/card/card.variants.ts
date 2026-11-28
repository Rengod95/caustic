import { cva, type VariantProps } from 'class-variance-authority';
import { blockRadiusClass, shadowFlatClass, subtleEdgeClass, type Size, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/** Card size: the common scale (xs, sm, md, lg). */
export type CardSize = Exclude<Size, 'xl'>;

/** The emphasis of the card root, the resting card first. */
export type CardVariant = 'surface' | 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost';

/** Solid card: the text parts take the on-colour set on the root (--card-on). Nested controls keep their own colours. */
const SOLID_PARTS = [
  '[&_[data-slot=card-title]]:text-(--card-on)', '[&_[data-slot=card-description]]:text-(--card-on)',
  '[&_[data-slot=card-body]]:text-(--card-on)', '[&_[data-slot=card-meta]]:text-(--card-on)',
].join(' ');

/**
 * The card root: the one inset and the one gap, stepped by size (xs 8 / 6, sm 12 / 8, md 16 / 10, lg 20 / 12), its
 * radius, its elevation and its emphasis (variant). The edge is a 1px inside line (box-shadow inset), so nothing that
 * paints at the card edge may cover it: a flush card keeps 1px of padding and clips its rows inside the line.
 * - surface (default): surface fill with the 1px inside line (shadow-edge).
 * - solid: ink (surface-inverse with text-inverse), the text parts take the on-colour.
 * - subtle: the soft face with the 1px edge (inset ring).
 * - soft: the soft face, no edge.
 * - outline: no fill, a 1px edge (border; border-strong on hover). The text keeps the same steps as every other variant.
 * - ghost: transparent, no edge.
 */
export const cardVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; variant?: "surface" | "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; radius?: BlockRadius | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined; flush?: boolean | null | undefined; divided?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group/card relative flex min-w-0 flex-col font-ui text-text',
  ],
  {
    variants: {
      size: {
        xs: 'gap-6 p-8',
        sm: 'gap-8 px-inset-compact-x py-inset-compact-y',
        md: 'gap-10 px-inset-regular-x py-inset-regular-y',
        lg: 'gap-12 p-20',
      },
      variant: {
        surface: 'bg-surface',
        solid: `bg-surface-inverse text-text-inverse [--card-on:var(--cs-color-text-inverse)] ${SOLID_PARTS}`,
        subtle: `bg-surface-muted ${subtleEdgeClass.neutral}`,
        soft: 'bg-surface-muted',
        outline: `bg-transparent transition-[box-shadow] duration-quick ease-out ${subtleEdgeClass.neutral} hover:inset-ring-border-strong`,
        ghost: 'bg-transparent',
      },
      radius: blockRadiusClass,
      shadow: shadowFlatClass,
      // flush: no gap and only the 1px edge as padding; the rows run to the line and the card clips them (a list card). divided: a hairline between direct children.
      flush: { true: 'gap-0 overflow-hidden p-px', false: '' },
      divided: { true: '[&>*+*]:border-t [&>*+*]:border-border-subtle', false: '' },
    },
    compoundVariants: [
      // surface: the 1px inside line is the resting edge; an explicit shadow replaces the line
      { variant: 'surface', shadow: 'none', class: 'shadow-edge' },
    ],
    defaultVariants: { size: 'md', variant: 'surface', radius: 'md', shadow: 'none', flush: false, divided: false },
  },
);

/** The static surface card is for reading: its body reads in text. Every other skin keeps text-secondary. */
export const cardReadingVariants: (props?: ClassProp | undefined) => string = cva('[&_[data-slot=card-body]]:text-text');

export const cardHeaderVariants: (props?: ({ headerAlign?: "start" | "center" | null | undefined } & ClassProp) | undefined) => string = cva('flex gap-12', {
  variants: { headerAlign: { start: 'items-start', center: 'items-center' } },
  defaultVariants: { headerAlign: 'start' },
});

/** The leading tile: a square box with the 18px glyph centred in it. */
export const cardIconVariants: (props?: ClassProp | undefined) => string = cva('inline-flex size-card-tile flex-none items-center justify-center rounded-md bg-surface-muted text-text [&_svg]:size-card-glyph');

export const cardTitleVariants: (props?: ClassProp | undefined) => string = cva('block font-ui text-title-sm text-text');

/**
 * The footer sits one spacing step further from the content than the section gap (mt-4 on top of the gap, mt-8 when divided). A divided
 * footer bleeds to the card edge with a negative margin equal to the inset of the card size less the 1px edge, so its
 * hairline stops at the inside line and never crosses it.
 */
export const cardFooterVariants: (props?: ({ footer?: "start" | "end" | "divided" | "block" | null | undefined } & ClassProp) | undefined) => string = cva('flex flex-wrap items-center gap-8', {
  variants: {
    footer: {
      start: 'mt-4',
      end: 'mt-4 justify-end',
      divided: [
        'mt-8 -mx-[calc(var(--spacing-inset-regular-x)-1px)] -mb-[calc(var(--spacing-inset-regular-y)-1px)] border-t border-border-subtle px-inset-regular-x py-12',
        'group-data-[size=xs]/card:-mx-card-bleed-xs group-data-[size=xs]/card:-mb-card-bleed-xs group-data-[size=xs]/card:px-8',
        'group-data-[size=sm]/card:-mx-[calc(var(--spacing-inset-compact-x)-1px)] group-data-[size=sm]/card:-mb-[calc(var(--spacing-inset-compact-y)-1px)] group-data-[size=sm]/card:px-inset-compact-x',
        'group-data-[size=lg]/card:-mx-card-bleed-lg group-data-[size=lg]/card:-mb-card-bleed-lg group-data-[size=lg]/card:px-20',
      ],
      block: 'mt-4 [&>*]:flex-1',
    },
  },
  defaultVariants: { footer: 'start' },
});

export type CardVariantProps = VariantProps<typeof cardVariants>;
export type CardHeaderVariantProps = VariantProps<typeof cardHeaderVariants>;
export type CardFooterVariantProps = VariantProps<typeof cardFooterVariants>;
