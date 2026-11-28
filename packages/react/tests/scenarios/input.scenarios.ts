import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'typing reports the value',
    steps: [
      {
        do: 'click',
        slot: 'root',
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
  {
    name: 'addons: typing reports the value',
    props: {
      addons: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'type',
        text: 'orbit',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'orbit',
        ],
      },
      {
        focused: 'control',
      },
    ],
  },
] satisfies Scenario[];
