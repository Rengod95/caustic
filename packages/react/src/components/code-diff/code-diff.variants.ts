import { cva } from 'class-variance-authority';
import { subtleEdgeClass, type BlockRadius2, type Shadow2, type Tone2 } from '../../lib/common-props.ts';

// The card: clipped, mono voice (P4). Foundation 2.0 (D8). variant is the card emphasis: outline (the default) is the surface
// with a 1px inset edge in the tone (neutral: border-subtle); subtle is the soft face with the same edge drawn in the tone
// (neutral: border); soft is the track (fill-pressed) or the tone wash, no edge; solid is the raised surface, no edge; ghost
// has neither. tone colours the edge (outline, subtle) or the face (soft). radius is the card corner (BlockRadius2, md by
// default). size steps the line height and the code type. The diff tints are status washes: success for added, danger
// for removed, the sign in the matching text colour. Radius and shadow are applied by CodeDiff after these classes.
export const codeDiffVariants = cva('m-0 max-w-full min-w-0 overflow-hidden font-mono text-text', {
  variants: {
    variant: {
      solid: 'bg-surface-raised [--code-diff-edge:transparent]',
      subtle: '',
      soft: 'bg-fill-pressed [--code-diff-edge:transparent]',
      outline: 'bg-surface',
      ghost: 'bg-transparent [--code-diff-edge:transparent]',
    },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    size: { xs: 'font-mono text-code-sm', sm: 'font-mono text-code-sm', md: 'font-mono text-code', lg: 'font-mono text-code' },
    radius: { none: 'rounded-none', xs: 'rounded-xs', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl' },
  },
  compoundVariants: [
    { variant: 'outline', tone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] [--code-diff-edge:var(--cs-color-border-subtle)]' },
    { variant: 'outline', tone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)] [--code-diff-edge:var(--cs-color-success-edge)]' },
    { variant: 'outline', tone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)] [--code-diff-edge:var(--cs-color-warning-edge)]' },
    { variant: 'outline', tone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)] [--code-diff-edge:var(--cs-color-danger-edge)]' },
    { variant: 'outline', tone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)] [--code-diff-edge:var(--cs-color-info-edge)]' },
    { variant: 'subtle', tone: 'neutral', className: `bg-fill-pressed ${subtleEdgeClass.neutral} [--code-diff-edge:var(--cs-color-border)]` },
    { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success} [--code-diff-edge:var(--cs-color-success-edge)]` },
    { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning} [--code-diff-edge:var(--cs-color-warning-edge)]` },
    { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger} [--code-diff-edge:var(--cs-color-danger-edge)]` },
    { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info} [--code-diff-edge:var(--cs-color-info-edge)]` },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
  ],
  defaultVariants: { variant: 'outline', tone: 'neutral', size: 'md', radius: 'md' },
});

/** The header: a raised control band (surface.raised over the hairline) so the file name and review actions read apart from
 *  the code. Its fill would cover the card's inset edge, so it redraws that edge on its top and sides (--code-diff-edge, set
 *  by the card) and inherits the card's top corners. */
export const codeDiffHeader = cva([
  'flex min-h-tab-h flex-wrap items-center gap-x-8 gap-y-4 rounded-t-[inherit] border-b border-border-subtle bg-surface-raised py-4 pl-12 pr-8 font-ui text-small text-text',
  'shadow-[inset_0_1px_0_var(--code-diff-edge,transparent),inset_1px_0_0_var(--code-diff-edge,transparent),inset_-1px_0_0_var(--code-diff-edge,transparent)]',
]);

export const codeDiffIcon = cva('inline-flex size-icon-sm shrink-0 text-text-secondary [&_svg]:size-full');

export const codeDiffFilename = cva('min-w-0 break-all font-mono text-small text-text');

export const codeDiffStatAdd = cva('font-mono text-code-sm font-normal text-success-text');

export const codeDiffStatDel = cva('font-mono text-code-sm font-normal text-danger-text');

export const codeDiffActions = cva('ms-auto flex shrink-0 items-center gap-2');

export const codeDiffBody = cva('m-0 overflow-x-auto py-6 outline-none focus-visible:shadow-focus');

/** One line: grid 34 / 16 / 1fr plus a 12px end track, no wrap; 20px high at md, stepping with the CodeDiff size. */
export const codeDiffLine = cva(
  'group/line relative grid grid-cols-[calc(var(--spacing) * 34)_calc(var(--spacing) * 16)_1fr_calc(var(--spacing) * 12)] whitespace-pre font-mono text-text',
  {
    variants: {
      kind: { context: '', add: 'bg-success-wash', remove: 'bg-danger-wash' },
      lineSize: { xs: 'h-16 font-mono text-code-sm', sm: 'h-18 font-mono text-code-sm', md: 'h-20 font-mono text-code', lg: 'h-24 font-mono text-code' },
    },
    defaultVariants: { kind: 'context', lineSize: 'md' },
  },
);

/** The hunk: a block of lines under its own header band. */
export const codeDiffHunk = cva('block');

/** The hunk header: an inset band (bg.sunken) with the hunk range in mono tertiary and the hunk's own review actions at the end. */
export const codeDiffHunkHeader = cva('flex min-h-32 flex-wrap items-center gap-x-8 gap-y-4 whitespace-normal bg-bg-sunken py-2 pl-12 pr-8 font-mono text-code-sm text-text-tertiary');

export const codeDiffHunkActions = cva('ms-auto flex shrink-0 items-center gap-2 font-ui');

/** A review comment under a line: raised, in the interface voice, aligned with the code past the number and sign columns (34 + 16, rounded to 48). */
export const codeDiffComment = cva('block whitespace-normal border-y border-border-subtle bg-surface-raised py-8 pl-48 pr-12 font-ui text-small font-medium text-text');

export const codeDiffCommentAuthor = cva('me-6 font-medium');

/** The add-comment button over the line number: hidden until the line is hovered or the button has focus (always shown without hover). */
export const codeDiffCommentAdd = cva('absolute start-4 top-1/2 inline-flex size-16 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xs bg-surface-inverse text-text-inverse opacity-0 outline-none transition-control focus-visible:opacity-100 focus-visible:shadow-focus group-hover/line:opacity-100 [@media(hover:none)]:opacity-100 [&_svg]:size-icon-sm');

export const codeDiffNumber = cva('select-none pr-8 text-right text-text-tertiary before:content-[attr(data-line)]');

/** Sign column: on changed lines the + / − are semibold in the status text colour, so a change is found at a glance. The
 *  tints are washes, so the sign takes the darker text step of the same status. */
export const codeDiffSign = cva('select-none text-center', {
  variants: { kind: { context: '', add: 'font-semibold text-success-text', remove: 'font-semibold text-danger-text' } },
  defaultVariants: { kind: 'context' },
});

export const codeDiffContent = cva('');

export const codeDiffToken = cva('', {
  variants: {
    syntax: { keyword: 'text-syntax-keyword', string: 'text-syntax-string', property: 'text-syntax-property', comment: 'text-syntax-comment' },
  },
  defaultVariants: { syntax: 'keyword' },
});

// ───────────────────────── 1.0 values still accepted (deprecated, removed in phase 5)

/** accent and agent have no 2.0 name: they read as ink (neutral). */
export type LegacyTone = 'accent' | 'agent';
/** 1.0 radius names with no 2.0 container name: 2xs→xs, 2xl→md, 3xl→lg; 4xl and full read as the largest card corner, xl. */
export type LegacyRadius = '2xs' | '2xl' | '3xl' | '4xl' | 'full';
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

export function toBlockRadius2(radius: BlockRadius2 | LegacyRadius | undefined): BlockRadius2 | undefined {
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
