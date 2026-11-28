import { cva } from 'class-variance-authority';
import {
  categoryEdgeClass,
  categoryFaceClass,
  categoryInkClass,
  categorySolidClass,
  categoryOnSolidClass,
} from '../../lib/category.ts';
import {
  radiusClass,
  subtleEdgeClass,
  type Tone,
  type Variant,
  type Radius,
} from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

// The variant is the emphasis and the tone its status colour (lib/common-props). ghost neutral is the quiet
// default; solid neutral is the ink action (surface-inverse, text-inverse). Hover and pressed are the fill-hover and
// fill-pressed overlays: a filled face takes them as a background image over its colour, a transparent
// face as its colour. A toggle that is on inverts (selected utility: ink fill, paper icon, no edge); disabled drops the
// inversion and the tone (disabled is a colour, not opacity).
const OVERLAY =
  'hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]';
const QUIET = 'hover:bg-fill-hover active:bg-fill-pressed';

type IconButtonVariantAxes = { tone?: Tone; variant?: Variant; size?: 'xs' | 'sm' | 'md' | 'lg' };

export const iconButtonVariants: VariantFn<IconButtonVariantAxes> = cva(
  [
    'relative inline-grid shrink-0 place-items-center select-none font-ui',
    'transition-control',
    'outline-none focus-visible:shadow-focus',
    'aria-pressed:not-disabled:selected aria-pressed:not-disabled:shadow-none aria-pressed:not-disabled:inset-ring-0 aria-pressed:not-disabled:hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] aria-pressed:not-disabled:focus-visible:shadow-focus',
    'disabled:pointer-events-none disabled:inset-ring-0 disabled:text-text-disabled disabled:aria-pressed:bg-surface-muted disabled:aria-pressed:text-text-disabled disabled:aria-pressed:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      variant: {
        solid: `bg-surface-inverse text-text-inverse ${OVERLAY} disabled:bg-surface-muted disabled:bg-none`,
        // the soft face; its tone edge comes from the subtle compounds below
        subtle: `bg-surface-muted text-text ${OVERLAY} disabled:bg-surface-muted disabled:bg-none`,
        soft: `bg-surface-muted text-text ${OVERLAY} disabled:bg-surface-muted disabled:bg-none`,
        outline: `bg-transparent text-text-secondary shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] ${QUIET} hover:text-text disabled:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]`,
        ghost: `bg-transparent text-text-secondary ${QUIET} hover:text-text`,
      },
      size: {
        // xs is the minimum target (24px): an invisible ::after widens the hit area 2px on every side without moving the
        // layout, so a pointer that lands just outside a dense row's button still hits it.
        // Press: the small icon targets (24 and 28px) press to 0.94, the larger ones to 0.97.
        xs: 'size-control-sm rounded-sm press-sm after:absolute after:-inset-2 after:content-[""]',
        sm: 'size-control-md rounded-md press-sm',
        md: 'size-control-lg rounded-md press',
        lg: 'size-control-xl rounded-md press',
      },
    },
    compoundVariants: [
      // The solid, soft and subtle faces take the category colour feel: the category face with its ink, the
      // category fill with its on colour. Status tones map onto hues: success green, warning yellow, danger coral, info blue.
      // Neutral soft and subtle use the block face (surface-muted, text-secondary); neutral solid stays the ink action above.
      // outline and ghost sit on the plain surface, so they keep the status text colour (the 900 ink would not read on dark).
      {
        variant: 'solid',
        tone: 'success',
        className: `${categorySolidClass.green} ${categoryOnSolidClass.green}`,
      },
      {
        variant: 'solid',
        tone: 'warning',
        className: `${categorySolidClass.yellow} ${categoryOnSolidClass.yellow}`,
      },
      {
        variant: 'solid',
        tone: 'danger',
        className: `${categorySolidClass.coral} ${categoryOnSolidClass.coral}`,
      },
      {
        variant: 'solid',
        tone: 'info',
        className: `${categorySolidClass.blue} ${categoryOnSolidClass.blue}`,
      },
      {
        variant: ['soft', 'subtle'],
        tone: 'neutral',
        className: `${categoryFaceClass.block} ${categoryInkClass.block}`,
      },
      {
        variant: ['soft', 'subtle'],
        tone: 'success',
        className: `${categoryFaceClass.green} ${categoryInkClass.green}`,
      },
      {
        variant: ['soft', 'subtle'],
        tone: 'warning',
        className: `${categoryFaceClass.yellow} ${categoryInkClass.yellow}`,
      },
      {
        variant: ['soft', 'subtle'],
        tone: 'danger',
        className: `${categoryFaceClass.coral} ${categoryInkClass.coral}`,
      },
      {
        variant: ['soft', 'subtle'],
        tone: 'info',
        className: `${categoryFaceClass.blue} ${categoryInkClass.blue}`,
      },
      // subtle adds the edge: neutral the border, a tone its hue mark at 40%
      { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', tone: 'success', className: categoryEdgeClass.green },
      { variant: 'subtle', tone: 'warning', className: categoryEdgeClass.yellow },
      { variant: 'subtle', tone: 'danger', className: categoryEdgeClass.coral },
      { variant: 'subtle', tone: 'info', className: categoryEdgeClass.blue },
      // outline × tone
      {
        variant: 'outline',
        tone: 'success',
        className:
          'text-success-text hover:text-success-text shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]',
      },
      {
        variant: 'outline',
        tone: 'warning',
        className:
          'text-warning-text hover:text-warning-text shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]',
      },
      {
        variant: 'outline',
        tone: 'danger',
        className:
          'text-danger-text hover:text-danger-text shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]',
      },
      {
        variant: 'outline',
        tone: 'info',
        className:
          'text-info-text hover:text-info-text shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]',
      },
      // ghost × tone
      { variant: 'ghost', tone: 'success', className: 'text-success-text hover:text-success-text' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-text hover:text-warning-text' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-text hover:text-danger-text' },
      { variant: 'ghost', tone: 'info', className: 'text-info-text hover:text-info-text' },
    ],
    defaultVariants: { tone: 'neutral', variant: 'ghost', size: 'md' },
  },
);

type IconButtonIconVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg'; variant?: Variant };

export const iconButtonIconVariants: VariantFn<IconButtonIconVariantAxes> = cva(
  'inline-grid place-items-center [&_svg]:size-full',
  {
    variants: {
      size: { xs: 'size-icon-sm', sm: 'size-icon-md', md: 'size-icon-md', lg: 'size-icon-lg' },
      variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    },
    // The send arrow: solid at sm (the composer and textarea send button).
    compoundVariants: [{ variant: 'solid', size: 'sm', className: 'size-icon-send' }],
    defaultVariants: { size: 'md', variant: 'ghost' },
  },
);

type IconButtonToggleVariantAxes = { variant?: Variant };

/** A toggle (pressed or defaultPressed set) in the ghost variant rests on a faint sunken well, so the off state reads as
 *  a two-state control and not as a plain action. Hover still takes
 *  fill-hover (or the tone text), on still inverts (selected), disabled drops the well. */
export const iconButtonToggleVariants: VariantFn<IconButtonToggleVariantAxes> = cva('', {
  variants: {
    variant: {
      solid: '',
      subtle: '',
      soft: '',
      outline: '',
      ghost: 'bg-bg-sunken disabled:bg-transparent',
    },
  },
  defaultVariants: { variant: 'ghost' },
});

type IconButtonFrameVariantAxes = { radius?: Radius };

/** Radius token (lib/common-props), applied after the button classes so an explicit value wins. No default: unset keeps the size radius. */
export const iconButtonFrameVariants: VariantFn<IconButtonFrameVariantAxes> = cva('', {
  variants: { radius: radiusClass },
});
