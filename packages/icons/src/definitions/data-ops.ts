import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const dataOpsIcons: readonly IconDef[] = [
  {
    name: 'BatchCheck',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['bulk', 'batch', 'multi-select', 'floating-bar'],
    outline: [
      sqBox(4, 4, 12.5, 12.5, 3.2),
      ['path', { d: 'M7.5 10.4 9.5 12.4l3.7-4M8.5 19.8h8.3c2 0 3-1 3-3V8.5' }],
    ],
    solid: {
      fill: [sqBox(4, 4, 12.5, 12.5, 3.2)],
      cut: [['path', { d: 'M7.4 10.4 9.5 12.5l3.8-4.1', stroke: 'currentColor', strokeWidth: 2 }]],
      stroke: [['path', { d: 'M8.5 19.8h8.3c2 0 3-1 3-3V8.5', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'Columns',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['columns', 'table', 'split', 'layout'],
    outline: [sqBox(3.5, 4.2, 17, 15.6, 3.8), ['path', { d: 'M9.5 4.5v15M14.5 4.5v15' }]],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 15.6, 3.8)],
      cut: [['path', { d: 'M9.5 4v16M14.5 4v16', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Database',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['database', 'sql', 'storage', 'warehouse', 'records'],
    outline: [
      [
        'path',
        {
          d: 'M19 6.8c0 1.5-3.1 2.7-7 2.7S5 8.3 5 6.8 8.1 4.1 12 4.1s7 1.2 7 2.7ZM5 6.8v10.4c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.8M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 4.1c-3.9 0-7 1.2-7 2.7v10.4c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.8c0-1.5-3.1-2.7-7-2.7Z',
          },
        ],
      ],
      cut: [
        [
          'path',
          {
            d: 'M4.5 7.2c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7',
            stroke: 'currentColor',
            strokeWidth: 1.8,
          },
        ],
        [
          'path',
          {
            d: 'M4.5 12.2c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7',
            stroke: 'currentColor',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'ExportArrow',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['export', 'csv', 'download', 'data'],
    outline: [
      [
        'path',
        {
          d: 'M14 4.5H7.2C5.2 4.5 4.2 5.5 4.2 7.5v9c0 2 1 3 3 3h9.6c2 0 3-1 3-3V14M13 11l6.5-6.5M15 4.5h4.5V9',
        },
      ],
    ],
  },
  {
    name: 'FilterFunnel',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['faceted-filter', 'filter', 'query', 'table'],
    outline: [['path', { d: 'M4 5.5h16M7 11.8h10M10.2 18h3.6' }]],
  },
  {
    name: 'Grid2x2',
    category: 'data-ops',
    domain: 'core',
    tags: ['grid', 'cards', '2x2', 'layout', 'tiles'],
    outline: [
      sqBox(4, 4, 6.8, 6.8, 2),
      sqBox(13.2, 4, 6.8, 6.8, 2),
      sqBox(4, 13.2, 6.8, 6.8, 2),
      sqBox(13.2, 13.2, 6.8, 6.8, 2),
    ],
    solid: {
      fill: [
        sqBox(4, 4, 6.8, 6.8, 2),
        sqBox(13.2, 4, 6.8, 6.8, 2),
        sqBox(4, 13.2, 6.8, 6.8, 2),
        sqBox(13.2, 13.2, 6.8, 6.8, 2),
      ],
    },
  },
  {
    name: 'Grid3x3',
    category: 'data-ops',
    domain: 'core',
    tags: ['grid', 'matrix', '3x3', 'table', 'cells'],
    outline: [
      sqBox(3.8, 3.8, 16.4, 16.4, 3.6),
      ['path', { d: 'M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16' }],
    ],
    solid: {
      fill: [sqBox(3.8, 3.8, 16.4, 16.4, 3.6)],
      cut: [
        [
          'path',
          {
            d: 'M9.3 3.5v17M14.7 3.5v17M3.5 9.3h17M3.5 14.7h17',
            stroke: 'currentColor',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'ImportArrow',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['import', 'ingest', 'csv', 'upload', 'data'],
    outline: [
      [
        'path',
        {
          d: 'M14 4.5H7.2C5.2 4.5 4.2 5.5 4.2 7.5v9c0 2 1 3 3 3h9.6c2 0 3-1 3-3V14M19.5 4.5 12 12M12 7.5V12h4.5',
        },
      ],
    ],
  },
  {
    name: 'JoinNodes',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['join', 'combine', 'sql', 'relation', 'data'],
    outline: [
      ['circle', { cx: 9.2, cy: 12, r: 5.5 }],
      ['circle', { cx: 14.8, cy: 12, r: 5.5 }],
    ],
  },
  {
    name: 'Kanban',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['kanban', 'board', 'columns', 'tasks', 'project'],
    outline: [sqBox(3.5, 4.2, 17, 15.6, 3.8), ['path', { d: 'M8.2 8v8M12 8v5M15.8 8v9.2' }]],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 15.6, 3.8)],
      cut: [
        [
          'path',
          { d: 'M8.2 7.8v8.4M12 7.8v5.2M15.8 7.8v9.4', stroke: 'currentColor', strokeWidth: 2 },
        ],
      ],
    },
  },
  {
    name: 'Layers',
    category: 'data-ops',
    domain: 'core',
    tags: ['layers', 'stack', 'depth', 'architecture'],
    outline: [
      [
        'path',
        {
          d: 'M11.1 4.1c.6-.3 1.2-.3 1.8 0l6.7 3.5c.5.3.5.9 0 1.2l-6.7 3.5c-.6.3-1.2.3-1.8 0L4.4 8.8c-.5-.3-.5-.9 0-1.2ZM4.2 12.3l6.9 3.6c.6.3 1.2.3 1.8 0l6.9-3.6M4.2 16.2l6.9 3.6c.6.3 1.2.3 1.8 0l6.9-3.6',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M11.1 4.1c.6-.3 1.2-.3 1.8 0l6.7 3.5c.5.3.5.9 0 1.2l-6.7 3.5c-.6.3-1.2.3-1.8 0L4.4 8.8c-.5-.3-.5-.9 0-1.2Z',
          },
        ],
      ],
      stroke: [
        [
          'path',
          {
            d: 'M4.2 12.3l6.9 3.6c.6.3 1.2.3 1.8 0l6.9-3.6M4.2 16.2l6.9 3.6c.6.3 1.2.3 1.8 0l6.9-3.6',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'LayoutGrid',
    category: 'data-ops',
    domain: 'core',
    tags: ['dashboard', 'widgets', 'apps', 'grid'],
    outline: [
      sqBox(4, 4, 6.8, 6.8, 2.2),
      sqBox(13.2, 4, 6.8, 6.8, 2.2),
      sqBox(4, 13.2, 6.8, 6.8, 2.2),
      ['circle', { cx: 16.6, cy: 16.6, r: 3.4 }],
    ],
    solid: {
      fill: [
        sqBox(4, 4, 6.8, 6.8, 2.2),
        sqBox(13.2, 4, 6.8, 6.8, 2.2),
        sqBox(4, 13.2, 6.8, 6.8, 2.2),
        ['circle', { cx: 16.6, cy: 16.6, r: 3.4 }],
      ],
    },
  },
  {
    name: 'LayoutPanelLeft',
    category: 'data-ops',
    domain: 'core',
    tags: ['layout', 'master-detail', 'panel', 'workspace'],
    outline: [
      sqBox(3.5, 4, 7.2, 16, 2.6),
      sqBox(13.3, 4, 7.2, 7, 2.4),
      sqBox(13.3, 13, 7.2, 7, 2.4),
    ],
    solid: {
      fill: [
        sqBox(3.5, 4, 7.2, 16, 2.6),
        sqBox(13.3, 4, 7.2, 7, 2.4),
        sqBox(13.3, 13, 7.2, 7, 2.4),
      ],
    },
  },
  {
    name: 'LayoutTemplate',
    category: 'data-ops',
    domain: 'core',
    tags: ['template', 'page', 'wireframe', 'blueprint'],
    outline: [
      sqBox(3.5, 4, 17, 5.4, 2.2),
      sqBox(3.5, 11.8, 8.2, 8.2, 2.4),
      sqBox(14, 11.8, 6.5, 8.2, 2.4),
    ],
    solid: {
      fill: [
        sqBox(3.5, 4, 17, 5.4, 2.2),
        sqBox(3.5, 11.8, 8.2, 8.2, 2.4),
        sqBox(14, 11.8, 6.5, 8.2, 2.4),
      ],
    },
  },
  {
    name: 'ListChecks',
    category: 'data-ops',
    domain: 'core',
    tags: ['checklist', 'tasks', 'onboarding', 'todo', 'list'],
    outline: [
      [
        'path',
        { d: 'M4.5 7.5 6.2 9.2 9.2 6M4.5 14.5l1.7 1.7 3-3.2M12.5 7.5h7M12.5 14.5h7M12.5 19h5' },
      ],
    ],
  },
  {
    name: 'ListFilter',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['list', 'filter', 'view', 'query'],
    outline: [['path', { d: 'M4 6.5h16M6.5 12h11M9.5 17.5h5' }]],
  },
  {
    name: 'MergeRows',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['merge', 'dedupe', 'aggregate', 'fold', 'data'],
    outline: [
      [
        'path',
        {
          d: 'M4.5 6h4.2c1.8 0 2.6 1 3.3 2.5L13.5 12H20M4.5 18h4.2c1.8 0 2.6-1 3.3-2.5L13.5 12M16.8 8.8 20 12l-3.2 3.2',
        },
      ],
    ],
  },
  {
    name: 'Pipeline',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['pipeline', 'etl', 'stream', 'jobs', 'stages'],
    outline: [
      sqBox(3.2, 8.5, 4.6, 7, 1.8),
      sqBox(9.7, 6.5, 4.6, 11, 1.8),
      sqBox(16.2, 8.5, 4.6, 7, 1.8),
      ['path', { d: 'M7.8 12h1.9M14.3 12h1.9' }],
    ],
    solid: {
      fill: [
        sqBox(3.2, 8.5, 4.6, 7, 1.8),
        sqBox(9.7, 6.5, 4.6, 11, 1.8),
        sqBox(16.2, 8.5, 4.6, 7, 1.8),
      ],
      stroke: [['path', { d: 'M7.8 12h1.9M14.3 12h1.9', strokeWidth: 2 }]],
    },
  },
  {
    name: 'Queue',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['queue', 'jobs', 'background', 'tray', 'list'],
    outline: [
      sqBox(3.8, 5, 16.4, 4.2, 1.8),
      sqBox(3.8, 11.4, 16.4, 4.2, 1.8),
      ['path', { d: 'M6.5 19h11' }],
    ],
    solid: {
      fill: [sqBox(3.8, 5, 16.4, 4.2, 1.8), sqBox(3.8, 11.4, 16.4, 4.2, 1.8)],
      stroke: [['path', { d: 'M6.5 19h11', strokeWidth: 2 }]],
    },
  },
  {
    name: 'Rows3',
    category: 'data-ops',
    domain: 'core',
    tags: ['rows', 'list', 'table', 'stacked'],
    outline: [sqBox(3.8, 3.8, 16.4, 16.4, 3.6), ['path', { d: 'M4 9.3h16M4 14.7h16' }]],
    solid: {
      fill: [sqBox(3.8, 3.8, 16.4, 16.4, 3.6)],
      cut: [['path', { d: 'M3.5 9.3h17M3.5 14.7h17', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'SchemaTree',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['schema', 'tree', 'json', 'mapping', 'fields'],
    outline: [
      sqBox(4, 4, 6, 4.2, 1.6),
      sqBox(13, 10, 7, 4, 1.6),
      sqBox(13, 16.2, 7, 4, 1.6),
      ['path', { d: 'M7 8.2v8.8c0 .8.4 1.2 1.2 1.2H13M7 12h6' }],
    ],
    solid: {
      fill: [sqBox(4, 4, 6, 4.2, 1.6), sqBox(13, 10, 7, 4, 1.6), sqBox(13, 16.2, 7, 4, 1.6)],
      stroke: [['path', { d: 'M7 8.2v8.8c0 .8.4 1.2 1.2 1.2H13M7 12h6', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'SplitView',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['split', 'master-detail', 'resize', 'pane'],
    outline: [sqBox(3.5, 4.2, 17, 15.6, 3.8), ['path', { d: 'M12 4.5v15M9.5 10.5v3M14.5 10.5v3' }]],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 15.6, 3.8)],
      cut: [
        [
          'path',
          { d: 'M12 4v16M9.5 10.5v3M14.5 10.5v3', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
      ],
    },
  },
  {
    name: 'Table',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['table', 'data-grid', 'spreadsheet', 'rows', 'columns'],
    outline: [
      sqBox(3.5, 4.2, 17, 15.6, 3.8),
      ['path', { d: 'M3.8 9.2h16.4M3.8 14.5h16.4M9.5 9.2v10.4' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 15.6, 3.8)],
      cut: [
        [
          'path',
          { d: 'M3.2 9.2h17.6M3.2 14.5h17.6M9.5 9.2v11', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
      ],
    },
  },
  {
    name: 'Workspace',
    category: 'data-ops',
    domain: 'data-ops',
    tags: ['workspace', 'workbench', 'app', 'window'],
    outline: [sqBox(3.5, 4, 17, 16, 4), ['path', { d: 'M3.8 8.8h16.4M9 8.8v11' }]],
    solid: {
      fill: [sqBox(3.5, 4, 17, 16, 4)],
      cut: [['path', { d: 'M3.2 8.8h17.6M9 8.8v11.5', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
];
