import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const aiAgenticIcons: readonly IconDef[] = [
  {
    name: 'AgentLoop',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['agent', 'loop', 'autonomous', 'cycle', 'run'],
    outline: [
      [
        'path',
        {
          d: 'M17 4.8a7.5 7.5 0 0 1 1.5 11.4M7 19.2A7.5 7.5 0 0 1 5.5 7.8M17 4.8h-3.5M17 4.8v3.5M7 19.2h3.5M7 19.2v-3.5',
        },
      ],
      ['circle', { cx: 12, cy: 12, r: 2 }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 2.3 }]],
      stroke: [
        [
          'path',
          {
            d: 'M17 4.8a7.5 7.5 0 0 1 1.5 11.4M7 19.2A7.5 7.5 0 0 1 5.5 7.8M17 4.8h-3.5M17 4.8v3.5M7 19.2h3.5M7 19.2v-3.5',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'Bot',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['bot', 'agent', 'assistant', 'ai', 'automation'],
    outline: [
      sqBox(4, 7.5, 16, 12, 4),
      ['path', { d: 'M12 7.5V4.5M9.2 13v1M14.8 13v1M2.5 12v3M21.5 12v3' }],
      ['circle', { cx: 12, cy: 3.8, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [sqBox(4, 7.5, 16, 12, 4)],
      cut: [
        ['circle', { cx: 9.2, cy: 13.5, r: 1.25, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 14.8, cy: 13.5, r: 1.25, fill: 'currentColor', stroke: 'none' }],
      ],
      stroke: [['path', { d: 'M12 7.5V4.3M2.5 12v3M21.5 12v3', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'Brain',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['brain', 'reasoning', 'intelligence', 'llm', 'thinking'],
    outline: [
      [
        'path',
        {
          d: 'M12 5.2a3.2 3.2 0 0 0-6.2 1.2 3 3 0 0 0-1.6 4.7 3.2 3.2 0 0 0 1.3 5.5A3.2 3.2 0 0 0 12 18.8M12 5.2a3.2 3.2 0 0 1 6.2 1.2 3 3 0 0 1 1.6 4.7 3.2 3.2 0 0 1-1.3 5.5A3.2 3.2 0 0 1 12 18.8M12 5.2v13.6',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M12 5.2a3.2 3.2 0 0 0-6.2 1.2 3 3 0 0 0-1.6 4.7 3.2 3.2 0 0 0 1.3 5.5A3.2 3.2 0 0 0 12 18.8a3.2 3.2 0 0 0 6.5-2.2 3.2 3.2 0 0 0 1.3-5.5 3 3 0 0 0-1.6-4.7A3.2 3.2 0 0 0 12 5.2Z',
          },
        ],
      ],
      cut: [['path', { d: 'M12 5v14', stroke: 'currentColor', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'CallArrow',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['call', 'nested', 'tool-call', 'activity-tree', 'subagent'],
    outline: [['path', { d: 'M15 10.5 19.5 15 15 19.5M4.5 4.5v9c0 1 .5 1.5 1.5 1.5h13.5' }]],
  },
  {
    name: 'Citation',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['citation', 'source', 'quote', 'grounding', 'reference'],
    outline: [
      sqBox(3.5, 4.5, 17, 15, 4),
      ['path', { d: 'M8 10.5h3v3H8.5c0 1.2.6 1.8 1.5 2M13.5 10.5h3v3H14c0 1.2.6 1.8 1.5 2' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.5, 17, 15, 4)],
      cut: [
        [
          'path',
          {
            d: 'M8 10.2h2.8v3H8.6c0 1.2.5 1.7 1.4 2M13.4 10.2h2.8v3H14c0 1.2.5 1.7 1.4 2',
            stroke: 'currentColor',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'ContextWindow',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['context', 'window', 'tokens', 'budget', 'memory'],
    outline: [sqBox(3.5, 4.5, 17, 15, 4), ['path', { d: 'M7 15.5h10M7 12h6.5M7 8.5h4' }]],
    solid: {
      fill: [sqBox(3.5, 4.5, 17, 15, 4)],
      cut: [
        ['path', { d: 'M7 15.5h10M7 12h6.5M7 8.5h4', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'Cpu',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['cpu', 'compute', 'model', 'inference', 'chip'],
    outline: [
      sqBox(6.2, 6.2, 11.6, 11.6, 3),
      sqBox(9.6, 9.6, 4.8, 4.8, 1.3),
      [
        'path',
        {
          d: 'M9.5 3.5v2.7M14.5 3.5v2.7M9.5 17.8v2.7M14.5 17.8v2.7M3.5 9.5h2.7M3.5 14.5h2.7M17.8 9.5h2.7M17.8 14.5h2.7',
        },
      ],
    ],
    solid: {
      fill: [sqBox(6.2, 6.2, 11.6, 11.6, 3)],
      cut: [sqBox(9.6, 9.6, 4.8, 4.8, 1.3)],
      stroke: [
        [
          'path',
          {
            d: 'M9.5 3.5v2.7M14.5 3.5v2.7M9.5 17.8v2.7M14.5 17.8v2.7M3.5 9.5h2.7M3.5 14.5h2.7M17.8 9.5h2.7M17.8 14.5h2.7',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'DiffSplit',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['diff', 'compare', 'code-diff', 'review', 'patch'],
    outline: [
      sqBox(3.5, 4.2, 17, 15.6, 3.8),
      ['path', { d: 'M12 4.5v15M6.5 9.5h3M8 8v3M14.5 14.5h3' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.2, 17, 15.6, 3.8)],
      cut: [
        [
          'path',
          { d: 'M12 4v16M6.5 9.5h3M8 8v3M14.5 14.5h3', stroke: 'currentColor', strokeWidth: 1.8 },
        ],
      ],
    },
  },
  {
    name: 'EvalCheck',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['eval', 'benchmark', 'score', 'quality', 'test'],
    outline: [
      sqBox(3.8, 3.8, 16.4, 16.4, 4),
      ['path', { d: 'M8 15.5v-3M11.5 15.5V9.5M14.5 13.5l1.5 1.5 3-3.5' }],
    ],
    solid: {
      fill: [sqBox(3.8, 3.8, 16.4, 16.4, 4)],
      cut: [
        [
          'path',
          {
            d: 'M7.8 15.5v-3M11.3 15.5V9.5M14.3 13.5l1.5 1.5 2.8-3.4',
            stroke: 'currentColor',
            strokeWidth: 1.9,
          },
        ],
      ],
    },
  },
  {
    name: 'FunctionCall',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['function', 'tool', 'invoke', 'mcp', 'call'],
    outline: [
      [
        'path',
        {
          d: 'M14 5.5c-1.8 0-2.5 1-2.5 2.8v7.4c0 1.8-.7 2.8-2.5 2.8M8 11.5h6M16.2 9.5l2.8 2.5-2.8 2.5',
        },
      ],
    ],
  },
  {
    name: 'MemoryChip',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['memory', 'cache', 'state', 'context', 'persistence'],
    outline: [
      sqBox(4, 6, 16, 12, 3.5),
      [
        'path',
        { d: 'M8 3.5V6M12 3.5V6M16 3.5V6M8 18v2.5M12 18v2.5M16 18v2.5M8.5 10.5h7M8.5 13.8h4.5' },
      ],
    ],
    solid: {
      fill: [sqBox(4, 6, 16, 12, 3.5)],
      cut: [['path', { d: 'M8.5 10.5h7M8.5 13.8h4.5', stroke: 'currentColor', strokeWidth: 1.9 }]],
      stroke: [
        [
          'path',
          { d: 'M8 3.5V6M12 3.5V6M16 3.5V6M8 18v2.5M12 18v2.5M16 18v2.5', strokeWidth: 1.8 },
        ],
      ],
    },
  },
  {
    name: 'ModelCube',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['model', 'llm', 'weights', 'foundation', 'ai'],
    outline: [
      [
        'path',
        {
          d: 'M10.7 3.9c.8-.4 1.8-.4 2.6 0l5.4 3c.8.5 1.3 1.3 1.3 2.3v5.6c0 1-.5 1.8-1.3 2.3l-5.4 3c-.8.4-1.8.4-2.6 0l-5.4-3C4.5 16.6 4 15.8 4 14.8V9.2c0-1 .5-1.8 1.3-2.3Z',
        },
      ],
      ['circle', { cx: 12, cy: 12, r: 2.3 }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M10.7 3.9c.8-.4 1.8-.4 2.6 0l5.4 3c.8.5 1.3 1.3 1.3 2.3v5.6c0 1-.5 1.8-1.3 2.3l-5.4 3c-.8.4-1.8.4-2.6 0l-5.4-3C4.5 16.6 4 15.8 4 14.8V9.2c0-1 .5-1.8 1.3-2.3Z',
          },
        ],
      ],
      cut: [['circle', { cx: 12, cy: 12, r: 2.6, fill: 'currentColor', stroke: 'none' }]],
    },
  },
  {
    name: 'Orbital',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['orb', 'constellation', 'agent', 'status', 'caustic'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 2.4 }],
      ['circle', { cx: 12, cy: 12, r: 7.8 }],
      ['circle', { cx: 17.5, cy: 6.5, r: 1.5, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 12, cy: 12, r: 3 }],
        ['circle', { cx: 17.5, cy: 6.5, r: 2 }],
      ],
      stroke: [['circle', { cx: 12, cy: 12, r: 7.8, strokeWidth: 1.75 }]],
    },
  },
  {
    name: 'Prompt',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['prompt', 'composer', 'input', 'chat', 'instruction'],
    outline: [
      sqBox(3.5, 4.5, 17, 15, 4.2),
      ['path', { d: 'M7.5 9.5 10.2 12l-2.7 2.5M13 14.5h3.5' }],
      ['circle', { cx: 16.2, cy: 9.2, r: 1, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.5, 17, 15, 4.2)],
      cut: [
        [
          'path',
          { d: 'M7.5 9.5 10.2 12l-2.7 2.5M13 14.5h3.5', stroke: 'currentColor', strokeWidth: 1.9 },
        ],
        ['circle', { cx: 16.2, cy: 9.2, r: 1.2, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Reasoning',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['thinking', 'reasoning', 'chain-of-thought', 'steps', 'ai'],
    outline: [
      ['circle', { cx: 6.5, cy: 6.5, r: 2.3 }],
      ['circle', { cx: 17.5, cy: 12, r: 2.3 }],
      ['circle', { cx: 6.5, cy: 17.5, r: 2.3 }],
      ['path', { d: 'M8.8 7.5l6.5 3.4M15.3 13.1l-6.5 3.4' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 6.5, cy: 6.5, r: 2.4 }],
        ['circle', { cx: 17.5, cy: 12, r: 2.4 }],
        ['circle', { cx: 6.5, cy: 17.5, r: 2.4 }],
      ],
      stroke: [['path', { d: 'M8.8 7.5l6.5 3.4M15.3 13.1l-6.5 3.4', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'RouteBranch',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['route', 'router', 'branch', 'dispatch', 'orchestrate'],
    outline: [
      ['circle', { cx: 5.5, cy: 12, r: 2.1 }],
      ['circle', { cx: 18.5, cy: 6.5, r: 2.1 }],
      ['circle', { cx: 18.5, cy: 17.5, r: 2.1 }],
      [
        'path',
        {
          d: 'M7.6 12h3.2c1.8 0 2.5-1.2 3-3 .4-1.5 1.1-2.5 2.6-2.5M10.8 12c1.8 0 2.5 1.2 3 3 .4 1.5 1.1 2.5 2.6 2.5',
        },
      ],
    ],
    solid: {
      fill: [
        ['circle', { cx: 5.5, cy: 12, r: 2.2 }],
        ['circle', { cx: 18.5, cy: 6.5, r: 2.2 }],
        ['circle', { cx: 18.5, cy: 17.5, r: 2.2 }],
      ],
      stroke: [
        [
          'path',
          {
            d: 'M7.6 12h3.2c1.8 0 2.5-1.2 3-3 .4-1.5 1.1-2.5 2.6-2.5M10.8 12c1.8 0 2.5 1.2 3 3 .4 1.5 1.1 2.5 2.6 2.5',
            strokeWidth: 1.85,
          },
        ],
      ],
    },
  },
  {
    name: 'SearchSparkle',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['search', 'semantic', 'ai-search', 'rag', 'retrieval'],
    outline: [
      ['circle', { cx: 10.5, cy: 11.2, r: 6.4 }],
      ['path', { d: 'M15.2 16l4.4 4.4' }],
      [
        'path',
        {
          d: 'M18.2 3.5c.3 1.8 1 2.5 2.8 2.8-1.8.3-2.5 1-2.8 2.8-.3-1.8-1-2.5-2.8-2.8 1.8-.3 2.5-1 2.8-2.8Z',
        },
      ],
    ],
    solid: {
      fill: [
        ['circle', { cx: 10.5, cy: 11.2, r: 6.4 }],
        [
          'path',
          {
            d: 'M18.2 3.5c.3 1.8 1 2.5 2.8 2.8-1.8.3-2.5 1-2.8 2.8-.3-1.8-1-2.5-2.8-2.8 1.8-.3 2.5-1 2.8-2.8Z',
          },
        ],
      ],
      cut: [['circle', { cx: 10.5, cy: 11.2, r: 2.5, fill: 'currentColor', stroke: 'none' }]],
      stroke: [['path', { d: 'M15.2 16l4.4 4.4', strokeWidth: 2 }]],
    },
  },
  {
    name: 'ShieldBot',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['guardrail', 'safety', 'approval', 'agent-policy'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.4c2.5 1.2 4.9 1.9 6.8 2.2.5.1.8.5.8 1v5.2c0 4.6-3.2 7.5-7.6 8.9-4.4-1.4-7.6-4.3-7.6-8.9V6.6c0-.5.3-.9.8-1 1.9-.3 4.3-1 6.8-2.2Z',
        },
      ],
      ['circle', { cx: 9.8, cy: 11.5, r: 1, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 14.2, cy: 11.5, r: 1, fill: 'currentColor', stroke: 'none' }],
      ['path', { d: 'M10 14.6h4' }],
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
        ['circle', { cx: 9.8, cy: 11.5, r: 1.15, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 14.2, cy: 11.5, r: 1.15, fill: 'currentColor', stroke: 'none' }],
        ['path', { d: 'M9.8 14.8h4.4', stroke: 'currentColor', strokeWidth: 1.8 }],
      ],
    },
  },
  {
    name: 'Sparkles',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['ai', 'sparkles', 'generate', 'magic', 'agent'],
    outline: [
      [
        'path',
        {
          d: 'M11.5 3.5c.6 4.5 2.5 6.4 7 7-4.5.6-6.4 2.5-7 7-.6-4.5-2.5-6.4-7-7 4.5-.6 6.4-2.5 7-7Z',
        },
      ],
      [
        'path',
        {
          d: 'M18 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M11.5 3.5c.6 4.5 2.5 6.4 7 7-4.5.6-6.4 2.5-7 7-.6-4.5-2.5-6.4-7-7 4.5-.6 6.4-2.5 7-7Z',
          },
        ],
        [
          'path',
          {
            d: 'M18 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z',
          },
        ],
      ],
    },
  },
  {
    name: 'StreamWave',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['stream', 'streaming', 'audio', 'voice', 'live-tokens'],
    outline: [['path', { d: 'M4.5 10.5v3M8.2 7.5v9M12 4.8v14.4M15.8 7.5v9M19.5 10.5v3' }]],
  },
  {
    name: 'ThinkingDots',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['thinking', 'reasoning', 'typing', 'agent', 'bubble'],
    outline: [
      [
        'path',
        {
          d: 'M4 11.2C4 6.9 7.5 4.2 12 4.2s8 2.7 8 7-3.5 7-8 7c-1.2 0-2.4-.2-3.4-.6L4.6 19.4l1-3.3C4.6 14.8 4 13.1 4 11.2Z',
        },
      ],
      ['circle', { cx: 8.8, cy: 11.2, r: 0.9, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 12, cy: 11.2, r: 0.9, fill: 'currentColor', stroke: 'none' }],
      ['circle', { cx: 15.2, cy: 11.2, r: 0.9, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M4 11.2C4 6.9 7.5 4.2 12 4.2s8 2.7 8 7-3.5 7-8 7c-1.2 0-2.4-.2-3.4-.6L4.6 19.4l1-3.3C4.6 14.8 4 13.1 4 11.2Z',
          },
        ],
      ],
      cut: [
        ['circle', { cx: 8.8, cy: 11.2, r: 1.15, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 12, cy: 11.2, r: 1.15, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 15.2, cy: 11.2, r: 1.15, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'TokenCounter',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['tokens', 'usage', 'cost', 'analytics', 'llm'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.4 }],
      ['path', { d: 'M9 8.8h6M12 8.8v6.8' }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 12, r: 8.4 }]],
      cut: [['path', { d: 'M8.8 8.8h6.4M12 8.8v7', stroke: 'currentColor', strokeWidth: 2 }]],
    },
  },
  {
    name: 'ToolHammer',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['tool', 'mcp', 'action', 'execute', 'build'],
    outline: [
      [
        'path',
        {
          d: 'M14.2 5.4 18.6 9.8 16 12.4l-4.4-4.4ZM11.8 10.2 5.3 16.7a1.5 1.5 0 0 0 2.1 2.1l6.5-6.5',
        },
      ],
    ],
    solid: {
      fill: [['path', { d: 'M14.2 5.4 18.6 9.8 16 12.4l-4.4-4.4Z' }]],
      stroke: [
        ['path', { d: 'M11.8 10.2 5.3 16.7a1.5 1.5 0 0 0 2.1 2.1l6.5-6.5', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'TracePath',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['trace', 'span', 'execution', 'timeline', 'step'],
    outline: [
      ['circle', { cx: 6, cy: 6, r: 2.2 }],
      ['circle', { cx: 18, cy: 18, r: 2.2 }],
      ['path', { d: 'M8.2 6h5.3a3 3 0 0 1 0 6h-3a3 3 0 0 0 0 6h5.3' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 6, cy: 6, r: 2.3 }],
        ['circle', { cx: 18, cy: 18, r: 2.3 }],
      ],
      stroke: [['path', { d: 'M8.2 6h5.3a3 3 0 0 1 0 6h-3a3 3 0 0 0 0 6h5.3', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'VectorNode',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['embedding', 'vector', 'graph', 'knowledge', 'nodes'],
    outline: [
      ['circle', { cx: 12, cy: 5.5, r: 2 }],
      ['circle', { cx: 5.8, cy: 16.5, r: 2 }],
      ['circle', { cx: 18.2, cy: 16.5, r: 2 }],
      ['path', { d: 'M10.9 7.3 6.9 14.7M13.1 7.3l4 7.4M7.8 16.5h8.4' }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 12, cy: 5.5, r: 2.2 }],
        ['circle', { cx: 5.8, cy: 16.5, r: 2.2 }],
        ['circle', { cx: 18.2, cy: 16.5, r: 2.2 }],
      ],
      stroke: [['path', { d: 'M10.9 7.3 6.9 14.7M13.1 7.3l4 7.4M7.8 16.5h8.4', strokeWidth: 1.8 }]],
    },
  },
  {
    name: 'WandSparkles',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['wand', 'ai', 'magic', 'autofill', 'generate'],
    outline: [
      ['path', { d: 'M15 4.2v2.4M13.8 5.4h2.4M19.2 8.2v2M18.2 9.2h2M9.5 5v2M8.5 6h2' }],
      ['path', { d: 'M4.5 19.5 14.8 9.2M12.6 11.4l2.2-2.2' }],
    ],
  },
  {
    name: 'Workflow',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['workflow', 'automation', 'pipeline', 'nodes', 'dag'],
    outline: [
      sqBox(4, 4, 6.4, 6.4, 2),
      sqBox(13.6, 13.6, 6.4, 6.4, 2),
      ['path', { d: 'M10.4 7.2h3.1c1.8 0 2.7.9 2.7 2.7v3.7M7.2 10.4v3.1c0 1.8.9 2.7 2.7 2.7h3.7' }],
    ],
    solid: {
      fill: [sqBox(4, 4, 6.4, 6.4, 2), sqBox(13.6, 13.6, 6.4, 6.4, 2)],
      stroke: [
        [
          'path',
          {
            d: 'M10.4 7.2h3.1c1.8 0 2.7.9 2.7 2.7v3.7M7.2 10.4v3.1c0 1.8.9 2.7 2.7 2.7h3.7',
            strokeWidth: 1.8,
          },
        ],
      ],
    },
  },
  {
    name: 'ZapSpark',
    category: 'ai-agentic',
    domain: 'ai-agentic',
    tags: ['fast-ai', 'flash', 'instant', 'inference', 'speed'],
    outline: [
      ['path', { d: 'M12.5 3.8 5.5 12.8h5.3l-.7 7.4 7.4-9.2h-5.3Z' }],
      ['path', { d: 'M18.8 4.2v2.4M17.6 5.4H20' }],
    ],
    solid: {
      fill: [['path', { d: 'M12.5 3.8 5.5 12.8h5.3l-.7 7.4 7.4-9.2h-5.3Z' }]],
      stroke: [['path', { d: 'M18.8 4.2v2.4M17.6 5.4H20', strokeWidth: 1.7 }]],
    },
  },
];
