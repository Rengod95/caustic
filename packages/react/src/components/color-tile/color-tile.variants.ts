import { cva } from 'class-variance-authority';

// The colour is the whole tile; the text overlays it like an image card (owner 2026-11-28). The paint never changes:
// --tile-bg is the colour, --tile-fg the text colour (light or dark, chosen from the colour). size steps the width (the tile is portrait, 3:4, at every size: the height follows) and
// the type; radius is the corner. No tone, variant or shadow: a tile has one design (the swatch hairline is its one depth cue).
export const colorTileVariants = cva(
  'relative flex aspect-3/4 max-w-full flex-col justify-between overflow-hidden bg-(--tile-bg) text-(--tile-fg) shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]',
  {
    variants: {
      size: { xs: 'w-104 gap-8 p-10', sm: 'w-136 gap-10 p-12', md: 'w-176 gap-12 p-14', lg: 'w-224 gap-16 p-16' },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
    },
    defaultVariants: { size: 'md', radius: 'lg' },
  },
);

/** The token name: the display line, in the serif face. */
export const colorTileNameVariants = cva('m-0 font-serif font-medium tracking-tight [text-wrap:balance]', {
  variants: { size: { xs: 'text-title-sm', sm: 'text-title', md: 'text-title-lg', lg: 'text-stat' } },
  defaultVariants: { size: 'md' },
});

/** Value on the left, audit on the right, on one baseline at the bottom. */
export const colorTileFooterVariants = cva('flex flex-wrap items-baseline justify-between gap-x-12 gap-y-2');

/** The colour value as written, serif italic with tabular figures. */
export const colorTileValueVariants = cva('font-serif text-body italic tabular-nums');

export const colorTileAuditVariants = cva('flex flex-wrap items-baseline gap-x-10 gap-y-2 font-serif text-small tabular-nums');

export const colorTileMarkVariants = cva('inline-flex items-baseline gap-4', {
  variants: { result: { pass: 'font-semibold', fail: 'font-normal line-through decoration-1' } },
  defaultVariants: { result: 'pass' },
});
