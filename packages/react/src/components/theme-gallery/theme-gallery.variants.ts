import { cva } from 'class-variance-authority';

// variant, radius and shadow are set on ThemeGallery and reach every card; size steps the grid gap. The check on the
// checked card and the selection outline are always the ink (selection.fill): the preview is the content and cannot invert.
export const themeGalleryVariants = cva('grid grid-cols-[repeat(auto-fill,minmax(var(--cs-size-theme-card-min),1fr))] gap-16', {
  variants: {
    size: { xs: 'gap-8', sm: 'gap-12', md: '', lg: 'gap-20' },
  },
  defaultVariants: { size: 'md' },
});

/**
 * One theme card. At rest a hairline, no elevation (one depth cue); hover raises it to elevation 3 and presses to 0.98.
 * The checked card keeps its hairline and draws a 2px ink outline set 2px off the card (the outline follows the corner and
 * leaves the gap transparent, so it reads on any page colour) with a check badge on the preview corner; never the focus ring.
 */
export const themeGalleryItemVariants = cva([
  'relative grid content-start overflow-hidden rounded-md bg-surface text-left font-ui text-body text-text outline-2 outline-offset-2 outline-transparent',
  'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  // Position and size on the spring; the ring and the elevation (box-shadow) run on quick / out.
  'transition-[scale,box-shadow,outline-color] duration-[var(--cs-duration-spring),var(--cs-duration-quick),var(--cs-duration-quick)] ease-[var(--cs-ease-spring),var(--cs-ease-out),var(--cs-ease-out)] press',
  'hover:shadow-[var(--cs-elevation-3)]',
  'aria-checked:outline-surface-inverse motion-reduce:transition-none',
  'focus-visible:shadow-[var(--cs-focus),var(--cs-elevation-3)]',
], {
  variants: {
    // outline = surface.base + border.subtle hairline (the specimen); solid = surface.raised, no hairline; soft = neutral.well,
    // no hairline; ghost = no fill, no hairline. Hover, checked and focus are the same in every variant.
    variant: {
      outline: '',
      solid: 'bg-surface-raised shadow-none',
      soft: 'bg-bg-sunken shadow-none',
      ghost: 'bg-transparent shadow-none',
    },
      // The default key keeps the component's own corner and shadow (''); every other key sets that token (the radiusClass / shadowClass names of common-props.ts, written out so Tailwind, which scans ./components only, generates them).
      radius: { none: 'rounded-none', '2xs': 'rounded-xs', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-sm', lg: 'rounded-md', xl: 'rounded-md', '2xl': '', '3xl': 'rounded-lg', '4xl': 'rounded-xl', full: 'rounded-full' },
      shadow: { none: '', '1': 'shadow-1', '2': 'shadow-2', '3': 'shadow-3', '4': 'shadow-4', '5': 'shadow-5' },
  },
  defaultVariants: { variant: 'outline', radius: '2xl', shadow: 'none' },
});

export const themeGalleryPreviewVariants = cva(
  'm-8 grid h-theme-preview-h grid-cols-[calc(var(--spacing)*32)_1fr] gap-8 overflow-hidden rounded-sm bg-(--m-bg) p-8 shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]',
);
export const themeGallerySidebarVariants = cva('grid content-start gap-4 rounded-xs bg-(--m-surf) p-6');
export const themeGallerySidebarItemVariants = cva('h-4 rounded-xs bg-(--m-muted) first:bg-(--m-acc)');
export const themeGalleryMainVariants = cva('grid content-start gap-8');
export const themeGalleryHeadingBarVariants = cva('h-8 w-3/5 rounded-xs bg-(--m-ink)');
export const themeGalleryPanelVariants = cva('grid gap-4 rounded-xs bg-(--m-surf) p-6');
export const themeGalleryPanelLineVariants = cva('h-4 rounded-xs bg-(--m-muted) first:w-4/5 last:w-[55%]');
export const themeGalleryActionsVariants = cva('flex gap-4');
export const themeGalleryActionVariants = cva('h-12 rounded-(--m-r) first:w-32 first:bg-(--m-acc) last:w-24 last:bg-(--m-muted)');

/** Name and description on the left, the three-colour dots on the right, on the first line of the text. */
export const themeGalleryMetaVariants = cva('flex items-start justify-between gap-8 px-12 pt-4 pb-12');
export const themeGalleryNameVariants = cva('text-body font-semibold text-text');
export const themeGalleryCaptionVariants = cva('text-small font-normal text-text-tertiary');
/** The check of the checked card: an ink badge on the preview corner (top right, 8px in), 18px (size-check). */
export const themeGalleryCheckVariants = cva('pointer-events-none absolute top-16 right-16 z-10 inline-grid size-check place-items-center rounded-full bg-surface-inverse text-text-inverse shadow-thumb-sm animate-pop [&_svg]:size-icon-sm');
/** The dots sit in an 18px box, the line height of the name, so their centre is the name's. */
export const themeGallerySwatchesVariants = cva('flex h-18 shrink-0 items-center');
export const themeGallerySwatchVariants = cva('size-12 rounded-full shadow-[0_0_0_1.5px_var(--cs-color-surface)] not-first:-ml-4');
