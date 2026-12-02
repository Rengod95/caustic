# AutoGrid

> Arrange homogeneous cards or tiles in an intrinsic responsive grid driven by a minimum item width without viewport breakpoints.

- Import: `import { AutoGrid } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add auto-grid`
- Id: `auto-grid`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: page, stage, card
- Also known as: auto fill, auto fit, card grid, responsive grid, gallery, tiles

## When to use

- Use mode="fill" (default) for catalogs and galleries so sparse final rows keep the same card width as full rows.
- Use mode="fit" for short summary strips where two or three items should expand evenly across the full row.
- Choose minItemWidth from xs (200px) to lg (360px) so cards wrap based on container space rather than screen size.
- Often placed with [card](card.md), [well-card](well-card.md), [page-container](page-container.md), [section-header](section-header.md).

## When not to use

- Use [bento-grid](bento-grid.md) instead when cells span multiple columns or rows in an asymmetric dashboard tray.
- Use [scroll-rail](scroll-rail.md) instead when items should stay on one horizontal row with snapping rather than wrapping vertically.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `minItemWidth`: xs, sm, md*, lg. Token-backed minimum track width controlling intrinsic column wrapping.
- `mode`: fill*, fit. Switches between auto-fill and auto-fit CSS Grid track repetition.
- `gap`: sm, md, lg*, xl. Space between grid columns and rows.
- `align`: stretch*, start. Cross-axis item alignment inside each row.

## Props of `AutoGrid`

- `children`: `ReactNode`. Grid items such as Card, WellCard or tile blocks.

## Accessibility

- Renders a neutral CSS grid container; visual order matches DOM order across every wrapped row.
- Use list or landmark markup inside or around the grid when items form a semantic collection.

## Examples

Modes:

```tsx
const ITEMS = [
  { title: 'API gateway', summary: 'Route requests with rate limits and header normalization.' },
  { title: 'Job queue', summary: 'Schedule retries and backoff policies for background workers.' },
  { title: 'Audit trail', summary: 'Inspect immutable event logs across workspace members.' },
  { title: 'Webhook sink', summary: 'Verify payloads and inspect recent delivery latencies.' },
];

<div className="grid w-full gap-24">
  <AutoGrid minItemWidth="xs" mode="fill" gap="md">
    {ITEMS.slice(0, 2).map((item) => (
      <Card key={item.title} size="sm">
        <CardHeader>
          <CardHeading>
            <CardTitle>{item.title}</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardBody>
          <p className="text-small text-text-secondary">
            Auto-fill keeps track width steady.
          </p>
        </CardBody>
      </Card>
    ))}
  </AutoGrid>
  <AutoGrid minItemWidth="xs" mode="fit" gap="md">
    {ITEMS.slice(0, 2).map((item) => (
      <Card key={item.title} size="sm">
        <CardHeader>
          <CardHeading>
            <CardTitle>{item.title}</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardBody>
          <p className="text-small text-text-secondary">
            Auto-fit expands sparse rows across the container.
          </p>
        </CardBody>
      </Card>
    ))}
  </AutoGrid>
</div>
```

Widths:

```tsx
const ITEMS = [
  { title: 'API gateway', summary: 'Route requests with rate limits and header normalization.' },
  { title: 'Job queue', summary: 'Schedule retries and backoff policies for background workers.' },
  { title: 'Audit trail', summary: 'Inspect immutable event logs across workspace members.' },
  { title: 'Webhook sink', summary: 'Verify payloads and inspect recent delivery latencies.' },
];

<AutoGrid minItemWidth="lg" gap="xl" align="start">
  {ITEMS.slice(0, 3).map((item) => (
    <Card key={item.title} size="sm">
      <CardHeader>
        <CardHeading>
          <CardTitle>{item.title}</CardTitle>
          <CardDescription>{item.summary}</CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  ))}
</AutoGrid>
```

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
