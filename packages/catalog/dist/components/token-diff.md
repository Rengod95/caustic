# TokenDiff

> A compact before and after list of token changes: the name, the old value and the new value.

- Import: `import { TokenDiff } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add token-diff`
- Id: `token-diff`, category data
- Roles: `display.change`, `display.token`, also fits `display.code`, `agent.request`
- Placement: overlay, transcript, card, inspector
- Also known as: diff, changes, before after, change list, changeset, review

## When to use

- It fits inside a review dialog or an agent request to show what will change.
- Often placed with [dialog](dialog.md), [agent-request](agent-request.md), [change-detail](change-detail.md), [alias-chain](alias-chain.md).

## When not to use

- Use [code-diff](code-diff.md) instead when the change is to code rather than token values.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: soft*, solid, outline, ghost. Look of the old and new values: soft = diff.remove / diff.add fills and texts (the default); solid = danger.solid / success.solid with their on colours; outline = the diff texts in a 1px danger.border / success.border edge; ghost = the diff texts alone.
- `radius`: none, xs*, sm, md, lg, xl, full. Corner of the value pills; xs is the built-in radius.
- `size`: xs, sm, md*, lg.

## Props of `TokenDiff`

- `rows`: `TokenDiffRow[]`, required. { name: string; from: string; to: string }[].

## Pointer and motion

- read-only

## Accessibility

- The change is stated in the row aria-label ("changed from 12 to 20"); del and ins carry the removed / added semantics, so the colors are not the only signal.
- text.tertiary is used for the decorative arrow (not the disabled colour: nothing here is disabled).

## Example

Long:

```tsx
export const specimenRows: TokenDiffRow[] = [
  { name: 'radius.card', from: '12', to: '20' },
  { name: 'space.card.pad', from: '24', to: '32' },
  { name: 'radius.control', from: '8', to: '10' },
];

<div className="w-480">
  <TokenDiff
    rows={[
      ...specimenRows,
      { name: 'radius.field', from: '6', to: '8' },
      { name: 'space.stack.md', from: '12', to: '16' },
      { name: 'size.control-lg', from: '32', to: '36' },
      { name: 'color.accent.solid', from: 'blue.9', to: 'indigo.9' },
    ]}
  />
</div>
```

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
