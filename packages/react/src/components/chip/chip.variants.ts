import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';
import { categoryInkClass, categoryTagClass, type CategoryHue } from '../../lib/category.ts';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

// Chip (2.0). Emphasis (variant) and status hue (tone) share one matrix; the state layers come last.
// Rest: solid = ink (surface-inverse, text-inverse); subtle = soft (surface-muted) plus a 1px inside edge in the tone
// (border when neutral); soft = surface-muted; outline = inner 1px edge (shadow-edge, or the
// tone's -edge); ghost = no fill or edge; dashed = dashed outline (border-strong, or the tone's -edge); surface = surface
// with a hairline edge (the token form's face).
// On (aria-pressed): a neutral chip inverts to ink and drops its edge, like a selected item; surface inverts in every status
// tone. A hued chip keeps its hue: soft and ghost take the wash, outline takes the wash and a 1.5px mark edge, dashed takes
// the wash and mark dashes. Every on chip also draws a leading check (chip.tsx).
// Category (tone category, a plugin kind or group, never a status): the five common emphases take categoryTagClass, and
// chipCategoryClass adds the rest. A category chip never inverts to ink, on or off. block is neutral: chip.tsx gives it the
// neutral tone.
// Hover and press are the translucent fill-hover and fill-pressed layers, drawn as a background image over the face so the
// face colour stays under them. Only interactive chips (buttons) react to the pointer.
// Disabled is a colour, not opacity: the tone drops out. Disabled rules come after the rest of each variant.

// Neutral on: the ink inversion. The count inherits the on text colour.
const inverted =
  'aria-pressed:not-disabled:bg-surface-inverse aria-pressed:not-disabled:text-text-inverse aria-pressed:not-disabled:shadow-none aria-pressed:not-disabled:outline-transparent aria-pressed:not-disabled:[&_[data-slot=chip-count]]:text-inherit aria-pressed:not-disabled:focus-visible:shadow-focus';

type ChipVariantAxes = {
  variant?: 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost' | 'dashed' | 'surface';
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'category';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  removable?: boolean;
  token?: boolean;
  interactive?: boolean;
};

export const chipVariants: VariantFn<ChipVariantAxes> = cva(
  [
    'inline-flex shrink-0 items-center justify-center whitespace-nowrap align-middle select-none font-ui transition-control',
    'outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:text-text-disabled',
  ],
  {
    variants: {
      variant: {
        subtle:
          'bg-surface-muted text-text disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-none disabled:inset-ring-transparent',
        soft: 'bg-surface-muted text-text disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-none disabled:inset-ring-transparent',
        outline:
          'bg-transparent text-text shadow-edge focus-visible:shadow-[inset_0_0_0_1px_var(--color-border),var(--cs-focus)] disabled:bg-transparent disabled:shadow-[inset_0_0_0_1px_var(--color-border-subtle)]',
        solid:
          'bg-surface-inverse text-text-inverse aria-pressed:not-disabled:bg-[linear-gradient(var(--color-fill-hover),var(--color-fill-hover))] disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-none disabled:inset-ring-transparent [&_[data-slot=chip-count]]:text-inherit',
        ghost: 'bg-transparent text-text disabled:bg-transparent disabled:shadow-none',
        dashed:
          'bg-transparent text-text-tertiary outline outline-1 outline-dashed outline-border-strong -outline-offset-1 disabled:bg-transparent disabled:outline-border-subtle',
        surface:
          'bg-surface text-text shadow-edge focus-visible:shadow-[inset_0_0_0_1px_var(--color-border),var(--cs-focus)] disabled:bg-surface-muted disabled:shadow-none',
      },
      // category: its classes come from chipCategoryClass (chip.tsx adds them after this), so the variant itself has none.
      tone: { neutral: '', success: '', warning: '', danger: '', info: '', category: '' },
      // The tag scale, shared with Badge: height control-xs…lg 20 / 24 / 28 / 32, text caption / small / body / body,
      // inline padding 6 / 8 / 10 / 12, gap 4 / 4 / 6 / 6. Icon boxes: chipIconVariants.
      size: {
        xs: 'h-control-xs gap-4 px-6 text-caption font-medium',
        sm: 'h-control-sm gap-4 px-8 text-small font-medium',
        md: 'h-control-md gap-6 px-10 text-body font-medium',
        lg: 'h-control-lg gap-6 px-12 text-body font-medium',
      },
      // A removable chip ends on the × target: the end padding is the space that keeps the target concentric (removable
      // compounds below).
      removable: { true: '', false: '' },
      token: { true: '', false: '' },
      // Set by Chip: a chip is a button (onClick, pressed or defaultPressed) or a static span.
      interactive: { true: 'cursor-pointer press', false: '' },
    },
    compoundVariants: [
      // Neutral: subtle, soft, outline, dashed and ghost invert on; surface inverts in every tone (below).
      {
        variant: ['subtle', 'soft', 'outline', 'dashed', 'ghost'],
        tone: 'neutral',
        className: inverted,
      },
      { variant: 'surface', className: inverted },

      // subtle × tone: the soft wash (surface-muted when neutral) with the tone's 1px inside edge at rest. The edge is inset
      // ring, which shadow-none does not clear, so a neutral subtle chip drops it on (inverted) and pressed states itself.
      // A hued subtle chip keeps its edge when on: the check marks the on state.
      {
        variant: 'subtle',
        tone: 'neutral',
        className: `${subtleEdgeClass.neutral} aria-pressed:not-disabled:inset-ring-transparent`,
      },
      {
        variant: 'subtle',
        tone: 'success',
        className: `bg-success-wash text-success-text ${subtleEdgeClass.success}`,
      },
      {
        variant: 'subtle',
        tone: 'warning',
        className: `bg-warning-wash text-warning-text ${subtleEdgeClass.warning}`,
      },
      {
        variant: 'subtle',
        tone: 'danger',
        className: `bg-danger-wash text-danger-text ${subtleEdgeClass.danger}`,
      },
      {
        variant: 'subtle',
        tone: 'info',
        className: `bg-info-wash text-info-text ${subtleEdgeClass.info}`,
      },

      // soft × tone: the wash; on adds the tone's 1px edge.
      {
        variant: 'soft',
        tone: 'success',
        className:
          'bg-success-wash text-success-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-success-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-success-edge),var(--cs-focus)]',
      },
      {
        variant: 'soft',
        tone: 'warning',
        className:
          'bg-warning-wash text-warning-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-warning-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-warning-edge),var(--cs-focus)]',
      },
      {
        variant: 'soft',
        tone: 'danger',
        className:
          'bg-danger-wash text-danger-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-danger-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-danger-edge),var(--cs-focus)]',
      },
      {
        variant: 'soft',
        tone: 'info',
        className:
          'bg-info-wash text-info-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-info-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-info-edge),var(--cs-focus)]',
      },

      // outline × tone: the tone's edge at rest; on takes the wash and a 1.5px mark edge.
      {
        variant: 'outline',
        tone: 'success',
        className:
          'text-success-text shadow-[inset_0_0_0_1px_var(--color-success-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-success-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-success-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-success)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-success),var(--cs-focus)]',
      },
      {
        variant: 'outline',
        tone: 'warning',
        className:
          'text-warning-text shadow-[inset_0_0_0_1px_var(--color-warning-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-warning-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-warning-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-warning)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-warning),var(--cs-focus)]',
      },
      {
        variant: 'outline',
        tone: 'danger',
        className:
          'text-danger-text shadow-[inset_0_0_0_1px_var(--color-danger-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-danger-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-danger-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-danger)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-danger),var(--cs-focus)]',
      },
      {
        variant: 'outline',
        tone: 'info',
        className:
          'text-info-text shadow-[inset_0_0_0_1px_var(--color-info-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-info-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-info-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-info)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-info),var(--cs-focus)]',
      },

      // solid × tone: the status solid with its on text. The on state reads through the pressed layer (base solid).
      { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },

      // ghost × tone: the tone's text; on takes the wash.
      {
        variant: 'ghost',
        tone: 'success',
        className: 'text-success-text aria-pressed:not-disabled:bg-success-wash',
      },
      {
        variant: 'ghost',
        tone: 'warning',
        className: 'text-warning-text aria-pressed:not-disabled:bg-warning-wash',
      },
      {
        variant: 'ghost',
        tone: 'danger',
        className: 'text-danger-text aria-pressed:not-disabled:bg-danger-wash',
      },
      {
        variant: 'ghost',
        tone: 'info',
        className: 'text-info-text aria-pressed:not-disabled:bg-info-wash',
      },

      // dashed × tone: dashes in the tone's edge; on takes the wash and the mark dashes.
      {
        variant: 'dashed',
        tone: 'success',
        className:
          'text-success-text outline-success-edge aria-pressed:not-disabled:bg-success-wash aria-pressed:not-disabled:outline-success',
      },
      {
        variant: 'dashed',
        tone: 'warning',
        className:
          'text-warning-text outline-warning-edge aria-pressed:not-disabled:bg-warning-wash aria-pressed:not-disabled:outline-warning',
      },
      {
        variant: 'dashed',
        tone: 'danger',
        className:
          'text-danger-text outline-danger-edge aria-pressed:not-disabled:bg-danger-wash aria-pressed:not-disabled:outline-danger',
      },
      {
        variant: 'dashed',
        tone: 'info',
        className:
          'text-info-text outline-info-edge aria-pressed:not-disabled:bg-info-wash aria-pressed:not-disabled:outline-info',
      },

      // surface × tone: the surface stays neutral; only the text takes the tone (on inverts, above).
      { variant: 'surface', tone: 'success', className: 'text-success-text' },
      { variant: 'surface', tone: 'warning', className: 'text-warning-text' },
      { variant: 'surface', tone: 'danger', className: 'text-danger-text' },
      { variant: 'surface', tone: 'info', className: 'text-info-text' },

      // Hover and press exist only on interactive chips (buttons). The layers are background images, so an on chip keeps
      // its ink or wash under them.
      {
        interactive: true,
        className:
          'hover:bg-[linear-gradient(var(--color-fill-hover),var(--color-fill-hover))] active:bg-[linear-gradient(var(--color-fill-pressed),var(--color-fill-pressed))]',
      },
      { interactive: true, variant: 'dashed', tone: 'neutral', className: 'hover:text-text' },

      // Removable: the × target (chipRemoveVariants) sits 2px (xs, sm) or 4px (md, lg) from the end.
      { removable: true, size: 'xs', className: 'pe-2' },
      { removable: true, size: 'sm', className: 'pe-4' },
      { removable: true, size: 'md', className: 'pe-4' },
      { removable: true, size: 'lg', className: 'pe-6' },
    ],
    defaultVariants: {
      variant: 'soft',
      tone: 'neutral',
      size: 'sm',
      removable: false,
      token: false,
      interactive: false,
    },
  },
);

// Icon boxes per size: 12 / 12 / 14 / 16, centred in the control height (the chip is items-center with a fixed height,
// so the icon centre and the text centre meet). The token icon dims with the label.
const iconSize = {
  xs: 'size-icon-xs',
  sm: 'size-icon-xs',
  md: 'size-icon-sm',
  lg: 'size-icon-md',
} as const;
const dimmedIcon = 'text-text-tertiary in-disabled:text-text-disabled';

type ChipIconVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg'; token?: boolean };

export const chipIconVariants: VariantFn<ChipIconVariantAxes> = cva(
  'inline-flex shrink-0 items-center justify-center [&_svg]:size-full',
  {
    variants: { size: iconSize, token: { true: dimmedIcon, false: '' } },
    defaultVariants: { size: 'sm', token: false },
  },
);

type ChipLabelVariantAxes = { live?: boolean };

/**
 * The label span. live shimmers the label while the item runs: the shimmer utility sweeps a gradient through the text, and
 * the global reduced-motion rule keeps it still.
 */
export const chipLabelVariants: VariantFn<ChipLabelVariantAxes> = cva('', {
  variants: { live: { true: 'shimmer', false: '' } },
  defaultVariants: { live: false },
});

type ChipCheckVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** Leading check of an on toggle chip: sized like the icon, in the chip's own text colour (currentColor). */
export const chipCheckVariants: VariantFn<ChipCheckVariantAxes> = cva(
  'inline-flex shrink-0 items-center justify-center animate-pop [&_svg]:size-full',
  {
    variants: { size: iconSize },
    defaultVariants: { size: 'sm' },
  },
);

type ChipRemoveVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg'; token?: boolean };

/**
 * The × target. It takes the chip's own text colour (currentColor), so it follows variant and tone: the tone's -text on
 * soft, outline, ghost, dashed and surface, the on colour on solid and on an inverted (pressed) chip. At rest it is dimmed
 * to 64%; hover and press show it at full strength over a tint of the same colour (12% / 20%), which reads on light,
 * dark, wash and solid faces alike. Fully round on the pill, xs radius on the token form; the box is the chip height
 * minus 4px (xs, sm) or 8px (md, lg), the glyph 10 / 12 / 12 / 14.
 */
export const chipRemoveVariants: VariantFn<ChipRemoveVariantAxes> = cva(
  [
    'inline-grid shrink-0 place-items-center text-current opacity-64 outline-none transition-control press-sm',
    'hover:opacity-100 hover:bg-tint-hover active:bg-tint-pressed',
    'focus-visible:opacity-100 focus-visible:shadow-focus in-disabled:opacity-100',
  ],
  {
    variants: {
      size: {
        xs: 'size-16 [&_svg]:size-10',
        sm: 'size-20 [&_svg]:size-icon-xs',
        md: 'size-20 [&_svg]:size-icon-xs',
        lg: 'size-24 [&_svg]:size-icon-sm',
      },
      token: { true: 'rounded-xs', false: 'rounded-full' },
    },
    defaultVariants: { size: 'sm', token: false },
  },
);

/** Trailing count: the tertiary text colour, 2px more room after the label. On an ink chip it inherits the on colour. */
export const chipCountVariants: StaticVariantFn = cva(
  'ms-2 tabular-nums text-text-tertiary in-disabled:text-text-disabled',
);

/** The emphasis values of a chip (the same set as the variant axis). */
export type ChipCategoryVariant =
  | 'solid'
  | 'subtle'
  | 'soft'
  | 'outline'
  | 'ghost'
  | 'dashed'
  | 'surface';

/**
 * Per hue, the classes a category chip adds beyond categoryTagClass. Each on class carries the aria-pressed prefix written
 * out, so Tailwind generates it. dashEdge = the dashed edge (the mark at 40%), dashOn = the dashes when on, onFace = the wash
 * when on, onInk = the hue ink when on (surface), onRing = the mark ring when on (outline), onEdge = the 40% edge when on (soft).
 */
const HUE_CLASSES: Record<
  CategoryHue,
  {
    dashEdge: string;
    dashOn: string;
    onFace: string;
    onInk: string;
    onRing: string;
    onEdge: string;
  }
> = {
  green: {
    dashEdge: 'outline-category-green/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-green',
    onFace: 'aria-pressed:not-disabled:bg-category-green-face',
    onInk: 'aria-pressed:not-disabled:text-category-green-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-green',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-green/40',
  },
  yellow: {
    dashEdge: 'outline-category-yellow/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-yellow',
    onFace: 'aria-pressed:not-disabled:bg-category-yellow-face',
    onInk: 'aria-pressed:not-disabled:text-category-yellow-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-yellow',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-yellow/40',
  },
  coral: {
    dashEdge: 'outline-category-coral/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-coral',
    onFace: 'aria-pressed:not-disabled:bg-category-coral-face',
    onInk: 'aria-pressed:not-disabled:text-category-coral-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-coral',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-coral/40',
  },
  blue: {
    dashEdge: 'outline-category-blue/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-blue',
    onFace: 'aria-pressed:not-disabled:bg-category-blue-face',
    onInk: 'aria-pressed:not-disabled:text-category-blue-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-blue',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-blue/40',
  },
  purple: {
    dashEdge: 'outline-category-purple/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-purple',
    onFace: 'aria-pressed:not-disabled:bg-category-purple-face',
    onInk: 'aria-pressed:not-disabled:text-category-purple-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-purple',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-purple/40',
  },
  cobalt: {
    dashEdge: 'outline-category-cobalt/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-cobalt',
    onFace: 'aria-pressed:not-disabled:bg-category-cobalt-face',
    onInk: 'aria-pressed:not-disabled:text-category-cobalt-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-cobalt',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-cobalt/40',
  },
  teal: {
    dashEdge: 'outline-category-teal/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-teal',
    onFace: 'aria-pressed:not-disabled:bg-category-teal-face',
    onInk: 'aria-pressed:not-disabled:text-category-teal-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-teal',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-teal/40',
  },
  orange: {
    dashEdge: 'outline-category-orange/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-orange',
    onFace: 'aria-pressed:not-disabled:bg-category-orange-face',
    onInk: 'aria-pressed:not-disabled:text-category-orange-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-orange',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-orange/40',
  },
  pink: {
    dashEdge: 'outline-category-pink/40',
    dashOn: 'aria-pressed:not-disabled:outline-category-pink',
    onFace: 'aria-pressed:not-disabled:bg-category-pink-face',
    onInk: 'aria-pressed:not-disabled:text-category-pink-ink',
    onRing: 'aria-pressed:not-disabled:inset-ring-category-pink',
    onEdge:
      'aria-pressed:not-disabled:inset-ring aria-pressed:not-disabled:inset-ring-category-pink/40',
  },
};

/** The on ring of an outline category chip is 1.5px, like the hued outline on (the same width, in the mark). */
const OUTLINE_ON_WIDTH = 'aria-pressed:not-disabled:inset-ring-[1.5px]';

/**
 * The classes of a category chip (tone category, a hued kind or group; block is neutral and takes the neutral classes). The
 * five common emphases take categoryTagClass. The rest keeps the hue in every state: the on state takes the wash, the mark
 * ring or the mark dashes, and never the ink inversion (surface takes the wash and hue ink in place of the inverted ink).
 * Disabled drops the hue to the chip's own disabled colours (the base variant rules and the rules below).
 */
export function chipCategoryClass(variant: ChipCategoryVariant, key: CategoryHue): string {
  const h = HUE_CLASSES[key];
  switch (variant) {
    case 'solid':
      return categoryTagClass('solid', key);
    case 'subtle':
      return categoryTagClass('subtle', key);
    case 'soft':
      return `${categoryTagClass('soft', key)} ${h.onEdge}`;
    case 'ghost':
      return `${categoryTagClass('ghost', key)} ${h.onFace}`;
    case 'outline':
      // The category edge is an inset ring, so the neutral shadow-edge is cleared, and the focus and disabled edges are
      // restated: the focus ring keeps the ring, and the disabled edge is the neutral border-subtle.
      return `${categoryTagClass('outline', key)} shadow-none focus-visible:shadow-focus disabled:shadow-none disabled:inset-ring-border-subtle ${h.onFace} ${OUTLINE_ON_WIDTH} ${h.onRing}`;
    case 'dashed':
      return `${categoryInkClass[key]} ${h.dashEdge} ${h.onFace} ${h.dashOn}`;
    case 'surface':
      // Only the text takes the hue at rest; on, the wash and hue ink override the inverted ink of the surface compound.
      return `${categoryInkClass[key]} ${h.onFace} ${h.onInk}`;
    default:
      // A value outside the variant type draws no hue class.
      return '';
  }
}
