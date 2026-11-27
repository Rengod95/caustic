import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// The mono hex field on the field family (the same heights, corner and emphasis as NumberField).
// The bound state is a token chip: the ink fill (fill-selected) with the border-strong edge, on a field that is not disabled.
export const hexInputVariants = cva(
  [
    'relative flex min-w-0 items-center gap-6 rounded-md font-mono font-normal transition-control',
    'data-[invalid]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    'data-[bound]:not-data-[disabled]:bg-fill-selected data-[bound]:text-text data-[bound]:not-data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)]',
    'data-[disabled]:bg-surface-muted data-[disabled]:text-text-disabled',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        // solid and outline: focus keeps the tone's edge and adds the ring (compoundVariants). Focus never changes the fill.
        solid: 'bg-surface-raised shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        subtle: 'bg-bg-sunken focus-within:shadow-focus',
        soft: 'bg-bg-sunken focus-within:shadow-focus',
        outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        ghost: 'bg-transparent hover:bg-fill-hover focus-within:shadow-focus',
      },
      size: {
        xs: 'h-field-xs px-8 text-code-sm',
        sm: 'h-field-sm px-8 text-code-sm',
        md: 'h-field-md px-8 text-code-sm',
        lg: 'h-field-lg px-10 text-code',
      },
    },
    compoundVariants: [
      { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
      { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
      { variant: ['outline', 'solid'], tone: 'neutral', className: 'focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
      { variant: 'solid', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
      { variant: 'solid', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
      { variant: 'solid', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
      { variant: 'solid', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
      { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
      { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
      { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
      { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'soft', size: 'md' },
  },
);

/** The bare uppercase mono input; its type steps with the size. */
export const hexInputControlVariants = cva(
  'h-full w-full min-w-0 flex-1 border-0 bg-transparent font-mono font-normal text-text uppercase outline-none placeholder:text-text-secondary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
  {
    variants: { size: { xs: 'text-code-sm', sm: 'text-code-sm', md: 'text-code-sm', lg: 'text-code' } },
    defaultVariants: { size: 'md' },
  },
);

/** Bound only: the link glyph and the token path, in the chip's text colour (disabled colour while disabled). */
export const hexInputIconVariants = cva('inline-grid size-icon-sm shrink-0 place-items-center text-text in-data-[disabled]:text-text-disabled [&_svg]:size-full');
export const hexInputTokenVariants = cva('min-w-0 truncate text-text in-data-[disabled]:text-text-disabled');

