import { cva } from 'class-variance-authority';
import type { BlockRadius, Shadow, Variant } from '../../lib/common-props.ts';
import { blockRadiusClass, shadowClass, subtleEdgeClass } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// The raised fill and its focus gap: a focus ring inside the panel gets the panel colour, not the page colour.
const raised = 'bg-surface-raised [--cs-focus-offset:var(--color-surface-raised)]';

/**
 * The floating surface: a raised solid fill with one shadow, the elevation step. Select, Combobox and DatePicker import it:
 * edit the anatomy here only. variant solid (default) is the raised fill; soft fills with surface-muted; subtle is the
 * soft fill with a 1px inside edge; outline draws a 1px rim in the border colour; ghost is the raised fill without
 * shadow (Menu passes shadow none). radius replaces the md corner; shadow picks the elevation. Each axis value is one
 * class, so no two classes set the same property.
 */
const menuSurfaceCva = cva(
  'relative min-w-menu-min p-4 text-body text-text outline-none',
  {
    variants: {
      // css plays the CSS enter and exit keyframes. none leaves the motion to the component (Menu and Select use motion/react).
      enter: {
        css: 'data-[state=open]:animate-enter data-[state=closed]:animate-exit enter-scale enter-from-side',
        none: '',
      },
      variant: {
        solid: raised,
        subtle: `bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)] ${subtleEdgeClass.neutral}`,
        soft: 'bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)]',
        outline: `${raised} outline outline-1 -outline-offset-1 outline-border`,
        ghost: raised,
      },
      radius: blockRadiusClass,
      shadow: shadowClass,
    },
    defaultVariants: { enter: 'css', variant: 'solid', radius: 'md', shadow: 'md' },
  },
);

export interface MenuSurfaceProps {
  variant?: Variant | undefined;
  radius?: BlockRadius | undefined;
  shadow?: Shadow | undefined;
  /** css (default) plays the CSS enter and exit. none when the component animates the surface itself. */
  enter?: 'css' | 'none';
}

/** Classes for the floating surface. */
export function menuSurfaceVariants(props: MenuSurfaceProps = {}): string {
  return menuSurfaceCva({ enter: props.enter, variant: props.variant, radius: props.radius, shadow: props.shadow });
}

/**
 * Group heading: non-interactive label. The 3px / 1px margins bring the block to the specimen height (28px) while the
 * padding stays 5px. caps (Menu and the Combobox groups) is the uppercase tracked caption, as the List
 * heading, so the groups read at a glance; caps false is the earlier sentence-case label role, kept as the default for the
 * importers that have not moved yet (Select).
 */
export const menuHeadingVariants: (props?: ({ caps?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('mb-2 mt-4 py-6 text-text-tertiary', {
  variants: {
    caps: { false: 'text-caption font-medium', true: 'text-caption font-medium uppercase' },
    // The heading starts where the item label starts (the item's inline padding, optionRowSize).
    size: { xs: 'px-8', sm: 'px-10', md: 'px-12', lg: 'px-12' },
  },
  defaultVariants: { caps: false, size: 'xs' },
});

/**
 * The option row scale, shared by every row that lists choices in a floating surface: Menu items, Select options,
 * Combobox options and rows. The same size name is the same row everywhere:
 *   xs 32 (row-md), sm 36 (row-lg), md 40 (row-xl), lg 44 (row-2xl); inline padding 8 / 10 / 12 / 12, gap 8 / 8 / 10 / 10,
 *   body text, 16px icons centred on the row (items-center on a single-line row; a two-line row grows from min-height).
 * There is no 28px row: it reads too thin.
 */
export const optionRowSize = {
  xs: 'min-h-row-md gap-8 px-8',
  sm: 'min-h-row-lg gap-8 px-10',
  md: 'min-h-row-xl gap-10 px-12',
  lg: 'min-h-row-2xl gap-10 px-12',
} as const;
export type OptionRowSize = keyof typeof optionRowSize;

/**
 * One action or choice. The item corner is sm, concentric inside the md surface. Rows are 4px apart, the same as the
 * surface padding. Hover and the keyboard highlight share fill-hover; a destructive item uses danger-wash
 * under the pointer and the highlight. The selected item takes fill-selected and keeps its text colours;
 * the trailing check marks the choice. Disabled is colour: a disabled selected item is surface-muted with disabled text.
 */
export const menuItemVariants: (props?: ({ danger?: boolean | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva([
  // Item corner sm (8): concentric inside the md (14) surface with its 4px padding.
  'flex w-full min-w-0 cursor-pointer items-center rounded-sm text-left text-body outline-none transition-control',
  'hover:bg-fill-hover data-[highlighted]:bg-fill-hover',
  // No focus ring on items: focus follows the pointer, and the highlight fill already marks the active
  // item for keyboard users, so the ring is suppressed. Select options inherit this.
  'focus-visible:bg-fill-hover focus-visible:shadow-none',
  'data-[danger]:hover:bg-danger-wash data-[danger]:data-[highlighted]:bg-danger-wash data-[danger]:focus-visible:bg-danger-wash',
  'data-[selected]:not-data-[disabled]:bg-fill-selected data-[selected]:not-data-[disabled]:hover:bg-fill-selected data-[selected]:not-data-[disabled]:data-[highlighted]:bg-fill-selected',
  'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:data-[selected]:bg-surface-muted',
], {
  variants: {
    // A destructive item colours its label and its icon (menuIconVariants) in the danger text colour.
    danger: { true: 'text-danger-text', false: 'text-text' },
    /** The option row scale (optionRowSize): xs 32, sm 36, md 40, lg 44. */
    size: optionRowSize,
  },
  defaultVariants: { danger: false, size: 'xs' },
});

/**
 * Leading icon / swatch: 16px, tertiary; the danger text colour on a destructive item; primary
 * on the selected item (it reads at full strength on the selected fill). Disabled is colour and the danger colour drops: the group-data
 * rules (0,2,0) beat the danger class, and the stacked disabled + selected rule (0,3,0) beats the selected one whatever their CSS order.
 */
export const menuIconVariants: (props?: ({ danger?: boolean | null | undefined } & ClassProp) | undefined) => string = cva(
  'inline-flex shrink-0 items-center [&_svg]:size-icon-md group-data-[selected]:text-text group-data-[disabled]:text-text-disabled group-data-[disabled]:group-data-[selected]:text-text-disabled',
  {
    variants: {
      danger: { true: 'text-danger-text', false: 'text-text-tertiary' },
    },
    defaultVariants: { danger: false },
  },
);

/** Trailing meta text, shortcut chord or check, pushed to the end. Tertiary (the selected item keeps it); disabled colour. */
export const menuEndVariants: (props?: ClassProp | undefined) => string = cva('ml-auto flex shrink-0 items-center gap-4 text-text-tertiary group-data-[disabled]:text-text-disabled');

/** A 1px rule. The list gap (4px) spaces it from the rows, so it has no vertical margin of its own. */
export const menuSeparatorVariants: (props?: ClassProp | undefined) => string = cva('mx-8 h-px shrink-0 bg-border-subtle');

