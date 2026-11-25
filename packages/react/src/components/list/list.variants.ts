import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

/** Outer wrapper: stacks an outside heading, lists and a footer note. */
export const listGroupVariants = cva('grid w-full gap-6');

/** Caption above a list, outside the surface. */
export const listGroupHeadingVariants = cva('px-14 font-ui text-caption font-medium uppercase text-text-tertiary');

/** Note below a list, outside the surface. */
export const listGroupFooterVariants = cva('px-14 pb-2 font-ui text-small text-text-tertiary');

/**
 * The inline surface: one depth cue, the 1px inner line (shadow-edge, no elevation). Opaque pixels, never glass.
 * variant: grouped (default) is the inset-grouped surface (surface fill, hairline edge); opaque is the inspector collection
 * (the former AppendList): the same fill with compact rows, a semibold heading, rows with a full-width top edge and an add row;
 * a status tone fills it with the tone wash. subtle = the soft fill plus a 1px inside edge in the tone (border for neutral);
 * soft = the tone wash fill (surface-muted for neutral), no edge; outline = no
 * fill, the tone edge (border for neutral); ghost = no fill or edge. On grouped a status tone draws the edge in its -edge colour.
 * radius replaces the md corner. Unset keeps all of this.
 */
export const listVariants = cva(
  [
    // overflow clip (not hidden) clips the corners without making the list a scroll container, so the heading can stick
    // inside a scrolling parent. --list-edge is the hairline colour, redrawn by the heading band over its own fill.
    'group/list w-full overflow-clip bg-surface font-ui text-body text-text shadow-edge [--list-edge:var(--cs-color-border-subtle)]',
    // One separator column: every separator starts at 14 + the widest leading element + 12, so a mixed list
    // draws one clean column of hairlines. Each leading kind present publishes its width; the rows take the max.
    'has-[[data-lead=tile]]:[--li-max-tile:var(--cs-size-list-tile)] has-[[data-lead=avatar]]:[--li-max-avatar:var(--cs-size-avatar-lg)]',
    'has-[[data-lead=thumb]]:[--li-max-thumb:calc(var(--spacing) * 64)] has-[[data-lead=check]]:[--li-max-check:var(--cs-size-check)]',
    // Reorder rows: the grip (16), or the grip, a 12 gap and the 22px position badge (50) when numbered.
    'has-[[data-lead=grip]]:[--li-max-grip:var(--cs-icon-md)] has-[[data-lead=grip-index]]:[--li-max-grip:calc(var(--spacing) * 50)]',
    'has-[[data-lead=tile],[data-lead=avatar],[data-lead=thumb],[data-lead=check],[data-lead=grip],[data-lead=grip-index]]:[--li-sep-gap:calc(var(--spacing) * 12)]',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { grouped: '', opaque: 'overflow-hidden', subtle: '', soft: '', outline: '', ghost: '' },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
    },
    compoundVariants: [
      { variant: 'grouped', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] [--list-edge:var(--cs-color-success-edge)]' },
      { variant: 'grouped', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] [--list-edge:var(--cs-color-warning-edge)]' },
      { variant: 'grouped', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] [--list-edge:var(--cs-color-danger-edge)]' },
      { variant: 'grouped', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] [--list-edge:var(--cs-color-info-edge)]' },
      { variant: 'opaque', tone: 'success', className: 'bg-success-wash' },
      { variant: 'opaque', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'opaque', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'opaque', tone: 'info', className: 'bg-info-wash' },
      { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted shadow-none [--list-edge:transparent] ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash shadow-none [--list-edge:transparent] ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash shadow-none [--list-edge:transparent] ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash shadow-none [--list-edge:transparent] ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash shadow-none [--list-edge:transparent] ${subtleEdgeClass.info}` },
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted shadow-none [--list-edge:transparent]' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash shadow-none [--list-edge:transparent]' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash shadow-none [--list-edge:transparent]' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash shadow-none [--list-edge:transparent]' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash shadow-none [--list-edge:transparent]' },
      { variant: 'outline', tone: 'neutral', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)] [--list-edge:var(--cs-color-border)]' },
      { variant: 'outline', tone: 'success', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] [--list-edge:var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] [--list-edge:var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] [--list-edge:var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] [--list-edge:var(--cs-color-info-edge)]' },
      { variant: 'ghost', tone: 'neutral', className: 'bg-transparent shadow-none [--list-edge:transparent]' },
      { variant: 'ghost', tone: 'success', className: 'bg-transparent shadow-none [--list-edge:transparent]' },
      { variant: 'ghost', tone: 'warning', className: 'bg-transparent shadow-none [--list-edge:transparent]' },
      { variant: 'ghost', tone: 'danger', className: 'bg-transparent shadow-none [--list-edge:transparent]' },
      { variant: 'ghost', tone: 'info', className: 'bg-transparent shadow-none [--list-edge:transparent]' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'grouped', radius: 'md' },
  },
);

/** dividers={false}: no separator between rows (the top-edge pseudo-element, or the opaque border-top) and each row takes lg corners so its hover fill reads as a pill. */
export const listDividersVariants = cva('', {
  variants: { dividers: { true: '', false: '[&_[data-slot=list-row]]:rounded-md [&_[data-slot=list-row]]:border-t-0 [&_[data-slot=list-row]]:before:hidden' } },
  defaultVariants: { dividers: true },
});

/** The opaque surface steps its type with the list size (md = ui-dense, the former AppendList). */
export const listOpaqueVariants = cva('', {
  variants: { size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-body', lg: 'text-body' } },
  defaultVariants: { size: 'md' },
});

/**
 * Behaviour colours published on the root. marks: the selection marks (box, radio, tick). Neutral (default) is ink: the
 * indicator takes surface-inverse and the tick the text colour (set on the indicator and tick); a status tone swaps in its solid
 * box and text tick. Disabled rows keep the disabled marks. grip: the held row's grip during a drag or keyboard pick-up (ink by default).
 */
export const listBehaviourVariants = cva('', {
  variants: {
    marks: {
      neutral: '',
      success: '[&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:bg-success-solid [&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:text-success-on [&_[data-slot=list-tick]:not([data-disabled])]:text-success-text',
      warning: '[&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:bg-warning-solid [&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:text-warning-on [&_[data-slot=list-tick]:not([data-disabled])]:text-warning-text',
      danger: '[&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:bg-danger-solid [&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:text-danger-on [&_[data-slot=list-tick]:not([data-disabled])]:text-danger-text',
      info: '[&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:bg-info-solid [&_[data-slot=list-indicator][data-state=checked]:not([data-disabled])]:text-info-on [&_[data-slot=list-tick]:not([data-disabled])]:text-info-text',
    },
    grip: {
      neutral: '',
      success: '[--li-grip:var(--cs-color-success-solid)]',
      warning: '[--li-grip:var(--cs-color-warning-solid)]',
      danger: '[--li-grip:var(--cs-color-danger-solid)]',
      info: '[--li-grip:var(--cs-color-info-solid)]',
    },
  },
  defaultVariants: { marks: 'neutral', grip: 'neutral' },
});

/** Caption inside the surface. grouped: a sticky band (owner 2026-10-27) that keeps the list's own fill, a hairline below,
 *  and sticks to the top of a scrolling parent so long lists keep their context; it redraws the list edge on its top and
 *  sides (its fill would cover the inset hairline) and inherits the top corners. opaque: the collection title row (the
 *  former AppendList heading), semibold primary, no hairline (the first row draws its own top edge). band (headingBand,
 *  default off, owner 2026-10-28): the heading sits on a bg.inset strip so it reads apart from the first row. */
export const listHeadingVariants = cva('flex items-center justify-between font-ui', {
  variants: {
    surface: {
      grouped: [
        'sticky top-0 z-10 rounded-t-[inherit] bg-inherit px-14 pb-8 pt-12 text-caption font-medium uppercase text-text-tertiary',
        'shadow-[inset_0_-1px_0_var(--cs-color-border-subtle),inset_0_1px_0_var(--list-edge,transparent),inset_1px_0_0_var(--list-edge,transparent),inset_-1px_0_0_var(--list-edge,transparent)]',
      ],
      opaque: 'px-12 font-semibold text-text',
    },
    size: { xs: '', sm: '', md: '', lg: '' },
    band: { true: 'rounded-t-[inherit] bg-bg-sunken', false: '' },
  },
  compoundVariants: [
    { surface: 'opaque', size: 'xs', className: 'py-6 text-caption' },
    { surface: 'opaque', size: 'sm', className: 'py-8 text-small font-medium' },
    { surface: 'opaque', size: 'md', className: 'py-10 text-body' },
    { surface: 'opaque', size: 'lg', className: 'py-12 text-body' },
    // The opaque band's fill would cover the inset hairline: it redraws the edge on its top and sides.
    { surface: 'opaque', band: true, className: 'shadow-[inset_0_1px_0_var(--list-edge,transparent),inset_1px_0_0_var(--list-edge,transparent),inset_-1px_0_0_var(--list-edge,transparent)]' },
  ],
  defaultVariants: { surface: 'grouped', size: 'md', band: false },
});

/** The heading text; truncates so a long title never pushes the end content out. */
export const listHeadingTitleVariants = cva('min-w-0 truncate');

export const listHeadingEndVariants = cva('', {
  variants: { surface: { grouped: '', opaque: 'flex flex-none items-center' } },
  defaultVariants: { surface: 'grouped' },
});

/** The ul: list style removed, explicit role on the element. */
export const listItemsVariants = cva('m-0 list-none p-0');

/**
 * One row (the li). The separator is the top edge pseudo-element. Every separator of a list starts at the same inset: 14 +
 * the widest leading element of the list + 12 (the list publishes the widths, listVariants), or 14 when no row has one. A row
 * outside a List falls back to its own leading width. Selection (data-state checked): the row takes the fill-selected overlay
 * (the text keeps its ink); hover while checked stays fill-selected; data-disabled drops it to surface-muted and the
 * disabled text. The behaviour axes:
 * - reorder: grab cursor, no text selection, hover fill; it moves by --li-y. data-dragging lifts it like an object in the
 *   hand (owner 2026-10-28): surface.raised, elevation 3, 1.5% larger, lg corners, above its neighbours, no separator.
 *   data-follow (pointer drag) follows the pointer without a translate transition; the rows it passes slide (base duration)
 *   to open its slot. The root's data-settling frame drops the transitions so the slid rows take their committed place
 *   without moving twice. Reduced motion: base.css zeroes the transitions, so rows jump instead of sliding.
 * - actions hover: the row fills on hover (its tools fade in); swipe: the li clips the sliding body and the tray, and the
 *   separator paints above the opaque body.
 */
export const listRowVariants = cva(
  [
    'group/row relative text-body text-text',
    'before:absolute before:end-0 before:top-0 before:h-px before:bg-border-subtle',
    'before:start-[calc(var(--spacing) * 14+max(var(--li-lead,0px),var(--li-max-tile,0px),var(--li-max-avatar,0px),var(--li-max-thumb,0px),var(--li-max-check,0px),var(--li-max-grip,0px))+var(--li-sep-gap,0px))] first:before:hidden',
    'has-[[data-slot=list-trigger]]:hover:bg-fill-hover has-[[data-slot=list-trigger]:active]:bg-fill-pressed',
    'data-[state=checked]:not-data-[disabled]:bg-fill-selected data-[state=checked]:not-data-[disabled]:hover:bg-fill-selected',
    'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:data-[state=checked]:bg-surface-muted',
    'data-[dragging]:z-10 data-[dragging]:scale-[1.015] data-[dragging]:rounded-md data-[dragging]:bg-surface-raised data-[dragging]:shadow-md data-[dragging]:before:hidden',
    'data-[follow]:cursor-grabbing data-[follow]:transition-[background-color,box-shadow,scale]',
    'group-data-[settling]/list:transition-none',
    // A row that is leaving (data-state closed, set by List while usePresence keeps it drawn) plays the exit and takes no input.
    'data-[state=closed]:pointer-events-none data-[state=closed]:animate-exit',
  ],
  {
    variants: {
      size: { xs: '', sm: '', md: '', lg: '' },
      // The row tone colours the title (listTitleVariants); 'default' is the deprecated alias of neutral (ListRow maps it).
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      status: { idle: '', working: '' },
      // enter: the row was added after the list mounted; the rows of the first paint do not rise.
      enter: { true: 'animate-rise', false: '' },
      reorder: {
        true: 'cursor-grab select-none translate-y-[var(--li-y,0px)] transition-[background-color,box-shadow,scale,translate] duration-base ease-in-out hover:bg-fill-hover',
        false: 'transition-[background-color] duration-quick ease-standard',
      },
      actions: { none: '', hover: 'hover:bg-fill-hover', swipe: 'overflow-hidden before:z-20' },
    },
    defaultVariants: { size: 'md', tone: 'neutral', status: 'idle', reorder: false, actions: 'none', enter: false },
  },
);

/** The row box: flex, 12 gap, 14 / 8 padding, minimum height by size. On the li, or on the sliding body of a swipe row. */
export const listRowBoxVariants = cva('flex items-center gap-12 px-14 py-8', {
  variants: { size: { xs: 'min-h-row-xl', sm: 'min-h-control-2xl', md: 'min-h-list-row', lg: 'min-h-64' } },
  defaultVariants: { size: 'md' },
});

/**
 * The sliding body of a swipe row (rowActions swipe, the former ListActions): opaque so the tray is hidden behind it,
 * translated by --row-x (from the measured tray width and the drag), spring transition except while dragging.
 */
export const listBodyVariants = cva(
  'relative z-10 translate-x-[var(--row-x,0px)] cursor-grab touch-pan-y rounded-[inherit] bg-surface font-ui text-body text-text outline-none transition-[translate] ease-spring duration-spring data-[dragging]:cursor-grabbing data-[dragging]:transition-none',
);

/** The opaque row (variant opaque, the former AppendList row): auto / 1fr / auto with a full-width 1px subtle top edge.
 *  Hover fills it with neutral.hover: rows are usually summaries the consumer opens, so they answer the pointer. */
export const listOpaqueRowVariants = cva(
  'relative grid grid-cols-[auto_1fr_auto] items-center gap-8 border-t border-border-subtle px-12 text-text transition-[background-color] duration-quick ease-standard hover:bg-fill-hover data-[state=closed]:pointer-events-none data-[state=closed]:animate-exit',
  {
    variants: {
      size: { xs: 'py-4 text-caption', sm: 'py-4 text-small font-medium', md: 'py-6 text-body', lg: 'py-8 text-body' },
      enter: { true: 'animate-rise', false: '' },
    },
    defaultVariants: { size: 'md', enter: false },
  },
);

/** Opaque row glyph: 14px, decorative; the list tone graphic (neutral graphic by default: no status hue). */
export const listGlyphVariants = cva('inline-flex size-icon-sm flex-none items-center justify-center [&_svg]:size-full', {
  variants: {
    tone: {
      neutral: 'text-text-tertiary', success: 'text-success', warning: 'text-warning',
      danger: 'text-danger', info: 'text-info',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** Opaque row text: the name followed by the muted detail on one line. */
export const listInlineTextVariants = cva('min-w-0 truncate');
export const listInlineDescriptionVariants = cva('text-text-tertiary');
export const listInlineEndVariants = cva('inline-flex items-center');

/** Leading width per kind, for a row outside a List (inside one, the list's widest leading wins). */
export const listLeadVariants = cva('', {
  variants: {
    lead: {
      none: '',
      tile: '[--li-lead:var(--cs-size-list-tile)] [--li-sep-gap:calc(var(--spacing) * 12)]',
      avatar: '[--li-lead:var(--cs-size-avatar-lg)] [--li-sep-gap:calc(var(--spacing) * 12)]',
      thumb: '[--li-lead:calc(var(--spacing) * 64)] [--li-sep-gap:calc(var(--spacing) * 12)]',
      check: '[--li-lead:var(--cs-size-check)] [--li-sep-gap:calc(var(--spacing) * 12)]',
      grip: '[--li-lead:var(--cs-icon-md)] [--li-sep-gap:calc(var(--spacing) * 12)]',
      'grip-index': '[--li-lead:calc(var(--spacing) * 50)] [--li-sep-gap:calc(var(--spacing) * 12)]',
    },
  },
  defaultVariants: { lead: 'none' },
});

/** The stretched row action: covers the whole row, controls inside the row sit above it. */
export const listTriggerVariants = cva(
  'absolute inset-4 m-0 block cursor-pointer appearance-none rounded-sm border-0 bg-transparent p-0 outline-none after:absolute after:-inset-4 focus-visible:shadow-focus disabled:cursor-default',
);

export const listLeadWrapVariants = cva('flex flex-none items-center');

/** Icon tile: an identity colour (solid 9 per mode) with its own on colour for the glyph. */
export const listTileVariants = cva(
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

export const listThumbVariants = cva(
  'relative block h-thumb-h w-64 flex-none overflow-hidden rounded-sm shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)] [&>img]:size-full [&>img]:object-cover',
);

export const listDurationVariants = cva(
  'absolute bottom-4 right-4 inline-flex h-16 items-center rounded-xs bg-media-scrim px-4 font-mono text-code-sm font-semibold text-media-on',
);

export const listTextVariants = cva('grid min-w-0 flex-1 gap-2');

/** Title > value > meta: the title is ui-md medium, the value and the end cluster drop to ui-sm (owner 2026-10-27). A disabled
 *  choice drops to disabled.text. */
export const listTitleVariants = cva('truncate text-body font-medium', {
  variants: {
    tone: {
      neutral: 'text-text', success: 'text-success-text', warning: 'text-warning-text',
      danger: 'text-danger-text', info: 'text-info-text',
    },
    off: { true: 'text-text-disabled', false: '' },
  },
  defaultVariants: { tone: 'neutral', off: false },
});

export const listDescriptionVariants = cva('truncate text-small font-normal', {
  variants: { off: { true: 'text-text-disabled', false: 'text-text-tertiary' } },
  defaultVariants: { off: false },
});

export const listValueVariants = cva('whitespace-nowrap text-small font-medium text-text-tertiary');

/** Trailing cluster; relative so it paints above the stretched trigger. */
export const listEndVariants = cva('relative flex flex-none items-center gap-6 whitespace-nowrap text-small font-medium text-text-tertiary');

/** Working marker: the moving ink DotOrb (12px, progress kind; still under reduced motion or over the live budget), shown
 *  only while the agent works on the row (status working). D6: status marks are DotOrb. */
export const listOrbVariants = cva('', {
  variants: { status: { idle: '', working: 'inline-flex size-icon-xs shrink-0 items-center justify-center' } },
  defaultVariants: { status: 'idle' },
});

export const listChevronVariants = cva('size-icon-md flex-none text-text-tertiary');

/**
 * Selection mark at the start of a row (ListRowIndicator; decorative, the trigger carries aria-checked): 18px. box
 * (multiple) is the Checkbox box; radio (single, indicator radio, owner 2026-10-28) is the RadioGroup circle with a 7px dot.
 * Checked: surface-inverse with a text-inverse glyph or dot (ink; a status tone swaps it through the list marks).
 * Disabled: surface-muted fill and subtle border.
 */
export const listIndicatorVariants = cva(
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
export const listDotVariants = cva('size-radio-dot rounded-full bg-current opacity-0 data-[state=checked]:opacity-100 data-[state=checked]:animate-pop');

/** The 18px check at the end of a single-mode row (indicator check); invisible until checked; text colour (ink). */
export const listTickVariants = cva(
  'relative size-check flex-none text-text opacity-0 transition-control data-[state=checked]:opacity-100 data-[state=checked]:animate-pop data-[disabled]:text-text-disabled',
);

/**
 * The grip button (ListRowHandle): 16px glyph, 24px hit area through a pseudo-element so the layout stays as in the specimen.
 * At rest one step lighter than a graphic (border-strong) so it recedes behind the titles; row
 * hover darkens it to text.secondary; on the held row it takes the grip tone (--li-grip, text by default).
 */
export const listHandleVariants = cva(
  'relative flex size-icon-md flex-none cursor-grab touch-none items-center justify-center rounded-xs text-border-strong outline-none transition-colors duration-quick ease-standard before:absolute before:-inset-4 group-hover/row:text-text-secondary focus-visible:shadow-focus data-[dragging]:text-[var(--li-grip,var(--cs-color-text))] [&_svg]:size-icon-md',
);

/** Position badge: 22px square, mono 11px. */
export const listIndexVariants = cva(
  'grid size-index-badge flex-none place-items-center rounded-sm bg-fill-pressed font-mono text-code-sm font-semibold text-text-secondary',
);

/** Swipe tray under the row, pinned to the end edge (ListRowTray). */
export const listTrayVariants = cva('absolute inset-y-0 end-0 flex');

/**
 * One tray action: icon over a short label, 72px wide, full row height. intent is the action's tone and emphasis its
 * variant. solid (default) is the filled action (surface-inverse ink for neutral, the status solid for a tone); hover and
 * press overlay fill-hover / fill-pressed. subtle = the soft fill with the tone text plus a 1px inside edge in the tone;
 * soft = the tone wash with the tone text; outline = the tone edge with the tone text;
 * ghost = the tone text on no fill.
 */
export const listActionVariants = cva(
  'relative grid w-72 flex-none cursor-pointer place-content-center place-items-center gap-2 border-0 font-ui text-caption font-semibold outline-none after:pointer-events-none after:absolute after:inset-0 hover:after:bg-fill-hover active:after:bg-fill-pressed focus-visible:shadow-focus',
  {
    variants: {
      intent: { neutral: '', success: '', warning: '', danger: '', info: '' },
      emphasis: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    },
    compoundVariants: [
      { emphasis: 'solid', intent: 'neutral', className: 'bg-surface-inverse text-text-inverse' },
      { emphasis: 'solid', intent: 'success', className: 'bg-success-solid text-success-on' },
      { emphasis: 'solid', intent: 'warning', className: 'bg-warning-solid text-warning-on' },
      { emphasis: 'solid', intent: 'danger', className: 'bg-danger-solid text-danger-on' },
      { emphasis: 'solid', intent: 'info', className: 'bg-info-solid text-info-on' },
      { emphasis: 'subtle', intent: 'neutral', className: `bg-surface-muted text-text ${subtleEdgeClass.neutral}` },
      { emphasis: 'subtle', intent: 'success', className: `bg-success-wash text-success-text ${subtleEdgeClass.success}` },
      { emphasis: 'subtle', intent: 'warning', className: `bg-warning-wash text-warning-text ${subtleEdgeClass.warning}` },
      { emphasis: 'subtle', intent: 'danger', className: `bg-danger-wash text-danger-text ${subtleEdgeClass.danger}` },
      { emphasis: 'subtle', intent: 'info', className: `bg-info-wash text-info-text ${subtleEdgeClass.info}` },
      { emphasis: 'soft', intent: 'neutral', className: 'bg-surface-muted text-text' },
      { emphasis: 'soft', intent: 'success', className: 'bg-success-wash text-success-text' },
      { emphasis: 'soft', intent: 'warning', className: 'bg-warning-wash text-warning-text' },
      { emphasis: 'soft', intent: 'danger', className: 'bg-danger-wash text-danger-text' },
      { emphasis: 'soft', intent: 'info', className: 'bg-info-wash text-info-text' },
      { emphasis: 'outline', intent: 'neutral', className: 'bg-transparent text-text shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { emphasis: 'outline', intent: 'success', className: 'bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { emphasis: 'outline', intent: 'warning', className: 'bg-transparent text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { emphasis: 'outline', intent: 'danger', className: 'bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { emphasis: 'outline', intent: 'info', className: 'bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { emphasis: 'ghost', intent: 'neutral', className: 'bg-transparent text-text' },
      { emphasis: 'ghost', intent: 'success', className: 'bg-transparent text-success-text' },
      { emphasis: 'ghost', intent: 'warning', className: 'bg-transparent text-warning-text' },
      { emphasis: 'ghost', intent: 'danger', className: 'bg-transparent text-danger-text' },
      { emphasis: 'ghost', intent: 'info', className: 'bg-transparent text-info-text' },
    ],
    defaultVariants: { intent: 'neutral', emphasis: 'solid' },
  },
);

export const listActionIconVariants = cva('inline-flex size-icon-md shrink-0 items-center justify-center [&_svg]:size-icon-md');
export const listActionLabelVariants = cva('');

/** Hover tools (rowActions hover): faded in on row hover or focus within; always visible without hover (touch). Above the
 *  stretched trigger. */
export const listToolsVariants = cva(
  'relative flex flex-none items-center gap-2 opacity-0 transition-control group-hover/row:opacity-100 group-focus-within/row:opacity-100 pointer-coarse:opacity-100',
);

/**
 * The add row (ListAddRow, from the former AppendList): full width, dashed strong top edge, plus glyph and label in
 * text (the list's one action). opaque steps padding and type with the list size; grouped uses the row inset.
 */
export const listAddVariants = cva(
  [
    'flex w-full cursor-pointer items-center gap-6 border-0 border-t border-dashed border-border-strong bg-transparent text-start font-ui text-text outline-none',
    'transition-control hover:bg-fill-hover focus-visible:shadow-focus',
    '[&_svg]:size-icon-sm [&_svg]:flex-none',
  ],
  {
    variants: {
      surface: { grouped: 'px-14 text-body font-medium', opaque: 'px-12' },
      size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { surface: 'opaque', size: 'xs', className: 'py-6 text-caption' },
      { surface: 'opaque', size: 'sm', className: 'py-8 text-small font-medium' },
      { surface: 'opaque', size: 'md', className: 'py-10 text-body' },
      { surface: 'opaque', size: 'lg', className: 'py-10 text-body' },
      { surface: 'grouped', size: 'xs', className: 'min-h-row-xl' },
      { surface: 'grouped', size: 'sm', className: 'min-h-control-2xl' },
      { surface: 'grouped', size: 'md', className: 'min-h-list-row' },
      { surface: 'grouped', size: 'lg', className: 'min-h-64' },
    ],
    defaultVariants: { surface: 'grouped', size: 'md' },
  },
);

export type ListVariantProps = VariantProps<typeof listRowVariants>;
export type ListTint = NonNullable<VariantProps<typeof listTileVariants>['tint']>;
