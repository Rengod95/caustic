import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'nothing checked: the first item is the Tab stop',
    props: {
      defaultValue: '',
    },
    steps: [],
    expect: [
      {
        slot: 'item',
        attr: {
          tabindex: '0',
        },
      },
    ],
  },
  {
    name: 'checked elsewhere: the first item leaves the Tab order',
    props: {
      defaultValue: 'fill',
    },
    steps: [],
    expect: [
      {
        slot: 'item',
        attr: {
          tabindex: '-1',
        },
      },
    ],
  },
  {
    name: 'arrow selects next',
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
          'fill',
        ],
      },
    ],
  },
] satisfies Scenario[];
