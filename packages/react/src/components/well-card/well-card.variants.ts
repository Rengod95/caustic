import { cva } from 'class-variance-authority';
import { shadowFlatClass, subtleEdgeClass, type Size } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/** WellCard size: the bezel, the paddings and the type steps move together. No xl. */
export type WellCardSize = Exclude<Size, 'xl'>;

/** The look of the two surfaces: the shell (outer) and the panel (inner) take opposite faces. */
export type WellCardVariant = 'surface' | 'soft' | 'outline';

/**
 * The shell of the double bezel: a bezel (xs 2, sm 3, md 4, lg 6) around the inner panel, no gap, so the header, the
 * panel and the footer sit on the shell. The shell sets --well-r (its radius) and --well-b (its bezel); the panel takes
 * their difference as its own radius, so the two curves stay concentric at every radius and size.
 * - surface (default): the shell is the surface with the 1px inside line, the panel is the sunken face (surface-muted) with no edge of its own.
 * - soft: the shell is the sunken face (surface-muted) without an edge, the panel is the surface.
 * - outline: no shell fill, a 1px edge (border) on the shell; the panel is the sunken face.
 */
export const wellCardVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; variant?: "surface" | "outline" | "soft" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva(
  'group/well relative flex min-w-0 flex-col font-ui text-text',
  {
    variants: {
      size: {
        xs: 'p-2 [--well-b:2px]',
        sm: 'p-4 [--well-b:4px]',
        md: 'p-4 [--well-b:4px]',
        lg: 'p-6 [--well-b:6px]',
      },
      variant: {
        surface: 'bg-surface',
        soft: 'bg-surface-muted',
        outline: `bg-transparent ${subtleEdgeClass.neutral}`,
      },
      radius: {
        none: 'rounded-none [--well-r:var(--cs-radius-none)]',
        xs: 'rounded-xs [--well-r:var(--cs-radius-xs)]',
        sm: 'rounded-sm [--well-r:var(--cs-radius-sm)]',
        md: 'rounded-md [--well-r:var(--cs-radius-md)]',
        lg: 'rounded-lg [--well-r:var(--cs-radius-lg)]',
        xl: 'rounded-xl [--well-r:var(--cs-radius-xl)]',
      },
      shadow: shadowFlatClass,
    },
    compoundVariants: [
      // the 1px inside line is the resting edge of the surface shell; an explicit shadow replaces it
      { variant: 'surface', shadow: 'none', class: 'shadow-edge' },
    ],
    defaultVariants: { size: 'md', variant: 'surface', radius: 'md', shadow: 'none' },
  },
);

/**
 * Shell header: a row on the shell, its items vertically centred (align, not justify) at every size. Side padding xs 4,
 * sm 6, md 8, lg 12; top 4 / 5 / 6 / 8 and bottom 6 / 8 / 10 / 14, so the title sits near the shell edge with room to
 * breathe. The title is one step lighter (text-secondary), medium at xs and sm and regular at md and lg, and steps with the
 * size (xs 12, sm 13, md 15, lg 17).
 */
export const wellCardHeaderVariants: (props?: ClassProp | undefined) => string = cva([
  'flex items-center gap-12 px-8 pb-10 pt-6 [&_[data-slot=card-title]]:min-w-0 [&_[data-slot=card-title]]:flex-1 [&_[data-slot=card-title]]:text-text-secondary [&_[data-slot=card-title]]:font-normal [&_[data-slot=card-title]]:leading-18',
  'group-data-[size=xs]/well:px-4 group-data-[size=xs]/well:pb-6 group-data-[size=xs]/well:pt-4 group-data-[size=xs]/well:gap-8 group-data-[size=xs]/well:[&_[data-slot=card-title]]:text-small group-data-[size=xs]/well:[&_[data-slot=card-title]]:font-medium',
  'group-data-[size=sm]/well:px-6 group-data-[size=sm]/well:pb-8 group-data-[size=sm]/well:pt-6 group-data-[size=sm]/well:gap-8 group-data-[size=sm]/well:[&_[data-slot=card-title]]:text-body group-data-[size=sm]/well:[&_[data-slot=card-title]]:font-medium',
  'group-data-[size=lg]/well:px-12 group-data-[size=lg]/well:pb-14 group-data-[size=lg]/well:pt-8 group-data-[size=lg]/well:[&_[data-slot=card-title]]:text-title group-data-[size=lg]/well:[&_[data-slot=card-title]]:leading-20',
]);

/**
 * Inset panel holding the content (a body grid). Its padding is the same on every side and steps with the size (xs 8,
 * sm 10, md 12, lg 16), with the body gap (6, 8, 10, 12) and the text (xs 11, sm 12, md 13, lg 15). Its radius is the
 * shell radius less the bezel. flush: no padding and no gap, the rows run to the 1px line and the panel clips them.
 */
export const wellCardPanelVariants: (props?: ({ flush?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'grid min-w-0 rounded-[max(0px,calc(var(--well-r)-var(--well-b)))] bg-surface-muted font-ui text-body text-text-secondary [&_p]:m-0',
    'group-data-[variant=soft]/well:bg-surface',
    'group-data-[variant=soft]/well:shadow-edge group-data-[variant=outline]/well:shadow-edge',
    'group-data-[size=xs]/well:text-caption group-data-[size=sm]/well:text-small group-data-[size=lg]/well:text-prose',
  ],
  {
    variants: {
      // The size steps pad and space the panel only when it is not flush; a flush panel has no padding and no gap.
      flush: {
        true: 'gap-0 overflow-hidden p-px',
        false: 'p-12 gap-10 group-data-[size=xs]/well:p-8 group-data-[size=xs]/well:gap-6 group-data-[size=sm]/well:p-10 group-data-[size=sm]/well:gap-8 group-data-[size=lg]/well:p-16 group-data-[size=lg]/well:gap-12',
      },
    },
    defaultVariants: { flush: false },
  },
);

/**
 * Shell footer: a wrapping row on the shell, its items vertically centred at every size. The padding is the same on the sides and
 * above (xs 4, sm 6, md 8, lg 12); the bottom is half of that, mirroring the header; the meta text steps with the size (xs 11, sm 12, md 12, lg 13).
 */
export const wellCardFooterVariants: (props?: ClassProp | undefined) => string = cva([
  'flex flex-wrap items-center gap-8 px-8 pb-4 pt-8',
  'group-data-[size=xs]/well:px-4 group-data-[size=xs]/well:pb-2 group-data-[size=xs]/well:pt-4 group-data-[size=xs]/well:[&_[data-slot=card-meta]]:text-caption',
  'group-data-[size=sm]/well:px-6 group-data-[size=sm]/well:pb-4 group-data-[size=sm]/well:pt-6',
  'group-data-[size=lg]/well:px-12 group-data-[size=lg]/well:pb-6 group-data-[size=lg]/well:pt-12 group-data-[size=lg]/well:[&_[data-slot=card-meta]]:text-body',
]);
