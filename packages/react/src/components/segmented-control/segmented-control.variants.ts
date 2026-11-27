import { cva, type VariantProps } from 'class-variance-authority';
import { radius2Class, subtleEdgeClass } from '../../lib/common-props.ts';

// Foundation 2.0. variant is the track and selection treatment:
//   solid   sunken bg-sunken track with a border-subtle edge; the checked segment is the raised thumb: surface-raised with
//           one height shadow (shadow-sm, elevation 1 in 1.0; the 1.0 hairline is dropped, FOUNDATION 깊이 keeps one depth)
//   subtle  soft plus a 1px tone edge (neutral: border) on the track only; the checked segment is drawn exactly as in soft,
//           outline and ghost (one active segment look: the flat tone wash, no edge of its own)
//   soft    sunken bg-sunken track, no edge; the checked segment is the tone wash (neutral: fill-selected)
//   outline transparent track with a border edge; the checked segment is flat fill-selected (tone wash)
//   ghost   no track; the checked segment is flat fill-selected (tone wash)
// tone colours the checked segment: neutral = ink (text) on the fill; a status tone takes its wash and text colour (on the
// solid thumb only the label takes the tone text colour, the thumb stays surface-raised).
// radius sets the track: md (the default) at every size, segments sm inside its 4px inset. none / full also carry to the
// segments. The track has no elevation.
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
    },
    // subtle's 1px tone edge on the track. The track is always painted, so it takes no state gate.
    compoundVariants: [
      { variant: 'subtle', tone: 'neutral', className: subtleEdgeClass.neutral },
      { variant: 'subtle', tone: 'success', className: subtleEdgeClass.success },
      { variant: 'subtle', tone: 'warning', className: subtleEdgeClass.warning },
      { variant: 'subtle', tone: 'danger', className: subtleEdgeClass.danger },
      { variant: 'subtle', tone: 'info', className: subtleEdgeClass.info },
    ],
    defaultVariants: { variant: 'solid', tone: 'neutral', radius: 'md', size: 'md', orientation: 'horizontal' },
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
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'neutral', className: 'data-[state=checked]:bg-fill-selected' },
      { variant: 'solid', tone: 'success', className: 'data-[state=checked]:text-success-text' },
      { variant: 'solid', tone: 'warning', className: 'data-[state=checked]:text-warning-text' },
      { variant: 'solid', tone: 'danger', className: 'data-[state=checked]:text-danger-text' },
      { variant: 'solid', tone: 'info', className: 'data-[state=checked]:text-info-text' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'success', className: 'data-[state=checked]:bg-success-wash data-[state=checked]:text-success-text' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'warning', className: 'data-[state=checked]:bg-warning-wash data-[state=checked]:text-warning-text' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'danger', className: 'data-[state=checked]:bg-danger-wash data-[state=checked]:text-danger-text' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'info', className: 'data-[state=checked]:bg-info-wash data-[state=checked]:text-info-text' },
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
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'neutral', className: 'bg-fill-selected' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'success', className: 'bg-success-wash' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'warning', className: 'bg-warning-wash' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'danger', className: 'bg-danger-wash' },
      { variant: ['subtle', 'soft', 'outline', 'ghost'], tone: 'info', className: 'bg-info-wash' },
    ],
    defaultVariants: { tone: 'neutral' },
  },
);

export type SegmentedControlVariantProps = VariantProps<typeof segmentedControlVariants>;
