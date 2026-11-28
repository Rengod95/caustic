import { cva } from 'class-variance-authority';
import {
  blockRadiusClass,
  radiusClass,
  subtleEdgeClass,
  type BlockRadius,
  type Variant,
  type Radius,
} from '../../lib/common-props.ts';
import type { VariantFn } from '../../lib/cva-types.ts';

// The copy well is a single piece of sunken or surface fill with mono text and a copy IconButton xs
// (24px) at the end. CopyLine is one line (field family heights 32, 36, 40 and 44); CodeBlock is several lines in the same
// well (padding 8, 10, 12 and 16). The variant is the well emphasis, with no solid: an ink well would hide the text.
//   subtle   the sunken well with a 1px inside border (neutral: border)
//   soft     the sunken well (bg-sunken), no edge; the default
//   outline  the surface with a 1px inside border
//   ghost    no face and no edge
// radius: CopyLine takes Radius (a single piece, so full is a pill); CodeBlock takes the block set.

/** The well emphasis. solid is left out: an ink well would hide the mono text. */
export type CopyLineVariant = Exclude<Variant, 'solid'>;

/** The well face per variant. subtle and outline add the neutral edge below. */
const wellFace: Record<CopyLineVariant, string> = {
  subtle: 'bg-bg-sunken',
  soft: 'bg-bg-sunken',
  outline: 'bg-surface',
  ghost: 'bg-transparent',
};

type CopyLineVariantAxes = {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: CopyLineVariant;
  radius?: Radius;
};

/** CopyLine well: min height by field size, 12 inline padding at the start and at the end (the copy button sits inside). */
export const copyLineVariants: VariantFn<CopyLineVariantAxes> = cva(
  'flex min-w-0 items-center gap-8 font-ui text-text',
  {
    variants: {
      size: {
        xs: 'min-h-field-xs ps-12 pe-12',
        sm: 'min-h-field-sm ps-12 pe-12',
        md: 'min-h-field-md ps-12 pe-12',
        lg: 'min-h-field-lg ps-12 pe-12',
      },
      variant: wellFace,
      radius: radiusClass,
    },
    compoundVariants: [{ variant: ['subtle', 'outline'], className: subtleEdgeClass.neutral }],
    defaultVariants: { size: 'md', variant: 'soft', radius: 'md' },
  },
);

type CopyLineTextVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The CopyLine text: one line, never wraps, scrolls sideways. xs and sm use the small code step. */
export const copyLineText: VariantFn<CopyLineTextVariantAxes> = cva(
  'min-w-0 flex-1 overflow-x-auto whitespace-pre rounded-xs font-mono text-text outline-none focus-visible:shadow-focus',
  {
    variants: {
      size: {
        xs: 'text-code-sm',
        sm: 'text-code-sm',
        md: 'text-code',
        lg: 'text-code',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type CodeBlockFrameVariantAxes = { variant?: CopyLineVariant; radius?: BlockRadius };

/** CodeBlock well: relative, so the copy button floats at its top right. */
export const codeBlockFrameVariants: VariantFn<CodeBlockFrameVariantAxes> = cva(
  'relative min-w-0 font-ui text-text',
  {
    variants: {
      variant: wellFace,
      radius: blockRadiusClass,
    },
    compoundVariants: [{ variant: ['subtle', 'outline'], className: subtleEdgeClass.neutral }],
    defaultVariants: { variant: 'soft', radius: 'md' },
  },
);

type CodeBlockTextVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg'; wrap?: boolean };

/** CodeBlock code area: padding by size, 40px kept clear at the end for the floating copy button. The height limit is the
 *  --copy-line-max-h custom property, set inline from the maxHeight prop (CSS custom properties only). */
export const codeBlockTextVariants: VariantFn<CodeBlockTextVariantAxes> = cva(
  'm-0 max-h-(--copy-line-max-h) overflow-auto rounded-xs font-mono text-text outline-none focus-visible:shadow-focus',
  {
    variants: {
      size: {
        xs: 'p-8 pe-40 text-code-sm',
        sm: 'p-10 pe-40 text-code-sm',
        md: 'p-12 pe-40 text-code',
        lg: 'p-16 pe-40 text-code',
      },
      wrap: {
        true: 'whitespace-pre-wrap break-words',
        false: 'whitespace-pre',
      },
    },
    defaultVariants: { size: 'md', wrap: false },
  },
);
