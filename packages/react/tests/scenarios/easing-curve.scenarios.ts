import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'invalid duration is marked',
    props: {
      invalid: {
        duration: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'duration',
        attr: {
          'data-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'handle focus reports the bezier',
    steps: [
      {
        do: 'focus',
        slot: 'handle',
      },
    ],
    expect: [
      {
        event: 'onFieldFocus',
        args: [
          {
            field: 'bezier',
          },
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'readOnly duration is busy',
    props: {
      readOnly: {
        duration: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'duration',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'ArrowRight nudges handle',
    props: {
      defaultBezier: [
        0.2,
        0.8,
        0.2,
        1,
      ],
    },
    steps: [
      {
        do: 'focus',
        slot: 'handle',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 1,
      },
    ],
  },
  {
    name: 'disabled ignores keys',
    props: {
      disabled: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'handle',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        calls: 0,
      },
    ],
  },
] satisfies Scenario[];
