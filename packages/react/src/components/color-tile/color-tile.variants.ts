import { cva } from 'class-variance-authority';

// Common props (lib/common-props.ts): variant = the tile emphasis. ghost (the default, owner 2026-10-27) has no tile box:
// the swatch is the card (own radius and swatch.edge hairline) and the name and audit are plain text under it. outline,
// soft and solid keep the boxed tile (surface + hairline, track, raised). tone = that hairline (outline) or the body fill
// (soft), size = swatch height and paddings; radius / shadow are applied by ColorTile with radiusClass / shadowClass
// after these classes (on the swatch when ghost). The swatch paint never changes.
export const colorTileVariants = cva('grid', {
  variants: {
    variant: {
      outline: 'overflow-hidden rounded-md bg-surface-base',
      soft: 'overflow-hidden rounded-md bg-neutral-track',
      solid: 'overflow-hidden rounded-md bg-surface-raised',
      ghost: 'gap-6 bg-transparent',
    },
    tone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
    radius: { none: '', '2xs': '', xs: '', sm: '', md: '', lg: '', xl: '', '2xl': '', '3xl': '', '4xl': '', full: '' },
    shadow: { none: '', '1': '', '2': '', '3': '', '4': '', '5': '' },
  },
  compoundVariants: [
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-accent-border)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-border)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-border)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-border)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-border)]' },
    { variant: 'outline', tone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-agent-border)]' },
    { variant: 'soft', tone: 'accent', className: 'bg-accent-tint' },
    { variant: 'soft', tone: 'success', className: 'bg-success-tint' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-tint' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-tint' },
    { variant: 'soft', tone: 'info', className: 'bg-info-tint' },
    { variant: 'soft', tone: 'agent', className: 'bg-agent-tint' },
  ],
  defaultVariants: { variant: 'ghost', tone: 'neutral', size: 'md', radius: 'xl', shadow: 'none' },
});
// A bare swatch (ghost tile) is the card: xl radius and the swatch.edge hairline, so a pale colour keeps its edge on the page.
export const colorTileSwatchVariants = cva('flex items-start justify-between bg-(--tile-bg) text-(--tile-fg)', {
  variants: {
    swatchSize: { xs: 'h-48 p-6', sm: 'h-64 p-8', md: 'h-tile-swatch-h p-8', lg: 'h-tile-swatch-h p-10' },
    bare: { true: 'rounded-md shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]', false: '' },
  },
  defaultVariants: { swatchSize: 'md', bare: false },
});
export const colorTileSampleVariants = cva('', {
  variants: { sampleSize: { xs: 'text-title-sm', sm: 'text-title-sm', md: 'text-title', lg: 'text-title-sm' } },
  defaultVariants: { sampleSize: 'md' },
});
export const colorTileValueVariants = cva('font-mono text-code-sm');
// A bare body (ghost tile) is text only: no fill, 2px inline inset so the text lines up with the swatch curve.
export const colorTileBodyVariants = cva('grid gap-2', {
  variants: {
    bodySize: { xs: '', sm: '', md: '', lg: '' },
    bare: { true: 'px-2 py-0', false: '' },
  },
  // The boxed body padding steps with the size.
  compoundVariants: [
    { bare: false, bodySize: 'xs', className: 'px-6 py-4' },
    { bare: false, bodySize: 'sm', className: 'px-8 py-6' },
    { bare: false, bodySize: 'md', className: 'px-10 py-8' },
    { bare: false, bodySize: 'lg', className: 'px-12 py-10' },
  ],
  defaultVariants: { bodySize: 'md', bare: false },
});
export const colorTileNameVariants = cva('py-px font-mono text-code-sm text-text-primary');
export const colorTileAuditVariants = cva('flex gap-8 text-caption font-normal text-text-tertiary');
export const colorTileMarkVariants = cva('', {
  variants: { result: { pass: 'text-success-text', fail: 'text-danger-text' } },
  defaultVariants: { result: 'pass' },
});
