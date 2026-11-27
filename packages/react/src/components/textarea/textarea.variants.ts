import { cva, type VariantProps } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// The soft fill and focus, shared by soft and subtle. subtle adds the edge of its tone (subtleEdgeClass).
const softFace = 'bg-(--tone-fill) focus-within:bg-surface-raised hover:focus-within:bg-surface-raised';

// The field family rules of the Input (input.variants.ts): outline is the default field, soft the filled one. The tone
// colours the edge of outline and the fill of soft through two slots, so one class per variant serves every tone.
// Focus is a fill change (policy 5): an outline field turns bg-sunken, a soft field turns surface-raised. One focus edge
// (focus-field); the native textarea draws nothing. Invalid, readonly and disabled apply only where the field is enabled,
// so a disabled field drops its tone.
export const textareaVariants = cva(
  [
    'grid min-w-0 cursor-text rounded-md transition-control',
    'focus-within:shadow-[var(--cs-focus-field)] hover:focus-within:shadow-[var(--cs-focus-field)]',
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
      // Tone sets the two colour slots: --tone-edge (the outline hairline) and --tone-fill (the soft fill). Neutral is the
      // default ink-free edge; the hover of a neutral edge steps to border-strong, a status edge does not step.
      tone: {
        neutral: '[--tone-edge:var(--cs-color-border)] [--tone-edge-hover:var(--cs-color-border-strong)] [--tone-fill:var(--cs-color-surface-muted)]',
        success: '[--tone-edge:var(--cs-color-success-edge)] [--tone-edge-hover:var(--cs-color-success-edge)] [--tone-fill:var(--cs-color-success-wash)]',
        warning: '[--tone-edge:var(--cs-color-warning-edge)] [--tone-edge-hover:var(--cs-color-warning-edge)] [--tone-fill:var(--cs-color-warning-wash)]',
        danger: '[--tone-edge:var(--cs-color-danger-edge)] [--tone-edge-hover:var(--cs-color-danger-edge)] [--tone-fill:var(--cs-color-danger-wash)]',
        info: '[--tone-edge:var(--cs-color-info-edge)] [--tone-edge-hover:var(--cs-color-info-edge)] [--tone-fill:var(--cs-color-info-wash)]',
      },
      variant: {
        outline: [
          'bg-surface shadow-[inset_0_0_0_1px_var(--tone-edge)] hover:shadow-[inset_0_0_0_1px_var(--tone-edge-hover)] focus-within:bg-bg-sunken',
          'data-[readonly]:not-data-[disabled]:bg-bg-sunken data-[readonly]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[readonly]:focus-within:shadow-[var(--cs-focus-field)]',
          // A read-only field still shows focus: its grey inset fill turns surface (the soft rule), the text stays secondary.
          'data-[readonly]:not-data-[disabled]:focus-within:bg-surface',
        ],
        // solid: the raised face (surface-raised) with the outline's edge and focus.
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--tone-edge)] hover:shadow-[inset_0_0_0_1px_var(--tone-edge-hover)] focus-within:bg-bg-sunken',
        subtle: '',
        soft: softFace,
        // ghost: no face and no edge until hover; focus turns it bg-sunken with the focus-field ring.
        ghost: 'bg-transparent hover:bg-fill-hover focus-within:bg-bg-sunken hover:focus-within:bg-bg-sunken',
        // sunken: the focused look at rest (owner 2026-11-08, the dark chat composer): the bg-sunken fill and the focus-field
        // edge, with no change on focus or hover. Readonly keeps its own inset edge, and on focus its surface fill, as outline does.
        sunken: 'bg-bg-sunken shadow-[var(--cs-focus-field)] data-[readonly]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[readonly]:not-data-[disabled]:focus-within:bg-surface',
      },
      // sm and xs: the specimen's inspector field is a textarea with the browser's 2px default padding; the 2px frame reproduces it.
      size: { xs: 'p-2', sm: 'p-2', md: '', lg: '' },
    },
    compoundVariants: [
      // subtle × tone: the soft fill (the tone's --tone-fill) plus the tone's 1px edge. Hover and focus are soft's.
      { variant: 'subtle', tone: 'neutral', className: `${softFace} ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `${softFace} ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `${softFace} ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `${softFace} ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `${softFace} ${subtleEdgeClass.info}` },
    ],
    defaultVariants: { tone: 'neutral', variant: 'outline', size: 'md' },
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
