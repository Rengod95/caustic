import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'arrow activates next',
    props: {
      defaultValue: 'tokens',
    },
    steps: [
      {
        do: 'focus',
        slot: 'trigger',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'components',
        ],
      },
    ],
  },
  {
    name: 'click activates',
    props: {
      defaultValue: 'tokens',
    },
    steps: [
      {
        do: 'click',
        slot: 'trigger',
      },
    ],
    expect: [
      {
        slot: 'trigger',
        attr: {
          'aria-selected': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
