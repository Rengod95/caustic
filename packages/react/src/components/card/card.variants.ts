import { cva, type VariantProps } from 'class-variance-authority';
import type { Size } from '../../lib/common-props.ts';

/** Card size: the common scale (xs, sm, md, lg). */
export type CardSize = Size;

/** The emphasis of the card root (Card and LinkCard take the same set), the resting card first. */
export type CardVariant = 'surface' | 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost';

/** Solid cards: the text parts take the on-colour set on the root (--card-on). Nested controls keep their own colours. */
const SOLID_PARTS = [
  '[&_[data-slot=card-eyebrow]]:text-(--card-on)', '[&_[data-slot=card-title]]:text-(--card-on)', '[&_[data-slot=card-description]]:text-(--card-on)',
  '[&_[data-slot=card-body]]:text-(--card-on)', '[&_[data-slot=card-meta]]:text-(--card-on)',
  '[&_[data-slot=link-card-arrow]]:text-(--card-on)',
].join(' ');

/**
 * The card root: the one inset and the one gap, stepped by size (xs 8 / 6, sm 12 / 8, md 15 x 14 / 10, lg 20 / 12), its
 * radius, its elevation and its emphasis (variant) with the tone. See the spec for the meaning of each value.
 * - surface (default): surface fill with the 1px inside line (shadow-edge). A non-neutral tone replaces the line with its inset ring.
 * - solid: the tone solid fill, the text parts take the on-colour. neutral is ink (surface-inverse with text-inverse).
 * - subtle: the soft face with the 1px tone edge (inset ring).
 * - soft: the tone wash, no edge.
 * - outline: no fill, a 1px edge (border; border-strong on hover); a tone takes the tone edge. Quieter text.
 * - ghost: transparent, no edge.
 */
export const cardVariants = cva(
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
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        surface: 'bg-surface',
        solid: '',
        subtle: '',
        soft: '',
        outline: 'bg-transparent font-medium transition-[box-shadow] duration-quick ease-out [&_[data-slot=card-title]]:text-body [&_[data-slot=card-description]]:text-text-tertiary',
        ghost: 'bg-transparent',
      },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      // flush: no inset and no gap, the rows run to the edge and the card clips them (a list card). divided: a hairline between direct children.
      flush: { true: 'gap-0! overflow-hidden p-0!', false: '' },
      divided: { true: '[&>*+*]:border-t [&>*+*]:border-border-subtle', false: '' },
    },
    compoundVariants: [
      // surface: the 1px inside line is the resting edge; a tone replaces it with its ring; an explicit shadow replaces the line
      { variant: 'surface', tone: 'neutral', shadow: 'none', class: 'shadow-edge' },
      { variant: 'surface', tone: 'success', class: 'inset-ring inset-ring-success-edge' },
      { variant: 'surface', tone: 'warning', class: 'inset-ring inset-ring-warning-edge' },
      { variant: 'surface', tone: 'danger', class: 'inset-ring inset-ring-danger-edge' },
      { variant: 'surface', tone: 'info', class: 'inset-ring inset-ring-info-edge' },
      // solid: ink for neutral, the tone solid otherwise; the on-colour is --card-on for the text parts
      { variant: 'solid', tone: 'neutral', class: `bg-surface-inverse text-text-inverse [--card-on:var(--cs-color-text-inverse)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'success', class: `bg-success-solid text-success-on [--card-on:var(--cs-color-success-on)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'warning', class: `bg-warning-solid text-warning-on [--card-on:var(--cs-color-warning-on)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'danger', class: `bg-danger-solid text-danger-on [--card-on:var(--cs-color-danger-on)] ${SOLID_PARTS}` },
      { variant: 'solid', tone: 'info', class: `bg-info-solid text-info-on [--card-on:var(--cs-color-info-on)] ${SOLID_PARTS}` },
      // subtle: the soft face with the 1px tone edge (inset ring, composes with a shadow)
      { variant: 'subtle', tone: 'neutral', class: 'bg-surface-muted inset-ring inset-ring-border' },
      { variant: 'subtle', tone: 'success', class: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge' },
      { variant: 'subtle', tone: 'warning', class: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge' },
      { variant: 'subtle', tone: 'danger', class: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge' },
      { variant: 'subtle', tone: 'info', class: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge' },
      // soft: the tone wash (neutral: surface-muted), no edge
      { variant: 'soft', tone: 'neutral', class: 'bg-surface-muted' },
      { variant: 'soft', tone: 'success', class: 'bg-success-wash text-success-text' },
      { variant: 'soft', tone: 'warning', class: 'bg-warning-wash text-warning-text' },
      { variant: 'soft', tone: 'danger', class: 'bg-danger-wash text-danger-text' },
      { variant: 'soft', tone: 'info', class: 'bg-info-wash text-info-text' },
      // outline: the neutral edge is border, border-strong on hover; a tone takes its edge
      { variant: 'outline', tone: 'neutral', class: 'inset-ring inset-ring-border hover:inset-ring-border-strong' },
      { variant: 'outline', tone: 'success', class: 'inset-ring inset-ring-success-edge' },
      { variant: 'outline', tone: 'warning', class: 'inset-ring inset-ring-warning-edge' },
      { variant: 'outline', tone: 'danger', class: 'inset-ring inset-ring-danger-edge' },
      { variant: 'outline', tone: 'info', class: 'inset-ring inset-ring-info-edge' },
    ],
    defaultVariants: { size: 'md', tone: 'neutral', variant: 'surface', radius: 'md', shadow: 'none', flush: false, divided: false },
  },
);

/** The static surface card is for reading: its body reads in text. Every other skin keeps text-secondary. */
export const cardReadingVariants = cva('[&_[data-slot=card-body]]:text-text');

export const cardHeaderVariants = cva('flex gap-12', {
  variants: { headerAlign: { start: 'items-start', center: 'items-center' } },
  defaultVariants: { headerAlign: 'start' },
});

/** The leading tile: a square box with the 18px glyph centred in it. */
export const cardIconVariants = cva('inline-flex size-card-tile flex-none items-center justify-center rounded-md bg-surface-muted text-text [&_svg]:size-card-glyph');

export const cardTitleVariants = cva('block font-ui text-title-sm text-text');

/** Divided footers bleed to the card edge with a negative margin equal to the inset of the card size. */
export const cardFooterVariants = cva('flex flex-wrap items-center gap-8', {
  variants: {
    footer: {
      start: '',
      end: 'justify-end',
      divided: [
        '-mx-inset-regular-x -mb-inset-regular-y mt-4 border-t border-border-subtle px-inset-regular-x py-12',
        'group-data-[size=xs]/card:-mx-8 group-data-[size=xs]/card:-mb-8 group-data-[size=xs]/card:px-8',
        'group-data-[size=sm]/card:-mx-inset-compact-x group-data-[size=sm]/card:-mb-inset-compact-y group-data-[size=sm]/card:px-inset-compact-x',
        'group-data-[size=lg]/card:-mx-20 group-data-[size=lg]/card:-mb-20 group-data-[size=lg]/card:px-20',
      ],
      block: '[&>*]:flex-1',
    },
  },
  defaultVariants: { footer: 'start' },
});

export type CardVariantProps = VariantProps<typeof cardVariants>;
export type CardHeaderVariantProps = VariantProps<typeof cardHeaderVariants>;
export type CardFooterVariantProps = VariantProps<typeof cardFooterVariants>;
