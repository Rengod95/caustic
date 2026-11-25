import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, type BlockRadius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// Choice group (Foundation 2.0, FOUNDATION D8). A bare grid: the items are the visible boxes. layout (card, tile, answer)
// sets the item skin, the gap and the default columns. Every item reads the common props:
//   solid   the tone solid face (neutral: surface-raised, see the tile note), the on text
//   subtle  the soft face plus a 1px inside tone edge (neutral: border)
//   soft    the soft face (neutral: surface-muted, the tone wash when toned), no edge
//   outline no face, a 1px tone edge (neutral: border)
//   ghost   no face and no edge; the hover overlay only
// selection says how a chosen item is marked (the group's selection prop, DP-66):
//   invert  the default: the chosen item inverts to ink (surface-inverse with text-inverse) in every variant, and its
//           indicator inverts with it (a neutral mark is paper with an ink dot)
//   tint    no inversion: the chosen item takes the tone wash (neutral: fill-selected) with its text unchanged, and a 1px
//           inside edge one step stronger than the resting edge (neutral: border-strong; a tone: its edge). The indicator
//           of a neutral mark is an ink disc with a paper dot; a status tone keeps its solid.
// Hover is the fill-hover overlay, a background image over the face, so the face colour stays under it. Under tint an
// outline item does not take the overlay: its edge steps to border-strong instead. Disabled is a colour, not opacity, and
// drops the chosen marking of either selection.

/** How a chosen item is marked: ink (invert, the default) or a tone tint with a stronger edge (tint). */
export type ChoiceSelection = 'invert' | 'tint';

/** Root: the grid and its gap. auto keeps the gap of the layout (card 10, tile and answer 6). */
export const choiceGroupVariants = cva('grid w-full', {
  variants: {
    layout: {
      card: 'grid-cols-[repeat(auto-fit,minmax(min(100%,calc(var(--spacing) * 180)),1fr))]',
      tile: '',
      answer: '',
    },
    columns: { auto: '', '1': 'grid-cols-1', '2': 'grid-cols-2', '3': 'grid-cols-3', '4': 'grid-cols-4', '5': 'grid-cols-5' },
    // Space between items (D8 gap axis). auto is the layout's own gap below.
    gap: gap2Class,
  },
  compoundVariants: [
    { gap: 'auto', layout: 'card', className: 'gap-10' },
    { gap: 'auto', layout: 'tile', className: 'gap-6' },
    { gap: 'auto', layout: 'answer', className: 'gap-6' },
  ],
  defaultVariants: { layout: 'card', columns: 'auto', gap: 'auto' },
});

// The question: the voice serif, 4px more under it than between the items, so the items group under it (10px question
// to the first answer against 6px between answers). It spans every column.
export const choiceGroupQuestionVariants = cva('col-span-full mb-4 font-voice text-prose text-text');

// ---- layout card (was ChoiceCards), painted on CardChoice ----------------------------------------------------------
// CardChoice brings the button, role, aria-checked, data-state, the focus ring and the chosen inversion. It is rendered
// with the plain skin; these classes put the card look on it: a two-column grid (content | indicator), the face of the
// variant and the padding of the size. radius and shadow are set here, so they win over the card's own (the class merge
// of CardChoice keeps the last value). The chosen inversion of CardChoice is re-set by selection (invert or tint).
export const choiceGroupCardVariants = cva(
  [
    'grid grid-cols-[1fr_auto] content-start items-start',
    // Chosen: no elevation and no edge of the card's own (the selection sets the edge it wants).
    'data-[state=checked]:not-disabled:shadow-none',
    // Disabled is a colour, not opacity, and drops the inversion. A checked disabled card keeps a 1.5px edge.
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'data-[state=checked]:disabled:shadow-[inset_0_0_0_1.5px_var(--cs-color-border-subtle)]',
    'disabled:[&_[data-slot^=choice-group-]]:text-text-disabled',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-surface-raised',
        subtle: 'bg-surface-muted inset-ring inset-ring-border',
        soft: 'bg-surface-muted',
        outline: 'bg-transparent shadow-edge',
        ghost: 'bg-transparent',
      },
      size: { xs: 'gap-2 p-8', sm: 'gap-4 p-10', md: 'gap-4 p-14', lg: 'gap-6 p-20' },
      radius: radius2Class,
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      selection: {
        // The unchosen hover overlay (every variant) and the ink of a chosen card.
        invert: 'data-[state=unchecked]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] data-[state=checked]:not-disabled:bg-surface-inverse data-[state=checked]:not-disabled:text-text-inverse data-[state=checked]:not-disabled:inset-ring-transparent',
        // The chosen card keeps its text and takes a 1px inside edge; the tone classes below set its wash and colour.
        tint: 'data-[state=checked]:not-disabled:text-text data-[state=checked]:not-disabled:inset-ring',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    },
    compoundVariants: [
      { selection: 'tint', tone: 'neutral', className: 'data-[state=checked]:not-disabled:bg-fill-selected data-[state=checked]:not-disabled:inset-ring-border-strong' },
      { selection: 'tint', tone: 'success', className: 'data-[state=checked]:not-disabled:bg-success-wash data-[state=checked]:not-disabled:inset-ring-success-edge' },
      { selection: 'tint', tone: 'warning', className: 'data-[state=checked]:not-disabled:bg-warning-wash data-[state=checked]:not-disabled:inset-ring-warning-edge' },
      { selection: 'tint', tone: 'danger', className: 'data-[state=checked]:not-disabled:bg-danger-wash data-[state=checked]:not-disabled:inset-ring-danger-edge' },
      { selection: 'tint', tone: 'info', className: 'data-[state=checked]:not-disabled:bg-info-wash data-[state=checked]:not-disabled:inset-ring-info-edge' },
      // Tint, unchosen hover: the fill-hover overlay on the faces; an outline card keeps its face and steps its edge. CardChoice
      // lays its own unconditional hover overlay, so the outline turns the background image off for the unchosen state.
      { selection: 'tint', variant: ['solid', 'subtle', 'soft', 'ghost'], className: 'data-[state=unchecked]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]' },
      { selection: 'tint', variant: 'outline', className: 'data-[state=unchecked]:not-disabled:hover:bg-none data-[state=unchecked]:not-disabled:hover:shadow-edge-strong' },
    ],
    defaultVariants: { variant: 'outline', size: 'md', radius: 'md', shadow: 'none', selection: 'invert', tone: 'neutral' },
  },
);

export const choiceGroupCardTitleVariants = cva('col-start-1 row-start-1 font-semibold text-text', {
  variants: {
    size: { xs: 'text-small font-medium', sm: 'text-body', md: 'text-body font-medium', lg: 'text-title-sm' },
    selection: { invert: 'group-data-[state=checked]/card:group-enabled/card:text-text-inverse', tint: '' },
  },
  defaultVariants: { size: 'md', selection: 'invert' },
});

/**
 * The indicator of a card, top-right: a disc with a dot (single) or a check (multiple). Unchosen it is the surface with a
 * strong edge. Chosen, the neutral mark is paper with an ink dot under invert, and an ink disc with a paper dot under tint;
 * a status tone takes its solid with its on colour in both. A disabled indicator drops the tone: disabled face and edge,
 * the dot or check in disabled text.
 */
export const choiceGroupCardIndicatorVariants = cva(
  [
    'col-start-2 row-start-1 bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] [&_[data-slot=card-indicator-dot]]:bg-current [&_svg]:size-icon-sm',
    'group-disabled/card:bg-surface-muted group-disabled/card:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'group-data-[state=checked]/card:group-disabled/card:bg-surface-muted group-data-[state=checked]/card:group-disabled/card:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      tone: {
        neutral: 'text-surface',
        success: 'text-success-on group-data-[state=checked]/card:bg-success-solid',
        warning: 'text-warning-on group-data-[state=checked]/card:bg-warning-solid',
        danger: 'text-danger-on group-data-[state=checked]/card:bg-danger-solid',
        info: 'text-info-on group-data-[state=checked]/card:bg-info-solid',
      },
      selection: { invert: '', tint: '' },
    },
    compoundVariants: [
      { selection: 'invert', tone: 'neutral', className: 'group-data-[state=checked]/card:bg-text-inverse group-data-[state=checked]/card:text-surface-inverse' },
      { selection: 'tint', tone: 'neutral', className: 'group-data-[state=checked]/card:bg-surface-inverse group-data-[state=checked]/card:text-text-inverse' },
    ],
    defaultVariants: { tone: 'neutral', selection: 'invert' },
  },
);

// Description one short line under the title, tertiary; price a large figure on its own row in tabular figures, its unit
// 4px after it, so the digits line up from card to card and the unit stays attached to the number. Under invert the
// chosen text is the inverted paper (the secondary lines at 75%); under tint it keeps its colour.
// The description is text-small (12px), text-body (13px) on the large card.
export const choiceGroupCardDescriptionVariants = cva('col-start-1 font-normal text-text-tertiary', {
  variants: {
    size: { xs: 'text-small', sm: 'text-small', md: 'text-small', lg: 'text-body' },
    selection: { invert: 'group-data-[state=checked]/card:group-enabled/card:text-text-inverse/75', tint: '' },
  },
  defaultVariants: { size: 'md', selection: 'invert' },
});
export const choiceGroupPriceVariants = cva('col-span-full mt-6 text-title-lg tabular-nums text-text', {
  variants: {
    selection: { invert: 'group-data-[state=checked]/card:group-enabled/card:text-text-inverse', tint: '' },
  },
  defaultVariants: { selection: 'invert' },
});
export const choiceGroupPriceUnitVariants = cva('ms-4 text-caption text-text-tertiary', {
  variants: {
    selection: { invert: 'group-data-[state=checked]/card:group-enabled/card:text-text-inverse/75', tint: '' },
  },
  defaultVariants: { selection: 'invert' },
});

// ---- layout tile (was OptionTiles) ----------------------------------------------------------------------------------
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
export const choiceGroupTileVariants = cva(
  [
    'group relative grid content-center place-items-center bg-transparent font-ui outline-none transition-control press',
    'focus-visible:shadow-focus',
    // Chosen: no elevation or edge of the tile's own; the selection sets the edge it wants. The focus ring stays.
    'aria-checked:not-disabled:shadow-none aria-checked:not-disabled:focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'disabled:[&_[data-slot^=choice-group-]]:text-text-disabled',
  ],
  {
    variants: {
      glyph: {
        // Name and description read as one pair (owner 2026-10-28): no gap, 16px / 14px line boxes.
        false: 'gap-0 font-semibold [&_[data-slot=choice-group-title]]:leading-4',
        // A glyph above the name, 4px apart; the name is regular, in secondary text.
        true: 'gap-4 font-normal text-text-secondary',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      radius: radius2Class,
      size: { xs: '', sm: '', md: '', lg: '' },
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      selection: {
        invert: 'aria-checked:not-disabled:bg-surface-inverse aria-checked:not-disabled:text-text-inverse aria-checked:not-disabled:[&_[data-slot^=choice-group-]]:text-text-inverse aria-[checked=false]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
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

export const choiceGroupTileIconVariants = cva('inline-grid size-check place-items-center text-text [&_svg]:size-full');
export const choiceGroupTileDescriptionVariants = cva('text-caption leading-3.5 font-normal text-text-tertiary', {
  variants: {
    selection: { invert: 'group-aria-checked:text-text-inverse/75', tint: '' },
  },
  defaultVariants: { selection: 'invert' },
});
/** The check of a chosen tile, top-right, 14px. Drawn only when check is on, or for a chosen disabled tile. */
export const choiceGroupCheckVariants = cva('pointer-events-none absolute top-4 right-4 inline-grid size-icon-sm place-items-center text-text animate-pop [&_svg]:size-full');

// ---- layout answer (was Clarification) -----------------------------------------------------------------------------
// Rows of an indicator column and the text. variant is the row face, size the padding and type, radius and shadow by token.
export const choiceGroupAnswerVariants = cva(
  [
    'group grid grid-cols-[var(--cs-icon-lg)_1fr] gap-8 text-left font-ui text-text',
    'outline-none transition-control focus-visible:shadow-focus',
    // Chosen: no elevation of the row's own; the selection sets its edge. The focus ring stays in both.
    'data-[state=checked]:not-disabled:shadow-none data-[state=checked]:not-disabled:focus-visible:shadow-focus',
    // Disabled is a colour: the tone drops to the disabled text and edge; a chosen disabled row keeps a 1.5px edge.
    'disabled:pointer-events-none disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'data-[state=checked]:disabled:shadow-[inset_0_0_0_1.5px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-surface-raised',
        subtle: 'bg-surface-muted inset-ring inset-ring-border',
        soft: 'bg-surface-muted',
        // The hairline steps to border-strong on hover, so the hovered row reads raised, not faded.
        outline: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] data-[state=unchecked]:not-disabled:hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]',
        ghost: 'bg-transparent',
      },
      size: { xs: 'p-6 text-caption', sm: 'p-8 text-small font-medium', md: 'p-10 text-body', lg: 'p-12 text-body font-medium' },
      radius: radius2Class,
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      selection: {
        // The unchosen hover overlay (every variant) and the ink of a chosen row.
        invert: 'data-[state=unchecked]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] data-[state=checked]:not-disabled:bg-surface-inverse data-[state=checked]:not-disabled:text-text-inverse data-[state=checked]:not-disabled:inset-ring-transparent',
        // The chosen row takes a 1px inside edge; the tone classes below set its wash and edge. Its text keeps its colour.
        tint: 'data-[state=checked]:not-disabled:inset-ring',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    },
    compoundVariants: [
      { selection: 'tint', tone: 'neutral', className: 'data-[state=checked]:not-disabled:bg-fill-selected data-[state=checked]:not-disabled:inset-ring-border-strong' },
      { selection: 'tint', tone: 'success', className: 'data-[state=checked]:not-disabled:bg-success-wash data-[state=checked]:not-disabled:inset-ring-success-edge' },
      { selection: 'tint', tone: 'warning', className: 'data-[state=checked]:not-disabled:bg-warning-wash data-[state=checked]:not-disabled:inset-ring-warning-edge' },
      { selection: 'tint', tone: 'danger', className: 'data-[state=checked]:not-disabled:bg-danger-wash data-[state=checked]:not-disabled:inset-ring-danger-edge' },
      { selection: 'tint', tone: 'info', className: 'data-[state=checked]:not-disabled:bg-info-wash data-[state=checked]:not-disabled:inset-ring-info-edge' },
      // Tint, unchosen hover: the fill-hover overlay on the faces; an outline row keeps its face and steps its edge (variant outline).
      { selection: 'tint', variant: ['solid', 'subtle', 'soft', 'ghost'], className: 'data-[state=unchecked]:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]' },
    ],
    defaultVariants: { variant: 'outline', size: 'md', radius: 'md', shadow: 'none', selection: 'invert', tone: 'neutral' },
  },
);

// The mark of a row: a disc (single) or a rounded square (multiple) with its dot or check in currentColor. Neutral is paper
// with an ink dot when chosen under invert, and an ink disc with a paper dot under tint; a status tone takes its solid with
// its on colour in both.
export const choiceGroupAnswerIndicatorVariants = cva(
  [
    'pointer-events-none inline-grid size-check shrink-0 place-items-center bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] group-data-[state=checked]:shadow-none transition-control',
    'group-disabled:bg-surface-muted group-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] group-disabled:text-text-disabled',
    'group-data-[state=checked]:group-disabled:bg-surface-muted group-data-[state=checked]:group-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      type: { single: 'rounded-full', multiple: 'rounded-sm' },
      tone: {
        neutral: 'text-surface',
        success: 'text-success-on group-data-[state=checked]:bg-success-solid',
        warning: 'text-warning-on group-data-[state=checked]:bg-warning-solid',
        danger: 'text-danger-on group-data-[state=checked]:bg-danger-solid',
        info: 'text-info-on group-data-[state=checked]:bg-info-solid',
      },
      selection: { invert: '', tint: '' },
    },
    compoundVariants: [
      { selection: 'invert', tone: 'neutral', className: 'group-data-[state=checked]:bg-text-inverse group-data-[state=checked]:text-surface-inverse' },
      { selection: 'tint', tone: 'neutral', className: 'group-data-[state=checked]:bg-surface-inverse group-data-[state=checked]:text-text-inverse' },
    ],
    defaultVariants: { type: 'single', tone: 'neutral', selection: 'invert' },
  },
);

// The description sits inside the title block, 4px under the label, so it aligns with the label. Under invert a chosen
// description is the inverted paper at 75%; under tint it keeps its colour. xs and sm are caption, md and lg are small.
export const choiceGroupAnswerDescriptionVariants = cva(
  'block pt-4 font-normal text-text-tertiary group-disabled:text-text-disabled group-data-[state=checked]:group-disabled:text-text-disabled',
  {
    variants: {
      size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-small' },
      selection: { invert: 'group-data-[state=checked]:text-text-inverse/75', tint: '' },
    },
    defaultVariants: { size: 'md', selection: 'invert' },
  },
);

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva calls, so the cva only sees 2.0 keys.

/** accent and agent have no 2.0 colour: they read as neutral (ink). */
export type LegacyTone = 'accent' | 'agent';
/** 1.0 radius names without a 2.0 name, and full (a choice item is a card, not a pill), mapped to the nearest 2.0 radius. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** 1.0 elevations, mapped to the 2.0 height shadows (1 → sm, 2–3 → md, 4–5 → lg). */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';
/** 1.0 tile layouts (caption, icon). The glyph layout now follows the item, so they only mean the tile layout. */
export type LegacyLayout = 'caption' | 'icon';
/** The layout values of the group. */
export type ChoiceLayout = 'card' | 'tile' | 'answer';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

export function toRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

export function toShadow2(shadow: Shadow2 | LegacyShadow | undefined): Shadow2 | undefined {
  switch (shadow) {
    case '1':
      return 'sm';
    case '2':
    case '3':
      return 'md';
    case '4':
    case '5':
      return 'lg';
    default:
      return shadow;
  }
}

/** The layout of the group. A 1.0 tile layout (caption, icon) means the tile layout; appearance is the 1.0 name of layout. */
export function toLayout(layout: ChoiceLayout | LegacyLayout | undefined, appearance: ChoiceLayout | undefined): ChoiceLayout {
  if (layout === 'caption' || layout === 'icon') return 'tile';
  return layout ?? appearance ?? 'card';
}
