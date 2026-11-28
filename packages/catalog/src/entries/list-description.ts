import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'list-description',
  intent: 'Show facts about one object as label and value pairs, with an optional copy button.',
  roles: ['display.data'],
  alsoFits: ['property.panel'],
  placement: ['card', 'end', 'inspector', 'page'],
  keywords: ['key value', 'description list', 'definition list', 'metadata', 'details', 'properties'],
  pairs: ['badge', 'card', 'section-header'],
  consider: [
    { id: 'table', when: 'there are many facts or several objects to compare' },
  ],
  guidance: [
    'Use code for IDs and other machine values; copyValue adds the copy button on hover.',
  ],
  category: 'list',
  keyboard: {
    Tab: 'moves to the copy buttons; focusing one shows it (focus within the row reveals the action)',
    'Enter / Space': 'activates the focused copy button',
  },
  pointer: [
    'hovering a row fills it with the fill-hover band and reveals its copy button (quick duration)',
    'pressing the copy button copies the value and reports onCopy',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'Native dl with term and value in div groups; assistive technology reads term then value. Do not replace dt and dd with spans.',
      'The copy button is an IconButton xs with aria-label "Copy <term>"; reveal on hover must also work on focus-within and be visible on touch devices.',
      'Meta text on the surface is text-tertiary at 4.5:1; the value is text.',
      'A truncated value keeps its full text in the DOM; offer a Tooltip or title for long ones.',
    ],
  },
  props: {
    variant: 'Surface emphasis.',
    radius: 'Surface radius; unset keeps md.',
    size: 'Whole-row size: minimum height 32 · 36 · 44 · 52, inline padding 12 · 12 · 14 · 16, the padding above and below the separator 4 · 6 · 8 · 12 and type small (medium) · body · body · body (medium). The separator spacing grows with the row. Mono values keep mono.',
    mono: 'ListDescriptionRow prop. Set the value in the mono voice (ids, hashes, paths).',
    copyValue: 'ListDescriptionRow prop. Text to copy; adds the action column with a copy IconButton xs (aria-label "Copy <term>").',
    term: 'ListDescriptionRow prop. The label.',
    children: 'ListDescriptionRow prop. The value content.',
    termWidth: 'Width of the term column: auto 140, sm 96, md 128, lg 160.',
    flush: 'Settings-page look: variant ghost unless set, radius none and no inline padding on the rows, so terms line up with the page content. Dividers stay.',
    'aria-label': 'Accessible name of the list when it needs one.',
  },
  events: {
    onCopy: 'the copy button is activated; the argument is copyValue. The component also writes it to the clipboard when the API is available (ListDescriptionRow prop)',
  },
  variants: {
    variant: 'Surface emphasis, strongest first (D8 2-1). outline (default) = the List surface: surface fill with a border-subtle hairline; subtle = soft face with a 1px inside border; soft = soft face (surface-muted), no edge; solid = surface, no edge; ghost = no fill or edge (the row dividers stay). The component has no tone.',
    radius: 'Corner radius of the surface (BlockRadius2: a container takes no full corner, D8). Unset keeps md, as List.',
    termWidth: 'Width of the term column (one-off axis, not in the D8 table yet; owner to confirm the name). auto = 140 (size-list-term); sm 96, md 128, lg 160, built from space tokens. Below 480px the term still sits on its own line.',
  },
});
