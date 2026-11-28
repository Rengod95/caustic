import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'plus steps up',
    props: {
      defaultValue: 8,
    },
    steps: [
      {
        do: 'click',
        slot: 'increment',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          9,
        ],
      },
    ],
  },
  {
    name: 'a decimal step stays exact',
    props: {
      defaultValue: 0.2,
      step: 0.1,
    },
    steps: [
      {
        do: 'click',
        slot: 'increment',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          0.3,
        ],
      },
    ],
  },
  {
    name: 'a step of five',
    props: {
      defaultValue: 10,
      step: 5,
    },
    steps: [
      {
        do: 'click',
        slot: 'increment',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          15,
        ],
      },
    ],
  },
  {
    name: 'the step stops at max',
    props: {
      defaultValue: 8,
      step: 5,
      max: 10,
    },
    steps: [
      {
        do: 'click',
        slot: 'increment',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          10,
        ],
      },
    ],
  },
  {
    name: 'minus steps down',
    props: {
      defaultValue: 8,
    },
    steps: [
      {
        do: 'click',
        slot: 'decrement',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          7,
        ],
      },
    ],
  },
  {
    name: 'ArrowUp steps',
    props: {
      defaultValue: 8,
    },
    steps: [
      {
        do: 'focus',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'ArrowUp',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          9,
        ],
      },
      {
        slot: 'root',
        attr: {
          role: 'group',
        },
      },
    ],
  },
  {
    name: 'Enter commits a typed value',
    props: {
      defaultValue: 8,
    },
    steps: [
      {
        do: 'click',
        slot: 'control',
      },
      {
        do: 'press',
        key: 'Control+A',
      },
      {
        do: 'type',
        text: '12',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          12,
        ],
      },
    ],
  },
  {
    name: 'disabled is not editable',
    props: {
      disabled: true,
    },
    steps: [],
    expect: [
      {
        slot: 'control',
        attr: {
          disabled: '',
        },
      },
    ],
  },
] satisfies Scenario[];
