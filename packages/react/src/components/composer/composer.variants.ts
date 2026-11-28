import { cva } from 'class-variance-authority';
import type { ClassProp } from '../../lib/cva-types.ts';

// The chat input: a raised box with a 20px corner and elevation 3, the resting 1px edge kept under the focus ring (focus adds
// the ring only). The text starts 48px high and grows with its content up
// to 240px (about eleven lines), then scrolls inside. The footer is one 36px row under the text: attach and the left chips at
// the start, the right chips, stop and send at the end. A disabled box takes the disabled fill and edge and keeps its elevation.
export const composerVariants: (props?: ClassProp | undefined) => string = cva([
  'grid min-w-0 cursor-text rounded-xl bg-surface-raised transition-control',
  '[--composer-elev:var(--cs-elevation-3)]',
  'shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--composer-elev)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong),var(--composer-elev)]',
  'focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus),var(--composer-elev)] hover:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus),var(--composer-elev)]',
  'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle),var(--composer-elev)]',
]);

/** The text: 12px start and end, 12px above and none below (the footer owns the space under it), 13px body. */
export const composerInputVariants: (props?: ClassProp | undefined) => string = cva(
  'block max-h-stream-max-h min-h-48 w-full resize-none border-0 bg-transparent px-12 pt-12 pb-0 [[data-slot=composer-context]+&]:pt-16 text-body text-text outline-none [field-sizing:content] placeholder:text-text-tertiary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
);

/** The attachment block at the top inside the box: the image row, then the file-chip row below it, 10px apart; 12px start, end and top like the text. The text below it gets 16px top padding, a clear break from the attachments. */
export const composerContextVariants: (props?: ClassProp | undefined) => string = cva('flex flex-col gap-10 px-12 pt-12');

/** One attachment row (images, or file chips): wraps, items centred, 6px between them. */
export const composerContextRowVariants: (props?: ClassProp | undefined) => string = cva('flex flex-wrap items-center gap-6');

/** A notice above the box: a sunken band, 56px at least, the text one medium body line. */
export const composerNoticeVariants: (props?: ClassProp | undefined) => string = cva('flex min-h-56 items-center gap-12 rounded-xl bg-bg-sunken px-16 py-12 text-body font-medium text-text');

/** The footer row: 6px at the start (the attach glyph lines up with the text at 12), 8px at the end and below. */
export const composerFooterVariants: (props?: ClassProp | undefined) => string = cva('flex items-center justify-between gap-8 pb-8 pl-6 pr-8');
export const composerActionsVariants: (props?: ClassProp | undefined) => string = cva('flex shrink-0 items-center gap-2');
/** The end of the footer: two groups 12px apart (the chip group, then the stop and send group). */
export const composerControlsVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 items-center gap-12');
/** Group A: the reasoning-level and model chips, 4px apart. */
export const composerChipsVariants: (props?: ClassProp | undefined) => string = cva('flex min-w-0 items-center gap-4');
/** Group B: stop and send, 6px apart (one step wider than the chips). */
export const composerSubmitVariants: (props?: ClassProp | undefined) => string = cva('flex shrink-0 items-center gap-6');

/** An image attachment above the box: a 56px rounded thumbnail (object-cover) with the remove button on its corner. */
export const composerImageVariants: (props?: ClassProp | undefined) => string = cva('group/image relative inline-block size-56 shrink-0 overflow-hidden rounded-lg bg-surface-muted shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle)]');
export const composerImageImgVariants: (props?: ClassProp | undefined) => string = cva('size-full object-cover');
export const composerImageRemoveVariants: (props?: ClassProp | undefined) => string = cva('absolute end-4 top-4 inline-grid size-20 place-items-center rounded-full bg-surface-inverse text-text-inverse outline-none transition-control hover:opacity-64 focus-visible:shadow-focus [&_svg]:size-icon-xs');

/** The chips of the footer (a ghost sm Button): 13px normal weight tertiary, 8px sides, 14px glyphs, hover only fills. */
export const composerChipVariants: (props?: ClassProp | undefined) => string = cva('min-w-0 gap-4 px-8 font-normal text-text-tertiary hover:text-text-secondary [&_svg]:size-icon-sm [&_svg]:shrink-0');
