# BentoGrid

> Arrange metric and feature cards in a responsive asymmetric grid as a nested sunken tray or standalone layout.

- Import: `import { BentoGrid, BentoItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add bento-grid`
- Id: `bento-grid`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: page, stage
- Also known as: bento, grid, tray, masonry, kpi grid, dashboard grid

## When to use

- Use variant="tray" (default) to lock a recessed 4px outer bezel and 4px seam around matte cards.
- Use variant="standalone" with gap="lg" or "xl" when cards sit directly on the page background.
- Wrap spanning cells in BentoItem so colSpan and rowSpan collapse cleanly to a single column on narrow screens.
- Often placed with [card](card.md), [well-card](well-card.md), [auto-grid](auto-grid.md), [page-container](page-container.md).

## When not to use

- Use [auto-grid](auto-grid.md) instead when all cards share uniform width without spanning cells.
- Use [card](card.md) instead when placing one standalone surface rather than a multi-tile grid arrangement.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: tray*, standalone. Switches between the sunken 4px nested tray shell and an unframed standalone grid.
- `columns`: 1, 2, 3*, 4. Responsive column count stepping from 1 column up to the configured desktop count.
- `gap`: sm, md, lg*, xl. Tile spacing applied in standalone mode.

## Props of `BentoGrid`

- `children`: `ReactNode`. BentoItem wrappers or direct tile elements such as Card.

## Accessibility

- Renders generic grid containers; preserve logical DOM reading order across BentoItem cells.
- Individual tiles keep their own headings or landmarks as needed.

## Example

Modes:

```tsx
<div className="flex w-full flex-col gap-32">
  <BentoGrid variant="tray" columns={3}>
    <BentoItem colSpan={2}>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Tray mode</CardTitle>
            <CardDescription>
              Sunken outer shell with locked 4px gap between inner matte tiles.
            </CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </BentoItem>
    <BentoItem>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Tight seam</CardTitle>
            <CardDescription>Concentric shell framing.</CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </BentoItem>
  </BentoGrid>
  <BentoGrid variant="standalone" columns={3} gap="lg">
    <BentoItem>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Standalone tile</CardTitle>
            <CardDescription>Direct grid spacing on the page canvas.</CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </BentoItem>
    <BentoItem colSpan={2}>
      <Card>
        <CardHeader>
          <CardHeading>
            <CardTitle>Wide feature tile</CardTitle>
            <CardDescription>
              Spans two columns on desktop and stacks cleanly below 720px.
            </CardDescription>
          </CardHeading>
        </CardHeader>
      </Card>
    </BentoItem>
  </BentoGrid>
</div>
```

## What to check

- Place each part inside its parent: `BentoItem` in `BentoGrid`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
