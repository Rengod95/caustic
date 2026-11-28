import type { Scenario } from '../scenario-types.ts';

export default [
  {
    name: 'visibility click hides',
    props: {
      hidden: false,
    },
    steps: [
      {
        do: 'click',
        slot: 'visibility',
      },
    ],
    expect: [
      {
        event: 'onHiddenChange',
        args: [
          true,
        ],
      },
    ],
  },
  {
    name: 'remove click',
    steps: [
      {
        do: 'click',
        slot: 'remove',
      },
    ],
    expect: [
      {
        event: 'onRemove',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
