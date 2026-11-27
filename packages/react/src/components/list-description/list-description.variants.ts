import { cva } from 'class-variance-authority';
import { radius2Class, subtleEdgeClass } from '../../lib/common-props.ts';

// Foundation 2.0 (D8). The inline surface is the List surface: a surface fill with a 1px inset border-subtle hairline, no
// elevation, never glass (P1). The variant is the surface emphasis; the component has no tone:
//   solid    surface, no edge
//   subtle   soft face with a 1px inside edge (border)
//   soft     soft face (surface-muted), no edge
//   outline  surface with the hairline; the default
//   ghost    no fill or edge; the row dividers stay
// size grows the whole row (minimum height and the padding above and below its separator), not only the text.

/** The surface. Each variant sets one face and at most one edge. */
export const listDescriptionVariants = cva('m-0 grid w-full overflow-hidden font-ui text-text', {
  variants: {
    variant: {
      solid: 'bg-surface',
      subtle: ['bg-surface-muted', subtleEdgeClass.neutral],
      soft: 'bg-surface-muted',
      outline: 'bg-surface shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
      ghost: 'bg-transparent',
    },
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
  defaultVariants: { variant: 'outline', termWidth: 'auto', flush: false },
});

/** Radius of the surface (BlockRadius2), applied after its classes. Unset keeps md, the List surface corner. */
export const listDescriptionFrameVariants = cva('', {
  variants: { radius: radius2Class },
  defaultVariants: { radius: 'md' },
});

/** One term/value group; size steps the minimum height, the padding around the separator and the type (md = 44px / body). A hovered row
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
        sm: 'min-h-field-sm px-12 py-6 text-body',
        md: 'min-h-field-lg px-14 py-8 text-body',
        lg: 'min-h-list-row px-16 py-12 text-body font-medium',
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
