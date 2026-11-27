'use client';
import { ChevronRight } from '../../icons/index.ts';
import { DrawnCheck } from '../../icons/drawn-check.tsx';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { ShimmerText } from '../../effects/shimmer-text.tsx';
import { cn } from '../../lib/cn.ts';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { Collapse, useChangedSinceMount } from '../../lib/motion-presets.tsx';
import {
  toolCallChevronVariants, toolCallCommandVariants, toolCallDetailVariants, toolCallEndVariants, toolCallIconVariants, toolCallMetaVariants, toolCallOutputVariants,
  toolCallPathVariants, toolCallRowVariants, toolCallStatusVariants, toolCallTargetVariants, toolCallTextVariants, toolCallVariants, toolCallVerbVariants,
} from './tool-call.variants.ts';

export type ToolCallStatus = 'running' | 'waiting' | 'done' | 'failed' | 'blocked';

export interface ToolCallProps extends Omit<ComponentProps<'div'>, 'children' | 'title'> {
  /** The tool's glyph, one 14px icon. */
  icon?: ReactNode;
  /** What the tool does, one word: "Read", "Edit", "Run". */
  verb: string;
  /** What it works on: a file path, a command or a short text. */
  target?: string;
  /** How the target is drawn: text (default), path (a chip) or command (code, after a $). */
  targetKind?: 'text' | 'path' | 'command';
  /** Text after the target: a diff count, an exit code, a duration. */
  meta?: ReactNode;
  /** running (moving pill), waiting (the agent waits for approval), done (default, a check), failed (danger) or blocked (a policy or the person refused: warning). */
  status?: ToolCallStatus;
  /** The pill text: the elapsed time while running or waiting, the reason ("Failed", "Denied") when failed or blocked. Required for those statuses. */
  statusLabel?: string | undefined;
  /** Controlled open state; the row opens only when it has a result. */
  open?: boolean;
  /** Uncontrolled initial state. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The result. With it the whole row is a button that opens it. */
  children?: ReactNode;
}

/** The stop mark of a failed or blocked call: a rounded octagon, a bar inside for failed and a slash for blocked. */
function StopMark({ blocked }: { blocked: boolean }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" aria-hidden data-slot="tool-call-mark">
      <path d="M4.2 1.5h3.6l2.7 2.7v3.6L7.8 10.5H4.2L1.5 7.8V4.2z" />
      <path d={blocked ? 'M4.1 4.1 7.9 7.9' : 'M4 6h4'} />
    </svg>
  );
}

function Target({ kind, text }: { kind: 'text' | 'path' | 'command'; text: string }) {
  if (kind === 'path') return <span data-slot="tool-call-target-chip" title={text} className={toolCallPathVariants()}>{text}</span>;
  if (kind === 'command') {
    return (
      <span data-slot="tool-call-target-text" title={text} className={toolCallCommandVariants()}>
        <span className="text-text-tertiary">$ </span><span className="text-text-secondary">{text.split('\n')[0]}</span>
      </span>
    );
  }
  return <span data-slot="tool-call-target-text" title={text} className={toolCallTextVariants()}>{text}</span>;
}

/** One tool the agent ran, as a single quiet line in the transcript: glyph, verb, target and status; with a result it opens under the row. */
export function ToolCall({ icon, verb, target, targetKind = 'text', meta, status = 'done', statusLabel, open, defaultOpen = false, onOpenChange, className, children, ...props }: ToolCallProps) {
  const [isOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const detailId = useId();
  // The check draws and a failed pill pops only on the render where the status changes, not when a finished row is drawn again.
  const changed = useChangedSinceMount(status);
  const hasDetail = children != null;
  const shown = hasDetail && isOpen;
  const label = [verb, target, statusLabel].filter(part => part !== undefined && part !== '').join(', ');
  const row = (
    <>
      {icon != null && <span data-slot="tool-call-icon" aria-hidden className={toolCallIconVariants()}>{icon}</span>}
      <span data-slot="tool-call-verb" className={toolCallVerbVariants()}>{verb}</span>
      <span data-slot="tool-call-target" className={toolCallTargetVariants()}>
        {target !== undefined && target !== '' && <Target kind={targetKind} text={target} />}
        {meta != null && <span data-slot="tool-call-meta" className={toolCallMetaVariants()}>{meta}</span>}
      </span>
      <span data-slot="tool-call-end" className={toolCallEndVariants()}>
        {status === 'done'
          ? <span data-slot="tool-call-status" data-status="done" aria-hidden className="inline-flex text-success-text"><DrawnCheck draw={changed} className="size-icon-sm" /></span>
          : (
            <span data-slot="tool-call-status" data-status={status} aria-hidden className={cn(toolCallStatusVariants({ status }), changed && (status === 'failed' || status === 'blocked') && 'animate-pop')}>
              {(status === 'failed' || status === 'blocked') && <StopMark blocked={status === 'blocked'} />}
              {statusLabel !== undefined && statusLabel !== '' && (status === 'running' ? <ShimmerText>{statusLabel}</ShimmerText> : <span>{statusLabel}</span>)}
            </span>
          )}
        {hasDetail && <ChevronRight aria-hidden data-slot="tool-call-chevron" className={toolCallChevronVariants()} />}
      </span>
    </>
  );
  return (
    <div data-slot="tool-call" data-status={status} className={cn(toolCallVariants(), className)} {...props}>
      {hasDetail
        ? <button type="button" data-slot="tool-call-row" aria-expanded={shown} aria-controls={shown ? detailId : undefined} aria-label={label} className={toolCallRowVariants({ toggle: true })} onClick={() => setOpen(!isOpen)}>{row}</button>
        : <div data-slot="tool-call-row" role="group" aria-label={label} className={toolCallRowVariants({ toggle: false })}>{row}</div>}
      {hasDetail && (
        <Collapse open={shown}>
          <div id={detailId} data-slot="tool-call-detail" className={toolCallDetailVariants()}>{children}</div>
        </Collapse>
      )}
    </div>
  );
}

export interface ToolCallOutputProps extends ComponentProps<'pre'> {
  /** The output is an error: danger text. */
  failed?: boolean;
}

/** The raw output of a call, for the result of a ToolCall. */
export function ToolCallOutput({ failed = false, className, ...props }: ToolCallOutputProps) {
  return <pre data-slot="tool-call-output" tabIndex={0} className={cn(toolCallOutputVariants({ failed }), className)} {...props} />;
}
