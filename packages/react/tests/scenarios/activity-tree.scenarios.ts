import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'a collapsible step folds its calls',
    props: {
      nodes: [
        {
          id: 's',
          kind: 'step',
          status: 'done',
          label: 'Read tokens',
          collapsible: true,
        },
        {
          id: 'c',
          kind: 'call',
          label: 'read_tokens · lagoon',
        },
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'toggle',
      },
    ],
    expect: [
      {
        slot: 'toggle',
        attr: {
          'aria-expanded': 'false',
        },
      },
      {
        hidden: 'call',
      },
    ],
  },
  {
    name: 'defaultOpen false starts folded',
    props: {
      nodes: [
        {
          id: 's',
          kind: 'step',
          status: 'done',
          label: 'Read tokens',
          collapsible: true,
          defaultOpen: false,
        },
        {
          id: 'c',
          kind: 'call',
          label: 'read_tokens · lagoon',
        },
      ],
    },
    steps: [
      {
        do: 'click',
        slot: 'toggle',
      },
    ],
    expect: [
      {
        slot: 'toggle',
        attr: {
          'aria-expanded': 'true',
        },
      },
      {
        visible: 'call',
      },
    ],
  },
] satisfies Scenario[];
