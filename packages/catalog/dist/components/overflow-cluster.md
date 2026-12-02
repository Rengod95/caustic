# OverflowCluster

> Display a single horizontal row of badges, chips or inline items and collapse overflow into an interactive +N popover.

- Import: `import { OverflowCluster } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add overflow-cluster`
- Id: `overflow-cluster`, category structure
- Roles: `layout.structure`, also fits `collection.list`
- Placement: card, toolbar, page, stage
- Also known as: overflow, cluster, truncate, tags, chips, more, collapse

## When to use

- Pass stable ReactNode arrays via items so ResizeObserver recalculates cleanly only when width or content changes.
- Keep popoverLabel descriptive (such as Remaining tags) so keyboard and screen-reader users know what the +N trigger opens.
- All items render initially during server rendering and collapse accurately once measured on the client.
- Often placed with [badge](badge.md), [chip](chip.md), [avatar](avatar.md), [button](button.md), [popover](popover.md).

## When not to use

- Use [tag-input](tag-input.md) instead when users add or remove tags directly inside an editable field rather than viewing a read-only strip.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `gap`: xs, sm*, md. Controls horizontal spacing between visible items and inside the overflow Popover.

## Props of `OverflowCluster`

- `items`: `readonly ReactNode[]`, required. Ordered array of inline elements to display in a single row before collapsing.
- `overflowLabel`: `(count: number) => string`. Formatter for the overflow trigger text. Defaults to +{count}.
- `popoverLabel`: `string`, default `More items`. Heading shown inside the overflow Popover and announced on the trigger. Defaults to More items.

## Keyboard

- `Enter / Space`: Opens or closes the overflow Popover when focus is on the +N trigger.
- `Escape`: Closes the open overflow Popover and returns focus to the +N trigger.

## Pointer and motion

- Clicking the +N trigger toggles the Popover containing all hidden items.

## Accessibility

- The hidden measurement track uses aria-hidden and inert so screen readers and keyboard focus never see duplicate nodes.
- The +N trigger includes both the visible count text and popoverLabel in its accessible name.

## Example

ConstrainedWidths:

```tsx
const TAGS = [
  'Design tokens',
  'Accessibility',
  'Typography',
  'Layout',
  'Motion',
  'Dark theme',
  'Keyboard',
  'Localization',
].map((label) => (
  <Badge key={label} variant="soft">
    {label}
  </Badge>
));

<div className="flex w-full flex-col gap-16">
  <div className="w-full max-w-popover-sm rounded-md border border-border-subtle bg-surface p-12">
    <OverflowCluster items={TAGS} gap="xs" popoverLabel="Remaining labels" />
  </div>
  <div className="w-full max-w-dialog-md rounded-md border border-border-subtle bg-surface p-12">
    <OverflowCluster
      items={TAGS}
      gap="sm"
      overflowLabel={(count) => `+${count} more`}
      popoverLabel="Additional tags"
    />
  </div>
</div>
```

## Related

Built from [button](button.md), [popover](popover.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
