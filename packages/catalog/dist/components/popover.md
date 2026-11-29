# Popover

> A floating panel anchored to an element, with an optional title and close button: compact controls on press.

- Import: `import { Popover, PopoverTitle, PopoverDescription } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add popover`
- Id: `popover`, category overlay
- Roles: `overlay.anchored`, also fits `property.editor`
- Placement: overlay, toolbar, inspector
- Also known as: flyout, popup, callout, dropdown panel, peek

## When to use

- Give it a title (and showClose with closeLabel) when it holds controls; a tooltip is the compact hint, a popover is a panel you can operate.
- Width comes from size, not content; lay out the inner grid or rows yourself.
- A hover preview is a Tooltip; a popover always opens on press.
- Often placed with [button](button.md), [icon-button](icon-button.md), [number-field](number-field.md), [color-picker](color-picker.md).

## When not to use

- Use [dialog](dialog.md) instead when the panel asks for a blocking decision.
- Use [menu](menu.md) instead when the panel is a list of actions.
- Use [tooltip](tooltip.md) instead when it only names an icon control or shows its shortcut.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, subtle, soft, outline, ghost. Panel emphasis. solid (default) = raised fill with the shadow (a hued tone adds a 1px rim in its edge colour); subtle = the tone wash with a 1px inside edge in the tone (neutral: border); soft = the tone wash (the arrow follows); outline = raised fill with a 1px rim; ghost = raised fill with no shadow (a floating panel is never see-through).
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the panel. Default md (14).
- `shadow`: none, sm, md*, lg. Elevation of the panel. Default md; none = flat. A ghost panel defaults to none.
- `size`: xs, sm, md*, lg.

## Props of `Popover`

- `align`: `'start' | 'center' | 'end'`, default `start`. Alignment against the anchor.
- `anchor`: `ReactNode`. The element the panel hangs from (rendered with asChild).
- `arrow`: `boolean`, default `false`. Show the pointer arrow. Off by default: a panel floats clear of its anchor.
- `children`: `ReactNode`.
- `closeLabel`: `string`, default ``. aria-label of the close button; the button renders only when it is given.
- `defaultOpen`: `boolean`, default `true`. Uncontrolled initial state.
- `inline`: `boolean`, default `false`. Render the surface in place, open, in normal flow directly after the anchor (10px below it when the parent is a stack), without portal or positioning.
- `open`: `boolean`. Controlled open state.
- `showClose`: `boolean`, default `false`. Close button at the end of the header (click and inline panels).
- `side`: `'top' | 'bottom' | 'left' | 'right'`, default `bottom`. Side of the anchor. Flips when there is no room; the arrow follows.
- `title`: `ReactNode`. Header title: a semibold heading that names the panel (aria-labelledby), with the close button at its end.

## Events

- `onOpenChange(boolean)`: the anchor opens it; Escape or an outside press closes it

## Parts

- `PopoverTitle`. Semibold heading; names the panel (aria-labelledby).
- `PopoverDescription` (inside `Popover`). Secondary supporting text.

## Keyboard

- `Enter`: on the anchor: open; Space likewise
- `Escape`: close and return focus to the anchor
- `Tab`: focus moves into the panel on open (the first control, else the panel), through the content, and closes when it leaves the panel (not trapped)

## Pointer and motion

- pressing the anchor toggles the panel; pressing outside closes it

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The anchor has aria-haspopup="dialog" and aria-expanded; the panel is role="dialog" labelled by its title (or aria-label).
- The arrow is aria-hidden and has no hit area.

## Example

Anchored:

```tsx
<div className="flex items-start gap-24">
  <div className="grid justify-items-start gap-10">
    <Popover
      inline
      title="Spacing"
      showClose
      closeLabel="Close"
      anchor={
        <Button variant="outline" size="sm">
          <SlidersHorizontal />
          Spacing
        </Button>
      }
    >
      <div className="grid grid-cols-2 gap-6">
        <NumberField label="Gap" defaultValue={12} aria-label="Gap" />
        <NumberField label="Pad" defaultValue={16} aria-label="Padding" />
      </div>
      <div className="flex items-center justify-between gap-8">
        <span className="text-body text-text-tertiary">Bound to space/3</span>
        <Button variant="ghost" size="xs">
          Detach
        </Button>
      </div>
    </Popover>
  </div>
</div>
```

## Related

Built from [icon-button](icon-button.md).
Used by [calendar](calendar.md), [property-stack](property-stack.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `PopoverDescription` in `Popover`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
