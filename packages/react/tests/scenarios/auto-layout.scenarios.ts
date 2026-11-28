import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'invalid gap is marked',
    props: {
      invalid: {
        gap: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'gap',
        attr: {
          'data-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'focus reports the field',
    steps: [
      {
        do: 'focus',
        slot: 'gap',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'gap',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'readOnly gap is busy',
    props: {
      readOnly: {
        gap: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'gap',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
] satisfies Scenario[];
