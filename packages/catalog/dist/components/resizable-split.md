# ResizableSplit

> Split a workspace into two user-resizable panels with pointer dragging, keyboard arrow stepping, double-click reset and optional persistence.

- Import: `import { ResizableSplit, ResizableSplitPrimary, ResizableSplitSecondary } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add resizable-split`
- Id: `resizable-split`, category structure
- Roles: `layout.structure`, also fits `layout.container`
- Placement: stage, page, start
- Also known as: split pane, draggable divider, splitter, resizable panels, workspace split

## When to use

- Give vertical splits an explicit height on the container or parent flex region so both rows share bounded space.
- Enable collapsible when the primary panel can tuck completely away and let the secondary panel fill the full width.
- Pass storageKey only for uncontrolled splits that should remember the user ratio across reloads.
- Often placed with [card](card.md), [scroll-area](scroll-area.md), [resize-handle](resize-handle.md), [side-panel](side-panel.md).

## When not to use

- Use [split-layout](split-layout.md) instead when the two columns have fixed responsive proportions and should not be dragged by the user.
- Use [side-panel](side-panel.md) instead when a single collapsible side region needs a built-in header, shortcut and complementary landmark.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `direction`: horizontal*, vertical. Orients the split tracks and separator horizontally or vertically.
- `stackBelow`: sm, md*, none. Responsive breakpoint at which horizontal panels sit side by side.
- `gap`: none*, sm, md. Space between each panel and the resize handle.

## Props of `ResizableSplit`

- `children`: `ReactNode`. ResizableSplitPrimary and ResizableSplitSecondary slots.
- `collapsible`: `boolean`, default `false`. Allow collapsing the primary panel to 0 when dragged or stepped below minRatio.
- `defaultRatio`: `number`, default `0.4`. Initial uncontrolled primary panel ratio (0 to 1, default 0.4) and the double-click reset target.
- `handleLabel`: `string`, default `Resize panels`. Accessible label for the separator handle. Defaults to "Resize panels".
- `maxRatio`: `number`, default `0.8`. Highest allowed primary panel ratio (default 0.8).
- `minRatio`: `number`, default `0.2`. Lowest allowed primary panel ratio (default 0.2).
- `ratio`: `number`. Controlled primary panel ratio between 0 and 1.
- `storageKey`: `string`. Optional localStorage key used on the client to persist and restore the uncontrolled split ratio.

## Events

- `onRatioChange(number)`: Fires with the clamped ratio (0 to 1) whenever the user resizes or resets the split.

## Parts

- `ResizableSplitPrimary` (inside `ResizableSplit`). Primary (start or top) panel of a ResizableSplit. Receives the controlled split ratio and becomes inert when collapsed.
- `ResizableSplitSecondary` (inside `ResizableSplit`). Secondary (end or bottom) panel of a ResizableSplit. Expands to fill the remaining track.

## Keyboard

- `ArrowRight / ArrowDown`: increase primary panel ratio by 2% (horizontal / vertical)
- `ArrowLeft / ArrowUp`: decrease primary panel ratio by 2% (horizontal / vertical)
- `Shift+Arrow`: adjust primary panel ratio by 10%
- `Home`: jump to minRatio (or collapse to 0 when collapsible is true)
- `End`: jump to maxRatio
- `Escape`: cancel an active pointer drag and restore the ratio from drag start

## Pointer and motion

- drag the ResizeHandle along the split axis to resize panels smoothly
- double-click the handle to reset the split to defaultRatio
- when collapsible is true, dragging past half of minRatio snaps the primary panel closed

## Accessibility

- Composes ResizeHandle as a focusable role="separator" wired via aria-controls to ResizableSplitPrimary with percentage aria-valuetext.
- When collapsed, ResizableSplitPrimary receives inert so keyboard focus skips hidden controls inside it.
- Supply a localized handleLabel when the application is translated.

## Examples

Vertical:

```tsx
<div className="h-[360px] w-full">
  <ResizableSplit direction="vertical" defaultRatio={0.55} gap="sm" className="h-full">
    <ResizableSplitPrimary>
      <Card size="sm" className="h-full">
        <CardHeader>
          <CardHeading>
            <CardTitle>Editor buffer</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardBody>
          <p className="text-small text-text-secondary">Primary top pane sized by ratio.</p>
        </CardBody>
      </Card>
    </ResizableSplitPrimary>
    <ResizableSplitSecondary>
      <Card size="sm" className="h-full">
        <CardHeader>
          <CardHeading>
            <CardTitle>Output console</CardTitle>
          </CardHeading>
        </CardHeader>
        <CardBody>
          <p className="text-small text-text-secondary">
            Drag the horizontal handle upward to inspect more logs.
          </p>
        </CardBody>
      </Card>
    </ResizableSplitSecondary>
  </ResizableSplit>
</div>
```

Collapsible:

```tsx
<ResizableSplit defaultRatio={0.35} minRatio={0.2} collapsible stackBelow="sm" gap="sm">
  <ResizableSplitPrimary>
    <Card size="sm" className="h-full">
      <CardTitle>Collapsible sidebar</CardTitle>
      <CardDescription>Drag past half of minRatio or press Home to collapse.</CardDescription>
    </Card>
  </ResizableSplitPrimary>
  <ResizableSplitSecondary>
    <Card size="sm" className="h-full">
      <CardTitle>Primary canvas</CardTitle>
      <CardDescription>Claims the full width when the left panel collapses.</CardDescription>
    </Card>
  </ResizableSplitSecondary>
</ResizableSplit>
```

## Related

Built from [resize-handle](resize-handle.md).

## What to check

- Place each part inside its parent: `ResizableSplitPrimary` in `ResizableSplit`, `ResizableSplitSecondary` in `ResizableSplit`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
