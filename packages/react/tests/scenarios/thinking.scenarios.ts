import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'head toggles',
    props: {
      defaultOpen: false,
      status: 'done',
      children: 'First thought',
    },
    steps: [
      {
        do: 'click',
        slot: 'head',
      },
    ],
    expect: [
      {
        event: 'onOpenChange',
        args: [
          true,
        ],
      },
    ],
  },
] satisfies Scenario[];
