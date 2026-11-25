import { cva } from 'class-variance-authority';
import { radius2Class, shadow2Class, subtleEdgeClass } from '../../lib/common-props.ts';

/**
 * The key-hint strip at the bottom of the canvas (FOUNDATION 2.0, D8). The strip is one opaque floating capsule: no glass,
 * no translucent fill, one height shadow. Common props (lib/common-props.ts); each axis' default is the own look:
 *   variant  solid = raised fill with the height shadow (default); in a status tone, the tone wash.
 *            subtle = the soft face with a 1px inside edge (the tone's edge, border for neutral); soft = the soft face;
 *            outline = no fill and a 1px edge; ghost = no strip (the hints float on the canvas).
 *   tone     the status colour of the face, the edge or the wash.
 *   radius / shadow the strip: md corner (14px) and the md height shadow by default.
 *   size     height, padding, gap and type: xs 24 / 10 / caption, sm 28 / 12 / small, md 32 / 16 / small (default), lg 40 / 20 / body.
 *            The gap between hints is wide (owner 2026-10-27) so each key reads with its own word.
 */
export const canvasHintVariants = cva('animate-enter enter-scale relative flex items-center whitespace-nowrap text-text-secondary', {
  variants: {
    variant: { solid: '', subtle: '', soft: '', outline: '', ghost: '' },
    tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
    radius: radius2Class,
    shadow: shadow2Class,
    size: {
      xs: 'h-control-sm gap-10 px-8 text-caption',
      sm: 'h-control-md gap-12 px-10 text-small',
      md: 'h-control-lg gap-16 px-12 text-small',
      lg: 'h-control-xl gap-20 px-14 text-body',
    },
  },
  compoundVariants: [
    // The strip is opaque: neutral solid is the raised surface, a status tone solid is its wash.
    { variant: 'solid', tone: 'neutral', className: 'bg-surface-raised' },
    { variant: 'solid', tone: 'success', className: 'bg-success-wash' },
    { variant: 'solid', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'solid', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'solid', tone: 'info', className: 'bg-info-wash' },
    { variant: 'soft', tone: 'neutral', className: 'bg-surface-muted' },
    { variant: 'soft', tone: 'success', className: 'bg-success-wash' },
    { variant: 'soft', tone: 'warning', className: 'bg-warning-wash' },
    { variant: 'soft', tone: 'danger', className: 'bg-danger-wash' },
    { variant: 'soft', tone: 'info', className: 'bg-info-wash' },
    { variant: 'subtle', tone: 'neutral', className: `bg-surface-muted ${subtleEdgeClass.neutral}` },
    { variant: 'subtle', tone: 'success', className: `bg-success-wash ${subtleEdgeClass.success}` },
    { variant: 'subtle', tone: 'warning', className: `bg-warning-wash ${subtleEdgeClass.warning}` },
    { variant: 'subtle', tone: 'danger', className: `bg-danger-wash ${subtleEdgeClass.danger}` },
    { variant: 'subtle', tone: 'info', className: `bg-info-wash ${subtleEdgeClass.info}` },
    { variant: 'outline', tone: 'neutral', className: `bg-transparent ${subtleEdgeClass.neutral}` },
    { variant: 'outline', tone: 'success', className: `bg-transparent ${subtleEdgeClass.success}` },
    { variant: 'outline', tone: 'warning', className: `bg-transparent ${subtleEdgeClass.warning}` },
    { variant: 'outline', tone: 'danger', className: `bg-transparent ${subtleEdgeClass.danger}` },
    { variant: 'outline', tone: 'info', className: `bg-transparent ${subtleEdgeClass.info}` },
    { variant: 'ghost', className: 'bg-transparent shadow-none' },
  ],
  defaultVariants: { variant: 'solid', tone: 'neutral', radius: 'md', shadow: 'md', size: 'md' },
});
