import { cva, type VariantProps } from 'class-variance-authority';
import { gap2Class, radius2Class, type Radius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// Foundation 2.0 (FOUNDATION 색, 상태, 정책 1). The checked circle carries the emphasis, and its "on" colour is ink: the
// neutral tone is surface-inverse with text-inverse as the dot. Status tones take only their own colours. Common props,
// set on the group and read by every item:
//   solid   (default) checked = ink (neutral) or the tone solid fill, the dot in the matching on colour; no edge
//   subtle  checked = tone wash (neutral: surface-muted), a 1px tone edge (neutral: border), the dot in the tone text colour
//   soft    checked = tone wash (neutral: surface-muted), a tone edge (neutral: border-strong), the dot in the tone text colour
//   outline checked = surface fill, a 1.5px edge in the tone solid colour (neutral: text ink), the dot in that colour
//   ghost   checked = no fill change, the control edge stays, the dot in the tone solid colour (neutral: text ink)
// The circle stays round. radius and shadow are deprecated and reshape the circle only when set (null keeps round, flat).
// size steps the circle, the dot, the label type and the gaps (md = size-check 18 / dot 8 / text body).
// Hover: an enabled unchecked circle takes a fill-hover overlay on its face under the pointer, on the circle or its label.
// The overlay is a background image on top of the surface, as on Button, so the surface colour stays. focus-visible keeps its ring.
export const radioGroupVariants = cva('flex', {
  variants: {
    orientation: { horizontal: 'flex-row flex-wrap items-center', vertical: 'flex-col' },
    size: { xs: '', sm: '', md: '', lg: '' },
    // Space between items (D8 gap axis). auto keeps the gap of the size and orientation below.
    gap: gap2Class,
  },
  compoundVariants: [
    { gap: 'auto', orientation: 'horizontal', size: 'xs', className: 'gap-8' },
    { gap: 'auto', orientation: 'horizontal', size: 'sm', className: 'gap-10' },
    { gap: 'auto', orientation: 'horizontal', size: 'md', className: 'gap-12' },
    { gap: 'auto', orientation: 'horizontal', size: 'lg', className: 'gap-16' },
    { gap: 'auto', orientation: 'vertical', size: 'xs', className: 'gap-4' },
    { gap: 'auto', orientation: 'vertical', size: 'sm', className: 'gap-6' },
    { gap: 'auto', orientation: 'vertical', size: 'md', className: 'gap-8' },
    { gap: 'auto', orientation: 'vertical', size: 'lg', className: 'gap-10' },
  ],
  defaultVariants: { orientation: 'vertical', size: 'md', gap: 'auto' },
});

export const radioItemVariants = cva(
  [
    'inline-grid shrink-0 place-items-center rounded-full bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] transition-control press',
    'outline-none focus-visible:shadow-focus data-[state=checked]:focus-visible:shadow-focus',
    'data-[state=unchecked]:not-disabled:not-focus-visible:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    'in-[label:hover]:data-[state=unchecked]:not-disabled:not-focus-visible:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    // Disabled is a colour, not opacity: the tone drops out and the dot takes text-disabled.
    'disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] disabled:data-[state=checked]:bg-surface-muted',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // subtle drops the control edge on the checked circle like solid; its tone edge comes from the compound rows below.
      variant: { solid: 'data-[state=checked]:shadow-none', subtle: 'data-[state=checked]:shadow-none', soft: '', outline: '', ghost: '' },
      radius: radius2Class,
      // none adds no elevation and keeps the control edge (an edge, not an elevation).
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      size: { xs: 'size-14', sm: 'size-16', md: 'size-check', lg: 'size-20' },
    },
    compoundVariants: [
      { variant: 'solid', tone: 'neutral', className: 'text-text-inverse data-[state=checked]:bg-surface-inverse' },
      { variant: 'solid', tone: 'success', className: 'text-success-on data-[state=checked]:bg-success-solid' },
      { variant: 'solid', tone: 'warning', className: 'text-warning-on data-[state=checked]:bg-warning-solid' },
      { variant: 'solid', tone: 'danger', className: 'text-danger-on data-[state=checked]:bg-danger-solid' },
      { variant: 'solid', tone: 'info', className: 'text-info-on data-[state=checked]:bg-info-solid' },
      { variant: 'soft', tone: 'neutral', className: 'text-text data-[state=checked]:bg-surface-muted data-[state=checked]:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]' },
      { variant: 'soft', tone: 'success', className: 'text-success-text data-[state=checked]:bg-success-wash data-[state=checked]:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'soft', tone: 'warning', className: 'text-warning-text data-[state=checked]:bg-warning-wash data-[state=checked]:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'soft', tone: 'danger', className: 'text-danger-text data-[state=checked]:bg-danger-wash data-[state=checked]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'soft', tone: 'info', className: 'text-info-text data-[state=checked]:bg-info-wash data-[state=checked]:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      // subtle: the soft face with a 1px tone edge on the checked circle only (inset-ring, gated like the face). Disabled drops the edge.
      { variant: 'subtle', tone: 'neutral', className: 'text-text data-[state=checked]:bg-surface-muted data-[state=checked]:inset-ring data-[state=checked]:inset-ring-border disabled:data-[state=checked]:inset-ring-0' },
      { variant: 'subtle', tone: 'success', className: 'text-success-text data-[state=checked]:bg-success-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-success-edge disabled:data-[state=checked]:inset-ring-0' },
      { variant: 'subtle', tone: 'warning', className: 'text-warning-text data-[state=checked]:bg-warning-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-warning-edge disabled:data-[state=checked]:inset-ring-0' },
      { variant: 'subtle', tone: 'danger', className: 'text-danger-text data-[state=checked]:bg-danger-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-danger-edge disabled:data-[state=checked]:inset-ring-0' },
      { variant: 'subtle', tone: 'info', className: 'text-info-text data-[state=checked]:bg-info-wash data-[state=checked]:inset-ring data-[state=checked]:inset-ring-info-edge disabled:data-[state=checked]:inset-ring-0' },
      { variant: 'outline', tone: 'neutral', className: 'text-text data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-text)]' },
      { variant: 'outline', tone: 'success', className: 'text-success-solid data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-success-solid)]' },
      { variant: 'outline', tone: 'warning', className: 'text-warning-solid data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-warning-solid)]' },
      { variant: 'outline', tone: 'danger', className: 'text-danger-solid data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-danger-solid)]' },
      { variant: 'outline', tone: 'info', className: 'text-info-solid data-[state=checked]:shadow-[inset_0_0_0_1.5px_var(--cs-color-info-solid)]' },
      { variant: 'ghost', tone: 'neutral', className: 'text-text' },
      { variant: 'ghost', tone: 'success', className: 'text-success-solid' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-solid' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-solid' },
      { variant: 'ghost', tone: 'info', className: 'text-info-solid' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'solid', radius: 'full', shadow: 'none', size: 'md' },
  },
);

export const radioIndicatorVariants = cva('animate-pop rounded-full bg-current', {
  variants: { size: { xs: 'size-6', sm: 'size-6', md: 'size-8', lg: 'size-10' } },
  defaultVariants: { size: 'md' },
});

// The label text dims with a disabled item (text-disabled), like the dot.
export const radioLabelVariants = cva('inline-flex text-text has-disabled:text-text-disabled', {
  variants: {
    size: { xs: 'gap-6 text-caption', sm: 'gap-8 text-body', md: 'gap-10 text-body', lg: 'gap-12 text-body font-medium' },
    // With a description the label may wrap: the circle sits level with the first line instead of the block centre.
    multiline: { true: 'items-start [&>[data-slot=radio-group-item]]:mt-px', false: 'items-center' },
  },
  defaultVariants: { size: 'md', multiline: false },
});

/** The name of an item with a description: the chosen one takes weight (with the dot, DP-44). */
export const radioNameVariants = cva('', {
  variants: { checked: { true: 'font-medium', false: '' } },
  defaultVariants: { checked: false },
});

export type RadioItemVariantProps = VariantProps<typeof radioItemVariants>;

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva calls, so the cva only sees 2.0 keys. A 1.0 name that
// is also a 2.0 name (sm, md, lg, xl for radius) is read as the 2.0 value.

/** accent and agent have no 2.0 name: they read as ink (neutral). */
export type LegacyTone = 'accent' | 'agent';
/** 1.0 radius names that have no 2.0 name, mapped to the nearest 2.0 radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
/** 1.0 elevations, mapped to the 2.0 height shadows (1→sm, 2–3→md, 4–5→lg). */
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

export function toRadius2(radius: Radius2 | LegacyRadius | undefined): Radius2 | undefined {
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
