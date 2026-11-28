import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'next month',
    steps: [
      {
        do: 'click',
        slot: 'next',
      },
    ],
    expect: [
      {
        event: 'onMonthChange',
        args: [
          '2026-11',
        ],
      },
    ],
  },
  {
    name: 'previous month',
    steps: [
      {
        do: 'click',
        slot: 'prev',
      },
    ],
    expect: [
      {
        event: 'onMonthChange',
        args: [
          '2026-09',
        ],
      },
    ],
  },
  {
    name: 'PageDown changes the month',
    steps: [
      {
        do: 'focus',
        slot: 'day',
      },
      {
        do: 'press',
        key: 'PageDown',
      },
    ],
    expect: [
      {
        event: 'onMonthChange',
        args: [
          '2026-11',
        ],
      },
    ],
  },
  {
    name: 'single mode: clicking a day selects it',
    props: {
      mode: 'single',
    },
    steps: [
      {
        do: 'click',
        slot: 'day',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          '2026-10-01',
        ],
      },
    ],
  },
  {
    name: 'Today shortcut selects today',
    props: {
      mode: 'single',
    },
    steps: [
      {
        do: 'click',
        slot: 'shortcut',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          '2026-10-01',
        ],
      },
    ],
  },
] satisfies Scenario[];
