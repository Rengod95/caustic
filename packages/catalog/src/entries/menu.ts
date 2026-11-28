import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'menu',
  intent:
    'A floating list of actions and choices opened from a button, with icons, shortcuts and groups.',
  roles: ['overlay.anchored', 'action.secondary'],
  alsoFits: ['input.pick', 'choice.single'],
  placement: ['overlay', 'toolbar', 'titlebar', 'card'],
  keywords: ['dropdown', 'context menu', 'action menu', 'overflow menu', 'kebab', 'more menu'],
  pairs: ['icon-button', 'button', 'kbd', 'picker-trigger'],
  consider: [
    { id: 'select', when: 'the choice is a form value rather than a command' },
    { id: 'combobox', when: 'the list is long enough that people need to search it' },
    { id: 'popover', when: 'the floating panel holds controls rather than a list' },
  ],
  guidance: ['Destructive items sit last, below a separator, and name the outcome (Delete theme).'],
  category: 'overlay',
  keyboard: {
    ArrowDown: 'highlight the next item (wraps)',
    ArrowUp: 'highlight the previous item (wraps)',
    Home: 'highlight the first item',
    End: 'highlight the last item',
    'a–z': 'typeahead: highlight the next item whose label starts with the typed text',
    Enter: 'activate the highlighted item',
    Space: 'activate the highlighted item',
    Escape: 'close and return focus to the trigger',
    Tab: 'closes the menu',
  },
  pointer: [
    'hovering an item highlights it and moves focus to it',
    'pressing an item activates it and closes the menu',
    'pressing outside closes it',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'The trigger has aria-haspopup="menu" and aria-expanded; the surface is role="menu" labelled by the trigger.',
      'Choices that persist use role="menuitemradio" / "menuitemcheckbox" with aria-checked; plain actions are role="menuitem". The selected fill follows aria-checked, not the icon.',
      'Headings are labels of a group (aria-labelledby on the group), not items.',
      'Leading icons are aria-hidden; the destructive meaning is carried by the label text as well as the colour (danger-text on surface-raised passes 4.5:1).',
    ],
  },
  parts: {
    MenuGroup: 'Groups related items under one heading.',
    MenuSeparator: 'Thin line between groups of items.',
  },
  props: {
    variant: 'Surface emphasis. Subtle is the soft surface with a 1px edge in the tone.',
    radius: 'Corner radius of the surface.',
    shadow: 'Elevation of the surface. Default md; a ghost menu defaults to none.',
    size: 'The option row scale on every MenuItem (shared with Select and Combobox): xs 32 (default), sm 36, md 40, lg 44; padding 8 / 10 / 12 / 12, gap 8 / 8 / 10 / 10, body text.',
    open: 'Controlled open state.',
    defaultOpen: 'Uncontrolled initial state.',
    trigger:
      'Element that opens the menu (rendered with asChild). A field-looking trigger is a PickerTrigger.',
    side: 'Side of the trigger. Flips when there is no room.',
    align: 'Alignment against the trigger.',
    inline:
      'Render the surface in place, open, without portal, positioning or dismissal on outside press. For documentation pages.',
    selected:
      'MenuItem prop. Marks the chosen item (fill-selected, text colours kept, trailing check); sets aria-checked inside a radio group.',
    disabled: 'MenuItem prop. Not activatable; label, icon and end in disabled text colour.',
    icon: 'MenuItem prop. Leading icon or swatch.',
    end: 'MenuItem prop. Trailing meta text or Kbd chord.',
  },
  events: {
    onOpenChange: 'Escape, selecting an item or an outside press closes it; the trigger opens it',
    onSelect: 'an item is activated by pointer, Enter or Space (MenuItem prop)',
  },
  variants: {
    variant:
      'Surface emphasis. solid (default) = raised fill with the shadow; subtle = the soft wash with a 1px inside edge in the tone (neutral: border); soft = the tone wash; outline = raised fill with a 1px rim; ghost = raised fill with no shadow (a floating surface is never see-through).',
    radius: 'Corner radius of the surface. Default md (14). Items keep md.',
    shadow: 'Elevation of the surface. Default md; none = flat. A ghost menu defaults to none.',
  },
});
