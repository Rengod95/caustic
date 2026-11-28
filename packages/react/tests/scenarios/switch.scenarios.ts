import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click toggles on',
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onCheckedChange',
        args: [
          true,
        ],
      },
      {
        attr: {
          'aria-checked': 'true',
          'data-state': 'checked',
        },
      },
    ],
  },
  {
    name: 'Space toggles off',
    props: {
      defaultChecked: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Space',
      },
    ],
    expect: [
      {
        event: 'onCheckedChange',
        args: [
          false,
        ],
      },
      {
        attr: {
          'aria-checked': 'false',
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
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onCheckedChange',
        calls: 0,
      },
    ],
  },
] satisfies Scenario[];
