# ToggleGroup

> A row of icon toggles that keep state: several on at once, like formatting, or one of a few, like alignment.

- Import: `import { ToggleGroup, ToggleGroupItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add toggle-group`
- Id: `toggle-group`, category form
- Roles: `choice.multi`, `choice.single`, also fits `property.editor`, `action.group`
- Placement: toolbar, inspector, overlay
- Also known as: toggle buttons, formatting bar, text style, bold italic, alignment toggles, pressed buttons

## When to use

- Give every item a label; it becomes the aria-label and a tooltip.
- Often placed with [floating-bar](floating-bar.md), [tooltip](tooltip.md), [text-properties](text-properties.md), [separator](separator.md).

## When not to use

- Use [button-group](button-group.md) instead when the items are actions and nothing stays pressed.
- Use [segmented-control](segmented-control.md) instead when the options are text labels for a view or mode.
- Use [icon-button](icon-button.md) instead when there is a single toggle on its own.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: soft*, outline, solid, ghost. Track: soft = inset fill with a border.subtle hairline (the default); outline = transparent with a border.default hairline; solid = neutral.track fill, no edge; ghost = no fill, no edge.
- `orientation`: horizontal*, vertical.
- `radius`: none, xs, sm, md*, lg, xl. Track corner; xl is the built-in radius (the items keep md, track minus padding).
- `size`: xs, sm, md*, lg.

## Props of `ToggleGroup`

- `children`: `ReactNode`, required. ToggleGroupItem elements, each with a value and a name (label or aria-label).
- `defaultValue`: `string | string[]`. Uncontrolled initial value.
- `disabled`: `boolean`. Disables every item.
- `type`: `'single' | 'multiple'`, default `multiple`. single keeps exactly one item on (never deselects); multiple lets any combination be on.
- `value`: `string | string[]`. Controlled value: the on item (single) or items (multiple).

## Events

- `onValueChange(string | string[])`: an item is toggled (single: only when the selection changes to another item)

## Parts

- `ToggleGroupItem` (inside `ToggleGroup`). One icon toggle; give it a name with label or aria-label. Props: `asChild`, `icon`, `label`, `value`.

## Keyboard

- `ArrowRight`: move focus to the next item
- `ArrowLeft`: move focus to the previous item
- `Space`: toggle the focused item
- `Enter`: toggle the focused item
- `Tab`: enter / leave the group (roving focus)

## Pointer and motion

- click toggles an item
- in single mode, clicking the on item keeps it on

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Root needs aria-label (e.g. "Text style"); every icon item needs aria-label.
- multiple: items are buttons with aria-pressed. single: items have role="radio" with aria-checked, and the root stays role="group".
- Roving tabindex: one tab stop for the whole group.

## Example

Toggle group:

```tsx
<div className="flex flex-wrap items-center gap-12">
  <ToggleGroup aria-label="Text style" defaultValue={['bold', 'underline']}>
    <ToggleGroupItem value="bold" aria-label="Bold" icon={<Bold />} />
    <ToggleGroupItem value="italic" aria-label="Italic" icon={<Italic />} />
    <ToggleGroupItem value="underline" aria-label="Underline" icon={<Underline />} />
    <ToggleGroupItem
      value="strikethrough"
      aria-label="Strikethrough"
      icon={<Strikethrough />}
    />
  </ToggleGroup>
  <ToggleGroup type="single" variant="outline" aria-label="Alignment" defaultValue="left">
    <ToggleGroupItem value="left" aria-label="Left" icon={<AlignLeft />} />
    <ToggleGroupItem value="center" aria-label="Center" icon={<AlignCenter />} />
    <ToggleGroupItem value="right" aria-label="Right" icon={<AlignRight />} />
  </ToggleGroup>
</div>
```

## Related

Built from [tooltip](tooltip.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ToggleGroupItem` in `ToggleGroup`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
