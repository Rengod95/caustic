import { cva } from 'class-variance-authority';

// The Fresnel chat input (apps/desktop/src/views/composer.tsx): a raised box, 20px corner (Fresnel 2xl + 4), elevation 3, the
// resting 1px edge kept under the focus ring (focus adds the ring only). The text starts 48px high and grows with its content up
// to 240px (about eleven lines), then scrolls inside. The footer is one 36px row under the text: attach and the left chips at
// the start, the right chips, stop and send at the end. A disabled box takes the disabled fill and edge and keeps its elevation.
export const composerVariants = cva([
  'grid min-w-0 cursor-text rounded-lg bg-surface-raised transition-control',
  '[--composer-elev:var(--cs-elevation-3)]',
  'shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--composer-elev)] hover:shadow-[inset_0_0_0_1px_var(--cs-color-border-strong),var(--composer-elev)]',
  'focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus),var(--composer-elev)] hover:focus-within:shadow-[inset_0_0_0_1px_var(--cs-color-border),var(--cs-focus),var(--composer-elev)]',
  'data-[disabled]:pointer-events-none data-[disabled]:bg-surface-muted data-[disabled]:shadow-[inset_0_0_0_1px_var(--cs-color-border-subtle),var(--composer-elev)]',
]);

/** The text: 12px start and end, 12px above and none below (the footer owns the space under it), 13px body. */
export const composerInputVariants = cva(
  'block max-h-240 min-h-48 w-full resize-none border-0 bg-transparent px-12 pt-12 pb-0 text-body text-text outline-none [field-sizing:content] placeholder:text-text-tertiary disabled:text-text-disabled disabled:placeholder:text-text-disabled',
);

/** The context row above the box (attachments, chips): 6px between chips; the box is 6px below it. */
export const composerContextVariants = cva('flex flex-wrap gap-6');

/** A notice above the box: a sunken band, 56px at least, the text one medium body line. */
export const composerNoticeVariants = cva('flex min-h-56 items-center gap-12 rounded-lg bg-bg-sunken px-16 py-12 text-body font-medium text-text');

/** The footer row: 6px at the start (the attach glyph lines up with the text at 12), 8px at the end and below. */
export const composerFooterVariants = cva('flex items-center justify-between gap-8 pb-8 pl-6 pr-8');
export const composerActionsVariants = cva('flex shrink-0 items-center gap-2');
export const composerControlsVariants = cva('flex min-w-0 items-center gap-4');

/** The chips of the footer (a ghost sm Button): 13px normal weight tertiary, 8px sides, 14px glyphs, hover only fills. */
export const composerChipVariants = cva('min-w-0 gap-4 px-8 font-normal text-text-tertiary hover:text-text-secondary [&_svg]:size-icon-sm [&_svg]:shrink-0');
