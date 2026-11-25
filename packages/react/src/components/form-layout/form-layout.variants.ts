import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, shadow2Class, subtleEdgeClass, TONES_2, type BlockRadius2, type Shadow2, type Tone2, type Variant2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). Common props: radius, shadow, size and gap on the form. size steps the gap between the header, the
// sections and the footer (xs 12, sm 16, md 20, lg 24) while gap is auto; a gap token replaces it. The fields keep their own
// size. tone and variant reach every section through context.

/** @deprecated 1.0 tones, removed in phase 5. accent and agent read as neutral (ink). */
export type LegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 radii, removed in phase 5. 2xs → xs, 2xl → md, 3xl → lg, 4xl → xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl';
/** @deprecated 1.0 elevations, removed in phase 5. 1 → sm, 2 and 3 → md, 4 and 5 → lg. */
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

export function toRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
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

export const formLayoutVariants = cva('grid w-full', {
  variants: {
    radius: radius2Class,
    shadow: shadow2Class,
    size: { xs: '', sm: '', md: '', lg: '' },
    gap: gap2Class,
  },
  // gap auto keeps the size's gap between the header, the sections and the footer.
  compoundVariants: [
    { gap: 'auto', size: 'xs', className: 'gap-12' },
    { gap: 'auto', size: 'sm', className: 'gap-16' },
    { gap: 'auto', size: 'md', className: 'gap-20' },
    { gap: 'auto', size: 'lg', className: 'gap-24' },
  ],
  defaultVariants: { radius: 'none', shadow: 'none', size: 'md', gap: 'auto' },
});

/** Section panels by tone for the soft, subtle and solid emphasis. The neutral panel is bg-sunken; a status tone takes its wash. */
const PANEL: Record<Tone2, string> = {
  neutral: 'bg-bg-sunken',
  success: 'bg-success-wash',
  warning: 'bg-warning-wash',
  danger: 'bg-danger-wash',
  info: 'bg-info-wash',
};
/** The solid emphasis keeps the 1.0 look: a neutral section sits on surface with a subtle edge; a status tone takes its wash. */
const SOLID: Record<Tone2, string> = {
  neutral: 'bg-surface shadow-edge',
  success: 'bg-success-wash',
  warning: 'bg-warning-wash',
  danger: 'bg-danger-wash',
  info: 'bg-info-wash',
};
const OUTLINE_RULE: Record<Tone2, string> = {
  neutral: 'border-border-subtle',
  success: 'border-success-edge',
  warning: 'border-warning-edge',
  danger: 'border-danger-edge',
  info: 'border-info-edge',
};
const TITLE: Record<Tone2, string> = {
  neutral: '',
  success: '[&_[data-slot=section-header-title]]:text-success-text',
  warning: '[&_[data-slot=section-header-title]]:text-warning-text',
  danger: '[&_[data-slot=section-header-title]]:text-danger-text',
  info: '[&_[data-slot=section-header-title]]:text-info-text',
};

function faces<V extends Variant2>(variant: V, face: Record<Tone2, string>) {
  return TONES_2.map(tone => ({ variant, tone, className: `rounded-md p-16 ${face[tone]}` }));
}

// Sections are separated by space and grouping, not lines (owner 2026-10-27): ghost (default) has no hairline, and a section
// that follows another section sits 12px further down. outline adds a hairline above every section that follows another
// section (the tone takes its -edge). The panel emphases put each section on its own panel with a 16px padding: soft on the
// sunken (or wash) panel, subtle the same panel plus a 1px inside edge (the tone border for neutral), solid the surface with
// a subtle edge (neutral) or the wash (status). ghost with a tone colours the section titles.
export const formLayoutSectionVariants = cva('flex flex-wrap gap-x-24 gap-y-12 [[data-slot=form-layout-section]+&]:mt-12', {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
  },
  compoundVariants: [
    ...faces('solid', SOLID),
    ...TONES_2.map(tone => ({ variant: 'subtle' as const, tone, className: `rounded-md p-16 ${PANEL[tone]} ${subtleEdgeClass[tone]}` })),
    ...faces('soft', PANEL),
    ...TONES_2.map(tone => ({
      variant: 'outline' as const,
      tone,
      className: `[[data-slot=form-layout-section]+&]:border-t [[data-slot=form-layout-section]+&]:pt-20 ${OUTLINE_RULE[tone]}`,
    })),
    ...TONES_2.map(tone => ({ variant: 'ghost' as const, tone, className: TITLE[tone] })),
  ],
  defaultVariants: { tone: 'neutral', variant: 'ghost' },
});
