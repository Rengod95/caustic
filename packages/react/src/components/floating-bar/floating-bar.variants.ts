import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, shadow2Class, subtleEdgeClass, type BlockRadius2, type Shadow2, type Size2, type Tone2 } from '../../lib/common-props.ts';

// The toolbar is one opaque capsule (FOUNDATION 깊이: no glass, no translucent fill). Each variant value is one class set,
// so no two classes set the same property. A status tone takes the edge or wash of the value; neutral is the plain capsule.
//   solid   (default) raised fill (surface-raised) with the height shadow; a status tone adds a 1px status edge (popover).
//   subtle  soft face (surface-muted) with a 1px inside edge (border, or the status edge); the face needs a boundary.
//   soft    soft face (surface-muted, or the status wash).
//   outline raised fill with a 1px edge (border, or the status edge).
//   ghost   transparent, no shadow (the items float on the canvas). A ghost has no surface, so tone has no effect.
// Popover and menu draw a ghost panel raised; a toolbar ghost stays open on purpose, so its items float on the canvas.

/** @deprecated 1.0 values, removed in phase 5. accent and agent have no 2.0 colour and read as neutral. */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 values, removed in phase 5. toolbar was the 14px capsule corner (md); 2xs, 2xl, 3xl, 4xl and full map to the nearest 2.0 radius. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full' | 'toolbar';
/** @deprecated 1.0 values, removed in phase 5. 1 to sm, 2 and 3 to md, 4 and 5 to lg. An unset shadow is md (4 read as md at size md). */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';

/** The bar sizes: 2.0 sizes without xl. */
export type FloatingBarSize = Exclude<Size2, 'xl'>;

/** Maps a 1.0 tone to the nearest 2.0 tone. */
export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

/** Maps a 1.0 radius to the nearest 2.0 block radius (toolbar is md; full has no block form, so it reads as xl). */
export function toRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case 'toolbar':
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

/** Maps a 1.0 elevation to the nearest 2.0 height shadow. */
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

// The capsule face and the focus gap that matches it (the item focus ring is drawn on the face).
const raised = 'bg-surface-raised [--cs-color-focus-offset:var(--color-surface-raised)]';
const face = 'bg-surface-muted [--cs-color-focus-offset:var(--color-surface-muted)]';

// Common props: size, tone, variant, radius, shadow, orientation. The elevation is one class from the shadow axis.
export const floatingBarVariants = cva(
  'animate-enter enter-scale inline-flex items-center gap-2',
  {
    variants: {
      size: {
        xs: 'p-2',
        sm: 'p-4',
        md: 'p-4',
        lg: 'p-4',
      },
      orientation: { horizontal: '', vertical: 'flex-col' },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: { solid: raised, subtle: '', soft: '', outline: raised, ghost: 'bg-transparent' },
      radius: radius2Class,
      shadow: shadow2Class,
    },
    compoundVariants: [
      { variant: 'solid', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'solid', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'solid', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'solid', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
      { variant: 'soft', tone: 'neutral', className: face },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash [--cs-color-focus-offset:var(--color-success-wash)]' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash [--cs-color-focus-offset:var(--color-warning-wash)]' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash [--cs-color-focus-offset:var(--color-danger-wash)]' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash [--cs-color-focus-offset:var(--color-info-wash)]' },
      { variant: 'subtle', tone: 'neutral', className: `${face} ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash [--cs-color-focus-offset:var(--color-success-wash)] ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash [--cs-color-focus-offset:var(--color-warning-wash)] ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash [--cs-color-focus-offset:var(--color-danger-wash)] ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash [--cs-color-focus-offset:var(--color-info-wash)] ${subtleEdgeClass.info}` },
      { variant: 'outline', tone: 'neutral', className: 'outline outline-1 -outline-offset-1 outline-border' },
      { variant: 'outline', tone: 'success', className: 'outline outline-1 -outline-offset-1 outline-success-edge' },
      { variant: 'outline', tone: 'warning', className: 'outline outline-1 -outline-offset-1 outline-warning-edge' },
      { variant: 'outline', tone: 'danger', className: 'outline outline-1 -outline-offset-1 outline-danger-edge' },
      { variant: 'outline', tone: 'info', className: 'outline outline-1 -outline-offset-1 outline-info-edge' },
    ],
    defaultVariants: { size: 'lg', orientation: 'horizontal', tone: 'neutral', variant: 'solid', radius: 'md', shadow: 'md' },
  },
);

export const floatingBarGroupVariants = cva('inline-flex items-center gap-2', {
  variants: { orientation: { horizontal: '', vertical: 'flex-col' } },
  defaultVariants: { orientation: 'horizontal' },
});

// The divider role (PROPOSAL E15): the border token, short (16px across the bar) with 8px either side along the bar, so it
// groups the tools without cutting the capsule.
export const floatingBarSeparatorVariants = cva('shrink-0 bg-border', {
  variants: { orientation: { horizontal: 'mx-8 h-16 w-px', vertical: 'my-8 h-px w-16' } },
  defaultVariants: { orientation: 'horizontal' },
});

// Hover and press are overlays (a background image over the item, as on Button), so an item keeps its own fill. A toggled-on
// or current item keeps its own fill and takes no overlay. Disabled is a colour, not opacity.
export const floatingBarItemVariants = cva(
  [
    'group/item relative inline-flex shrink-0 select-none items-center justify-center rounded-toolbar-item font-ui',
    'bg-transparent text-text-secondary transition-control outline-none focus-visible:shadow-focus',
    'not-disabled:not-data-[active=true]:not-data-[pressed=true]:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    'not-disabled:not-data-[active=true]:not-data-[pressed=true]:hover:text-text',
    'not-disabled:not-data-[active=true]:not-data-[pressed=true]:active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
    // The current tool is a location, not a selection (owner 2026-10-27, O4): fill-selected and primary text, no edge.
    'data-[active=true]:not-disabled:bg-fill-selected data-[active=true]:not-disabled:text-text',
    // A toggle that is on inverts to ink, as IconButton pressed.
    'data-[pressed=true]:not-disabled:bg-surface-inverse data-[pressed=true]:not-disabled:text-text-inverse',
    'disabled:pointer-events-none disabled:text-text-disabled',
    'disabled:data-[pressed=true]:bg-surface-muted',
  ],
  {
    variants: {
      size: {
        lg: 'size-toolbar-item press',
        md: 'size-toolbar-item-md press',
        sm: 'size-control-md press-sm',
        xs: 'size-control-sm press-sm',
      },
    },
    defaultVariants: { size: 'lg' },
  },
);

export const floatingBarIconVariants = cva('inline-flex items-center justify-center [&_svg]:size-full', {
  variants: { size: { lg: 'size-icon-md', md: 'size-icon-sm', sm: 'size-icon-sm', xs: 'size-icon-xs' } },
  defaultVariants: { size: 'lg' },
});

// The shortcut hint shows only on demand (owner 2026-10-27, A): hover or keyboard focus on its item. It stays in the aria-label.
export const floatingBarShortcutVariants = cva(
  'pointer-events-none absolute right-3 bottom-2 font-mono text-code-sm transition-control opacity-0 group-hover/item:opacity-100 group-focus-visible/item:opacity-100',
  {
    variants: { disabled: { true: 'text-text-disabled', false: 'text-text-tertiary' } },
    defaultVariants: { disabled: false },
  },
);

export type FloatingBarVariantProps = VariantProps<typeof floatingBarVariants>;

/** The count on an item: a small pill on the top end corner, above the icon, in the ink fill (inverse), with no ring. */
export const floatingBarBadgeVariants = cva(
  'pointer-events-none absolute -top-2 -end-2 inline-flex h-14 min-w-14 items-center justify-center rounded-full bg-surface-inverse px-2 font-ui text-caption font-semibold tabular-nums text-text-inverse',
);
