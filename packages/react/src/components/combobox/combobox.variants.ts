import { optionRowSize } from '../menu/menu.variants.ts';
import { cva } from 'class-variance-authority';

/**
 * The stack. The field the user sees takes tone, variant and size: the search Input in inline mode, the PickerTrigger in
 * popup mode. The floating surface (the listbox in inline mode, the panel in popup mode) takes radius and shadow, and
 * nothing else changes its look. The field family sizes (32 · 36 · 40 · 44) and the option row sizes (32 · 36 · 40 · 44)
 * are the same names, so a row lines up with its field.
 * inline mode: the Input, 6px, then the listbox. popup mode rendered in place: the trigger, then the panel 14px below
 * (font picker; the gap steps with the size: xs 8, sm 12). Floating, the root holds only the trigger.
 */
export const comboboxVariants = cva('grid min-w-0 gap-6 outline-none', {
  variants: {
    mode: { inline: '', popup: 'gap-14' },
    size: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { mode: 'popup', size: 'xs', className: 'gap-8' },
    { mode: 'popup', size: 'sm', className: 'gap-12' },
  ],
  defaultVariants: { mode: 'inline', size: 'md' },
});

/**
 * The listbox. inline mode: it is the menu surface itself (applied in the component), follows the input width and
 * scrolls past 220px. popup mode: a plain block inside the panel. Rows are 2px apart (owner 2026-10-27 / 10-28, font
 * picker and model menu: rows never touch, so a hovered row and the inverted chosen row stay separate). Ungrouped in a
 * panel it sits 8px under the search (4px search margin + 4px here; owner 2026-10-27, font picker); grouped, the heading
 * margin gives the space (model menu).
 */
export const comboboxListboxVariants = cva('grid min-w-0', {
  variants: {
    mode: { inline: 'max-h-listbox-max overflow-y-auto', popup: '' },
    grouped: { true: 'gap-4', false: 'gap-4' },
  },
  compoundVariants: [{ mode: 'popup', grouped: false, className: 'mt-4' }],
  defaultVariants: { mode: 'inline', grouped: false },
});

/** One group: heading, then its options 4px apart (the surface padding). */
export const comboboxGroupVariants = cva('grid gap-4');

/**
 * Option state on top of the menu item anatomy: the chosen option takes the light fill-selected and keeps its text
 * colours, with a trailing check (owner 2026-11-12, as the menu item), never a tone wash and never the focus ring.
 * Hover or highlight is the grey fill only (owner 2026-10-27: no outline); on the chosen option it is an overlay of
 * fill-hover over fill-selected. A disabled chosen option is surface-muted. The row is at least the menu item height and
 * grows with two-line content (renderOption). Applied after the menu item classes.
 */
export const comboboxOptionVariants = cva([
  // Height, padding and gap come from the option row scale (menuItemVariants size = optionRowSize); the row grows from its
  // min-height with two-line content. Selected is the same fill-selected as Menu and Select.
  'data-[selected]:not-data-[disabled]:bg-fill-selected',
  'data-[selected]:not-data-[disabled]:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] data-[selected]:not-data-[disabled]:data-[highlighted]:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
  'data-[disabled]:data-[selected]:bg-surface-muted',
]);

/** Leading swatch, icon or tile: 16px icons, tertiary (the chosen option keeps it). Direct icons only, so a tile keeps its own glyph size. */
export const comboboxLeadingVariants = cva('inline-flex shrink-0 items-center justify-center text-text-tertiary group-data-[disabled]:text-text-disabled [&>svg]:size-icon-md');

/** Label and description on one baseline (owner 2026-10-28, model menu): the label keeps its width, the description truncates first. */
export const comboboxTextVariants = cva('flex min-w-0 flex-1 items-baseline gap-8');

export const comboboxLabelVariants = cva('max-w-full shrink-0 truncate');

/** One-line summary after the label. Tertiary; disabled colour. */
export const comboboxDescriptionVariants = cva('min-w-0 truncate text-caption text-text-tertiary group-data-[disabled]:text-text-disabled');

/** Trailing check of the chosen option (secondary); it takes the end position when there is no meta. */
export const comboboxCheckVariants = cva('inline-flex shrink-0 items-center text-text-secondary group-data-[disabled]:text-text-disabled [&_svg]:size-icon-sm', {
  variants: { end: { true: 'ml-auto', false: '' } },
  defaultVariants: { end: true },
});

/** Right-aligned type or hint (color, dimension). Tertiary. */
export const comboboxMetaVariants = cva('ml-auto shrink-0 text-caption text-text-tertiary');

/** Trailing badge (Project, Missing) of an option that is not chosen; the check takes its place on the chosen one. */
export const comboboxBadgeVariants = cva('inline-flex shrink-0 items-center');

export const comboboxEmptyVariants = cva('flex items-center text-body text-text-tertiary', {
  variants: { size: optionRowSize },
  defaultVariants: { size: 'md' },
});

/**
 * popup mode: the panel is the Menu surface (raised face, md corner, shadow md by default) holding the search, the listbox
 * and the footer. A column flex, so the search and listbox margins add up. width md = 280 (font picker), lg = 300 (model
 * menu), trigger = the trigger width. In place it centres in its column and shrinks with it; floating it scrolls within
 * the available height.
 */
export const comboboxPanelVariants = cva('flex min-w-0 flex-col', {
  variants: {
    width: { trigger: 'w-[var(--radix-popover-trigger-width)]', md: 'w-popover-md', lg: 'w-model-menu-w' },
    // In place the panel enters once it mounts (it is conditionally mounted, so it has no exit).
    inline: { true: 'max-w-full justify-self-center animate-enter enter-scale origin-top', false: 'z-60 max-h-(--radix-popover-content-available-height) overflow-y-auto' },
  },
  compoundVariants: [
    // In place there is no Radix trigger variable: the panel follows the width of the combobox, which is the trigger's.
    { width: 'trigger', inline: true, className: 'w-full' },
  ],
  defaultVariants: { width: 'md', inline: false },
});

/** The search Input wrapper, 4px above the list. */
export const comboboxSearchVariants = cva('mb-4 text-body');

/** In place and closed: an invisible zero-height box as wide as the panel in the trigger's cell, so the trigger has one width open or closed (owner 2026-10-27, font picker). */
export const comboboxSizerVariants = cva('invisible col-start-1 row-start-1 h-0 max-w-full', {
  variants: { width: { trigger: 'w-0', md: 'w-popover-md', lg: 'w-model-menu-w' } },
  defaultVariants: { width: 'md' },
});

/** The trigger shares its grid cell with the sizer. */
export const comboboxTriggerVariants = cva('col-start-1 row-start-1');

/** Footer rows after the listbox, 2px apart and 2px under it. */
export const comboboxFooterVariants = cva('grid gap-4');

/**
 * A footer action row (model menu "Connect provider…"): the option box in tertiary text. It is a Tab stop, so focus
 * draws the ring.
 */
export const comboboxRowVariants = cva([
  'flex w-full min-w-0 cursor-pointer items-center rounded-sm text-left text-body text-text-tertiary outline-none',
  'hover:bg-fill-hover focus-visible:bg-fill-hover focus-visible:shadow-focus transition-control press',
], {
  variants: { size: optionRowSize },
  defaultVariants: { size: 'md' },
});

/**
 * The row label. shimmer (owner 2026-10-28, model menu): the shimmer sweeps the tertiary label, so the row reads as an
 * action waiting to happen rather than a disabled option (flags.agent shimmer=true, P2). Reduced motion stops the sweep.
 */
export const comboboxRowLabelVariants = cva('min-w-0 truncate', {
  variants: { shimmer: { true: 'shimmer', false: '' } },
  defaultVariants: { shimmer: false },
});

/**
 * 18px tile with one centred capital or a 12px glyph. A provider tint is the category colour of its family (the mark
 * for the fill, the ink on the face for the glyph; FOUNDATION 분류 색), kept on the chosen (inverted) option. neutral: the
 * track fill with a secondary glyph (the + of a connect row). Disabled fill and text on a disabled option.
 */
export const comboboxTileVariants = cva('inline-grid size-check shrink-0 place-items-center rounded-sm text-caption font-semibold group-data-[disabled]:bg-surface-muted group-data-[disabled]:text-text-disabled [&_svg]:size-icon-xs', {
  variants: {
    tint: {
      neutral: 'bg-fill-pressed text-text-secondary',
      coral: 'bg-category-coral text-category-coral-ink', iris: 'bg-category-blue text-category-blue-ink', mint: 'bg-category-green text-category-green-ink',
      amber: 'bg-category-yellow text-category-yellow-ink', slate: 'bg-text-tertiary text-text-inverse',
    },
  },
  defaultVariants: { tint: 'iris' },
});
