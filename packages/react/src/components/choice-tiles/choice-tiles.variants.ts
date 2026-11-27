import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class } from '../../lib/common-props.ts';

// Choice tiles (Foundation 2.0, FOUNDATION D8; was the tile layout of ChoiceGroup). A bare grid of equal tiles that invert when
// chosen. Every tile reads the common props:
//   solid   the tone solid face (neutral: surface-raised; an ink face would look chosen), the on text
//   subtle  the soft face plus a 1px inside tone edge (neutral: border)
//   soft    the soft face (neutral: surface-muted, the tone wash when toned), no edge
//   outline no face, a 1px tone edge (neutral: border)
//   ghost   no face and no edge; the hover overlay only
// selection says how a chosen tile is marked: invert (default, ink face with paper text) or tint (the tone wash with a stronger
// edge, text unchanged). Hover is the fill-hover overlay. Disabled is a colour, not opacity, and drops the chosen marking.

/** How a chosen tile is marked: ink (invert, the default) or a tone tint with a stronger edge (tint). */
export type ChoiceTilesSelection = 'invert' | 'tint';

/** Root: the grid and its gap. auto keeps the tile gap of 6. */
export const choiceTilesVariants = cva('grid w-full', {
  variants: {
    columns: { '1': 'grid-cols-1', '2': 'grid-cols-2', '3': 'grid-cols-3', '4': 'grid-cols-4', '5': 'grid-cols-5' },
    gap: gap2Class,
  },
  compoundVariants: [{ gap: 'auto', className: 'gap-6' }],
  defaultVariants: { columns: '4', gap: 'auto' },
});

// Status tones: the face and text of each variant. Literal class names, so Tailwind generates them.
const statusTile = {
  success: {
    solid: 'bg-success-solid text-success-on', subtle: 'bg-success-wash text-success-text inset-ring inset-ring-success-edge',
    soft: 'bg-success-wash text-success-text', outline: 'text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]', ghost: 'text-success-text',
  },
  warning: {
    solid: 'bg-warning-solid text-warning-on', subtle: 'bg-warning-wash text-warning-text inset-ring inset-ring-warning-edge',
    soft: 'bg-warning-wash text-warning-text', outline: 'text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]', ghost: 'text-warning-text',
  },
  danger: {
    solid: 'bg-danger-solid text-danger-on', subtle: 'bg-danger-wash text-danger-text inset-ring inset-ring-danger-edge',
    soft: 'bg-danger-wash text-danger-text', outline: 'text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]', ghost: 'text-danger-text',
  },
  info: {
    solid: 'bg-info-solid text-info-on', subtle: 'bg-info-wash text-info-text inset-ring inset-ring-info-edge',
    soft: 'bg-info-wash text-info-text', outline: 'text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]', ghost: 'text-info-text',
  },
} as const;

/**
 * One tile: flat, a face or an inside edge by variant. A tile with an icon (glyph) is laid out glyph over name, a tile
 * without one caption over name; the height follows the glyph, so the 1.0 layout axis is gone (D8 §4).
 * The chosen tile inverts (ink face, paper text, no edge) and the inversion alone marks it. Under tint it takes the tone
 * wash and a stronger edge and keeps its text. A chosen disabled tile drops the marking and keeps the check as its mark.
 * Disabled is a colour. Focus draws the ring only.
 */
export const choiceTilesItemVariants = cva(
  [
    'group relative grid content-center place-items-center bg-transparent font-ui outline-none transition-control press',
    'focus-visible:shadow-focus',
    // Chosen: no elevation or edge of the tile's own; the selection sets the edge it wants. The focus ring stays.
    'aria-checked:not-disabled:shadow-none aria-checked:not-disabled:focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'disabled:[&_[data-slot^=choice-tiles-]]:text-text-disabled',
  ],
  {
    variants: {
      glyph: {
        // Name and description read as one pair (owner 2026-10-28): no gap, 16px / 14px line boxes.
        false: 'gap-0 font-semibold [&_[data-slot=choice-tiles-title]]:leading-4',
        // A glyph above the name, 4px apart; the name is regular, in secondary text.
        true: 'gap-4 font-normal text-text-secondary',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      radius: radius2Class,
      size: { xs: '', sm: '', md: '', lg: '' },
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      selection: {
        invert: 'aria-checked:not-disabled:bg-surface-inverse aria-checked:not-disabled:text-text-inverse aria-checked:not-disabled:[&_[data-slot^=choice-tiles-]]:text-text-inverse aria-[checked=false]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
        // The chosen tile takes a 1px inside edge; the tone classes below set its wash, edge and text.
        tint: 'aria-checked:not-disabled:inset-ring',
      },
    },
    compoundVariants: [
      { glyph: false, size: 'xs', className: 'h-40 text-caption' },
      { glyph: false, size: 'sm', className: 'h-48 text-small font-medium' },
      { glyph: false, size: 'md', className: 'h-option-tile-h text-small font-medium' },
      { glyph: false, size: 'lg', className: 'h-64 text-body' },
      { glyph: true, size: 'xs', className: 'h-48 text-caption font-semibold' },
      { glyph: true, size: 'sm', className: 'h-option-tile-h text-caption' },
      { glyph: true, size: 'md', className: 'h-option-tile-icon-h text-caption' },
      { glyph: true, size: 'lg', className: 'h-72 text-small font-medium' },
      // Neutral: the outline and subtle edges are the border token; solid is the raised face. An ink solid would look chosen.
      { variant: 'solid', tone: 'neutral', className: 'bg-surface-raised' },
      { variant: 'subtle', tone: 'neutral', className: 'bg-surface-muted inset-ring inset-ring-border' },
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
      { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      ...(['success', 'warning', 'danger', 'info'] as const).flatMap(tone =>
        (['solid', 'subtle', 'soft', 'outline', 'ghost'] as const).map(variant => ({ variant, tone, className: statusTile[tone][variant] })),
      ),
      // Tint, chosen: the tone wash and a 1px edge one step stronger (neutral: border-strong; a tone: its edge). The text of
      // a solid status tile takes the tone text, since its on colour would sit on the wash.
      { selection: 'tint', tone: 'neutral', className: 'aria-checked:not-disabled:bg-fill-selected aria-checked:not-disabled:inset-ring-border-strong' },
      { selection: 'tint', tone: 'success', className: 'aria-checked:not-disabled:bg-success-wash aria-checked:not-disabled:text-success-text aria-checked:not-disabled:inset-ring-success-edge' },
      { selection: 'tint', tone: 'warning', className: 'aria-checked:not-disabled:bg-warning-wash aria-checked:not-disabled:text-warning-text aria-checked:not-disabled:inset-ring-warning-edge' },
      { selection: 'tint', tone: 'danger', className: 'aria-checked:not-disabled:bg-danger-wash aria-checked:not-disabled:text-danger-text aria-checked:not-disabled:inset-ring-danger-edge' },
      { selection: 'tint', tone: 'info', className: 'aria-checked:not-disabled:bg-info-wash aria-checked:not-disabled:text-info-text aria-checked:not-disabled:inset-ring-info-edge' },
      // Tint, unchosen hover: the overlay on the faces; a neutral outline tile steps its edge to border-strong instead.
      { selection: 'tint', variant: ['solid', 'subtle', 'soft', 'ghost'], className: 'aria-[checked=false]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]' },
      { selection: 'tint', variant: 'outline', tone: 'neutral', className: 'aria-[checked=false]:not-disabled:hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]' },
    ],
    defaultVariants: { glyph: false, tone: 'neutral', variant: 'outline', radius: 'md', shadow: 'none', size: 'md', selection: 'invert' },
  },
);

export const choiceTilesIconVariants = cva('inline-grid size-check place-items-center text-text [&_svg]:size-full');
export const choiceTilesDescriptionVariants = cva('text-caption leading-14 font-normal text-text-tertiary', {
  variants: {
    selection: { invert: 'group-aria-checked:text-text-inverse/75', tint: '' },
  },
  defaultVariants: { selection: 'invert' },
});
/** The check of a chosen tile, top-right, 14px. Drawn only when check is on, or for a chosen disabled tile. */
export const choiceTilesCheckVariants = cva('pointer-events-none absolute top-4 right-4 inline-grid size-icon-sm place-items-center text-text animate-pop [&_svg]:size-full');

