import { cva } from 'class-variance-authority';

// App tile: the plugin tile of a launcher grid. One tile is one target; a menu sits beside it, not inside it.
// The face is the card surface with the 1px inside line (shadow-edge); hover and press lay the fill overlays over it.
const OVERLAY_HOVER = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';
const OVERLAY_PRESSED = 'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';

/** The wrapper: positions the corner menu over the tile. */
export const appTileRoot = 'relative min-w-0 font-ui';

/** The tile target: glyph row, name, two-line description. The end padding of the glyph row leaves room for the menu. */
export const appTileFace = cva([
  'grid h-full min-h-132 w-full min-w-0 content-start gap-12 rounded-lg bg-surface p-16 text-left no-underline shadow-edge outline-none',
  'cursor-pointer transition-[box-shadow,background-color] duration-quick ease-out focus-visible:shadow-focus',
  OVERLAY_HOVER,
  OVERLAY_PRESSED,
]);

/** The glyph row: the glyph at the start, the pin mark and the orb at the end. `pr-32` keeps them clear of the corner menu. */
export const appTileHead = 'flex min-w-0 items-center gap-12';

/** The glyph box: a 36px rounded square, the glyph 18px centred in it. A muted tile dims the ink. */
export const appTileGlyph = cva('inline-flex size-card-tile flex-none items-center justify-center rounded-md bg-surface-muted [&_svg]:size-card-glyph', {
  variants: { muted: { true: 'text-text-tertiary', false: 'text-text' } },
  defaultVariants: { muted: false },
});

/** Pin mark and status orb, at the end of the glyph row. */
export const appTileMarks = 'ml-auto flex flex-none items-center gap-8';

export const appTilePin = 'inline-flex size-icon-sm flex-none items-center justify-center text-text-tertiary [&_svg]:size-full';

/** The orb box: one icon-sm square, so the 12px orb sits centred on the row. */
export const appTileOrb = cva('inline-flex size-icon-sm items-center justify-center', {
  variants: { status: { info: 'text-info', success: 'text-success', warning: 'text-warning', danger: 'text-danger', ink: 'text-text-tertiary' } },
  defaultVariants: { status: 'warning' },
});

export const appTileTitle = cva('block truncate font-ui text-title-sm', {
  variants: { muted: { true: 'text-text-secondary', false: 'text-text' } },
  defaultVariants: { muted: false },
});

export const appTileDescription = 'line-clamp-2 font-ui text-body text-text-secondary';

/** The menu box: as high as the glyph box (36) so the xs button sits on the glyph row's centre. Outside the tile target. */
export const appTileMenu = 'absolute right-12 top-16 flex h-card-tile items-center';
