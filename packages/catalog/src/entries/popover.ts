import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'popover',
  intent: 'A floating panel anchored to an element, with an optional title and close button: compact controls on press.',
  roles: ['overlay.anchored'],
  alsoFits: ['property.editor'],
  placement: ['overlay', 'toolbar', 'inspector'],
  keywords: ['flyout', 'popup', 'callout', 'dropdown panel', 'peek'],
  pairs: ['button', 'icon-button', 'number-field', 'color-picker'],
  consider: [
    { id: 'dialog', when: 'the panel asks for a blocking decision' },
    { id: 'menu', when: 'the panel is a list of actions' },
    { id: 'tooltip', when: 'it only names an icon control or shows its shortcut' },
  ],
  guidance: [
    'Give it a title (and showClose with closeLabel) when it holds controls; a tooltip is the compact hint, a popover is a panel you can operate.',
    'Width comes from size, not content; lay out the inner grid or rows yourself.',
    'A hover preview is a Tooltip; a popover always opens on press.',
  ],
});
