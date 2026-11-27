import { cva } from 'class-variance-authority';
import { radius2Class, type Size2 } from '../../lib/common-props.ts';

/** Field sizes: xs 32 · sm 36 · md 40 · lg 44, the scale of Input and Select. The field family has no xl. */
export type PickerTriggerSize = Exclude<Size2, 'xl'>;

/**
 * The field-looking button that opens a picker. The whole box is the button, and it takes the field family's look: the
 * height of its size, the field corner (md), the 1px border edge and the surface fill of Select's trigger and Input. Focus
 * never changes the fill (owner 2026-11-27): the trigger keeps its face and edge and adds the focus ring (--cs-focus). Open
 * (data-state=open) gets the same ring while the popup is open. Hover steps a neutral edge to border.strong. Invalid is the
 * danger edge, and disabled is a colour (surface.muted fill, disabled text, subtle edge), not opacity.
 * variant: outline (default) and solid are the field face with the tone edge (neutral: border); soft is the sunken well of an
 * inspector row, no edge, with the tone wash (neutral: sunken); ghost has no face or edge until hover.
 */
export const pickerTriggerVariants = cva([
  // group: the indicator turns on data-state=open (dropdown indicator).
  'group flex w-full min-w-0 cursor-pointer items-center gap-8 rounded-md text-left text-text outline-none press transition-control',
  // Invalid is the danger edge; invalid + focus (or open) keeps it and adds the outer focus ring. It is for an enabled trigger.
  'data-[invalid]:not-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)] data-[invalid]:data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
  // Disabled is a colour, not opacity: fill, text and edge from the disabled axis; the glyphs follow.
  'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  'disabled:[&_[data-slot^=picker-trigger-]]:text-text-disabled',
], {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    // bare: no face and no edge of its own; a wrapper that brings the field look (Select) takes it.
    variant: { solid: '', outline: '', soft: '', ghost: '', bare: '' },
    size: {
      xs: 'h-field-xs px-8 text-small font-medium', sm: 'h-field-sm px-10 text-body', md: 'h-field-md px-12 text-body', lg: 'h-field-lg px-14 text-body font-medium',
    },
    // After size, so an explicit radius wins over the field corner.
    radius: radius2Class,
  },
  compoundVariants: [
    // outline and solid: focus and open keep the tone's edge (hover too, when focused or open) and add the ring; the fill stays.
    { variant: ['solid', 'outline'], tone: 'neutral', className: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] hover:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] data-[state=open]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]' },
    { variant: ['solid', 'outline'], tone: 'success', className: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)] hover:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)] data-[state=open]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-success-edge),var(--cs-focus)]' },
    { variant: ['solid', 'outline'], tone: 'warning', className: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)] hover:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)] data-[state=open]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge),var(--cs-focus)]' },
    { variant: ['solid', 'outline'], tone: 'danger', className: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)] hover:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)] data-[state=open]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]' },
    { variant: ['solid', 'outline'], tone: 'info', className: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)] hover:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)] data-[state=open]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-info-edge),var(--cs-focus)]' },
    // soft: the inspector well. The glyph rules are (0,2,1)+ and beat the leading span's own 16px tertiary icon.
    {
      variant: 'soft',
      className: [
        'gap-6 font-normal shadow-none hover:bg-fill-hover focus-visible:shadow-focus data-[state=open]:shadow-focus disabled:shadow-none',
        '[&_[data-slot=picker-trigger-leading]]:text-text [&_[data-slot=picker-trigger-indicator]]:ml-2 [&_[data-slot=picker-trigger-indicator]]:text-text',
        '[&_[data-slot=picker-trigger-leading]_svg]:size-icon-sm',
      ],
    },
    { variant: 'soft', tone: 'neutral', className: 'bg-bg-sunken' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash hover:bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash hover:bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash hover:bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash hover:bg-info-wash' },
    { variant: 'ghost', className: 'bg-transparent shadow-none hover:bg-fill-hover focus-visible:shadow-focus data-[state=open]:shadow-focus' },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline', size: 'md' },
});
