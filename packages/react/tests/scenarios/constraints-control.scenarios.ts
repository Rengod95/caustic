import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'mixed vertical exposes mixed pins',
    props: {
      mixed: {
        vertical: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'pin',
        attr: {
          'aria-pressed': 'mixed',
        },
      },
    ],
  },
  {
    name: 'readOnly axis is busy',
    props: {
      readOnly: {
        horizontal: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'horizontal',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'pin click',
    props: {
      defaultValue: {
        horizontal: 'scale',
        vertical: 'scale',
      },
    },
    steps: [
      {
        do: 'click',
        slot: 'pin',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
