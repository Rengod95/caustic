import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, subtleEdgeClass, type Radius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// Foundation 2.0. variant is the track and selection treatment (the deprecated appearance maps onto it: raised = solid,
// outline = outline, subtle = ghost):
//   solid   sunken bg-sunken track with a border-subtle edge; the checked segment is the raised thumb: surface-raised with
//           one height shadow (shadow-sm, elevation 1 in 1.0; the 1.0 hairline is dropped, FOUNDATION 깊이 keeps one depth)
//   subtle  soft plus a 1px tone edge (neutral: border) on the track and on the checked segment or thumb
//   soft    sunken bg-sunken track, no edge; the checked segment is the tone wash (neutral: fill-selected)
//   outline transparent track with a border edge; the checked segment is flat fill-selected (tone wash)
//   ghost   no track; the checked segment is flat fill-selected (tone wash)
// tone colours the checked segment: neutral = ink (text) on the fill; a status tone takes its wash and text colour (on the
// solid thumb only the label takes the tone text colour, the thumb stays surface-raised).
// radius sets the track: md (the default) at every size, segments sm inside its 4px inset. none / full also carry to the
// segments. The track has no elevation; shadow is deprecated and applies only when set (null keeps flat).
// track: sunken (default) is the bg-sunken track. overlay is a translucent fill-pressed track for a control that sits on the app
// background or a grey panel, where bg-sunken nearly disappears (dark app background). It replaces the fill of solid, subtle
// and soft (compound variants below, so it wins over the variant fill); outline and ghost have no fill to replace.
// Forced colours (Windows high contrast): the browser drops the box-shadow edge, so the track gets a system border there.
export const segmentedControlVariants = cva(
  'inline-flex gap-2 p-segment-pad bg-bg-sunken shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] rounded-md forced-colors:border forced-colors:border-[ButtonBorder]',
  {
    variants: {
      variant: {
        solid: '',
        subtle: 'shadow-none',
        soft: 'shadow-none',
        outline: 'bg-transparent shadow-[inset_0_0_0_1px_var(--cs-color-border)]',
        ghost: 'bg-transparent shadow-none',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      size: { xs: 'rounded-md', sm: 'rounded-md', md: '', lg: '' },
      orientation: { horizontal: 'flex-row', vertical: 'flex-col items-stretch' },
      // After size, so an explicit radius wins over the size's own track radius.
      radius: radius2Class,
      shadow: { none: '', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
      track: { sunken: '', overlay: '' },
    },
    // subtle's 1px tone edge on the track. The track is always painted, so it takes no state gate.
    compoundVariants: [
      { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', tone: 'success', className: subtleEdgeClass.success },
      { variant: 'subtle', tone: 'warning', className: subtleEdgeClass.warning },
      { variant: 'subtle', tone: 'danger', className: subtleEdgeClass.danger },
      { variant: 'subtle', tone: 'info', className: subtleEdgeClass.info },
      // overlay replaces the sunken fill of the filled variants (after the variant fill, so the class merge keeps it).
      { track: 'overlay', variant: ['solid', 'subtle', 'soft'], className: 'bg-fill-pressed' },
    ],
    defaultVariants: { variant: 'solid', tone: 'neutral', radius: 'md', shadow: 'none', size: 'md', orientation: 'horizontal', track: 'sunken' },
  },
);

export const segmentedItemVariants = cva(
  [
    // relative: the sliding thumb sits under the segments (it comes first in the track).
    'relative inline-flex shrink-0 items-center gap-6 whitespace-nowrap font-ui font-medium text-text-secondary',
    'transition-control press outline-none',
    'hover:text-text focus-visible:shadow-focus',
    'data-[state=checked]:text-text data-[state=checked]:focus-visible:shadow-focus',
    // Forced colours (Windows high contrast): the checked segment is the system highlight with an outline, and its label and
    // descendants take the highlight text. forced-color-adjust none keeps the highlight the browser would otherwise drop.
    'forced-colors:data-[state=checked]:bg-[Highlight] forced-colors:data-[state=checked]:text-[HighlightText] forced-colors:data-[state=checked]:[forced-color-adjust:none] forced-colors:data-[state=checked]:outline-2 forced-colors:data-[state=checked]:-outline-offset-2 forced-colors:data-[state=checked]:outline-[CanvasText] forced-colors:data-[state=checked]:[&_*]:text-[HighlightText]',
    // Disabled is a colour, not opacity: the label takes text-disabled and a checked segment flattens to surface-muted.
    'disabled:pointer-events-none disabled:text-text-disabled disabled:data-[state=checked]:bg-surface-muted disabled:data-[state=checked]:text-text-disabled disabled:data-[state=checked]:shadow-none disabled:data-[state=checked]:inset-ring-0',
    // While the thumb slides (data-moving on the track) the checked segment has no fill of its own and nothing transitions.
    'group-data-[moving]/seg:transition-none group-data-[moving]/seg:data-[state=checked]:bg-transparent group-data-[moving]/seg:data-[state=checked]:shadow-none group-data-[moving]/seg:data-[state=checked]:inset-ring-0',
    '[&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        // Solid: the segment thumb (surface-raised, one height shadow). The others: a flat selection fill (compound variants).
        solid: 'data-[state=checked]:bg-surface-raised data-[state=checked]:shadow-sm',
        subtle: '',
        soft: '',
        outline: '',
        ghost: '',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      size: {
        xs: 'h-segment-xs px-8 text-small font-medium rounded-sm',
        sm: 'h-segment-sm px-8 text-body rounded-sm',
        md: 'h-segment-md px-10 text-body rounded-sm',
        lg: 'h-segment-lg px-12 text-body rounded-sm',
      },
      orientation: { horizontal: 'justify-center [&_svg]:size-icon-md', vertical: 'justify-start [&_svg]:size-icon-sm' },
      // Segments follow only the extremes (none, full); other values keep the concentric segment radius.
      radius: {
        none: 'rounded-none', xs: '', sm: '', md: '', lg: '', xl: '', full: 'rounded-full',
      },
    },
    compoundVariants: [
      { variant: ['soft', 'outline', 'ghost'], tone: 'neutral', className: 'data-[state=checked]:bg-fill-selected' },
      { variant: 'solid', tone: 'success', className: 'data-[state=checked]:text-success-text' },
      { variant: 'solid', tone: 'warning', className: 'data-[state=checked]:text-warning-text' },
      { variant: 'solid', tone: 'danger', className: 'data-[state=checked]:text-danger-text' },
      { variant: 'solid', tone: 'info', className: 'data-[state=checked]:text-info-text' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'success', className: 'data-[state=checked]:bg-success-wash data-[state=checked]:text-success-text' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'warning', className: 'data-[state=checked]:bg-warning-wash data-[state=checked]:text-warning-text' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'danger', className: 'data-[state=checked]:bg-danger-wash data-[state=checked]:text-danger-text' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'info', className: 'data-[state=checked]:bg-info-wash data-[state=checked]:text-info-text' },
      // subtle: the soft selection with a 1px tone edge on the checked segment. Its edge is gated like the fill, drops while the
      // thumb slides (the thumb draws the edge then) and drops when disabled (base classes above).
      { variant: 'subtle', tone: 'neutral', className: 'data-[state=checked]:bg-fill-selected data-[state=checked]:inset-ring data-[state=checked]:inset-ring-border' },
      { variant: 'subtle', tone: 'success', className: 'data-[state=checked]:bg-success-wash data-[state=checked]:text-success-text data-[state=checked]:inset-ring data-[state=checked]:inset-ring-success-edge' },
      { variant: 'subtle', tone: 'warning', className: 'data-[state=checked]:bg-warning-wash data-[state=checked]:text-warning-text data-[state=checked]:inset-ring data-[state=checked]:inset-ring-warning-edge' },
      { variant: 'subtle', tone: 'danger', className: 'data-[state=checked]:bg-danger-wash data-[state=checked]:text-danger-text data-[state=checked]:inset-ring data-[state=checked]:inset-ring-danger-edge' },
      { variant: 'subtle', tone: 'info', className: 'data-[state=checked]:bg-info-wash data-[state=checked]:text-info-text data-[state=checked]:inset-ring data-[state=checked]:inset-ring-info-edge' },
    ],
    defaultVariants: { variant: 'solid', tone: 'neutral', size: 'md', orientation: 'horizontal' },
  },
);

/**
 * The sliding thumb: the checked segment's fill, drawn once under the segments at the checked segment's box (--thumb-*
 * from useIndicator). Invisible at rest, where the segment paints its own fill. While the track has data-moving it is
 * opaque; when the move ends it stays opaque until the segment's fill is back (the opacity delay), so nothing flickers.
 */
export const segmentedThumbVariants = cva(
  [
    'pointer-events-none absolute top-0 left-0 h-(--thumb-h) w-(--thumb-w) translate-x-(--thumb-x) translate-y-(--thumb-y) rounded-(--thumb-r) opacity-0',
    '[transition-property:translate,width,height,opacity] ease-snappy',
    '[transition-duration:var(--cs-duration-snappy),var(--cs-duration-snappy),var(--cs-duration-snappy),var(--cs-duration-instant)]',
    '[transition-delay:var(--cs-duration-instant),var(--cs-duration-instant),var(--cs-duration-instant),var(--cs-duration-quick)]',
    'group-data-[moving]/seg:opacity-100 group-data-[moving]/seg:[transition-delay:var(--cs-duration-instant)]',
    'group-has-[[role=radio][data-state=checked]:disabled]/seg:bg-surface-muted group-has-[[role=radio][data-state=checked]:disabled]/seg:shadow-none group-has-[[role=radio][data-state=checked]:disabled]/seg:inset-ring-0',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-surface-raised shadow-sm',
        subtle: '',
        soft: '',
        outline: '',
        ghost: '',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    },
    compoundVariants: [
      { variant: ['soft', 'outline', 'ghost'], tone: 'neutral', className: 'bg-fill-selected' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'success', className: 'bg-success-wash' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'warning', className: 'bg-warning-wash' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'danger', className: 'bg-danger-wash' },
      { variant: ['soft', 'outline', 'ghost'], tone: 'info', className: 'bg-info-wash' },
      // subtle's thumb is invisible at rest (opacity 0), so its edge takes no state gate.
      { variant: 'subtle', tone: 'neutral', className: `bg-fill-selected ${subtleEdgeClass.neutral}` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
    ],
    defaultVariants: { tone: 'neutral' },
  },
);

export type SegmentedControlVariantProps = VariantProps<typeof segmentedControlVariants>;

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)
// The spec lists only 2.0 values. These mappers run before the cva calls, so the cva only sees 2.0 keys. A 1.0 name that
// is also a 2.0 name (sm, md, lg, xl for radius) is read as the 2.0 value.

/** accent and agent have no 2.0 name: they read as ink (neutral). */
export type LegacyTone = 'accent' | 'agent';
/** 1.0 radius names that have no 2.0 name, mapped to the nearest 2.0 radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl). */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
/** 1.0 elevations, mapped to the 2.0 height shadows (1→sm, 2–3→md, 4–5→lg). */
export type LegacyShadow = '1' | '2' | '3' | '4' | '5';

export function toTone2(tone: Tone2 | LegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

export function toRadius2(radius: Radius2 | LegacyRadius | undefined): Radius2 | undefined {
  switch (radius) {
    case '2xs':
      return 'xs';
    case '2xl':
      return 'md';
    case '3xl':
      return 'lg';
    case '4xl':
      return 'xl';
    default:
      return radius;
  }
}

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
