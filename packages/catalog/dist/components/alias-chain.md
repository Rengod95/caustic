# AliasChain

> Show how a design token resolves, step by step, down to the primitive it reads from.

- Import: `import { AliasChain } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add alias-chain`
- Id: `alias-chain`, category data
- Roles: `display.token`, also fits `display.data`, `display.code`
- Placement: inspector, inline, card, transcript
- Also known as: token alias, reference chain, resolution path, token reference, inheritance

## When to use

- List names from the token itself to its primitive; the last item is drawn as the resolved value.
- Often placed with [inspector-bindings](inspector-bindings.md), [color-tile](color-tile.md), [token-diff](token-diff.md).

## When not to use

- Use [breadcrumb](breadcrumb.md) instead when the path is a place to navigate rather than a token.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `gap`: auto*, none, xs, sm, md, lg, xl. Space between an arrow and its chip: auto 6, none 0, xs 4, sm 8, md 12, lg 16, xl 24.

## Props of `AliasChain`

- `aria-label`: `string`, required. Accessible name of the chain.
- `items`: `string[]`, required. Names from the starting token to the resolved one (at least one).
- `size`: `'xs' | 'sm' | 'md' | 'lg'`, default `md`. Chip height and type and the arrow size: xs 18 / sm 20 / md 24 / lg 28 high; arrow 12 / 12 / 14 / 16.

## Pointer and motion

- read-only

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- An ordered list read as "button/bg, accent/solid, lagoon/600"; the arrows are decorative and sit inside the list items, so the list holds only li children.
- The resolved name is marked with aria-current="true" in addition to its stronger edge and weight.

## Related

Built from [badge](badge.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
