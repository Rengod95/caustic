import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click selects the row',
    steps: [
      {
        do: 'click',
        slot: 'row',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          [
            'frame',
          ],
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'Enter selects the focused row',
    steps: [
      {
        do: 'focus',
        slot: 'row',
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
            'frame',
          ],
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'ArrowLeft collapses an expanded row',
    steps: [
      {
        do: 'focus',
        slot: 'row',
      },
      {
        do: 'press',
        key: 'ArrowLeft',
      },
    ],
    expect: [
      {
        event: 'onExpandedChange',
        calls: 1,
      },
      {
        slot: 'row',
        attr: {
          'aria-expanded': 'false',
        },
      },
    ],
  },
  {
    name: 'ArrowRight expands a collapsed row',
    props: {
      defaultExpanded: [],
    },
    steps: [
      {
        do: 'focus',
        slot: 'row',
      },
      {
        do: 'press',
        key: 'ArrowRight',
      },
    ],
    expect: [
      {
        event: 'onExpandedChange',
        calls: 1,
      },
      {
        slot: 'row',
        attr: {
          'aria-expanded': 'true',
        },
      },
    ],
  },
  {
    name: 'visibility toggle reports',
    steps: [
      {
        do: 'click',
        slot: 'visibility',
        nth: -1,
      },
    ],
    expect: [
      {
        event: 'onVisibilityChange',
        args: [
          {
            id: 'background',
            hidden: false,
          },
        ],
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
