import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type Size } from '../../lib/common-props.ts';

/** WellCard size: the bezel, the paddings and the type steps move together. */
export type WellCardSize = Size;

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
export const wellCardVariants = cva(
  'group/well relative flex min-w-0 flex-col font-ui text-text',
  {
    variants: {
      size: {
        xs: 'p-2 [--well-b:2px]',
        sm: 'p-3 [--well-b:3px]',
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
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      // the 1px inside line is the resting edge of the surface shell; an explicit shadow replaces it
      { variant: 'surface', shadow: 'none', class: 'shadow-edge' },
    ],
    defaultVariants: { size: 'md', variant: 'surface', radius: 'md', shadow: 'none' },
  },
);

/**
 * Shell header: a centred row on the shell, its text centred at every size. The padding is the same on the sides and
 * below (xs 4, sm 6, md 8, lg 12); the top is half of that (xs 2, sm 3, md 4, lg 6), so the title does not float far
 * below the shell edge while the gap to the panel stays. A CardTrailing sits at the end edge without moving the title
 * off the centre. The title is one step lighter (text-secondary) and steps with the size (xs 12, sm 13, md 15, lg 17).
 */
export const wellCardHeaderVariants = cva([
  'relative flex items-center justify-center gap-12 px-8 pb-8 pt-4 text-center [&_[data-slot=card-title]]:min-w-0 [&_[data-slot=card-title]]:text-center [&_[data-slot=card-title]]:text-text-secondary [&_[data-slot=card-title]]:font-medium [&_[data-slot=card-title]]:leading-18!',
  '[&_[data-slot=card-trailing]]:absolute [&_[data-slot=card-trailing]]:inset-e-8',
  'group-data-[size=xs]/well:px-4 group-data-[size=xs]/well:pb-4 group-data-[size=xs]/well:pt-2 group-data-[size=xs]/well:gap-8 group-data-[size=xs]/well:[&_[data-slot=card-trailing]]:inset-e-4 group-data-[size=xs]/well:[&_[data-slot=card-title]]:text-small group-data-[size=xs]/well:[&_[data-slot=card-title]]:font-semibold',
  'group-data-[size=sm]/well:px-6 group-data-[size=sm]/well:pb-6 group-data-[size=sm]/well:pt-3 group-data-[size=sm]/well:gap-8 group-data-[size=sm]/well:[&_[data-slot=card-trailing]]:inset-e-6 group-data-[size=sm]/well:[&_[data-slot=card-title]]:text-body group-data-[size=sm]/well:[&_[data-slot=card-title]]:font-semibold',
  'group-data-[size=lg]/well:px-12 group-data-[size=lg]/well:pb-12 group-data-[size=lg]/well:pt-6 group-data-[size=lg]/well:[&_[data-slot=card-trailing]]:inset-e-12 group-data-[size=lg]/well:[&_[data-slot=card-title]]:text-title group-data-[size=lg]/well:[&_[data-slot=card-title]]:leading-20!',
]);

/**
 * Inset panel holding the content (a body grid). Its padding is the same on every side and steps with the size (xs 8,
 * sm 10, md 12, lg 16), with the body gap (6, 8, 10, 12) and the text (xs 11, sm 12, md 13, lg 15). Its radius is the
 * shell radius less the bezel. flush: no padding and no gap, the rows run to the 1px line and the panel clips them.
 */
export const wellCardPanelVariants = cva(
  [
    'grid min-w-0 rounded-[max(0px,calc(var(--well-r)-var(--well-b)))] bg-surface-muted p-12 gap-10 font-ui text-body text-text-secondary [&_p]:m-0',
    'group-data-[variant=soft]/well:bg-surface',
    'group-data-[variant=soft]/well:shadow-edge group-data-[variant=outline]/well:shadow-edge',
    'group-data-[size=xs]/well:p-8 group-data-[size=xs]/well:gap-6 group-data-[size=xs]/well:text-caption',
    'group-data-[size=sm]/well:p-10 group-data-[size=sm]/well:gap-8 group-data-[size=sm]/well:text-small',
    'group-data-[size=lg]/well:p-16 group-data-[size=lg]/well:gap-12 group-data-[size=lg]/well:text-prose',
  ],
  {
    variants: { flush: { true: 'gap-0! overflow-hidden p-px!', false: '' } },
    defaultVariants: { flush: false },
  },
);

/**
 * Shell footer: a wrapping row on the shell, its text centred at every size. The padding is the same on the sides and
 * above (xs 4, sm 6, md 8, lg 12); the bottom is half of that, mirroring the header. A CardSpacer is hidden, so the meta
 * lines stay in the middle; the meta text steps with the size (xs 11, sm 12, md 12, lg 13).
 */
export const wellCardFooterVariants = cva([
  'flex flex-wrap items-center justify-center gap-8 px-8 pb-4 pt-8 text-center [&_[data-slot=card-spacer]]:hidden',
  'group-data-[size=xs]/well:px-4 group-data-[size=xs]/well:pb-2 group-data-[size=xs]/well:pt-4 group-data-[size=xs]/well:[&_[data-slot=card-meta]]:text-caption',
  'group-data-[size=sm]/well:px-6 group-data-[size=sm]/well:pb-3 group-data-[size=sm]/well:pt-6',
  'group-data-[size=lg]/well:px-12 group-data-[size=lg]/well:pb-6 group-data-[size=lg]/well:pt-12 group-data-[size=lg]/well:[&_[data-slot=card-meta]]:text-body',
]);
