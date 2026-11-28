import { cva } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass, type Size, type Radius } from '../../lib/common-props.ts';
import { fieldHeightClass } from '../../lib/field-face.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

/** Field sizes: xs 32, sm 36, md 40, lg 44, the scale of Input and Select. The field family has no xl. */
export type PickerTriggerSize = Exclude<Size, 'xl'>;

type PickerTriggerVariantAxes = {
  variant?: 'solid' | 'subtle' | 'soft' | 'outline' | 'ghost' | 'bare';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  radius?: Radius;
};

/**
 * The field-looking button that opens a picker. The whole box is the button, and it takes the field family's look: the
 * height of its size, the field corner (md), the 1px border edge and the surface fill of Select's trigger and Input. Focus
 * never changes the fill (owner 2026-11-27): the trigger keeps its face and edge and adds the focus ring (--cs-focus). Open
 * (data-state=open) gets the same ring while the popup is open. Hover steps a neutral edge to border.strong. Invalid is the
 * danger edge, and disabled is a colour (surface.muted fill, disabled text, subtle edge), not opacity.
 * variant: outline (default) and solid are the field face with the border edge; soft is the sunken well of an
 * inspector row, no edge; subtle is soft with a 1px border edge; ghost has no face or edge until hover; bare has neither (a wrapper brings the look).
 */
export const pickerTriggerVariants: VariantFn<PickerTriggerVariantAxes> = cva(
  [
    // group: the dropdown chevron turns on data-state=open.
    'group flex w-full min-w-0 cursor-pointer items-center gap-8 rounded-md text-left text-text outline-none press transition-control',
    // Invalid is the danger edge; invalid + focus (or open) keeps it and adds the outer focus ring. It is for an enabled trigger.
    'data-[invalid]:not-disabled:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] data-[invalid]:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)] data-[invalid]:data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge),var(--cs-focus)]',
    // Disabled is a colour, not opacity: fill, text and edge from the disabled axis; the glyphs follow.
    'disabled:pointer-events-none disabled:bg-surface-muted disabled:text-text-disabled disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
    'disabled:[&_[data-slot^=picker-trigger-]]:text-text-disabled',
    // The subtle edge (inset-ring) paints above these shadows, so invalid and disabled clear it.
    'data-[invalid]:inset-ring-0 disabled:inset-ring-0',
  ],
  {
    variants: {
      // bare: no face and no edge of its own; a wrapper that brings the field look (Select) takes it.
      variant: {
        solid: '',
        outline: '',
        subtle: subtleEdgeClass.neutral,
        soft: '',
        ghost: '',
        bare: '',
      },
      size: {
        xs: `${fieldHeightClass.xs} px-8 text-small font-medium`,
        sm: `${fieldHeightClass.sm} px-10 text-body`,
        md: `${fieldHeightClass.md} px-12 text-body`,
        lg: `${fieldHeightClass.lg} px-14 text-body font-medium`,
      },
      // After size, so an explicit radius wins over the field corner.
      radius: radiusClass,
    },
    compoundVariants: [
      // outline and solid: focus and open keep the edge (hover too, when focused or open) and add the ring; the fill stays.
      {
        variant: ['solid', 'outline'],
        className:
          'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] hover:focus-visible:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] data-[state=open]:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)] data-[state=open]:hover:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus)]',
      },
      // soft and subtle: the inspector well. The glyph rules are (0,2,1)+ and beat the leading span's own 16px tertiary icon.
      {
        variant: ['soft', 'subtle'],
        className: [
          'gap-6 font-normal shadow-none hover:bg-fill-hover focus-visible:shadow-focus data-[state=open]:shadow-focus disabled:shadow-none',
          '[&_[data-slot=picker-trigger-leading]]:text-text [&_[data-slot=picker-trigger-trailing]]:ml-2 [&_[data-slot=picker-trigger-chevron]]:text-text',
          '[&_[data-slot=picker-trigger-leading]_svg]:size-icon-sm',
        ],
      },
      { variant: ['soft', 'subtle'], className: 'bg-bg-sunken' },
      {
        variant: 'ghost',
        className:
          'bg-transparent shadow-none hover:bg-fill-hover focus-visible:shadow-focus data-[state=open]:shadow-focus',
      },
    ],
    defaultVariants: { variant: 'outline', size: 'md' },
  },
);
