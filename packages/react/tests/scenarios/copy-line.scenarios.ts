import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'copy reports the text',
    props: {
      text: 'npm run dev -- --host 192.168.0.12',
    },
    steps: [
      {
        do: 'click',
        slot: 'button',
      },
    ],
    expect: [
      {
        event: 'onCopy',
        args: [
          'npm run dev -- --host 192.168.0.12',
        ],
      },
      {
        slot: 'button',
        attr: {
          'aria-label': 'Copied',
        },
      },
    ],
  },
] satisfies Scenario[];
