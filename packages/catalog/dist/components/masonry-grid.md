# MasonryGrid

> Pack variable-height cards, notes or media tiles into a responsive multi-column flow without uneven row gaps.

- Import: `import { MasonryGrid, MasonryItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add masonry-grid`
- Id: `masonry-grid`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: page, stage
- Also known as: masonry, columns, pinterest, waterfall, gallery, variable height

## When to use

- Wrap every tile in MasonryItem so cards never split across column boundaries.
- Use MasonryGrid for browsing collections where top-to-bottom column flow is natural rather than strict left-to-right chronology.
- Pair columns={2} or columns={3} with gap="lg" on standard pages, stepping to columns={4} only on wide showcases.
- Often placed with [card](card.md), [well-card](well-card.md), [aspect-frame](aspect-frame.md), [page-container](page-container.md).

## When not to use

- Use [bento-grid](bento-grid.md) instead when tiles align to an explicit row-first grid with spanning hero cells or a sunken bezel tray.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `columns`: 2, 3*, 4. Responsive column count stepping up from 1 column on narrow screens.
- `gap`: sm, md, lg*, xl. Uniform horizontal column-gap and vertical item spacing on the canonical ladder.

## Props of `MasonryGrid`

- `children`: `ReactNode`. MasonryItem wrappers around variable-height cards or media frames.

## Accessibility

- CSS multi-column layout flows items top-to-bottom within each column; keep items independent so reading order stays clear.
- Individual tiles provide their own headings or interactive labels.

## Example

TwoColumnCompact:

```tsx
<MasonryGrid columns={2} gap="md">
  <MasonryItem>
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>Short summary</CardTitle>
          <CardDescription>Compact two-column gallery layout.</CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  </MasonryItem>
  <MasonryItem>
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>Longer note</CardTitle>
          <CardDescription>
            Variable-height items flow naturally down each column without leaving uneven blank
            gaps beneath shorter neighbours.
          </CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  </MasonryItem>
  <MasonryItem>
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>Third card</CardTitle>
          <CardDescription>Packs directly beneath the shorter column.</CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  </MasonryItem>
</MasonryGrid>
```

## What to check

- Place each part inside its parent: `MasonryItem` in `MasonryGrid`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
