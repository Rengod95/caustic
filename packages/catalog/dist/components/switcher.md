# Switcher

> Flip a group of sibling items directly between a vertical stack and a horizontal row based on its own container width.

- Import: `import { Switcher } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add switcher`
- Id: `switcher`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: card, page, stage, form, inspector
- Also known as: container query, responsive, row, stack, horizontal, vertical, flex

## When to use

- Use Switcher inside reusable panels, sidebars or cards where available width depends on the enclosing container rather than the window.
- Keep equalWidth enabled for balanced peer cards or summary metrics, and disable it when items keep intrinsic widths such as a label beside an action.
- Choose threshold="xs" or "sm" for compact pairs inside drawers and "md" or "lg" for three-item groups.
- Often placed with [card](card.md), [well-card](well-card.md), [field](field.md), [button](button.md), [aspect-frame](aspect-frame.md).

## When not to use

- Use [split-layout](split-layout.md) instead when arranging two asymmetric page columns with sticky behaviour keyed to viewport breakpoints.
- Use [bento-grid](bento-grid.md) instead when building a multi-row asymmetric card grid with explicit column or row spans.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `threshold`: xs, sm, md*, lg. Container-query inline-size threshold switching flex direction from column to row.
- `gap`: sm, md, lg*, xl. Gap between children on the canonical spacing ladder.
- `align`: stretch*, start, center. Cross-axis alignment applied to sibling items.
- `equalWidth`: true*, false. Toggles equal flex sharing across direct children.

## Props of `Switcher`

- `children`: `ReactNode`. Direct sibling elements that switch together between vertical and horizontal layout.

## Accessibility

- Preserves DOM order in both stacked and horizontal orientations so keyboard focus remains predictable.
- Adds no ARIA landmarks; place headings or regions inside child items as needed.

## Example

ContainerAware:

```tsx
<div className="flex w-full flex-col gap-24">
  <div className="w-full max-w-dialog-lg rounded-lg border border-border-subtle bg-bg-sunken p-12">
    <Switcher threshold="sm" gap="md">
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Wide container</CardTitle>
            <CardDescription>
              Container exceeds 480px so items align in a row.
            </CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Companion pane</CardTitle>
            <CardDescription>Shares width equally with its sibling.</CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </Switcher>
  </div>
  <div className="w-full max-w-popover-md rounded-lg border border-border-subtle bg-bg-sunken p-12">
    <Switcher threshold="sm" gap="md">
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Narrow container</CardTitle>
            <CardDescription>Same Switcher stacks automatically below 480px.</CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Stacked pane</CardTitle>
            <CardDescription>No viewport media query required.</CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </Switcher>
  </div>
</div>
```

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
