# Cover

> Center one focal element vertically inside a full-height or fixed-height container while optionally pinning top and bottom bands to the edges.

- Import: `import { Cover, CoverTop, CoverCenter, CoverBottom } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add cover`
- Id: `cover`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: page, stage, overlay
- Also known as: vertical center, hero, full height, splash, centered layout, empty stage

## When to use

- Use minHeight="viewport" for standalone sign-in, onboarding or hero pages that occupy the entire viewport.
- Use minHeight="contained" (default) inside a bounded parent such as a modal, card or pane so Cover fills its parent height cleanly.
- Place the focal content inside CoverCenter so automatic vertical margins keep it centered even when CoverTop or CoverBottom are omitted.
- Often placed with [card](card.md), [empty-state](empty-state.md), [button](button.md), [page-container](page-container.md).

## When not to use

- Use [page-container](page-container.md) instead when content flows naturally from top to bottom with a horizontal max-width constraint.
- Use [split-layout](split-layout.md) instead when the screen pairs two side-by-side columns rather than centering one focal block.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `minHeight`: viewport, contained*, dialog. Sets the minimum block size of the centering container.
- `padding`: none, md, lg*, xl. Outer inset around all Cover slots.
- `gap`: md, lg*, xl. Minimum vertical breathing space between pinned and centered slots.
- `surface`: bg*, sunken, surface. Opaque background surface fill with matching focus offset.

## Props of `Cover`

- `children`: `ReactNode`. CoverCenter with optional CoverTop and CoverBottom slots.

## Parts

- `CoverTop` (inside `Cover`). Optional top header or brand slot pinned to the start edge of Cover.
- `CoverCenter` (inside `Cover`). Primary focal content vertically centered within Cover via automatic vertical margins.
- `CoverBottom` (inside `Cover`). Optional footer or legal slot pinned to the end edge of Cover.

## Accessibility

- Cover renders neutral layout containers; place header, main and footer landmarks inside CoverTop, CoverCenter and CoverBottom as the page outline requires.
- Visual top-to-bottom order matches DOM order across every height preset.

## Examples

DialogHeight:

```tsx
<Cover
  minHeight="dialog"
  padding="xl"
  gap="xl"
  surface="sunken"
  className="rounded-lg border border-border-subtle"
>
  <CoverCenter>
    <div className="mx-auto flex max-w-measure-narrow flex-col items-center gap-16 text-center">
      <h2 className="text-title font-normal text-balance text-text">
        All environments healthy
      </h2>
      <p className="text-body text-pretty text-text-secondary">
        No active incidents reported across production or staging clusters.
      </p>
      <Button variant="soft" size="sm">
        View history
      </Button>
    </div>
  </CoverCenter>
</Cover>
```

SurfaceFrame:

```tsx
<div className="h-[320px] w-full overflow-hidden rounded-lg border border-border-subtle">
  <Cover minHeight="contained" padding="md" gap="md" surface="surface">
    <CoverTop>
      <span className="text-caption uppercase tracking-kicker text-text-tertiary">
        Preview stage
      </span>
    </CoverTop>
    <CoverCenter>
      <div className="mx-auto max-w-measure-narrow text-center">
        <p className="text-title-sm font-medium text-balance text-text">
          Optically centered empty canvas
        </p>
      </div>
    </CoverCenter>
    <CoverBottom>
      <span className="text-caption text-text-tertiary">Ready for input</span>
    </CoverBottom>
  </Cover>
</div>
```

## What to check

- Place each part inside its parent: `CoverTop` in `Cover`, `CoverCenter` in `Cover`, `CoverBottom` in `Cover`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
