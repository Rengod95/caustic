import { cva } from 'class-variance-authority';

/**
 * LinkCard: the whole card is one target. Hover lays the fill-hover overlay over the face and pressing lays
 * fill-pressed; no lift, no scale. Focus draws the focus ring (shadow-focus). The card root itself comes from
 * cardVariants (the same skin axes as Card).
 */
export const linkCardVariants = cva([
  'cursor-pointer text-left no-underline outline-none transition-[box-shadow,background-color,color] duration-quick ease-out',
  'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
  'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
  'focus-visible:shadow-focus',
]);

/** The arrow-up-right at the trailing end of the header; nudges 2px up and right while the card is hovered. */
export const linkCardArrowVariants = cva([
  'inline-flex size-icon-sm flex-none text-text-tertiary [&_svg]:size-full',
  'transition-[translate,color] duration-[var(--cs-duration-spring),var(--cs-duration-quick)] ease-[var(--cs-ease-spring),var(--cs-ease-out)]',
  'group-hover/card:translate-x-2 group-hover/card:-translate-y-2 group-hover/card:text-text',
]);
