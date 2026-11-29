# LoadingIndicator

> Show that work is running when the amount is unknown: a bar with a sliding fill, or a small ring.

- Import: `import { LoadingIndicator } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add loading-indicator`
- Id: `loading-indicator`, category data
- Roles: `feedback.progress`
- Placement: inline, toolbar, card, page, transcript
- Also known as: spinner, loader, loading bar, busy indicator, activity indicator, indeterminate

## When to use

- The ring fits inline, in toolbars or while a region loads; the bar fits long tasks with no known length.
- Inside a control, mark it decorative and let the control carry aria-busy.
- Often placed with [button](button.md), [file-upload](file-upload.md), [alert](alert.md), [skeleton](skeleton.md).

## When not to use

- Use [progress](progress.md) instead when you know how far the work has gone.
- Use [skeleton](skeleton.md) instead when a region is loading and its layout is already known.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `layout`: bar*, ring. bar = horizontal track with a sliding fill; ring = compact dotted orb for inline and control use.
- `tone`: neutral*, success, warning, danger, info. Colour of the fill (bar) or the orb (ring). neutral is the ink: surface-inverse on a bar, the ink orb on a ring; each status tone takes its status solid.
- `size`: xs, sm, md*, lg.

## Props of `LoadingIndicator`

- `decorative`: `boolean`, default `false`. aria-hidden with no role; use inside a control that already says it is busy (e.g. a loading Button).
- `label`: `string`, default `Loading`. Accessible name (aria-label).

## Accessibility

- Named "Loading" unless label says otherwise; announce completion elsewhere.
- Reduced motion holds the ring orb at a still frame.

## Example

Loading indicator ring:

```tsx
<div className="flex flex-wrap items-center gap-16">
  <LoadingIndicator layout="ring" size="xs" />
  <LoadingIndicator layout="ring" size="sm" />
  <LoadingIndicator layout="ring" />
  <LoadingIndicator layout="ring" size="lg" />
  <LoadingIndicator layout="ring" tone="info" />
  <LoadingIndicator layout="ring" tone="danger" />
</div>
```

## Related

Used by [file-upload](file-upload.md).

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
