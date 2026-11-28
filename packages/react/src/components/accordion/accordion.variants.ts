import { cva, type VariantProps } from 'class-variance-authority';
import { blockRadiusClass, gapClass, shadowFlatClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Foundation 2.0 (D8). Axes: variant (flush, separated, or a card emphasis solid / subtle / soft / outline / ghost),
// radius (BlockRadius: items are containers, no full), shadow (floating only, a card may lift), size
// (header row height) and gap (space between items; auto = 8 on cards, none on flush rows).
// flush and separated are the accordion's own looks. Every card emphasis turns each item into a card with the card corners.
// Classes are literal names so Tailwind sees them.

/** Card faces by emphasis. The text colour goes with the face; solid is ink. */
const SOLID = 'bg-surface-inverse text-text-inverse';
const SUBTLE = 'bg-surface-muted text-text inset-ring inset-ring-border';
const SOFT = 'bg-surface-muted text-text';
const OUTLINE = 'bg-transparent text-text inset-ring inset-ring-border';
const GHOST = 'bg-transparent text-text';

/** The card header: the same inset as the card content (inset-regular-x), so the header text and the body start on one line. */
const CARD_HEAD = 'rounded-[inherit] px-inset-regular-x focus-visible:rounded-[inherit]';

const CARD_VARIANTS = ['separated', 'solid', 'subtle', 'soft', 'outline', 'ghost'] as const;

/** The list. Gap: auto gives the cards 8 between items; flush rows share their hairlines and take no gap. */
export const accordionVariants: (props?: ({ variant?: "flush" | "outline" | "soft" | "solid" | "subtle" | "ghost" | "separated" | null | undefined; gap?: "md" | "none" | "sm" | "lg" | "xs" | "xl" | "auto" | null | undefined } & ClassProp) | undefined) => string = cva('grid w-full', {
  variants: {
    variant: { flush: '', separated: '', solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    gap: gapClass,
  },
  compoundVariants: CARD_VARIANTS.map(variant => ({ variant, gap: 'auto' as const, className: 'gap-gap-sm' })),
  defaultVariants: { variant: 'flush', gap: 'auto' },
});

/**
 * One item. flush: a bottom hairline. separated: the surface card with a shadow-edge hairline; open, a 1px border ring
 * (only without an elevation). Each card emphasis takes its own face and text (see the faces above). The card carries no
 * rounding of its own here: the radius comes from the item prop (md on cards, none on flush rows, unless set).
 */
export const accordionItemVariants: (props?: ({ variant?: "flush" | "outline" | "soft" | "solid" | "subtle" | "ghost" | "separated" | null | undefined; radius?: BlockRadius | null | undefined; shadow?: "md" | "none" | "sm" | "lg" | null | undefined } & ClassProp) | undefined) => string = cva('transition-control', {
  variants: {
    variant: {
      flush: 'border-b border-border-subtle text-text',
      separated: 'bg-surface text-text',
      solid: `${SOLID} [&_[data-slot=accordion-trigger]]:text-current [&_[data-slot=accordion-content]]:text-current [&_[data-slot=accordion-icon]]:text-current [&_[data-slot=accordion-chevron]]:text-current`,
      subtle: SUBTLE,
      soft: SOFT,
      outline: OUTLINE,
      ghost: GHOST,
    },
    radius: blockRadiusClass,
    // An elevation replaces the separated hairline (both are box-shadow), so the edge only applies with shadow none.
    shadow: shadowFlatClass,
  },
  compoundVariants: [
    { variant: 'separated', shadow: 'none', className: 'shadow-edge data-[state=open]:shadow-[0_0_0_1px_var(--cs-color-border)]' },
  ],
  defaultVariants: { variant: 'flush', shadow: 'none' },
});

/** Header row; size steps its height and type. Hover fills the row with fill-hover (an overlay; the solid card has none) and
 *  lifts the chevron to text-secondary (not on solid). On a card the row carries the card inset (CARD_HEAD), so the header text
 *  starts on the same line as the content. The corners come from the item through the header. */
export const accordionTriggerVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined; variant?: "flush" | "outline" | "soft" | "solid" | "subtle" | "ghost" | "separated" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group flex w-full cursor-pointer items-center gap-10 rounded-sm text-start font-ui',
    'outline-none focus-visible:rounded-sm focus-visible:shadow-focus disabled:pointer-events-none disabled:text-text-disabled transition-control',
  ],
  {
    variants: {
      size: {
        xs: 'min-h-control-md py-4 text-small font-medium',
        sm: 'min-h-control-lg py-4 text-body',
        md: 'min-h-field-lg py-4 text-body font-medium',
        lg: 'min-h-control-2xl py-8 text-prose font-medium',
      },
      variant: {
        flush: 'px-2 hover:bg-fill-hover',
        separated: `${CARD_HEAD} hover:bg-fill-hover`,
        solid: `${CARD_HEAD}`,
        subtle: `${CARD_HEAD} hover:bg-fill-hover`,
        soft: `${CARD_HEAD} hover:bg-fill-hover`,
        outline: `${CARD_HEAD} hover:bg-fill-hover`,
        ghost: `${CARD_HEAD} hover:bg-fill-hover`,
      },
    },
    defaultVariants: { size: 'md', variant: 'flush' },
  },
);

/** Leading icon and trailing chevron: tertiary, and disabled with the trigger. */
export const accordionGlyphClass = 'shrink-0 text-text-tertiary group-disabled:text-text-disabled';

/** h3 header around the trigger: on a card it passes the item's corners down to the trigger, square at the bottom while
 *  the item is open (the content continues below). */
export const accordionHeaderVariants: (props?: ({ variant?: "flush" | "outline" | "soft" | "solid" | "subtle" | "ghost" | "separated" | null | undefined } & ClassProp) | undefined) => string = cva('m-0', {
  variants: {
    variant: {
      flush: '',
      separated: 'rounded-[inherit] data-[state=open]:rounded-b-none',
      solid: 'rounded-[inherit] data-[state=open]:rounded-b-none',
      subtle: 'rounded-[inherit] data-[state=open]:rounded-b-none',
      soft: 'rounded-[inherit] data-[state=open]:rounded-b-none',
      outline: 'rounded-[inherit] data-[state=open]:rounded-b-none',
      ghost: 'rounded-[inherit] data-[state=open]:rounded-b-none',
    },
  },
  defaultVariants: { variant: 'flush' },
});

/** The body. Its height animates in the motion Collapse (accordion.tsx), so the padding sits here, inside the animated
 *  box, and the card inset lives here too (moved off the item with the trigger's). */
export const accordionContentVariants: (props?: ({ variant?: "flush" | "outline" | "soft" | "solid" | "subtle" | "ghost" | "separated" | null | undefined } & ClassProp) | undefined) => string = cva('max-w-[64ch] pb-14 text-body text-text-secondary', {
  variants: {
    variant: {
      flush: 'px-2',
      separated: 'px-inset-regular-x',
      solid: 'px-inset-regular-x',
      subtle: 'px-inset-regular-x',
      soft: 'px-inset-regular-x',
      outline: 'px-inset-regular-x',
      ghost: 'px-inset-regular-x',
    },
  },
  defaultVariants: { variant: 'flush' },
});

export type AccordionVariantProps = VariantProps<typeof accordionVariants>;
