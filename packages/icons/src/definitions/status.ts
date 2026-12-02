import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const statusIcons: readonly IconDef[] = [
  {
    name: 'Activity',
    category: 'status',
    domain: 'dev-ops',
    tags: ['activity', 'pulse', 'telemetry', 'health', 'metrics'],
    outline: [['path', { d: 'M3.5 12h3.8l2.4-6.5 4.6 13 2.4-6.5h3.8' }]],
  },
  {
    name: 'AlertOctagon',
    category: 'status',
    domain: 'dev-ops',
    tags: ['alert', 'error', 'incident', 'critical', 'stop'],
    outline: [
      ['path', { d: 'M8.5 3.6h7l4.9 4.9v7l-4.9 4.9h-7l-4.9-4.9v-7Z' }],
      ['path', { d: 'M12 8.2v4.4' }],
      ['circle', { cx: 12, cy: 16, r: 0.95, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['path', { d: 'M8.5 3.6h7l4.9 4.9v7l-4.9 4.9h-7l-4.9-4.9v-7Z' }]],
      cut: [
        ['path', { d: 'M12 8v4.6', stroke: 'currentColor', strokeWidth: 2 }],
        ['circle', { cx: 12, cy: 16, r: 1.15, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Bell',
    category: 'status',
    domain: 'core',
    tags: ['bell', 'notification', 'alert', 'updates'],
    outline: [
      [
        'path',
        {
          d: 'M18 14.5V10c0-3.3-2.7-6-6-6s-6 2.7-6 6v4.5c0 1.1-.8 2-1.6 2.6-.4.3-.2.9.4.9h14.4c.6 0 .8-.6.4-.9-.8-.6-1.6-1.5-1.6-2.6Z',
        },
      ],
      ['path', { d: 'M9.8 20.3c.6.5 1.4.7 2.2.7s1.6-.2 2.2-.7' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M18 14.5V10c0-3.3-2.7-6-6-6s-6 2.7-6 6v4.5c0 1.1-.8 2-1.6 2.6-.4.3-.2.9.4.9h14.4c.6 0 .8-.6.4-.9-.8-.6-1.6-1.5-1.6-2.6Z',
          },
        ],
      ],
      stroke: [['path', { d: 'M9.8 20.4c.6.5 1.4.7 2.2.7s1.6-.2 2.2-.7', strokeWidth: 2 }]],
    },
  },
  {
    name: 'BellDot',
    category: 'status',
    domain: 'core',
    tags: ['bell', 'unread', 'notification', 'badge'],
    outline: [
      [
        'path',
        {
          d: 'M18 11.5v3c0 1.1.8 2 1.6 2.6.4.3.2.9-.4.9H4.8c-.6 0-.8-.6-.4-.9.8-.6 1.6-1.5 1.6-2.6V10a6 6 0 0 1 7.8-5.7',
        },
      ],
      ['path', { d: 'M9.8 20.3c.6.5 1.4.7 2.2.7s1.6-.2 2.2-.7' }],
      ['circle', { cx: 18, cy: 6, r: 2.3 }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M18 11.5v3c0 1.1.8 2 1.6 2.6.4.3.2.9-.4.9H4.8c-.6 0-.8-.6-.4-.9.8-.6 1.6-1.5 1.6-2.6V10a6 6 0 0 1 7.6-5.7 4 4 0 0 0 4.4 7.2Z',
          },
        ],
        ['circle', { cx: 18, cy: 6, r: 2.5 }],
      ],
      stroke: [['path', { d: 'M9.8 20.4c.6.5 1.4.7 2.2.7s1.6-.2 2.2-.7', strokeWidth: 2 }]],
    },
  },
  {
    name: 'BellOff',
    category: 'status',
    domain: 'core',
    tags: ['bell', 'mute', 'silent', 'snooze'],
    outline: [
      [
        'path',
        {
          d: 'M8.5 5.2A6 6 0 0 1 18 10v3.2M6 10.5v4c0 1.1-.8 2-1.6 2.6-.4.3-.2.9.4.9h11.2M9.8 20.3c.6.5 1.4.7 2.2.7s1.6-.2 2.2-.7M4 4l16 16',
        },
      ],
    ],
  },
  {
    name: 'Calendar',
    category: 'status',
    domain: 'core',
    tags: ['calendar', 'date', 'schedule', 'picker'],
    outline: [sqBox(3.5, 5, 17, 15, 3.8), ['path', { d: 'M8 3.2v3.2M16 3.2v3.2M3.8 9.8h16.4' }]],
    solid: {
      fill: [sqBox(3.5, 5, 17, 15, 3.8)],
      cut: [
        ['path', { d: 'M3.2 9.8h17.6', stroke: 'currentColor', strokeWidth: 1.9 }],
        ['circle', { cx: 9, cy: 13.8, r: 1.1, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 13, cy: 13.8, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ],
      stroke: [['path', { d: 'M8 3.2v2.4M16 3.2v2.4', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'CalendarClock',
    category: 'status',
    domain: 'core',
    tags: ['calendar', 'schedule', 'time', 'cron', 'automation'],
    outline: [
      [
        'path',
        {
          d: 'M12 20H7.3C5.1 20 3.8 18.7 3.8 16.5V8.5C3.8 6.3 5.1 5 7.3 5h9.4c2.2 0 3.5 1.3 3.5 3.5V11M8 3.2v3M16 3.2v3M4.1 9.5h15.8',
        },
      ],
      ['circle', { cx: 16.5, cy: 16.5, r: 4 }],
      ['path', { d: 'M16.5 14.6v2l1.3.9' }],
    ],
  },
  {
    name: 'CheckBadge',
    category: 'status',
    domain: 'marketing',
    tags: ['verified', 'badge', 'trust', 'certified', 'official'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.3c1.1 0 2 .6 2.6 1.4 1-.2 2.1.1 2.9.9.8.8 1.1 1.9.9 2.9.8.6 1.4 1.5 1.4 2.6s-.6 2-1.4 2.6c.2 1-.1 2.1-.9 2.9-.8.8-1.9 1.1-2.9.9-.6.8-1.5 1.4-2.6 1.4s-2-.6-2.6-1.4c-1 .2-2.1-.1-2.9-.9-.8-.8-1.1-1.9-.9-2.9-.8-.6-1.4-1.5-1.4-2.6s.6-2 1.4-2.6c-.2-1 .1-2.1.9-2.9.8-.8 1.9-1.1 2.9-.9.6-.8 1.5-1.4 2.6-1.4Z',
        },
      ],
      ['path', { d: 'M9 12.1 11.1 14.2 15.2 9.9' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 3.3c1.1 0 2 .6 2.6 1.4 1-.2 2.1.1 2.9.9.8.8 1.1 1.9.9 2.9.8.6 1.4 1.5 1.4 2.6s-.6 2-1.4 2.6c.2 1-.1 2.1-.9 2.9-.8.8-1.9 1.1-2.9.9-.6.8-1.5 1.4-2.6 1.4s-2-.6-2.6-1.4c-1 .2-2.1-.1-2.9-.9-.8-.8-1.1-1.9-.9-2.9-.8-.6-1.4-1.5-1.4-2.6s.6-2 1.4-2.6c-.2-1 .1-2.1.9-2.9.8-.8 1.9-1.1 2.9-.9.6-.8 1.5-1.4 2.6-1.4Z',
          },
        ],
      ],
      cut: [
        ['path', { d: 'M8.9 12.1 11.1 14.3 15.3 9.8', stroke: 'currentColor', strokeWidth: 2.1 }],
      ],
    },
  },
  {
    name: 'CircleAlert',
    category: 'status',
    domain: 'core',
    tags: ['alert', 'error', 'warning', 'danger', 'status'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M12 8v4.5' }],
      ['circle', { cx: 12, cy: 16, r: 0.95, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [
        ['path', { d: 'M12 7.8v4.8', stroke: 'currentColor', strokeWidth: 2 }],
        ['circle', { cx: 12, cy: 16.1, r: 1.15, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'CircleCheck',
    category: 'status',
    domain: 'core',
    tags: ['success', 'check', 'done', 'verified', 'status'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M8.7 12.2 11 14.5l4.6-4.8' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [['path', { d: 'M8.6 12.2 11 14.6l4.7-4.9', stroke: 'currentColor', strokeWidth: 2.1 }]],
    },
  },
  {
    name: 'CircleDot',
    category: 'status',
    domain: 'core',
    tags: ['radio', 'active', 'target', 'status', 'live'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['circle', { cx: 12, cy: 12, r: 2.6, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [['circle', { cx: 12, cy: 12, r: 3.1, fill: 'currentColor', stroke: 'none' }]],
    },
  },
  {
    name: 'CircleHelp',
    category: 'status',
    domain: 'core',
    tags: ['help', 'question', 'support', 'faq'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M9.6 9.6a2.5 2.5 0 0 1 4.8.8c0 1.4-2.4 1.8-2.4 3.1' }],
      ['circle', { cx: 12, cy: 16.3, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [
        [
          'path',
          {
            d: 'M9.6 9.6a2.5 2.5 0 0 1 4.8.8c0 1.4-2.4 1.8-2.4 3.1',
            stroke: 'currentColor',
            strokeWidth: 1.9,
          },
        ],
        ['circle', { cx: 12, cy: 16.4, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'CircleX',
    category: 'status',
    domain: 'core',
    tags: ['error', 'cancel', 'clear', 'close', 'failed'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M9.3 9.3l5.4 5.4M14.7 9.3l-5.4 5.4' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [
        [
          'path',
          { d: 'M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6', stroke: 'currentColor', strokeWidth: 2 },
        ],
      ],
    },
  },
  {
    name: 'Clock',
    category: 'status',
    domain: 'core',
    tags: ['clock', 'time', 'duration', 'schedule', 'latency'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M12 7.5V12l3 2' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [['path', { d: 'M12 7.3V12l3.1 2.1', stroke: 'currentColor', strokeWidth: 2 }]],
    },
  },
  {
    name: 'Flag',
    category: 'status',
    domain: 'core',
    tags: ['flag', 'feature-flag', 'report', 'milestone'],
    outline: [
      [
        'path',
        { d: 'M5.5 20V4.8c2.2-1 4.2-1 6.5 0s4.3 1 6.5 0v9.5c-2.2 1-4.2 1-6.5 0s-4.3-1-6.5 0' },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          { d: 'M5.5 4.8c2.2-1 4.2-1 6.5 0s4.3 1 6.5 0v9.5c-2.2 1-4.2 1-6.5 0s-4.3-1-6.5 0Z' },
        ],
      ],
      stroke: [['path', { d: 'M5.5 4.5V20', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'History',
    category: 'status',
    domain: 'core',
    tags: ['history', 'changelog', 'version', 'audit', 'past'],
    outline: [['path', { d: 'M4.3 11.5A7.8 7.8 0 1 1 6.3 17.3M4.2 7v4.5h4.5M12 8.2V12l2.6 1.7' }]],
  },
  {
    name: 'Hourglass',
    category: 'status',
    domain: 'core',
    tags: ['hourglass', 'pending', 'waiting', 'queue'],
    outline: [
      [
        'path',
        {
          d: 'M6.5 4h11M6.5 20h11M7.5 4v2.5c0 2.3 1.7 4 4.5 5.5-2.8 1.5-4.5 3.2-4.5 5.5V20M16.5 4v2.5c0 2.3-1.7 4-4.5 5.5 2.8 1.5 4.5 3.2 4.5 5.5V20',
        },
      ],
    ],
  },
  {
    name: 'Info',
    category: 'status',
    domain: 'core',
    tags: ['info', 'information', 'details', 'tooltip', 'status'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      ['path', { d: 'M12 11.4v4.6' }],
      ['circle', { cx: 12, cy: 8.2, r: 0.95, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.6 }]],
      cut: [
        ['path', { d: 'M12 11.3v4.8', stroke: 'currentColor', strokeWidth: 2 }],
        ['circle', { cx: 12, cy: 8.1, r: 1.15, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'LoaderCircle',
    category: 'status',
    domain: 'core',
    tags: ['loading', 'spinner', 'progress', 'pending'],
    outline: [['path', { d: 'M20.5 12a8.5 8.5 0 1 1-5.9-8.1' }]],
  },
  {
    name: 'Radar',
    category: 'status',
    domain: 'dev-ops',
    tags: ['radar', 'monitor', 'scan', 'observability'],
    outline: [
      ['path', { d: 'M18.4 6.2A8.5 8.5 0 1 0 20.5 12M15.8 8.7a5 5 0 1 0 1.2 3.3M12 12l6.2-6.2' }],
      ['circle', { cx: 12, cy: 12, r: 1.3, fill: 'currentColor', stroke: 'none' }],
    ],
  },
  {
    name: 'ShieldAlert',
    category: 'status',
    domain: 'identity',
    tags: ['shield', 'security', 'alert', 'risk', 'warning'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.4c2.5 1.2 4.9 1.9 6.8 2.2.5.1.8.5.8 1v5.2c0 4.6-3.2 7.5-7.6 8.9-4.4-1.4-7.6-4.3-7.6-8.9V6.6c0-.5.3-.9.8-1 1.9-.3 4.3-1 6.8-2.2Z',
        },
      ],
      ['path', { d: 'M12 8.5v4' }],
      ['circle', { cx: 12, cy: 15.6, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 3.4c2.5 1.2 4.9 1.9 6.8 2.2.5.1.8.5.8 1v5.2c0 4.6-3.2 7.5-7.6 8.9-4.4-1.4-7.6-4.3-7.6-8.9V6.6c0-.5.3-.9.8-1 1.9-.3 4.3-1 6.8-2.2Z',
          },
        ],
      ],
      cut: [
        ['path', { d: 'M12 8.3v4.3', stroke: 'currentColor', strokeWidth: 2 }],
        ['circle', { cx: 12, cy: 15.6, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Timer',
    category: 'status',
    domain: 'core',
    tags: ['timer', 'stopwatch', 'timeout', 'latency'],
    outline: [
      ['circle', { cx: 12, cy: 13.5, r: 7 }],
      ['path', { d: 'M9.5 3.8h5M12 13.5l2.6-2.6M17.2 8.3l1.3-1.3' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 13.5, r: 7 }]],
      cut: [['path', { d: 'M12 13.5l2.7-2.7', stroke: 'currentColor', strokeWidth: 2 }]],
      stroke: [['path', { d: 'M9.5 3.8h5M17.2 8.3l1.3-1.3', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'TriangleAlert',
    category: 'status',
    domain: 'core',
    tags: ['warning', 'caution', 'triangle', 'alert', 'status'],
    outline: [
      [
        'path',
        {
          d: 'M10.4 4.8c.7-1.2 2.5-1.2 3.2 0l6.6 11.8c.7 1.2-.2 2.7-1.6 2.7H5.4c-1.4 0-2.3-1.5-1.6-2.7Z',
        },
      ],
      ['path', { d: 'M12 9.4v3.8' }],
      ['circle', { cx: 12, cy: 16.1, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M10.4 4.8c.7-1.2 2.5-1.2 3.2 0l6.6 11.8c.7 1.2-.2 2.7-1.6 2.7H5.4c-1.4 0-2.3-1.5-1.6-2.7Z',
          },
        ],
      ],
      cut: [
        ['path', { d: 'M12 9.2v4.1', stroke: 'currentColor', strokeWidth: 2 }],
        ['circle', { cx: 12, cy: 16.2, r: 1.1, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Zap',
    category: 'status',
    domain: 'core',
    tags: ['zap', 'fast', 'instant', 'trigger', 'automation'],
    outline: [['path', { d: 'M13 3.5 5.2 13.2h5.8L10.3 20.5 18.8 10.8H13Z' }]],
    solid: {
      fill: [['path', { d: 'M13 3.5 5.2 13.2h5.8L10.3 20.5 18.8 10.8H13Z' }]],
    },
  },
];
