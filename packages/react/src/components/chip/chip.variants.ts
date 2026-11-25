import { cva } from 'class-variance-authority';
import { subtleEdgeClass } from '../../lib/common-props.ts';

// Chip (2.0). Emphasis (variant) and status hue (tone) share one matrix; the state layers come last.
// Rest: solid = ink (surface-inverse, text-inverse); subtle = soft (surface-muted) plus a 1px inside edge in the tone
// (border when neutral); soft = surface-muted; outline = inner 1px edge (shadow-edge, or the
// tone's -edge); ghost = no fill or edge; dashed = dashed outline (border-strong, or the tone's -edge); surface = surface
// with a hairline edge (the token form's face).
// On (aria-pressed): a neutral chip inverts to ink and drops its edge, like a selected item; surface inverts in every tone.
// A hued chip keeps its hue: soft and ghost take the wash, outline takes the wash and a 1.5px mark edge, dashed takes the
// wash and mark dashes. Every on chip also draws a leading check (chip.tsx).
// Hover and press are the translucent fill-hover and fill-pressed layers, drawn as a background image over the face so the
// face colour stays under them. Only interactive chips (buttons) react to the pointer.
// Disabled is a colour, not opacity: the tone drops out. Disabled rules come after the rest of each variant.

// Neutral on: the ink inversion. The count inherits the on text colour.
const inverted = 'aria-pressed:not-disabled:bg-surface-inverse aria-pressed:not-disabled:text-text-inverse aria-pressed:not-disabled:shadow-none aria-pressed:not-disabled:outline-transparent aria-pressed:not-disabled:[&_[data-slot=chip-count]]:text-inherit aria-pressed:not-disabled:focus-visible:shadow-focus';

export const chipVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center whitespace-nowrap align-middle select-none font-ui transition-control',
    'outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:text-text-disabled',
  ],
  {
    variants: {
      variant: {
        subtle: 'bg-surface-muted text-text disabled:bg-surface-muted disabled:shadow-none disabled:inset-ring-transparent',
        soft: 'bg-surface-muted text-text disabled:bg-surface-muted disabled:shadow-none',
        outline: 'bg-transparent text-text shadow-edge focus-visible:shadow-[inset_0_0_0_1px_var(--color-border),var(--cs-focus)] disabled:bg-transparent disabled:shadow-[inset_0_0_0_1px_var(--color-border-subtle)]',
        solid: 'bg-surface-inverse text-text-inverse aria-pressed:not-disabled:bg-[linear-gradient(var(--color-fill-hover),var(--color-fill-hover))] disabled:bg-surface-muted disabled:shadow-none [&_[data-slot=chip-count]]:text-inherit',
        ghost: 'bg-transparent text-text disabled:bg-transparent disabled:shadow-none',
        dashed: 'bg-transparent text-text-tertiary outline outline-1 outline-dashed outline-border-strong -outline-offset-1 disabled:bg-transparent disabled:outline-border-subtle',
        surface: 'bg-surface text-text shadow-edge focus-visible:shadow-[inset_0_0_0_1px_var(--color-border),var(--cs-focus)] disabled:bg-surface-muted disabled:shadow-none',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      // The tag scale (D8, shared with Badge): height control-xs…lg 20 / 24 / 28 / 32, text caption / small / body / body,
      // inline padding 6 / 8 / 10 / 12, gap 4 / 4 / 6 / 6. Icon boxes: chipIconVariants.
      size: {
        xs: 'h-control-xs gap-4 px-6 text-caption font-medium',
        sm: 'h-control-sm gap-4 px-8 text-small font-medium',
        md: 'h-control-md gap-6 px-10 text-body font-medium',
        lg: 'h-control-lg gap-6 px-12 text-body font-medium',
      },
      // A removable chip ends on the × target: the end padding is the space that keeps the target concentric (removable
      // compounds below).
      removable: { true: '', false: '' },
      token: { true: '', false: '' },
      // Set by Chip: a chip is a button (onClick, pressed or defaultPressed) or a static span.
      interactive: { true: 'cursor-pointer press', false: '' },
    },
    compoundVariants: [
      // Neutral: subtle, soft, outline, dashed and ghost invert on; surface inverts in every tone (below).
      { variant: ['subtle', 'soft', 'outline', 'dashed', 'ghost'], tone: 'neutral', className: inverted },
      { variant: 'surface', className: inverted },

      // subtle × tone: the soft wash (surface-muted when neutral) with the tone's 1px inside edge at rest. The edge is inset
      // ring, which shadow-none does not clear, so a neutral subtle chip drops it on (inverted) and pressed states itself.
      // A hued subtle chip keeps its edge when on: the check marks the on state.
      { variant: 'subtle', tone: 'neutral', className: `${subtleEdgeClass.neutral} aria-pressed:not-disabled:inset-ring-transparent` },
      { variant: 'subtle', tone: 'success', className: `bg-success-wash text-success-text ${subtleEdgeClass.success}` },
      { variant: 'subtle', tone: 'warning', className: `bg-warning-wash text-warning-text ${subtleEdgeClass.warning}` },
      { variant: 'subtle', tone: 'danger', className: `bg-danger-wash text-danger-text ${subtleEdgeClass.danger}` },
      { variant: 'subtle', tone: 'info', className: `bg-info-wash text-info-text ${subtleEdgeClass.info}` },

      // soft × tone: the wash; on adds the tone's 1px edge.
      { variant: 'soft', tone: 'success', className: 'bg-success-wash text-success-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-success-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-success-edge),var(--cs-focus)]' },
      { variant: 'soft', tone: 'warning', className: 'bg-warning-wash text-warning-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-warning-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-warning-edge),var(--cs-focus)]' },
      { variant: 'soft', tone: 'danger', className: 'bg-danger-wash text-danger-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-danger-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-danger-edge),var(--cs-focus)]' },
      { variant: 'soft', tone: 'info', className: 'bg-info-wash text-info-text aria-pressed:not-disabled:shadow-[inset_0_0_0_1px_var(--color-info-edge)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1px_var(--color-info-edge),var(--cs-focus)]' },

      // outline × tone: the tone's edge at rest; on takes the wash and a 1.5px mark edge.
      { variant: 'outline', tone: 'success', className: 'text-success-text shadow-[inset_0_0_0_1px_var(--color-success-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-success-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-success-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-success)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-success),var(--cs-focus)]' },
      { variant: 'outline', tone: 'warning', className: 'text-warning-text shadow-[inset_0_0_0_1px_var(--color-warning-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-warning-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-warning-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-warning)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-warning),var(--cs-focus)]' },
      { variant: 'outline', tone: 'danger', className: 'text-danger-text shadow-[inset_0_0_0_1px_var(--color-danger-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-danger-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-danger-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-danger)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-danger),var(--cs-focus)]' },
      { variant: 'outline', tone: 'info', className: 'text-info-text shadow-[inset_0_0_0_1px_var(--color-info-edge)] focus-visible:shadow-[inset_0_0_0_1px_var(--color-info-edge),var(--cs-focus)] aria-pressed:not-disabled:bg-info-wash aria-pressed:not-disabled:shadow-[inset_0_0_0_1.5px_var(--color-info)] aria-pressed:not-disabled:focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-info),var(--cs-focus)]' },

      // solid × tone: the status solid with its on text. The on state reads through the pressed layer (base solid).
      { variant: 'solid', tone: 'success', className: 'bg-success-solid text-success-on' },
      { variant: 'solid', tone: 'warning', className: 'bg-warning-solid text-warning-on' },
      { variant: 'solid', tone: 'danger', className: 'bg-danger-solid text-danger-on' },
      { variant: 'solid', tone: 'info', className: 'bg-info-solid text-info-on' },

      // ghost × tone: the tone's text; on takes the wash.
      { variant: 'ghost', tone: 'success', className: 'text-success-text aria-pressed:not-disabled:bg-success-wash' },
      { variant: 'ghost', tone: 'warning', className: 'text-warning-text aria-pressed:not-disabled:bg-warning-wash' },
      { variant: 'ghost', tone: 'danger', className: 'text-danger-text aria-pressed:not-disabled:bg-danger-wash' },
      { variant: 'ghost', tone: 'info', className: 'text-info-text aria-pressed:not-disabled:bg-info-wash' },

      // dashed × tone: dashes in the tone's edge; on takes the wash and the mark dashes.
      { variant: 'dashed', tone: 'success', className: 'text-success-text outline-success-edge aria-pressed:not-disabled:bg-success-wash aria-pressed:not-disabled:outline-success' },
      { variant: 'dashed', tone: 'warning', className: 'text-warning-text outline-warning-edge aria-pressed:not-disabled:bg-warning-wash aria-pressed:not-disabled:outline-warning' },
      { variant: 'dashed', tone: 'danger', className: 'text-danger-text outline-danger-edge aria-pressed:not-disabled:bg-danger-wash aria-pressed:not-disabled:outline-danger' },
      { variant: 'dashed', tone: 'info', className: 'text-info-text outline-info-edge aria-pressed:not-disabled:bg-info-wash aria-pressed:not-disabled:outline-info' },

      // surface × tone: the surface stays neutral; only the text takes the tone (on inverts, above).
      { variant: 'surface', tone: 'success', className: 'text-success-text' },
      { variant: 'surface', tone: 'warning', className: 'text-warning-text' },
      { variant: 'surface', tone: 'danger', className: 'text-danger-text' },
      { variant: 'surface', tone: 'info', className: 'text-info-text' },

      // Hover and press exist only on interactive chips (buttons). The layers are background images, so an on chip keeps
      // its ink or wash under them.
      { interactive: true, className: 'hover:bg-[linear-gradient(var(--color-fill-hover),var(--color-fill-hover))] active:bg-[linear-gradient(var(--color-fill-pressed),var(--color-fill-pressed))]' },
      { interactive: true, variant: 'dashed', tone: 'neutral', className: 'hover:text-text' },

      // Removable: the × target (chipRemoveVariants) sits 2px (xs, sm) or 4px (md, lg) from the end.
      { removable: true, size: 'xs', className: 'pe-2' },
      { removable: true, size: 'sm', className: 'pe-4' },
      { removable: true, size: 'md', className: 'pe-4' },
      { removable: true, size: 'lg', className: 'pe-6' },
    ],
    defaultVariants: { variant: 'soft', tone: 'neutral', size: 'sm', removable: false, token: false, interactive: false },
  },
);

// Icon boxes per size: 12 / 12 / 14 / 16, centred in the control height (the chip is items-center with a fixed height,
// so the icon centre and the text centre meet). The token icon dims with the label.
const iconSize = { xs: 'size-icon-xs', sm: 'size-icon-xs', md: 'size-icon-sm', lg: 'size-icon-md' } as const;

export const chipIconVariants = cva('inline-flex shrink-0 items-center justify-center [&_svg]:size-full', {
  variants: { size: iconSize, token: { true: 'text-text-tertiary in-disabled:text-text-disabled', false: '' } },
  defaultVariants: { size: 'sm', token: false },
});

/** Leading check of an on toggle chip: sized like the icon, in the chip's own text colour (currentColor). */
export const chipCheckVariants = cva('inline-flex shrink-0 items-center justify-center animate-pop [&_svg]:size-full', {
  variants: { size: iconSize },
  defaultVariants: { size: 'sm' },
});

/**
 * The × target. It takes the chip's own text colour (currentColor), so it follows variant and tone: the tone's -text on
 * soft, outline, ghost, dashed and surface, the on colour on solid and on an inverted (pressed) chip. At rest it is dimmed
 * to 64%; hover and press show it at full strength over a tint of the same colour (12% / 20%), which reads on light,
 * dark, wash and solid faces alike. Fully round on the pill, xs radius on the token form; the box is the chip height
 * minus 4px (xs, sm) or 8px (md, lg), the glyph 10 / 12 / 12 / 14.
 */
export const chipRemoveVariants = cva(
  [
    'inline-grid shrink-0 place-items-center text-current opacity-64 outline-none transition-control press-sm',
    'hover:opacity-100 hover:bg-[color-mix(in_oklab,currentColor_12%,transparent)] active:bg-[color-mix(in_oklab,currentColor_20%,transparent)]',
    'focus-visible:opacity-100 focus-visible:shadow-focus in-disabled:opacity-100',
  ],
  {
    variants: {
      size: { xs: 'size-16 [&_svg]:size-10', sm: 'size-20 [&_svg]:size-icon-xs', md: 'size-20 [&_svg]:size-icon-xs', lg: 'size-24 [&_svg]:size-icon-sm' },
      token: { true: 'rounded-xs', false: 'rounded-full' },
    },
    defaultVariants: { size: 'sm', token: false },
  },
);

/** Trailing count: the tertiary text colour, 2px more room after the label. On an ink chip it inherits the on colour. */
export const chipCountVariants = cva('ms-2 tabular-nums text-text-tertiary in-disabled:text-text-disabled');
