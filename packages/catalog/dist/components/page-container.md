# PageContainer

> Center a page canvas with semantic max-width bounds, responsive gutters and vertical band spacing.

- Import: `import { PageContainer } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add page-container`
- Id: `page-container`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: page, stage
- Also known as: container, wrapper, max-width, gutter, page canvas, shell

## When to use

- Use narrow for settings and prose, md or lg for product dashboards, and xl for wide showcases.
- Let density control vertical gaps between top-level bands instead of adding outer margins on children.
- Render as="main" once per document when the container owns the primary page landmark.
- Often placed with [section-header](section-header.md), [bento-grid](bento-grid.md), [split-layout](split-layout.md), [card](card.md).

## When not to use

- Use [cover](cover.md) instead when centering content vertically across a full viewport or dialog height.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `width`: narrow, md, lg*, xl, full. Page width ceiling mapped to the semantic page-width tokens.
- `density`: compact, product*, editorial, spacious. Vertical band cadence controlling stack gap and top/bottom padding.
- `gutters`: none, product*, editorial. Horizontal padding stepping up cleanly at wider viewports.

## Props of `PageContainer`

- `as`: `'div' | 'article' | 'main'`, default `div`. Root HTML element: div (default), article or main.
- `children`: `ReactNode`. Top-level page sections such as screen headers, grids, and split views.
- `ref`: `Ref<HTMLElement>`. Ref forwarded to the underlying div, article, or main element.

## Accessibility

- Renders a div by default; pass as="main" only when there is no enclosing main landmark.
- Use as="article" for standalone editorial or documentation entries.

## Example

Widths:

```tsx
<div className="flex w-full flex-col gap-24">
  <PageContainer width="narrow" density="compact">
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>Narrow (52rem)</CardTitle>
          <CardDescription>
            Best for focused settings, forms, and long-form reading.
          </CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  </PageContainer>
  <PageContainer width="lg" density="product">
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>Large (72rem)</CardTitle>
          <CardDescription>
            Default measure for dashboards and workspace pages.
          </CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  </PageContainer>
  <PageContainer width="xl" density="editorial" gutters="editorial">
    <Card>
      <CardHeader>
        <CardHeading>
          <CardTitle>Extra large (80rem)</CardTitle>
          <CardDescription>
            Wide showcase and marketing layouts with generous editorial gutters.
          </CardDescription>
        </CardHeading>
      </CardHeader>
    </Card>
  </PageContainer>
</div>
```

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
