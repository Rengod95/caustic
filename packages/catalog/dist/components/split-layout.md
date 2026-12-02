# SplitLayout

> Arrange two related regions side by side with equal or asymmetric tracks, responsive stacking and an optional sticky column.

- Import: `import { SplitLayout, SplitLayoutPrimary, SplitLayoutSecondary } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add split-layout`
- Id: `split-layout`, category structure
- Roles: `layout.structure`
- Placement: page, stage, form
- Also known as: two column, grid, split, aside, sticky rail, master detail

## When to use

- Use SplitLayoutPrimary and SplitLayoutSecondary so sticky offsets track the shell header automatically.
- Choose rail-main for settings or section navigation beside content, and main-toc for documentation reading.
- Keep stackBelow at md for most pages; use sm for compact pairs and none for narrow split comparisons.
- Often placed with [card](card.md), [section-header](section-header.md), [nav-list](nav-list.md), [settings-list](settings-list.md).

## When not to use

- Use [resizable-split](resizable-split.md) instead when the divider needs interactive pointer/keyboard drag resizing or persistence.
- Use [switcher](switcher.md) instead when side-by-side layout depends on parent container width rather than viewport breakpoints.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `ratio`: equal*, main-aside, aside-main, rail-main, main-toc. Two-column track template paired with stackBelow.
- `stackBelow`: sm, md*, lg, none. Responsive breakpoint at which the two columns sit side by side.
- `sticky`: none*, start, end. Which slot sticks below the shell header while the page scrolls.
- `gap`: md, lg, xl*. Spacing between the two columns: md 12px, lg 16px, xl 24px.
- `align`: start*, stretch, center. Vertical alignment of the columns inside the grid row.

## Props of `SplitLayout`

- `children`: `ReactNode`. SplitLayoutPrimary and SplitLayoutSecondary slots.

## Parts

- `SplitLayoutPrimary` (inside `SplitLayout`). First (start) column of a SplitLayout. Sticks below the shell header when parent sticky is "start".
- `SplitLayoutSecondary` (inside `SplitLayout`). Second (end) column of a SplitLayout. Sticks below the shell header when parent sticky is "end".

## Accessibility

- SplitLayout is a visual grid container and adds no landmarks; place nav, main or aside elements inside its slots as the page outline requires.
- Visual order matches DOM order so keyboard focus flows cleanly when columns stack.

## Example

Ratios:

```tsx
<div className="grid w-full gap-24">
  <SplitLayout ratio="equal" stackBelow="sm">
    <SplitLayoutPrimary>
      <Card size="sm">
        <CardTitle>Equal start</CardTitle>
      </Card>
    </SplitLayoutPrimary>
    <SplitLayoutSecondary>
      <Card size="sm">
        <CardTitle>Equal end</CardTitle>
      </Card>
    </SplitLayoutSecondary>
  </SplitLayout>
  <SplitLayout ratio="rail-main" stackBelow="sm" sticky="start">
    <SplitLayoutPrimary>
      <Card size="sm">
        <CardTitle>Navigation rail</CardTitle>
      </Card>
    </SplitLayoutPrimary>
    <SplitLayoutSecondary>
      <Card size="sm">
        <CardTitle>Main content</CardTitle>
      </Card>
    </SplitLayoutSecondary>
  </SplitLayout>
  <SplitLayout ratio="main-toc" stackBelow="sm" sticky="end">
    <SplitLayoutPrimary>
      <Card size="sm">
        <CardTitle>Article body</CardTitle>
      </Card>
    </SplitLayoutPrimary>
    <SplitLayoutSecondary>
      <Card size="sm">
        <CardTitle>On this page</CardTitle>
      </Card>
    </SplitLayoutSecondary>
  </SplitLayout>
</div>
```

## What to check

- Place each part inside its parent: `SplitLayoutPrimary` in `SplitLayout`, `SplitLayoutSecondary` in `SplitLayout`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
