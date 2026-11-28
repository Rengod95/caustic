import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'list-row-button',
  intent: 'One list row that is a whole button, for opening a view or selecting an item, with an optional value and chevron.',
  roles: ['navigation.local', 'collection.list'],
  alsoFits: ['action.secondary'],
  placement: ['start', 'end', 'form', 'page'],
  keywords: ['drill in', 'chevron row', 'menu row', 'settings row', 'nav row', 'option row', 'destructive row', 'selectable row', 'file row', 'member row'],
  pairs: ['side-panel', 'badge', 'avatar', 'icon-button'],
  consider: [
    { id: 'menu', when: 'the row is a choice inside a floating menu rather than a row on the page' },
    { id: 'list', when: 'the rows are read-only or scanned, not each a way into a view' },
    { id: 'settings-list', when: 'each row sets one value with a control on the same line' },
    { id: 'list-navigation', when: 'the rows form a sidebar of pages or sessions with groups and counts' },
  ],
  guidance: [
    'Keep titles to one line: a long title truncates, so put the detail in meta or value.',
    'Use tone danger for a destructive row such as delete or leave; its title and icon take the danger colour.',
    'Mark the current row with selected: it sets aria-current and keeps its fill under the pointer.',
  ],
  category: 'list',
  keyboard: {
    Enter: 'activate',
    Space: 'activate',
  },
  pointer: [
    'hover draws fill-hover over the face (danger-wash on a ghost or outline danger row)',
    'a selected row keeps fill-selected under the pointer',
    'a disabled row takes no pointer events and no hover',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'The row is a native button with type="button". Its title is the accessible name; meta and value are read with it.',
      'Icons, tiles and the chevron are aria-hidden. Put the meaning in the title or meta, not in the icon.',
      'selected sets aria-current="true" (the row is the current place), not aria-selected: a list row is not a choice.',
      'Disabled sets the native disabled attribute; with asChild it sets aria-disabled on the child.',
    ],
  },
  props: {
    icon: 'Lead icon or tile, in a 16px box.',
    children: 'The title. One line; a long title truncates with an ellipsis.',
    meta: 'Small text after the title, tertiary.',
    value: 'Trailing value text, tertiary; does not shrink.',
    chevron: 'Trailing ChevronRight for a row that opens a deeper view.',
    selected: 'The current row: fill-selected, data-selected and aria-current="true". It keeps the fill under the pointer.',
    tone: 'Status colour. danger = destructive row: title and icon in danger-text.',
    variant: 'Face emphasis: subtle, soft, outline or ghost. Default ghost.',
    size: 'The option-row scale shared with Menu items: xs 32 (default), sm 36, md 40, lg 44; padding 8 / 10 / 12 / 12, gap 8 / 8 / 10 / 10, body text.',
    radius: 'Corner radius of the row. Default sm.',
    disabled: 'Native disabled: text-disabled, no pointer events, no hover.',
    asChild: 'Render the child element (e.g. a router link) as the row. Its children become the title, which is not wrapped, so a long title in this mode does not truncate.',
  },
  events: {
    onClick: 'activated by pointer, Enter or Space, and not disabled',
  },
  variants: {
    tone: 'neutral: the row ink, tertiary icon and meta. danger: the title and icon take danger-text; a ghost or outline row takes danger-wash under the pointer, as a destructive Menu item.',
    variant: 'Face emphasis, strongest first. subtle = the soft face plus a 1px inside edge (neutral: border; danger: danger edge). soft = the surface-muted face (danger: danger-wash). outline = no face, a 1px inside border-subtle hairline (danger: danger edge). ghost = no face until hover. Hover and pressed draw fill-hover and fill-pressed over the face in every variant.',
    radius: 'Corner radius of the row. Default sm (8), concentric inside a md panel. full is not offered.',
  },
});
