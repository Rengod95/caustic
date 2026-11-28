import { cva, type VariantProps } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/** Outer wrapper: stacks an outside heading, lists and a footer note. */
export const listGroupVariants: (props?: ClassProp | undefined) => string = cva('grid w-full gap-6');

/** Caption above a list, outside the surface. */
export const listGroupHeadingVariants: (props?: ClassProp | undefined) => string = cva('px-14 font-ui text-caption font-medium uppercase text-text-tertiary');

/** Note below a list, outside the surface. */
export const listGroupFooterVariants: (props?: ClassProp | undefined) => string = cva('px-14 pb-2 font-ui text-small text-text-tertiary');

/**
 * The inline surface: one depth cue, the 1px inner line (shadow-edge, no elevation). Opaque pixels, never glass.
 * variant: grouped (default) is the inset-grouped surface (surface fill, hairline edge); opaque is the inspector collection
 * (the former AppendList): the same fill with compact rows, a semibold heading, rows with a full-width top edge and an add row;
 * subtle = the soft fill plus a 1px inside edge; soft = the soft fill, no edge; outline = no fill, one 1px edge; ghost = no fill
 * or edge. The list is a layout primitive with no status colour. radius replaces the md corner. Unset keeps all of this.
 * Where the surface has no fill of its own (outline, subtle, soft, ghost) the heading does not redraw the edge (--list-edge
 * transparent), so the edge and the heading never stack into a double line.
 */
export const listVariants: (props?: ({ variant?: "outline" | "soft" | "subtle" | "ghost" | "grouped" | "opaque" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    // overflow clip (not hidden) clips the corners without making the list a scroll container, so the heading can stick
    // inside a scrolling parent. --list-edge is the hairline colour, redrawn by the heading band over its own fill.
    'group/list w-full overflow-clip bg-surface font-ui text-body text-text shadow-edge [--list-edge:var(--cs-color-border-subtle)]',
    // One separator column: every separator starts at 14 + the widest leading element + 12, so a mixed list
    // draws one clean column of hairlines. Each leading kind present publishes its width; the rows take the max.
    'has-[[data-lead=tile]]:[--li-max-tile:var(--cs-size-list-tile)] has-[[data-lead=avatar]]:[--li-max-avatar:var(--cs-size-avatar-lg)]',
    'has-[[data-lead=thumb]]:[--li-max-thumb:calc(var(--spacing)*64)] has-[[data-lead=check]]:[--li-max-check:var(--cs-size-check)]',
    // Reorder rows: the grip (16), or the grip, a 12 gap and the 22px position badge (50) when numbered.
    'has-[[data-lead=grip]]:[--li-max-grip:var(--cs-icon-md)] has-[[data-lead=grip-index]]:[--li-max-grip:calc(var(--spacing)*50)]',
    'has-[[data-lead=tile],[data-lead=avatar],[data-lead=thumb],[data-lead=check],[data-lead=grip],[data-lead=grip-index]]:[--li-sep-gap:calc(var(--spacing)*12)]',
  ],
  {
    variants: {
      variant: {
        grouped: '',
        opaque: 'overflow-hidden',
        subtle: `bg-surface-muted shadow-none [--list-edge:transparent] ${subtleEdgeClass.neutral}`,
        soft: 'bg-surface-muted shadow-none [--list-edge:transparent]',
        outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)] [--list-edge:transparent]',
        ghost: 'bg-transparent shadow-none [--list-edge:transparent]',
      },
      radius: radiusClass,
    },
    defaultVariants: { variant: 'grouped', radius: 'md' },
  },
);

/** dividers={false}: no separator between rows (the top-edge pseudo-element, or the opaque border-top) and each row takes lg corners so its hover fill reads as a pill. */
export const listDividersVariants: (props?: ({ dividers?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: { dividers: { true: '', false: '[&_[data-slot=list-row]]:rounded-md [&_[data-slot=list-row]]:border-t-0 [&_[data-slot=list-row]]:before:hidden' } },
  defaultVariants: { dividers: true },
});

/** The opaque surface steps its type with the list size (md = ui-dense, the former AppendList). */
export const listOpaqueVariants: (props?: ({ rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: { rowSize: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-body', lg: 'text-body' } },
  defaultVariants: { rowSize: 'md' },
});

/** Caption inside the surface. grouped: a sticky band that keeps the list's own fill, a hairline below,
 *  and sticks to the top of a scrolling parent so long lists keep their context; it redraws the list edge on its top and
 *  sides (its fill would cover the inset hairline) and inherits the top corners. opaque: the collection title row (the
 *  former AppendList heading), semibold primary, no hairline (the first row draws its own top edge). band (headingBand,
 *  default off): the heading sits on a bg.inset strip so it reads apart from the first row. */
export const listHeadingVariants: (props?: ({ surface?: "grouped" | "opaque" | null | undefined; rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined; band?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('flex items-center justify-between font-ui', {
  variants: {
    surface: {
      grouped: [
        'sticky top-0 z-10 rounded-t-[inherit] bg-inherit px-14 pb-8 pt-12 text-caption font-medium uppercase text-text-tertiary',
        'shadow-[inset_0_-1px_0_var(--cs-color-border-subtle),inset_0_1px_0_var(--list-edge,transparent),inset_1px_0_0_var(--list-edge,transparent),inset_-1px_0_0_var(--list-edge,transparent)]',
      ],
      opaque: 'px-12 font-semibold text-text',
    },
    rowSize: { xs: '', sm: '', md: '', lg: '' },
    band: { true: 'rounded-t-[inherit] bg-bg-sunken', false: '' },
  },
  compoundVariants: [
    { surface: 'opaque', rowSize: 'xs', className: 'py-6 text-caption' },
    { surface: 'opaque', rowSize: 'sm', className: 'py-8 text-small font-medium' },
    { surface: 'opaque', rowSize: 'md', className: 'py-10 text-body' },
    { surface: 'opaque', rowSize: 'lg', className: 'py-12 text-body' },
    // The opaque band's fill would cover the inset hairline: it redraws the edge on its top and sides.
    { surface: 'opaque', band: true, className: 'shadow-[inset_0_1px_0_var(--list-edge,transparent),inset_1px_0_0_var(--list-edge,transparent),inset_-1px_0_0_var(--list-edge,transparent)]' },
  ],
  defaultVariants: { surface: 'grouped', rowSize: 'md', band: false },
});

/** The heading text; truncates so a long title never pushes the end content out. */
export const listHeadingTitleVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 truncate');

export const listHeadingEndVariants: (props?: ({ surface?: "grouped" | "opaque" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: { surface: { grouped: '', opaque: 'flex flex-none items-center' } },
  defaultVariants: { surface: 'grouped' },
});

/**
 * The ul: list style removed, explicit role on the element. With dividers the rows touch and hairlines separate them; without
 * dividers the rows are pills and the gap between them steps with the row size (xs 2, sm 4, md 4, lg 8), like the row height.
 */
export const listItemsVariants: (props?: ({ dividers?: boolean | null | undefined; rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('m-0 list-none p-0', {
  variants: {
    dividers: { true: '', false: 'grid' },
    rowSize: { xs: '', sm: '', md: '', lg: '' },
  },
  compoundVariants: [
    { dividers: false, rowSize: 'xs', className: 'gap-2' },
    { dividers: false, rowSize: 'sm', className: 'gap-4' },
    { dividers: false, rowSize: 'md', className: 'gap-4' },
    { dividers: false, rowSize: 'lg', className: 'gap-8' },
  ],
  defaultVariants: { dividers: true, rowSize: 'md' },
});

/**
 * One row (the li). The separator is the top edge pseudo-element. Every separator of a list starts at the same inset: 14 +
 * the widest leading element of the list + 12 (the list publishes the widths, listVariants), or 14 when no row has one. A row
 * outside a List falls back to its own leading width. Selection (data-state checked): the row takes the fill-selected overlay
 * (the text keeps its ink); hover while checked stays fill-selected; data-disabled drops it to surface-muted and the
 * disabled text. The behaviour axes:
 * - reorder: grab cursor, no text selection, hover fill; it moves by --li-y. data-dragging lifts it like an object in the
 *   hand: surface.raised, elevation 3, 1.5% larger, lg corners, above its neighbours, no separator.
 *   data-follow (pointer drag) follows the pointer without a translate transition; the rows it passes slide (base duration)
 *   to open its slot. The root's data-settling frame drops the transitions so the slid rows take their committed place
 *   without moving twice. Reduced motion: base.css zeroes the transitions, so rows jump instead of sliding.
 * - actions hover: the row fills on hover (its tools fade in); swipe: the li clips the sliding body and the tray, and the
 *   separator paints above the opaque body.
 */
export const listRowVariants: (props?: ({ rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined; enter?: boolean | null | undefined; reorder?: boolean | null | undefined; actions?: "none" | "hover" | "swipe" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group/row relative text-body text-text',
    'before:absolute before:end-0 before:top-0 before:h-px before:bg-border-subtle',
    'before:start-[calc(var(--spacing)*14+max(var(--li-lead,0px),var(--li-max-tile,0px),var(--li-max-avatar,0px),var(--li-max-thumb,0px),var(--li-max-check,0px),var(--li-max-grip,0px))+var(--li-sep-gap,0px))] first:before:hidden',
    'has-[[data-slot=list-trigger]]:hover:bg-fill-hover has-[[data-slot=list-trigger]:active]:bg-fill-pressed',
    'data-[state=checked]:not-data-[disabled]:bg-fill-selected data-[state=checked]:not-data-[disabled]:hover:bg-fill-selected',
    'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:data-[state=checked]:bg-surface-muted',
    'data-[dragging]:z-10 data-[dragging]:scale-[1.015] data-[dragging]:rounded-md data-[dragging]:bg-surface-raised data-[dragging]:shadow-md data-[dragging]:before:hidden',
    'data-[follow]:cursor-grabbing data-[follow]:transition-[background-color,box-shadow,scale]',
    'group-data-[settling]/list:transition-none',
    // A row that is leaving (data-state closed, set by List while usePresence keeps it drawn) takes no input; ListRow plays its exit (playRowPresence).
    'data-[state=closed]:pointer-events-none',
  ],
  {
    variants: {
      rowSize: { xs: '', sm: '', md: '', lg: '' },
      // enter: the row was added after the list mounted (it opens through playRowPresence); the rows of the first paint do not.
      enter: { true: '', false: '' },
      reorder: {
        true: 'cursor-grab select-none translate-y-[var(--li-y,0px)] transition-[background-color,box-shadow,scale,translate] duration-base ease-in-out hover:bg-fill-hover',
        false: 'transition-[background-color] duration-quick ease-standard',
      },
      actions: { none: '', hover: 'hover:bg-fill-hover', swipe: 'overflow-hidden before:z-20' },
    },
    defaultVariants: { rowSize: 'md', reorder: false, actions: 'none', enter: false },
  },
);

/** The row box: flex, 12 gap, 14 / 8 padding, minimum height by size. On the li, or on the sliding body of a swipe row. */
export const listRowBoxVariants: (props?: ({ rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('flex items-center gap-12 px-14 py-8', {
  variants: { rowSize: { xs: 'min-h-row-xl', sm: 'min-h-control-2xl', md: 'min-h-list-row', lg: 'min-h-64' } },
  defaultVariants: { rowSize: 'md' },
});

/**
 * The sliding body of a swipe row (rowActions swipe, the former ListActions): opaque so the tray is hidden behind it,
 * translated by --row-x (from the measured tray width and the drag), spring transition except while dragging.
 */
export const listBodyVariants: (props?: ClassProp | undefined) => string = cva(
  'relative z-10 translate-x-[var(--row-x,0px)] cursor-grab touch-pan-y rounded-[inherit] bg-surface font-ui text-body text-text outline-none transition-[translate] ease-spring duration-spring data-[dragging]:cursor-grabbing data-[dragging]:transition-none',
);

/** The opaque row (variant opaque, the former AppendList row): auto / 1fr / auto with a full-width 1px subtle top edge.
 *  Hover fills it with neutral.hover: rows are usually summaries the consumer opens, so they answer the pointer. */
export const listOpaqueRowVariants: (props?: ({ rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined; enter?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  'relative grid grid-cols-[auto_1fr_auto] items-center gap-8 border-t border-border-subtle px-12 text-text transition-[background-color] duration-quick ease-standard hover:bg-fill-hover data-[state=closed]:pointer-events-none',
  {
    variants: {
      rowSize: { xs: 'py-4 text-caption', sm: 'py-4 text-small font-medium', md: 'py-6 text-body', lg: 'py-8 text-body' },
      enter: { true: '', false: '' },
    },
    defaultVariants: { rowSize: 'md', enter: false },
  },
);

/** Opaque row glyph: 14px, decorative, tertiary text colour. */
export const listGlyphVariants: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-sm flex-none items-center justify-center text-text-tertiary [&_svg]:size-full');

/** Opaque row text: the name followed by the muted detail on one line. */
export const listInlineTextVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 truncate');
export const listInlineDescriptionVariants: (props?: ClassProp | undefined) => string = cva('text-text-tertiary');
export const listInlineEndVariants: (props?: ClassProp | undefined) => string = cva('inline-flex items-center');

/** Leading width per kind, for a row outside a List (inside one, the list's widest leading wins). */
export const listLeadVariants: (props?: ({ lead?: "check" | "none" | "avatar" | "tile" | "thumb" | "grip" | "grip-index" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    lead: {
      none: '',
      tile: '[--li-lead:var(--cs-size-list-tile)] [--li-sep-gap:calc(var(--spacing)*12)]',
      avatar: '[--li-lead:var(--cs-size-avatar-lg)] [--li-sep-gap:calc(var(--spacing)*12)]',
      thumb: '[--li-lead:calc(var(--spacing)*64)] [--li-sep-gap:calc(var(--spacing)*12)]',
      check: '[--li-lead:var(--cs-size-check)] [--li-sep-gap:calc(var(--spacing)*12)]',
      grip: '[--li-lead:var(--cs-icon-md)] [--li-sep-gap:calc(var(--spacing)*12)]',
      'grip-index': '[--li-lead:calc(var(--spacing)*50)] [--li-sep-gap:calc(var(--spacing)*12)]',
    },
  },
  defaultVariants: { lead: 'none' },
});

/** The stretched row action: covers the whole row, controls inside the row sit above it. */
export const listTriggerVariants: (props?: ClassProp | undefined) => string = cva(
  'absolute inset-4 m-0 block cursor-pointer appearance-none rounded-sm border-0 bg-transparent p-0 outline-none after:absolute after:-inset-4 focus-visible:shadow-focus disabled:cursor-default',
);

export const listLeadWrapVariants: (props?: ClassProp | undefined) => string = cva('flex flex-none items-center');

/** Icon tile: an identity colour (solid 9 per mode) with its own on colour for the glyph. */
export const listTileVariants: (props?: ({ tint?: "amber" | "slate" | "coral" | "iris" | "mint" | null | undefined } & ClassProp) | undefined) => string = cva(
  'grid size-list-tile flex-none place-items-center rounded-sm [&_svg]:size-icon-md',
  {
    variants: {
      tint: {
        coral: 'bg-category-coral text-category-coral-ink', iris: 'bg-category-blue text-category-blue-ink', mint: 'bg-category-green text-category-green-ink',
        amber: 'bg-category-yellow text-category-yellow-ink', slate: 'bg-text-tertiary text-text-inverse',
      },
    },
    defaultVariants: { tint: 'iris' },
  },
);

export const listThumbVariants: (props?: ClassProp | undefined) => string = cva(
  'relative block h-thumb-h w-64 flex-none overflow-hidden rounded-sm shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)] [&>img]:size-full [&>img]:object-cover',
);

export const listDurationVariants: (props?: ClassProp | undefined) => string = cva(
  'absolute bottom-4 right-4 inline-flex h-16 items-center rounded-xs bg-media-scrim px-4 tabular-nums text-code-sm font-semibold text-media-on',
);

export const listTextVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 flex-1 gap-2');

/** Title > value > meta: the title is ui-md medium, the value and the end cluster drop to ui-sm. A disabled
 *  choice drops to disabled.text. */
export const listTitleVariants: (props?: ({ off?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('truncate text-body font-medium', {
  variants: { off: { true: 'text-text-disabled', false: 'text-text' } },
  defaultVariants: { off: false },
});

export const listDescriptionVariants: (props?: ({ off?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('truncate text-small font-normal', {
  variants: { off: { true: 'text-text-disabled', false: 'text-text-tertiary' } },
  defaultVariants: { off: false },
});

export const listValueVariants: (props?: ClassProp | undefined) => string = cva('whitespace-nowrap text-small font-medium text-text-tertiary');

/** Trailing cluster; relative so it paints above the stretched trigger. */
export const listEndVariants: (props?: ClassProp | undefined) => string = cva('relative flex flex-none items-center gap-6 whitespace-nowrap text-small font-medium text-text-tertiary');

export const listChevronVariants: (props?: ClassProp | undefined) => string = cva('size-icon-md flex-none text-text-tertiary');

/**
 * Selection mark at the start of a row (ListRowIndicator; decorative, the trigger carries aria-checked): 18px. box
 * (multiple) is the Checkbox box; radio (single, indicator radio) is the RadioGroup circle with a 7px dot.
 * Checked: surface-inverse with a text-inverse glyph or dot (ink).
 * Disabled: surface-muted fill and subtle border.
 */
export const listIndicatorVariants: (props?: ({ shape?: "box" | "radio" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'relative grid size-check flex-none place-items-center bg-surface text-text-inverse shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] transition-[background-color] duration-quick ease-standard',
    'data-[state=checked]:bg-surface-inverse data-[state=checked]:shadow-none',
    'data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[disabled]:data-[state=checked]:bg-surface-muted',
  ],
  {
    variants: {
      shape: {
        box: 'rounded-sm [&_svg]:size-icon-sm [&_svg]:opacity-0 data-[state=checked]:[&_svg]:opacity-100 data-[state=checked]:[&_svg]:animate-pop',
        radio: 'rounded-full',
      },
    },
    defaultVariants: { shape: 'box' },
  },
);

/** The radio circle's dot: 7px, the indicator's glyph colour, shown when the row is checked. */
export const listDotVariants: (props?: ClassProp | undefined) => string = cva('size-radio-dot rounded-full bg-current opacity-0 data-[state=checked]:opacity-100 data-[state=checked]:animate-pop');

/** The 18px check at the end of a single-mode row (indicator check); invisible until checked; text colour (ink). */
export const listTickVariants: (props?: ClassProp | undefined) => string = cva(
  'relative size-check flex-none text-text opacity-0 transition-control data-[state=checked]:opacity-100 data-[state=checked]:animate-pop data-[disabled]:text-text-disabled',
);

/**
 * The grip button (ListRowHandle): 16px glyph, 24px hit area through a pseudo-element so the layout stays as in the specimen.
 * At rest one step lighter than a graphic (border-strong) so it recedes behind the titles; row
 * hover darkens it to text.secondary; on the held row it takes the text colour (--li-grip).
 */
export const listHandleVariants: (props?: ClassProp | undefined) => string = cva(
  'relative flex size-icon-md flex-none cursor-grab touch-none items-center justify-center rounded-xs text-border-strong outline-none transition-colors duration-quick ease-standard before:absolute before:-inset-4 group-hover/row:text-text-secondary focus-visible:shadow-focus data-[dragging]:text-[var(--li-grip,var(--cs-color-text))] [&_svg]:size-icon-md',
);

/** Position badge: 22px square, 11px, tabular digits. */
export const listIndexVariants: (props?: ClassProp | undefined) => string = cva(
  'grid size-index-badge flex-none place-items-center rounded-sm bg-fill-pressed tabular-nums text-code-sm font-semibold text-text-secondary',
);

/** Swipe tray under the row, pinned to the end edge (ListRowTray). */
export const listTrayVariants: (props?: ClassProp | undefined) => string = cva('absolute inset-y-0 end-0 flex');

/**
 * One tray action: icon over a short label, 72px wide, full row height. Filled with surface-inverse ink; hover and press
 * overlay fill-hover / fill-pressed. The action has no status colour or variant: the tray is one neutral control.
 */
export const listActionVariants: (props?: ClassProp | undefined) => string = cva(
  'relative grid w-list-badge-w flex-none cursor-pointer place-content-center place-items-center gap-2 border-0 bg-surface-inverse font-ui text-caption font-semibold text-text-inverse outline-none after:pointer-events-none after:absolute after:inset-0 hover:after:bg-fill-hover active:after:bg-fill-pressed focus-visible:shadow-focus',
);

export const listActionIconVariants: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-md shrink-0 items-center justify-center [&_svg]:size-icon-md');
export const listActionLabelVariants: (props?: ClassProp | undefined) => string = cva('');

/** Hover tools (rowActions hover): faded in on row hover or focus within; always visible without hover (touch). Above the
 *  stretched trigger. */
export const listToolsVariants: (props?: ClassProp | undefined) => string = cva(
  'relative flex flex-none items-center gap-2 opacity-0 transition-control group-hover/row:opacity-100 group-focus-within/row:opacity-100 pointer-coarse:opacity-100',
);

/**
 * The add row (ListAddRow, from the former AppendList): full width, dashed strong top edge, plus glyph and label in
 * text (the list's one action). opaque steps padding and type with the list size; grouped uses the row inset.
 */
export const listAddVariants: (props?: ({ surface?: "grouped" | "opaque" | null | undefined; rowSize?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'flex w-full cursor-pointer items-center gap-6 border-0 border-t border-dashed border-border-strong bg-transparent text-start font-ui text-text outline-none',
    'transition-control hover:bg-fill-hover focus-visible:shadow-focus',
    '[&_svg]:size-icon-sm [&_svg]:flex-none',
  ],
  {
    variants: {
      surface: { grouped: 'px-14 text-body font-medium', opaque: 'px-12' },
      rowSize: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { surface: 'opaque', rowSize: 'xs', className: 'py-6 text-caption' },
      { surface: 'opaque', rowSize: 'sm', className: 'py-8 text-small font-medium' },
      { surface: 'opaque', rowSize: 'md', className: 'py-10 text-body' },
      { surface: 'opaque', rowSize: 'lg', className: 'py-10 text-body' },
      { surface: 'grouped', rowSize: 'xs', className: 'min-h-row-xl' },
      { surface: 'grouped', rowSize: 'sm', className: 'min-h-control-2xl' },
      { surface: 'grouped', rowSize: 'md', className: 'min-h-list-row' },
      { surface: 'grouped', rowSize: 'lg', className: 'min-h-64' },
    ],
    defaultVariants: { surface: 'grouped', rowSize: 'md' },
  },
);

export type ListVariantProps = VariantProps<typeof listRowVariants>;
export type ListTint = NonNullable<VariantProps<typeof listTileVariants>['tint']>;
