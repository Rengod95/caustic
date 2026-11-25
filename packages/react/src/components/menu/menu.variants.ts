import { cva } from 'class-variance-authority';
import type { Radius2, Shadow2, Tone2, Variant2 } from '../../lib/common-props.ts';
import { subtleEdgeClass } from '../../lib/common-props.ts';

/** @deprecated 1.0 values, removed in phase 5. Mapped at runtime to neutral: accent and agent (1.0 tones), default (the 1.0 MenuItem alias). */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 values, removed in phase 5. Mapped at runtime to the nearest 2.0 radius: 2xs to xs, 2xl to md, 3xl to lg, 4xl to xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
/** @deprecated 1.0 values, removed in phase 5. Mapped at runtime to the nearest 2.0 shadow: 1 to sm, 2 and 3 to md, 4 and 5 to lg. */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';

/** Maps a 1.0 tone (and the 1.0 MenuItem alias `default`) to the nearest 2.0 tone. */
export function menuTone(tone: Tone2 | LegacyTone | 'default' | undefined): Tone2 {
  switch (tone) {
    case 'accent': case 'agent': case 'default': return 'neutral';
    default: return tone ?? 'neutral';
  }
}

/** Maps a 1.0 radius to the nearest 2.0 radius. */
export function menuRadius(radius: Radius2 | LegacyRadius | undefined): Radius2 | undefined {
  switch (radius) {
    case '2xs': return 'xs';
    case '2xl': return 'md';
    case '3xl': return 'lg';
    case '4xl': return 'xl';
    default: return radius;
  }
}

/** Maps a 1.0 elevation to the nearest 2.0 shadow. */
export function menuShadow(shadow: Shadow2 | LegacyShadow | undefined): Shadow2 | undefined {
  switch (shadow) {
    case '1': return 'sm';
    case '2': case '3': return 'md';
    case '4': case '5': return 'lg';
    default: return shadow;
  }
}

// The raised fill and its focus gap: a focus ring inside the panel gets the panel colour, not the page colour.
const raised = 'bg-surface-raised [--cs-focus-offset:var(--color-surface-raised)]';

/**
 * The floating surface: a raised solid fill with one shadow (FOUNDATION 깊이). Select, Combobox and DatePicker import it:
 * edit the anatomy here only. variant solid (default) is the raised fill; soft fills with the tone's wash (neutral:
 * surface-muted); outline draws a 1px rim in the tone's edge colour (neutral: border); ghost is the raised fill without
 * shadow (Menu passes shadow none). A hued solid or ghost surface draws the same rim. radius replaces the md corner; shadow
 * picks the elevation. Each axis value is one class, so no two classes set the same property.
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
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: raised, subtle: '', soft: '', outline: raised, ghost: raised },
      radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
      shadow: { none: 'shadow-none', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
    },
    compoundVariants: [
      { variant: 'solid', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'solid', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'solid', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'solid', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)]' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash [--cs-focus-offset:var(--color-success-wash)]' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash [--cs-focus-offset:var(--color-warning-wash)]' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash [--cs-focus-offset:var(--color-danger-wash)]' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash [--cs-focus-offset:var(--color-info-wash)]' },
      { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted [--cs-focus-offset:var(--color-surface-muted)] ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash [--cs-focus-offset:var(--color-success-wash)] ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash [--cs-focus-offset:var(--color-warning-wash)] ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash [--cs-focus-offset:var(--color-danger-wash)] ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash [--cs-focus-offset:var(--color-info-wash)] ${subtleEdgeClass.info}` },
      { variant: 'outline', tone: 'neutral', className: 'outline outline-1 -outline-offset-1 outline-border' },
      { variant: 'outline', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'outline', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'outline', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'outline', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
      { variant: 'ghost', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'ghost', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'ghost', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'ghost', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
    ],
    defaultVariants: { enter: 'css', tone: 'neutral', variant: 'solid', radius: 'md', shadow: 'md' },
  },
);

export interface MenuSurfaceProps {
  tone?: Tone2 | LegacyTone;
  variant?: Variant2;
  radius?: Radius2 | LegacyRadius;
  shadow?: Shadow2 | LegacyShadow;
  /** css (default) plays the CSS enter and exit. none when the component animates the surface itself. */
  enter?: 'css' | 'none';
}

/** Classes for the floating surface. Accepts the 1.0 values of its importers (Select) and maps them at runtime. */
export function menuSurfaceVariants(props: MenuSurfaceProps = {}): string {
  return menuSurfaceCva({ enter: props.enter, tone: menuTone(props.tone), variant: props.variant, radius: menuRadius(props.radius), shadow: menuShadow(props.shadow) });
}

/**
 * Group heading: non-interactive label. The 3px / 1px margins bring the block to the specimen height (28px) while the
 * padding stays 5px. caps (owner 2026-10-28; Menu and the Combobox groups) is the uppercase tracked caption, as the List
 * heading, so the groups read at a glance; caps false is the earlier sentence-case label role, kept as the default for the
 * importers that have not moved yet (Select).
 */
export const menuHeadingVariants = cva('mb-2 mt-4 py-6 text-text-tertiary', {
  variants: {
    caps: { false: 'text-caption font-medium', true: 'text-caption font-medium uppercase' },
    // The heading starts where the item label starts (the item's inline padding, optionRowSize).
    size: { xs: 'px-8', sm: 'px-10', md: 'px-12', lg: 'px-12' },
  },
  defaultVariants: { caps: false, size: 'xs' },
});

/**
 * The option row scale (D8), shared by every row that lists choices in a floating surface: Menu items, Select options,
 * Combobox options and rows. The same size name is the same row everywhere:
 *   xs 32 (row-md) · sm 36 (row-lg) · md 40 (row-xl) · lg 44 (row-2xl); inline padding 8 / 10 / 12 / 12, gap 8 / 8 / 10 / 10,
 *   body text, 16px icons centred on the row (items-center on a single-line row; a two-line row grows from min-height).
 * There is no 28px row (owner 2026-11-25: too thin).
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
 * surface padding (owner 2026-11-12). Hover and the keyboard highlight share fill-hover; a destructive item uses danger-wash
 * under the pointer and the highlight (owner 2026-10-28, A). The selected item takes fill-selected and keeps its text colours;
 * the trailing check marks the choice. Disabled is colour: a disabled selected item is surface-muted with disabled text.
 */
export const menuItemVariants = cva([
  // Item corner sm (8): concentric inside the md (14) surface with its 4px padding (P5).
  'flex w-full min-w-0 cursor-pointer items-center rounded-sm text-left text-body outline-none transition-control',
  'hover:bg-fill-hover data-[highlighted]:bg-fill-hover',
  // No focus ring on items (owner 2026-10-28): focus follows the pointer, and the highlight fill already marks the active
  // item for keyboard users, so the ring is suppressed. Select options inherit this.
  'focus-visible:bg-fill-hover focus-visible:shadow-none',
  'data-[tone=danger]:hover:bg-danger-wash data-[tone=danger]:data-[highlighted]:bg-danger-wash data-[tone=danger]:focus-visible:bg-danger-wash',
  'data-[selected]:not-data-[disabled]:bg-fill-selected data-[selected]:not-data-[disabled]:hover:bg-fill-selected data-[selected]:not-data-[disabled]:data-[highlighted]:bg-fill-selected',
  'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled data-[disabled]:data-[selected]:bg-surface-muted',
], {
  variants: {
    // The item tone colours its label (and its icon, menuIconVariants).
    tone: {
      neutral: 'text-text', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text',
    },
    /** The option row scale (optionRowSize): xs 32 · sm 36 · md 40 · lg 44. */
    size: optionRowSize,
  },
  defaultVariants: { tone: 'neutral', size: 'xs' },
});

/**
 * Leading icon / swatch: 16px, tertiary; the item tone's text colour on a toned item (danger for destructive items); primary
 * on the selected item (it reads at full strength on the selected fill). Disabled is colour and the tone drops: the group-data
 * rules (0,2,0) beat the tone class, and the stacked disabled + selected rule (0,3,0) beats the selected one whatever their CSS order.
 */
export const menuIconVariants = cva(
  'inline-flex shrink-0 items-center [&_svg]:size-icon-md group-data-[selected]:text-text group-data-[disabled]:text-text-disabled group-data-[disabled]:group-data-[selected]:text-text-disabled',
  {
    variants: {
      tone: {
        neutral: 'text-text-tertiary', success: 'text-success-text', warning: 'text-warning-text', danger: 'text-danger-text', info: 'text-info-text',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);

/** Trailing meta text, shortcut chord or check, pushed to the end. Tertiary (the selected item keeps it); disabled colour. */
export const menuEndVariants = cva('ml-auto flex shrink-0 items-center gap-4 text-text-tertiary group-data-[disabled]:text-text-disabled');

/** A 1px rule. The list gap (4px) spaces it from the rows, so it has no vertical margin of its own. */
export const menuSeparatorVariants = cva('mx-8 h-px shrink-0 bg-border-subtle');

