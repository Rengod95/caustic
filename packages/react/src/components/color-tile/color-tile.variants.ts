import { cva } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// The colour is the whole tile; the text overlays it like an image card (owner 2026-11-28). The paint never changes:
// --tile-bg is the colour, --tile-fg the text colour (light or dark, chosen from the colour). size steps the width (the tile
// is portrait, 3:4, at every size: the height follows) and the type; radius is the corner. The tile has one design with no
// emphasis or elevation axis: the swatch hairline is its one depth cue.
export const colorTileVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva(
  'relative flex aspect-3/4 max-w-full flex-col justify-between overflow-hidden bg-(--tile-bg) text-(--tile-fg) inset-ring inset-ring-swatch-edge',
  {
    variants: {
      size: { xs: 'w-color-tile-xs gap-8 p-10', sm: 'w-color-tile-sm gap-10 p-12', md: 'w-color-tile-md gap-12 p-14', lg: 'w-color-tile-lg gap-16 p-16' },
      radius: blockRadiusClass,
    },
    defaultVariants: { size: 'md', radius: 'lg' },
  },
);

/** The token name: the display line, in the serif face. */
export const colorTileNameVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('m-0 font-serif font-medium [text-wrap:balance]', {
  variants: { size: { xs: 'text-title-sm', sm: 'text-title', md: 'text-title-lg', lg: 'text-stat' } },
  defaultVariants: { size: 'md' },
});

/** Value on the left, audit on the right, on one baseline at the bottom. */
export const colorTileFooterVariants: (props?: ClassProp | undefined) => string = cva('flex flex-wrap items-baseline justify-between gap-x-12 gap-y-2');

/** The colour value as written, serif italic with tabular figures. */
export const colorTileValueVariants: (props?: ClassProp | undefined) => string = cva('font-serif text-body italic tabular-nums');

export const colorTileAuditVariants: (props?: ClassProp | undefined) => string = cva('flex flex-wrap items-baseline gap-x-10 gap-y-2 font-serif text-small tabular-nums');

export const colorTileMarkVariants: (props?: ({ result?: "pass" | "fail" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex items-baseline gap-4', {
  variants: { result: { pass: 'font-semibold', fail: 'font-normal line-through decoration-1' } },
  defaultVariants: { result: 'pass' },
});
