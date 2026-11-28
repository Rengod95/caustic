import { cva } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

type ButtonGroupVariantAxes = {
  variant?: 'solid' | 'soft' | 'outline' | 'ghost';
  radius?: BlockRadius;
};

// Common props (lib/common-props.ts). Each axis' default is the group's own look and adds no class:
//   variant  the track: soft = the own neutral.track; solid = an opaque surface (surface.base); outline = a 1px border,
//            no fill; ghost = no track.
//   radius   the track (md, the own look); size steps the items that set no size of their own (IconButton / Button
//            xs 24, sm 28, md 32, lg 40) and the separator. The track padding is fixed (2px).
// A ghost item hovers as a raised shape lifted off the track (control.raised + the control edge; owner 2026-10-27, B,
// from align-bar): neutral.hover sits too close to the track fill to read.
export const buttonGroupVariants: VariantFn<ButtonGroupVariantAxes> = cva(
  [
    'inline-flex items-stretch gap-px bg-fill-pressed p-2 font-ui',
    // Items nest in the track: md = the track radius minus its padding (Buttons alone are one step rounder).
    '*:data-[slot=button-group-item]:rounded-sm',
    '*:data-[variant=ghost]:hover:bg-surface-raised *:data-[variant=ghost]:hover:text-text',
    '*:data-[variant=ghost]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-surface',
        soft: '',
        outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        ghost: 'bg-transparent shadow-none',
      },
      radius: blockRadiusClass,
    },
    defaultVariants: { variant: 'soft', radius: 'md' },
  },
);

type ButtonGroupSeparatorVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** Vertical hairline between two runs of actions: the divider role (PROPOSAL E15). Its height follows the items.
 *  6px each side (owner 2026-10-27, A, from align-bar) so the two groups read apart. */
export const buttonGroupSeparatorVariants: VariantFn<ButtonGroupSeparatorVariantAxes> = cva(
  'mx-6 my-4 w-px self-center bg-border',
  {
    variants: { size: { xs: 'h-16', sm: 'h-20', md: 'h-24', lg: 'h-32' } },
    defaultVariants: { size: 'md' },
  },
);
