import { sqBox, sqRect } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const actionIcons: readonly IconDef[] = [
  {
    name: 'Check',
    category: 'actions',
    domain: 'core',
    tags: ['check', 'done', 'confirm', 'approve', 'tick'],
    outline: [['path', { d: 'M5 12.6 9.4 17 19 7' }]],
  },
  {
    name: 'CheckAll',
    category: 'actions',
    domain: 'core',
    tags: ['check', 'double', 'read', 'complete', 'all'],
    outline: [['path', { d: 'M3.5 12.8 7.6 17l8.2-9M10.5 15.2 12.3 17l8.2-9' }]],
  },
  {
    name: 'Clipboard',
    category: 'actions',
    domain: 'core',
    tags: ['clipboard', 'paste', 'copy', 'notes'],
    outline: [
      [
        'path',
        {
          d: 'M9 5.5H7.2C5.4 5.5 4.5 6.4 4.5 8.2v9.6c0 1.8.9 2.7 2.7 2.7h9.6c1.8 0 2.7-.9 2.7-2.7V8.2c0-1.8-.9-2.7-2.7-2.7H15',
        },
      ],
      sqBox(9, 3.5, 6, 3.6, 1.5),
    ],
    solid: {
      fill: [['path', { d: sqRect(4.5, 5.5, 15, 15, 3.6) }]],
      cut: [
        [
          'rect',
          { x: 8.5, y: 4.2, width: 7, height: 3.4, rx: 1.4, fill: 'currentColor', stroke: 'none' },
        ],
      ],
      stroke: [sqBox(9, 3.5, 6, 3.4, 1.4)],
    },
  },
  {
    name: 'ClipboardCheck',
    category: 'actions',
    domain: 'core',
    tags: ['clipboard', 'copied', 'check', 'done'],
    outline: [
      [
        'path',
        {
          d: 'M9 5.5H7.2C5.4 5.5 4.5 6.4 4.5 8.2v9.6c0 1.8.9 2.7 2.7 2.7h9.6c1.8 0 2.7-.9 2.7-2.7V8.2c0-1.8-.9-2.7-2.7-2.7H15',
        },
      ],
      sqBox(9, 3.5, 6, 3.6, 1.5),
      ['path', { d: 'M9.2 13.5 11.1 15.4 15 11.3' }],
    ],
    solid: {
      fill: [['path', { d: sqRect(4.5, 5.5, 15, 15, 3.6) }]],
      cut: [
        [
          'rect',
          { x: 8.5, y: 4.2, width: 7, height: 3.4, rx: 1.4, fill: 'currentColor', stroke: 'none' },
        ],
        ['path', { d: 'M9.2 13.5 11.1 15.4 15 11.3', stroke: 'currentColor', strokeWidth: 2 }],
      ],
      stroke: [sqBox(9, 3.5, 6, 3.4, 1.4)],
    },
  },
  {
    name: 'Copy',
    category: 'actions',
    domain: 'core',
    tags: ['copy', 'duplicate', 'clone', 'clipboard'],
    outline: [
      sqBox(8.5, 8.5, 11.5, 11.5, 3.3),
      [
        'path',
        { d: 'M5.8 15.5c-1.3 0-1.8-.7-1.8-2.1V6.6C4 4.8 4.8 4 6.6 4h6.8c1.4 0 2.1.5 2.1 1.8' },
      ],
    ],
    solid: {
      fill: [sqBox(8.5, 8.5, 11.5, 11.5, 3.3)],
      stroke: [
        [
          'path',
          {
            d: 'M5.8 15.5c-1.3 0-1.8-.7-1.8-2.1V6.6C4 4.8 4.8 4 6.6 4h6.8c1.4 0 2.1.5 2.1 1.8',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'Download',
    category: 'actions',
    domain: 'core',
    tags: ['download', 'save', 'export', 'arrow'],
    outline: [
      ['path', { d: 'M12 4.5v10.5M8 11.2 12 15.2l4-4' }],
      ['path', { d: 'M4.5 15.5v1.3c0 1.8.9 2.7 2.7 2.7h9.6c1.8 0 2.7-.9 2.7-2.7v-1.3' }],
    ],
  },
  {
    name: 'Ellipsis',
    category: 'actions',
    domain: 'core',
    tags: ['more', 'dots', 'ellipsis', 'menu', 'overflow'],
    outline: [
      ['circle', { cx: 6, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 12, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 18, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 6, cy: 12, r: 1.7 }],
        ['circle', { cx: 12, cy: 12, r: 1.7 }],
        ['circle', { cx: 18, cy: 12, r: 1.7 }],
      ],
    },
  },
  {
    name: 'EllipsisVertical',
    category: 'actions',
    domain: 'core',
    tags: ['more', 'dots', 'vertical', 'menu', 'overflow'],
    outline: [
      ['circle', { cx: 12, cy: 6, r: 1.25, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 12, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 12, cy: 18, r: 1.25, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 12, cy: 6, r: 1.7 }],
        ['circle', { cx: 12, cy: 12, r: 1.7 }],
        ['circle', { cx: 12, cy: 18, r: 1.7 }],
      ],
    },
  },
  {
    name: 'Filter',
    category: 'actions',
    domain: 'core',
    tags: ['filter', 'funnel', 'refine', 'query'],
    outline: [
      [
        'path',
        {
          d: 'M4.2 5.4c-.4-.5 0-1.2.6-1.2h14.4c.6 0 1 .7.6 1.2l-5.5 6.8c-.2.3-.3.6-.3 1v5.2c0 .6-.6 1-1.1.7l-2.3-1.2c-.4-.2-.6-.6-.6-1V13.2c0-.4-.1-.7-.3-1Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M4.2 5.4c-.4-.5 0-1.2.6-1.2h14.4c.6 0 1 .7.6 1.2l-5.5 6.8c-.2.3-.3.6-.3 1v5.2c0 .6-.6 1-1.1.7l-2.3-1.2c-.4-.2-.6-.6-.6-1V13.2c0-.4-.1-.7-.3-1Z',
          },
        ],
      ],
    },
  },
  {
    name: 'Minus',
    category: 'actions',
    domain: 'core',
    tags: ['minus', 'remove', 'subtract', 'dash'],
    outline: [['path', { d: 'M5 12h14' }]],
  },
  {
    name: 'Pencil',
    category: 'actions',
    domain: 'core',
    tags: ['edit', 'pencil', 'write', 'rename'],
    outline: [
      ['path', { d: 'M14.7 5.3 18.7 9.3 9.2 18.8l-4.7 1 1-4.7Z' }],
      ['path', { d: 'M13 7l4 4' }],
    ],
    solid: {
      fill: [['path', { d: 'M14.7 5.3 18.7 9.3 9.2 18.8l-4.7 1 1-4.7Z' }]],
      cut: [['path', { d: 'M12.6 7.4l4 4', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Pin',
    category: 'actions',
    domain: 'core',
    tags: ['pin', 'stick', 'favorite', 'attach'],
    outline: [['path', { d: 'M9 4.5h6l-.8 4.8 2.8 2.7v1.5H7V12l2.8-2.7ZM12 13.5v6.5' }]],
    solid: {
      fill: [['path', { d: 'M9 4.5h6l-.8 4.8 2.8 2.7v1.5H7V12l2.8-2.7Z' }]],
      stroke: [['path', { d: 'M12 13.5v6.5', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Plus',
    category: 'actions',
    domain: 'core',
    tags: ['plus', 'add', 'new', 'create'],
    outline: [['path', { d: 'M12 5v14M5 12h14' }]],
  },
  {
    name: 'Redo2',
    category: 'actions',
    domain: 'core',
    tags: ['redo', 'forward', 'history'],
    outline: [['path', { d: 'M15 6.5 19.5 10.5 15 14.5M19 10.5H9.5a4.5 4.5 0 0 0 0 9H13' }]],
  },
  {
    name: 'RefreshCw',
    category: 'actions',
    domain: 'core',
    tags: ['refresh', 'sync', 'reload', 'retry'],
    outline: [
      [
        'path',
        {
          d: 'M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4.5 15M4.5 12a7.5 7.5 0 0 1 12.8-5.3L19.5 9M19.5 5v4h-4M4.5 19v-4h4',
        },
      ],
    ],
  },
  {
    name: 'RotateCcw',
    category: 'actions',
    domain: 'core',
    tags: ['undo', 'reset', 'retry', 'rotate', 'counterclockwise'],
    outline: [['path', { d: 'M4.5 9.5A7.8 7.8 0 1 1 5.8 16.5M4.5 4.8v4.8h4.8' }]],
  },
  {
    name: 'RotateCw',
    category: 'actions',
    domain: 'core',
    tags: ['reload', 'rotate', 'clockwise', 'refresh'],
    outline: [['path', { d: 'M19.5 9.5a7.8 7.8 0 1 0-1.3 7M19.5 4.8v4.8h-4.8' }]],
  },
  {
    name: 'Save',
    category: 'actions',
    domain: 'core',
    tags: ['save', 'floppy', 'commit', 'persist'],
    outline: [
      [
        'path',
        {
          d: 'M6.8 4h8.6c.7 0 1.3.3 1.8.8l2 2c.5.5.8 1.1.8 1.8v8.6c0 1.9-.9 2.8-2.8 2.8H6.8C4.9 20 4 19.1 4 17.2V6.8C4 4.9 4.9 4 6.8 4Z',
        },
      ],
      [
        'path',
        {
          d: 'M8 4.2v4.3c0 .7.3 1 1 1h5.5c.7 0 1-.3 1-1V4.5M8 19.8v-5.3c0-.8.4-1.2 1.2-1.2h5.6c.8 0 1.2.4 1.2 1.2v5.3',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M6.8 4h8.6c.7 0 1.3.3 1.8.8l2 2c.5.5.8 1.1.8 1.8v8.6c0 1.9-.9 2.8-2.8 2.8H6.8C4.9 20 4 19.1 4 17.2V6.8C4 4.9 4.9 4 6.8 4Z',
          },
        ],
      ],
      cut: [
        [
          'rect',
          { x: 8, y: 3.5, width: 7.5, height: 5.5, rx: 1, fill: 'currentColor', stroke: 'none' },
        ],
        [
          'rect',
          { x: 8, y: 13.5, width: 8, height: 7, rx: 1.2, fill: 'currentColor', stroke: 'none' },
        ],
      ],
    },
  },
  {
    name: 'Search',
    category: 'actions',
    domain: 'core',
    tags: ['search', 'find', 'magnifier', 'query'],
    outline: [
      ['circle', { cx: 10.75, cy: 10.75, r: 6.75 }],
      ['path', { d: 'M15.8 15.8 19.8 19.8' }],
    ],
    solid: {
      fill: [['circle', { cx: 10.75, cy: 10.75, r: 6.75 }]],
      cut: [['circle', { cx: 10.75, cy: 10.75, r: 2.6, fill: 'currentColor', stroke: 'none' }]],
      stroke: [['path', { d: 'M15.8 15.8 19.8 19.8', strokeWidth: 2.1 }]],
    },
  },
  {
    name: 'SearchX',
    category: 'actions',
    domain: 'core',
    tags: ['search', 'empty', 'no-results', 'clear'],
    outline: [
      ['circle', { cx: 10.75, cy: 10.75, r: 6.75 }],
      ['path', { d: 'M15.8 15.8 19.8 19.8M8.7 8.7l4.1 4.1M12.8 8.7l-4.1 4.1' }],
    ],
    solid: {
      fill: [['circle', { cx: 10.75, cy: 10.75, r: 6.75 }]],
      cut: [
        [
          'path',
          { d: 'M8.7 8.7l4.1 4.1M12.8 8.7l-4.1 4.1', stroke: 'currentColor', strokeWidth: 2 },
        ],
      ],
      stroke: [['path', { d: 'M15.8 15.8 19.8 19.8', strokeWidth: 2.1 }]],
    },
  },
  {
    name: 'Send',
    category: 'actions',
    domain: 'core',
    tags: ['send', 'submit', 'composer', 'message'],
    outline: [['path', { d: 'M19.8 4.4 10.5 13.7M19.8 4.4l-5.7 15.4-3.6-6.1-6.1-3.6Z' }]],
    solid: {
      fill: [['path', { d: 'M19.8 4.4l-5.7 15.4-3.6-6.1-6.1-3.6Z' }]],
      cut: [['path', { d: 'M19.8 4.4 10.5 13.7', stroke: 'currentColor', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'Settings',
    category: 'actions',
    domain: 'core',
    tags: ['settings', 'gear', 'preferences', 'config'],
    outline: [
      [
        'path',
        {
          d: 'M10.4 3.8c1-.6 2.2-.6 3.2 0l4.7 2.7c1 .6 1.6 1.6 1.6 2.8v5.4c0 1.2-.6 2.2-1.6 2.8l-4.7 2.7c-1 .6-2.2.6-3.2 0l-4.7-2.7c-1-.6-1.6-1.6-1.6-2.8V9.3c0-1.2.6-2.2 1.6-2.8Z',
        },
      ],
      ['circle', { cx: 12, cy: 12, r: 3 }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M10.4 3.8c1-.6 2.2-.6 3.2 0l4.7 2.7c1 .6 1.6 1.6 1.6 2.8v5.4c0 1.2-.6 2.2-1.6 2.8l-4.7 2.7c-1 .6-2.2.6-3.2 0l-4.7-2.7c-1-.6-1.6-1.6-1.6-2.8V9.3c0-1.2.6-2.2 1.6-2.8Z',
          },
        ],
      ],
      cut: [['circle', { cx: 12, cy: 12, r: 3.2, fill: 'currentColor', stroke: 'none' }]],
    },
  },
  {
    name: 'Share',
    category: 'actions',
    domain: 'core',
    tags: ['share', 'export', 'publish', 'send'],
    outline: [
      ['path', { d: 'M12 14.5V4.5M8.2 8.2 12 4.5l3.8 3.7' }],
      ['path', { d: 'M5 13v3.8c0 1.8.9 2.7 2.7 2.7h8.6c1.8 0 2.7-.9 2.7-2.7V13' }],
    ],
  },
  {
    name: 'SlidersHorizontal',
    category: 'actions',
    domain: 'core',
    tags: ['sliders', 'controls', 'tuning', 'filters', 'options'],
    outline: [
      ['path', { d: 'M4.5 7H8M12.5 7h7M4.5 12h9M18 12h1.5M4.5 17H7M11.5 17h8' }],
      ['circle', { cx: 10.25, cy: 7, r: 2.2 }],
      ['circle', { cx: 15.75, cy: 12, r: 2.2 }],
      ['circle', { cx: 9.25, cy: 17, r: 2.2 }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 10.25, cy: 7, r: 2.3 }],
        ['circle', { cx: 15.75, cy: 12, r: 2.3 }],
        ['circle', { cx: 9.25, cy: 17, r: 2.3 }],
      ],
      stroke: [
        [
          'path',
          { d: 'M4.5 7H8M12.5 7h7M4.5 12h9M18 12h1.5M4.5 17H7M11.5 17h8', strokeWidth: 1.85 },
        ],
      ],
    },
  },
  {
    name: 'SlidersVertical',
    category: 'actions',
    domain: 'core',
    tags: ['sliders', 'mixer', 'equalizer', 'vertical'],
    outline: [
      ['path', { d: 'M7 4.5V8M7 12.5v7M12 4.5v9M12 18v1.5M17 4.5V7M17 11.5v8' }],
      ['circle', { cx: 7, cy: 10.25, r: 2.2 }],
      ['circle', { cx: 12, cy: 15.75, r: 2.2 }],
      ['circle', { cx: 17, cy: 9.25, r: 2.2 }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 7, cy: 10.25, r: 2.3 }],
        ['circle', { cx: 12, cy: 15.75, r: 2.3 }],
        ['circle', { cx: 17, cy: 9.25, r: 2.3 }],
      ],
      stroke: [
        [
          'path',
          { d: 'M7 4.5V8M7 12.5v7M12 4.5v9M12 18v1.5M17 4.5V7M17 11.5v8', strokeWidth: 1.85 },
        ],
      ],
    },
  },
  {
    name: 'SortAsc',
    category: 'actions',
    domain: 'data-ops',
    tags: ['sort', 'ascending', 'order', 'table'],
    outline: [['path', { d: 'M4.5 7h8M4.5 12h6M4.5 17h4M16.5 18V6M13.5 9l3-3 3 3' }]],
  },
  {
    name: 'SortDesc',
    category: 'actions',
    domain: 'data-ops',
    tags: ['sort', 'descending', 'order', 'table'],
    outline: [['path', { d: 'M4.5 7h8M4.5 12h6M4.5 17h4M16.5 6v12M13.5 15l3 3 3-3' }]],
  },
  {
    name: 'SquarePen',
    category: 'actions',
    domain: 'core',
    tags: ['compose', 'edit', 'write', 'new-note'],
    outline: [
      [
        'path',
        {
          d: 'M12 4.5H7.6C5.4 4.5 4.5 5.4 4.5 7.6v8.8c0 2.2.9 3.1 3.1 3.1h8.8c2.2 0 3.1-.9 3.1-3.1V12',
        },
      ],
      ['path', { d: 'M16.6 4.2a1.7 1.7 0 0 1 2.4 2.4L11.5 14l-3.2.8.8-3.2Z' }],
    ],
  },
  {
    name: 'Trash2',
    category: 'actions',
    domain: 'core',
    tags: ['trash', 'delete', 'remove', 'bin', 'danger'],
    outline: [
      [
        'path',
        {
          d: 'M4.8 6.8h14.4M9.2 6.8V5.2c0-.9.5-1.4 1.4-1.4h2.8c.9 0 1.4.5 1.4 1.4v1.6M6.6 6.8l.7 10.7c.1 1.7 1 2.5 2.7 2.5h4c1.7 0 2.6-.8 2.7-2.5l.7-10.7M10.2 10.8V16M13.8 10.8V16',
        },
      ],
    ],
    solid: {
      fill: [
        ['path', { d: 'M6.6 6.8l.7 10.7c.1 1.7 1 2.5 2.7 2.5h4c1.7 0 2.6-.8 2.7-2.5l.7-10.7Z' }],
      ],
      cut: [
        ['path', { d: 'M10.2 10.8V16M13.8 10.8V16', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
      stroke: [
        [
          'path',
          {
            d: 'M4.8 6.8h14.4M9.2 6.8V5.2c0-.9.5-1.4 1.4-1.4h2.8c.9 0 1.4.5 1.4 1.4v1.6',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'Undo2',
    category: 'actions',
    domain: 'core',
    tags: ['undo', 'back', 'revert', 'history'],
    outline: [['path', { d: 'M9 6.5 4.5 10.5 9 14.5M5 10.5h9.5a4.5 4.5 0 0 1 0 9H11' }]],
  },
  {
    name: 'Upload',
    category: 'actions',
    domain: 'core',
    tags: ['upload', 'import', 'file', 'arrow'],
    outline: [
      ['path', { d: 'M12 15.2V4.8M8 8.6 12 4.8l4 3.8' }],
      ['path', { d: 'M4.5 15.5v1.3c0 1.8.9 2.7 2.7 2.7h9.6c1.8 0 2.7-.9 2.7-2.7v-1.3' }],
    ],
  },
  {
    name: 'UploadCloud',
    category: 'actions',
    domain: 'core',
    tags: ['upload', 'cloud', 'sync', 'storage'],
    outline: [
      [
        'path',
        { d: 'M8 17.5H6.8a3.8 3.8 0 0 1-.4-7.6A5.5 5.5 0 0 1 17 8.4a3.6 3.6 0 0 1 .7 7.1H16' },
      ],
      ['path', { d: 'M12 19.5V12M9.2 14.8 12 12l2.8 2.8' }],
    ],
  },
  {
    name: 'Wrench',
    category: 'actions',
    domain: 'dev-ops',
    tags: ['wrench', 'tool', 'fix', 'build', 'maintenance'],
    outline: [
      [
        'path',
        {
          d: 'M14.7 6.3a4.3 4.3 0 0 0-5.4 5.4l-5 5a1.8 1.8 0 1 0 2.5 2.5l5-5a4.3 4.3 0 0 0 5.4-5.4l-2.3 2.3-2.5-.5-.5-2.5Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M14.7 6.3a4.3 4.3 0 0 0-5.4 5.4l-5 5a1.8 1.8 0 1 0 2.5 2.5l5-5a4.3 4.3 0 0 0 5.4-5.4l-2.3 2.3-2.5-.5-.5-2.5Z',
          },
        ],
      ],
    },
  },
  {
    name: 'X',
    category: 'actions',
    domain: 'core',
    tags: ['close', 'cancel', 'dismiss', 'clear', 'x'],
    outline: [['path', { d: 'M6 6l12 12M18 6 6 18' }]],
  },
];
