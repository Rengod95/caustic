import { cva } from 'class-variance-authority';
import {
  radiusClass,
  shadowClass,
  type Tone,
  type Radius,
  type Shadow,
} from '../../lib/common-props.ts';
import type { StaticVariantFn, VariantFn } from '../../lib/cva-types.ts';

export type ToastVariant = 'solid' | 'soft';

type ToastVariantAxes = {
  variant?: ToastVariant;
  tone?: Tone;
  action?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  radius?: Radius;
  shadow?: Shadow;
};

// Toast on foundation 2.0 (FOUNDATION elevation, D8). A toast floats, so it takes one height shadow:
// solid (default) is Polar matte bg-surface-raised with a quiet border-subtle hairline; soft is the muted status wash.
export const toastVariants: VariantFn<ToastVariantAxes> = cva(
  [
    'flex min-w-0 items-center font-ui text-text',
    'transition-[opacity,translate] duration-gentle ease-out starting:translate-y-8 starting:opacity-0',
    'data-[state=closed]:translate-y-4 data-[state=closed]:opacity-0 data-[state=closed]:duration-swift data-[state=closed]:ease-out',
  ],
  {
    variants: {
      variant: {
        solid: 'border border-border-subtle bg-surface-raised',
        soft: '',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // A trailing xs button (action or close) ends the row: the end padding tightens so the button sits concentric with the corner.
      action: { true: '', false: '' },
      size: {
        xs: 'min-h-32 gap-8 py-8 ps-12 text-small',
        sm: 'min-h-40 gap-8 py-12 ps-12 text-body',
        md: 'min-h-48 gap-12 py-16 ps-16 text-body',
        lg: 'min-h-64 gap-16 py-24 ps-24 text-body',
      },
      radius: radiusClass,
      shadow: shadowClass,
    },
    compoundVariants: [
      { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
      { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
      { size: 'xs', action: false, className: 'pe-12' },
      { size: 'xs', action: true, className: 'pe-8' },
      { size: 'sm', action: false, className: 'pe-12' },
      { size: 'sm', action: true, className: 'pe-8' },
      { size: 'md', action: false, className: 'pe-16' },
      { size: 'md', action: true, className: 'pe-12' },
      { size: 'lg', action: false, className: 'pe-24' },
      { size: 'lg', action: true, className: 'pe-16' },
    ],
    defaultVariants: {
      variant: 'solid',
      tone: 'neutral',
      action: false,
      size: 'md',
      radius: 'md',
      shadow: 'md',
    },
  },
);

type ToastMainVariantAxes = { size?: 'xs' | 'sm' | 'md' | 'lg' };

/** The text block: a mark column and the title/detail column, 12px apart at md/lg. */
export const toastMain: VariantFn<ToastMainVariantAxes> = cva(
  'grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start break-keep wrap-anywhere',
  {
    variants: {
      size: {
        xs: 'gap-x-8 gap-y-2',
        sm: 'gap-x-8 gap-y-4',
        md: 'gap-x-12 gap-y-4',
        lg: 'gap-x-12 gap-y-4',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

type ToastMarkVariantAxes = {
  tone?: Tone;
  align?: 'start' | 'center';
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/** The status mark: a bare glyph in the status text colour (no fill), in a box as tall as the title line (align start) or as the whole text block (align center). neutral has no mark. */
export const toastMark: VariantFn<ToastMarkVariantAxes> = cva('grid flex-none place-items-center', {
  variants: {
    tone: {
      neutral: '',
      success: 'text-success-text',
      warning: 'text-warning-text',
      danger: 'text-danger-text',
      info: 'text-info-text',
    },
    // start: the box is the first text line, so the glyph centres on the title. center: the box spans the whole text block (title and detail) and the glyph centres on it.
    align: { start: '', center: 'row-span-2 self-center' },
    size: {
      xs: '[&_svg]:size-icon-sm',
      sm: '[&_svg]:size-icon-md',
      md: '[&_svg]:size-icon-md',
      lg: '[&_svg]:size-icon-lg',
    },
  },
  compoundVariants: [
    { align: 'start', size: ['xs', 'sm', 'md'], className: 'h-line-body' },
    { align: 'start', size: 'lg', className: 'h-20' },
  ],
  defaultVariants: { tone: 'success', align: 'start', size: 'md' },
});

export const toastViewport: StaticVariantFn = cva(
  'fixed end-16 bottom-16 z-(--cs-z-toast) grid w-toast-w max-w-full gap-8',
);

/** Toast tone: the 2.0 status tones (neutral is plain text, no glyph). success is the default. */
export type ToastTone = Tone;
