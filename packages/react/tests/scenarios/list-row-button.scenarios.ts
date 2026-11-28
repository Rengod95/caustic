import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click activates',
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'Enter activates',
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'disabled blocks activation',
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
        event: 'onClick',
        calls: 0,
      },
    ],
  },
  {
    name: 'selected row marks the current item',
    props: {
      selected: true,
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'aria-current': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
