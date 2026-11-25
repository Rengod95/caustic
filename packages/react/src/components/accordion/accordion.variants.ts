import { cva, type VariantProps } from 'class-variance-authority';
import { gap2Class, subtleEdgeClass, TONES_2, type BlockRadius2, type Shadow2, type Tone2, type Variant2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). Axes: variant (flush, separated, or a card emphasis solid / subtle / soft / outline / ghost),
// tone (status only), radius (BlockRadius2: items are containers, no full), shadow (floating only, a card may lift), size
// (header row height) and gap (space between items; auto = 8 on cards, none on flush rows).
// flush and separated are the accordion's own looks. Every card emphasis turns each item into a card with the card corners.
// Classes are literal names so Tailwind sees them.

/** @deprecated 1.0 tones, removed in phase 5. accent and agent read as neutral (ink). */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 radii, removed in phase 5. 2xs → xs, 2xl → md, 3xl → lg, 4xl → xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
/** @deprecated 1.0 elevations, removed in phase 5. 1 → sm, 2 and 3 → md, 4 and 5 → lg. */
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

/** Card faces by emphasis and tone. The text colour goes with the face; neutral solid is ink. */
const SOLID: Record<Tone2, string> = {
  neutral: 'bg-surface-inverse text-text-inverse',
  success: 'bg-success-solid text-success-on',
  warning: 'bg-warning-solid text-warning-on',
  danger: 'bg-danger-solid text-danger-on',
  info: 'bg-info-solid text-info-on',
};
const SUBTLE: Record<Tone2, string> = {
  neutral: `bg-surface-muted text-text ${subtleEdgeClass.neutral}`,
  success: `bg-success-wash text-success-text ${subtleEdgeClass.success}`,
  warning: `bg-warning-wash text-warning-text ${subtleEdgeClass.warning}`,
  danger: `bg-danger-wash text-danger-text ${subtleEdgeClass.danger}`,
  info: `bg-info-wash text-info-text ${subtleEdgeClass.info}`,
};
const SOFT: Record<Tone2, string> = {
  neutral: 'bg-surface-muted text-text',
  success: 'bg-success-wash text-success-text',
  warning: 'bg-warning-wash text-warning-text',
  danger: 'bg-danger-wash text-danger-text',
  info: 'bg-info-wash text-info-text',
};
const OUTLINE: Record<Tone2, string> = {
  neutral: `bg-transparent text-text ${subtleEdgeClass.neutral}`,
  success: `bg-transparent text-success-text ${subtleEdgeClass.success}`,
  warning: `bg-transparent text-warning-text ${subtleEdgeClass.warning}`,
  danger: `bg-transparent text-danger-text ${subtleEdgeClass.danger}`,
  info: `bg-transparent text-info-text ${subtleEdgeClass.info}`,
};
const GHOST: Record<Tone2, string> = {
  neutral: 'bg-transparent text-text',
  success: 'bg-transparent text-success-text',
  warning: 'bg-transparent text-warning-text',
  danger: 'bg-transparent text-danger-text',
  info: 'bg-transparent text-info-text',
};

function faces<V extends Variant2>(variant: V, face: Record<Tone2, string>) {
  return TONES_2.map(tone => ({ variant, tone, className: face[tone] }));
}

const CARD_VARIANTS = ['separated', 'solid', 'subtle', 'soft', 'outline', 'ghost'] as const;

/** The list. Gap: auto gives the cards 8 between items; flush rows share their hairlines and take no gap. */
export const accordionVariants = cva('grid w-full', {
  variants: {
    variant: { flush: '', separated: '', solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    gap: gap2Class,
  },
  compoundVariants: CARD_VARIANTS.map(variant => ({ variant, gap: 'auto' as const, className: 'gap-gap-sm' })),
  defaultVariants: { variant: 'flush', gap: 'auto' },
});

/**
 * One item. flush: a bottom hairline. separated: the surface card with a shadow-edge hairline; open, a 1px border ring
 * (only without an elevation). Cards in a face take their tone's text and face (see faces above). The card carries no
 * rounding of its own here: the radius comes from the item prop (md on cards, none on flush rows, unless set).
 */
export const accordionItemVariants = cva('transition-control', {
  variants: {
    variant: {
      flush: 'border-b border-border-subtle text-text',
      separated: 'bg-surface text-text',
      solid: '[&_[data-slot=accordion-trigger]]:text-current [&_[data-slot=accordion-content]]:text-current [&_[data-slot=accordion-icon]]:text-current [&_[data-slot=accordion-chevron]]:text-current',
      subtle: '',
      soft: '',
      outline: '',
      ghost: '',
    },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
    // An elevation replaces the separated hairline (both are box-shadow), so the edge only applies with shadow none.
    shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
  },
  compoundVariants: [
    { variant: 'separated', shadow: 'none', className: 'shadow-edge data-[state=open]:shadow-[0_0_0_1px_var(--cs-color-border)]' },
    ...faces('solid', SOLID),
    ...faces('subtle', SUBTLE),
    ...faces('soft', SOFT),
    ...faces('outline', OUTLINE),
    ...faces('ghost', GHOST),
  ],
  defaultVariants: { variant: 'flush', tone: 'neutral', shadow: 'none' },
});

/** Header row; size steps its height and type. Hover fills the row with fill-hover (an overlay, neutral only on the solid card
 *  it is left off) and lifts the chevron to text-secondary (neutral tone only; a tone keeps its graphic chevron). On a card the
 *  row carries the card inset: a 1px transparent border plus 14px padding (= inset-regular-x), with the padding-box clip, so the
 *  fill runs edge to edge inside the card's 1px edge. The corners come from the item through the header; the trigger drops its
 *  bottom border while the item is open so the fill meets the content. */
export const accordionTriggerVariants = cva(
  [
    'group flex w-full cursor-pointer items-center gap-10 rounded-sm text-start font-ui',
    'outline-none focus-visible:rounded-sm focus-visible:shadow-focus disabled:pointer-events-none disabled:text-text-disabled transition-control',
  ],
  {
    variants: {
      size: {
        xs: 'min-h-control-md py-4 text-small font-medium',
        sm: 'min-h-control-lg py-4 text-body',
        md: 'min-h-control-2xl py-4 text-body font-medium',
        lg: 'min-h-control-2xl py-10 text-body font-medium',
      },
      variant: {
        flush: 'px-2 hover:bg-fill-hover',
        separated: 'rounded-[inherit] border border-transparent bg-clip-padding px-14 focus-visible:rounded-[inherit] data-[state=open]:border-b-0 hover:bg-fill-hover',
        solid: 'rounded-[inherit] border border-transparent bg-clip-padding px-14 focus-visible:rounded-[inherit] data-[state=open]:border-b-0',
        subtle: 'rounded-[inherit] border border-transparent bg-clip-padding px-14 focus-visible:rounded-[inherit] data-[state=open]:border-b-0 hover:bg-fill-hover',
        soft: 'rounded-[inherit] border border-transparent bg-clip-padding px-14 focus-visible:rounded-[inherit] data-[state=open]:border-b-0 hover:bg-fill-hover',
        outline: 'rounded-[inherit] border border-transparent bg-clip-padding px-14 focus-visible:rounded-[inherit] data-[state=open]:border-b-0 hover:bg-fill-hover',
        ghost: 'rounded-[inherit] border border-transparent bg-clip-padding px-14 focus-visible:rounded-[inherit] data-[state=open]:border-b-0 hover:bg-fill-hover',
      },
    },
    defaultVariants: { size: 'md', variant: 'flush' },
  },
);

/** Leading icon and trailing chevron: tertiary by default; a status tone colours them with its graphic colour. */
export const accordionGlyphVariants = cva('shrink-0 group-disabled:text-text-disabled', {
  variants: {
    tone: {
      neutral: 'text-text-tertiary',
      success: 'text-success',
      warning: 'text-warning',
      danger: 'text-danger',
      info: 'text-info',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** h3 header around the trigger: on a card it passes the item's corners down to the trigger, square at the bottom while
 *  the item is open (the content continues below). */
export const accordionHeaderVariants = cva('m-0', {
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
export const accordionContentVariants = cva('max-w-[64ch] pb-14 text-body text-text-secondary', {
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
