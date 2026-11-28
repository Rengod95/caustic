import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'ArrowDown highlights the first item',
    props: {
      inline: true,
      defaultOpen: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
    ],
    expect: [
      {
        slot: 'item',
        attr: {
          'data-highlighted': '',
        },
      },
    ],
  },
  {
    name: 'Enter selects the highlighted item',
    props: {
      inline: true,
      defaultOpen: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'ArrowDown',
      },
      {
        do: 'press',
        key: 'Enter',
      },
    ],
    expect: [
      {
        event: 'onSelect',
        calls: 1,
      },
    ],
  },
  {
    name: 'click selects',
    props: {
      inline: true,
      defaultOpen: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'item',
      },
    ],
    expect: [
      {
        event: 'onSelect',
        calls: 1,
      },
    ],
  },
  {
    name: 'Escape closes',
    props: {
      inline: true,
      defaultOpen: true,
    },
    steps: [
      {
        do: 'focus',
        slot: 'root',
      },
      {
        do: 'press',
        key: 'Escape',
      },
    ],
    expect: [
      {
        event: 'onOpenChange',
        args: [
          false,
        ],
      },
    ],
  },
] satisfies Scenario[];
