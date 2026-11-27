import { cva } from 'class-variance-authority';
import type { Size } from '../../lib/common-props.ts';

/** WellCard size: the bezel (the shell padding around the inner panel). */
export type WellCardSize = Size;

/**
 * The shell of the double bezel: a surface-muted box with a bezel (xs 2, sm 3, md 4, lg 6) around the inner panel. No
 * gap: the header, the panel and the footer sit on the shell. The neutral shell has the 1px inside line (shadow-edge,
 * replaced by an explicit shadow); a tone shell takes the tone wash and its inset ring.
 */
export const wellCardVariants = cva(
  'group/well relative flex min-w-0 flex-col bg-surface-muted font-ui text-text',
  {
    variants: {
      size: { xs: 'p-2', sm: 'p-3', md: 'p-4', lg: 'p-6' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      { tone: 'neutral', shadow: 'none', class: 'shadow-edge' },
      { tone: 'success', class: 'bg-success-wash inset-ring inset-ring-success-edge' },
      { tone: 'warning', class: 'bg-warning-wash inset-ring inset-ring-warning-edge' },
      { tone: 'danger', class: 'bg-danger-wash inset-ring inset-ring-danger-edge' },
      { tone: 'info', class: 'bg-info-wash inset-ring inset-ring-info-edge' },
    ],
    defaultVariants: { size: 'md', tone: 'neutral', radius: 'md', shadow: 'none' },
  },
);

/** Shell header: a centred row on the shell with its own padding (10 above, 12 below); its title is one step lighter (text-secondary). */
export const wellCardHeaderVariants = cva(
  'flex items-center gap-12 px-12 pb-12 pt-10 [&_[data-slot=card-title]]:min-w-0 [&_[data-slot=card-title]]:flex-1 [&_[data-slot=card-title]]:text-text-secondary',
);

/** Inset surface panel: concentric with the shell (radius md less the 4px bezel, so sm). */
export const wellCardPanelVariants = cva('grid min-w-0 gap-10 rounded-sm bg-surface px-inset-regular-x py-inset-regular-y font-ui text-body text-text-secondary shadow-edge [&_p]:m-0');

/** Shell footer: a wrapping row on the shell with its own padding (10 above, 8 below). */
export const wellCardFooterVariants = cva('flex flex-wrap items-center gap-8 px-12 pb-8 pt-10');
