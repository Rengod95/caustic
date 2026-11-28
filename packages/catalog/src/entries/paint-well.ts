import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'paint-well',
  intent: 'One solid paint in a row: a colour swatch, its hex digits and alpha, with token-bound, mixed and invalid looks.',
  roles: ['input.color', 'property.editor'],
  placement: ['inspector'],
  keywords: ['fill', 'fill color', 'color row', 'solid paint', 'color field', 'opacity'],
  pairs: ['color-picker', 'property-stack', 'stroke-editor'],
  consider: [
    { id: 'property-stack', when: 'a layer has several paints with order and visibility' },
    { id: 'color-well', when: 'only the swatch is needed' },
  ],
  guidance: [
    'Alpha here is the colour alpha; layer or paint opacity belongs to PropertyStack or StrokeEditor.',
    'Pressing the well asks you to open the colour picker; it does not open one itself.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'well, hex, alpha (or well, Detach when bound: the token row is not a field)',
    Enter: 'commit the focused field / open the picker from the well',
  },
  pointer: [
    'press the well to open the picker',
    'bound: press Detach to turn the token paint into the literal color it resolves to',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Hex and alpha need aria-labels (Hex / Alpha, or the property: "Stroke color", "Shadow color", "Shadow opacity"). The well is labelled with the paint.',
      'The invalid message is linked to the hex input with aria-describedby.',
    ],
  },
  props: {
    variant: 'ghost (default) = the bare row. solid = a surface.raised panel with a border.subtle hairline (a hue: its border 6); soft = the tone soft 3 panel; outline = no fill, the tone border 6 edge. Every panel insets the row by 6px.',
    radius: 'Corner radius of the row panel by radius token. Default none (a bare row).',
    size: 'Row height xs 32 · sm 36 · md 40 · lg 44 (the Input heights); the hex Input and the alpha NumberField take the same size and the same type step (xs 12px medium, sm and md 13px, lg 15px, all the sans face, hex uppercase); the swatch is 16 · 20 · 20 · 24px (Detach stays xs, sm at lg).',
    describedBy: 'K2e: id of the owner error or hint text per field (aria-describedby on the field input).',
    anchor: 'K2e: where the props a Popover (Radix Slot) merges onto this part land when it is the Popover anchor: aria-expanded, aria-haspopup, aria-controls, data-state, onClick, onKeyDown and ref. row (default) puts them on the root. well puts them on the well button only, so the hex and alpha fields stay outside the trigger. The owner keeps its own popover, close guard and reservations.',
    detachable: 'K2e: false hides Detach on a bound row; the bound chip and the resolved color stay, and the paint stays read-only until the owner turns local editing on.',
    tokenLabel: 'K2e: text of the bound chip. Default the token path; Axiom passes the resolved hex so a bound paint reads like the literal one.',
    labels: 'Every accessible name and the mixed text of the row; no English default (K2d). well, hex and alpha are the aria-labels (e.g. "Fill color", "Fill hex", "Fill opacity"; the owner composes the property into them), detach the Detach button name, mixed the placeholder of the hex and alpha fields while mixed. It replaces the label prop and its built-in suffixes.',
    value: 'Controlled paint: hex digits without # and alpha 0–100.',
    defaultValue: 'Uncontrolled initial paint.',
    token: 'Token path the paint is bound to; shows the bound chip and Detach.',
    tokenColor: 'CSS color of the bound token (e.g. "var(--cs-color-surface-inverse)") painted in the well while bound.',
    mixed: 'Differing paints in the selection: true marks the well, hex and alpha; a record marks only the named parts (differing hex with the same alpha).',
    invalid: 'true marks the hex field (the typed hex is not 3, 4, 6 or 8 digits, as before). K2e: a record marks the named field only; aria-invalid, data-invalid and the danger edge on that field.',
    message: 'Error text for an invalid row.',
    disabled: 'true disables the row; a record disables the named parts. Disabled is colour, not opacity: the well keeps the user paint and takes the disabled.border edge (ColorWell aria-disabled), the hex and alpha fields take disabled.fill and disabled.text.',
    commitMode: 'live (default): the behavior before K2d. release: the NumberField value model for every numeric field of this part, and one commit per continuous gesture. The hex field keeps an invalid draft and reports it; the alpha field follows NumberField.',
    reserved: 'Fields that are being written or held by another window: read-only, aria-busy="true", data-reserved, focus and draft kept, no event while reserved.',
    invalidMessage: 'Message shown under the row (the existing message slot, danger.text, aria-describedby of the hex input) while the hex draft is invalid in commitMode release. message stays the owner message for invalid set from outside; invalidMessage is owned by the draft condition so the owner does not have to track it.',
  },
  events: {
    onFieldFocus: 'K2e: focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The owner acquires that field reservation here. Not raised while the field is reserved or disabled.',
    onFieldBlur: 'K2e: focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the owner keeps the reservation and the selection guard.',
    onFieldCommit: 'K2e: exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the part keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.',
    onDraftChange: 'the hex or alpha text changes (the hex text model and the NumberField contract); value is the uppercase digits for hex and the number for alpha. The owner blocks a selection change while any draft is invalid or dirty.',
    onPreviewChange: 'commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release. Only the alpha scrub previews.',
    onValueChange: 'hex or alpha commits a valid value',
    onWellClick: 'the well is pressed; the owner opens the color picker',
    onDetach: 'Detach is pressed on a bound row',
  },
  variants: {
    variant: 'ghost (default) = the bare row. solid = a surface.raised panel with a border.subtle hairline (a hue: its border 6); soft = the tone soft 3 panel; outline = no fill, the tone border 6 edge. Every panel insets the row by 6px.',
    radius: 'Corner radius of the row panel by radius token. Default none (a bare row).',
  },
});
