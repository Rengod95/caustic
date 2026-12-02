import { sqBox } from '../geometry.ts';
import type { IconDef } from '../types.ts';

export const billingMeteringIcons: readonly IconDef[] = [
  {
    name: 'Banknote',
    category: 'billing',
    domain: 'billing',
    tags: ['money', 'cash', 'payout', 'revenue', 'currency'],
    outline: [
      sqBox(3, 6, 18, 12, 3.6),
      ['circle', { cx: 12, cy: 12, r: 2.4 }],
      ['path', { d: 'M6.8 12h.2M17 12h.2' }],
    ],
    solid: {
      fill: [sqBox(3, 6, 18, 12, 3.6)],
      cut: [
        ['circle', { cx: 12, cy: 12, r: 2.6, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 6.8, cy: 12, r: 0.9, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 17.2, cy: 12, r: 0.9, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'BarChart',
    category: 'billing',
    domain: 'billing',
    tags: ['chart', 'analytics', 'revenue', 'metrics', 'bars'],
    outline: [['path', { d: 'M4 19.5h16M7 19.5V13M12 19.5V7.5M17 19.5V10.5' }]],
  },
  {
    name: 'BarChartHorizontal',
    category: 'billing',
    domain: 'billing',
    tags: ['chart', 'breakdown', 'usage', 'bars'],
    outline: [['path', { d: 'M4.5 4.5v15h15M4.5 8.5h11M4.5 12.5h7.5M4.5 16.5h13' }]],
  },
  {
    name: 'Calculator',
    category: 'billing',
    domain: 'billing',
    tags: ['calculator', 'pricing', 'estimate', 'seats', 'cost'],
    outline: [
      sqBox(4.8, 3.5, 14.4, 17, 3.6),
      [
        'path',
        { d: 'M8 7.5h8M8.5 11.8h.5M12 11.8h.5M15.5 11.8h.5M8.5 15.2h.5M12 15.2h.5M15.5 15.2v2' },
      ],
    ],
    solid: {
      fill: [sqBox(4.8, 3.5, 14.4, 17, 3.6)],
      cut: [
        [
          'rect',
          {
            x: 7.8,
            y: 6.2,
            width: 8.4,
            height: 2.6,
            rx: 0.8,
            fill: 'currentColor',
            stroke: 'none',
          },
        ],
        ['circle', { cx: 8.8, cy: 12.2, r: 1, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 12, cy: 12.2, r: 1, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 15.2, cy: 12.2, r: 1, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 8.8, cy: 15.8, r: 1, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 12, cy: 15.8, r: 1, fill: 'currentColor', stroke: 'none' }],
        ['circle', { cx: 15.2, cy: 15.8, r: 1, fill: 'currentColor', stroke: 'none' }],
      ],
    },
  },
  {
    name: 'Coins',
    category: 'billing',
    domain: 'billing',
    tags: ['credits', 'coins', 'balance', 'tokens', 'billing'],
    outline: [
      ['circle', { cx: 9.2, cy: 9.2, r: 5.2 }],
      ['path', { d: 'M14.6 9.8a5.2 5.2 0 1 1-4.8 9.2M9.2 7.2v4M8 9.2h2.4' }],
    ],
    solid: {
      fill: [['circle', { cx: 9.2, cy: 9.2, r: 5.2 }]],
      cut: [['path', { d: 'M9.2 7v4.4M7.8 9.2h2.8', stroke: 'currentColor', strokeWidth: 1.8 }]],
      stroke: [['path', { d: 'M14.6 9.8a5.2 5.2 0 1 1-4.8 9.2', strokeWidth: 1.85 }]],
    },
  },
  {
    name: 'CreditCard',
    category: 'billing',
    domain: 'billing',
    tags: ['card', 'payment', 'billing', 'checkout', 'subscription'],
    outline: [sqBox(3, 5.5, 18, 13, 4), ['path', { d: 'M3.2 10h17.6M7 14.5h4' }]],
    solid: {
      fill: [sqBox(3, 5.5, 18, 13, 4)],
      cut: [
        ['path', { d: 'M2.5 10h19', stroke: 'currentColor', strokeWidth: 2 }],
        ['path', { d: 'M7 14.5h4.2', stroke: 'currentColor', strokeWidth: 1.9 }],
      ],
    },
  },
  {
    name: 'DollarSign',
    category: 'billing',
    domain: 'billing',
    tags: ['dollar', 'price', 'usd', 'cost', 'revenue'],
    outline: [
      [
        'path',
        {
          d: 'M12 3.8v16.4M16 7.8c0-1.6-1.8-2.6-4-2.6s-4 1-4 2.6c0 1.8 1.8 2.4 4 3s4 1.3 4 3.2c0 1.7-1.8 2.8-4 2.8s-4-1.1-4-2.8',
        },
      ],
    ],
  },
  {
    name: 'Gauge',
    category: 'billing',
    domain: 'billing',
    tags: ['gauge', 'quota', 'usage', 'meter', 'limit'],
    outline: [
      ['path', { d: 'M4.5 16.5a8.2 8.2 0 1 1 15 0M12 14.5l3.6-4.2' }],
      ['circle', { cx: 12, cy: 14.5, r: 1.5 }],
    ],
    solid: {
      fill: [['circle', { cx: 12, cy: 14.5, r: 2 }]],
      stroke: [['path', { d: 'M4.5 16.5a8.2 8.2 0 1 1 15 0M12 14.5l3.6-4.2', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Invoice',
    category: 'billing',
    domain: 'billing',
    tags: ['invoice', 'statement', 'tax', 'billing', 'document'],
    outline: [
      [
        'path',
        {
          d: 'M5.5 4.2h13v15.6l-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4-2.1-1.4-2.2 1.4ZM8.8 8.8h6.4M8.8 12.2h4.2M14.5 12.2h.7',
        },
      ],
    ],
    solid: {
      fill: [['path', { d: 'M5.5 4.2h13v15.6l-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4-2.1-1.4-2.2 1.4Z' }]],
      cut: [['path', { d: 'M8.8 8.8h6.4M8.8 12.4h6.4', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'LineChart',
    category: 'billing',
    domain: 'billing',
    tags: ['chart', 'line', 'trend', 'mrr', 'polar-chart'],
    outline: [
      ['path', { d: 'M4 19.5h16M4 4.5v15M6.8 14.5l3.6-3.8 3.2 2.4 5.2-6' }],
      ['circle', { cx: 18.8, cy: 7.1, r: 1.3, fill: 'currentColor', stroke: 'none' }],
    ],
  },
  {
    name: 'Meter',
    category: 'billing',
    domain: 'billing',
    tags: ['meter', 'metering', 'events', 'usage-billing', 'polar'],
    outline: [
      sqBox(3.5, 5.5, 17, 13, 3.8),
      ['path', { d: 'M7.5 14.5a4.5 4.5 0 0 1 9 0M12 14.5l2.3-3.2' }],
    ],
    solid: {
      fill: [sqBox(3.5, 5.5, 17, 13, 3.8)],
      cut: [
        [
          'path',
          {
            d: 'M7.5 14.5a4.5 4.5 0 0 1 9 0M12 14.5l2.3-3.2',
            stroke: 'currentColor',
            strokeWidth: 1.9,
          },
        ],
      ],
    },
  },
  {
    name: 'Percent',
    category: 'billing',
    domain: 'billing',
    tags: ['percent', 'discount', 'margin', 'tax', 'rate'],
    outline: [
      ['path', { d: 'M18.2 5.8 5.8 18.2' }],
      ['circle', { cx: 7.4, cy: 7.4, r: 2.2 }],
      ['circle', { cx: 16.6, cy: 16.6, r: 2.2 }],
    ],
    solid: {
      fill: [
        ['circle', { cx: 7.4, cy: 7.4, r: 2.4 }],
        ['circle', { cx: 16.6, cy: 16.6, r: 2.4 }],
      ],
      stroke: [['path', { d: 'M18.2 5.8 5.8 18.2', strokeWidth: 2 }]],
    },
  },
  {
    name: 'PieChart',
    category: 'billing',
    domain: 'billing',
    tags: ['pie', 'allocation', 'share', 'breakdown', 'chart'],
    outline: [
      ['path', { d: 'M20.2 13.2A8.3 8.3 0 1 1 10.8 3.8M13.5 3.6a8.2 8.2 0 0 1 6.9 6.9h-6.9Z' }],
    ],
    solid: {
      fill: [
        ['path', { d: 'M20.2 13.2A8.3 8.3 0 1 1 10.8 3.8v9.4Z' }],
        ['path', { d: 'M13.5 3.6a8.2 8.2 0 0 1 6.9 6.9h-6.9Z' }],
      ],
    },
  },
  {
    name: 'QuotaRing',
    category: 'billing',
    domain: 'billing',
    tags: ['quota', 'progress', 'ring', 'usage', 'cap'],
    outline: [
      ['circle', { cx: 12, cy: 12, r: 8.2, strokeWidth: 1.2 }],
      ['path', { d: 'M12 3.8a8.2 8.2 0 1 1-7.8 10.7', strokeWidth: 2.2 }],
    ],
  },
  {
    name: 'Receipt',
    category: 'billing',
    domain: 'billing',
    tags: ['receipt', 'order', 'payment', 'checkout'],
    outline: [
      [
        'path',
        {
          d: 'M5.5 4.2h13v15.6l-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4-2.1-1.4-2.2 1.4ZM12 7.8v6.4M14 9.3c0-.8-.9-1.2-2-1.2s-2 .4-2 1.2c0 .9 1 1.2 2 1.5s2 .6 2 1.5-.9 1.3-2 1.3-2-.5-2-1.3',
        },
      ],
    ],
    solid: {
      fill: [['path', { d: 'M5.5 4.2h13v15.6l-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4-2.1-1.4-2.2 1.4Z' }]],
      cut: [['path', { d: 'M9 9.5h6M9 13h4.5', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'Repeat',
    category: 'billing',
    domain: 'billing',
    tags: ['subscription', 'recurring', 'renewal', 'cycle', 'repeat'],
    outline: [
      [
        'path',
        {
          d: 'M16.5 4.8 19.5 7.8l-3 3M4.5 11.5v-1a2.7 2.7 0 0 1 2.7-2.7h12.3M7.5 19.2 4.5 16.2l3-3M19.5 12.5v1a2.7 2.7 0 0 1-2.7 2.7H4.5',
        },
      ],
    ],
  },
  {
    name: 'Scale',
    category: 'billing',
    domain: 'core',
    tags: ['scale', 'balance', 'principles', 'governance', 'rules'],
    outline: [
      [
        'path',
        {
          d: 'M12 4.2v15.6M7.5 19.8h9M5 7.5h14M6.5 7.5 4.2 13.5a2.6 2.6 0 0 0 4.6 0ZM17.5 7.5l-2.3 6a2.6 2.6 0 0 0 4.6 0Z',
        },
      ],
    ],
  },
  {
    name: 'Seat',
    category: 'billing',
    domain: 'billing',
    tags: ['seat', 'license', 'member', 'per-seat', 'plan'],
    outline: [
      sqBox(4, 4, 16, 16, 4),
      ['circle', { cx: 12, cy: 9.6, r: 2.2 }],
      ['path', { d: 'M8 16.4c.5-2 1.9-3 4-3s3.5 1 4 3' }],
    ],
    solid: {
      fill: [sqBox(4, 4, 16, 16, 4)],
      cut: [
        ['circle', { cx: 12, cy: 9.5, r: 2.2, fill: 'currentColor', stroke: 'none' }],
        ['path', { d: 'M8 16.5c.5-2 1.9-3 4-3s3.5 1 4 3', stroke: 'currentColor', strokeWidth: 2 }],
      ],
    },
  },
  {
    name: 'Tag',
    category: 'billing',
    domain: 'billing',
    tags: ['tag', 'price', 'label', 'tier', 'category'],
    outline: [
      [
        'path',
        {
          d: 'M4.5 6.8c0-1.5.8-2.3 2.3-2.3h4.5c.7 0 1.4.3 1.9.8l6.2 6.2c.9.9.9 2.3 0 3.2l-4.7 4.7c-.9.9-2.3.9-3.2 0l-6.2-6.2c-.5-.5-.8-1.2-.8-1.9Z',
        },
      ],
      ['circle', { cx: 8.7, cy: 8.7, r: 1.1, fill: 'currentColor', stroke: 'none' }],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M4.5 6.8c0-1.5.8-2.3 2.3-2.3h4.5c.7 0 1.4.3 1.9.8l6.2 6.2c.9.9.9 2.3 0 3.2l-4.7 4.7c-.9.9-2.3.9-3.2 0l-6.2-6.2c-.5-.5-.8-1.2-.8-1.9Z',
          },
        ],
      ],
      cut: [['circle', { cx: 8.7, cy: 8.7, r: 1.4, fill: 'currentColor', stroke: 'none' }]],
    },
  },
  {
    name: 'Ticket',
    category: 'billing',
    domain: 'billing',
    tags: ['ticket', 'coupon', 'voucher', 'license-key', 'promo'],
    outline: [
      [
        'path',
        {
          d: 'M4 8.2c0-1.6.9-2.5 2.5-2.5h11c1.6 0 2.5.9 2.5 2.5v1.6a2.2 2.2 0 0 0 0 4.4v1.6c0 1.6-.9 2.5-2.5 2.5h-11C4.9 18.3 4 17.4 4 15.8v-1.6a2.2 2.2 0 0 0 0-4.4ZM14.2 6.5v11',
        },
      ],
    ],
    solid: {
      fill: [
        [
          'path',
          {
            d: 'M4 8.2c0-1.6.9-2.5 2.5-2.5h11c1.6 0 2.5.9 2.5 2.5v1.6a2.2 2.2 0 0 0 0 4.4v1.6c0 1.6-.9 2.5-2.5 2.5h-11C4.9 18.3 4 17.4 4 15.8v-1.6a2.2 2.2 0 0 0 0-4.4Z',
          },
        ],
      ],
      cut: [['path', { d: 'M14.2 5.5v13', stroke: 'currentColor', strokeWidth: 1.9 }]],
    },
  },
  {
    name: 'TrendingDown',
    category: 'billing',
    domain: 'billing',
    tags: ['trend', 'down', 'churn', 'decrease', 'metric'],
    outline: [['path', { d: 'M4 7.5l5.8 5.8 3.5-3.5 6.7 6.7M15.5 16.5H20V12' }]],
  },
  {
    name: 'TrendingUp',
    category: 'billing',
    domain: 'billing',
    tags: ['trend', 'up', 'growth', 'mrr', 'metric'],
    outline: [['path', { d: 'M4 16.5l5.8-5.8 3.5 3.5L20 7.5M15.5 7.5H20V12' }]],
  },
  {
    name: 'UsagePulse',
    category: 'billing',
    domain: 'billing',
    tags: ['usage', 'events', 'metering', 'billing-stream'],
    outline: [
      sqBox(3.5, 4.5, 17, 15, 4),
      ['path', { d: 'M6.5 12h2.6l1.7-3.6 2.4 7.2 1.7-3.6h2.6' }],
    ],
    solid: {
      fill: [sqBox(3.5, 4.5, 17, 15, 4)],
      cut: [
        [
          'path',
          {
            d: 'M6.5 12h2.6l1.7-3.6 2.4 7.2 1.7-3.6h2.6',
            stroke: 'currentColor',
            strokeWidth: 1.9,
          },
        ],
      ],
    },
  },
  {
    name: 'Wallet',
    category: 'billing',
    domain: 'billing',
    tags: ['wallet', 'balance', 'payout', 'credits', 'account'],
    outline: [
      sqBox(3.5, 5.5, 17, 13.5, 3.8),
      ['path', { d: 'M15.2 10.5h5.3v3.5h-5.3a1.75 1.75 0 0 1 0-3.5Z' }],
    ],
    solid: {
      fill: [sqBox(3.5, 5.5, 17, 13.5, 3.8)],
      cut: [
        [
          'rect',
          { x: 14.4, y: 10.2, width: 6.6, height: 4, rx: 2, fill: 'currentColor', stroke: 'none' },
        ],
      ],
    },
  },
];
