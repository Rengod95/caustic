import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'typing reports the value',
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'type',
        text: 'Lagoon',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'Lagoon',
        ],
      },
      {
        focused: 'control',
      },
    ],
  },
  {
    name: 'invalid is announced',
    props: {
      invalid: true,
    },
    steps: [],
    expect: [
      {
        slot: 'control',
        attr: {
          'aria-invalid': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
