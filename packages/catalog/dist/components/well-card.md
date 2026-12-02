# WellCard

> The double-bezel card: a shell with a lighter title, an inner panel for one figure, chart or short list, and a footer, with the two faces in opposite colours.

- Import: `import { WellCard, WellCardHeader, WellCardPanel, WellCardFooter } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add well-card`
- Id: `well-card`, category card
- Roles: `layout.container`, also fits `display.metric`
- Placement: page, stage, end, start, card
- Also known as: well, double bezel, sunken panel, figure panel, usage panel, inset panel

## When to use

- Title and meta go in WellCardHeader, the content in one WellCardPanel, notes in WellCardFooter.
- The outer shell is a recessed bg-bg-sunken bezel framing a matte bg-surface inner panel; outline makes the shell transparent. Use flush on the panel for rows.
- Often placed with [card](card.md), [badge](badge.md), [icon-button](icon-button.md), [progress](progress.md).

## When not to use

- Use [card](card.md) instead when the content is general and needs no sunken panel.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: surface*, outline. Shell appearance: surface (default) is a recessed bg-bg-sunken double-bezel shell with border-border-subtle framing a matte bg-surface panel; outline is a transparent shell with border-border-subtle framing the matte panel.
- `radius`: none, xs, sm, md, lg*, xl. Shell corner radius by radius token (lg default). The panel radius follows concentrically (shell radius less the bezel, never below 0).
- `shadow`: none*, sm, md, lg. Shell elevation.
- `size`: xs, sm, md*, lg.

## Props of `WellCard`

- `children`: `ReactNode`. WellCardHeader, WellCardPanel and WellCardFooter.

## Parts

- `WellCardHeader` (inside `WellCard`). Shell header: the CardTitle (lighter, flexible), optionally a CardMeta, CardTrailing or a Badge at the end.
- `WellCardPanel` (inside `WellCard`). The inner panel holding the content (a body grid). Its padding steps with the size and is the same on every side. Props: `flush`.
- `WellCardFooter` (inside `WellCard`). Shell footer: CardMeta lines and a CardSpacer, on the shell under the panel.

## Pointer and motion

- WellCard is static: it takes no pointer action

## Accessibility

- WellCard is a static container, not a landmark. Give its CardTitle as="h3" only when it should appear in the outline.
- Do not put an onClick on WellCard; the panel may hold its own controls (a row button, a link).

## Examples

Well card variants:

```tsx
const gridTwo =
  'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*320)),1fr))] items-start gap-14';

const bars = [30, 45, 38, 62, 54, 70, 88, 20];

function Usage(props: WellCardProps) {
  return (
    <WellCard {...props}>
      <WellCardHeader>
        <CardTitle>Usage this month</CardTitle>
        <CardMeta>Oct 2026</CardMeta>
      </WellCardHeader>
      <WellCardPanel>
        <div className="grid gap-4">
          <span className="font-ui text-stat tabular-nums text-text">
            3,912{' '}
            <small className="text-body font-medium leading-[inherit] tracking-normal text-text-tertiary">
              rounds
            </small>
          </span>
        </div>
        <div className="flex h-44 items-end gap-4" aria-hidden>
          {bars.map((h, i) => (
            <i
              key={h}
              style={cssVars({ '--h': `${h}%` })}
              className={
                i === 6
                  ? 'h-(--h) flex-1 rounded-t-xs rounded-b-[2px] bg-category-blue'
                  : 'h-(--h) flex-1 rounded-t-xs rounded-b-[2px] bg-fill-pressed'
              }
            />
          ))}
        </div>
      </WellCardPanel>
      <WellCardFooter>
        <CardMeta>
          <Info />
          Resets Nov 1
        </CardMeta>
        <CardSpacer />
        <CardMeta href="#" className="text-text underline">
          Details
        </CardMeta>
      </WellCardFooter>
    </WellCard>
  );
}

<div className={gridTwo}>
  <Usage variant="surface" />
  <Usage variant="outline" />
</div>
```

Well card sizes:

```tsx
const gridTwo =
  'grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,calc(var(--spacing)*320)),1fr))] items-start gap-14';

const bars = [30, 45, 38, 62, 54, 70, 88, 20];

function Usage(props: WellCardProps) {
  return (
    <WellCard {...props}>
      <WellCardHeader>
        <CardTitle>Usage this month</CardTitle>
        <CardMeta>Oct 2026</CardMeta>
      </WellCardHeader>
      <WellCardPanel>
        <div className="grid gap-4">
          <span className="font-ui text-stat tabular-nums text-text">
            3,912{' '}
            <small className="text-body font-medium leading-[inherit] tracking-normal text-text-tertiary">
              rounds
            </small>
          </span>
        </div>
        <div className="flex h-44 items-end gap-4" aria-hidden>
          {bars.map((h, i) => (
            <i
              key={h}
              style={cssVars({ '--h': `${h}%` })}
              className={
                i === 6
                  ? 'h-(--h) flex-1 rounded-t-xs rounded-b-[2px] bg-category-blue'
                  : 'h-(--h) flex-1 rounded-t-xs rounded-b-[2px] bg-fill-pressed'
              }
            />
          ))}
        </div>
      </WellCardPanel>
      <WellCardFooter>
        <CardMeta>
          <Info />
          Resets Nov 1
        </CardMeta>
        <CardSpacer />
        <CardMeta href="#" className="text-text underline">
          Details
        </CardMeta>
      </WellCardFooter>
    </WellCard>
  );
}

<div className={gridTwo}>
  <Usage size="xs" />
  <Usage size="sm" />
  <Usage size="md" />
  <Usage size="lg" />
</div>
```

More examples: Well card. Read them with `npx @caustic-ui/cli show well-card --depth full`.

## What to check

- Place each part inside its parent: `WellCardHeader` in `WellCard`, `WellCardPanel` in `WellCard`, `WellCardFooter` in `WellCard`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
