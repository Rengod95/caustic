import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';
import { fieldHeightClass } from '../../lib/field-face.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// The trigger wears the Input's faces, state for state (input.variants.ts), so a Select beside an Input in a Field reads as
// one family: no hover step on an edge or a fill, focus and an open list add the focus ring and keep the face.
// Focus and an open list never change the face: they add the focus ring (owner 2026-11-27, the field family rule).
const SOFT_FACE = 'focus-visible:shadow-focus data-[state=open]:shadow-focus';
// The outline and solid edge: focus and an open list keep it and add the ring.
const EDGE_RING = 'shadow-[inset_0_0_0_1px_var(--cs-color-border)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]';

/**
 * Option state on top of the menu item anatomy. The chosen option (data-selected; Radix also sets data-state="checked")
 * takes the fill-selected layer and keeps its text colours, with the trailing check. Hover or highlight on it adds the
 * fill-hover overlay over that layer. A disabled chosen option is surface-muted (the disabled fill) with disabled text.
 * Applied after the menu item classes so it wins over them.
 */
export const selectOptionVariants: (props?: ClassProp | undefined) => string = cva([
  'data-[selected]:not-data-[disabled]:bg-fill-selected',
  'data-[selected]:not-data-[disabled]:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
  'data-[selected]:not-data-[disabled]:data-[highlighted]:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
  'data-[disabled]:data-[selected]:bg-surface-muted',
]);

/** Trailing check of the chosen option, at the menu end position. Secondary text; disabled colour. */
export const selectCheckVariants: (props?: ClassProp | undefined) => string = cva('ml-auto inline-flex shrink-0 items-center text-text-secondary group-data-[disabled]:text-text-disabled animate-pop [&_svg]:size-icon-sm');

/**
 * The select trigger is the field family, as Input. variant outline (default) is a field with a 1px border edge; soft is a
 * grey well with no edge, filled with surface-muted; subtle is soft with a 1px border edge.
 * Hover changes nothing but ghost (fill-hover), as in Input. Focus and an open
 * list keep the face and its edge and add the focus ring.
 * Invalid is the danger edge. Disabled is a colour (surface-muted fill, disabled text, subtle edge), not opacity.
 * size keeps the field heights: xs 32, sm 36, md 40 (default), lg 44.
 */
export const selectTriggerVariants: (props?: ({ variant?: "outline" | "soft" | "solid" | "subtle" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva([
  'group flex w-full min-w-0 cursor-pointer items-center gap-8 rounded-md text-left text-text outline-none transition-control',
  // The subtle edge (inset-ring) paints above these shadows, so invalid and disabled clear it.
  'data-[invalid]:inset-ring-0 disabled:inset-ring-0',
  'data-[invalid]:not-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
], {
  variants: {
    variant: {
      outline: `bg-surface ${EDGE_RING}`,
      solid: `bg-surface-raised ${EDGE_RING}`,
      subtle: `${SOFT_FACE} bg-surface-muted ${subtleEdgeClass.neutral}`,
      soft: `${SOFT_FACE} bg-surface-muted`,
      ghost: 'bg-transparent hover:bg-fill-hover focus-visible:shadow-focus data-[state=open]:shadow-focus',
    },
    size: {
      xs: `${fieldHeightClass.xs} px-10 text-body`,
      sm: `${fieldHeightClass.sm} px-12 text-body`,
      md: `${fieldHeightClass.md} px-12 text-body`,
      lg: `${fieldHeightClass.lg} px-12 text-body font-medium`,
    },
  },
  defaultVariants: { variant: 'outline', size: 'md' },
});
