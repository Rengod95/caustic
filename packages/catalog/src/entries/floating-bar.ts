import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'floating-bar',
  intent: 'A capsule toolbar floating over the canvas: tools and toggles, grouped with separators.',
  roles: ['canvas.control', 'action.group'],
  alsoFits: ['choice.single', 'action.icon'],
  placement: ['canvas', 'overlay', 'stage'],
  keywords: [
    'tool dock',
    'toolbox',
    'tool palette',
    'contextual toolbar',
    'action bar',
    'bottom bar',
    'hud',
  ],
  pairs: ['number-stepper', 'button', 'tooltip', 'canvas-selection'],
  consider: [
    { id: 'button-group', when: 'a few attached buttons belong inline with other content' },
  ],
  guidance: [
    'Use lg for the main tool capsule, md for canvas option toggles, and sm for a contextual bar above a selection.',
    'Use orientation="vertical" for a dock along the canvas edge; keep the zoom NumberStepper in horizontal bars.',
  ],
  category: 'canvas',
  keyboard: {
    ArrowRight: 'move focus to the next item (orientation horizontal; ignored when vertical)',
    ArrowLeft: 'move focus to the previous item (orientation horizontal; ignored when vertical)',
    ArrowDown: 'move focus to the next item (orientation vertical; ignored when horizontal)',
    ArrowUp: 'move focus to the previous item (orientation vertical; ignored when horizontal)',
    Home: 'focus the first item',
    End: 'focus the last item',
    Enter: 'activate the focused item',
    Space: 'activate the focused item',
    Tab: 'enter and leave the toolbar (roving tabindex: one tab stop; controls composed into the bar, such as the zoom NumberStepper, stay reachable with the arrow keys)',
  },
  pointer: [
    'hover fills the item with fill-hover in 120ms',
    'hover or keyboard focus shows the item shortcut hint (hidden at rest)',
    'click activates; a toggle flips pressed',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'Root is role="toolbar" with aria-label; every item has aria-label naming the tool and its shortcut ("Move V"); the icon, the badge and the shortcut hint are aria-hidden.',
      'The root carries aria-orientation matching its layout. A separator is perpendicular to the bar: aria-orientation="vertical" in a horizontal bar, "horizontal" in a vertical bar.',
      'On items expose aria-pressed; the ink fill is not the only signal.',
    ],
  },
  props: {
    label: 'Accessible name of the toolbar, rendered as aria-label ("Canvas tools").',
    variant: 'Emphasis of the capsule (see variants).',
    radius: 'Corner radius of the capsule.',
    shadow: 'Elevation of the capsule. Unset is md, or none for a ghost.',
    size: 'Item size 34, 30, 28, 24 (lg, md, sm, xs); capsule padding 4 (2 at xs); icon 16, 14, 14, 12.',
    orientation:
      'Layout axis, arrow-key axis and aria-orientation of the toolbar; groups and the separator follow it.',
    pressed:
      'FloatingBarItem prop. A toggle that is on (Show grid): aria-pressed, inverted to ink (surface-inverse, text-inverse).',
    active:
      'FloatingBarItem prop. The current tool (Move): aria-pressed, fill-selected with primary text. A location, not a selection. A tool is active or not; a toggle is pressed or not.',
    badge:
      'FloatingBarItem prop. A short count on the top end corner. Decorative: repeat the number in the aria-label.',
    disabled: 'FloatingBarItem prop. Native disabled.',
    shortcut: 'FloatingBarItem prop. The one-letter hint.',
    icon: 'FloatingBarItem prop. The icon.',
    children:
      'FloatingBarGroup, FloatingBarItem, FloatingBarSeparator, or a composed control such as the zoom NumberStepper.',
  },
  events: {
    onClick:
      'FloatingBarItem prop: an item is activated by pointer, Enter or Space and is not disabled',
    onPressedChange:
      'FloatingBarItem prop: a toggle item is activated; the argument is the new on state',
  },
  variants: {
    variant:
      'Emphasis of the capsule, strongest first. solid = raised fill (surface-raised) with the height shadow, the default. subtle = the soft face (surface-muted) with a 1px inside edge (border). soft = the soft face. outline = raised fill with a 1px edge (border). ghost = transparent with no shadow, so the items float on the canvas. A toolbar ghost draws no raised fill, unlike the popover ghost, because its items must float.',
    radius:
      'Corner radius of the capsule. A bar is a container, so full is not offered. md is the 14px toolbar corner, the default. The items keep their own corner (10).',
    shadow: 'Elevation of the capsule. Unset is md; a ghost bar is none unless a shadow is set.',
    orientation:
      'Main axis of the capsule. horizontal = a row (the default). vertical = a column for a tool dock: items, groups and separators stack top to bottom and the arrow keys follow the axis.',
  },
});
