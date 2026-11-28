import { cva } from 'class-variance-authority';
import { radiusClass, subtleEdgeClass, type Radius } from '../../lib/common-props.ts';
import { optionRowSize } from '../menu/menu.variants.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

// ListRowButton: one list line that is a whole button. It takes the option-row scale (optionRowSize: xs 32, sm 36,
// md 40, lg 44) and stays one line: the title truncates and the row never wraps. Emphasis is the face, the Button values
// without solid (a row never takes the ink fill):
//   subtle   soft face plus a 1px inside edge (neutral: border; danger: danger edge)
//   soft     surface-muted face (danger: danger-wash)
//   outline  no face, a 1px inside hairline (neutral: border-subtle; danger: danger edge)
//   ghost    no face until hover (default)
// Hover and pressed draw fill-hover and fill-pressed over the face: a background colour on a transparent face, a background
// image on a coloured face so the face colour stays (as Button does). selected draws fill-selected and keeps it under the
// pointer. danger: the title and icon take danger-text, and a transparent danger row takes danger-wash under the pointer
// (as Menu items). Disabled is a colour, not opacity: text-disabled, no pointer events, so no hover.

export type ListRowButtonVariant = 'subtle' | 'soft' | 'outline' | 'ghost';

const HOVER = 'hover:bg-fill-hover active:bg-fill-pressed';
const HOVER_IMAGE =
  'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';
// Selected stays selected under the pointer and while pressed, so its rules outrank the hover and active ones.
const SELECTED =
  'data-[selected]:bg-fill-selected data-[selected]:hover:bg-fill-selected data-[selected]:active:bg-fill-selected';
const SELECTED_IMAGE =
  'data-[selected]:bg-[image:linear-gradient(var(--cs-color-fill-selected),var(--cs-color-fill-selected))] data-[selected]:hover:bg-[image:linear-gradient(var(--cs-color-fill-selected),var(--cs-color-fill-selected))] data-[selected]:active:bg-[image:linear-gradient(var(--cs-color-fill-selected),var(--cs-color-fill-selected))]';

type ListRowButtonVariantAxes = {
  danger?: boolean;
  variant?: 'subtle' | 'soft' | 'outline' | 'ghost';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  radius?: Radius;
};

/** The row: one line, the option-row height and padding by size, the face and edge by variant and danger, and the state layers. */
export const listRowButtonVariants: VariantFn<ListRowButtonVariantAxes> = cva(
  [
    'group flex w-full min-w-0 cursor-pointer items-center text-start text-body outline-none transition-control',
    'focus-visible:shadow-focus',
    'data-[disabled]:pointer-events-none data-[disabled]:text-text-disabled',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      // The ink: the title inherits it. A danger row reads in danger-text.
      danger: { true: 'text-danger-text', false: 'text-text' },
      variant: { subtle: '', soft: '', outline: '', ghost: '' },
      size: optionRowSize,
      radius: radiusClass,
    },
    compoundVariants: [
      { variant: 'ghost', danger: false, className: `bg-transparent ${HOVER} ${SELECTED}` },
      {
        variant: 'ghost',
        danger: true,
        className: `bg-transparent hover:bg-danger-wash active:bg-fill-pressed ${SELECTED}`,
      },
      {
        variant: 'outline',
        danger: false,
        className: `bg-transparent inset-ring inset-ring-border-subtle ${HOVER} ${SELECTED}`,
      },
      {
        variant: 'outline',
        danger: true,
        className: `bg-transparent ${subtleEdgeClass.danger} hover:bg-danger-wash active:bg-fill-pressed ${SELECTED}`,
      },
      {
        variant: 'soft',
        danger: false,
        className: `bg-surface-muted ${HOVER_IMAGE} ${SELECTED_IMAGE}`,
      },
      {
        variant: 'soft',
        danger: true,
        className: `bg-danger-wash ${HOVER_IMAGE} ${SELECTED_IMAGE}`,
      },
      {
        variant: 'subtle',
        danger: false,
        className: `bg-surface-muted ${subtleEdgeClass.neutral} ${HOVER_IMAGE} ${SELECTED_IMAGE}`,
      },
      {
        variant: 'subtle',
        danger: true,
        className: `bg-danger-wash ${subtleEdgeClass.danger} ${HOVER_IMAGE} ${SELECTED_IMAGE}`,
      },
    ],
    defaultVariants: { danger: false, variant: 'ghost', size: 'xs', radius: 'sm' },
  },
);

type ListRowIconVariantAxes = { danger?: boolean };

/** Leading icon box: 16px and centred. Tertiary; a danger row takes danger-text. Disabled drops to text-disabled. */
export const listRowIconVariants: VariantFn<ListRowIconVariantAxes> = cva(
  'inline-flex size-icon-md shrink-0 items-center justify-center group-data-[disabled]:text-text-disabled [&_svg]:size-icon-md',
  {
    variants: {
      danger: { true: 'text-danger-text', false: 'text-text-tertiary' },
    },
    defaultVariants: { danger: false },
  },
);

/** The title inherits the row ink. The trailing parts are tertiary and drop to text-disabled with the row. */
export const listRowPartVariants = {
  title: 'min-w-0 truncate font-medium',
  titleFill: 'min-w-0 flex-1 truncate font-medium',
  meta: 'min-w-0 flex-1 truncate text-small text-text-tertiary group-data-[disabled]:text-text-disabled',
  value: 'shrink-0 text-body text-text-tertiary group-data-[disabled]:text-text-disabled',
  chevron:
    'inline-flex size-icon-md shrink-0 items-center justify-center text-text-tertiary group-data-[disabled]:text-text-disabled [&_svg]:size-icon-md',
} as const;
