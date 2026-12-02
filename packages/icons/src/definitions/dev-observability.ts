import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const devObservabilityIcons: readonly IconDef[] = [
  {
    name: 'ApiRoute',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['api', 'endpoint', 'rest', 'sdk', 'route'],
    outline: [
      sqBox(3.5, 5, 17, 14, 3.8),
      [
        'path',
        {
          d: 'M7.2 14.5 9.2 9.5l2 5M7.8 13.2h2.8M13.5 9.5h2.2a1.4 1.4 0 0 1 0 2.8h-2.2v2.2M13.5 9.5v5',
        },
      ],
    ],
    solid: {
      fill: [sqBox(3.5, 5, 17, 14, 3.8)],
      cut: [
        [
          'path',
          {
            d: 'M7.2 14.5 9.2 9.5l2 5M7.8 13.2h2.8M13.5 9.5h2.2a1.4 1.4 0 0 1 0 2.8h-2.2v2.2M13.5 9.5v5',
            stroke: 'currentColor',
            strokeWidth: 1.7,
          },
        ],
      ],
    },
  },
  {
    name: 'Box3d',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['cube', '3d', 'container', 'sandbox', 'module'],
    outline: [
      [
        'path',
        {
          d: 'M10.8 4c.8-.4 1.6-.4 2.4 0l5.4 3c.8.4 1.4 1.3 1.4 2.2v5.6c0 .9-.6 1.8-1.4 2.2l-5.4 3c-.8.4-1.6.4-2.4 0l-5.4-3C4.6 16.6 4 15.7 4 14.8V9.2c0-.9.6-1.8 1.4-2.2ZM4.4 7.7 12 12l7.6-4.3M12 12v8.2',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M10.8 4c.8-.4 1.6-.4 2.4 0l5.4 3c.8.4 1.4 1.3 1.4 2.2v5.6c0 .9-.6 1.8-1.4 2.2l-5.4 3c-.8.4-1.6.4-2.4 0l-5.4-3C4.6 16.6 4 15.7 4 14.8V9.2c0-.9.6-1.8 1.4-2.2Z',
          },
        ],
      ],
      cut: [
        [
          'path',
          { d: 'M4.2 7.7 12 12l7.8-4.3M12 12v8.4', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
      ],
    },
  },
  {
    name: 'Braces',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['json', 'braces', 'object', 'tokens', 'code'],
    outline: [
      [
        'path',
        {
          d: 'M8.5 4.8C6.9 4.8 6.4 5.7 6.4 7.2v2.4c0 1.4-.7 2.4-2 2.4 1.3 0 2 1 2 2.4v2.4c0 1.5.5 2.4 2.1 2.4M15.5 4.8c1.6 0 2.1.9 2.1 2.4v2.4c0 1.4.7 2.4 2 2.4-1.3 0-2 1-2 2.4v2.4c0 1.5-.5 2.4-2.1 2.4',
        },
      ],
    ],
  },
  {
    name: 'Bug',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['bug', 'debug', 'issue', 'error', 'fix'],
    outline: [
      [
        'path',
        {
          d: 'M9 7.5a3 3 0 0 1 6 0M7.5 11.5c0-2.2 2-4 4.5-4s4.5 1.8 4.5 4v3a4.5 4.5 0 0 1-9 0ZM12 11.5v7.5M4.5 10.5h3M16.5 10.5h3M4.2 14.5h3.3M16.5 14.5h3.3M5.5 18.2l2.3-1.5M18.5 18.2l-2.3-1.5M9.5 4.2l1.2 1.2M14.5 4.2l-1.2 1.2',
        },
      ],
    ],
    solid: {
      fill: [['path', { d: 'M7.5 11.5c0-2.2 2-4 4.5-4s4.5 1.8 4.5 4v3a4.5 4.5 0 0 1-9 0Z' }]],
      cut: [['path', { d: 'M12 10.5v8.8', stroke: 'currentColor', strokeWidth: 1.8 }]],
      stroke: [
        [
          'path',
          {
            d: 'M4.5 10.5h3M16.5 10.5h3M4.2 14.5h3.3M16.5 14.5h3.3M5.5 18.2l2.3-1.5M18.5 18.2l-2.3-1.5M9.5 4.2l1.2 1.2M14.5 4.2l-1.2 1.2',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'Cloud',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['cloud', 'hosting', 'edge', 'infra', 'sync'],
    outline: [
      [
        'path',
        { d: 'M7.2 18.2h10.2a3.8 3.8 0 0 0 .5-7.6A5.6 5.6 0 0 0 7 9.4a4.4 4.4 0 0 0 .2 8.8Z' },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          { d: 'M7.2 18.2h10.2a3.8 3.8 0 0 0 .5-7.6A5.6 5.6 0 0 0 7 9.4a4.4 4.4 0 0 0 .2 8.8Z' },
        ],
      ],
    },
  },
  {
    name: 'CloudOff',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['offline', 'disconnected', 'cloud', 'error'],
    outline: [
      [
        'path',
        {
          d: 'M17.4 18.2h.2a3.8 3.8 0 0 0 .3-7.6 5.6 5.6 0 0 0-8.6-3.7M6.3 9.7a4.4 4.4 0 0 0 .9 8.5h6.5M4 4l16 16',
        },
      ],
    ],
  },
  {
    name: 'CodeXml',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['code', 'jsx', 'html', 'xml', 'source'],
    outline: [['path', { d: 'M8 8.2 4.2 12 8 15.8M16 8.2 19.8 12 16 15.8M13.6 5.5l-3.2 13' }]],
  },
  {
    name: 'Container',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['docker', 'container', 'runtime', 'sandbox', 'pod'],
    outline: [sqBox(3.5, 5.2, 17, 13.6, 3.6), ['path', { d: 'M8 8.8v6.4M12 8.8v6.4M16 8.8v6.4' }]],
    solid: {
      fill: [sqBox(3.5, 5.2, 17, 13.6, 3.6)],
      cut: [['path', { d: 'M8 8.5v7M12 8.5v7M16 8.5v7', stroke: 'currentColor', strokeWidth: 2 }]],
    },
  },
  {
    name: 'Deploy',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['deploy', 'release', 'ship', 'ci-cd', 'build'],
    outline: [['path', { d: 'M12 4.5v11.5M7.8 8.7 12 4.5l4.2 4.2' }], sqBox(4, 15.8, 16, 4, 1.6)],
    solid: {
      fill: [sqBox(4, 15.8, 16, 4, 1.6)],
      stroke: [['path', { d: 'M12 4.5v9.5M7.8 8.7 12 4.5l4.2 4.2', strokeWidth: 2 }]],
    },
  },
  {
    name: 'EnvSecret',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['env', 'dotenv', 'secrets', 'environment', 'variables'],
    outline: [
      sqBox(3.5, 4.5, 17, 15, 4),
      ['path', { d: 'M7.5 12h1.2M11.4 12h1.2M15.3 12h1.2M8.1 10.6v2.8M12 10.6v2.8M15.9 10.6v2.8' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.5, 17, 15, 4)],
      cut: [
        ['circle', { cx: 8, cy: 12, r: 1.3, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 12, cy: 12, r: 1.3, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 16, cy: 12, r: 1.3, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'FlaskConical',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['experiment', 'lab', 'beta', 'test', 'eval'],
    outline: [
      [
        'path',
        {
          d: 'M9 4h6M10 4v5.2L5.1 17.4c-.7 1.2.1 2.6 1.5 2.6h10.8c1.4 0 2.2-1.4 1.5-2.6L14 9.2V4M7.3 14.2h9.4',
        },
      ],
    ],
    solid: {
      fill: [
        ['path', { d: 'M7.3 14.2h9.4l2.2 3.2c.7 1.2-.1 2.6-1.5 2.6H6.6c-1.4 0-2.2-1.4-1.5-2.6Z' }],
      ],
      stroke: [['path', { d: 'M9 4h6M10 4v5.2l-2.7 5M14 4v5.2l2.7 5', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'GitBranch',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['git', 'branch', 'version', 'diff', 'vcs'],
    outline: [
      ['circle', { cx: 7, cy: 6, r: 2.3 }],
      ['circle', { cx: 17, cy: 8, r: 2.3 }],
      ['circle', { cx: 7, cy: 18, r: 2.3 }],
      ['path', { d: 'M7 8.3v7.4M17 10.3c0 3.5-2.4 5.4-7.7 5.4' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 7, cy: 6, r: 2.4 }],
        ['circle', { cx: 17, cy: 8, r: 2.4 }],
        ['circle', { cx: 7, cy: 18, r: 2.4 }],
      ],
      stroke: [['path', { d: 'M7 8.3v7.4M17 10.3c0 3.5-2.4 5.4-7.7 5.4', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'GitCommit',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['git', 'commit', 'hash', 'snapshot', 'release'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 3.4 }],
      ['path', { d: 'M3.5 12h5.1M15.4 12h5.1' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 3.6 }]],
      stroke: [['path', { d: 'M3.5 12h5.1M15.4 12h5.1', strokeWidth: 2 }]],
    },
  },
  {
    name: 'GitMerge',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['git', 'merge', 'pr', 'ship'],
    outline: [
      ['circle', { cx: 7, cy: 6, r: 2.3 }],
      ['circle', { cx: 7, cy: 18, r: 2.3 }],
      ['circle', { cx: 17, cy: 16, r: 2.3 }],
      ['path', { d: 'M7 8.3v7.4M7 8.5c0 4.2 3.2 7.5 7.7 7.5' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 7, cy: 6, r: 2.4 }],
        ['circle', { cx: 7, cy: 18, r: 2.4 }],
        ['circle', { cx: 17, cy: 16, r: 2.4 }],
      ],
      stroke: [['path', { d: 'M7 8.3v7.4M7 8.5c0 4.2 3.2 7.5 7.7 7.5', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'GitPullRequest',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['git', 'pull-request', 'review', 'pr'],
    outline: [
      ['circle', { cx: 7, cy: 6, r: 2.3 }],
      ['circle', { cx: 7, cy: 18, r: 2.3 }],
      ['circle', { cx: 17, cy: 18, r: 2.3 }],
      ['path', { d: 'M7 8.3v7.4M17 15.7V9.5c0-1.9-1-3-3-3h-2M14 4.3 11.8 6.5 14 8.7' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 7, cy: 6, r: 2.4 }],
        ['circle', { cx: 7, cy: 18, r: 2.4 }],
        ['circle', { cx: 17, cy: 18, r: 2.4 }],
      ],
      stroke: [
        [
          'path',
          {
            d: 'M7 8.3v7.4M17 15.7V9.5c0-1.9-1-3-3-3h-2M14 4.3 11.8 6.5 14 8.7',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'GlobeLock',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['ssl', 'tls', 'https', 'domain', 'network-security'],
    outline: [
      [
        'path',
        {
          d: 'M12 20.4A8.4 8.4 0 1 1 20.1 10M3.8 12h9M12 3.6c-2.2 2.4-3.3 5.2-3.3 8.4s1.1 6 3.3 8.4',
        },
      ],
      sqBox(14, 14, 6.5, 5.5, 1.8),
      ['path', { d: 'M15.6 14v-1.4a1.65 1.65 0 0 1 3.3 0V14' }],
    ],
  },
  {
    name: 'HeartPulse',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['uptime', 'status', 'health', 'sla', 'monitor'],
    outline: [
      [
        'path',
        {
          d: 'M19.2 13.4c1.3-1.4 2-3 2-4.6 0-2.6-2-4.6-4.5-4.6-1.9 0-3.5 1.1-4.7 2.8-1.2-1.7-2.8-2.8-4.7-2.8-2.5 0-4.5 2-4.5 4.6 0 4.3 5.6 8.3 9.2 11 1.1-.8 2.4-1.8 3.6-3',
        },
      ],
      ['path', { d: 'M7 12h2.6l1.4-2.8 2 5.6 1.4-2.8H17' }],
    ],
  },
  {
    name: 'Logs',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['logs', 'stream', 'console', 'observability', 'lines'],
    outline: [
      ['path', { d: 'M4 6.5h3.5M10.5 6.5H20M4 12h5.5M12.5 12H20M4 17.5h3.5M10.5 17.5H17' }],
    ],
  },
  {
    name: 'Network',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['network', 'cluster', 'mesh', 'nodes', 'topology'],
    outline: [
      sqBox(9.2, 3.8, 5.6, 4.6, 1.6),
      sqBox(3.5, 15.6, 5.6, 4.6, 1.6),
      sqBox(14.9, 15.6, 5.6, 4.6, 1.6),
      ['path', { d: 'M12 8.4V12M6.3 15.6V13.8c0-1.1.7-1.8 1.8-1.8h7.8c1.1 0 1.8.7 1.8 1.8v1.8' }],
    ],
    solid: {
      fill: [
        sqBox(9.2, 3.8, 5.6, 4.6, 1.6),
        sqBox(3.5, 15.6, 5.6, 4.6, 1.6),
        sqBox(14.9, 15.6, 5.6, 4.6, 1.6),
      ],
      stroke: [
        [
          'path',
          {
            d: 'M12 8.4V12M6.3 15.6V13.8c0-1.1.7-1.8 1.8-1.8h7.8c1.1 0 1.8.7 1.8 1.8v1.8',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'Plug',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['plugin', 'integration', 'mcp', 'connect', 'extension'],
    outline: [['path', { d: 'M9 4v4.5M15 4v4.5M6.5 8.5h11v3a5.5 5.5 0 0 1-11 0ZM12 17v3.2' }]],
    solid: {
      fill: [['path', { d: 'M6.5 8.5h11v3a5.5 5.5 0 0 1-11 0Z' }]],
      stroke: [['path', { d: 'M9 4v4.5M15 4v4.5M12 17v3.2', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Radio',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['live', 'broadcast', 'realtime', 'stream', 'signal'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 2 }],
      [
        'path',
        {
          d: 'M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.7 5.7a9 9 0 0 0 0 12.6M18.3 5.7a9 9 0 0 1 0 12.6',
        },
      ],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 2.5 }]],
      stroke: [
        [
          'path',
          {
            d: 'M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.7 5.7a9 9 0 0 0 0 12.6M18.3 5.7a9 9 0 0 1 0 12.6',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'Rocket',
    category: 'dev-ops',
    domain: 'marketing',
    tags: ['launch', 'ship', 'deploy', 'release', 'startup'],
    outline: [
      [
        'path',
        {
          d: 'M14.5 14.5 9.5 9.5c2.2-3.4 5.8-5.5 10.2-5.2.3 4.4-1.8 8-5.2 10.2ZM9.5 9.5l-4.2 1.1-1.3 3.2 3.3.7M14.5 14.5l-1.1 4.2-3.2 1.3-.7-3.3M6.2 17.8l-1.7 1.7',
        },
      ],
      ['circle', { cx: 14.6, cy: 9.4, r: 1.2, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['path', { d: 'M14.5 14.5 9.5 9.5c2.2-3.4 5.8-5.5 10.2-5.2.3 4.4-1.8 8-5.2 10.2Z' }]],
      cut: [['circle', { cx: 14.6, cy: 9.4, r: 1.5, fill: 'currentColor', stroke: 'none' }]],
      stroke: [
        [
          'path',
          {
            d: 'M9.5 9.5l-4.2 1.1-1.3 3.2 3.3.7M14.5 14.5l-1.1 4.2-3.2 1.3-.7-3.3M6.2 17.8l-1.7 1.7',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'Server',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['server', 'host', 'backend', 'instance', 'node'],
    outline: [
      sqBox(3.5, 4.2, 17, 6.6, 2.4),
      sqBox(3.5, 13.2, 17, 6.6, 2.4),
      ['circle', { cx: 7.2, cy: 7.5, r: 0.9, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 7.2, cy: 16.5, r: 0.9, fill: 'currentColor', stroke: 'none' }],
      ['path', { d: 'M14 7.5h3M14 16.5h3' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 6.6, 2.4), sqBox(3.5, 13.2, 17, 6.6, 2.4)],
      cut: [
        ['circle', { cx: 7.2, cy: 7.5, r: 1.15, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 7.2, cy: 16.5, r: 1.15, fill: 'currentColor', stroke: 'none' }],
        ['path', { d: 'M14 7.5h3M14 16.5h3', stroke: 'currentColor', strokeWidth: 1.8 }],
      ],
    },
  },
  {
    name: 'Terminal',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['terminal', 'cli', 'shell', 'command', 'console'],
    outline: [sqBox(3, 4.5, 18, 15, 4.2), ['path', { d: 'M7.5 9.5 10.3 12l-2.8 2.5M12.5 14.5h4' }]],
    solid: {
      fill: [sqBox(3, 4.5, 18, 15, 4.2)],
      cut: [
        [
          'path',
          { d: 'M7.5 9.5 10.3 12l-2.8 2.5M12.5 14.5h4', stroke: 'currentColor', strokeWidth: 2 },
        ],
      ],
    },
  },
  {
    name: 'TraceWaterfall',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['waterfall', 'trace', 'spans', 'apm', 'latency'],
    outline: [['path', { d: 'M4 5v14M4 7.5h9M7.5 12h9.5M11.5 16.5H20' }]],
  },
  {
    name: 'Webhook',
    category: 'dev-ops',
    domain: 'dev-ops',
    tags: ['webhook', 'event', 'callback', 'payload', 'trigger'],
    outline: [
      ['circle', { cx: 12, cy: 6.2, r: 2.2 }],
      ['circle', { cx: 6.5, cy: 16.8, r: 2.2 }],
      ['circle', { cx: 17.5, cy: 16.8, r: 2.2 }],
      ['path', { d: 'M12 8.4v2.6l-3.8 4.4M12 11l3.8 4.4M8.7 16.8h6.6' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 12, cy: 6.2, r: 2.4 }],
        ['circle', { cx: 6.5, cy: 16.8, r: 2.4 }],
        ['circle', { cx: 17.5, cy: 16.8, r: 2.4 }],
      ],
      stroke: [
        ['path', { d: 'M12 8.4v2.6l-3.8 4.4M12 11l3.8 4.4M8.7 16.8h6.6', strokeWidth: 1.85 }],
      ],
    },
  },
];
