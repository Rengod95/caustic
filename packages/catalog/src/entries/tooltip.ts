import { defineEntry } from '../schema.ts';

export default defineEntry({
  id: 'tooltip',
  intent: 'Name an icon-only control and show its keyboard shortcut on hover or focus.',
  roles: ['overlay.hint'],
  placement: ['overlay', 'toolbar', 'inline', 'titlebar'],
  keywords: ['hint', 'hover text', 'info tip', 'title text', 'label tip'],
  pairs: ['icon-button', 'kbd', 'button-group'],
  consider: [
    { id: 'popover', when: 'the content is longer or holds links or controls' },
  ],
  guidance: [
    'It opens after 250 ms, and a neighbouring tooltip opens at once while you move along a toolbar (skipDelayDuration).',
    'Pass the shortcut prop instead of building Kbds by hand.',
    'The trigger keeps its own aria-label; the tooltip only adds to it. Keep essential instructions out of it; touch users never see a tooltip.',
  ],
  category: 'overlay',
  keyboard: {
    Escape: 'close',
    Tab: 'focus shows the tooltip; leaving focus hides it',
  },
  pointer: [
    'hover opens after delayDuration (250 ms); moving to another tooltip within skipDelayDuration (300 ms) opens it at once; leaving the trigger or the bubble closes it',
    'the bubble is not interactive but stays open while the pointer is over it',
  ],
  a11y: {
    labelRequired: false,
    notes: [
      'The trigger keeps its own accessible name; the tooltip only supplements it (aria-describedby).',
      'Text must not be the only place information appears; no links or buttons inside.',
    ],
  },
  props: {
    content: 'The text.',
    shortcut: 'Chord shown in a Kbd after the text, e.g. ⌘Z.',
    side: 'Preferred side; flips on collision.',
    align: 'Alignment against the trigger.',
    arrow: 'Show the 8px arrow. Off by default (owner 2026-10-28): the arrow was decoration that pushed the bubble 10px off a small icon button; without it the bubble sits 6px away.',
    sideOffset: 'Distance between trigger and bubble in px: 6 without the arrow, 10 with it (includes the 4px arrow).',
    delayDuration: 'Hover delay in ms before opening. 250 (was 400): a hint should appear as the pointer settles, not after a pause.',
    skipDelayDuration: 'After one tooltip closes, the window in ms in which the next tooltip opens with no delay (moving along a toolbar).',
    open: 'Controlled open state.',
    defaultOpen: 'Uncontrolled initial open state.',
    children: 'The trigger element.',
    size: 'Height and type: xs and sm 24 (control-sm), md 28 (control-md), lg 32 (control-lg). Type: xs caption, sm and md small, lg body. Padding Y·X 2·6, 4·8, 6·8, 6·10.',
  },
  events: {
    onOpenChange: 'the bubble opens or closes',
  },
});
