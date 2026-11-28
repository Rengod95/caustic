import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
  id: 'pagination',
  intent: 'Move between pages of a long result, with page numbers and Prev and Next.',
  roles: ['navigation.local'],
  alsoFits: ['collection.list'],
  placement: ['page', 'card', 'end'],
  keywords: ['pager', 'page numbers', 'next page', 'previous page', 'paging', 'results'],
  pairs: ['table', 'list', 'card'],
  consider: [
    { id: 'scroll-area', when: 'the result reads better as one continuous scroll' },
  ],
  guidance: [
  ],
  category: 'navigation',
  keyboard: {
    Tab: 'moves through the buttons in order',
    Enter: 'activates the focused button',
    Space: 'activates the focused button',
  },
  pointer: [
    'click on a page number selects it',
    'Prev / Next step one page and are disabled at the ends',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The current page has aria-current="page"; other numbers have aria-label "Page N".',
      'Prev and Next keep their accessible names when their text is shortened.',
      'The disabled end button uses the disabled attribute.',
    ],
  },
  props: {
    variant: 'Button emphasis (Pagination passes it to every button). ghost (default) = no fill until hover; soft = neutral.track; outline = a 1px border; solid = ink. The current page keeps the thumb; disabled drops to bare disabled text.',
    radius: 'Corner radius of every button by radius token. Default md. The root is a bare row.',
    size: 'Button height, minimum width and type: xs 22 / ui-xs, sm 24 / ui-sm, md 28 / ui, lg 36 / ui-md.',
    value: 'Controlled current page, 1-based.',
    defaultValue: 'Uncontrolled initial page.',
    pageCount: 'Total pages.',
    siblingCount: 'Page numbers shown on each side of the current page.',
    stepLabel: 'Prev and Next as chevron and word (text) or as square chevron-only buttons (icon), keeping aria-label "Previous page" / "Next page".',
  },
  events: {
    onValueChange: 'a page number or Prev / Next changes the page',
  },
  variants: {
    variant: 'Button emphasis (Pagination passes it to every button). ghost (default) = no fill until hover; soft = neutral.track; outline = a 1px border; solid = ink. The current page keeps the thumb; disabled drops to bare disabled text.',
    radius: 'Corner radius of every button by radius token. Default md. The root is a bare row.',
    stepLabel: 'Prev and Next. text = chevron and word; icon = the chevron alone in a square button the height of the page buttons. The aria-labels stay.',
  },
});
export default entry;
