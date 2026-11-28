import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'inspector-bindings',
  intent: 'Show and edit which design tokens the selected properties are bound to, with unbind, a mixed state and a bind row.',
  roles: ['property.editor', 'collection.list'],
  alsoFits: ['display.data'],
  placement: ['inspector', 'end'],
  keywords: ['token binding', 'variables', 'design tokens', 'linked styles', 'detach', 'styles'],
  pairs: ['alias-chain', 'badge', 'side-panel'],
  consider: [
    { id: 'badge', when: 'a read-only token chip in a list or alias chain is enough' },
  ],
  guidance: [
    'Opening the token picker is yours: the selector reports a pick, or pass options for a combobox per property.',
  ],
  category: 'inspector',
  keyboard: {
    Tab: 'moves through Unbind and the selector of every row, then the add row',
    'Enter / Space (selector)': 'opens the token picker (onPick)',
    'Enter / Space (Unbind, add)': 'unbinds / adds',
  },
  pointer: [
    'the selector opens the token picker; Unbind removes the binding; the add row opens the property chooser',
    'Unbind appears while the pointer is over its card (or focus is inside it)',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'Each row is a labelled group ("Fill"). The selector\'s accessible name is the property plus the token ("Fill, color/accent/solid") through aria-label or aria-labelledby; the swatch alone never names a token.',
      'A mixed row says so in text ("Mixed tokens", "3 / 5") and in the context line ("3 of 5 layers use label/md · 2 use literals"); the warning color is not the only signal.',
      'Unbind is an IconButton xs: it needs aria-label "Unbind" (with the property for several rows: "Unbind Fill").',
    ],
  },
  props: {
    variant: 'Emphasis of the bound selectors.',
    radius: 'Card radius (radius token) of the rows and the add row; unset keeps lg.',
    size: 'Selector height and type (24 / caption · 28 / small · 32 / small · 40 / body), row inline padding (4 · 4 · 6 · 8), block padding (6 · 6 · 8 · 10) and add-row padding and type.',
    options: 'InspectorBindingsRow prop (K2e). The selector becomes a Caustic Select over these options: role combobox, aria-label selectorLabel, a portal listbox with the Select height bound, the link glyph and swatch as its leading content, the chosen option label as the name and the Select chevron as the chevron slot. group puts consecutive options under a SelectHeading. onPick is not used. SelectOption values cannot be empty; the owner uses sentinels such as a direct-value option.',
    value: 'InspectorBindingsRow prop (K2e). The chosen option value. Omit it, or use binding mixed, to show the mixed state: no option is chosen and the name is mixedLabel.',
    placeholder: 'InspectorBindingsRow prop (K2e). Shown while no option is chosen and the row is not mixed.',
    unbindDisabled: 'InspectorBindingsRow prop (K2e). Disables Unbind only (a locked selection), where disabled also disables the selector.',
    selectorLabel: 'InspectorBindingsRow prop. aria-label of the selector, replacing the built-in "property, token" pattern (e.g. "Fill, color/accent/solid"). Required; no built-in pattern.',
    selectorAsChild: 'InspectorBindingsRow prop. Render the single child (for example a Select trigger with role combobox) with the selector styling instead of the built-in button, like PickerTrigger asChild. Then onPick is not used: the child owns opening. K2e: the child is a trigger-like element (a Popover trigger, a plain button) whose own children are replaced by the selector body; it must not be a Select, because a Select children are its options and would be replaced. For one combobox per property use options.',
    disabled: 'InspectorBindingsRow prop. Disables the selector and Unbind of the row.',
    addDisabled: 'Disables the add row.',
    mixedLabel: 'InspectorBindingsRow prop. Text of the Mixed tokens name and the mixed badge aria-label on a mixed row. Required whenever binding can be mixed; no built-in default.',
    binding: 'InspectorBindingsRow prop. Binding state.',
    property: 'InspectorBindingsRow prop. Property label ("Fill").',
    icon: 'InspectorBindingsRow prop. Glyph of the property.',
    token: 'InspectorBindingsRow prop. Token path or "Mixed tokens".',
    swatch: 'InspectorBindingsRow prop. Swatch for color tokens.',
    context: 'InspectorBindingsRow prop. One entry per context fact.',
    count: 'InspectorBindingsRow prop. Mixed rows: the "3 / 5" badge text.',
    unbindLabel: 'InspectorBindingsRow prop. aria-label of the Unbind button (e.g. "Unbind Fill"). Required; no built-in default (K2d).',
    addLabel: 'Label of the add row (e.g. "Bind a property"). Required; no built-in default (K2d).',
  },
  events: {
    onValueChange: 'InspectorBindingsRow event (K2e): an option of the options selector is chosen. Not raised while the row is disabled or reserved.',
    onUnbind: 'Unbind is activated (InspectorBindingsRow prop)',
    onPick: 'the selector is activated, to open the token picker (InspectorBindingsRow prop)',
    onAdd: 'the add row is activated',
  },
  variants: {
    binding: 'mixed = the selection uses several values: warning tint on the selector and a count badge instead of Unbind.',
    variant: 'Emphasis of the bound selectors (common prop). soft = soft 3 fill (default); solid = solid 9 fill with the on text and glyphs (neutral: ink); outline = border 6 edge, no fill; ghost = no fill or edge, tone glyphs only.',
    radius: 'Corner radius token of the cards (common prop): the stack is frameless, so every row and the add row take it. Unset keeps lg.',
  },
});
