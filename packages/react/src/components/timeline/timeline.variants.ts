import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type BlockRadius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// Timeline (foundation 2.0; round 3 merge of checkpoint-timeline, revision-history and list-activity). One vertical spine with
// one entry per row, newest first. Each entry takes one of three layouts, picked by what it shows:
// - node: a node dot, title and detail, a trailing time or the item Restore (was CheckpointTimeline);
// - row: selectionMode="single" turns the entries into chosen rows of a listbox on a ring spine (was RevisionHistory);
// - marker: an entry with a marker (Avatar) or an icon disc reads as a feed sentence with an optional quote (was ListActivity).
// Colour: neutral is ink, the emphasis of the timeline (FOUNDATION policy 1). The selected node, the chosen row and a solid icon
// disc take the ink face with text-inverse. A status tone takes its own wash, solid, edge and on colours. There is no agent colour:
// an agent entry is told apart by its name and its Avatar marker (policy 3). Status marks are DotOrb (D6), see timelineDotVariants.
// tone and variant land on the slot that carries each layout's emphasis; unset keeps that layout's own default.

/** @deprecated 1.0 value, removed in phase 5. accent and agent read as neutral (ink). */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 value, removed in phase 5. Nearest 2.0 radius: 2xs→xs, 2xl→md, 3xl→lg, 4xl→xl; full→xl (a timeline is no single piece). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** @deprecated 1.0 value, removed in phase 5. Height shadows: 1→sm, 2–3→md, 4–5→lg. */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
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

/* ── colour by tone (literal class names, so Tailwind sees them) ───────────────────────────────────────────────────────── */

const TONES = ['neutral', 'success', 'warning', 'danger', 'info'] as const;

/** Soft face: the tone's wash. Neutral is surface-muted (as Alert soft). */
const SOFT_FACE: Record<Tone2, string> = {
  neutral: 'bg-surface-muted', success: 'bg-success-wash', warning: 'bg-warning-wash', danger: 'bg-danger-wash', info: 'bg-info-wash',
};
/** Solid face: ink for neutral (surface-inverse), the tone solid otherwise. */
const SOLID_FACE: Record<Tone2, string> = {
  neutral: 'bg-surface-inverse', success: 'bg-success-solid', warning: 'bg-warning-solid', danger: 'bg-danger-solid', info: 'bg-info-solid',
};
/** Text on a solid face. */
const SOLID_TEXT: Record<Tone2, string> = {
  neutral: 'text-text-inverse', success: 'text-success-on', warning: 'text-warning-on', danger: 'text-danger-on', info: 'text-info-on',
};
/** A 1px inside edge (outline). Neutral is border, as the 1.0 neutral border. */
const EDGE: Record<Tone2, string> = {
  neutral: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  success: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]',
  warning: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
  danger: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
  info: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]',
};
/** The 1.5px ring of the selected node (outline): ink for neutral, the tone's mark colour otherwise. */
const RING: Record<Tone2, string> = {
  neutral: 'shadow-[inset_0_0_0_1.5px_var(--cs-color-text)]',
  success: 'shadow-[inset_0_0_0_1.5px_var(--cs-color-success)]',
  warning: 'shadow-[inset_0_0_0_1.5px_var(--cs-color-warning)]',
  danger: 'shadow-[inset_0_0_0_1.5px_var(--cs-color-danger)]',
  info: 'shadow-[inset_0_0_0_1.5px_var(--cs-color-info)]',
};
/** Hover and pressed on a face: the fill-hover overlay as a background image, so the face colour stays. */
const FACE_HOVER = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';

/* ── row layout (selectionMode="single") ───────────────────────────────────────────────────────────────────────────── */

// Rows keep a 2px gap so a chosen or hovered row never touches its neighbour; the spine bridges it.
export const timelineRowListVariants = cva('gap-2');

// variant is the row emphasis: ghost = no fill until hover (default here); soft = tone soft rows; subtle = the soft rows with a
// tone edge; outline = a 1px tone edge; solid = raised control rows with the control edge. The chosen entry always inverts.
export const timelineRowVariants = cva(
  [
    'transition-control press group relative grid w-full cursor-pointer grid-cols-[calc(var(--spacing) * 22)_1fr_auto_var(--cs-icon-sm)] items-center gap-8 rounded-sm px-8 text-left font-ui text-text outline-none',
    'focus-visible:shadow-focus aria-selected:focus-visible:shadow-focus',
    // The chosen entry inverts (selected utility: ink fill, paper text, no edge). Hover on it keeps the ink.
    'aria-selected:selected aria-selected:hover:bg-surface-inverse',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // rise: as timelineMarkerItemVariants (rows of the first paint stay still).
      rise: { true: 'animate-rise', false: '' },
      variant: {
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] aria-selected:shadow-none hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
        subtle: '',
        soft: '',
        outline: 'hover:bg-fill-hover aria-selected:shadow-none',
        ghost: 'hover:bg-fill-hover',
      },
      // A little block padding so the two text lines do not touch the row edge: md 40 → 44.
      size: { xs: 'min-h-control-md py-2', sm: 'min-h-control-lg py-4', md: 'min-h-control-xl py-4', lg: 'min-h-control-2xl py-6' },
    },
    compoundVariants: [
      ...TONES.map(tone => ({ tone, variant: 'outline' as const, className: EDGE[tone] })),
      ...TONES.map(tone => ({ tone, variant: 'soft' as const, className: `${SOFT_FACE[tone]} ${FACE_HOVER}` })),
      ...TONES.map(tone => ({ tone, variant: 'subtle' as const, className: `${SOFT_FACE[tone]} ${subtleEdgeClass[tone]} ${FACE_HOVER}` })),
    ],
    defaultVariants: { tone: 'neutral', variant: 'ghost', size: 'md', rise: true },
  },
);

/** The spine of a row: 1px border-strong through the node centre (8px inset + half the 22px cell), 1px past each row edge to
 *  bridge the row gap; the first row starts at its middle and the last ends at its middle. */
export const timelineRowSpineVariants = cva('absolute -top-px -bottom-px left-[calc(var(--spacing) * 19)] w-px -translate-x-1/2 bg-border-strong group-first:top-1/2 group-last:bottom-1/2');

export const timelineRowNodeVariants = cva('grid h-full place-items-center');

export const timelineRowTitleVariants = cva('block truncate font-ui font-medium text-text', {
  variants: { size: { xs: 'text-caption', sm: 'text-body', md: 'text-body', lg: 'text-body' } },
  defaultVariants: { size: 'md' },
});
// On the chosen (inverted) row the detail and the time take the inverse text at 75%, one step under the title.
export const timelineRowDetailVariants = cva('block font-ui text-caption font-normal text-text-tertiary transition-colors duration-quick ease-standard group-aria-selected:text-text-inverse/75');
export const timelineRowTimeVariants = cva('font-ui text-caption font-normal text-text-tertiary tabular-nums transition-colors duration-quick ease-standard group-aria-selected:text-text-inverse/75');
/** Trailing check cell: kept on every row so the times align; the check shows on the chosen entry (text takes the inverted colour). */
export const timelineCheckVariants = cva('inline-grid size-icon-sm shrink-0 place-items-center text-text [&_svg]:size-full');

/* ── marker layout (an Avatar or an icon disc) ─────────────────────────────────────────────────────────────────────── */

/** A feed entry: the marker column and the content column, 16px bottom padding. size steps the marker column (md = 32px). */
// rise: an entry that appears after the list has painted rises in; the entries of the first paint do not (no shimmer on load).
export const timelineMarkerItemVariants = cva('group relative grid items-start gap-12 pb-16', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: {
      xs: 'grid-cols-[calc(var(--spacing) * 24)_1fr]',
      sm: 'grid-cols-[calc(var(--spacing) * 28)_1fr]',
      md: 'grid-cols-[calc(var(--spacing) * 32)_1fr]',
      lg: 'grid-cols-[calc(var(--spacing) * 40)_1fr]',
    },
  },
  defaultVariants: { rise: true, size: 'md' },
});

/** The spine of a feed entry: 1px border centred under the marker, from 2px below it to 2px above the entry end; hidden on the last entry. */
export const timelineMarkerSpineVariants = cva('absolute bottom-2 w-[1px] bg-border group-last:hidden', {
  variants: {
    size: {
      xs: 'left-[calc(var(--spacing) * 11.5)] top-[calc(var(--spacing) * 26)]',
      sm: 'left-[calc(var(--spacing) * 13.5)] top-[calc(var(--spacing) * 30)]',
      md: 'left-[calc(var(--spacing) * 15.5)] top-[calc(var(--spacing) * 34)]',
      lg: 'left-[calc(var(--spacing) * 19.5)] top-[calc(var(--spacing) * 42)]',
    },
  },
  defaultVariants: { size: 'md' },
});

export const timelineMarkerVariants = cva('inline-grid place-items-center rounded-full', {
  variants: { size: { xs: 'size-control-sm', sm: 'size-control-md', md: 'size-control-lg', lg: 'size-control-xl' } },
  defaultVariants: { size: 'md' },
});

const ICON_SOLID: Record<Tone2, string> = {
  neutral: 'bg-surface-inverse text-text-inverse', success: 'bg-success-solid text-success-on', warning: 'bg-warning-solid text-warning-on',
  danger: 'bg-danger-solid text-danger-on', info: 'bg-info-solid text-info-on',
};
const ICON_SOFT: Record<Tone2, string> = {
  neutral: 'bg-surface-muted text-text-secondary', success: 'bg-success-wash text-success-text', warning: 'bg-warning-wash text-warning-text',
  danger: 'bg-danger-wash text-danger-text', info: 'bg-info-wash text-info-text',
};
/** The glyph alone (ghost) and the glyph inside an edge (outline). */
const ICON_TEXT: Record<Tone2, string> = {
  neutral: 'text-text-secondary', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text',
};

/**
 * Icon disc of a system event. The variant is its emphasis and the tone its colour family. soft (default) is the surface-muted disc
 * with a secondary glyph; a hued soft disc takes the tone wash and text. solid = the ink disc with the on glyph (a status tone takes
 * its solid). subtle = soft with a 1px edge. outline = the glyph in an edge. ghost = the glyph alone.
 */
export const timelineIconVariants = cva('grid place-items-center rounded-full', {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    size: {
      xs: 'size-control-sm [&>svg]:size-icon-sm',
      sm: 'size-control-md [&>svg]:size-icon-sm',
      md: 'size-control-lg [&>svg]:size-icon-md',
      lg: 'size-control-xl [&>svg]:size-icon-lg',
    },
  },
  compoundVariants: [
    ...TONES.map(tone => ({ tone, variant: 'solid' as const, className: ICON_SOLID[tone] })),
    ...TONES.map(tone => ({ tone, variant: 'soft' as const, className: ICON_SOFT[tone] })),
    ...TONES.map(tone => ({ tone, variant: 'subtle' as const, className: `${ICON_SOFT[tone]} ${subtleEdgeClass[tone]}` })),
    ...TONES.map(tone => ({ tone, variant: 'outline' as const, className: `${ICON_TEXT[tone]} ${EDGE[tone]}` })),
    ...TONES.map(tone => ({ tone, variant: 'ghost' as const, className: ICON_TEXT[tone] })),
  ],
  defaultVariants: { tone: 'neutral', variant: 'soft', size: 'md' },
});

/** Content column of a feed entry; the top padding centres the first line on the marker. */
export const timelineMarkerBodyVariants = cva('min-w-0 pb-[1px] font-ui text-text-secondary', {
  variants: {
    size: { xs: 'pt-2 text-body', sm: 'pt-4 text-body', md: 'pt-6 text-body', lg: 'pt-10 text-body' },
  },
  defaultVariants: { size: 'md' },
});

export const timelineStrongVariants = cva('font-medium text-text');

/** A quoted comment: a hairline card with a 2px border-strong rule inside its start edge, so it reads as quoted words. The rule is an
 *  inset shadow (no layout shift) and flips with the direction. The card is opaque surface (2.0 has no translucent faces). */
export const timelineQuoteVariants = cva([
  'mt-8 rounded-md bg-surface px-12 py-10 font-ui text-body text-text',
  'shadow-[inset_2px_0_0_var(--cs-color-border-strong),0_0_0_1px_var(--cs-color-border-subtle)]',
  'rtl:shadow-[inset_-2px_0_0_var(--cs-color-border-strong),0_0_0_1px_var(--cs-color-border-subtle)]',
]);

/** The time of a feed entry: on its own line under the sentence or the quote. */
export const timelineMarkerTimeVariants = cva('mt-2 block font-ui text-caption text-text-tertiary');

/* ── footer (restore="footer") ─────────────────────────────────────────────────────────────────────────────────────── */

export const timelineFooterVariants = cva('flex items-center justify-between gap-8');
export const timelineNoteVariants = cva('text-caption text-text-tertiary');

/* ── node layout (default) ─────────────────────────────────────────────────────────────────────────────────────────── */

/** One entry: grid node / 1fr / auto (node 18px at md). The spine is its own span; the 14px row spacing sits on the body so the item has no padding. */
export const timelineItemVariants = cva('group relative grid grid-cols-[var(--cs-size-check)_1fr_auto] items-start gap-10', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: {
      xs: 'grid-cols-[calc(var(--spacing) * 14)_1fr_auto]',
      sm: 'grid-cols-[calc(var(--spacing) * 16)_1fr_auto]',
      md: '',
      lg: 'grid-cols-[calc(var(--spacing) * 20)_1fr_auto]',
    },
  },
  defaultVariants: { rise: true, size: 'md' },
});

/** The spine: 1px line from below the node to the row bottom, centred under the node; hidden on the last entry. */
export const timelineSpineVariants = cva('absolute bottom-0 left-[calc(var(--spacing) * 8.5)] top-check w-[1px] bg-border group-last:hidden', {
  variants: {
    size: {
      xs: 'top-14 left-[calc(var(--spacing) * 6.5)]',
      sm: 'top-16 left-[calc(var(--spacing) * 7.5)]',
      md: '',
      lg: 'top-20 left-[calc(var(--spacing) * 9.5)]',
    },
  },
  defaultVariants: { size: 'md' },
});

/** The node: an 18px cell that holds the dot. A resting node draws nothing itself (the dot is the mark); the selected node takes the
 *  tone around its dot: the ring (outline), the ink or tone face (solid), the wash (soft) or the wash with an edge (subtle). */
export const timelineNodeVariants = cva('grid size-check place-items-center rounded-full transition-[background-color,box-shadow] duration-quick ease-standard', {
  variants: {
    selected: { true: '', false: '' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    size: { xs: 'size-14', sm: 'size-16', md: '', lg: 'size-20' },
  },
  compoundVariants: [
    ...TONES.map(tone => ({ selected: true, tone, variant: 'outline' as const, className: RING[tone] })),
    ...TONES.map(tone => ({ selected: true, tone, variant: 'solid' as const, className: SOLID_FACE[tone] })),
    ...TONES.map(tone => ({ selected: true, tone, variant: 'soft' as const, className: SOFT_FACE[tone] })),
    ...TONES.map(tone => ({ selected: true, tone, variant: 'subtle' as const, className: `${SOFT_FACE[tone]} ${subtleEdgeClass[tone]}` })),
  ],
  defaultVariants: { selected: false, tone: 'neutral', variant: 'outline', size: 'md' },
});

/**
 * Colour class of a status mark drawn by DotOrb (D6). The orb reads its hue from the text colour, so a status tone takes its mark
 * colour (text-success …) and neutral takes none (ink). On a filled mark (the solid selected node, the chosen row) the orb is
 * 'current' and takes the on colour of that fill.
 */
export const timelineDotVariants = cva('inline-grid place-items-center', {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    onFill: { true: '', false: '' },
  },
  compoundVariants: [
    { tone: 'success', onFill: false, className: 'text-success' },
    { tone: 'warning', onFill: false, className: 'text-warning' },
    { tone: 'danger', onFill: false, className: 'text-danger' },
    { tone: 'info', onFill: false, className: 'text-info' },
    ...TONES.map(tone => ({ tone, onFill: true as const, className: SOLID_TEXT[tone] })),
  ],
  defaultVariants: { tone: 'neutral', onFill: false },
});

export const timelineBodyVariants = cva('min-w-0 pb-14');

export const timelineTitleVariants = cva('block font-ui font-medium text-text', {
  variants: { size: { xs: 'text-caption', sm: 'text-small font-medium', md: 'text-body', lg: 'text-body' } },
  defaultVariants: { size: 'md' },
});

export const timelineDetailVariants = cva('block font-ui text-text-tertiary', {
  variants: { size: { xs: 'text-caption font-semibold', sm: 'text-caption', md: 'text-caption', lg: 'text-small font-medium' } },
  defaultVariants: { size: 'md' },
});

export const timelineTimeVariants = cva('font-ui text-text-tertiary', {
  variants: { size: { xs: 'text-caption font-semibold', sm: 'text-caption', md: 'text-caption', lg: 'text-small font-medium' } },
  defaultVariants: { size: 'md' },
});

/** The item restore confirm step: spans the body and action columns under the row, on the sunken inset fill. */
// The confirm step keeps its place for the exit (data-state closed) before the list removes it.
export const timelineConfirmVariants = cva('animate-rise data-[state=closed]:animate-exit col-span-2 col-start-2 mb-14 grid gap-8 rounded-md bg-bg-sunken px-10 py-8');

/* ── root (last, so its defaults are the spec defaults) ────────────────────────────────────────────────────────────── */

/** The list: no gap in the node and marker layouts (entries carry their own bottom padding); the row layout adds its 2px gap. */
export const timelineListVariants = cva('m-0 grid list-none gap-0 p-0');

/** The root: the list, then the footer (14px apart). radius and shadow shape the frame (unset: no frame, the spine is the structure);
 *  tone, variant and size are read by every entry through context. */
export const timelineVariants = cva('grid gap-14', {
  variants: {
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
    shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
  },
  defaultVariants: { radius: 'none', shadow: 'none' },
});
