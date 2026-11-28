import { cva } from 'class-variance-authority';
import { blockRadiusClass, type BlockRadius } from '../../lib/common-props.ts';
import type { ClassProp } from '../../lib/cva-types.ts';

// The card: clipped, code voice. variant is the card emphasis and has two values: outline (the default) is the surface with
// a 1px inset border-subtle edge; ghost has neither fill nor edge. The card takes no status colour of its own. radius is the
// card corner (BlockRadius, md by default). size steps the line height and the code type. The diff tints are status washes:
// success for added, danger for removed, the sign in the matching text colour. Radius is a variant too.
export const codeDiffVariants: (props?: ({ variant?: "outline" | "ghost" | null | undefined; size?: "md" | "sm" | "lg" | "xs" | null | undefined; radius?: BlockRadius | null | undefined } & ClassProp) | undefined) => string = cva('m-0 max-w-full min-w-0 overflow-hidden font-mono text-text', {
  variants: {
    variant: {
      outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)] [--code-diff-edge:var(--cs-color-border-subtle)]',
      ghost: 'bg-transparent [--code-diff-edge:transparent]',
    },
    size: { xs: 'font-mono text-code-sm', sm: 'font-mono text-code-sm', md: 'font-mono text-code', lg: 'font-mono text-code' },
    radius: blockRadiusClass,
  },
  defaultVariants: { variant: 'outline', size: 'md', radius: 'md' },
});

/** The header: a raised control band (surface.raised over the hairline) so the file name and review actions read apart from
 *  the code. One fixed-height line, never wrapped: the file name, the counts and the actions are centred on it, the file
 *  name truncates first, and the actions sit together at the end (a review file strip: path and counts on the
 *  left, actions on the right). Its fill would cover the card's inset edge, so it redraws that edge on its top and sides
 *  (--code-diff-edge, set by the card) and inherits the card's top corners. */
export const codeDiffHeader: (props?: ClassProp | undefined) => string = cva([
  'flex h-field-sm items-center gap-8 rounded-t-[inherit] border-b border-border-subtle bg-surface-raised pl-12 pr-6 font-ui text-small text-text',
  'shadow-[inset_0_1px_0_var(--code-diff-edge,transparent),inset_1px_0_0_var(--code-diff-edge,transparent),inset_-1px_0_0_var(--code-diff-edge,transparent)]',
]);

export const codeDiffIcon: (props?: ClassProp | undefined) => string = cva('inline-flex size-icon-sm shrink-0 text-text-secondary [&_svg]:size-full');

export const codeDiffFilename: (props?: ClassProp | undefined) => string = cva('min-w-0 truncate font-mono text-small text-text');

export const codeDiffStatAdd: (props?: ClassProp | undefined) => string = cva('shrink-0 font-mono text-code-sm font-normal tabular-nums text-success-text');

export const codeDiffStatDel: (props?: ClassProp | undefined) => string = cva('shrink-0 font-mono text-code-sm font-normal tabular-nums text-danger-text');

/** The review buttons as one group at the end of the header, 4 apart, both Button xs (24) centred in the 36 band. */
export const codeDiffActions: (props?: ClassProp | undefined) => string = cva('ms-auto flex shrink-0 items-center gap-4 ps-4');

export const codeDiffBody: (props?: ClassProp | undefined) => string = cva('m-0 overflow-x-auto py-6 outline-none focus-visible:shadow-focus');

/** One line: grid 34 / 16 / 1fr plus a 12px end track, no wrap; 20px high at md, stepping with the CodeDiff size. */
export const codeDiffLine: (props?: ({ kind?: "context" | "add" | "remove" | null | undefined; lineSize?: "md" | "sm" | "lg" | "xs" | null | undefined } & ClassProp) | undefined) => string = cva(
  'group/line relative grid grid-cols-[calc(var(--spacing)*34)_calc(var(--spacing)*16)_1fr_calc(var(--spacing)*12)] whitespace-pre font-mono text-text',
  {
    variants: {
      kind: { context: '', add: 'bg-success-wash', remove: 'bg-danger-wash' },
      lineSize: { xs: 'h-16 font-mono text-code-sm', sm: 'h-line-body font-mono text-code-sm', md: 'h-20 font-mono text-code', lg: 'h-24 font-mono text-code' },
    },
    defaultVariants: { kind: 'context', lineSize: 'md' },
  },
);

/** The hunk: a block of lines under its own header band. */
export const codeDiffHunk: (props?: ClassProp | undefined) => string = cva('block');

/** The hunk header: an inset band (bg.sunken) with the hunk range in mono tertiary and the hunk's own review actions at the end. */
export const codeDiffHunkHeader: (props?: ClassProp | undefined) => string = cva('flex min-h-32 flex-wrap items-center gap-x-8 gap-y-4 whitespace-normal bg-bg-sunken py-2 pl-12 pr-8 font-mono text-code-sm text-text-tertiary');

export const codeDiffHunkActions: (props?: ClassProp | undefined) => string = cva('ms-auto flex shrink-0 items-center gap-2 font-ui');

/** A review comment under a line: raised, in the interface voice, aligned with the code past the number and sign columns (34 + 16, rounded to 48). */
export const codeDiffComment: (props?: ClassProp | undefined) => string = cva('block whitespace-normal border-y border-border-subtle bg-surface-raised py-8 pl-48 pr-12 font-ui text-small font-medium text-text');

export const codeDiffCommentAuthor: (props?: ClassProp | undefined) => string = cva('me-6 font-medium');

/** The add-comment button over the line number: hidden until the line is hovered or the button has focus (always shown without hover). */
export const codeDiffCommentAdd: (props?: ClassProp | undefined) => string = cva('absolute start-4 top-1/2 inline-flex size-16 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xs bg-surface-inverse text-text-inverse opacity-0 outline-none transition-control focus-visible:opacity-100 focus-visible:shadow-focus group-hover/line:opacity-100 [@media(hover:none)]:opacity-100 [&_svg]:size-icon-sm');

export const codeDiffNumber: (props?: ClassProp | undefined) => string = cva('select-none pr-8 text-right text-text-tertiary before:content-[attr(data-line)]');

/** Sign column: on changed lines the + / − are semibold in the status text colour, so a change is found at a glance. The
 *  tints are washes, so the sign takes the darker text step of the same status. */
export const codeDiffSign: (props?: ({ kind?: "context" | "add" | "remove" | null | undefined } & ClassProp) | undefined) => string = cva('select-none text-center', {
  variants: { kind: { context: '', add: 'font-semibold text-success-text', remove: 'font-semibold text-danger-text' } },
  defaultVariants: { kind: 'context' },
});

export const codeDiffContent: (props?: ClassProp | undefined) => string = cva('');

export const codeDiffToken: (props?: ({ syntax?: "string" | "property" | "keyword" | "comment" | null | undefined } & ClassProp) | undefined) => string = cva('', {
  variants: {
    syntax: { keyword: 'text-syntax-keyword', string: 'text-syntax-string', property: 'text-syntax-property', comment: 'text-syntax-comment' },
  },
  defaultVariants: { syntax: 'keyword' },
});
