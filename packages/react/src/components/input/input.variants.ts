import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type Size2 } from '../../lib/common-props.ts';

/** Field sizes (height 32 · 36 · 40 · 44). The field family has no xl. */
export type FieldSize = Exclude<Size2, 'xl'>;

// Focus never changes the fill and never draws the grey focus-field hairline (owner 2026-11-27, light mode): the field keeps
// its resting face and edge and adds the focus ring (--cs-focus), as Textarea does. outline and solid draw the ring with their
// own edge (per tone, below). soft, subtle, ghost and sunken add shadow-focus, which composes with the subtle inset-ring.
const softFocus = 'focus-within:shadow-focus';

// One focus ring (P9): the container shows the ring; the inner input draws nothing. No black edge.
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
        // outline's focus ring is in compoundVariants (per tone, with the tone's edge).
        outline: [
          'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
          // A read-only field keeps its inset face and edge and adds the ring on focus; the text stays secondary.
          'data-[readonly]:not-data-[disabled]:bg-bg-sunken data-[readonly]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[readonly]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle),var(--cs-focus)]',
        ],
        // solid: the raised face (surface-raised) with the outline's edge; its focus ring is in compoundVariants.
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        subtle: '',
        soft: `bg-surface-muted ${softFocus}`,
        // ghost: no face and no edge until hover; focus adds the ring.
        ghost: 'bg-transparent hover:bg-fill-hover focus-within:shadow-focus',
        // sunken: the well keeps its fill on focus; focus adds the ring.
        sunken: 'bg-bg-sunken hover:bg-fill-hover focus-within:shadow-focus',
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
      // Focus keeps the tone's edge and adds the ring (the neutral edge is the base outline's).
      { variant: ['outline', 'solid'], tone: 'neutral', className: 'focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
      { variant: ['outline', 'solid'], tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
      { variant: ['outline', 'solid'], tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
      { variant: ['outline', 'solid'], tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
      { variant: ['outline', 'solid'], tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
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
  variants: { variant: { outline: '', solid: '', subtle: '', soft: '', ghost: '', sunken: 'w-12 text-caption font-medium' } },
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
