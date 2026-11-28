import { cva } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/** The tree: a grid with a 4px row gap (owner 2026-10-27: 1px was too tight; filled rows now read apart). Relative, because
 *  the drag ghost is positioned inside it. Container-level props live here: indent (the depth step of every row). Row-level
 *  state (selected, hidden, locked, agent, component) is carried by the rows. */
export const layerTreeVariants: (props?: ({ indent?: "md" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('relative grid gap-4 font-ui text-body text-text', {
  variants: {
    // The depth step of the nested rows: sm 10px, md 14px (the tree-indent token, own), lg 18px.
    indent: { sm: '[--cs-size-tree-indent:calc(var(--spacing)*10)]', md: '', lg: '[--cs-size-tree-indent:calc(var(--spacing)*18)]' },
  },
  defaultVariants: { indent: 'md' },
});

/** Common radius (lib/common-props): the tree is frameless, so the rows (hover, selection, drop shapes) take it. Unset keeps sm, the rows' own corner. */
export const layerTreeRowRadiusVariants: (props?: ({ radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    radius: blockRadiusClass,
  },
  defaultVariants: { radius: 'sm' },
});

/**
 * One layer row. 28px, 6px inline padding; the depth indent is a margin on the twisty (--depth x tree indent).
 * Selection is neutral (owner 2026-10-27, O3 = decision 3 B), one step lighter than neutral.selected (owner follow-up the same
 * day: the checked rows read too dark): every selected row takes neutral.pressed (neutral.selected under the pointer), no
 * edge, and shows the check glyph in the end cluster, which carries the selection. The primary row reads primary text, the others keep
 * secondary text. Focus is the plain focus ring.
 * data-drop="inside" marks the drop target in the tree variant (lib/common-props): soft accent (default) = accent soft
 * fill with a 1px dashed accent border-strong outline (a temporary target, not a heavy solid frame); solid = solid 9 fill with the on text; outline = the 1.5px solid edge alone; ghost = tint 2.
 * size steps the row height and type (md = 28px / ui-dense, today).
 * A main component reads in one category hue (info text) on the row, its glyph, its label and its tag.
 */
export const layerTreeRowVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; enter?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group relative flex cursor-default select-none items-center gap-6 rounded-sm px-6 text-text-secondary outline-none',
    'transition-control hover:bg-fill-hover focus-visible:shadow-focus',
    'data-[component]:text-info-text',
    'data-[selected]:bg-fill-pressed data-[selected]:hover:bg-fill-selected data-[selected]:data-[primary]:text-text data-[selected]:data-[secondary]:text-text-secondary',
  ],
  {
    variants: {
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      size: {
        xs: 'h-control-sm text-caption',
        sm: 'h-tree-row-sm text-small font-medium',
        md: 'h-control-md text-body',
        lg: 'h-control-lg text-body',
      },
      /** A row added after the tree mounted (an expanded branch's child) rises once; rows present at mount stay still. */
      enter: { true: 'animate-rise', false: '' },
    },
    compoundVariants: [
      // The drop-inside row is always in the ink accent: solid = ink fill; subtle = muted fill with a 1px border edge; soft = muted fill with a dashed outline; outline = a 1.5px ink edge; ghost = the muted fill.
      { variant: 'solid', className: 'data-[drop=inside]:bg-surface-inverse data-[drop=inside]:text-text-inverse' },
      { variant: 'subtle', className: 'data-[drop=inside]:bg-surface-muted data-[drop=inside]:inset-ring data-[drop=inside]:inset-ring-border' },
      { variant: 'soft', className: 'data-[drop=inside]:bg-surface-muted data-[drop=inside]:outline-1 data-[drop=inside]:outline-dashed data-[drop=inside]:-outline-offset-1 data-[drop=inside]:outline-border-strong' },
      { variant: 'outline', className: 'data-[drop=inside]:shadow-[inset_0_0_0_1.5px_var(--cs-color-surface-inverse)]' },
      { variant: 'ghost', className: 'data-[drop=inside]:bg-surface-muted' },
    ],
    defaultVariants: { variant: 'soft', size: 'md' },
  },
);

/** Chevron box: 12px; a leaf renders it empty so labels align. */
export const layerTreeTwistyVariants: (props?: ClassProp | undefined) => string = cva('ms-[calc(var(--depth)*var(--cs-size-tree-indent))] inline-flex size-icon-xs flex-none items-center justify-center text-text-tertiary [&_svg]:size-full');

/** Branch chevron: one right-pointing glyph that turns 90 degrees when the branch opens (the same shape as the down chevron it replaces).
 *  A keyboard expand or collapse (instant) turns it at once. */
export const layerTreeChevronVariants: (props?: ({ open?: boolean | null | undefined; instant?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('size-full', {
  variants: {
    open: { true: 'rotate-90', false: '' },
    instant: { true: 'transition-none', false: 'transition-[rotate] duration-base ease-out' },
  },
  defaultVariants: { open: false, instant: false },
});

/** Kind glyph: 14px, tertiary; primary text on the primary row, the component hue, disabled colour when hidden. */
export const layerTreeIconVariants: (props?: ClassProp | undefined) => string = cva([
  'inline-flex size-icon-sm flex-none items-center justify-center text-text-tertiary [&_svg]:size-full',
  'group-data-[component]:text-info-text group-data-[primary]:text-text group-data-[hidden]:text-text-disabled',
]);

export const layerTreeLabelVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 flex-1 truncate group-data-[component]:text-info-text group-data-[hidden]:text-text-disabled');

/** Type tag after the name: 18px, info tint. An extra 8px leading margin (14px from the name in all) keeps a long, truncated
 *  name from running into it. */
export const layerTreeTagVariants: (props?: ClassProp | undefined) => string = cva('ms-8 inline-flex h-control-compact-xs flex-none items-center rounded-xs bg-info-wash px-6 text-caption font-semibold text-info-text');

/** Trailing cluster. Any svg a consumer puts here is 14px and tertiary (primary on the primary row, disabled colour on a hidden row). */
export const layerTreeEndVariants: (props?: ClassProp | undefined) => string = cva([
  'ms-auto flex flex-none items-center gap-4',
  '[&_svg]:size-icon-sm [&_svg]:flex-none [:where(&)_svg]:text-text-tertiary',
  'group-data-[primary]:[&_svg]:text-text group-data-[hidden]:[&_svg]:text-text-disabled',
]);

/** Selection check on every selected row: 14px, primary text (disabled colour on a hidden row). Its svg follows the span colour, not the end cluster's tertiary. */
export const layerTreeCheckVariants: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-sm flex-none items-center justify-center animate-pop text-text group-data-[hidden]:text-text-disabled [&_svg]:size-full [&_svg]:text-current');

// Tabular figures: a caption can carry a size or count ("auto, 12"), which should not shift from row to row.
export const layerTreeCaptionVariants: (props?: ClassProp | undefined) => string = cva('text-caption font-medium tabular-nums text-text-tertiary');

/** Agent mark: a 6px spinning spectrum dot. */
export const layerTreeMarkVariants: (props?: ClassProp | undefined) => string = cva('size-6 flex-none rounded-full spectrum-fill');

/**
 * Visibility and lock toggles: a 14px glyph in a 24px hit area (pseudo-element), fading in on row hover and focus-within.
 * A hidden row always shows the eye, a locked row the lock.
 */
export const layerTreeToggleVariants: (props?: ({ kind?: "visibility" | "lock" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'relative inline-flex size-icon-sm flex-none cursor-default items-center justify-center rounded-xs text-text-tertiary opacity-0 outline-none',
    'transition-control before:absolute before:-inset-6 [&_svg]:size-full',
    'group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:shadow-focus',
    'group-data-[primary]:text-text',
  ],
  {
    variants: {
      kind: {
        visibility: 'group-data-[hidden]:text-text-disabled group-data-[hidden]:opacity-100',
        lock: 'group-data-[locked]:text-text-disabled group-data-[locked]:opacity-100',
      },
    },
    defaultVariants: { kind: 'visibility' },
  },
);

export const layerTreeVisibilityVariants = (): string => layerTreeToggleVariants({ kind: 'visibility' });
export const layerTreeLockVariants = (): string => layerTreeToggleVariants({ kind: 'lock' });

/**
 * Drop line before / after a row: 2px along the edge from the text start, with an 8px ring dot at its start.
 * accent.solid, because canvas.selection is readOnly for the canvas. It fades in (opacity only) when it appears.
 */
export const layerTreeDropVariants: (props?: ClassProp | undefined) => string = cva(
  [
    // Centred in the 3px row gap: half the gap plus half the 2px line above the row edge.
    // The enter offsets reset to rest: they inherit from a popover's enter modifiers, and the fade is opacity only.
    'animate-enter [--cs-enter-x:0] [--cs-enter-y:0] [--cs-enter-scale:1] pointer-events-none absolute right-6 -top-[calc(var(--spacing)*2.5)] h-2 rounded-xs',
    'left-[calc(var(--spacing)*6+var(--depth)*var(--cs-size-tree-indent))]',
    'before:absolute before:-left-4 before:-top-4 before:size-8 before:rounded-full before:bg-surface before:content-[""]',
    'data-[drop=after]:-bottom-[calc(var(--spacing)*2.5)] data-[drop=after]:top-auto',
    'bg-surface-inverse before:shadow-[inset_0_0_0_2px_var(--cs-color-surface-inverse)]',
  ],
);

/** The dragged layer under the pointer: a thick glass chip, tilted, ignoring the pointer. */
export const layerTreeGhostVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  'glass glass-thick glass-shadow-4 pointer-events-none absolute left-(--ghost-x) top-(--ghost-y) z-10 flex items-center gap-6 rounded-sm px-10 text-text',
  {
    variants: { size: { xs: 'h-control-sm text-caption', sm: 'h-tree-row-sm text-small font-medium', md: 'h-control-md text-body', lg: 'h-control-lg text-body' } },
    defaultVariants: { size: 'md' },
  },
);

export const layerTreeGhostIconVariants: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-sm flex-none items-center justify-center [&_svg]:size-full');
