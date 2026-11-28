import { cva, type VariantProps } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp, VariantFn } from '../../lib/cva-types.ts';

// FontOptions has no variant or size: a column of the sample stage and the axis rows,
// 16px apart. radius shapes the stage.
export const fontOptionsVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 flex-col gap-16 font-ui');

type FontOptionsStageVariantAxes = { radius?: BlockRadius };

// The stage is a surface with a 1px border edge so it reads as a specimen card on any page background.
export const fontOptionsStageVariants: VariantFn<FontOptionsStageVariantAxes> = cva('grid place-items-center bg-surface px-16 py-24 shadow-[inset_0_0_0_1px_var(--cs-color-border)]', {
  variants: {
    radius: blockRadiusClass,
  },
  defaultVariants: { radius: 'lg' },
});

/** The sample is set in the user font (runtime --face), with the axis settings as a runtime variable. */
export const fontOptionsSampleVariants: (props?: ClassProp | undefined) => string = cva(
  'text-center text-stat pb-[0.5px] text-text text-balance [font-family:var(--face)] [font-variation-settings:var(--fvs)]',
);

export const fontOptionsAxesVariants: (props?: ClassProp | undefined) => string = cva('flex flex-col gap-12');

// 44px tag column (otp-w), the ruler, the 56px field. Tabular figures on the row, so the axis values line up from row to row.
export const fontOptionsAxisVariants: (props?: ClassProp | undefined) => string = cva('grid h-control-lg grid-cols-[var(--cs-control-compact-2xl)_1fr_var(--cs-size-axis-field-w)] items-center gap-8 tabular-nums');

export const fontOptionsAxisTagVariants: (props?: ClassProp | undefined) => string = cva('text-code-sm text-text-secondary');

export type FontOptionsVariantProps = VariantProps<typeof fontOptionsVariants>;
