import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, shadow2Class, subtleEdgeClass, type Size2 } from '../../lib/common-props.ts';

// The capsule (FOUNDATION 깊이: opaque surfaces only). solid is the raised capsule with the height shadow (md, the default);
// subtle is the soft face with a 1px inside edge; soft is the soft face; outline is transparent with a 1px border edge;
// ghost has no surface, no padding and no shadow, for use inside a FloatingBar. tone colours the value text, not the capsule,
// except subtle, whose edge takes the tone.

/** The control sizes: 2.0 sizes without xl (the zoom buttons have no xl height). */
export type ZoomSize = Exclude<Size2, 'xl'>;

export const zoomControlVariants = cva(
  'inline-flex items-center gap-2',
  {
    variants: {
      variant: {
        solid: 'bg-surface-raised p-4 [--cs-color-surface:var(--color-surface-raised)]',
        subtle: 'bg-surface-muted p-4 [--cs-color-surface:var(--color-surface-muted)]',
        soft: 'bg-surface-muted p-4 [--cs-color-surface:var(--color-surface-muted)]',
        outline: 'bg-transparent p-4 inset-ring inset-ring-border',
        ghost: 'bg-transparent p-0',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      radius: radius2Class,
      shadow: shadow2Class,
    },
    compoundVariants: [
      { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', tone: 'success', className: subtleEdgeClass.success },
      { variant: 'subtle', tone: 'warning', className: subtleEdgeClass.warning },
      { variant: 'subtle', tone: 'danger', className: subtleEdgeClass.danger },
      { variant: 'subtle', tone: 'info', className: subtleEdgeClass.info },
    ],
    defaultVariants: { variant: 'solid', tone: 'neutral', radius: 'md', shadow: 'md' },
  },
);

// Hover and press are overlays (a background image), as on Button. The step buttons answer a press with fill-pressed (hover
// is fill-hover): the canvas may apply the zoom late.
export const zoomButtonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center select-none rounded-toolbar-item bg-transparent text-text-secondary',
    'transition-control outline-none focus-visible:shadow-focus',
    'hover:text-text hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))]',
    'active:bg-[image:linear-gradient(var(--cs-color-fill-pressed),var(--cs-color-fill-pressed))]',
    'disabled:pointer-events-none disabled:text-text-disabled',
    '[&_svg]:size-icon-sm',
  ],
  {
    variants: { size: { xs: 'size-control-sm', sm: 'size-control-inline', md: 'size-control-md', lg: 'size-control-lg' } },
    defaultVariants: { size: 'md' },
  },
);

// tone colours the value (text ink when neutral).
export const zoomReadoutVariants = cva(
  'inline-flex items-center font-mono',
  {
    variants: {
      readout: {
        menu: [
          'group/zoom-readout gap-4 rounded-toolbar-item bg-transparent pl-10 pr-6 text-code font-medium select-none',
          'transition-control outline-none hover:bg-[image:linear-gradient(var(--cs-color-fill-hover),var(--cs-color-fill-hover))] focus-visible:shadow-focus',
        ],
        static: 'h-control-inline px-4 text-code-sm',
      },
      tone: {
        neutral: 'text-text',
        success: 'text-success-text',
        warning: 'text-warning-text',
        danger: 'text-danger-text',
        info: 'text-info-text',
      },
      size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { readout: 'menu', size: 'xs', className: 'h-control-sm' },
      { readout: 'menu', size: 'sm', className: 'h-control-inline' },
      { readout: 'menu', size: 'md', className: 'h-control-md' },
      { readout: 'menu', size: 'lg', className: 'h-control-lg' },
    ],
    defaultVariants: { readout: 'menu', tone: 'neutral', size: 'md' },
  },
);

export type ZoomControlVariantProps = VariantProps<typeof zoomControlVariants>;
