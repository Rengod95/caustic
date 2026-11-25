import { cva } from 'class-variance-authority';

// ColorPicker.Plane. Common props of the part (lib/common-props.ts): variant = the frame around the paint (axis frame:
// outline, the default, is the 1px inset edge; solid a 2px edge; soft a 3px mat; ghost none), tone = the frame colour
// (axis frameTone: neutral = swatch.edge / neutral slots), size = the thumb (thumbSize below; the plane height stays
// size-color-plane-h); radius / shadow are applied by ColorPickerPlane with radiusClass / shadowClass after these classes.
// The axes have their own names so they do not shadow the ColorPicker root axes. The paint itself never changes.
export const colorPickerPlaneVariants = cva(
  [
    'group/plane relative h-color-plane-h w-full cursor-crosshair touch-none select-none overflow-hidden rounded-md',
    'bg-[linear-gradient(0deg,var(--cs-color-media-shade),transparent),linear-gradient(90deg,var(--cs-color-media-on),var(--plane-color))]',
    'data-[disabled]:pointer-events-none data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]',
  ],
  {
    variants: {
      frame: { outline: '', solid: '', soft: '', ghost: '' },
      frameTone: { neutral: '', accent: '', success: '', warning: '', danger: '', info: '', agent: '' },
    },
    compoundVariants: [
      { frame: 'outline', frameTone: 'neutral', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-swatch-edge)]' },
      { frame: 'outline', frameTone: 'accent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { frame: 'outline', frameTone: 'success', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-success-edge)]' },
      { frame: 'outline', frameTone: 'warning', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-warning-edge)]' },
      { frame: 'outline', frameTone: 'danger', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-danger-edge)]' },
      { frame: 'outline', frameTone: 'info', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-info-edge)]' },
      { frame: 'outline', frameTone: 'agent', className: 'shadow-[inset_0_0_0_1px_var(--cs-color-border)]' },
      { frame: 'solid', frameTone: 'neutral', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-text-tertiary)]' },
      { frame: 'solid', frameTone: 'accent', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-text)]' },
      { frame: 'solid', frameTone: 'success', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-success)]' },
      { frame: 'solid', frameTone: 'warning', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-warning)]' },
      { frame: 'solid', frameTone: 'danger', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-danger)]' },
      { frame: 'solid', frameTone: 'info', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-info)]' },
      { frame: 'solid', frameTone: 'agent', className: 'shadow-[inset_0_0_0_2px_var(--cs-color-text-tertiary)]' },
      { frame: 'soft', frameTone: 'neutral', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-fill-pressed)]' },
      { frame: 'soft', frameTone: 'accent', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-surface-muted)]' },
      { frame: 'soft', frameTone: 'success', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-success-wash)]' },
      { frame: 'soft', frameTone: 'warning', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-warning-wash)]' },
      { frame: 'soft', frameTone: 'danger', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-danger-wash)]' },
      { frame: 'soft', frameTone: 'info', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-info-wash)]' },
      { frame: 'soft', frameTone: 'agent', className: 'shadow-[inset_0_0_0_calc(var(--spacing) * 3)_var(--cs-color-surface-muted)]' },
    ],
    defaultVariants: { frame: 'outline', frameTone: 'neutral' },
  },
);

export const colorPickerPlaneThumbVariants = cva(
  [
    'pointer-events-none absolute top-(--plane-y) left-(--plane-x) -translate-1/2 rounded-full',
    // A 1.5px media.on ring (owner 2026-10-27: thinner than the 2.5px specimen ring) and the stronger thumb shadow
    // (thumb + thumb-sm), so the thumb still separates from any picked colour.
    'border-[calc(var(--spacing) * 1.5)] border-media-on bg-(--plane-picked) shadow-[var(--cs-elevation-thumb),var(--cs-elevation-thumb-sm)] outline-none',
    'focus-visible:shadow-focus in-data-[disabled]:border-border-subtle',
  ],
  {
    // The thumb steps with the size (ColorPickerPlane passes it): 12 · 14 · 16 · 20. While the plane is pressed (a drag) it
    // grows one step (16 · 18 · 20 · 24) so the picked colour shows around the pointer.
    variants: {
      thumbSize: {
        xs: 'size-icon-xs group-active/plane:size-icon-md',
        sm: 'size-icon-sm group-active/plane:size-18',
        md: 'size-icon-md group-active/plane:size-icon-lg',
        lg: 'size-icon-lg group-active/plane:size-icon-xl',
      },
    },
    defaultVariants: { thumbSize: 'md' },
  },
);
