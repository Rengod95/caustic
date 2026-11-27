import { cva } from 'class-variance-authority';
import type { BlockRadius2 } from '../../lib/common-props.ts';

/**
 * The create tile at the end of a grid of cards: a transparent button with a dashed 1px edge (an outline, not a
 * box-shadow), the icon and the label centred in a row. Hover lays the fill-hover overlay over the face (a neutral tile
 * also lifts its label to text), pressing lays fill-pressed; the dashed edge and the box do not move. A status tone
 * takes its text and its dashed edge.
 */
export const addCardVariants = cva(
  [
    'group/add-card relative flex w-full min-h-card-add min-w-0 cursor-pointer items-center justify-center gap-6 bg-transparent px-inset-regular-x py-inset-regular-y',
    'font-ui text-body text-text-secondary outline-1 -outline-offset-1 outline-dashed outline-border-strong',
    'transition-[background-color,color] duration-quick ease-out focus-visible:shadow-focus',
    'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
    'disabled:pointer-events-none disabled:text-text-disabled disabled:outline-border-subtle',
    '[&_svg]:size-icon-sm [&_svg]:flex-none',
  ],
  {
    variants: {
      tone: {
        neutral: 'hover:text-text',
        success: 'text-success-text outline-success-edge',
        warning: 'text-warning-text outline-warning-edge',
        danger: 'text-danger-text outline-danger-edge',
        info: 'text-info-text outline-info-edge',
      },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' } satisfies Record<BlockRadius2, string>,
    },
    defaultVariants: { tone: 'neutral', radius: 'md' },
  },
);
