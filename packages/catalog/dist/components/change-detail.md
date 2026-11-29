# ChangeDetail

> List the changes in one revision: modified, added or deleted, on which layer or property, with the old and new values.

- Import: `import { ChangeDetail, ChangeDetailItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add change-detail`
- Id: `change-detail`, category inspector
- Roles: `display.change`, also fits `agent.plan`, `collection.list`
- Placement: end, card, transcript, page
- Also known as: changelog, revision diff, version history, audit log, before after, what changed

## When to use

- Values read as machine text; colour values can carry a small swatch so a change is seen at a glance.
- Often placed with [timeline](timeline.md), [activity-tree](activity-tree.md), [token-diff](token-diff.md).

## When not to use

- Use [token-diff](token-diff.md) instead when the change is a flat before and after list of token values.
- Use [code-diff](code-diff.md) instead when the change is line-level code.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: soft*, solid, outline, ghost. Emphasis of the kind tags, in their kind colour: soft (default), solid, outline (border ring, no fill) or ghost (text only).
- `radius`: none*, xs, sm, md, lg, xl. Corner radius of the list; none is its own (the list has no fill, so it shows only with an elevation).
- `size`: xs, sm, md*, lg.

On `ChangeDetailItem`:
- `kind`: mod*, add, del. Kind of change: modified, added, deleted.

## Props of `ChangeDetail`

- `aria-label`: `string`. Accessible name of the list.

## Parts

- `ChangeDetailItem` (inside `ChangeDetail`). One change: a label line and a values line. Give it an aria-label that states the whole change. Props: `from`, `fromSwatch`, `kind`, `path`, `to`, `toSwatch`.

## Pointer and motion

- read-only

## Accessibility

- The kind is text ("MOD", "ADD", "DEL"), expanded in the row aria-label ("Modified", "Added", "Deleted"); the tint is redundant.
- del and ins carry the removed / added semantics, so the red and green are not the only signal.
- Swatches are decorative; a color value is always written as text next to it.

## Example

Change detail:

```tsx
const Changes = ({
  kind,
  ...props
}: Partial<ChangeDetailProps> & Pick<Partial<ChangeDetailItemProps>, 'kind'>) => (
  <ChangeDetail aria-label="Changes in this revision" {...props}>
    <ChangeDetailItem
      {...defined({ kind })}
      path="Pro › fill"
      from="2B1D14"
      fromSwatch="#2b1d14"
      to="accent/solid"
      toSwatch="var(--cs-color-surface-inverse)"
    />
    <ChangeDetailItem path="Cards › radius" from="12" to="20" />
    <ChangeDetailItem kind="add" path="Pro › Badge" to="Popular" />
    <ChangeDetailItem kind="del" path="Team › Divider" from="Rectangle 14" />
  </ChangeDetail>
);

<Changes />
```

## What to check

- Place each part inside its parent: `ChangeDetailItem` in `ChangeDetail`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
