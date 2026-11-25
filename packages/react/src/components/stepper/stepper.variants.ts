import { cva, type VariantProps } from 'class-variance-authority';

// The root. tone sets --tone-solid: the colour of the busy glint, the default particles and the lit grooves of variant solid.
// neutral is ink (surface-inverse, the 2.0 emphasis); the status tones take their solid. size sets the type of the names and
// --stepper-line, their line height, which the vertical separator groove centres on. variant checklist makes the root the
// checklist card: the surface, a 6px inset, a 1px gap, clipping the progress edge. Its corner and depth come from stepperChecklistShape.
export const stepperVariants = cva('w-full', {
  variants: {
    tone: {
      neutral: '[--tone-solid:var(--cs-color-surface-inverse)]',
      success: '[--tone-solid:var(--cs-color-success-solid)]',
      warning: '[--tone-solid:var(--cs-color-warning-solid)]',
      danger: '[--tone-solid:var(--cs-color-danger-solid)]',
      info: '[--tone-solid:var(--cs-color-info-solid)]',
    },
    variant: {
      checklist: 'relative grid gap-px overflow-hidden bg-surface p-6 text-text',
    },
    size: {
      xs: '[--stepper-line:18px]',
      sm: '[--stepper-line:18px]',
      md: '[--stepper-line:18px]',
      lg: '[--stepper-line:20px]',
    },
  },
  defaultVariants: { tone: 'neutral', size: 'md' },
});

/**
 * Checklist card shape. radius sets the corner: md (14) is the card default, and the inset rows take sm (14 − 6 = 8).
 * shadow sets the depth: none is the 1px inset edge (shadow-edge), an elevation replaces the edge (one depth cue).
 */
export const stepperChecklistShape = cva('', {
  variants: {
    radius: {
      none: 'rounded-none [--stepper-r:0px]',
      xs: 'rounded-xs [--stepper-r:var(--cs-radius-xs)]',
      sm: 'rounded-sm [--stepper-r:var(--cs-radius-sm)]',
      md: 'rounded-md [--stepper-r:var(--cs-radius-md)]',
      lg: 'rounded-lg [--stepper-r:var(--cs-radius-lg)]',
      xl: 'rounded-xl [--stepper-r:var(--cs-radius-xl)]',
    },
    shadow: { none: 'shadow-edge', sm: 'shadow-sm', md: 'shadow-md', lg: 'shadow-lg' },
  },
  defaultVariants: { radius: 'md', shadow: 'none' },
});

/** The step list: a row of equal columns (horizontal), a column (max-width 420); the 1px-gap checklist otherwise. */
export const stepperSteps = cva('m-0 w-full list-none p-0', {
  variants: {
    layout: {
      horizontal: 'flex min-w-0 items-start',
      vertical: 'grid max-w-stepper-max',
      checklist: 'grid gap-px',
    },
  },
  defaultVariants: { layout: 'horizontal' },
});

// Horizontal: equal columns, the groove rail over the head (8px). A narrow row (data-compact) lets the current column take
// its own width and the others share the rest. Vertical: the 12px rail down the start edge, the text 24px in, 20px between steps.
export const stepperItem = cva('relative min-w-0', {
  variants: {
    orientation: {
      horizontal: 'grid flex-1 basis-0 content-start gap-8 data-[status=current]:in-data-compact:flex-none',
      vertical: 'ps-24 pb-20 last:pb-0',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});

/** The head of a step: mark and text, 6px apart, 8px clear of the next rail (horizontal). */
export const stepperHeadClass = 'flex min-w-0 items-center gap-6 pe-8';

// The Fresnel groove rail (owner 2026-11-13, dzV2 round 2): a lens profile unrolled. Each step is one run of fine grooves
// (1 × 6px, full radius) whose spacing tightens toward the next step (about 2:1 from first to last, like the rings of a
// Fresnel lens toward its rim), opened by a 12px major groove that is the separator. Light fills the grooves: done steps are lit, the
// current step glows dim and, while busy, a glint runs through its grooves toward the next step; a failed step's light
// stops a third of the way in (danger); skipped steps keep every other groove, 2px tall.
export const stepperRail = cva('block', {
  variants: {
    orientation: {
      horizontal: 'relative h-12 w-full',
      vertical: 'absolute start-0 top-0 h-full w-12',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});
/** The separator groove at the start of the step: 12px, full radius. Lit once the step is reached. */
export const stepperMajor = cva('absolute rounded-full transition-colors duration-slow ease-out', {
  variants: {
    orientation: {
      horizontal: 'start-0 top-0 h-12 w-px',
      vertical: 'start-0 top-[calc(var(--stepper-line)/2-0.5px)] h-px w-12',
    },
    lit: { true: 'bg-(--stepper-lit)', false: 'bg-border-strong' },
  },
  defaultVariants: { orientation: 'horizontal', lit: false },
});
/** One groove. Its place along the rail is set inline: t(1.35 − 0.35t), t = k/n. */
export const stepperGroove = cva('absolute rounded-full transition-colors duration-slow ease-out', {
  variants: {
    orientation: {
      horizontal: 'start-(--at) top-3 h-6 w-px',
      vertical: 'start-3 top-(--at) h-px w-6',
    },
    light: {
      lit: 'bg-(--stepper-lit)',
      dim: 'bg-text-tertiary',
      rest: 'bg-border-strong',
      glint: 'animate-glint bg-(--tone-solid) [animation-delay:var(--delay)]',
      danger: 'bg-danger-solid',
    },
    skipped: { true: '', false: '' },
  },
  compoundVariants: [
    { orientation: 'horizontal', skipped: true, className: 'top-5 h-2' },
    { orientation: 'vertical', skipped: true, className: 'start-5 w-2' },
  ],
  defaultVariants: { orientation: 'horizontal', light: 'rest', skipped: false },
});

// The mark before the name, on the name's 18px line (12px box, the cap height of 13px type):
//   upcoming  the two-digit index, code-sm text-tertiary (tabular)
//   current   the live mark: the app's own (live prop) or the default particle orb; still unless busy
//   done      a 12px check stroke, text-secondary
//   failed    a 12px cross stroke, danger-text
//   skipped   a 12px dash, text-tertiary
export const stepperMark = cva('relative grid h-18 min-w-12 shrink-0 place-items-center [&_svg]:size-12', {
  variants: {
    status: {
      done: 'text-text-secondary',
      current: 'w-14',
      upcoming: 'font-mono text-code-sm text-text-tertiary tabular-nums',
      failed: 'text-danger-text',
      skipped: 'text-text-tertiary',
    },
  },
  defaultVariants: { status: 'upcoming' },
});

/** Default live mark (no live prop): six 2px particles on two orbits inside 14px, breathing out of phase; still unless busy. */
export const stepperParticlesClass = 'relative block size-14';
export const stepperOrbitClass = 'absolute inset-0 block';
export const stepperOrbitReverseClass = '[animation-direction:reverse]';
export const stepperOrbitBusyClass = 'animate-orbit';
export const stepperParticleClass = 'absolute start-(--x) top-(--y) block size-2 rounded-full bg-(--tone-solid) [animation-delay:var(--delay)]';
export const stepperParticleBusyClass = 'animate-breathe';

// Light of reached steps (variant): soft (default) text-secondary grooves under a text separator, solid the tone solid
// throughout, ghost no light (the marks alone tell progress). subtle lights as soft does: a groove is 1px wide and has no room
// for the inside edge that subtle adds to a face, so an edge would replace the light.
export const stepperLightVariants = cva('', {
  variants: {
    variant: {
      solid: '[--stepper-lit:var(--tone-solid)]',
      subtle: '[--stepper-lit:var(--cs-color-text-secondary)]',
      soft: '[--stepper-lit:var(--cs-color-text-secondary)]',
      ghost: '[--stepper-lit:var(--cs-color-border-strong)]',
      checklist: '',
    },
  },
  defaultVariants: { variant: 'soft' },
});

// Names keep one size across states (no layout jump); the current step leads by weight and ink.
// Done text-secondary, upcoming text-tertiary, failed danger-text, skipped text-tertiary struck through.
export const stepperLabel = cva('block truncate font-ui', {
  variants: {
    orientation: { horizontal: '', vertical: '' },
    status: {
      done: 'text-text-secondary',
      current: 'font-semibold text-text',
      upcoming: 'text-text-tertiary',
      failed: 'text-danger-text',
      skipped: 'text-text-tertiary line-through decoration-border-strong',
    },
    size: { xs: 'text-small font-medium', sm: 'text-body font-medium', md: 'text-body font-medium', lg: 'text-body font-medium' },
  },
  defaultVariants: { orientation: 'horizontal', status: 'done', size: 'md' },
});

/** Text beside the mark: name over description. A narrow row hides it (sr-only): first on every step but the current one, then on all. */
export const stepperTextClass = 'grid min-w-0';
export const stepperCompactHideClass = 'sr-only';

/** Description under the name: caption (11 / 16) text-tertiary; one line horizontal, wraps vertical (2px above). */
export const stepperDescription = cva('font-ui text-caption text-text-tertiary', {
  variants: {
    orientation: {
      horizontal: 'block truncate',
      vertical: 'mt-2',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});

// ── Checklist (variant checklist) ──────────────────────────────────────────────────────────────────────────────────

/**
 * Progress along the card's top: a 2px fill-pressed track with a success-solid fill to done / total. It reads as an inner
 * border: a clip box inset 1px inside the card's edge, with the concentric corner (card radius − 1px, P5), holds the track at
 * its top. --stepper-r is the card radius (md unless radius sets it).
 */
export const stepperProgressClipClass = 'pointer-events-none absolute inset-px overflow-hidden rounded-[calc(var(--stepper-r,var(--cs-radius-md))-1px)]';
export const stepperProgressClass = 'block h-2 bg-fill-pressed';
export const stepperProgressFillClass = 'block h-full w-(--stepper-progress) bg-success-solid transition-[width] duration-base ease-standard';

/** Header parts: title row, space-between, padding 4px 6px 6px, small semibold; the count is tertiary tabular numerals. */
export const stepperHeaderClass = 'flex items-center justify-between px-6 pb-6 pt-4 text-small font-semibold text-text';
export const stepperCountClass = 'font-normal tabular-nums text-text-tertiary';

/**
 * One checklist row. size steps its height and type: xs 24 / caption · sm 26 / small (medium) · md 28 / body · lg 32 / body.
 * A done row steps one type size down and is struck through; the current row sits on bg-sunken; a failed row keeps the
 * danger text.
 */
export const stepperChecklistItem = cva('flex animate-rise items-center gap-8 rounded-sm px-6 transition-control', {
  variants: {
    status: {
      done: 'text-text-tertiary',
      current: 'bg-bg-sunken font-medium',
      upcoming: '',
      failed: 'text-danger-text',
      skipped: 'text-text-tertiary',
    },
    size: { xs: 'min-h-24 text-caption', sm: 'min-h-26 text-small font-medium', md: 'min-h-28 text-body', lg: 'min-h-32 text-body' },
  },
  // A done row steps one type size down (and one text step dimmer, above): finished work recedes.
  compoundVariants: [
    { status: 'done', size: 'sm', className: 'text-caption' },
    { status: 'done', size: 'md', className: 'text-small font-medium' },
    { status: 'done', size: 'lg', className: 'text-body' },
  ],
  defaultVariants: { status: 'upcoming', size: 'md' },
});

/** The 16px mark box: success check disc (done), the now mark, the danger glyph (failed) or a dashed circle (todo). */
export const stepperChecklistIndicator = cva('grid size-icon-md shrink-0 place-items-center transition-control', {
  variants: {
    status: {
      done: 'rounded-full bg-success-wash text-success-text [&_svg]:size-icon-xs',
      current: '',
      upcoming: '',
      failed: 'text-danger-text [&_svg]:size-icon-sm',
      skipped: 'text-text-tertiary [&_svg]:size-icon-sm',
    },
  },
  defaultVariants: { status: 'upcoming' },
});

/** The now mark: the live mark of the progress look (the app's own via live, else the default particles), 14px. It moves only while its step is busy. */
export const stepperChecklistLiveClass = 'grid size-icon-sm place-items-center';

export const stepperTodoRingClass = 'size-icon-sm rounded-full border border-dashed border-border-strong';

/** Done labels are struck through in border-subtle. */
export const stepperChecklistLabel = cva('', {
  variants: { status: { done: 'line-through decoration-border-subtle', current: '', upcoming: '', failed: '', skipped: 'line-through decoration-border-subtle' } },
  defaultVariants: { status: 'upcoming' },
});
/** End note ("Card form"): caption, text-tertiary. */
export const stepperDetailClass = 'ms-auto text-caption font-normal text-text-tertiary';

export type StepperVariantProps = VariantProps<typeof stepperVariants>;

/** bare checklist: no card of its own (no fill, edge, corner, inset or progress band), for use inside a well or panel that already draws one. */
export const stepperBareClass = 'rounded-none bg-transparent p-0 shadow-none';
/** A pressable step (onStepClick): the checklist row body as a button filling the row. */
export const stepperPressRowClass = 'press flex min-w-0 flex-1 cursor-pointer items-center gap-8 self-stretch rounded-sm text-left';
/** A pressable step of the progress look: the head (mark and name) as a button. */
export const stepperPressIndicatorClass = 'press cursor-pointer';
