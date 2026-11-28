import { defineEntry, type CatalogEntryInput } from '../schema.ts';

const entry: CatalogEntryInput = defineEntry({
  id: 'breadcrumb',
  intent: 'Show where the current page sits in a hierarchy, with links back up to its ancestors.',
  roles: ['navigation.local'],
  alsoFits: ['navigation.global'],
  placement: ['titlebar', 'page', 'toolbar', 'start'],
  keywords: ['breadcrumbs', 'path', 'trail', 'location', 'crumbs', 'hierarchy'],
  pairs: ['tabs', 'section-header', 'icon-button'],
  consider: [
    { id: 'tabs', when: 'the user moves between siblings rather than up the hierarchy' },
    { id: 'nav-list', when: 'a side column lists the places to go' },
  ],
  guidance: [
    'Compose the trail from items, an ellipsis and the current page; the separators are added for you.',
    'Collapse a long middle path into the ellipsis control rather than truncating labels.',
  ],
  category: 'navigation',
  keyboard: {
    Tab: 'moves through the links and the ellipsis control',
    Enter: 'follows the focused link',
  },
  pointer: [
    'hover on an ancestor link fills it with neutral.hover and raises the text to primary',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'The current page carries aria-current="page" and is not a link.',
      'Separators are aria-hidden; the list semantics convey the order.',
      'The ellipsis control needs an accessible name that says how many entries it hides.',
    ],
  },
  props: {
    'aria-label': 'Landmark label (e.g. "Breadcrumb"). Required; no built-in English default.',
    children: 'The trail: BreadcrumbItem, BreadcrumbEllipsis and one BreadcrumbCurrent.',
    variant: 'Row face (ghost = none).',
    radius: 'Item, current-page and row radius. Unset keeps sm.',
    size: 'Type, gap and padding: xs ui-xs (2px 4px), sm ui-sm (2px 5px), md ui (3px 6px, own), lg ui-lg (4px 8px).',
  },
  variants: {
    variant: 'The face of the whole row (the nav): ghost = no face (own); soft = a muted surface; outline = a 1px border; solid = a raised bar (surface, hairline and a small shadow). The row gets 2px padding when it has a face.',
    radius: 'Item and current-page corner radius; default sm. The row corners sit one step up.',
  },
});
export default entry;
