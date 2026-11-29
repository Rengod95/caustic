# Separator

> A thin rule that divides rows, toolbar groups or inline items, optionally with a centred label.

- Import: `import { Separator } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add separator`
- Id: `separator`, category structure
- Roles: `layout.structure`
- Placement: inline, toolbar, card, form, page
- Also known as: divider, rule, hr, hairline, line, spacer

## When to use

- Use a rule to divide, not to decorate; spacing is often enough when grouping is clear.
- A vertical rule takes its height from the row it sits in.
- Often placed with [button-group](button-group.md), [menu](menu.md), [card](card.md).

## When not to use

- Use [resize-handle](resize-handle.md) instead when people should drag the line to resize the panels on each side.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `orientation`: horizontal*, vertical. vertical stretches to the height of its flex row (align-self: stretch).
- `variant`: solid*, soft, outline. Line strength: solid = the default line (border.default); soft = lighter (border.subtle); outline = stronger (border.strong).
- `spacing`: none*, xs, sm, md, lg, xl. Space kept on both sides across the line: above and below a horizontal rule, left and right of a vertical one. none 0, xs 4, sm 8, md 12, lg 16, xl 24 px.
- `size`: xs, sm, md*, lg.

## Props of `Separator`

- `decorative`: `boolean`, default `true`. true removes the separator role (purely visual); false keeps role="separator" with aria-orientation.
- `label`: `ReactNode`. Centered label; horizontal only.

## Accessibility

- Decorative by default. Use decorative={false} only when the divider separates distinct regions that assistive tech should announce.
- A label is read as normal text; do not put actions inside.

## Examples

Spacing:

```tsx
<div className="grid w-240 max-w-full rounded-md bg-surface p-12 text-small">
  <span>Above</span>
  <Separator spacing="md" />
  <span>Between, md spacing</span>
  <Separator spacing="xl" variant="soft" />
  <span>Below, xl spacing</span>
</div>
```

Separator and spinner:

```tsx
<div className="grid gap-14">
  <Separator />
  <Separator label="or continue with" />
  <div className="flex h-control-md flex-wrap items-center gap-12">
    <span className="text-small">Draft</span>
    <Separator orientation="vertical" />
    <span className="text-small">3 frames</span>
    <Separator orientation="vertical" />
    <span className="text-small">Edited 2m ago</span>
  </div>
  <div className="flex flex-wrap items-center gap-16">
    <LoadingIndicator layout="ring" size="sm" />
    <LoadingIndicator layout="ring" />
    <LoadingIndicator layout="ring" size="lg" />
    <LoadingIndicator layout="ring" />
    <Button variant="outline" size="sm" loading>
      Saving
    </Button>
  </div>
</div>
```

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
