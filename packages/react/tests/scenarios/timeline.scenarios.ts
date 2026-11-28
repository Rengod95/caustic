import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'selected entry is marked',
    props: {
      selected: true,
    },
    steps: [],
    expect: [
      {
        slot: 'item',
        attr: {
          'aria-current': 'true',
        },
      },
    ],
  },
  {
    name: 'single: the list is a listbox',
    props: {
      selectionMode: 'single',
    },
    steps: [],
    expect: [
      {
        slot: 'list',
        attr: {
          role: 'listbox',
        },
      },
      {
        slot: 'item',
        attr: {
          role: 'option',
        },
      },
    ],
  },
  {
    name: 'single: choosing an entry reports',
    props: {
      selectionMode: 'single',
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'spacing-radius',
        ],
        calls: 1,
      },
    ],
  },
  {
    name: 'single: selection follows the arrows',
    props: {
      selectionMode: 'single',
    },
    steps: [
      {
        do: 'focus',
        slot: 'item',
        nth: 1,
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
          'contrast-fixes',
        ],
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
