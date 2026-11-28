import { cva } from 'class-variance-authority';
import { radiusClass, type Radius } from '../../lib/common-props.ts';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

type OtpCellVariantAxes = {
  variant?: 'solid' | 'soft' | 'outline' | 'ghost';
  radius?: Radius;
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/**
 * Each cell is its own field box: the native input draws the fill, edge and focus ring. OtpInput draws no shadow of its own.
 * Every state is one box-shadow built from two slots, so the variants compose with focus and invalid:
 * --otp-edge is the edge the variant rests on, --otp-ring the focus ring (none at rest).
 *   variant outline (default): the surface fill, a 1px border edge. soft: surface.muted, no edge. solid: the surface fill with
 *   a 1.5px border-strong edge. ghost: no fill, a 1px bottom rule.
 * Invalid keeps the face of the variant and swaps only the edge to the danger one (outline and soft 1px, solid 1.5px,
 * ghost a 2px bottom rule); focus on top adds the ring. A filled cell inverts (ink fill, paper text); invalid keeps the
 * ink and draws a 1.5px danger edge over it. Disabled is a colour: the disabled fill, text and edge.
 * The next-character caret is a separate bar (OtpInput draws it), not part of this file.
 */
export const otpCellVariants: VariantFn<OtpCellVariantAxes> = cva(
  [
    'peer min-w-0 border-0 bg-surface p-0 text-center tabular-nums text-text outline-none caret-surface-inverse',
    'transition-[background-color,box-shadow,color] duration-swift ease-out motion-reduce:transition-none',
    '[--otp-ring:0_0_0_0_transparent]',
    '[box-shadow:var(--otp-edge),var(--otp-ring)] focus:[--otp-ring:var(--cs-focus)]',
    // A filled cell: ink inversion with no edge; the ring still shows on focus.
    'data-[inverted]:selected data-[inverted]:[--otp-edge:0_0_0_0_transparent]',
    // Disabled drops the inversion and the invalid edge.
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:[--otp-edge:inset_0_0_0_1px_var(--cs-color-border-subtle)] disabled:[--otp-ring:0_0_0_0_transparent]',
  ],
  {
    variants: {
      variant: {
        outline:
          '[--otp-edge:inset_0_0_0_1px_var(--cs-color-border)] data-[invalid]:[--otp-edge:inset_0_0_0_1px_var(--cs-color-danger-edge)]',
        soft: 'bg-surface-muted [--otp-edge:0_0_0_0_transparent] data-[invalid]:[--otp-edge:inset_0_0_0_1px_var(--cs-color-danger-edge)]',
        solid:
          '[--otp-edge:inset_0_0_0_1.5px_var(--cs-color-border-strong)] data-[invalid]:[--otp-edge:inset_0_0_0_1.5px_var(--cs-color-danger-edge)]',
        ghost:
          'bg-transparent [--otp-edge:inset_0_-1px_0_var(--cs-color-border)] data-[invalid]:[--otp-edge:inset_0_-2px_0_var(--cs-color-danger-edge)]',
      },
      radius: radiusClass,
      size: {
        xs: 'h-40 w-32 text-code',
        sm: 'h-48 w-40 text-code-sm',
        md: 'h-otp-h w-otp-w text-title-lg',
        lg: 'h-64 w-48 text-title-lg',
      },
    },
    compoundVariants: [
      // An inverted invalid cell keeps the ink and shows the danger edge over it.
      {
        variant: ['outline', 'soft', 'solid'],
        className:
          'data-[inverted]:data-[invalid]:[--otp-edge:inset_0_0_0_1.5px_var(--cs-color-danger-solid)]',
      },
      {
        variant: 'ghost',
        className:
          'data-[inverted]:data-[invalid]:[--otp-edge:inset_0_-2px_0_var(--cs-color-danger-solid)]',
      },
      { variant: 'ghost', className: 'data-[inverted]:rounded-b-none' },
    ],
    defaultVariants: { variant: 'outline', radius: 'md', size: 'md' },
  },
);

/** The box around a cell: the caret bar is positioned against it. */
export const otpBoxVariants: StaticVariantFn = cva('relative inline-flex min-w-0 shrink');

type OtpCaretVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The next-character caret: a 2px bar centred in the first empty cell that breathes (the glint keyframes, soft in and out). It hides while its cell has focus (the native caret takes over). */
export const otpCaretVariants: VariantFn<OtpCaretVariantAxes> = cva(
  'pointer-events-none absolute top-1/2 left-1/2 w-2 -translate-1/2 rounded-full bg-text animate-glint peer-focus:hidden motion-reduce:animate-none',
  {
    variants: {
      size: { xs: 'h-16', sm: 'h-otp-caret-sm', md: 'h-otp-caret-md', lg: 'h-otp-caret-lg' },
    },
    defaultVariants: { size: 'md' },
  },
);
