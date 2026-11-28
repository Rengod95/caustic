import type { Scenario } from '../scenario-types.ts';

export const scenarios = [
  {
    name: 'options render a combobox',
    props: {
      options: [
        {
          value: 'a',
          label: 'color/accent/solid',
        },
        {
          value: 'b',
          label: 'color/accent/soft',
          group: 'Color',
        },
      ],
      value: 'a',
    },
    steps: [],
    expect: [
      {
        slot: 'selector',
        attr: {
          role: 'combobox',
        },
      },
    ],
  },
  {
    name: 'unbind can be disabled alone',
    props: {
      unbindDisabled: true,
    },
    steps: [],
    expect: [
      {
        slot: 'selector',
        attr: {
          'aria-disabled': null,
        },
      },
    ],
  },
  {
    name: 'readOnly row is busy',
    props: {
      readOnly: true,
    },
    steps: [],
    expect: [
      {
        slot: 'row',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'disabled add row',
    props: {
      addDisabled: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'add',
      },
    ],
    expect: [
      {
        event: 'onAdd',
        calls: 0,
      },
    ],
  },
  {
    name: 'selector opens the picker',
    steps: [
      {
        do: 'click',
        slot: 'selector',
      },
    ],
    expect: [
      {
        event: 'onPick',
        calls: 1,
      },
    ],
  },
  {
    name: 'add row reports',
    steps: [
      {
        do: 'click',
        slot: 'add',
      },
    ],
    expect: [
      {
        event: 'onAdd',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
