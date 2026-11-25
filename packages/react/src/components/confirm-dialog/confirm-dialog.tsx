'use client';
import { useState, type ReactNode } from 'react';
import { useControllableState } from '../../hooks/use-controllable-state.ts';
import { cn } from '../../lib/cn.ts';
import type { BlockRadius2, Shadow2 } from '../../lib/common-props.ts';
import { Button } from '../button/button.tsx';
import { Dialog, DialogClose } from '../dialog/index.ts';
import { confirmDialogVariants } from './confirm-dialog.variants.ts';

export interface ConfirmDialogProps {
  /** Heading and accessible name. Name the action ("Delete 3 files?"). */
  title: ReactNode;
  /** Supporting text under the title: what happens and whether it can be undone. */
  description?: ReactNode;
  /** Extra body content under the description. */
  children?: ReactNode;
  /** Icon in the tile before the title: muted for neutral, danger wash for danger. */
  icon?: ReactNode;
  /** Confirm button text. Name the outcome ("Delete"), not "OK". */
  confirmLabel: ReactNode;
  /** Cancel button text. There is no built-in English. */
  cancelLabel: ReactNode;
  /** neutral: a plain confirm, the ink button. danger: a destructive confirm (alert role, danger icon tile, danger confirm). */
  tone?: 'neutral' | 'danger';
  /** The action is running: the confirm button shows a spinner, and cancel, Escape and closing are blocked. */
  busy?: boolean;
  /** Disables the confirm button. */
  disabled?: boolean;
  /**
   * Runs on confirm, then the dialog closes. A returned promise keeps it open until it fulfils. A rejected promise keeps it
   * open and is reported as an unhandled rejection, so catch inside onConfirm when the dialog should show the error.
   */
  onConfirm?: () => void | Promise<unknown>;
  /** Runs before the dialog closes on cancel, Escape or an outside press (outside press only for tone neutral). */
  onCancel?: () => void;
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled initial open state. Inline defaults to open. */
  defaultOpen?: boolean;
  /** Every change of the open state, including the close after a confirm. */
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog. */
  trigger?: ReactNode;
  /** Width step of the centred dialog: xs 320, sm 380, md 480, lg 640. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Corner radius of every corner. Unset keeps the dialog radius (lg). */
  radius?: BlockRadius2;
  /** Height shadow of the surface. Unset keeps the dialog shadow (lg). */
  shadow?: Shadow2;
  /** Render in place and open, without portal or overlay (docs, previews). */
  inline?: boolean;
  className?: string;
}

/** A value that resolves later: a promise or any other thenable. */
function isThenable(value: unknown): value is PromiseLike<unknown> {
  return typeof value === 'object' && value !== null && 'then' in value && typeof value.then === 'function';
}

/**
 * The confirm dialog: a preset over Dialog with a cancel and a confirm button. The confirm button is not a Dialog action,
 * because the dialog may stay open while the confirmed work runs.
 */
export function ConfirmDialog({
  title, description, children, icon, confirmLabel, cancelLabel, tone = 'neutral', busy = false, disabled = false,
  onConfirm, onCancel, open: openProp, defaultOpen, onOpenChange, trigger, size = 'sm', radius, shadow, inline = false, className,
}: ConfirmDialogProps) {
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen ?? inline, onChange: onOpenChange });
  // Set while a promise returned by onConfirm is still pending. The busy prop is owned by the caller.
  const [pending, setPending] = useState(false);
  const locked = busy || pending;

  // Cancel, Escape and an outside press: onCancel, then close. Ignored while the action runs.
  const requestOpen = (next: boolean) => {
    if (next) {
      setOpen(true);
      return;
    }
    if (locked) return;
    onCancel?.();
    setOpen(false);
  };

  const confirm = () => {
    if (disabled || locked) return;
    const result = onConfirm?.();
    if (!isThenable(result)) {
      setOpen(false);
      return;
    }
    setPending(true);
    void Promise.resolve(result)
      .then(() => setOpen(false))
      .finally(() => setPending(false));
  };

  return (
    <Dialog
      data-slot="confirm-dialog"
      kind={tone === 'danger' ? 'alert' : 'dialog'}
      size={size}
      open={open}
      onOpenChange={requestOpen}
      trigger={trigger}
      inline={inline}
      title={title}
      description={description}
      icon={icon}
      className={cn(confirmDialogVariants({ radius, shadow }), className)}
      footer={
        <>
          <DialogClose asChild>
            <Button data-slot="confirm-dialog-cancel" tone="neutral" variant="outline" size="sm" autoFocus={!inline} disabled={locked}>
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button data-slot="confirm-dialog-confirm" tone={tone} variant="solid" size="sm" disabled={disabled} loading={locked} onClick={confirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Dialog>
  );
}
