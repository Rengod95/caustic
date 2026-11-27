import { cva } from 'class-variance-authority';
import { radius2Class, shadow2Class, subtleEdgeClass } from '../../lib/common-props.ts';

/**
 * The key-hint strip at the bottom of the canvas (FOUNDATION 2.0, D8). The strip is one opaque floating capsule: no glass,
 * no translucent fill, one height shadow. Common props (lib/common-props.ts); each axis' default is the own look:
 *   variant  solid = raised fill with the height shadow (default).
 *            subtle = the soft face with a 1px inside edge (border); soft = the soft face;
 *            outline = no fill and a 1px edge; ghost = no strip (the hints float on the canvas).
 *   radius / shadow the strip: md corner (14px) and the md height shadow by default.
 *   size     height, padding, gap and type: xs 20 / 6 / caption, sm 24 / 8 / small, md 28 / 10 / small (default), lg 32 / 12 / body.
 *            The gap between hints is wide (owner 2026-10-27) so each key reads with its own word.
 */
export const canvasHintVariants = cva('animate-enter enter-scale relative flex items-center whitespace-nowrap text-text-secondary', {
  variants: {
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    radius: radius2Class,
    shadow: shadow2Class,
    size: {
      xs: 'h-control-xs gap-8 px-6 text-caption',
      sm: 'h-control-sm gap-10 px-8 text-small',
      md: 'h-control-md gap-12 px-10 text-small',
      lg: 'h-control-lg gap-16 px-12 text-body',
    },
  },
  compoundVariants: [
    // The strip is opaque: solid is the raised surface, soft and subtle the muted surface (subtle adds the inside edge).
    { variant: 'solid', className: 'bg-surface-raised' },
    { variant: 'soft', className: 'bg-surface-muted' },
    { variant: 'subtle', className: `bg-surface-muted ${subtleEdgeClass.neutral}` },
    { variant: 'outline', className: `bg-transparent ${subtleEdgeClass.neutral}` },
    { variant: 'ghost', className: 'bg-transparent shadow-none' },
  ],
  defaultVariants: { variant: 'solid', radius: 'md', shadow: 'md', size: 'md' },
});
