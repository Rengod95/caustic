import { cva } from 'class-variance-authority';
import type { VariantFn } from '../../lib/cva-types.ts';

type StepperVariantAxes = {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  stepGap?: 'auto' | 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
};

// The root. --stepper-solid is the colour of the busy glint and the default particles: ink (surface-inverse, the 2.0 emphasis).
// size steps the whole step, not only its type:
//   --stepper-line   the line height of the name, which the marks and the vertical separator groove centre on
//   --stepper-rail   the height of the major groove (the separator); a fine groove is half of it
//   --stepper-glyph  the check, cross and dash
//   --stepper-live   the live mark box (the default particles scale to it from their 14px drawing)
//   --stepper-vgap-auto the space between steps of a column when stepGap is unset (12, 16, 24, 32; a horizontal row has none)
//   --stepper-head-gap  the space from the rail to the head (horizontal) and from the mark to the name
// The name's type steps with it: xs caption 11/16, sm small 12/18, md body 13/20, lg prose 15/24.
export const stepperVariants: VariantFn<StepperVariantAxes> = cva(
  'w-full text-start [--stepper-solid:var(--cs-color-surface-inverse)]',
  {
    variants: {
      size: {
        xs: '[--stepper-line:16px] [--stepper-rail:10px] [--stepper-groove:5px] [--stepper-glyph:10px] [--stepper-live:12px] [--stepper-live-scale:0.857] [--stepper-vgap-auto:12px] [--stepper-head-gap:6px]',
        sm: '[--stepper-line:18px] [--stepper-rail:12px] [--stepper-groove:6px] [--stepper-glyph:12px] [--stepper-live:14px] [--stepper-live-scale:1] [--stepper-vgap-auto:16px] [--stepper-head-gap:6px]',
        md: '[--stepper-line:20px] [--stepper-rail:14px] [--stepper-groove:7px] [--stepper-glyph:14px] [--stepper-live:16px] [--stepper-live-scale:1.143] [--stepper-vgap-auto:24px] [--stepper-head-gap:8px]',
        lg: '[--stepper-line:24px] [--stepper-rail:16px] [--stepper-groove:8px] [--stepper-glyph:16px] [--stepper-live:20px] [--stepper-live-scale:1.429] [--stepper-vgap-auto:32px] [--stepper-head-gap:10px]',
      },
      // The space between steps. auto keeps the size's own (a vertical column; a horizontal row has none). A set value
      // spaces the columns of a row (--stepper-gap: 0, 4, 8, 12, 16, 24) and the steps of a column (--stepper-vgap: 0, 8, 12,
      // 16, 24, 32): a column carries a text block under each mark, so it needs more air than a row of columns.
      stepGap: {
        auto: '',
        none: '[--stepper-gap:0px] [--stepper-vgap:0px]',
        xs: '[--stepper-gap:var(--cs-gap-xs)] [--stepper-vgap:8px]',
        sm: '[--stepper-gap:var(--cs-gap-sm)] [--stepper-vgap:12px]',
        md: '[--stepper-gap:var(--cs-gap-md)] [--stepper-vgap:16px]',
        lg: '[--stepper-gap:var(--cs-gap-lg)] [--stepper-vgap:24px]',
        xl: '[--stepper-gap:var(--cs-gap-xl)] [--stepper-vgap:32px]',
      },
    },
    defaultVariants: { size: 'md', stepGap: 'auto' },
  },
);

type StepperStepsVariantAxes = { layout?: 'horizontal' | 'vertical' };

/** The step list: a row of equal columns (horizontal) or a column (max-width 420). */
export const stepperSteps: VariantFn<StepperStepsVariantAxes> = cva(
  'm-0 w-full list-none p-0 [--stepper-lit:var(--cs-color-text-secondary)]',
  {
    variants: {
      layout: {
        horizontal: 'flex min-w-0 items-start gap-x-[var(--stepper-gap,0px)]',
        vertical: 'grid max-w-stepper-max',
      },
    },
    defaultVariants: { layout: 'horizontal' },
  },
);

type StepperItemVariantAxes = { orientation?: 'horizontal' | 'vertical' };

// Horizontal: equal columns, the groove rail over the head. A narrow row (data-compact) lets the current column take its own width
// and the others share the rest. Vertical: the rail down the start edge, the text one rail and 12px in, stepGap between steps.
export const stepperItem: VariantFn<StepperItemVariantAxes> = cva('relative min-w-0', {
  variants: {
    orientation: {
      horizontal:
        'grid flex-1 basis-0 content-start gap-(--stepper-head-gap) data-[status=current]:in-data-compact:flex-none',
      vertical:
        '[--stepper-text-inset:12px] ps-[calc(var(--stepper-rail)+var(--stepper-text-inset))] pb-[var(--stepper-vgap,var(--stepper-vgap-auto))] last:pb-0',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});

/** The head of a step: mark and text, a head gap apart, 8px clear of the next rail (horizontal). */
export const stepperHeadClass =
  'flex w-full min-w-0 items-start text-start gap-(--stepper-head-gap) pe-8';

type StepperRailVariantAxes = { orientation?: 'horizontal' | 'vertical' };

// The groove rail (owner 2026-11-13, dzV2 round 2): a lens profile unrolled. Each step is one run of fine grooves
// (1px wide, half the rail high, full radius) whose spacing tightens toward the next step (about 2:1 from first to last, like the
// rings of an optical lens toward its rim), opened by a major groove that is the separator. Light fills the grooves: done steps are
// lit, the current step glows dim and, while busy, a glint runs through its grooves toward the next step; a failed step's light
// stops a third of the way in (danger); skipped steps keep every other groove, 2px tall.
export const stepperRail: VariantFn<StepperRailVariantAxes> = cva('block', {
  variants: {
    orientation: {
      horizontal: 'relative h-(--stepper-rail) w-full',
      vertical: 'absolute start-0 top-0 h-full w-(--stepper-rail)',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
});
type StepperMajorVariantAxes = { orientation?: 'horizontal' | 'vertical'; lit?: boolean };

/** The separator groove at the start of the step. Lit once the step is reached. */
export const stepperMajor: VariantFn<StepperMajorVariantAxes> = cva(
  'absolute rounded-full transition-colors duration-slow ease-out',
  {
    variants: {
      orientation: {
        horizontal: 'start-0 top-0 h-(--stepper-rail) w-px',
        vertical: 'start-0 top-[calc(var(--stepper-line)/2-0.5px)] h-px w-(--stepper-rail)',
      },
      lit: { true: 'bg-(--stepper-lit)', false: 'bg-border-strong' },
    },
    defaultVariants: { orientation: 'horizontal', lit: false },
  },
);
type StepperGrooveVariantAxes = {
  orientation?: 'horizontal' | 'vertical';
  light?: 'lit' | 'dim' | 'rest' | 'glint' | 'danger';
  skipped?: boolean;
};

/** One groove. Its place along the rail is set inline: t(1.35 − 0.35t), t = k/n. */
export const stepperGroove: VariantFn<StepperGrooveVariantAxes> = cva(
  'absolute rounded-full transition-colors duration-slow ease-out',
  {
    variants: {
      orientation: {
        horizontal:
          'start-(--at) top-[calc((var(--stepper-rail)-var(--stepper-groove))/2)] h-(--stepper-groove) w-px',
        vertical:
          'start-[calc((var(--stepper-rail)-var(--stepper-groove))/2)] top-(--at) h-px w-(--stepper-groove)',
      },
      light: {
        lit: 'bg-(--stepper-lit)',
        dim: 'bg-text-tertiary',
        rest: 'bg-border-strong',
        glint: 'animate-glint bg-(--stepper-solid) [animation-delay:var(--delay)]',
        danger: 'bg-danger-solid',
      },
      skipped: { true: '', false: '' },
    },
    compoundVariants: [
      {
        orientation: 'horizontal',
        skipped: true,
        className: 'top-[calc((var(--stepper-rail)-2px)/2)] h-2',
      },
      {
        orientation: 'vertical',
        skipped: true,
        className: 'start-[calc((var(--stepper-rail)-2px)/2)] w-2',
      },
    ],
    defaultVariants: { orientation: 'horizontal', light: 'rest', skipped: false },
  },
);

type StepperMarkVariantAxes = {
  status?: 'done' | 'current' | 'upcoming' | 'failed' | 'skipped';
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

// The mark before the name, on the name's line (--stepper-line high):
//   upcoming  the two-digit index, text-tertiary (tabular)
//   current   the live mark: the app's own (live prop) or the default particle orb; still unless busy
//   done      a check stroke, text-secondary
//   failed    a cross stroke, danger-text
//   skipped   a dash, text-tertiary
export const stepperMark: VariantFn<StepperMarkVariantAxes> = cva(
  'relative grid h-(--stepper-line) min-w-(--stepper-glyph) shrink-0 place-items-center [&_svg]:size-(--stepper-glyph)',
  {
    variants: {
      status: {
        done: 'text-text-secondary',
        current: 'w-(--stepper-live)',
        upcoming: 'text-text-tertiary tabular-nums',
        failed: 'text-danger-text',
        skipped: 'text-text-tertiary',
      },
      size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
      { status: 'upcoming', size: ['xs', 'sm'], className: 'text-code-sm' },
      { status: 'upcoming', size: ['md', 'lg'], className: 'text-code' },
    ],
    defaultVariants: { status: 'upcoming', size: 'md' },
  },
);

type StepperLabelVariantAxes = {
  status?: 'done' | 'current' | 'upcoming' | 'failed' | 'skipped';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
};

// Names keep one size across states (no layout jump); the current step leads by weight and ink.
// Done text-secondary, upcoming text-tertiary, failed danger-text, skipped text-tertiary struck through.
export const stepperLabel: VariantFn<StepperLabelVariantAxes> = cva('block font-ui font-medium', {
  variants: {
    status: {
      done: 'text-text-secondary',
      current: 'font-semibold text-text',
      upcoming: 'text-text-tertiary',
      failed: 'text-danger-text',
      skipped: 'text-text-tertiary line-through decoration-border-strong',
    },
    size: { xs: 'text-caption', sm: 'text-small', md: 'text-body leading-20', lg: 'text-prose' },
    orientation: { horizontal: 'truncate', vertical: '' },
  },
  defaultVariants: { status: 'done', size: 'md', orientation: 'horizontal' },
});

/** Text beside the mark: name over description. A narrow row hides it (sr-only): first on every step but the current one, then on all. */
export const stepperTextClass = 'grid min-w-0';
export const stepperCompactHideClass = 'sr-only';

type StepperDescriptionVariantAxes = {
  orientation?: 'horizontal' | 'vertical';
  size?: 'xs' | 'sm' | 'md' | 'lg';
};

/** Description under the name, text-tertiary; one line horizontal, wraps vertical. caption for xs and sm, small for md, body for lg. */
export const stepperDescription: VariantFn<StepperDescriptionVariantAxes> = cva(
  'font-ui text-text-tertiary',
  {
    variants: {
      orientation: { horizontal: 'block truncate', vertical: '' },
      size: { xs: 'text-caption', sm: 'text-caption', md: 'text-small', lg: 'text-body' },
    },
    defaultVariants: { orientation: 'horizontal', size: 'md' },
  },
);

/** Header parts (StepperHeader, StepperTitle, StepperCount): title row, space-between, small semibold; the count is tertiary tabular numerals. */
export const stepperHeaderClass =
  'flex items-center justify-between px-6 pb-6 pt-4 text-small font-semibold text-text';
export const stepperCountClass = 'font-normal tabular-nums text-text-tertiary';

/** A pressable step (onStepClick): the head (mark and name) as a button. */
export const stepperPressClass = 'press cursor-pointer';
