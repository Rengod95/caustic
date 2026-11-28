import { cva, type VariantProps } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// Common props. variant is the track:
//   solid   neutral.track bar with the tone solid range (the default)
//   soft    the tone soft 3 bar with the tone solid range
//   outline a 1px tone border edge, no bar fill, the tone solid range
//   ghost   no bar, the range alone
//   gradient / alpha / ruler  the slider's own tracks (user paint, checkerboard, ticks), unchanged
// tone colours the range, and the ruler line and knob (neutral, the ink, by default). The thumb stays the control thumb.
// radius: unset keeps the track's own corner (xs bar, sm gradient / alpha, md at lg, none ruler); a value sets that token. The track is not floating, so it has no shadow axis. size steps the root, bar (2, 4, 4 and 6 px) and thumb (xs is new).
// label + field make the inspector row (label
// column, the slider as `control`, a synced NumberField); levels make the discrete track (header, marks, end captions);
// dots and bars are the two compact discrete forms. Those forms reuse the track and range below; the classes for their
// own parts follow at the end of this file.
export const sliderVariants: (props?: ({ variant?: "alpha" | "outline" | "gradient" | "soft" | "solid" | "ghost" | "ruler" | "dots" | "bars" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group relative flex min-w-0 flex-1 touch-none select-none items-center data-[disabled]:pointer-events-none',
    // The thumb and the range follow the pointer with a short ease-out, so the value stays in step with the pointer.
    '[&>span[style*=left]]:transition-[left] [&>span[style*=left]]:duration-quick [&>span[style*=left]]:ease-out',
    '[&_[data-slot=slider-range]]:transition-[right] [&_[data-slot=slider-range]]:duration-quick [&_[data-slot=slider-range]]:ease-out',
    'motion-reduce:[&>span[style*=left]]:transition-none motion-reduce:[&_[data-slot=slider-range]]:transition-none',
  ],
  {
    variants: {
      variant: { solid: '', soft: '', outline: '', ghost: '', gradient: '', alpha: '', ruler: 'h-slider-ruler-h', dots: '', bars: '' },
      size: { xs: 'h-12', sm: 'h-16', md: 'h-20', lg: 'h-control-inline' },
    },
    // The ruler is the same height at every size.
    compoundVariants: [{ variant: 'ruler', size: ['xs', 'sm', 'md', 'lg'], className: 'h-slider-ruler-h' }],
    defaultVariants: { variant: 'solid', size: 'md' },
  },
);

// Disabled is a colour, not opacity: the track takes disabled.fill and the amount disabled.text. Gradient and alpha
// tracks are user paint (content family) and keep their colours; only their edge and the swatch thumb ring take
// disabled.border. Ruler ticks take disabled.border (minor) and disabled.text (major).
export const sliderTrack: (props?: ({ variant?: "alpha" | "outline" | "gradient" | "soft" | "solid" | "ghost" | "ruler" | "dots" | "bars" | null | undefined; tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva('relative grow', {
  variants: {
    variant: {
      solid: 'h-4 overflow-hidden rounded-xs bg-fill-pressed data-[disabled]:bg-surface-muted',
      soft: 'h-4 overflow-hidden rounded-xs data-[disabled]:bg-surface-muted',
      outline: 'h-4 overflow-hidden rounded-xs bg-transparent data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      ghost: 'h-4 overflow-hidden rounded-xs bg-transparent',
      gradient: 'h-12 rounded-sm bg-(image:--track) shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      alpha: [
        'h-12 rounded-sm shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
        'bg-[image:var(--track),conic-gradient(var(--cs-color-surface-muted)_25%,var(--cs-color-surface)_0_50%,var(--cs-color-surface-muted)_0_75%,var(--cs-color-surface)_0)]',
        'bg-size-[100%_100%,calc(var(--spacing)*8)_calc(var(--spacing)*8)]',
      ],
      ruler: [
        'h-slider-ruler-h rounded-none bg-no-repeat',
        'bg-[repeating-linear-gradient(90deg,var(--cs-color-border-strong)_0_1px,transparent_1px_10%),repeating-linear-gradient(90deg,var(--cs-color-text-tertiary)_0_1px,transparent_1px_50%)]',
        'data-[disabled]:bg-[repeating-linear-gradient(90deg,var(--cs-color-border-subtle)_0_1px,transparent_1px_10%),repeating-linear-gradient(90deg,var(--cs-color-text-disabled)_0_1px,transparent_1px_50%)]',
        'bg-position-[0_60%,0_100%] bg-size-[100%_30%,calc(100%_+_1px)_55%]',
      ],
      dots: '',
      bars: '',
    },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    size: { xs: '', sm: '', md: '', lg: '' },
    // After variant and size, so an explicit radius wins over the track's own corner.
    radius: blockRadiusClass,
  },
  compoundVariants: [
    { variant: ['gradient', 'alpha'], size: 'lg', className: 'h-slider-track-lg rounded-md' },
    { variant: ['solid', 'soft', 'outline', 'ghost'], size: 'xs', className: 'h-2' },
    // lg: a 6px bar so the 26px control does not look empty around a 4px line.
    { variant: ['solid', 'soft', 'outline', 'ghost'], size: 'lg', className: 'h-6' },
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
  ],
  defaultVariants: { variant: 'solid', tone: 'neutral', size: 'md' },
});

/** The amount from the start to the thumb (solid, soft, outline, ghost): the tone solid; disabled.text when disabled. */
export const sliderRange: (props?: ({ tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined } & ClassProp) | undefined) => string = cva('absolute inset-y-0 data-[disabled]:bg-text-disabled', {
  variants: {
    tone: {
      neutral: 'bg-surface-inverse', success: 'bg-success-solid', warning: 'bg-warning-solid',
      danger: 'bg-danger-solid', info: 'bg-info-solid',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** Ruler only: the 12px dot above the line thumb, in the tone solid with the thumb shadow, no ring. */
export const sliderKnob: (props?: ({ tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined } & ClassProp) | undefined) => string = cva('absolute -top-4 left-1/2 size-12 -translate-x-1/2 rounded-full shadow-thumb group-data-[disabled]:bg-text-disabled', {
  variants: {
    tone: {
      neutral: 'bg-surface-inverse', success: 'bg-success-solid', warning: 'bg-warning-solid',
      danger: 'bg-danger-solid', info: 'bg-info-solid',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/**
 * The thumb box (Radix Thumb): a transparent, focusable square that carries the hit area (6px past the face) and the value
 * bubble. The face inside it is what scales, so hover and press never move the bubble or the hit area. The ruler has no face:
 * its thumb is the line itself.
 */
export const sliderThumb: (props?: ({ variant?: "alpha" | "outline" | "gradient" | "soft" | "solid" | "ghost" | "ruler" | "dots" | "bars" | null | undefined; tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  ['group/thumb relative block shrink-0 rounded-full outline-none before:absolute before:-inset-6 before:content-[""]'],
  {
    variants: {
      variant: {
        solid: '', soft: '', outline: '', ghost: '',
        gradient: '', alpha: '',
        ruler: 'h-slider-ruler-h w-2 rounded-xs transition-control focus-visible:shadow-focus data-[disabled]:bg-text-disabled',
        dots: '',
        bars: '',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      size: { xs: 'size-10', sm: 'size-12', md: 'size-16', lg: 'size-20' },
    },
    compoundVariants: [
      { variant: ['gradient', 'alpha'], size: 'xs', className: 'size-16' },
      { variant: ['gradient', 'alpha'], size: ['sm', 'md'], className: 'size-20' },
      { variant: ['gradient', 'alpha'], size: 'lg', className: 'size-24' },
      { variant: 'ruler', size: ['xs', 'sm', 'md', 'lg'], className: 'h-slider-ruler-h w-2' },
      { variant: 'ruler', tone: 'neutral', className: 'bg-surface-inverse' },
      { variant: 'ruler', tone: 'success', className: 'bg-success-solid' },
      { variant: 'ruler', tone: 'warning', className: 'bg-warning-solid' },
      { variant: 'ruler', tone: 'danger', className: 'bg-danger-solid' },
      { variant: 'ruler', tone: 'info', className: 'bg-info-solid' },
    ],
    defaultVariants: { variant: 'solid', tone: 'neutral', size: 'md' },
  },
);

/**
 * The thumb face: a clean white disc with the thumb shadow. No hover change. Pressing grows the disc to 1.5 with a soft
 * overshoot (a spring peak about 15% past the travel, settling in about 280ms), and releasing returns it to 1 on the quick
 * ease-out. Focus shows the focus ring. No motion under prefers-reduced-motion.
 * gradient and alpha paint the colour at the value into it (--swatch).
 */
export const sliderFace: (props?: ({ variant?: "alpha" | "outline" | "gradient" | "soft" | "solid" | "ghost" | "ruler" | "dots" | "bars" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'pointer-events-none absolute inset-0 rounded-full shadow-thumb',
    'transition-[scale,box-shadow] duration-quick ease-out motion-reduce:transition-none',
    'group-active:scale-150 group-active:duration-gentle group-active:ease-spring-soft group-focus-visible/thumb:shadow-focus',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-control-thumb', soft: 'bg-control-thumb', outline: 'bg-control-thumb', ghost: 'bg-control-thumb', dots: '', bars: '',
        gradient: 'bg-(color:--swatch) shadow-thumb-swatch group-focus-visible/thumb:shadow-focus group-data-[disabled]/thumb:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle),var(--cs-elevation-thumb-sm)]',
        alpha: 'bg-(color:--swatch) shadow-thumb-swatch group-focus-visible/thumb:shadow-focus group-data-[disabled]/thumb:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle),var(--cs-elevation-thumb-sm)]',
        ruler: '',
      },
    },
    defaultVariants: { variant: 'solid' },
  },
);

/** The value bubble above the thumb: ink pill with the current value, shown while the slider is pressed or the thumb has keyboard focus. */
export const sliderBubble: (props?: ClassProp | undefined) => string = cva([
  'pointer-events-none absolute bottom-full left-1/2 mb-12 grid h-20 min-w-28 -translate-x-1/2 translate-y-4 scale-90 place-items-center whitespace-nowrap rounded-sm bg-surface-inverse px-6',
  'text-caption font-medium tabular-nums text-text-inverse opacity-0 shadow-thumb-sm',
  'transition-[opacity,translate,scale] duration-quick ease-spring motion-reduce:transition-none',
  'group-active:translate-y-0 group-active:scale-100 group-active:opacity-100 group-focus-visible/thumb:translate-y-0 group-focus-visible/thumb:scale-100 group-focus-visible/thumb:opacity-100',
  'group-data-[disabled]:hidden',
]);

// ── Row: label + slider + field ──────────────────────────────────────────────────────────────────

/** The row: size steps the gap (8, 10, 10 and 12). flex-1 so it fills a flex parent as the bare slider does. */
export const sliderRowVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('flex min-w-0 flex-1 items-center', {
  variants: { size: { xs: 'gap-8', sm: 'gap-10', md: 'gap-10', lg: 'gap-12' } },
  defaultVariants: { size: 'md' },
});

/** Row label: fixed column (size-slider-label-w), secondary text, hint type (ui-xs at xs, ui-sm at lg). */
export const sliderLabelVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva('w-slider-label-w shrink-0 text-text-secondary', {
  variants: { size: { xs: 'text-caption', sm: 'text-caption', md: 'text-caption', lg: 'text-small font-medium' } },
  defaultVariants: { size: 'md' },
});

/** Field column: size-slider-field-w (64px): narrow, so the slider keeps its length in a 240px inspector,
 *  and just wide enough for the italic "Mixed" placeholder next to a % unit (a 58px column clipped it). */
export const sliderFieldVariants: (props?: ClassProp | undefined) => string = cva('w-slider-field-w shrink-0');

// ── Discrete forms: levels track, dots and bars ──────────────────────────────────────────────────

/** Sets --tone-solid, the chosen amount of the discrete forms (filled marks, the current mark ring, the current dot, lit bars). */
export const sliderToneVars: (props?: ({ tone?: "success" | "warning" | "info" | "danger" | "neutral" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    tone: {
      neutral: '[--tone-solid:var(--cs-color-surface-inverse)]',
      success: '[--tone-solid:var(--cs-color-success-solid)]', warning: '[--tone-solid:var(--cs-color-warning-solid)]',
      danger: '[--tone-solid:var(--cs-color-danger-solid)]', info: '[--tone-solid:var(--cs-color-info-solid)]',
    },
  },
  defaultVariants: { tone: 'neutral' },
});

/** Levels track: header, the strip and the end captions in an 8px stack. */
export const sliderLevelsVariants: (props?: ClassProp | undefined) => string = cva('grid min-w-0 flex-1 gap-8');

/** Levels header: label (tertiary) left, the current level name (primary, semibold) right. */
export const sliderHeaderLabelVariants: (props?: ClassProp | undefined) => string = cva('text-small font-normal text-text-tertiary');
export const sliderValueVariants: (props?: ClassProp | undefined) => string = cva('ml-auto text-small font-semibold text-text');

/** Levels strip: the interactive area (role slider), as high as the continuous root at each size. */
export const sliderControlVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  'group relative grid cursor-pointer touch-none items-center rounded-xs outline-none focus-visible:shadow-focus aria-disabled:cursor-not-allowed',
  {
    variants: { size: { xs: 'h-12', sm: 'h-16', md: 'h-20', lg: 'h-control-inline' } },
    defaultVariants: { size: 'md' },
  },
);

/** Levels fill: the range, from the start to the current level, following with a spring. */
export const sliderLevelsRange: (props?: ClassProp | undefined) => string = cva('left-0 w-(--fill) transition-[width] duration-snappy ease-snappy');

/** One level mark: 8px hollow dot; filled in the tone up to the current level; the current level is a 16px white thumb
 *  with a 2px tone ring and the small thumb shadow, so it closes the fill. */
export const sliderMarkVariants: (props?: ClassProp | undefined) => string = cva([
  'size-8 rounded-full bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-strong)] transition-[width,height,background-color,box-shadow] duration-swift ease-standard',
  'data-[state=on]:bg-(--tone-solid) data-[state=on]:shadow-none group-aria-disabled:data-[state=on]:bg-text-disabled data-[state=current]:size-16 data-[state=current]:bg-control-thumb',
  'data-[state=current]:shadow-[0_0_0_2px_var(--tone-solid),var(--cs-elevation-thumb-sm)] group-aria-disabled:data-[state=current]:shadow-[0_0_0_2px_var(--cs-color-text-disabled),var(--cs-elevation-thumb-sm)]',
]);

/** Levels end captions. */
export const sliderEndsVariants: (props?: ClassProp | undefined) => string = cva('flex justify-between text-caption text-text-tertiary');

/** Dots: a radio row, 10px gap. */
export const sliderDotsVariants: (props?: ClassProp | undefined) => string = cva('flex items-center gap-10');

/** One dot (radio): neutral.track at rest, the current dot in the tone and scaled 1.25; hit area extended past it. */
export const sliderStepVariants: (props?: ({ size?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'relative rounded-full bg-fill-pressed outline-none transition-control before:absolute before:-inset-8',
    'focus-visible:shadow-focus data-[state=checked]:scale-125 data-[state=checked]:bg-(--tone-solid)',
    'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:data-[state=checked]:bg-text-disabled',
  ],
  {
    variants: { size: { xs: 'size-6', sm: 'size-8', md: 'size-10', lg: 'size-12' } },
    defaultVariants: { size: 'md' },
  },
);

/** Bars: a compact trigger button (the caller opens its menu). radius unset keeps its own sm corner; shadow is its elevation. */
export const sliderBarsVariants: (props?: ({ radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva(
  [
    'group inline-flex h-control-inline items-center gap-6 rounded-sm px-8 text-small font-medium text-text-secondary outline-none',
    'transition-control hover:bg-fill-hover hover:text-text focus-visible:shadow-focus disabled:text-text-disabled',
  ],
  {
    variants: {
      radius: blockRadiusClass,
    },
  },
);

/** Bars glyph: three ascending bars (5, 8, 12px), lit in the tone up to the level. */
export const sliderGlyphVariants: (props?: ClassProp | undefined) => string = cva('inline-flex h-12 items-end gap-2');
export const sliderBarVariants: (props?: ({ level?: 0 | 2 | 1 | null | undefined } & ClassProp) | undefined) => string = cva(
  'block w-level-w rounded-xs bg-fill-pressed transition-control data-[state=on]:bg-(--tone-solid) group-disabled:bg-surface-muted group-disabled:data-[state=on]:bg-text-disabled',
  {
    variants: { level: { 0: 'h-level-0', 1: 'h-8', 2: 'h-12' } },
    defaultVariants: { level: 0 },
  },
);

/** Bars only: the level name in text.primary, so the lit glyph and the word read as one value. */
export const sliderTextVariants: (props?: ClassProp | undefined) => string = cva('text-text group-disabled:text-text-disabled');

/** Bars only: the trailing chevron stays quiet (text.tertiary). */
export const sliderChevronVariants: (props?: ClassProp | undefined) => string = cva('size-icon-sm text-text-tertiary group-disabled:text-text-disabled');

export type SliderVariantProps = VariantProps<typeof sliderVariants>;
