import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'select',
  intent:
    'Choose one value from a short list, about seven options or fewer, from a field that opens a listbox.',
  roles: ['input.pick'],
  alsoFits: ['property.editor', 'choice.single'],
  placement: ['form', 'inspector', 'toolbar', 'overlay'],
  keywords: [
    'dropdown',
    'drop-down',
    'picklist',
    'listbox',
    'select box',
    'option list',
    'choose one',
  ],
  pairs: ['field', 'picker-trigger'],
  consider: [
    {
      id: 'combobox',
      when: 'there are more than about seven options or the user knows part of the name',
    },
    { id: 'radio-group', when: 'the options should stay visible for comparison' },
    { id: 'segmented-control', when: 'two to five short modes switch in place' },
    { id: 'menu', when: 'the entries are commands rather than a value to keep' },
  ],
  category: 'form',
  keyboard: {
    Enter: 'on the trigger: open; on an option: choose it',
    Space: 'on the trigger: open; on an option: choose it',
    ArrowDown: 'on the trigger: open; in the list: highlight the next option',
    ArrowUp: 'in the list: highlight the previous option',
    Home: 'highlight the first option',
    End: 'highlight the last option',
    'a–z':
      'typeahead: highlight the next option starting with the typed text (also on the closed trigger, which changes the value)',
    Escape: 'close without changing the value and return focus to the trigger',
  },
  pointer: [
    'the list opens from the trigger side with a short fade and a 4% scale; its transform origin follows the placement. Closing is a shorter fade. With reduced motion, only the opacity changes',
    'pressing the trigger toggles the list',
    'hovering an option highlights it',
    'pressing an option chooses it and closes the list',
    'pressing outside closes it',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Trigger role="combobox" aria-haspopup="listbox"; wrap in Field for the label (Radix wires aria-labelledby).',
      'The hidden native select keeps form posts and autofill working.',
      'The chosen option is marked by aria-selected, the selected fill and the trailing check together.',
    ],
  },
  parts: {
    SelectGroup: 'Optional group of options under a heading.',
    SelectHeading: 'Heading of an option group.',
    SelectSeparator: 'Thin line between groups of options.',
  },
  props: {
    variant:
      'Field emphasis, as Input (solid = raised face with the edge; ghost = no face until hover; inside a Field the Field variant is the default): outline (default) is a white field with a 1px edge; subtle is soft with a 1px tone edge (border when neutral); soft is a grey well with no edge at all, the same fill as Input soft, for a select on a grey panel. The faces match Input state for state: the same fill and edge for the same variant. The listbox is the same Menu surface in every variant.',
    size: 'Steps the trigger (xs field-xs 32, sm field-sm 36, md field-md 40, lg field-lg 44) and the option rows (xs 32, sm 36, md 40, lg 44, the same as Menu and Combobox), so trigger and rows are the same height. Under data-density="desktop" the fields take the control scale (xs 24, sm 28, md 32, lg 40), the same heights as Button.',
    value: 'Controlled value.',
    defaultValue: 'Uncontrolled initial value.',
    open: 'Controlled open state.',
    defaultOpen: 'Uncontrolled initial open state.',
    placeholder: 'Shown in the trigger while there is no value (e.g. Select a country).',
    disabled: 'Disables the trigger.',
    invalid: 'Danger trigger edge; also taken from an enclosing Field with an error.',
    name: 'Form field name for the hidden native select.',
    inline:
      'Render the listbox in place, directly after the trigger, without portal or positioning.',
    selected: 'SelectOption prop used by fixtures: the first option is the chosen one.',
  },
  events: {
    onValueChange: 'an option is chosen',
    onOpenChange: 'the trigger opens it, or Escape, a choice or an outside press closes it',
  },
  variants: {
    variant:
      'Field emphasis, as Input (solid = raised face with the edge; ghost = no face until hover; inside a Field the Field variant is the default): outline (default) is a white field with a 1px edge; subtle is soft with a 1px tone edge (border when neutral); soft is a grey well with no edge at all, the same fill as Input soft, for a select on a grey panel. The faces match Input state for state: the same fill and edge for the same variant. The listbox is the same Menu surface in every variant.',
  },
});
