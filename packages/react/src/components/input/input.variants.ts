import { cva } from 'class-variance-authority';
import { cn } from '../../lib/cn.ts';
import { radius2Class, shadow2Class, subtleEdgeClass, type Radius, type Radius2, type Shadow, type Shadow2, type Size2, type Tone2 } from '../../lib/common-props.ts';

/** Field sizes (height 32 · 36 · 40 · 44). The field family has no xl. */
export type FieldSize = Exclude<Size2, 'xl'>;

/** @deprecated 1.0 value, removed in phase 5: accent and agent read as neutral. */
export type LegacyTone = 'accent' | 'agent';

/** @deprecated 1.0 value, removed in phase 5: solid reads as outline, ghost as soft. */
export type LegacyFieldVariant = 'solid' | 'ghost';

/** Maps a tone to a 2.0 tone. The 1.0 accent and agent tones read as neutral. */
export function fieldTone(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  return tone === 'accent' || tone === 'agent' ? 'neutral' : tone;
}

/** Maps a variant to a 2.0 variant. The 1.0 solid reads as outline and ghost as soft. */
export function fieldVariant<V extends string>(variant: V | LegacyFieldVariant | undefined): V | 'outline' | 'soft' | undefined {
  if (variant === 'solid') return 'outline';
  if (variant === 'ghost') return 'soft';
  return variant;
}

// The 1.0 radius and shadow props (removed in phase 5) map to the nearest 2.0 class. The radius map keeps the look of
// the 1.0 class (xl was the own radius, rounded-md, so it maps to md). The shadow map follows the lead's table
// (1 → sm, 2 and 3 → md, 4 and 5 → lg), so a legacy elevation shifts a step. Unset keeps the component's own radius and no elevation.
const legacyRadius: Record<Radius, Radius2> = {
  none: 'none', '2xs': 'xs', xs: 'xs', sm: 'sm', md: 'sm', lg: 'md', xl: 'md', '2xl': 'md', '3xl': 'lg', '4xl': 'xl', full: 'full',
};
const legacyShadow: Record<Shadow, Shadow2 | undefined> = { none: undefined, '1': 'sm', '2': 'md', '3': 'md', '4': 'lg', '5': 'lg' };

/** Classes for the deprecated radius and shadow props of a field container; undefined keeps the component's own. */
export function legacyFrameClass(radius: Radius | undefined, shadow: Shadow | undefined): string {
  const elevation = shadow === undefined ? undefined : legacyShadow[shadow];
  return cn(radius !== undefined && radius2Class[legacyRadius[radius]], elevation !== undefined && shadow2Class[elevation]);
}

// The soft face: focus lifts its fill to surface-raised and draws the focus-field ring. soft and subtle both use it;
// subtle adds the edge of its tone (subtleEdgeClass).
const softFocus = 'focus-within:bg-surface-raised hover:focus-within:bg-surface-raised focus-within:shadow-focus-field';

// One focus edge (P9): the container shows the focus-field hairline; the inner input draws nothing.
// Focus is a fill change (policy 5): an outline field turns bg-sunken, a soft field turns surface-raised, a sunken field
// turns surface, so the change reads either way. Focus wins over hover. No black edge.
// Invalid is the danger edge; invalid + focus keeps it and adds the focus ring (both visible).
// Disabled is a colour (disabled fill, text and edge), not opacity. The invalid and readonly looks apply only while the
// field is enabled, so a disabled field drops its tone.
// The variant is the field emphasis and the tone its colour family: outline is the default field; sunken is the inspector
// well (32px whatever the size); the tone colours the edge (outline) or the fill (soft, sunken). subtle is soft with a tone edge.
export const inputVariants = cva(
  [
    'flex min-w-0 cursor-text items-center gap-8 text-text-tertiary transition-control',
    // The subtle edge (inset-ring) paints above these shadows, so invalid and disabled clear it.
    'data-[invalid]:inset-ring-0 data-[disabled]:inset-ring-0',
    'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        outline: [
          'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
          'focus-within:bg-bg-sunken focus-within:shadow-[var(--cs-focus-field)] hover:focus-within:shadow-[var(--cs-focus-field)]',
          'data-[readonly]:not-data-[disabled]:bg-bg-sunken data-[readonly]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[readonly]:focus-within:shadow-[var(--cs-focus-field)]',
          // A read-only field still shows focus: its grey inset fill turns surface (the soft rule), the text stays secondary.
          'data-[readonly]:not-data-[disabled]:focus-within:bg-surface',
        ],
        subtle: '',
        soft: `bg-surface-muted ${softFocus}`,
        sunken: 'bg-bg-sunken hover:bg-fill-hover focus-within:bg-surface hover:focus-within:bg-surface focus-within:shadow-focus-field',
      },
      size: {
        xs: 'h-field-xs rounded-md px-10 text-small font-medium',
        sm: 'h-field-sm rounded-md px-10 text-body',
        md: 'h-field-md rounded-md px-12 text-body',
        lg: 'h-field-lg rounded-md px-14 text-prose',
      },
      // Add-on mode: the prefix and suffix become full-height segments, so the box drops its own padding and gap,
      // stretches its items and clips the add-ons to its radius (the compound at the end wins).
      addons: { true: '', false: '' },
    },
    compoundVariants: [
      { variant: 'sunken', size: 'sm', className: 'h-control-lg rounded-md px-10' },
      { variant: 'sunken', size: 'md', className: 'h-control-lg rounded-md px-10' },
      { variant: 'sunken', size: 'lg', className: 'h-control-lg rounded-md px-10' },
      // outline × tone: the tone colours the edge. Border-strong and edge are one token in 2.0, so hover does not step.
      { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      // soft × tone: the tone colours the fill (its wash)
      { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
      // subtle × tone: the soft face of the tone plus its 1px edge (neutral: border). Hover and focus are soft's.
      { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted ${softFocus} ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash ${softFocus} ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${softFocus} ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${softFocus} ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash ${softFocus} ${subtleEdgeClass.info}` },
      // sunken × tone: the wash, which is also its hover (no hover step)
      { variant: 'sunken', tone: 'success', className: 'bg-success-wash hover:bg-success-wash' },
      { variant: 'sunken', tone: 'warning', className: 'bg-warning-wash hover:bg-warning-wash' },
      { variant: 'sunken', tone: 'danger', className: 'bg-danger-wash hover:bg-danger-wash' },
      { variant: 'sunken', tone: 'info', className: 'bg-info-wash hover:bg-info-wash' },
      // addons (last, so it wins over the size and sunken padding)
      { addons: true, className: 'items-stretch gap-0 overflow-hidden px-0' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'outline', size: 'md', addons: false },
  },
);

// Icons size to 16 unless the icon sets its own size (:where keeps this default weaker than any class on the svg).
export const inputPrefixVariants = cva('inline-flex shrink-0 items-center text-text-tertiary in-data-[disabled]:text-text-disabled [:where(&)_svg]:size-icon-md', {
  variants: { variant: { outline: '', subtle: '', soft: '', sunken: 'w-12 text-caption font-medium' } },
  defaultVariants: { variant: 'outline' },
});
// An IconButton in the suffix sits 6px closer to the edge so its hit area balances the padding.
export const inputSuffixClass = 'inline-flex shrink-0 items-center gap-8 text-body text-text-tertiary in-data-[disabled]:text-text-disabled [:where(&)_svg]:size-icon-md [&_[data-slot=icon-button]]:-me-6';

// Add-ons (addons) share the field fill (no fill of their own: the scheme is part of the value, not a button), tertiary
// text, set off by a subtle divider. In a disabled field the text and divider take the disabled axis.
export const inputAddonVariants = cva(
  'flex shrink-0 items-center whitespace-nowrap border-border-subtle bg-transparent px-12 text-text-tertiary in-data-[disabled]:border-border-subtle in-data-[disabled]:text-text-disabled',
  {
    variants: {
      side: { start: 'border-e', end: 'border-s' },
      size: { xs: 'px-10 text-small font-medium', sm: 'text-body', md: 'text-body', lg: 'text-body' },
    },
    defaultVariants: { side: 'start', size: 'md' },
  },
);
