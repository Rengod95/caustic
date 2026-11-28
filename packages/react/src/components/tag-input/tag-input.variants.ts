import { cva, type VariantProps } from 'class-variance-authority';
import { gap2Class, radius2Class } from '../../lib/common-props.ts';

// The field family: the look of Input, with the tags in a wrapping row.
// variant is the field face. Two custom properties hold its colours: --field-edge (the outline and subtle edge) and
// --field-fill (the subtle and soft face). Invalid overrides --field-edge with the danger edge.
//   outline (default)  surface face and a 1px border edge
//   subtle             the soft face and a 1px inside border edge
//   soft               the soft face (surface-muted), no edge
// Focus keeps the face and its edge and adds the focus ring. Invalid is the danger edge, kept under focus with the focus ring added.
// Disabled is a colour, not opacity: the face, text and edge take the disabled colours, and the invalid edge is dropped.
// The tags are Chips (tag scale, sm) with their remove button.
export const tagInputVariants = cva(
  [
    'flex min-w-0 cursor-text flex-wrap items-center px-8 text-body text-text transition-control',
    '[--field-edge:var(--cs-color-border)] [--field-fill:var(--cs-color-surface-muted)]',
    'data-[invalid]:not-data-[disabled]:[--field-edge:var(--cs-color-danger-edge)]',
    'data-[invalid]:not-data-[disabled]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[disabled]:inset-ring-(color:--cs-color-border-subtle)',
    // Tags in a disabled field drop their colour with it (the chips are inert, not disabled), the remove glyph included.
    'data-[disabled]:[&_[data-slot=chip]]:text-text-disabled data-[disabled]:[&_[data-slot=chip]]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'data-[disabled]:[&_[data-slot=chip-remove]]:text-text-disabled',
  ],
  {
    variants: {
      variant: {
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--field-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--field-edge),var(--cs-focus)]',
        subtle: 'bg-(--field-fill) inset-ring inset-ring-(color:--field-edge) focus-within:shadow-focus',
        soft: 'bg-(--field-fill) focus-within:shadow-focus',
      },
      // The block padding of sm and md is a token (tag-input-pad-*), so the row fits the 36 / 40 field height.
      size: {
        xs: 'min-h-field-xs px-6 py-4 text-small font-medium',
        sm: 'min-h-field-sm py-tag-input-pad-sm',
        md: 'min-h-field-md py-tag-input-pad-md',
        lg: 'min-h-field-lg px-10 py-8 text-body font-medium',
      },
      radius: radius2Class,
      // Space between the tags. auto is the tag gap of 4.
      gap: { ...gap2Class, auto: 'gap-4' },
    },
    defaultVariants: { variant: 'outline', size: 'md', radius: 'md', gap: 'auto' },
  },
);

export type TagInputVariantProps = VariantProps<typeof tagInputVariants>;

/** The field faces of the field family. */
export type TagInputVariant = 'outline' | 'subtle' | 'soft';
