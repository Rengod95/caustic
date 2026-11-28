import { cva } from 'class-variance-authority';
import { radiusClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Timeline (foundation 2.0; round 3 merge of checkpoint-timeline, revision-history and list-activity). One vertical spine with
// one entry per row, newest first. Each entry takes one of three layouts, picked by what it shows:
// - node: a node dot, title and detail, a trailing time or a trailing time (was CheckpointTimeline);
// - row: selectionMode="single" turns the entries into chosen rows of a listbox on a ring spine (was RevisionHistory);
// - marker: an entry with a marker (Avatar) or an icon disc reads as a feed sentence with an optional quote (was ListActivity).
// Colour: ink only. There is no tone and no author: the mark is the same for every entry, and an agent entry is told apart by
// its name and its Avatar marker. variant is the emphasis of the selected mark (the selected node, the chosen row, the icon disc):
// solid = ink fill with text-inverse, subtle = soft face with a 1px edge, soft = soft face, outline = a ring or edge, ghost = quiet.
// itemGap is the space between entries (--timeline-gap, set on the list); the spine bridges it. Status marks are DotOrb (D6).

/** Soft face (surface-muted, as Alert soft). */
const SOFT_FACE = 'bg-surface-muted';
/** A 1px inside edge (outline). */
const EDGE = 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]';
/** The 1.5px ring of the selected node (outline), ink. */
const RING = 'shadow-[inset_0_0_0_1.5px_var(--cs-color-text)]';

/* ── row layout (selectionMode="single") ───────────────────────────────────────────────────────────────────────────── */

// Rows are separated by --timeline-gap (default 2px) so a chosen or hovered row never touches its neighbour; the spine bridges it.
export const timelineRowListVariants: (props?: ClassProp | undefined) => string = cva('gap-(--timeline-gap)');

// variant is the look of the CHOSEN row, the same in every variant; the other rows stay plain and take fill-hover under the pointer:
//   solid   the chosen row inverts: ink fill, paper text (selected utility), detail and time at 75%
//   soft    surface-muted face
//   subtle  surface-muted face and a 1px inside edge
//   outline a 1px inside edge, no face
//   ghost   fill-selected, the quietest
export const timelineRowVariants: (props?: ({ rise?: boolean | null | undefined; variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'transition-control press group relative grid w-full cursor-pointer grid-cols-[calc(var(--spacing)*22)_1fr_auto_var(--cs-icon-sm)] items-center gap-8 rounded-sm px-8 text-left font-ui text-text outline-none',
    '[--row-sub:var(--cs-color-text-tertiary)] hover:bg-fill-hover',
    'focus-visible:shadow-focus aria-selected:focus-visible:shadow-focus',
  ],
  {
    variants: {
      // rise: as timelineMarkerItemVariants (rows of the first paint stay still).
      rise: { true: 'animate-rise', false: '' },
      variant: {
        solid: 'aria-selected:selected aria-selected:hover:bg-surface-inverse aria-selected:[--row-sub:var(--cs-color-text-inverse-secondary)]',
        subtle: 'aria-selected:bg-surface-muted aria-selected:hover:bg-surface-muted aria-selected:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        soft: 'aria-selected:bg-surface-muted aria-selected:hover:bg-surface-muted',
        outline: 'aria-selected:bg-transparent aria-selected:hover:bg-transparent aria-selected:shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        ghost: 'aria-selected:bg-fill-selected aria-selected:hover:bg-fill-selected',
      },
      // A little block padding so the two text lines do not touch the row edge: md 40 → 44.
      size: { xs: 'min-h-control-md py-2', sm: 'min-h-control-lg py-4', md: 'min-h-control-xl py-4', lg: 'min-h-control-2xl py-6' },
    },
    defaultVariants: { variant: 'solid', size: 'md', rise: true },
  },
);

/** The spine of a row: 1px border-strong through the node centre (8px inset + half the 22px cell), half the item gap past each row edge to
 *  bridge the row gap; the first row starts at its middle and the last ends at its middle. */
export const timelineRowSpineVariants: (props?: ClassProp | undefined) => string = cva('absolute -top-[calc(var(--timeline-gap)/2)] -bottom-[calc(var(--timeline-gap)/2)] left-[calc(var(--spacing)*19)] w-px -translate-x-1/2 bg-border-strong group-first:top-1/2 group-last:bottom-1/2');

export const timelineRowNodeVariants: (props?: ClassProp | undefined) => string = cva('grid h-full place-items-center');

export const timelineRowTitleVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('block truncate font-ui font-medium text-text', {
  variants: { size: { xs: 'text-caption', sm: 'text-small', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'md' },
});
// The detail and the time take --row-sub: text-tertiary, or on the inverted (solid) chosen row the inverse text at 75%.
export const timelineRowDetailVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('block font-ui font-normal text-(--row-sub) transition-colors duration-quick ease-standard', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-small' } },
  defaultVariants: { size: 'md' },
});
export const timelineRowTimeVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('font-ui font-normal tabular-nums text-(--row-sub) transition-colors duration-quick ease-standard', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-small' } },
  defaultVariants: { size: 'md' },
});
/** Trailing check cell: kept on every row so the times align; the check shows on the chosen entry (text takes the inverted colour). */
export const timelineCheckVariants: (props?: ClassProp | undefined) => string = cva('inline-grid size-icon-sm shrink-0 place-items-center text-text [&_svg]:size-full');

/* ── marker layout (an Avatar or an icon disc) ─────────────────────────────────────────────────────────────────────── */

/** A feed entry: the marker column and the content column. size steps the marker column (md = 32px), the column gap and the sentence type.
 *  The bottom padding is --timeline-gap (itemGap), so the spine joins the entries. */
// rise: an entry that appears after the list has painted rises in; the entries of the first paint do not (no shimmer on load).
export const timelineMarkerItemVariants: (props?: ({ rise?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('group relative grid items-start pb-(--timeline-gap)', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: {
      xs: 'grid-cols-[calc(var(--spacing)*24)_1fr] gap-8',
      sm: 'grid-cols-[calc(var(--spacing)*28)_1fr] gap-10',
      md: 'grid-cols-[calc(var(--spacing)*32)_1fr] gap-12',
      lg: 'grid-cols-[calc(var(--spacing)*40)_1fr] gap-14',
    },
  },
  defaultVariants: { rise: true, size: 'md' },
});

/** The spine of a feed entry: 1px border centred under the marker, from 2px below it to 2px above the entry end; hidden on the last entry. */
export const timelineMarkerSpineVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('absolute bottom-2 w-[1px] bg-border group-last:hidden', {
  variants: {
    size: {
      xs: 'left-[calc(var(--spacing)*11.5)] top-[calc(var(--spacing)*26)]',
      sm: 'left-[calc(var(--spacing)*13.5)] top-[calc(var(--spacing)*30)]',
      md: 'left-[calc(var(--spacing)*15.5)] top-[calc(var(--spacing)*34)]',
      lg: 'left-[calc(var(--spacing)*19.5)] top-[calc(var(--spacing)*42)]',
    },
  },
  defaultVariants: { size: 'md' },
});

export const timelineMarkerVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('inline-grid place-items-center rounded-full', {
  variants: { size: { xs: 'size-control-sm', sm: 'size-control-md', md: 'size-control-lg', lg: 'size-control-xl' } },
  defaultVariants: { size: 'md' },
});

/**
 * Icon disc of a system event. The variant is its emphasis. soft (default) is the surface-muted disc with a secondary glyph;
 * solid = the ink disc with the on glyph; subtle = soft with a 1px edge; outline = the glyph in an edge; ghost = the glyph alone.
 */
export const timelineIconVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid place-items-center rounded-full', {
  variants: {
    variant: {
      solid: 'bg-surface-inverse text-text-inverse',
      subtle: `${SOFT_FACE} text-text-secondary inset-ring inset-ring-border`,
      soft: `${SOFT_FACE} text-text-secondary`,
      outline: `text-text-secondary ${EDGE}`,
      ghost: 'text-text-secondary',
    },
    size: {
      xs: 'size-control-sm [&>svg]:size-icon-sm',
      sm: 'size-control-md [&>svg]:size-icon-sm',
      md: 'size-control-lg [&>svg]:size-icon-md',
      lg: 'size-control-xl [&>svg]:size-icon-lg',
    },
  },
  defaultVariants: { variant: 'soft', size: 'md' },
});

/** Content column of a feed entry; the top padding centres the first line on the marker. */
export const timelineMarkerBodyVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('min-w-0 pb-[1px] font-ui text-text-secondary', {
  variants: {
    size: { xs: 'pt-2 text-small', sm: 'pt-4 text-small', md: 'pt-6 text-body', lg: 'pt-8 text-prose' },
  },
  defaultVariants: { size: 'md' },
});

export const timelineStrongVariants: (props?: ClassProp | undefined) => string = cva('font-medium text-text');

/** A quoted comment: a hairline card with a 2px border-strong rule inside its start edge, so it reads as quoted words. The rule is an
 *  inset shadow (no layout shift) and flips with the direction. The card is opaque surface (2.0 has no translucent faces). */
export const timelineQuoteVariants: (props?: ClassProp | undefined) => string = cva([
  'mt-8 rounded-md bg-surface px-12 py-10 font-ui text-body text-text',
  'shadow-[inset_2px_0_0_var(--cs-color-border-strong),0_0_0_1px_var(--cs-color-border-subtle)]',
  'rtl:shadow-[inset_-2px_0_0_var(--cs-color-border-strong),0_0_0_1px_var(--cs-color-border-subtle)]',
]);

/** The time of a feed entry: on its own line under the sentence or the quote. */
export const timelineMarkerTimeVariants: (props?: ClassProp | undefined) => string = cva('mt-2 block font-ui text-caption text-text-tertiary');

/* ── node layout (default) ─────────────────────────────────────────────────────────────────────────────────────────── */

/** One entry: grid node / 1fr / auto (node 18px at md). The spine is its own span; the item gap (--timeline-gap) sits on the body so the item has no padding. */
export const timelineItemVariants: (props?: ({ rise?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('group relative grid items-start', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: {
      xs: 'grid-cols-[calc(var(--spacing)*14)_1fr_auto] gap-6',
      sm: 'grid-cols-[calc(var(--spacing)*16)_1fr_auto] gap-8',
      md: 'grid-cols-[var(--cs-size-check)_1fr_auto] gap-10',
      lg: 'grid-cols-[calc(var(--spacing)*20)_1fr_auto] gap-12',
    },
  },
  defaultVariants: { rise: true, size: 'md' },
});

/** The spine: 1px line from below the node to the row bottom, centred under the node; hidden on the last entry. */
export const timelineSpineVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('absolute bottom-0 left-[calc(var(--spacing)*8.5)] top-check w-[1px] bg-border group-last:hidden', {
  variants: {
    size: {
      xs: 'top-14 left-[calc(var(--spacing)*6.5)]',
      sm: 'top-16 left-[calc(var(--spacing)*7.5)]',
      md: '',
      lg: 'top-20 left-[calc(var(--spacing)*9.5)]',
    },
  },
  defaultVariants: { size: 'md' },
});

/** The node: an 18px cell that holds the dot. A resting node draws nothing itself (the dot is the mark); the selected node takes
 *  the emphasis around its dot: the ring (outline), the ink face (solid), the soft face (soft) or the soft face with an edge (subtle). */
export const timelineNodeVariants: (props?: ({ selected?: boolean | null | undefined; variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid size-check place-items-center rounded-full transition-[background-color,box-shadow] duration-quick ease-standard', {
  variants: {
    selected: { true: '', false: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    size: { xs: 'size-14', sm: 'size-16', md: '', lg: 'size-20' },
  },
  compoundVariants: [
    { selected: true, variant: 'outline', className: RING },
    { selected: true, variant: 'solid', className: 'bg-surface-inverse' },
    { selected: true, variant: 'soft', className: SOFT_FACE },
    { selected: true, variant: 'subtle', className: `${SOFT_FACE} inset-ring inset-ring-border` },
  ],
  defaultVariants: { selected: false, variant: 'outline', size: 'md' },
});

/**
 * The status mark drawn by DotOrb. The orb reads its hue from the text colour: ink by default. On a filled mark (the solid
 * selected node, the solid chosen row) the orb is 'current' and takes the on colour of that fill.
 */
export const timelineDotVariants: (props?: ({ onFill?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('inline-grid place-items-center', {
  variants: { onFill: { true: 'text-text-inverse', false: '' } },
  defaultVariants: { onFill: false },
});

/** The node body: the item gap (--timeline-gap) is its bottom padding, so the spine runs through it. */
export const timelineBodyVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 pb-(--timeline-gap)');

export const timelineTitleVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('block font-ui font-medium text-text', {
  variants: { size: { xs: 'text-caption', sm: 'text-small', md: 'text-body', lg: 'text-prose' } },
  defaultVariants: { size: 'md' },
});

export const timelineDetailVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('block font-ui text-text-tertiary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-small font-medium' } },
  defaultVariants: { size: 'md' },
});

export const timelineTimeVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('font-ui text-text-tertiary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-small font-medium' } },
  defaultVariants: { size: 'md' },
});

/* ── root (last, so its defaults are the spec defaults) ────────────────────────────────────────────────────────────── */

/** The list: no gap in the node and marker layouts (entries carry their own bottom padding); the row layout adds its 2px gap. */
export const timelineListVariants: (props?: ClassProp | undefined) => string = cva('m-0 grid list-none gap-0 p-0');

/** The root: the list. radius shapes the frame (unset: no frame, the spine is the structure);
 *  variant and size are read by every entry through context. */
export const timelineVariants: (props?: ({ radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined } & ClassProp) | undefined) => string = cva('grid', {
  variants: {
    radius: radiusClass,
  },
  defaultVariants: { radius: 'none' },
});
