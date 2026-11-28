import { cva } from 'class-variance-authority';
import { blockRadiusClass, shadowFlatClass, sizeNoneClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

/**
 * A titled stack is a padded section with a hairline under it (none on the last one). Common props (owner
 * 2026-10-26), unset = today: variant ghost (default) is the bare section; solid puts it on surface.raised, soft on
 * surface.muted, outline draws a 1px border edge. radius and shadow shape that panel. size sets the section rhythm
 * itself: xs 8 / 6, sm 10 / 8, lg 16 / 12 (padding / gap); md (default) is 12 / 8.
 */
export const propertyStackVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "ghost" | null | undefined; radius?: BlockRadius | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('grid content-start gap-8 border-b border-border-subtle bg-inherit p-12 last:border-b-0', {
  variants: {
    variant: { solid: 'bg-surface-raised', soft: 'bg-surface-muted', outline: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]', ghost: '' },
    radius: blockRadiusClass,
    shadow: shadowFlatClass,
    size: { xs: 'gap-6 p-8', sm: 'gap-8 p-10', md: '', lg: 'gap-12 p-16' },
  },
  defaultVariants: { variant: 'ghost', radius: 'none', shadow: 'none', size: 'md' },
});

/**
 * An untitled stack is the bare list (the former EffectsStack): no section and no box of its own. radius and shadow style
 * the root (unset: none); variant and size are forwarded to every StackRow (see the component).
 */
export const propertyStackBareVariants: (props?: ({ radius?: BlockRadius | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    radius: blockRadiusClass,
    shadow: shadowFlatClass,
  },
  defaultVariants: { radius: 'none', shadow: 'none' },
});

/**
 * The row list. paint: a grid, rows 8px apart. effect: one list, rows 4px apart (owner 2026-10-27, proposal A: the
 * section spacing belongs between the stack and the editor, not between rows); in the bare stack size steps that gap
 * (xs 0, sm 2, md 4, lg 8).
 */
export const propertyStackListVariants: (props?: ({ kind?: "effect" | "paint" | null | undefined; bare?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | "xl" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    kind: { paint: 'grid gap-8', effect: 'flex flex-col gap-4' },
    bare: { true: '', false: '' },
    size: sizeNoneClass,
  },
  compoundVariants: [
    { kind: 'effect', bare: true, size: 'xs', className: 'gap-0' },
    { kind: 'effect', bare: true, size: 'sm', className: 'gap-2' },
    { kind: 'effect', bare: true, size: 'lg', className: 'gap-8' },
  ],
  defaultVariants: { kind: 'paint', bare: false, size: 'md' },
});

/** The section title in the inspector caption style (owner 2026-10-28): uppercase caption type
 *  with the caption tracking, text.tertiary, at every size. */
export const propertyStackTitleVariants: (props?: ClassProp | undefined) => string = cva('text-caption font-medium uppercase text-text-tertiary');

/** The item being edited (aria-current): the selected inversion (ink fill, paper text; the utility re-points the text
 *  tokens so the name, meta and actions invert with it), and the icon tile drops its track fill so it does not sit as a
 *  pale square on the ink. Owner 2026-10-27: the preview filled the row in the text colour; the text must invert. */
export const propertyStackRowSelectedVariants: (props?: ClassProp | undefined) => string = cva('selected hover:bg-surface-inverse [&_[data-slot=stack-row-icon]]:bg-transparent');

/** A row added after the first render rises once (enter); the rows present at mount stay still. A removed row plays its exit and
 *  takes no pointer while it leaves (leaving). */
export const propertyStackRowMotionVariants: (props?: ({ enter?: boolean | null | undefined; leaving?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    enter: { true: 'animate-rise', false: '' },
    leaving: { true: 'animate-exit pointer-events-none [--cs-enter-x:0] [--cs-enter-y:0] [--cs-enter-scale:1]', false: '' },
  },
  defaultVariants: { enter: false, leaving: false },
});

/** The open inline editor under its row: a grid, 8px gap. It mounts when it opens and rises once (a keyboard open is instant). */
export const propertyStackDetailVariants: (props?: ({ enter?: boolean | null | undefined } & ClassProp) | undefined) => string = cva('grid gap-8', { variants: { enter: { true: 'animate-rise', false: '' } }, defaultVariants: { enter: false } });
