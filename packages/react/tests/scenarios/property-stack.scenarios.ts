import type { Scenario } from '../scenario-types.ts';

export default [
  {
    name: 'invalid opacity is marked',
    props: {
      invalid: {
        linear: true,
      },
    },
    steps: [],
    expect: [
      {
        slot: 'row',
        attr: {
          'data-invalid': 'true',
        },
      },
    ],
  },
  {
    name: 'add can be disabled',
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
    name: 'reserved stack is busy',
    props: {
      reserved: true,
    },
    steps: [],
    expect: [
      {
        slot: 'root',
        attr: {
          'aria-busy': 'true',
        },
      },
    ],
  },
  {
    name: 'add click',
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
  {
    name: 'styles click',
    steps: [
      {
        do: 'click',
        slot: 'styles',
      },
    ],
    expect: [
      {
        event: 'onStylesClick',
        calls: 1,
      },
    ],
  },
  {
    name: 'replace all click',
    props: {
      mixed: true,
    },
    steps: [
      {
        do: 'click',
        slot: 'replace',
      },
    ],
    expect: [
      {
        event: 'onReplaceAll',
        calls: 1,
      },
    ],
  },
  {
    name: 'reserved effect list is busy',
    props: {
      kind: 'effect',
      reserved: true,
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
    name: 'effect row click selects',
    props: {
      kind: 'effect',
    },
    steps: [
      {
        do: 'click',
        slot: 'row',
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
    name: 'edited effect is current',
    props: {
      kind: 'effect',
      selected: 'shadow',
    },
    steps: [],
    expect: [
      {
        slot: 'row',
        attr: {
          'aria-current': 'true',
        },
      },
    ],
  },
  {
    name: 'Enter on a focused effect row selects',
    props: {
      kind: 'effect',
    },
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
        event: 'onSelect',
        calls: 1,
      },
    ],
  },
] satisfies Scenario[];
