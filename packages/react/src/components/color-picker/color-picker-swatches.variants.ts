import { cva } from 'class-variance-authority';

// ColorPicker.Swatches. The part's common props map onto axes with their own names (swatchVariant, swatchGap, swatchRadius)
// so they do not shadow the ColorPicker root axes. The token dot takes the neutral graphic colour (--dot-solid).
// variant: outline = swatches with the swatch.edge hairline (the specimen); solid = bare colour, no hairline; soft =
// hairline swatches on a neutral.well tray (6px padding); ghost = bare colour, the hairline only under the pointer.
// Selection is the check alone in every variant, no ring (owner 2026-10-28). size steps the gap; radius sets the swatch
// corner. The strip (tray) carries no elevation.
export const colorPickerSwatchesVariants = cva('grid grid-cols-(--swatch-cols) gap-6 [--dot-solid:var(--cs-color-surface-inverse)]', {
  variants: {
    swatchVariant: { outline: '', solid: '', soft: 'rounded-sm bg-bg-sunken p-6', ghost: '' },
    swatchGap: { xs: 'gap-4', sm: 'gap-4', md: '', lg: 'gap-8' },
  },
  defaultVariants: { swatchVariant: 'outline', swatchGap: 'md' },
});

export const colorPickerSwatchVariants = cva(
  [
    'relative aspect-square min-w-0 cursor-pointer rounded-sm bg-(--swatch) outline-none',
    'transition-control',
    // Checked draws no ring or border of its own: the check alone overlays the swatch (owner 2026-10-28). Keyboard focus
    // keeps the focus ring, checked or not.
    'focus-visible:shadow-focus',
  ],
  {
    variants: {
      swatchVariant: {
        outline: 'inset-ring inset-ring-swatch-edge',
        solid: '',
        soft: 'inset-ring inset-ring-swatch-edge',
        ghost: 'hover:inset-ring hover:inset-ring-swatch-edge',
      },
      // The default key keeps the own swatch corner (sm); every other key sets that radius token.
      swatchRadius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: '', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': 'rounded-md', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
    },
    defaultVariants: { swatchVariant: 'outline', swatchRadius: 'sm' },
  },
);

/** The selection check: a bare 14px check (stroke 3) centred on the checked swatch, media.on with a scrim drop shadow so it reads on any user colour (owner 2026-10-27). It pops when it mounts (the swatch was just picked). */
export const colorPickerSwatchCheckVariants = cva(
  'pointer-events-none absolute inset-0 m-auto grid size-icon-sm animate-pop place-items-center text-media-on [&_svg]:size-full [&_svg]:[filter:drop-shadow(0_0_1px_var(--cs-color-media-scrim))]',
);

export const colorPickerSwatchDotVariants = cva(
  'pointer-events-none absolute -right-2 -bottom-2 size-7 rounded-full bg-(--dot-solid) ring-[1.5px] ring-surface',
);
