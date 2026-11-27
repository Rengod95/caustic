'use client';
import { useEffect, useId, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { Check, CircleAlert, Minus } from '../../icons/index.ts';
import { useFlip } from '../../hooks/use-flip.ts';
import { cn } from '../../lib/cn.ts';
import type { Radius2, Shadow2, Size2, Tone2 } from '../../lib/common-props.ts';
import { Particles } from '../stepper/live-mark.tsx';
import { StepperCount, StepperHeader, StepperTitle } from '../stepper/stepper.tsx';
import {
  planBareClass, planDetailClass, planIndicator, planItem, planLabel, planLiveClass, planPressRowClass, planProgressClass, planProgressClipClass,
  planProgressFillClass, planShape, planSteps, planTodoRingClass, planVariants,
} from './plan.variants.ts';

/** Status of one step: done, now (the current step), todo, failed or skipped. */
export type PlanStatus = 'done' | 'now' | 'todo' | 'failed' | 'skipped';

export interface PlanStep {
  id: string;
  label: ReactNode;
  status: PlanStatus;
  /** End note at the row end, e.g. "Card form". */
  detail?: ReactNode;
  /** With onRowPress: false leaves this step unpressable. Default true. */
  clickable?: boolean;
  /** The current step is working: its live mark moves. */
  busy?: boolean;
}

/** Card corner by radius token. full is not offered: a pill is not a card corner. */
export type PlanRadius = Exclude<Radius2, 'full'>;

export interface PlanProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** Plan name. */
  title: ReactNode;
  /** Steps in order. */
  steps: PlanStep[];
  /** Text of the count, e.g. (d, t) => `${d} of ${t}`. */
  countLabel: (done: number, total: number) => string;
  /** Hidden status word before each step. */
  statusLabels: Record<'done' | 'now' | 'todo', string> & { failed?: string };
  /** Makes each row pressable (e.g. jump to the turn that made the step); called with the step and its 0-based index. A step with clickable: false stays plain. */
  onRowPress?: (step: PlanStep, index: number) => void;
  /** Colour family of the live mark. neutral is ink. */
  tone?: Tone2;
  /** Card corner by radius token (md by default). */
  radius?: PlanRadius;
  /** Card depth. none keeps the 1px inset edge; an elevation replaces it. */
  shadow?: Shadow2;
  /** Row height and type: xs 24, sm 26, md 28, lg 32. */
  size?: Exclude<Size2, 'xl'>;
  /** No card of its own (no fill, edge, corner, inset or progress band), for use inside a well or panel that already draws one. */
  bare?: boolean;
  /** The live mark of the current step (14px box), e.g. the app's own thinking orb. Called with whether the step is busy. Unset: the default particles. */
  live?: (moving: boolean) => ReactNode;
}

const word = (labels: PlanProps['statusLabels'], s: PlanStatus): string | undefined => (s === 'failed' ? (labels.failed ?? 'Failed') : s === 'skipped' ? undefined : labels[s]);

/** The live checklist of what the agent will do: a card with progress along its top edge, a header (title and "N of M") and the steps. Rows are read-only unless onRowPress is set. */
export function Plan({ title, steps, countLabel, statusLabels, tone = 'neutral', radius = 'md', shadow = 'none', size = 'md', bare = false, live, onRowPress, className, ...props }: PlanProps) {
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  // A step that is added or removed slides the steps around it.
  useFlip(rootRef, '[data-slot="plan-item"][data-step-id]', 'stepId');
  const done = steps.filter(s => s.status === 'done').length;
  const liveMark = (moving: boolean) => (live ? live(moving) : <Particles moving={moving} />);

  // A status region announces the step that changed (the one that became current or failed, else the last changed),
  // instead of a live list that rereads every step. Nothing is announced on mount.
  const seen = useRef<PlanStatus[] | null>(null);
  const [changed, setChanged] = useState<number | null>(null);
  const status = steps.map(s => s.status);
  const signature = status.join(' ');
  useEffect(() => {
    const before = seen.current;
    seen.current = status;
    if (!before) return;
    let pick: number | null = null;
    for (let i = 0; i < status.length; i++) {
      if (status[i] === before[i]) continue;
      if (pick === null || status[pick] === 'done' || status[pick] === 'todo') pick = i;
    }
    if (pick !== null) setChanged(pick);
    // The signature stands for status.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);
  const announced = changed !== null ? steps[changed] : undefined;
  const announcedWord = announced ? word(statusLabels, announced.status) : undefined;

  return (
    <div
      ref={rootRef}
      data-slot="plan"
      role="group"
      aria-labelledby={titleId}
      className={cn(planVariants({ tone }), planShape({ radius, shadow }), bare && planBareClass, 'animate-rise', className)}
      {...props}
    >
      {!bare && (
        <span aria-hidden className={planProgressClipClass}>
          <span data-slot="plan-progress" className={planProgressClass}>
            <span data-slot="plan-progress-fill" className={planProgressFillClass} style={{ '--plan-progress': `${steps.length ? (done / steps.length) * 100 : 0}%` } as CSSProperties} />
          </span>
        </span>
      )}
      <StepperHeader data-slot="plan-header">
        <StepperTitle data-slot="plan-title" id={titleId}>{title}</StepperTitle>
        <StepperCount data-slot="plan-count">{countLabel(done, steps.length)}</StepperCount>
      </StepperHeader>
      <ol data-slot="plan-steps" className={planSteps}>
        {steps.map((step, i) => {
          const s = step.status === 'now' ? 'current' : step.status === 'todo' ? 'upcoming' : step.status;
          const press = onRowPress != null && step.clickable !== false;
          const w = word(statusLabels, step.status);
          const body = (
            <>
              <span data-slot="plan-indicator" data-status={s} aria-hidden className={planIndicator({ status: s })}>
                {s === 'done' && <Check className="animate-pop" />}
                {s === 'current' && <span data-slot="plan-live" className={planLiveClass}>{liveMark(step.busy === true)}</span>}
                {s === 'failed' && <CircleAlert />}
                {s === 'skipped' && <Minus />}
                {s === 'upcoming' && <span data-slot="plan-todo-ring" className={planTodoRingClass} />}
              </span>
              {w != null && <span className="sr-only">{w}: </span>}
              <span data-slot="plan-label" className={planLabel({ status: s })}>{step.label}</span>
              {step.detail != null && <span data-slot="plan-detail" className={planDetailClass}>{step.detail}</span>}
            </>
          );
          return (
            <li key={step.id} data-step-id={step.id} data-slot="plan-item" data-status={s} data-pressable={press || undefined} aria-current={s === 'current' ? 'step' : undefined} className={planItem({ status: s, size })}>
              {press ? <button type="button" data-slot="plan-press" className={planPressRowClass} onClick={() => onRowPress(step, i)}>{body}</button> : body}
            </li>
          );
        })}
      </ol>
      <span data-slot="plan-status" role="status" className="sr-only">
        {announced && <>{announcedWord != null && `${announcedWord}: `}{announced.label}</>}
      </span>
    </div>
  );
}
