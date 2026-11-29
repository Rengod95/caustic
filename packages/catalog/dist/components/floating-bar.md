# FloatingBar

> A capsule toolbar floating over the canvas: tools and toggles, grouped with separators.

- Import: `import { FloatingBar, FloatingBarGroup, FloatingBarItem, FloatingBarSeparator } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add floating-bar`
- Id: `floating-bar`, category canvas
- Roles: `canvas.control`, `action.group`, also fits `choice.single`, `action.icon`
- Placement: canvas, overlay, stage
- Also known as: tool dock, toolbox, tool palette, contextual toolbar, action bar, bottom bar, hud

## When to use

- Use lg for the main tool capsule, md for canvas option toggles, and sm for a contextual bar above a selection.
- Use orientation="vertical" for a dock along the canvas edge; keep the zoom NumberStepper in horizontal bars.
- Often placed with [number-stepper](number-stepper.md), [button](button.md), [tooltip](tooltip.md), [canvas-selection](canvas-selection.md).

## When not to use

- Use [button-group](button-group.md) instead when a few attached buttons belong inline with other content.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `orientation`: horizontal*, vertical. Main axis of the capsule. horizontal = a row (the default). vertical = a column for a tool dock: items, groups and separators stack top to bottom and the arrow keys follow the axis.
- `variant`: solid*, subtle, soft, outline, ghost. Emphasis of the capsule, strongest first. solid = raised fill (surface-raised) with the height shadow, the default. subtle = the soft face (surface-muted) with a 1px inside edge (border). soft = the soft face. outline = raised fill with a 1px edge (border). ghost = transparent with no shadow, so the items float on the canvas. A toolbar ghost draws no raised fill, unlike the popover ghost, because its items must float.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the capsule. A bar is a container, so full is not offered. md is the 14px toolbar corner, the default. The items keep their own corner (10).
- `shadow`: none, sm, md*, lg. Elevation of the capsule. Unset is md; a ghost bar is none unless a shadow is set.
- `size`: xs, sm, md, lg*.

## Props of `FloatingBar`

- `children`: `ReactNode`, required. FloatingBarGroup, FloatingBarItem, FloatingBarSeparator, or a composed control such as the zoom NumberStepper.
- `label`: `string`, required. Accessible name of the toolbar, rendered as aria-label ("Canvas tools").

## Events

- `onClick(MouseEvent<HTMLDivElement, MouseEvent>)`: FloatingBarItem prop: an item is activated by pointer, Enter or Space and is not disabled

On `FloatingBarItem`:
- `onPressedChange(boolean)`: FloatingBarItem prop: a toggle item is activated; the argument is the new on state

## Parts

- `FloatingBarGroup` (inside `FloatingBar`). A run of items.
- `FloatingBarItem` (inside `FloatingBarGroup`). One tool or toggle. aria-label is required by the toolbar contract. Props: `active`, `badge`, `defaultPressed`, `disabled`, `icon`, `onPressedChange`, `pressed`, `shortcut`.
- `FloatingBarSeparator` (inside `FloatingBar`). The hairline divider, perpendicular to the bar.

## Keyboard

- `ArrowRight`: move focus to the next item (orientation horizontal; ignored when vertical)
- `ArrowLeft`: move focus to the previous item (orientation horizontal; ignored when vertical)
- `ArrowDown`: move focus to the next item (orientation vertical; ignored when horizontal)
- `ArrowUp`: move focus to the previous item (orientation vertical; ignored when horizontal)
- `Home`: focus the first item
- `End`: focus the last item
- `Enter`: activate the focused item
- `Space`: activate the focused item
- `Tab`: enter and leave the toolbar (roving tabindex: one tab stop; controls composed into the bar, such as the zoom NumberStepper, stay reachable with the arrow keys)

## Pointer and motion

- hover fills the item with fill-hover in 120ms
- hover or keyboard focus shows the item shortcut hint (hidden at rest)
- click activates; a toggle flips pressed

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Root is role="toolbar" with aria-label; every item has aria-label naming the tool and its shortcut ("Move V"); the icon, the badge and the shortcut hint are aria-hidden.
- The root carries aria-orientation matching its layout. A separator is perpendicular to the bar: aria-orientation="vertical" in a horizontal bar, "horizontal" in a vertical bar.
- On items expose aria-pressed; the ink fill is not the only signal.

## Examples

Tool capsule:

```tsx
const stage =
  'canvas-grid flex flex-col items-center gap-14 rounded-md py-28 [background-size:var(--cs-space-16)_var(--cs-space-16)]';

<div className={stage}>
  <FloatingBar label="Canvas tools">
    <FloatingBarGroup>
      <FloatingBarItem aria-label="Move V" icon={<MousePointer2 />} shortcut="V" active />
      <FloatingBarItem aria-label="Hand H" icon={<Hand />} shortcut="H" />
    </FloatingBarGroup>
    <FloatingBarSeparator />
    <FloatingBarGroup>
      <FloatingBarItem aria-label="Frame F" icon={<Frame />} shortcut="F" />
      <FloatingBarItem aria-label="Rectangle R" icon={<Square />} shortcut="R" />
      <FloatingBarItem aria-label="Text T" icon={<Type />} shortcut="T" />
      <FloatingBarItem aria-label="Pen P" icon={<PenTool />} shortcut="P" />
    </FloatingBarGroup>
    <FloatingBarSeparator />
    <FloatingBarGroup>
      <FloatingBarItem aria-label="Comment C, 3 open" icon={<MessageCircle />} badge="3" />
      <FloatingBarItem aria-label="Ask agent" icon={<WandSparkles />} />
    </FloatingBarGroup>
  </FloatingBar>
  <FloatingBar label="Canvas options" size="md">
    <FloatingBarItem aria-label="Show grid" icon={<Grid3x3 />} pressed />
    <FloatingBarItem aria-label="Snap to grid" icon={<Magnet />} pressed={false} />
    <FloatingBarSeparator />
    <NumberStepper
      variant="ghost"
      size="xs"
      defaultValue={64}
      min={10}
      max={800}
      step={10}
      parse={parsePercent}
      formatValue={formatPercent}
      aria-label="Zoom"
      decrementLabel="Zoom out"
      incrementLabel="Zoom in"
    />
  </FloatingBar>
</div>
```

Vertical dock:

```tsx
const stage =
  'canvas-grid flex flex-col items-center gap-14 rounded-md py-28 [background-size:var(--cs-space-16)_var(--cs-space-16)]';

<div className={stage}>
  <FloatingBar label="Canvas tools" orientation="vertical">
    <FloatingBarGroup>
      <FloatingBarItem aria-label="Move V" icon={<MousePointer2 />} shortcut="V" active />
      <FloatingBarItem aria-label="Hand H" icon={<Hand />} shortcut="H" />
    </FloatingBarGroup>
    <FloatingBarSeparator />
    <FloatingBarGroup>
      <FloatingBarItem aria-label="Frame F" icon={<Frame />} shortcut="F" />
      <FloatingBarItem aria-label="Rectangle R" icon={<Square />} shortcut="R" />
      <FloatingBarItem aria-label="Text T" icon={<Type />} shortcut="T" />
      <FloatingBarItem aria-label="Pen P" icon={<PenTool />} shortcut="P" />
    </FloatingBarGroup>
    <FloatingBarSeparator />
    <FloatingBarGroup>
      <FloatingBarItem aria-label="Comment C, 3 open" icon={<MessageCircle />} badge="3" />
      <FloatingBarItem aria-label="Ask agent" icon={<WandSparkles />} />
    </FloatingBarGroup>
  </FloatingBar>
</div>
```

More examples: Capsule. Read them with `npx @caustic-ui/cli show floating-bar --depth full`.

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `FloatingBarGroup` in `FloatingBar`, `FloatingBarItem` in `FloatingBarGroup`, `FloatingBarSeparator` in `FloatingBar`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
