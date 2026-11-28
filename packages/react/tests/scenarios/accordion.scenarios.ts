import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'click opens an item',
    props: {
      type: 'single',
      collapsible: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'trigger',
      },
    ],
    expect: [
      {
        event: 'onValueChange',
        args: [
          'agent',
        ],
      },
      {
        slot: 'trigger',
        attr: {
          'aria-expanded': 'true',
        },
      },
    ],
  },
  {
    name: 'Enter toggles an open item closed',
    props: {
      type: 'single',
      collapsible: true,
      defaultValue: 'agent',
    },
    steps: [
      {
        do: 'focus',
        slot: 'trigger',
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
          '',
        ],
      },
      {
        slot: 'trigger',
        attr: {
          'aria-expanded': 'false',
        },
      },
    ],
  },
  {
    name: 'disabled ignores clicks',
    props: {
      disabled: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'trigger',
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
