import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const communicationUiIcons: readonly IconDef[] = [
  {
    name: 'AtSign',
    category: 'communication',
    domain: 'core',
    tags: ['mention', 'at', 'email', 'handle'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 3.4 }],
      ['path', { d: 'M15.4 8.6v4.6a2.3 2.3 0 0 0 4.6 0V12a8 8 0 1 0-3.2 6.4' }],
    ],
  },
  {
    name: 'Award',
    category: 'communication',
    domain: 'marketing',
    tags: ['award', 'pro', 'medal', 'quality', 'achievement'],
    outline: [
      ['circle', { cx: 12, cy: 9.2, r: 5.2 }],
      ['path', { d: 'M9 13.7 7.8 20.2 12 18.2l4.2 2-1.2-6.5' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 9.2, r: 5.2 }]],
      stroke: [['path', { d: 'M9 13.7 7.8 20.2 12 18.2l4.2 2-1.2-6.5', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'Bookmark',
    category: 'communication',
    domain: 'marketing',
    tags: ['bookmark', 'save', 'favorite', 'pin'],
    outline: [
      ['path', { d: 'M6.2 6.6c0-1.9.9-2.8 2.8-2.8h6c1.9 0 2.8.9 2.8 2.8v13.6L12 16.6l-5.8 3.6Z' }],
    ],
    solid: {
      fill: [
        [
          'path',
          { d: 'M6.2 6.6c0-1.9.9-2.8 2.8-2.8h6c1.9 0 2.8.9 2.8 2.8v13.6L12 16.6l-5.8 3.6Z' },
        ],
      ],
    },
  },
  {
    name: 'BookOpen',
    category: 'communication',
    domain: 'core',
    tags: ['docs', 'guide', 'book', 'documentation', 'design-language'],
    outline: [
      [
        'path',
        {
          d: 'M12 6.5c-1.8-1.5-4.3-2-7.5-1.8-.4 0-.7.3-.7.8v11.8c0 .4.3.7.8.7 3 0 5.4.6 7.4 2M12 6.5c1.8-1.5 4.3-2 7.5-1.8.4 0 .7.3.7.8v11.8c0 .4-.3.7-.8.7-3 0-5.4.6-7.4 2M12 6.5V20',
        },
      ],
    ],
  },
  {
    name: 'Changelog',
    category: 'communication',
    domain: 'marketing',
    tags: ['changelog', 'timeline', 'releases', 'updates', 'notes'],
    outline: [
      ['circle', { cx: 6.5, cy: 6.5, r: 2 }],
      ['circle', { cx: 6.5, cy: 17.5, r: 2 }],
      ['path', { d: 'M6.5 8.5v7M11.5 6.5H20M11.5 12h6.5M11.5 17.5H20' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 6.5, cy: 6.5, r: 2.2 }],
        ['circle', { cx: 6.5, cy: 17.5, r: 2.2 }],
      ],
      stroke: [
        ['path', { d: 'M6.5 8.5v7M11.5 6.5H20M11.5 12h6.5M11.5 17.5H20', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'Command',
    category: 'communication',
    domain: 'core',
    tags: ['command', 'kbd', 'shortcut', 'meta', 'palette'],
    outline: [
      [
        'path',
        {
          d: 'M15 6a2.5 2.5 0 1 1 2.5 2.5H6.5A2.5 2.5 0 1 1 9 6v12a2.5 2.5 0 1 1-2.5-2.5h11a2.5 2.5 0 1 1-2.5 2.5Z',
        },
      ],
    ],
  },
  {
    name: 'Globe',
    category: 'communication',
    domain: 'core',
    tags: ['globe', 'world', 'web', 'global', 'i18n', 'polar'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.6 }],
      [
        'path',
        {
          d: 'M3.6 12h16.8M12 3.4c-2.4 2.4-3.6 5.3-3.6 8.6s1.2 6.2 3.6 8.6c2.4-2.4 3.6-5.3 3.6-8.6S14.4 5.8 12 3.4Z',
        },
      ],
    ],
  },
  {
    name: 'Heart',
    category: 'communication',
    domain: 'marketing',
    tags: ['heart', 'like', 'favorite', 'love'],
    outline: [
      [
        'path',
        {
          d: 'M12 19.6c-3.7-2.8-8.4-6.4-8.4-10.5 0-2.6 2-4.6 4.5-4.6 1.7 0 3.1.9 3.9 2.3.8-1.4 2.2-2.3 3.9-2.3 2.5 0 4.5 2 4.5 4.6 0 4.1-4.7 7.7-8.4 10.5Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 19.6c-3.7-2.8-8.4-6.4-8.4-10.5 0-2.6 2-4.6 4.5-4.6 1.7 0 3.1.9 3.9 2.3.8-1.4 2.2-2.3 3.9-2.3 2.5 0 4.5 2 4.5 4.6 0 4.1-4.7 7.7-8.4 10.5Z',
          },
        ],
      ],
    },
  },
  {
    name: 'Laptop',
    category: 'media',
    domain: 'core',
    tags: ['laptop', 'device', 'desktop', 'computer'],
    outline: [sqBox(4.5, 5, 15, 10.8, 2.8), ['path', { d: 'M2.8 18.8h18.4' }]],
    solid: {
      fill: [sqBox(4.5, 5, 15, 10.8, 2.8)],
      stroke: [['path', { d: 'M2.8 18.8h18.4', strokeWidth: 2 }]],
    },
  },
  {
    name: 'LayoutBento',
    category: 'communication',
    domain: 'marketing',
    tags: ['bento', 'showcase', 'landing', 'grid', 'features'],
    outline: [
      sqBox(3.5, 4, 10.2, 8.2, 2.6),
      sqBox(15.8, 4, 4.7, 8.2, 2),
      sqBox(3.5, 14.3, 4.7, 5.7, 2),
      sqBox(10.3, 14.3, 10.2, 5.7, 2.4),
    ],
    solid: {
      fill: [
        sqBox(3.5, 4, 10.2, 8.2, 2.6),
        sqBox(15.8, 4, 4.7, 8.2, 2),
        sqBox(3.5, 14.3, 4.7, 5.7, 2),
        sqBox(10.3, 14.3, 10.2, 5.7, 2.4),
      ],
    },
  },
  {
    name: 'Lightbulb',
    category: 'communication',
    domain: 'core',
    tags: ['idea', 'tip', 'suggestion', 'hint', 'insight'],
    outline: [
      [
        'path',
        {
          d: 'M9.3 15.6c-.4-1.2-1.4-2.1-2-3.1A5.8 5.8 0 1 1 16.7 12.5c-.6 1-1.6 1.9-2 3.1M9.5 18.2h5M10.4 20.6h3.2',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 3.6a5.8 5.8 0 0 0-4.7 9.1c.6.9 1.6 1.8 2 2.9h5.4c.4-1.1 1.4-2 2-2.9A5.8 5.8 0 0 0 12 3.6Z',
          },
        ],
      ],
      stroke: [['path', { d: 'M9.5 18.2h5M10.4 20.6h3.2', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Link',
    category: 'communication',
    domain: 'core',
    tags: ['link', 'url', 'chain', 'attach', 'bind'],
    outline: [
      [
        'path',
        {
          d: 'M10.2 13.8a4.2 4.2 0 0 0 6 0l2.6-2.6a4.2 4.2 0 1 0-6-6l-1.4 1.4M13.8 10.2a4.2 4.2 0 0 0-6 0l-2.6 2.6a4.2 4.2 0 0 0 6 6l1.4-1.4',
        },
      ],
    ],
  },
  {
    name: 'Link2',
    category: 'communication',
    domain: 'core',
    tags: ['link', 'connected', 'lock-ratio', 'bind'],
    outline: [
      [
        'path',
        { d: 'M9.5 7.5H7.2a4.5 4.5 0 0 0 0 9h2.3M14.5 7.5h2.3a4.5 4.5 0 0 1 0 9h-2.3M8.5 12h7' },
      ],
    ],
  },
  {
    name: 'Mail',
    category: 'communication',
    domain: 'core',
    tags: ['mail', 'email', 'inbox', 'invite', 'message'],
    outline: [
      sqBox(3, 5.2, 18, 13.6, 3.8),
      ['path', { d: 'M4.4 7.3 11 12.2c.6.5 1.4.5 2 0l6.6-4.9' }],
    ],
    solid: {
      fill: [sqBox(3, 5.2, 18, 13.6, 3.8)],
      cut: [
        [
          'path',
          { d: 'M4 7.1 11 12.3c.6.5 1.4.5 2 0l7-5.2', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
      ],
    },
  },
  {
    name: 'Megaphone',
    category: 'communication',
    domain: 'marketing',
    tags: ['announcement', 'launch', 'changelog', 'marketing', 'broadcast'],
    outline: [
      [
        'path',
        {
          d: 'M4 11.5v1a2.5 2.5 0 0 0 2.5 2.5h2l9.5 3.6V5.4L8.5 9h-2A2.5 2.5 0 0 0 4 11.5ZM8.5 15l1.3 4.3a1.3 1.3 0 0 0 2.5-.7L11.4 16',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          { d: 'M4 11.5v1a2.5 2.5 0 0 0 2.5 2.5h2l9.5 3.6V5.4L8.5 9h-2A2.5 2.5 0 0 0 4 11.5Z' },
        ],
      ],
      stroke: [['path', { d: 'M8.5 15l1.3 4.3a1.3 1.3 0 0 0 2.5-.7L11.4 16', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'MessageCircle',
    category: 'communication',
    domain: 'core',
    tags: ['chat', 'comment', 'message', 'thread', 'conversation'],
    outline: [
      [
        'path',
        {
          d: 'M19.8 11.7c0 4.3-3.5 7.5-7.8 7.5-1.3 0-2.5-.3-3.6-.8L4.2 19.8l1.2-3.7c-.8-1.3-1.2-2.8-1.2-4.4 0-4.3 3.5-7.5 7.8-7.5s7.8 3.2 7.8 7.5Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M19.8 11.7c0 4.3-3.5 7.5-7.8 7.5-1.3 0-2.5-.3-3.6-.8L4.2 19.8l1.2-3.7c-.8-1.3-1.2-2.8-1.2-4.4 0-4.3 3.5-7.5 7.8-7.5s7.8 3.2 7.8 7.5Z',
          },
        ],
      ],
    },
  },
  {
    name: 'MessageCircleQuestion',
    category: 'communication',
    domain: 'ai-agentic',
    tags: ['clarification', 'question', 'agent-request', 'help', 'ask'],
    outline: [
      [
        'path',
        {
          d: 'M19.8 11.7c0 4.3-3.5 7.5-7.8 7.5-1.3 0-2.5-.3-3.6-.8L4.2 19.8l1.2-3.7c-.8-1.3-1.2-2.8-1.2-4.4 0-4.3 3.5-7.5 7.8-7.5s7.8 3.2 7.8 7.5Z',
        },
      ],
      ['path', { d: 'M9.9 9.7a2.2 2.2 0 0 1 4.2.7c0 1.2-2.1 1.6-2.1 2.7' }],
      ['circle', { cx: 12, cy: 15.6, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M19.8 11.7c0 4.3-3.5 7.5-7.8 7.5-1.3 0-2.5-.3-3.6-.8L4.2 19.8l1.2-3.7c-.8-1.3-1.2-2.8-1.2-4.4 0-4.3 3.5-7.5 7.8-7.5s7.8 3.2 7.8 7.5Z',
          },
        ],
      ],
      cut: [
        [
          'path',
          {
            d: 'M9.9 9.7a2.2 2.2 0 0 1 4.2.7c0 1.2-2.1 1.6-2.1 2.7',
            stroke: 'currentColor',
            strokeWidth: 1.9,
          },
        ],
        ['circle', { cx: 12, cy: 15.6, r: 1.05, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'MessageSquare',
    category: 'communication',
    domain: 'core',
    tags: ['message', 'feedback', 'comment', 'chat'],
    outline: [
      [
        'path',
        {
          d: 'M4 7.4C4 5.2 4.9 4.3 7.1 4.3h9.8c2.2 0 3.1.9 3.1 3.1v6.4c0 2.2-.9 3.1-3.1 3.1H9.4L4.8 20c-.5.3-.8 0-.8-.5Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M4 7.4C4 5.2 4.9 4.3 7.1 4.3h9.8c2.2 0 3.1.9 3.1 3.1v6.4c0 2.2-.9 3.1-3.1 3.1H9.4L4.8 20c-.5.3-.8 0-.8-.5Z',
          },
        ],
      ],
    },
  },
  {
    name: 'Monitor',
    category: 'media',
    domain: 'core',
    tags: ['monitor', 'desktop', 'screen', 'viewport', 'theme-system'],
    outline: [sqBox(3.2, 4.2, 17.6, 12.2, 3.4), ['path', { d: 'M8.5 19.8h7M12 16.4v3.4' }]],
    solid: {
      fill: [sqBox(3.2, 4.2, 17.6, 12.2, 3.4)],
      stroke: [['path', { d: 'M8.5 19.8h7M12 16.4v3.4', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Moon',
    category: 'media',
    domain: 'core',
    tags: ['moon', 'dark', 'theme', 'night'],
    outline: [['path', { d: 'M19.4 14.8A7.8 7.8 0 0 1 9.2 4.6a8 8 0 1 0 10.2 10.2Z' }]],
    solid: { fill: [['path', { d: 'M19.4 14.8A7.8 7.8 0 0 1 9.2 4.6a8 8 0 1 0 10.2 10.2Z' }]] },
  },
  {
    name: 'Pause',
    category: 'media',
    domain: 'core',
    tags: ['pause', 'hold', 'media', 'stream'],
    outline: [sqBox(6, 5, 4.2, 14, 1.5), sqBox(13.8, 5, 4.2, 14, 1.5)],
    solid: {
      fill: [sqBox(6, 5, 4.2, 14, 1.5), sqBox(13.8, 5, 4.2, 14, 1.5)],
    },
  },
  {
    name: 'Play',
    category: 'media',
    domain: 'core',
    tags: ['play', 'run', 'start', 'execute'],
    outline: [
      [
        'path',
        {
          d: 'M7 5.8c0-1.1 1.2-1.8 2.1-1.2l10.2 6.2c.9.5.9 1.9 0 2.4L9.1 19.4c-.9.6-2.1-.1-2.1-1.2Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M7 5.8c0-1.1 1.2-1.8 2.1-1.2l10.2 6.2c.9.5.9 1.9 0 2.4L9.1 19.4c-.9.6-2.1-.1-2.1-1.2Z',
          },
        ],
      ],
    },
  },
  {
    name: 'Smartphone',
    category: 'media',
    domain: 'core',
    tags: ['mobile', 'phone', 'responsive', 'device'],
    outline: [sqBox(6.5, 3.2, 11, 17.6, 3.2), ['path', { d: 'M10.5 17.6h3' }]],
    solid: {
      fill: [sqBox(6.5, 3.2, 11, 17.6, 3.2)],
      cut: [['path', { d: 'M10.2 17.6h3.6', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Star',
    category: 'communication',
    domain: 'marketing',
    tags: ['star', 'github', 'favorite', 'rating', 'featured'],
    outline: [
      ['path', { d: 'M12 3.8 14.5 9l5.7.8-4.1 4 1 5.6L12 16.7l-5.1 2.7 1-5.6-4.1-4L9.5 9Z' }],
    ],
    solid: {
      fill: [
        ['path', { d: 'M12 3.8 14.5 9l5.7.8-4.1 4 1 5.6L12 16.7l-5.1 2.7 1-5.6-4.1-4L9.5 9Z' }],
      ],
    },
  },
  {
    name: 'Stop',
    category: 'media',
    domain: 'core',
    tags: ['stop', 'abort', 'cancel', 'halt'],
    outline: [sqBox(5.2, 5.2, 13.6, 13.6, 3.4)],
    solid: { fill: [sqBox(5.2, 5.2, 13.6, 13.6, 3.4)] },
  },
  {
    name: 'Sun',
    category: 'media',
    domain: 'core',
    tags: ['sun', 'light', 'theme', 'day'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 4 }],
      [
        'path',
        {
          d: 'M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4',
        },
      ],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 4.3 }]],
      stroke: [
        [
          'path',
          {
            d: 'M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4',
            strokeWidth: 1.9,
          },
        ],
      ],
    },
  },
  {
    name: 'Tablet',
    category: 'media',
    domain: 'core',
    tags: ['tablet', 'ipad', 'responsive', 'device'],
    outline: [sqBox(5, 3.4, 14, 17.2, 3.4), ['path', { d: 'M10.5 17.4h3' }]],
    solid: {
      fill: [sqBox(5, 3.4, 14, 17.2, 3.4)],
      cut: [['path', { d: 'M10.2 17.4h3.6', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Target',
    category: 'communication',
    domain: 'core',
    tags: ['target', 'goal', 'focus', 'precision', 'kpi'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.5 }],
      ['circle', { cx: 12, cy: 12, r: 5 }],
      ['circle', { cx: 12, cy: 12, r: 1.6, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.5 }]],
      cut: [
        [
          'circle',
          { cx: 12, cy: 12, r: 5.2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 },
        ],
        ['circle', { cx: 12, cy: 12, r: 2, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Tv',
    category: 'media',
    domain: 'core',
    tags: ['tv', 'display', 'wide', 'screen'],
    outline: [sqBox(3.2, 6.2, 17.6, 13.4, 3.4), ['path', { d: 'M8.5 3.4 12 6.2l3.5-2.8' }]],
    solid: {
      fill: [sqBox(3.2, 6.2, 17.6, 13.4, 3.4)],
      stroke: [['path', { d: 'M8.5 3.4 12 6.2l3.5-2.8', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Unlink',
    category: 'communication',
    domain: 'core',
    tags: ['unlink', 'disconnect', 'detach', 'break'],
    outline: [
      [
        'path',
        { d: 'M9 7.5H7.2a4.5 4.5 0 0 0 0 9H9M15 7.5h1.8a4.5 4.5 0 0 1 0 9H15M8.5 4.5l7 15' },
      ],
    ],
  },
];
