import { defineSpec } from '../schema.ts';

export default defineSpec({
  id: 'alias-chain',
  name: 'AliasChain',
  category: 'data',
  status: 'ready',
  purpose: 'Shows how a token resolves: the names it passes through, joined by arrows, ending on the primitive it finally reads from.',
  description: 'A single wrapping line of token chips (the mono Badge): component token, then semantic token, then primitive. Fresnel\'s arrow (the Solar ArrowRight icon, tertiary) joins one chip to the next. The last chip is the resolved value: medium weight and a border.strong edge. Read-only; for a token you can interact with use Badge (mono). It has no tone, variant, radius or shadow.',
  role: 'list',
  slots: [
    { name: 'root', el: 'ol', role: 'list', description: 'The chain. Flex, wrapping, centered, fixed 6px gap between segments and wrapped lines. Needs an accessible name (aria-label, for example "Alias chain for button/bg").' },
    { name: 'item', el: 'li', parent: 'root', description: 'One name with the arrow that leads into it (the first has none), so a wrapped line starts with its arrow: inline-flex, centered, same gap as the chain.' },
    { name: 'name', el: 'span', parent: 'item', description: 'The chip: a Badge in its mono form (sunken well, 1px border edge, mono text, sm radius). Its height and type follow size, and its inline padding is symmetric and the same as the Badge chip at that size (6 / 8 / 10 / 12; height 20 / 24 / 28 / 32), because the chip carries no icon.' },
    { name: 'arrow', el: 'span', parent: 'item', description: 'Connector before a chip (not the first), inside its list item: the ArrowRight icon, 12px (14 at md, 16 at lg), text.tertiary, centred on the chip. Decorative (aria-hidden).' },
    { name: 'resolved', el: 'li', parent: 'root', description: 'The last chip, the primitive the chain resolves to: the same Badge with medium weight and a border.strong edge. aria-current="true".' },
  ],
  variants: {
    gap: { values: ['auto', 'none', 'xs', 'sm', 'md', 'lg', 'xl'], default: 'auto', description: 'Space between an arrow and its chip: auto 6, none 0, xs 4, sm 8, md 12, lg 16, xl 24.' },
  },
  sizes: { values: ['xs', 'sm', 'md', 'lg'], default: 'md' },
  props: {
    size: { type: "'xs' | 'sm' | 'md' | 'lg'", default: 'md', description: 'Chip height and type and the arrow size: xs 18 / sm 20 / md 24 / lg 28 high; arrow 12 / 12 / 14 / 16.' },
    gap: { type: "'auto' | 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: 'auto', description: 'Space between an arrow and the chip it leads into (the own 6px gap of the chain between segments and wrapped lines stays): auto 6, none 0, xs 4, sm 8, md 12, lg 16, xl 24.' },
    items: { type: 'string[]', required: true, description: 'Names from the starting token to the resolved one (at least one).' },
    'aria-label': { type: 'string', required: true, description: 'Accessible name of the chain.' },
  },
  styles: [
    { slot: 'root', expect: { gap: 6 } },
    { slot: 'name', expect: { fg: 'text', edge: 'border', radius: 'sm', font: 'mono', text: 'code-sm' } },
    { slot: 'arrow', expect: { fg: 'text.tertiary' } },
    { slot: 'resolved', expect: { weight: 500 } },
    { slot: 'item', expect: { gap: 6 } },
  ],
  behavior: { pointer: ['read-only'] },
  a11y: {
    labelRequired: true,
    minHit: 24,
    notes: [
      'An ordered list read as "button/bg, accent/solid, lagoon/600"; the arrows are decorative and sit inside the list items, so the list holds only li children.',
      'The resolved name is marked with aria-current="true" in addition to its stronger edge and weight.',
    ],
  },
  policies: ['P4', 'P6'],
  composition: { uses: ['badge'] },
  examples: [],
  usage: [
    'Fixture render(props): aria-label "Alias chain for button/bg" and items ["button/bg", "accent/solid", "lagoon/600"]; the last is the resolved name.',
    'No example of its own: it appears in the token binding doc frame (token-binding#token-binding) together with a color field that has no Caustic component yet, so that section is not reproducible.',
  ],
});
