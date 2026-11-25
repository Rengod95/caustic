import { cva } from 'class-variance-authority';
import { gap2Class, radius2Class, subtleEdgeClass, type BlockRadius2, type Tone2 } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). The inline surface is the List surface: a surface fill with a 1px inset border-subtle hairline, no
// elevation, never glass (P1). The variant is the surface emphasis and the tone its colour (D8 2-1):
//   solid    surface, no edge (hued: the tone edge)
//   subtle   soft face with a 1px inside edge (neutral: border)
//   soft     soft face (neutral: surface-muted), no edge
//   outline  surface with the hairline (hued: the tone edge); the default
//   ghost    no fill or edge; the row dividers stay
// gap is the space between the rows; auto keeps them flush, divided by the hairlines.

/** @deprecated 1.0 tones with no 2.0 name, read as ink (neutral). Removed in phase 5. */
export type ListDescriptionLegacyTone = 'accent' | 'agent';
/** @deprecated 1.0 radius names, mapped to the nearest 2.0 container radius (2xs→xs, 2xl→md, 3xl→lg, 4xl→xl; a full pill reads as xl). Removed in phase 5. */
export type ListDescriptionLegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';

export function toListDescriptionTone(tone: Tone2 | ListDescriptionLegacyTone | undefined): Tone2 | undefined {
  switch (tone) {
    case 'accent':
    case 'agent':
      return 'neutral';
    default:
      return tone;
  }
}

export function toListDescriptionRadius(radius: BlockRadius2 | ListDescriptionLegacyRadius | undefined): BlockRadius2 | undefined {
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

/** The surface. Its face and edge come from variant × tone; each combination sets one face and at most one edge. */
export const listDescriptionVariants = cva('m-0 grid w-full overflow-hidden font-ui text-text', {
  variants: {
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    variant: {
      solid: 'bg-surface',
      subtle: '',
      soft: '',
      outline: 'bg-surface',
      ghost: 'bg-transparent',
    },
    // Space between the rows (D8 gap). auto keeps them flush; the hairlines divide them.
    gap: gap2Class,
    // The term column width (--cs-size-list-term, 140 by default). sm 96 · md 128 · lg 160, built from the space tokens.
    termWidth: {
      auto: '',
      sm: '[--cs-size-list-term:var(--cs-space-96)]',
      md: '[--cs-size-list-term:calc(var(--cs-space-96)+var(--cs-space-32))]',
      lg: '[--cs-size-list-term:calc(var(--cs-space-96)+var(--cs-space-64))]',
    },
    // flush: the rows lose their inline padding so the term lines up with the surrounding page content (settings screens).
    flush: { true: '[&_[data-slot=list-description-row]]:px-0', false: '' },
  },
  compoundVariants: [
    // solid × tone: the surface with a tone edge
    { variant: 'solid', tone: 'success', className: subtleEdgeClass.success },
    { variant: 'solid', tone: 'warning', className: subtleEdgeClass.warning },
    { variant: 'solid', tone: 'danger', className: subtleEdgeClass.danger },
    { variant: 'solid', tone: 'info', className: subtleEdgeClass.info },
    // subtle × tone: the soft face with a 1px inside edge
    { variant: 'subtle', tone: 'neutral', className: ['bg-surface-muted', subtleEdgeClass.neutral] },
    { variant: 'subtle', tone: 'success', className: ['bg-success-wash', subtleEdgeClass.success] },
    { variant: 'subtle', tone: 'warning', className: ['bg-warning-wash', subtleEdgeClass.warning] },
    { variant: 'subtle', tone: 'danger', className: ['bg-danger-wash', subtleEdgeClass.danger] },
    { variant: 'subtle', tone: 'info', className: ['bg-info-wash', subtleEdgeClass.info] },
    // soft × tone: the soft face, no edge
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    // outline × tone: the List hairline (neutral) or the tone edge
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'success', className: subtleEdgeClass.success },
    { variant: 'outline', tone: 'warning', className: subtleEdgeClass.warning },
    { variant: 'outline', tone: 'danger', className: subtleEdgeClass.danger },
    { variant: 'outline', tone: 'info', className: subtleEdgeClass.info },
  ],
  defaultVariants: { tone: 'neutral', variant: 'outline', gap: 'auto', termWidth: 'auto', flush: false },
});

/** Radius of the surface (BlockRadius2), applied after its classes. Unset keeps md, the List surface corner. */
export const listDescriptionFrameVariants = cva('', {
  variants: { radius: radius2Class },
  defaultVariants: { radius: 'md' },
});

/** One term/value group; size steps the minimum height, the padding and the type (md = 44px / body, today). A hovered row
 *  takes a full-width fill-hover band (owner 2026-10-28, A) so the eye keeps the term and its value together on a wide
 *  list; the surface clips the band at its corners. */
export const listDescriptionRow = cva(
  [
    'group grid grid-cols-[var(--cs-size-list-term)_minmax(0,1fr)_auto] items-center gap-12 font-ui text-text',
    'transition-colors duration-quick ease-standard hover:bg-fill-hover',
    'not-first:border-t not-first:border-border-subtle',
    'max-[480px]:grid-cols-[1fr_auto]',
  ],
  {
    variants: {
      size: {
        xs: 'min-h-control-lg px-12 py-4 text-small font-medium',
        sm: 'min-h-field-sm px-12 py-4 text-body',
        md: 'min-h-field-lg px-14 py-6 text-body',
        lg: 'min-h-control-2xl px-16 py-8 text-body font-medium',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

export const listDescriptionTerm = cva('m-0 font-ui text-text-tertiary max-[480px]:col-span-full');

export const listDescriptionValue = cva('m-0 flex min-w-0 items-center gap-12 text-text col-span-2', {
  variants: { mono: { true: 'font-mono text-code', false: 'font-ui' } },
  defaultVariants: { mono: false },
});

export const listDescriptionValueText = cva('block min-w-0 flex-1 truncate');

export const listDescriptionAction = cva(
  'flex flex-none items-center opacity-0 transition-control group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100',
);
