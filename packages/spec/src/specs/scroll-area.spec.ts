import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'scroll-area',
  name: 'ScrollArea',
  category: 'structure',
  status: 'ready',
  purpose: 'A scroll container with a token-styled thin scrollbar, optional edge fade and overflow state attributes. It keeps native scrolling (wheel, touch, keyboard, find-in-page) and replaces the Studio overlay that tracked arbitrary scroll containers.',
  description: 'One wrapper plus one native scrolling viewport; no Radix and no custom scrollbar thumb. The scrollbar is the browser\'s thin scrollbar. Its thumb is border-strong, shown on hover and focus, or always. The scrollbar is thin at rest and widens to the platform width while the pointer is over the area, so the thumb is easier to grab. The area is a pure layout primitive: it has no surface, tone, radius or elevation of its own; put the fill and edge on the parent. The viewport reports whether more content lies before or after the visible window through data attributes, which the edge fade and the consumer (for example a sticky shadow) read. The viewport is a keyboard-focusable region only while it actually overflows.',
  role: null,
  slots: [
    { name: 'root', el: 'div', description: 'Relative, min-height 0 and min-width 0 so it can shrink inside a flex or grid parent; fills the space the parent gives it (the parent sets the bounded size). overflow hidden. The corner follows the parent\'s radius; there is no surface.' },
    { name: 'viewport', el: 'div', parent: 'root', role: 'region', description: 'The native scroller: fills the root, overflow auto on the axes named by orientation (hidden on the other), overscroll-behavior contain, scroll-behavior auto. Carries tabIndex 0 and role="region" with aria-label only while it overflows and a label is given. Data attributes data-overflow-y-start / -y-end / -x-start / -x-end ("true" when content lies before / after the visible window on that axis; present only for scrollable axes). With fade on, a mask-image fades the first and last band of the overflowing axis, only on the side where content continues: 24px.' },
    { name: 'content', el: 'div', parent: 'viewport', description: 'Plain wrapper for the children, min-width 0; with horizontal scrolling it is width max-content so it can exceed the viewport.' },
  ],
  variants: {
    orientation: { values: ['vertical', 'horizontal', 'both'], default: 'vertical', description: 'Which axes scroll; the others are overflow hidden. vertical for lists, trees, logs and chat; horizontal for one row of tokens or chips; both only for a grid that scrolls on two axes.' },
  },
  states: {
    'focus-visible': { pseudo: ['focus', 'focus-visible'], target: 'viewport' },
  },
  props: {
    orientation: { type: "'vertical' | 'horizontal' | 'both'", default: 'vertical', description: 'Which axes scroll. The others are overflow hidden.' },
    scrollbar: { type: "'hover' | 'always'", default: 'hover', description: 'Scrollbar visibility: hover shows the thumb on pointer, focus and scroll; always keeps it visible for dense reference panes.' },
    fade: { type: 'boolean', default: false, description: 'Fade the content out at the edges where more content continues (mask on the viewport, so it works on any surface colour).' },
    label: { type: 'string', description: 'Accessible name for the scrolling region. When given, the viewport is role="region" with this aria-label while it overflows. Supplied by the app so it can be translated. Provide it whenever the area is a primary reading surface (chat, layer tree, token list).' },
    viewportRef: { type: 'Ref<HTMLDivElement>', description: 'Ref to the scrolling element, for scroll-to-bottom and measuring.' },
    children: { type: 'ReactNode', description: 'Scrolled content.' },
  },
  events: {
    onScroll: { payload: 'UIEvent<HTMLDivElement>', when: 'the viewport scrolls (native scroll event, unthrottled)' },
  },
  styles: [
    { slot: 'viewport', when: { state: 'focus-visible' }, expect: { ring: 'focus' }, note: 'Focus ring is inset so the root\'s overflow hidden does not clip it.' },
    { slot: 'viewport', expect: { outline: 'none' } },
  ],
  behavior: {
    keyboard: {
      ArrowDown: 'scroll down by the native line step (focused viewport, vertical axis)',
      ArrowUp: 'scroll up',
      PageDown: 'scroll down by one viewport',
      PageUp: 'scroll up by one viewport',
      Home: 'scroll to the start',
      End: 'scroll to the end',
      'ArrowRight / ArrowLeft': 'scroll horizontally when orientation includes horizontal',
    },
    pointer: [
      'wheel, trackpad and touch scroll natively; the component never intercepts or re-dispatches them',
      'the thumb is draggable with the native scrollbar',
      'overscroll is contained so a scrolled-to-end panel does not scroll the page behind it',
      'scroll-behavior is auto: keyboard scrolling is immediate; reduced motion needs no extra handling',
    ],
    scenarios: [
      { name: 'overflow state at rest', props: { label: 'Layers' }, steps: [], expect: [{ slot: 'viewport', attr: { 'data-overflow-y-start': 'false', 'data-overflow-y-end': 'true', tabindex: '0', role: 'region', 'aria-label': 'Layers' } }] },
      { name: 'ArrowDown scrolls', props: { label: 'Layers' }, steps: [{ do: 'focus', slot: 'viewport' }, { do: 'press', key: 'ArrowDown' }], expect: [{ slot: 'viewport', attr: { 'data-overflow-y-start': 'true', 'data-overflow-y-end': 'true' } }] },
      { name: 'End reaches the end', props: { label: 'Layers' }, steps: [{ do: 'focus', slot: 'viewport' }, { do: 'press', key: 'End' }], expect: [{ slot: 'viewport', attr: { 'data-overflow-y-start': 'true', 'data-overflow-y-end': 'false' } }] },
      { name: 'Home returns to the start', props: { label: 'Layers' }, steps: [{ do: 'focus', slot: 'viewport' }, { do: 'press', key: 'End' }, { do: 'press', key: 'Home' }], expect: [{ slot: 'viewport', attr: { 'data-overflow-y-start': 'false', 'data-overflow-y-end': 'true' } }] },
      { name: 'PageDown scrolls by a page', props: { label: 'Layers' }, steps: [{ do: 'focus', slot: 'viewport' }, { do: 'press', key: 'PageDown' }], expect: [{ slot: 'viewport', attr: { 'data-overflow-y-start': 'true' } }] },
      { name: 'horizontal scrolls with ArrowRight', props: { orientation: 'horizontal', label: 'Tokens' }, steps: [{ do: 'focus', slot: 'viewport' }, { do: 'press', key: 'ArrowRight' }], expect: [{ slot: 'viewport', attr: { 'data-overflow-x-start': 'true', 'data-overflow-x-end': 'true' } }] },
      { name: 'scroll event is reported', props: { label: 'Layers' }, steps: [{ do: 'focus', slot: 'viewport' }, { do: 'press', key: 'End' }], expect: [{ event: 'onScroll' }] },
    ],
  },
  a11y: {
    labelRequired: false,
    minHit: 24,
    attrs: {},
    notes: [
      'A scrollable region must be reachable by keyboard (axe scrollable-region-focusable): the viewport takes tabIndex 0 only while content overflows, and drops it when everything fits so it does not add an empty tab stop.',
      'role="region" needs an accessible name; it is applied only when label is given. Areas that already sit inside a labelled landmark (a SidePanel body) and are not the main reading surface can omit label, in which case the viewport keeps tabIndex 0 but no region role.',
      'Native scrollbars keep platform behaviour for drag, click-to-page and assistive input; the component paints only colour and width through tokens.',
      'The edge fade is decorative and must not hide the last item: the faded band is 24px and the content keeps its own end padding.',
    ],
  },
  policies: ['P6', 'P8'],
  composition: { uses: [], radix: [] },
  examples: [
    { id: 'vertical', title: 'Scroll area · vertical', doc: 'react#scroll-area-vertical' },
  ],
  usage: [
    'Wrap a list, tree, log, chat or code block that must scroll inside a fixed height. The parent sets the height (a flex child with min-height 0, or an explicit height); the area never picks one.',
    'Use ScrollArea instead of a raw overflow-auto element when the area needs the thin token scrollbar, the edge fade or the overflow attributes.',
    'orientation: vertical (default) for lists and panels; horizontal for one row of tokens or chips; both only for a grid that scrolls on two axes.',
    'Turn fade on for a list that continues past the visible window, so the edge hints at more content. Keep it off where the first or last item must read at full strength.',
    'Use scrollbar always for dense reference panes (layer trees, token lists, long logs) where the thumb should show the position. Keep hover for side panels and chat.',
    'ScrollArea has no surface. Give the parent the fill, edge and radius; the area follows the parent corner.',
    'Use SidePanel for a panel with a header and a scrolling body. Give label when the area is a primary reading surface; use viewportRef to auto-scroll a chat, since the component never scrolls by itself.',
  ],
});
