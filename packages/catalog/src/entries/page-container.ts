import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'page-container',
  intent:
    'Center a page canvas with semantic max-width bounds, responsive gutters and vertical band spacing.',
  roles: ['layout.structure'],
  alsoFits: ['layout.container'],
  placement: ['page', 'stage'],
  keywords: ['container', 'wrapper', 'max-width', 'gutter', 'page canvas', 'shell'],
  pairs: ['section-header', 'bento-grid', 'split-layout', 'card'],
  consider: [
    {
      id: 'cover',
      when: 'centering content vertically across a full viewport or dialog height',
    },
  ],
  guidance: [
    'Use narrow for settings and prose, md or lg for product dashboards, and xl for wide showcases.',
    'Let density control vertical gaps between top-level bands instead of adding outer margins on children.',
    'Render as="main" once per document when the container owns the primary page landmark.',
  ],
  category: 'structure',
  a11y: {
    labelRequired: false,
    notes: [
      'Renders a div by default; pass as="main" only when there is no enclosing main landmark.',
      'Use as="article" for standalone editorial or documentation entries.',
    ],
  },
  props: {
    width:
      'Page maximum width: narrow (52rem), md (64rem), lg (72rem, default), xl (80rem) or full.',
    density:
      'Vertical stack gap and block padding rhythm: compact (24 / 16), product (32 / 24), editorial (48 / 48) or spacious (64 / 64).',
    gutters: 'Responsive horizontal inset: none, product (16 / 32) or editorial (24 / 48).',
    as: 'Root HTML element: div (default), article or main.',
    children: 'Top-level page sections such as screen headers, grids, and split views.',
  },
  variants: {
    width: 'Page width ceiling mapped to the semantic page-width tokens.',
    density: 'Vertical band cadence controlling stack gap and top/bottom padding.',
    gutters: 'Horizontal padding stepping up cleanly at wider viewports.',
  },
});
