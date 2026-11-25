import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, shadow2Class, subtleEdgeClass, type BlockRadius2, type Shadow2, type Size2, type Tone2, type Variant2 } from '../../lib/common-props.ts';

// The capsule (FOUNDATION 깊이: opaque surfaces only). solid is the raised capsule with the height shadow (md, the default);
// subtle is the soft face with a 1px inside edge; soft is the soft face; outline is transparent with a 1px border edge;
// ghost has no surface, no padding and no shadow, for use inside a FloatingBar. tone colours the value text, not the capsule,
// except subtle, whose edge takes the tone.

/** @deprecated 1.0 values, removed in phase 5. accent and agent have no 2.0 colour and read as neutral. */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 values, removed in phase 5. 2xs, 2xl, 3xl and 4xl map to the nearest 2.0 radius; full has no block form and reads as xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
/** @deprecated 1.0 values, removed in phase 5. 1 to sm, 2 and 3 to md, 4 and 5 to lg. */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';
/** @deprecated 1.0 value, removed in phase 5. The glass capsule has no 2.0 equivalent; it reads as solid. */
export type LegacyVariant = 'glass';
/** @deprecated 1.0 prop, removed in phase 5. glass reads as solid, bare as ghost. */
export type LegacyAppearance = 'glass' | 'bare';

/** The control sizes: 2.0 sizes without xl (the zoom buttons have no xl height). */
export type ZoomSize = Exclude<Size2, 'xl'>;

/** Maps a 1.0 tone to the nearest 2.0 tone. */
export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

/** Maps a 1.0 radius to the nearest 2.0 block radius. */
export function toRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
    case 'full':
      return 'xl';
    default:
      return radius;
  }
}

/** Maps a 1.0 elevation to the nearest 2.0 height shadow. */
export function toShadow2(shadow: Shadow2 | LegacyShadow | undefined): Shadow2 | undefined {
  switch (shadow) {
    case '1':
      return 'sm';
    case '2':
    case '3':
      return 'md';
    case '4':
    case '5':
      return 'lg';
    default:
      return shadow;
  }
}

/** The 1.0 glass variant reads as solid; the 1.0 appearance prop reads glass as solid and bare as ghost. */
export function toVariant2(variant: Variant2 | LegacyVariant | undefined, appearance: LegacyAppearance | undefined): Variant2 {
  if (variant !== undefined) return variant === 'glass' ? 'solid' : variant;
  return appearance === 'bare' ? 'ghost' : 'solid';
}

export const zoomControlVariants = cva(
  'inline-flex items-center gap-2',
  {
    variants: {
      variant: {
        solid: 'bg-surface-raised p-4 [--cs-color-focus-offset:var(--color-surface-raised)]',
        subtle: 'bg-surface-muted p-4 [--cs-color-focus-offset:var(--color-surface-muted)]',
        soft: 'bg-surface-muted p-4 [--cs-color-focus-offset:var(--color-surface-muted)]',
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
