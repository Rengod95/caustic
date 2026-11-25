import { cva } from 'class-variance-authority';

// Chip (2.0). Emphasis (variant) and status hue (tone) share one matrix; the state layers come last.
// Rest: solid = ink (surface-inverse, text-inverse); soft = surface-muted; outline = inner 1px edge (shadow-edge, or the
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
        soft: 'bg-surface-muted text-text disabled:bg-surface-muted disabled:shadow-none',
        outline: 'bg-transparent text-text shadow-edge focus-visible:shadow-[inset_0_0_0_1px_var(--color-border),var(--cs-focus)] disabled:bg-transparent disabled:shadow-[inset_0_0_0_1px_var(--color-border-subtle)]',
        solid: 'bg-surface-inverse text-text-inverse aria-pressed:not-disabled:bg-[linear-gradient(var(--color-fill-hover),var(--color-fill-hover))] disabled:bg-surface-muted disabled:shadow-none [&_[data-slot=chip-count]]:text-inherit',
        ghost: 'bg-transparent text-text disabled:bg-transparent disabled:shadow-none',
        dashed: 'bg-transparent text-text-tertiary outline outline-1 outline-dashed outline-border-strong -outline-offset-1 disabled:bg-transparent disabled:outline-border-subtle',
        surface: 'bg-surface text-text shadow-edge focus-visible:shadow-[inset_0_0_0_1px_var(--color-border),var(--cs-focus)] disabled:bg-surface-muted disabled:shadow-none',
      },
      tone: { neutral: '', success: '', warning: '', danger: '', info: '' },
      size: {
        xs: 'h-control-xs gap-6 text-caption font-medium',
        sm: 'h-control-sm gap-6 text-small font-medium',
      },
      // The token form (any corner below full) pads 8px at the start and 6px at the end, where the × sits.
      token: { true: 'pl-8 pr-6', false: 'px-8' },
      // Set by Chip: a chip is a button (onClick, pressed or defaultPressed) or a static span.
      interactive: { true: 'cursor-pointer press', false: '' },
    },
    compoundVariants: [
      // Neutral: soft, outline, dashed and ghost invert on; surface inverts in every tone (below).
      { variant: ['soft', 'outline', 'dashed', 'ghost'], tone: 'neutral', className: inverted },
      { variant: 'surface', className: inverted },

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
    ],
    defaultVariants: { variant: 'soft', tone: 'neutral', size: 'sm', token: false, interactive: false },
  },
);

export const chipIconVariants = cva('inline-flex shrink-0 [&_svg]:size-full', {
  // The pill icon (a status tick, a plus) sits 2px further from its label; the token icon is 13px and dims with the label.
  variants: { token: { true: 'size-chip-icon text-text-tertiary in-disabled:text-text-disabled', false: 'me-2 size-icon-xs' } },
  defaultVariants: { token: false },
});

/** Leading check of an on toggle chip: sized like the icon, in the chip's own text colour (currentColor), 2px more room before the label. */
export const chipCheckVariants = cva('me-2 inline-flex shrink-0 animate-pop [&_svg]:size-full', {
  variants: { token: { true: 'size-chip-icon', false: 'size-icon-xs' } },
  defaultVariants: { token: false },
});

/** The × target: fully round on the pill, concentric with its end; xs radius on the token form. */
export const chipRemoveVariants = cva(
  'inline-grid size-icon-md shrink-0 place-items-center text-text-tertiary outline-none transition-control press-sm hover:bg-fill-hover hover:text-text focus-visible:shadow-focus [&_svg]:size-icon-xs',
  {
    variants: { token: { true: 'rounded-xs', false: 'rounded-full' } },
    defaultVariants: { token: false },
  },
);

/** Trailing count: the tertiary text colour, 2px more room after the label. On an ink chip it inherits the on colour. */
export const chipCountVariants = cva('ms-2 tabular-nums text-text-tertiary in-disabled:text-text-disabled');
