import { cva } from 'class-variance-authority';
import { gapClass, radiusClass, subtleEdgeClass, type Variant } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Foundation 2.0 (D8). The box is a list container: variant boxes the tree (ghost = bare, the default; soft = the soft fill;
// subtle = the soft fill plus a 1px edge; outline = a 1px edge). solid is not offered: the rows keep their own text colours,
// and a tree box is a tint or an edge, never a solid face. radius is the box corner (BlockRadius, md
// by default). The status marks are DotOrb (D6), not colour.
export const activityTreeVariants: (props?: ({ variant?: "outline" | "soft" | "subtle" | "ghost" | null | undefined; radius?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "full" | null | undefined } & ClassProp) | undefined) => string = cva('grid gap-14', {
  variants: {
    variant: {
      subtle: `p-12 bg-surface-muted ${subtleEdgeClass.neutral}`,
      soft: 'p-12 bg-surface-muted',
      outline: 'p-12 bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      ghost: '',
    },
    radius: radiusClass,
  },
  defaultVariants: { variant: 'ghost', radius: 'md' },
});

/** The row list. gap: auto (unset) keeps the rows flush; a token sets the space between rows. */
export const activityListVariants: (props?: ({ gap?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "auto" | null | undefined } & ClassProp) | undefined) => string = cva('m-0 grid list-none p-0', {
  variants: { gap: gapClass },
  defaultVariants: { gap: 'auto' },
});

/** Row type, height and gutter by size. md and lg differ in type (body 13 against prose 15), height (28 against 32) and gap (8 against 10). */
const ROW_SIZE = {
  xs: 'min-h-24 gap-8 text-caption',
  sm: 'min-h-24 gap-8 text-small font-medium',
  md: 'min-h-28 gap-8 text-body',
  lg: 'min-h-32 gap-10 text-prose',
} as const;

/** List rows: glyph column, text, auto meta column. rise: a row that appears after the first paint rises in (see ActivityTree). */
export const activityStepVariants: (props?: ({ rise?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid grid-cols-[var(--cs-size-check)_1fr_auto] items-center text-text', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: ROW_SIZE,
  },
  defaultVariants: { rise: true, size: 'md' },
});
/** Call rows sit under their step, so their arrow starts right of the step glyph column: check column + 6 at depth 1
 *  (a call of a step, the second level of the tree), and 6 more for each further depth (spacing tokens only). */
export const activityCallVariants: (props?: ({ rise?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; depth?: 2 | 1 | 3 | null | undefined } & ClassProp) | undefined) => string = cva('grid grid-cols-[var(--cs-size-check)_1fr_auto] items-center text-text-secondary', {
  variants: {
    rise: { true: 'animate-rise', false: '' },
    size: ROW_SIZE,
    depth: {
      1: 'pl-tree-pad-1',
      2: 'pl-tree-pad-2',
      3: 'pl-tree-pad-3',
    },
  },
  defaultVariants: { rise: true, size: 'md', depth: 1 },
});
/** Call name and the end text step with the row size. The name keeps the family of its parent. */
export const activityNameVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('text-text-secondary', {
  variants: { size: { xs: 'text-code-sm', sm: 'text-code-sm', md: 'text-code-sm', lg: 'text-code' } },
  defaultVariants: { size: 'md' },
});
export const activityMetaVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('tabular-nums text-text-tertiary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: 'text-caption', lg: 'text-small' } },
  defaultVariants: { size: 'md' },
});
/** Step label: a finished step steps back to secondary, the running one stays primary in medium weight (owner B). */
export const activityLabelVariants: (props?: ({ status?: "active" | "done" | "failed" | "pending" | "skipped" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: { status: { done: 'text-text-secondary', active: 'font-medium text-text', failed: 'text-danger-text', pending: 'text-text-tertiary', skipped: 'text-text-tertiary line-through' } },
  defaultVariants: { status: 'done' },
});

export const activityStepGlyphVariants: (props?: ({ state?: "done" | "failed" | "quiet" | null | undefined } & ClassProp) | undefined) => string = cva('grid size-icon-md animate-pop place-items-center [&_svg]:size-icon-sm', {
  variants: { state: { done: 'text-success-text', failed: 'text-danger-text', quiet: 'text-text-tertiary' } },
  defaultVariants: { state: 'done' },
});
/** The 16px box of a status mark in the glyph column; it holds the 12px DotOrb of the active step, centred like the glyphs. */
export const activityOrbVariants: (props?: ClassProp | undefined) => string = cva('grid size-icon-md place-items-center');
/** A collapsible step's label: a bare button in the label column with a trailing chevron that turns when the step is open. */
export const activityToggleVariants: (props?: ClassProp | undefined) => string = cva('inline-flex min-w-0 cursor-pointer items-center gap-4 justify-self-start rounded-sm text-start outline-none focus-visible:shadow-focus');
export const activityChevronVariants: (props?: ({ open?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('size-icon-sm shrink-0 text-text-tertiary transition-control', {
  variants: { open: { true: '', false: '-rotate-90' } },
  defaultVariants: { open: true },
});
/** Call glyph: secondary, danger when the call failed. */
export const activityCallGlyphVariants: (props?: ({ failed?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('grid size-icon-md place-items-center [&_svg]:size-icon-sm', {
  variants: { failed: { true: 'text-danger-text', false: 'text-text-secondary' } },
  defaultVariants: { failed: false },
});

/** The emphasis values this tree offers: the 2.0 set without solid. */
export type ActivityVariant = Exclude<Variant, 'solid'>;
