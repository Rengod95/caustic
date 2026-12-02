import { cva } from 'class-variance-authority';
import { radiusClass, type Radius } from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

export type ButtonGroupVariant = 'soft' | 'ghost';

type ButtonGroupVariantAxes = {
  variant?: ButtonGroupVariant;
  radius?: Radius;
};

// Common props (lib/common-props.ts).
//   variant  the track: soft (default, recessed bg-bg-sunken track) | ghost (bare row, no track).
//   radius   the track (md by default, accepts full for pill tracks); size steps the items that set no size of their own
//            (IconButton / Button xs 24, sm 28, md 32, lg 40) and the separator. Track padding is p-4 (4px) so nested
//            items receive concentricInnerRadius[radius].
export const buttonGroupVariants: VariantFn<ButtonGroupVariantAxes> = cva(
  [
    'inline-flex items-stretch gap-2 p-4 font-ui',
    '*:data-[variant=ghost]:hover:bg-surface-raised *:data-[variant=ghost]:hover:text-text',
  ],
  {
    variants: {
      variant: {
        soft: 'bg-bg-sunken',
        ghost: 'bg-transparent',
      },
      radius: radiusClass,
    },
    defaultVariants: { variant: 'soft', radius: 'md' },
  },
);

type ButtonGroupSeparatorVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** Vertical hairline between two runs of actions: the divider role (PROPOSAL E15). Its height follows the items.
 *  6px each side (owner 2026-10-27, A, from align-bar) so the two groups read apart. */
export const buttonGroupSeparatorVariants: VariantFn<ButtonGroupSeparatorVariantAxes> = cva(
  'mx-4 my-4 w-px self-center bg-border',
  {
    variants: { size: { xs: 'h-16', sm: 'h-20', md: 'h-24', lg: 'h-32' } },
    defaultVariants: { size: 'md' },
  },
);
