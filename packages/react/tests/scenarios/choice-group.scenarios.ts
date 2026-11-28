import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'card: click selects a card',
    props: {
      layout: 'card',
      defaultValue: 'pro',
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'starter',
        ],
      },
      {
        slot: 'item',
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
  {
    name: 'card: arrow selects next',
    props: {
      layout: 'card',
      defaultValue: 'starter',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'pro',
        ],
      },
    ],
  },
  {
    name: 'card multiple: click toggles a card off',
    props: {
      layout: 'card',
      type: 'multiple',
      defaultValue: [
        'react',
        'tokens',
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          [
            'tokens',
          ],
        ],
      },
      {
        slot: 'item',
        attr: {
          'aria-checked': 'false',
          role: 'checkbox',
        },
      },
    ],
  },
  {
    name: 'disabled ignores clicks',
    props: {
      disabled: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
    ],
  },
  {
    name: 'answer: click selects',
    props: {
      layout: 'answer',
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'show',
        ],
      },
      {
        slot: 'item',
        attr: {
          'aria-checked': 'true',
        },
      },
    ],
  },
  {
    name: 'answer: arrow moves the answer',
    props: {
      layout: 'answer',
      defaultValue: 'show',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'hide',
        ],
      },
    ],
  },
] satisfies Scenario[];
