import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'Enter adds a tag',
    props: {
      defaultValue: [
        'pricing',
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
      {
        do: 'type',
        text: 'checkout',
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
          [
            'pricing',
            'checkout',
          ],
        ],
      },
      {
        focused: 'control',
      },
    ],
  },
  {
    name: 'comma adds a tag',
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
      {
        do: 'type',
        text: 'dark mode,',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          [
            'dark mode',
          ],
        ],
      },
    ],
  },
  {
    name: 'Backspace on empty removes the last tag',
    props: {
      defaultValue: [
        'pricing',
        'checkout',
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Backspace',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          [
            'pricing',
          ],
        ],
      },
    ],
  },
  {
    name: 'duplicates are ignored',
    props: {
      defaultValue: [
        'pricing',
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'root',
      },
      {
        do: 'type',
        text: 'pricing',
      },
      {
        do: 'press',
        key: 'Enter',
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
