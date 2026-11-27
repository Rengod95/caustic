import { cva, type VariantProps } from 'class-variance-authority';

// FontOptions has no tone, variant, shadow or size: a column of the sample stage, the feature toggles and the axis rows,
// 16px apart. radius shapes the stage.
export const fontOptionsVariants = cva('flex min-w-0 flex-col gap-16 font-ui');

// The stage is a surface with a 1px border edge so it reads as a specimen card on any page background.
export const fontOptionsStageVariants = cva('grid place-items-center bg-surface px-16 py-24 shadow-[inset_0_0_0_1px_var(--cs-color-border)]', {
  variants: {
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-3xl' },
  },
  defaultVariants: { radius: 'lg' },
});

/** The sample is set in the user font (runtime --face), with the axis and feature settings as runtime variables. */
export const fontOptionsSampleVariants = cva(
  'text-center text-stat pb-[0.5px] text-text text-balance [font-family:var(--face)] [font-variation-settings:var(--fvs)] [font-feature-settings:var(--ffs)]',
);

export const fontOptionsAxesVariants = cva('flex flex-col gap-4');

// 44px tag column (otp-w), the ruler, the 56px field.
export const fontOptionsAxisVariants = cva('grid h-control-lg grid-cols-[var(--cs-control-compact-2xl)_1fr_var(--cs-size-axis-field-w)] items-center gap-8');

export const fontOptionsAxisTagVariants = cva('font-mono text-code-sm text-text-secondary');

export const fontOptionsFeaturesVariants = cva('flex flex-wrap items-center gap-6');

export const fontOptionsFeatureVariants = cva([
  'group inline-flex h-chip-h items-center gap-6 rounded-sm px-8 text-small font-normal whitespace-nowrap text-text outline-none',
  'shadow-[inset_0_0_0_1px_var(--cs-color-border)] transition-control',
  'hover:bg-fill-hover focus-visible:shadow-focus',
  // On = selected (owner 2026-10-27, proposal A): the selected inversion, selection.fill with selection.on text, no edge,
  // a leading check; hover selection.fill-hover; focus keeps the focus ring only.
  'aria-pressed:not-disabled:selected aria-pressed:not-disabled:shadow-none aria-pressed:not-disabled:hover:bg-surface-inverse aria-pressed:not-disabled:focus-visible:shadow-focus',
  // Disabled, on or off: disabled fill, text and border; the accent drops out.
  'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  'disabled:aria-pressed:bg-surface-muted disabled:aria-pressed:text-text-disabled disabled:aria-pressed:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
]);

/** Leading check of an enabled feature: takes the label colour (selection.on, disabled text) through currentColor. */
export const fontOptionsFeatureCheckVariants = cva('size-icon-sm shrink-0 stroke-[1.75] animate-enter');

export const fontOptionsFeatureCodeVariants = cva('font-mono text-code-sm text-text-tertiary group-aria-pressed:group-enabled:text-text-secondary group-disabled:text-text-disabled');

export type FontOptionsVariantProps = VariantProps<typeof fontOptionsVariants>;
