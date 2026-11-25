'use client';
import type { ComponentProps } from 'react';
import { Dialog, DialogClose, type DialogProps } from '../dialog/dialog.tsx';

export interface SheetProps extends Omit<DialogProps, 'placement' | 'kind' | 'title' | 'icon' | 'modal'> {
  /** Edge the sheet is attached to: right (a side sheet) or bottom (a bottom sheet with the grabber). Default right. */
  placement?: 'right' | 'bottom';
  /** @deprecated 1.0 value, removed in phase 5. Use placement; placement wins when both are set. */
  side?: 'right' | 'bottom';
  /** Header title. */
  title: DialogProps['title'];
}

/** Closes the sheet. Use inside the footer. */
export function SheetClose(props: ComponentProps<typeof DialogClose>) { return <DialogClose {...props} />; }

/**
 * Preset over Dialog: an edge-attached sheet. placement picks the edge (side is the 1.0 name and still works); the close
 * button is on and named "Close" unless told otherwise. Surface, overlay, bands, grabber, dividers, size, radius and
 * shadow all come from Dialog.
 */
export function Sheet({ placement, side, showClose = true, closeLabel = 'Close', ...props }: SheetProps) {
  return <Dialog data-slot="sheet" placement={placement ?? side ?? 'right'} showClose={showClose} closeLabel={closeLabel} {...props} />;
}
