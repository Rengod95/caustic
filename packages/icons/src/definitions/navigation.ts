import { sqBox, sqRect } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const navigationIcons: readonly IconDef[] = [
  {
    name: 'ArrowDown',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'down', 'south', 'direction'],
    outline: [['path', { d: 'M12 5v14M6.5 13.5 12 19l5.5-5.5' }]],
  },
  {
    name: 'ArrowDownRight',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'diagonal', 'down', 'right'],
    outline: [['path', { d: 'M7 7l10 10M17 8v9H8' }]],
  },
  {
    name: 'ArrowDownToLine',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'download', 'bottom', 'line'],
    outline: [['path', { d: 'M12 4v11.5M7.5 11l4.5 4.5L16.5 11M5 19.5h14' }]],
  },
  {
    name: 'ArrowLeft',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'left', 'back', 'previous'],
    outline: [['path', { d: 'M19 12H5M10.5 6.5 5 12l5.5 5.5' }]],
  },
  {
    name: 'ArrowLeftRight',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'swap', 'exchange', 'bidirectional'],
    outline: [
      ['path', { d: 'M4.5 9h15M15.5 5.5 19.5 9l-4 3.5M19.5 15h-15M8.5 11.5 4.5 15l4 3.5' }],
    ],
  },
  {
    name: 'ArrowRight',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'right', 'next', 'forward'],
    outline: [['path', { d: 'M5 12h14M13.5 6.5 19 12l-5.5 5.5' }]],
  },
  {
    name: 'ArrowRightToLine',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'right', 'end', 'line'],
    outline: [['path', { d: 'M4 12h11.5M11 7.5 15.5 12 11 16.5M19.5 5v14' }]],
  },
  {
    name: 'ArrowUp',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'up', 'north', 'top'],
    outline: [['path', { d: 'M12 19V5M6.5 10.5 12 5l5.5 5.5' }]],
  },
  {
    name: 'ArrowUpDown',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'sort', 'vertical', 'reorder'],
    outline: [['path', { d: 'M8.5 4.5v15M5 8l3.5-3.5L12 8M15.5 19.5v-15M12 16l3.5 3.5L19 16' }]],
  },
  {
    name: 'ArrowUpRight',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'external', 'link', 'diagonal'],
    outline: [['path', { d: 'M8 7h9v9M16.7 7.3 7 17' }]],
  },
  {
    name: 'ArrowUpToLine',
    category: 'navigation',
    domain: 'core',
    tags: ['arrow', 'upload', 'top', 'line'],
    outline: [['path', { d: 'M12 20V8.5M7.5 13 12 8.5 16.5 13M5 4.5h14' }]],
  },
  {
    name: 'ChevronDown',
    category: 'navigation',
    domain: 'core',
    tags: ['chevron', 'down', 'expand', 'dropdown'],
    outline: [['path', { d: 'M6 9.5 12 15l6-5.5' }]],
  },
  {
    name: 'ChevronLeft',
    category: 'navigation',
    domain: 'core',
    tags: ['chevron', 'left', 'back', 'previous'],
    outline: [['path', { d: 'M14.5 6 9 12l5.5 6' }]],
  },
  {
    name: 'ChevronRight',
    category: 'navigation',
    domain: 'core',
    tags: ['chevron', 'right', 'forward', 'next'],
    outline: [['path', { d: 'M9.5 6 15 12l-5.5 6' }]],
  },
  {
    name: 'ChevronUp',
    category: 'navigation',
    domain: 'core',
    tags: ['chevron', 'up', 'collapse'],
    outline: [['path', { d: 'M6 14.5 12 9l6 5.5' }]],
  },
  {
    name: 'ChevronsLeft',
    category: 'navigation',
    domain: 'core',
    tags: ['chevrons', 'left', 'first', 'collapse'],
    outline: [['path', { d: 'M12 7 7 12l5 5M17.5 7l-5 5 5 5' }]],
  },
  {
    name: 'ChevronsRight',
    category: 'navigation',
    domain: 'core',
    tags: ['chevrons', 'right', 'last', 'expand'],
    outline: [['path', { d: 'M6.5 7l5 5-5 5M12 7l5 5-5 5' }]],
  },
  {
    name: 'ChevronsUpDown',
    category: 'navigation',
    domain: 'core',
    tags: ['chevrons', 'select', 'combobox', 'sort'],
    outline: [['path', { d: 'M8 9l4-4 4 4M8 15l4 4 4-4' }]],
  },
  {
    name: 'Compass',
    category: 'navigation',
    domain: 'core',
    tags: ['compass', 'explore', 'discover', 'navigation'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M15.6 8.4 13.7 13.7 8.4 15.6 10.3 10.3Z' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [
        [
          'path',
          { d: 'M15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2Z', fill: 'currentColor', stroke: 'none' },
        ],
      ],
    },
  },
  {
    name: 'CornerUpRight',
    category: 'navigation',
    domain: 'core',
    tags: ['corner', 'reply', 'forward', 'return'],
    outline: [['path', { d: 'M15 13.5 19.5 9 15 4.5M4.5 19.5V13c0-2.5 1.5-4 4-4h11' }]],
  },
  {
    name: 'ExternalLink',
    category: 'navigation',
    domain: 'core',
    tags: ['external', 'open', 'new-tab', 'url'],
    outline: [
      ['path', { d: 'M14 4.5h5.5V10M19.2 4.8 11 13' }],
      [
        'path',
        {
          d: 'M18.5 14v2.3c0 2.2-1 3.2-3.2 3.2H7.7c-2.2 0-3.2-1-3.2-3.2V8.7c0-2.2 1-3.2 3.2-3.2H10',
        },
      ],
    ],
  },
  {
    name: 'FoldVertical',
    category: 'navigation',
    domain: 'core',
    tags: ['fold', 'collapse', 'compress', 'vertical'],
    outline: [
      [
        'path',
        { d: 'M4.5 12h15M12 3.5v5.5M9.5 6.5 12 9l2.5-2.5M12 20.5V15M9.5 17.5 12 15l2.5 2.5' },
      ],
    ],
  },
  {
    name: 'House',
    category: 'navigation',
    domain: 'core',
    tags: ['home', 'house', 'overview', 'dashboard', 'start'],
    outline: [
      [
        'path',
        {
          d: 'M4 10.6c0-.9.4-1.7 1.1-2.3L10.7 4c.8-.6 1.8-.6 2.6 0l5.6 4.3c.7.6 1.1 1.4 1.1 2.3v6.6c0 1.9-.9 2.8-2.8 2.8H6.8C4.9 20 4 19.1 4 17.2Z',
        },
      ],
      ['path', { d: 'M9.5 20v-5c0-1 .5-1.5 1.5-1.5h2c1 0 1.5.5 1.5 1.5v5' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M4 10.6c0-.9.4-1.7 1.1-2.3L10.7 4c.8-.6 1.8-.6 2.6 0l5.6 4.3c.7.6 1.1 1.4 1.1 2.3v6.6c0 1.9-.9 2.8-2.8 2.8H6.8C4.9 20 4 19.1 4 17.2Z',
          },
        ],
      ],
      cut: [
        [
          'rect',
          { x: 9.6, y: 13.5, width: 4.8, height: 7, rx: 1.5, fill: 'currentColor', stroke: 'none' },
        ],
      ],
    },
  },
  {
    name: 'Maximize',
    category: 'navigation',
    domain: 'core',
    tags: ['maximize', 'fullscreen', 'expand', 'viewport'],
    outline: [
      [
        'path',
        {
          d: 'M4.5 9V6.8c0-1.5.8-2.3 2.3-2.3H9M15 4.5h2.2c1.5 0 2.3.8 2.3 2.3V9M19.5 15v2.2c0 1.5-.8 2.3-2.3 2.3H15M9 19.5H6.8c-1.5 0-2.3-.8-2.3-2.3V15',
        },
      ],
    ],
  },
  {
    name: 'Maximize2',
    category: 'navigation',
    domain: 'core',
    tags: ['maximize', 'enlarge', 'expand', 'diagonal'],
    outline: [['path', { d: 'M14.5 4.5h5v5M19.2 4.8 14 10M9.5 19.5h-5v-5M4.8 19.2 10 14' }]],
  },
  {
    name: 'Menu',
    category: 'navigation',
    domain: 'core',
    tags: ['menu', 'hamburger', 'navigation', 'drawer'],
    outline: [['path', { d: 'M4.5 7h15M4.5 12h15M4.5 17h15' }]],
  },
  {
    name: 'Minimize2',
    category: 'navigation',
    domain: 'core',
    tags: ['minimize', 'shrink', 'collapse', 'diagonal'],
    outline: [['path', { d: 'M4.5 14.5h5v5M4.8 19.2 9.5 14.5M19.5 9.5h-5v-5M19.2 4.8 14.5 9.5' }]],
  },
  {
    name: 'PanelBottom',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'bottom', 'drawer', 'dock', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M3.8 15h16.4' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: sqRect(5.2, 5.6, 13.6, 8.2, 2.2), fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'PanelLeft',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'left', 'sidebar', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M9.2 4.3v15.4' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: sqRect(10.5, 5.6, 8.3, 12.8, 2.2), fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'PanelLeftClose',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'left', 'sidebar', 'close', 'collapse', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M9.2 4.3v15.4M15.9 9.5 13.4 12l2.5 2.5' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: 'M9.2 4v16', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['path', { d: 'M15.9 9.5 13.4 12l2.5 2.5', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'PanelLeftOpen',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'left', 'sidebar', 'open', 'expand', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M9.2 4.3v15.4M13.6 9.5 16.1 12l-2.5 2.5' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: 'M9.2 4v16', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['path', { d: 'M13.6 9.5 16.1 12l-2.5 2.5', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'PanelRight',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'right', 'inspector', 'sidebar', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M14.8 4.3v15.4' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: sqRect(5.2, 5.6, 8.3, 12.8, 2.2), fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'PanelRightClose',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'right', 'inspector', 'sidebar', 'close', 'collapse', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M14.8 4.3v15.4M8.1 9.5 10.6 12l-2.5 2.5' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: 'M14.8 4v16', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['path', { d: 'M8.1 9.5 10.6 12l-2.5 2.5', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'PanelRightOpen',
    category: 'navigation',
    domain: 'core',
    tags: ['panel', 'right', 'inspector', 'sidebar', 'open', 'expand', 'layout'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M14.8 4.3v15.4M10.4 9.5 7.9 12l2.5 2.5' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: 'M14.8 4v16', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['path', { d: 'M10.4 9.5 7.9 12l2.5 2.5', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'SidebarClose',
    category: 'navigation',
    domain: 'core',
    tags: ['sidebar', 'collapse', 'close', 'panel'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M9 4.3v15.4M15.8 9.5 13.3 12l2.5 2.5' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: 'M9 4v16', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['path', { d: 'M15.8 9.5 13.3 12l2.5 2.5', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'SidebarOpen',
    category: 'navigation',
    domain: 'core',
    tags: ['sidebar', 'expand', 'open', 'panel'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M9 4.3v15.4M13.5 9.5 16 12l-2.5 2.5' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [
        ['path', { d: 'M9 4v16', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['path', { d: 'M13.5 9.5 16 12l-2.5 2.5', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
];
