import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// The soft fill, shared by soft and subtle. subtle adds a 1px border edge (subtleEdgeClass).
const softFace = 'bg-surface-muted';

// The field family faces of the Input (input.variants.ts): outline is the default field, soft the filled one.
// Focus never changes the fill and never draws a grey edge (owner 2026-11-27, light mode): the face stays and the focus ring
// (--cs-focus, the same ring buttons and Select show) is added around it, keeping the resting edge. The native textarea draws
// nothing. Invalid, readonly and disabled apply only where the field is enabled, so a disabled field drops them.
export const textareaVariants = cva(
  [
    'grid min-w-0 cursor-text rounded-md transition-control',
    // The subtle edge (inset-ring) paints above these shadows, so invalid and disabled clear it.
    'data-[invalid]:inset-ring-0 data-[disabled]:inset-ring-0',
    'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    // Forced colours (Windows high contrast): the browser drops the box-shadow edges, so the field draws a system border and
    // a system focus outline.
    'forced-colors:border forced-colors:border-[CanvasText] forced-colors:focus-within:outline-2 forced-colors:focus-within:outline-offset-1 forced-colors:focus-within:outline-[Highlight] forced-colors:focus-within:outline-solid',
  ],
  {
    variants: {
      variant: {
        outline: [
          'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] hover:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
          'data-[readonly]:not-data-[disabled]:bg-bg-sunken data-[readonly]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[readonly]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle),var(--cs-focus)]',
        ],
        // solid: the raised face (surface-raised) with the outline's edge and focus.
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] hover:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
        subtle: `${softFace} focus-within:shadow-focus ${subtleEdgeClass.neutral}`,
        soft: `${softFace} focus-within:shadow-focus`,
        // ghost: no face and no edge until hover; focus adds the ring.
        ghost: 'bg-transparent hover:bg-fill-hover focus-within:shadow-focus',
      },
      // sm and xs: the specimen's inspector field is a textarea with the browser's 2px default padding; the 2px frame reproduces it.
      size: { xs: 'p-2', sm: 'p-2', md: '', lg: '' },
    },
    defaultVariants: { variant: 'outline', size: 'md' },
  },
);

export const textareaControlVariants = cva(
  'block w-full min-w-0 border-0 bg-transparent text-text outline-none placeholder:text-text-tertiary in-data-[readonly]:not-disabled:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
  {
    variants: {
      size: {
        xs: 'resize-none px-8 py-6 text-small font-medium',
        sm: 'resize-none px-10 py-8 text-body',
        md: 'min-h-textarea-min resize-y px-12 py-10 text-body',
        lg: 'min-h-textarea-min resize-y px-16 py-12 text-body font-medium',
      },
    },
    defaultVariants: { size: 'md' },
  },
);
export type TextareaVariantProps = VariantProps<typeof textareaVariants>;
