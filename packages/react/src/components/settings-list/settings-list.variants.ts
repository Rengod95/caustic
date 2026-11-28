import { cva } from 'class-variance-authority';
import { gapClass, radiusClass, sizeNoneClass, subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Settings list. A section is a header over a surface; the surface holds rows (label on the left, control on the right)
// and notes. Axes on the list:
//   variant  solid | subtle | soft | outline | ghost: the same faces as ListDescription. outline (default) is the
//            surface with a 1px border-subtle hairline; ghost has no face and keeps the row dividers.
//   radius   a block radius (no full corner); md by default, the List corner.
//   gap      auto (default) keeps the rows flush with a 1px border-subtle divider between them; a token adds space and
//            then drops the dividers.
//   size     xs, sm, md, lg, read by the rows from context; a row may set its own.
// Classes are literal names so Tailwind sees them.

/** Size steps of the list and its rows. */
export type SettingsSize = 'xs' | 'sm' | 'md' | 'lg';

/** Status values of a note. A note has no emphasis axis; neutral reads as the info mark in ink. */
export type SettingsNoteStatus = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

/** The fill-hover overlay as a background image (card.variants.ts OVERLAY_HOVER): the surface colour stays under it. */
const OVERLAY_HOVER = 'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';
const OVERLAY_FOCUS = 'focus-within:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]';

/** Root of a section: the header and the surface, separated by 8. The page sets the space between sections (gap), not a margin. */
export const settingsListSectionVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 gap-8 font-ui text-text');

/** Header: the title row over the description. */
export const settingsListHeaderVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 gap-2');

/** Title row: at least 28 high, the title takes the free width and the end action sits at the right. */
export const settingsListTitleRowVariants: (props?: ClassProp | undefined) => string = cva('flex min-h-28 min-w-0 items-center gap-8');

export const settingsListTitleVariants: (props?: ClassProp | undefined) => string = cva('m-0 min-w-0 flex-1 font-ui text-title-sm text-text');

export const settingsListEndVariants: (props?: ClassProp | undefined) => string = cva('ms-auto flex flex-none items-center');

export const settingsListDescriptionVariants: (props?: ClassProp | undefined) => string = cva('m-0 min-w-0 font-ui text-body text-text-tertiary');

/**
 * The surface (rows container). Its face and edge come from variant, as ListDescription's faces do; the radius
 * clips the rows and the hover band; the gap sets the dividers or the space between the rows. Children that are not rows
 * (a list, an empty state, a note) take the row inset of the size, so they line up with the row text.
 */
export const settingsListSurfaceVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined; gap?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "auto" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | "xl" | null | undefined } & ClassProp) | undefined) => string = cva('grid min-w-0 w-full overflow-hidden font-ui text-text', {
  variants: {
    variant: {
      solid: 'bg-surface',
      subtle: `bg-surface-muted ${subtleEdgeClass.neutral}`,
      soft: 'bg-surface-muted',
      outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      ghost: 'bg-transparent',
    },
    radius: radiusClass,
    gap: gapClass,
    size: sizeNoneClass,
  },
  compoundVariants: [
    // gap: auto keeps the rows flush and divides them with the hairline; a token replaces the dividers with space
    { gap: 'auto', className: '[&>*+*]:border-t [&>*+*]:border-border-subtle' },
    // children that are not rows take the row inline inset (xs 12, 4; sm 12, 6; md 16, 8; lg 16, 8)
    { size: 'xs', className: '[&>:not([data-slot=settings-list-row])]:px-12 [&>:not([data-slot=settings-list-row])]:py-4' },
    { size: 'sm', className: '[&>:not([data-slot=settings-list-row])]:px-12 [&>:not([data-slot=settings-list-row])]:py-6' },
    { size: 'md', className: '[&>:not([data-slot=settings-list-row])]:px-16 [&>:not([data-slot=settings-list-row])]:py-8' },
    { size: 'lg', className: '[&>:not([data-slot=settings-list-row])]:px-16 [&>:not([data-slot=settings-list-row])]:py-8' },
  ],
  defaultVariants: { variant: 'outline', radius: 'md', gap: 'auto', size: 'md' },
});

/**
 * One row. The minimum height is the ListDescription step (32, 36, 44, 48); the inline inset is 12, 12, 16, 16 and the
 * vertical inset 4, 6, 8, 8, or 8, 10, 12, 12 when stacked. The hover and focus-within overlay is off on a disabled
 * row (interactive false).
 */
export const settingsRowVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; layout?: "inline" | "stacked" | null | undefined; interactive?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('group/settings-list-row grid min-w-0 gap-8 font-ui text-text transition-colors duration-quick ease-standard', {
  variants: {
    size: {
      xs: 'min-h-control-lg px-12',
      sm: 'min-h-field-sm px-12',
      md: 'min-h-field-lg px-16',
      lg: 'min-h-control-2xl px-16',
    },
    layout: { inline: '', stacked: '' },
    interactive: { true: `${OVERLAY_HOVER} ${OVERLAY_FOCUS}`, false: '' },
  },
  compoundVariants: [
    { layout: 'inline', size: 'xs', className: 'py-4' },
    { layout: 'inline', size: 'sm', className: 'py-6' },
    { layout: 'inline', size: 'md', className: 'py-8' },
    { layout: 'inline', size: 'lg', className: 'py-8' },
    { layout: 'stacked', size: 'xs', className: 'py-8' },
    { layout: 'stacked', size: 'sm', className: 'py-10' },
    { layout: 'stacked', size: 'md', className: 'py-12' },
    { layout: 'stacked', size: 'lg', className: 'py-12' },
  ],
  defaultVariants: { size: 'md', layout: 'inline', interactive: true },
});

/**
 * The top line: label block and control. Its minimum height is the row's inner height (row minimum minus the vertical inset),
 * so a 28 to 32 high control centres on the one-line label. The gap is 12, 16, 24, 24.
 */
export const settingsRowMainVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('flex min-w-0 items-center', {
  variants: {
    size: {
      xs: 'min-h-24 gap-12',
      sm: 'min-h-24 gap-16',
      md: 'min-h-28 gap-24',
      lg: 'min-h-32 gap-24',
    },
  },
  defaultVariants: { size: 'md' },
});

/** The label block: the label line and, under it, the description. */
export const settingsRowLabelVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 flex-1 flex-col justify-center gap-2');

/** The label line: label and info, then badges, with a 6px gap between items. */
export const settingsRowLineVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 flex-wrap items-center gap-x-6');

/** The label and its info mark, as one pair (4px apart). */
export const settingsRowLabelGroupVariants: (props?: ClassProp | undefined) => string = cva('inline-flex min-w-0 items-center gap-4');

export const settingsRowLabelTextVariants: (props?: ({ disabled?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('min-w-0 font-medium text-body', {
  variants: {
    disabled: { true: 'text-text-disabled', false: 'text-text' },
  },
  defaultVariants: { disabled: false },
});

export const settingsRowInfoVariants: (props?: ClassProp | undefined) => string = cva('inline-flex items-center');

export const settingsRowBadgesVariants: (props?: ClassProp | undefined) => string = cva('inline-flex min-w-0 flex-wrap items-center gap-6');

export const settingsRowDescriptionVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; disabled?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('min-w-0', {
  variants: {
    size: { xs: 'text-small', sm: 'text-body', md: 'text-body', lg: 'text-body' },
    disabled: { true: 'text-text-disabled', false: 'text-text-tertiary' },
  },
  defaultVariants: { size: 'md', disabled: false },
});

/** The end group of the top line: lead, then control (inline). */
export const settingsRowEndVariants: (props?: ClassProp | undefined) => string = cva('flex flex-none items-center gap-8');

export const settingsRowLeadVariants: (props?: ClassProp | undefined) => string = cva('flex flex-none items-center');

/** The control: fixed height and centred on the label (inline); full width under the label (stacked). */
export const settingsRowControlVariants: (props?: ({ layout?: "inline" | "stacked" | null | undefined } & ClassProp) | undefined) => string = cva('min-w-0', {
  variants: {
    layout: { inline: 'flex flex-none items-center', stacked: 'min-w-0' },
  },
  defaultVariants: { layout: 'inline' },
});

/** The notes under a row: 4px apart. */
export const settingsRowNotesVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 gap-4');

/** A note: the icon and text line, then the actions. */
export const settingsNoteVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 gap-6 font-ui');

/**
 * The icon and the text share a line: items-start, the icon box is one line high (h-lh) so the glyph centres on the first
 * line. The text is 13 / 18 secondary; only the icon takes the status colour.
 */
export const settingsNoteTextVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 items-start gap-6 text-body');

export const settingsNoteIconVariants: (props?: ({ status?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined } & ClassProp) | undefined) => string = cva('inline-flex h-lh w-icon-sm flex-none items-center justify-center [&_svg]:size-icon-sm', {
  variants: {
    status: {
      neutral: 'text-text-tertiary',
      success: 'text-success-text',
      warning: 'text-warning-text',
      danger: 'text-danger-text',
      info: 'text-info-text',
    },
  },
  defaultVariants: { status: 'warning' },
});

/** The actions line: indented to the text start (icon 14 + gap 6). */
export const settingsNoteActionVariants: (props?: ClassProp | undefined) => string = cva('flex flex-wrap items-center gap-8 ps-20');
