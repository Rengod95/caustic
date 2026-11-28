import type { Scenario } from '../scenario-types.ts';

export default [
  {
    name: 'copy reports the text',
    props: {
      text: 'bun run fresnel connect --host 192.168.0.12',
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
          'bun run fresnel connect --host 192.168.0.12',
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
