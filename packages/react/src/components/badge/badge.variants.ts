import { cva } from 'class-variance-authority';
import {
  radiusClass,
  subtleEdgeClass,
  type Variant,
  type Radius,
  type Tone,
} from '../../lib/common-props.ts';
import type { CategoryHue } from '../../lib/category.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

type BadgeVariantAxes = {
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'category';
  variant?: Variant;
  radius?: Radius;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  lead?: boolean;
};

// Badge (2.0). tone is the colour family, variant the emphasis. Neutral is ink: its solid is surface-inverse with
// text-inverse, its soft is fill-pressed with text-secondary. A status tone takes its own wash (soft), solid, edge
// (outline) and text. Colour is set per tone and variant in compounds, so no two colour classes meet on one element.
// tone category has no compounds of its own: Badge adds the category classes (categoryTagClass, or the token slots of
// badgeCategoryTokenClass) after these, so the neutral and status compounds never apply to a category badge.
// radius: full (pill) by default; xs is the square tag. size is the tag scale shared with Chip: height 20 / 24 / 28 / 32,
// text caption / small / body / body, padding 6 / 8 / 10 / 12, icon 12 / 12 / 14 / 16. Default xs (a badge sits beside text).
// lead adds its padding in compounds, so ps/pe never stack with px.
export const badgeVariants: VariantFn<BadgeVariantAxes> = cva(
  'inline-flex shrink-0 items-center gap-4 whitespace-nowrap font-ui font-medium',
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '', category: '' },
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      radius: radiusClass,
      size: {
        xs: 'h-control-xs text-caption',
        sm: 'h-control-sm text-small',
        md: 'h-control-md gap-6 text-body',
        lg: 'h-control-lg gap-6 text-body',
      },
      lead: { false: '', true: 'gap-6 ps-4 pe-8' },
    },
    compoundVariants: [
      { lead: false, size: 'xs', className: 'px-6' },
      { lead: false, size: 'sm', className: 'px-8' },
      { lead: false, size: 'md', className: 'px-10' },
      { lead: false, size: 'lg', className: 'px-12' },
      { tone: 'neutral', variant: 'soft', className: 'bg-fill-pressed text-text-secondary' },
      { tone: 'success', variant: 'soft', className: 'bg-success-wash text-success-text' },
      { tone: 'warning', variant: 'soft', className: 'bg-warning-wash text-warning-text' },
      { tone: 'danger', variant: 'soft', className: 'bg-danger-wash text-danger-text' },
      { tone: 'info', variant: 'soft', className: 'bg-info-wash text-info-text' },
      // subtle = the soft face plus a 1px inside edge in the tone (neutral = border)
      {
        tone: 'neutral',
        variant: 'subtle',
        className: `bg-fill-pressed text-text-secondary ${subtleEdgeClass.neutral}`,
      },
      {
        tone: 'success',
        variant: 'subtle',
        className: `bg-success-wash text-success-text ${subtleEdgeClass.success}`,
      },
      {
        tone: 'warning',
        variant: 'subtle',
        className: `bg-warning-wash text-warning-text ${subtleEdgeClass.warning}`,
      },
      {
        tone: 'danger',
        variant: 'subtle',
        className: `bg-danger-wash text-danger-text ${subtleEdgeClass.danger}`,
      },
      {
        tone: 'info',
        variant: 'subtle',
        className: `bg-info-wash text-info-text ${subtleEdgeClass.info}`,
      },
      { tone: 'neutral', variant: 'solid', className: 'bg-surface-inverse text-text-inverse' },
      { tone: 'success', variant: 'solid', className: 'bg-success-solid text-success-on' },
      { tone: 'warning', variant: 'solid', className: 'bg-warning-solid text-warning-on' },
      { tone: 'danger', variant: 'solid', className: 'bg-danger-solid text-danger-on' },
      { tone: 'info', variant: 'solid', className: 'bg-info-solid text-info-on' },
      {
        tone: 'neutral',
        variant: 'outline',
        className:
          'bg-transparent text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
      },
      {
        tone: 'success',
        variant: 'outline',
        className:
          'bg-transparent text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]',
      },
      {
        tone: 'warning',
        variant: 'outline',
        className:
          'bg-transparent text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
      },
      {
        tone: 'danger',
        variant: 'outline',
        className:
          'bg-transparent text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
      },
      {
        tone: 'info',
        variant: 'outline',
        className:
          'bg-transparent text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]',
      },
      { tone: 'neutral', variant: 'ghost', className: 'bg-transparent text-text-secondary' },
      { tone: 'success', variant: 'ghost', className: 'bg-transparent text-success-text' },
      { tone: 'warning', variant: 'ghost', className: 'bg-transparent text-warning-text' },
      { tone: 'danger', variant: 'ghost', className: 'bg-transparent text-danger-text' },
      { tone: 'info', variant: 'ghost', className: 'bg-transparent text-info-text' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'soft', radius: 'full', size: 'xs', lead: false },
  },
);

type BadgeIconVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg'; token?: boolean };

/** Leading icon: 12px (14px at lg). In the token form it is the token kind icon: 12px at every size, text.tertiary. */
export const badgeIconVariants: VariantFn<BadgeIconVariantAxes> = cva(
  'inline-flex shrink-0 items-center justify-center [&_svg]:size-full',
  {
    variants: {
      size: { xs: 'size-icon-xs', sm: 'size-icon-xs', md: 'size-icon-sm', lg: 'size-icon-md' },
      token: { false: '', true: 'text-text-tertiary' },
    },
    compoundVariants: [{ token: true, size: ['md', 'lg'], className: 'size-icon-xs' }],
    defaultVariants: { size: 'xs', token: false },
  },
);

// The token form's soft already draws its tone edge, so subtle is the same face.
const MONO_SOFT = 'bg-(--tone-fill) text-text shadow-[inset_0_0_0_1px_var(--chip-edge)]';

type BadgeTokenVariantAxes = {
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'category';
  variant?: Variant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  radius?: Radius;
};

/**
 * The token name form (the token prop): names a design token. The root is the token name in the UI font, with the sm corner
 * (Badge passes it unless a radius is given), 4px start / 8px end padding at md. tone sets the --tone-* slots: neutral is
 * the sunken well with the border edge; each status tone takes its wash and its edge (neutral solid = ink).
 * variant: soft = fill + edge (default); subtle = the same as soft (the edge is already drawn); outline = edge only; solid = tone solid with on text; ghost = text only.
 */
export const badgeTokenVariants: VariantFn<BadgeTokenVariantAxes> = cva(
  'inline-flex shrink-0 items-center gap-6 whitespace-nowrap',
  {
    variants: {
      tone: {
        neutral:
          '[--tone-fill:var(--cs-color-bg-sunken)] [--chip-edge:var(--cs-color-border)] [--tone-solid:var(--cs-color-surface-inverse)] [--tone-on:var(--cs-color-text-inverse)]',
        success:
          '[--tone-fill:var(--cs-color-success-wash)] [--chip-edge:var(--cs-color-success-edge)] [--tone-solid:var(--cs-color-success-solid)] [--tone-on:var(--cs-color-success-on)]',
        warning:
          '[--tone-fill:var(--cs-color-warning-wash)] [--chip-edge:var(--cs-color-warning-edge)] [--tone-solid:var(--cs-color-warning-solid)] [--tone-on:var(--cs-color-warning-on)]',
        danger:
          '[--tone-fill:var(--cs-color-danger-wash)] [--chip-edge:var(--cs-color-danger-edge)] [--tone-solid:var(--cs-color-danger-solid)] [--tone-on:var(--cs-color-danger-on)]',
        info: '[--tone-fill:var(--cs-color-info-wash)] [--chip-edge:var(--cs-color-info-edge)] [--tone-solid:var(--cs-color-info-solid)] [--tone-on:var(--cs-color-info-on)]',
        category: '',
      },
      variant: {
        subtle: MONO_SOFT,
        soft: MONO_SOFT,
        outline: 'bg-transparent text-text shadow-[inset_0_0_0_1px_var(--chip-edge)]',
        solid: 'bg-(--tone-solid) text-(--tone-on)',
        ghost: 'bg-transparent text-text',
      },
      size: {
        xs: 'h-control-xs gap-4 pl-2 pr-6 text-code-sm',
        sm: 'h-control-sm pl-4 pr-8 text-code-sm',
        md: 'h-control-md pl-4 pr-10 text-code-sm',
        lg: 'h-control-lg pl-6 pr-12 text-code',
      },
      radius: radiusClass,
    },
    defaultVariants: { tone: 'neutral', variant: 'soft', radius: 'sm', size: 'xs' },
  },
);

/**
 * The --tone-* slots of a category hue for the token form: the hue's face, its mark at 40% as the edge, the mark as the solid,
 * and the ink on the solid. Badge adds the class beside the token variant, which reads the slots (no colour class of its own).
 */
export const badgeCategoryTokenClass: Record<CategoryHue, string> = {
  green:
    '[--tone-fill:var(--cs-color-category-green-face)] [--chip-edge:var(--cs-color-category-green-edge)] [--tone-solid:var(--cs-color-category-green)] [--tone-on:var(--cs-color-category-green-ink)]',
  yellow:
    '[--tone-fill:var(--cs-color-category-yellow-face)] [--chip-edge:var(--cs-color-category-yellow-edge)] [--tone-solid:var(--cs-color-category-yellow)] [--tone-on:var(--cs-color-category-yellow-ink)]',
  coral:
    '[--tone-fill:var(--cs-color-category-coral-face)] [--chip-edge:var(--cs-color-category-coral-edge)] [--tone-solid:var(--cs-color-category-coral)] [--tone-on:var(--cs-color-category-coral-ink)]',
  blue: '[--tone-fill:var(--cs-color-category-blue-face)] [--chip-edge:var(--cs-color-category-blue-edge)] [--tone-solid:var(--cs-color-category-blue)] [--tone-on:var(--cs-color-category-blue-ink)]',
  purple:
    '[--tone-fill:var(--cs-color-category-purple-face)] [--chip-edge:var(--cs-color-category-purple-edge)] [--tone-solid:var(--cs-color-category-purple)] [--tone-on:var(--cs-color-category-purple-ink)]',
  cobalt:
    '[--tone-fill:var(--cs-color-category-cobalt-face)] [--chip-edge:var(--cs-color-category-cobalt-edge)] [--tone-solid:var(--cs-color-category-cobalt)] [--tone-on:var(--cs-color-category-cobalt-ink)]',
  teal: '[--tone-fill:var(--cs-color-category-teal-face)] [--chip-edge:var(--cs-color-category-teal-edge)] [--tone-solid:var(--cs-color-category-teal)] [--tone-on:var(--cs-color-category-teal-ink)]',
  orange:
    '[--tone-fill:var(--cs-color-category-orange-face)] [--chip-edge:var(--cs-color-category-orange-edge)] [--tone-solid:var(--cs-color-category-orange)] [--tone-on:var(--cs-color-category-orange-ink)]',
  pink: '[--tone-fill:var(--cs-color-category-pink-face)] [--chip-edge:var(--cs-color-category-pink-edge)] [--tone-solid:var(--cs-color-category-pink)] [--tone-on:var(--cs-color-category-pink-ink)]',
};

type BadgeSwatchVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The colour swatch: 12 / 14 / 16 / 20px, xs radius. The ring is border (not a swatch edge): white and paper swatches vanished on the sunken well. The fill is --swatch, set by Badge. */
export const badgeSwatchVariants: VariantFn<BadgeSwatchVariantAxes> = cva(
  'inline-flex shrink-0 overflow-hidden rounded-xs bg-(--swatch) shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
  {
    variants: {
      size: { xs: 'size-icon-xs', sm: 'size-icon-sm', md: 'size-icon-md', lg: 'size-icon-lg' },
    },
    defaultVariants: { size: 'xs' },
  },
);

/** The token label truncates from the front (rtl box, ellipsis at the start), capped at size-graph-node-w (150px). */
export const badgeTokenLabelClass =
  'min-w-0 max-w-(--cs-size-graph-node-w) overflow-hidden text-ellipsis whitespace-nowrap [direction:rtl]';

type BadgeLeadVariantAxes = {
  tone?: Tone;
  on?: 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost';
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/**
 * The lead badge: the tone's solid with its on colour, no edge, so the grade reads as a badge and not
 * as part of the label. On a solid badge it turns the other way (wash, tone text) so it still stands out. Neutral uses ink.
 * 14 / 16 / 20 / 24px tall: the badge height minus 6 (xs) or 8.
 */
export const badgeLeadVariants: VariantFn<BadgeLeadVariantAxes> = cva(
  'inline-flex items-center rounded-xs px-4 text-caption font-semibold',
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      on: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
      size: { xs: 'h-14', sm: 'h-icon-md', md: 'h-icon-lg', lg: 'h-icon-xl' },
    },
    compoundVariants: [
      {
        on: ['subtle', 'soft', 'outline', 'ghost'],
        tone: 'neutral',
        className: 'bg-surface-inverse text-text-inverse',
      },
      {
        on: ['subtle', 'soft', 'outline', 'ghost'],
        tone: 'success',
        className: 'bg-success-solid text-success-on',
      },
      {
        on: ['subtle', 'soft', 'outline', 'ghost'],
        tone: 'warning',
        className: 'bg-warning-solid text-warning-on',
      },
      {
        on: ['subtle', 'soft', 'outline', 'ghost'],
        tone: 'danger',
        className: 'bg-danger-solid text-danger-on',
      },
      {
        on: ['subtle', 'soft', 'outline', 'ghost'],
        tone: 'info',
        className: 'bg-info-solid text-info-on',
      },
      { on: 'solid', tone: 'neutral', className: 'bg-fill-pressed text-text-secondary' },
      { on: 'solid', tone: 'success', className: 'bg-success-wash text-success-text' },
      { on: 'solid', tone: 'warning', className: 'bg-warning-wash text-warning-text' },
      { on: 'solid', tone: 'danger', className: 'bg-danger-wash text-danger-text' },
      { on: 'solid', tone: 'info', className: 'bg-info-wash text-info-text' },
    ],
    defaultVariants: { tone: 'neutral', on: 'soft', size: 'xs' },
  },
);
