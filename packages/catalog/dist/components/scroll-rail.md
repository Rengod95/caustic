# ScrollRail

> Present a horizontal row of cards or tiles with CSS scroll-snap, automatic overflow fade masks and optional Previous and Next controls.

- Import: `import { ScrollRail, ScrollRailItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add scroll-rail`
- Id: `scroll-rail`, category structure
- Roles: `layout.structure`, `layout.container`
- Placement: page, stage, card
- Also known as: carousel, horizontal scroll, snap rail, card strip, shelf, scroller

## When to use

- Wrap each child in ScrollRailItem with a token itemWidth (sm, md or lg) so cards hold consistent proportions across viewports.
- Enable controls on desktop-oriented shelves so mouse users without horizontal trackpads can page through items cleanly.
- Keep fadeEdges enabled on solid surfaces so partially clipped cards signal scrollable continuation.
- Often placed with [card](card.md), [well-card](well-card.md), [section-header](section-header.md), [icon-button](icon-button.md).

## When not to use

- Use [auto-grid](auto-grid.md) instead when all items should wrap into multi-row columns visible at once rather than scrolling horizontally.
- Use [scroll-area](scroll-area.md) instead when vertical or two-axis scrolling with a themed visible scrollbar is needed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `fadeEdges`: true*, false. Enables gradient mask fades driven by data-can-scroll-start and data-can-scroll-end.
- `snap`: start*, center, none. Scroll-snap alignment applied to the track and inherited by ScrollRailItem.
- `gap`: sm, md, lg*, xl. Spacing between items along the horizontal rail.

On `ScrollRailItem`:
- `itemWidth`: auto*, sm, md, lg. ScrollRailItem width preset mapped to shell width tokens.

## Props of `ScrollRail`

- `children`: `ReactNode`. ScrollRailItem entries.
- `controls`: `boolean`, default `false`. Render floating Previous and Next IconButton controls while the rail overflows. Default false.
- `label`: `string`. Accessible region name applied to the scrolling track while it overflows.
- `nextLabel`: `string`, default `Scroll forward`. Accessible label for the Next button. Defaults to "Scroll forward".
- `previousLabel`: `string`, default `Scroll backward`. Accessible label for the Previous button. Defaults to "Scroll backward".

## Parts

- `ScrollRailItem` (inside `ScrollRail`). Item container inside ScrollRail that inherits scroll-snap alignment and locks shrink behavior. Props: `itemWidth`.

## Keyboard

- `ArrowLeft / ArrowRight`: scroll horizontally along the track when the track is focused
- `Home`: jump to the start of the rail
- `End`: jump to the end of the rail
- `Enter / Space`: activate the focused Previous or Next control button

## Pointer and motion

- touch swipe, trackpad gesture and horizontal wheel scroll natively with CSS scroll-snap
- clicking Previous or Next scrolls smoothly by 80% of the visible track width (instant under reduced motion)

## Accessibility

- When content overflows, the scrolling track takes tabIndex 0 so keyboard users can reach and scroll it.
- Supply label to expose role="region" and aria-label on the overflowing track when the rail is a primary browsing shelf.
- Previous and Next buttons disable cleanly at the scroll boundaries without removing focusable controls unexpectedly.

## Examples

Centered:

```tsx
const RELEASES = [
  { name: 'Edge runtime', summary: 'Sub-millisecond cold starts across 32 regional nodes.' },
  { name: 'Vector index', summary: 'Hybrid keyword and semantic retrieval with instant sync.' },
  { name: 'Workflow runner', summary: 'Durable state machines with replayable execution logs.' },
  { name: 'Policy engine', summary: 'Evaluate fine-grained access rules before each request.' },
  { name: 'Secret vault', summary: 'Automatic key rotation with scoped environment bindings.' },
];

<ScrollRail snap="center" gap="xl" fadeEdges controls label="Centered templates">
  {RELEASES.map((item) => (
    <ScrollRailItem key={item.name} itemWidth="md">
      <Card size="sm">
        <CardHeader>
          <CardHeading>
            <CardTitle>{item.name}</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardBody>
          <p className="text-small text-text-secondary">{item.summary}</p>
        </CardBody>
      </Card>
    </ScrollRailItem>
  ))}
</ScrollRail>
```

Plain:

```tsx
const RELEASES = [
  { name: 'Edge runtime', summary: 'Sub-millisecond cold starts across 32 regional nodes.' },
  { name: 'Vector index', summary: 'Hybrid keyword and semantic retrieval with instant sync.' },
  { name: 'Workflow runner', summary: 'Durable state machines with replayable execution logs.' },
  { name: 'Policy engine', summary: 'Evaluate fine-grained access rules before each request.' },
  { name: 'Secret vault', summary: 'Automatic key rotation with scoped environment bindings.' },
];

<ScrollRail snap="none" gap="md" fadeEdges={false} label="Compact strip">
  {RELEASES.map((item) => (
    <ScrollRailItem key={item.name} itemWidth="auto">
      <Card size="sm">
        <CardTitle>{item.name}</CardTitle>
      </Card>
    </ScrollRailItem>
  ))}
</ScrollRail>
```

## Related

Built from [icon-button](icon-button.md).

## What to check

- Place each part inside its parent: `ScrollRailItem` in `ScrollRail`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
