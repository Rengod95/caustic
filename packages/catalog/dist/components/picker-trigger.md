# PickerTrigger

> A field-looking button that shows the current value and opens a picker, menu or popover.

- Import: `import { PickerTrigger, PickerTriggerChevron } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add picker-trigger`
- Id: `picker-trigger`, category form
- Roles: `input.pick`, also fits `property.editor`, `overlay.anchored`
- Placement: inspector, form, toolbar
- Also known as: dropdown button, select trigger, menu button, dropdown field, inspector select, popup button

## When to use

- It has no popup logic: pass aria-haspopup, aria-expanded and the open handler, or use asChild under a trigger.
- variant="soft" is the sunken well of an inspector row; the other variants are the form field look.
- Often placed with [popover](popover.md), [menu](menu.md), [field](field.md), [calendar](calendar.md).

## When not to use

- Use [select](select.md) instead when you need a list of values with the listbox built in.
- Use [combobox](combobox.md) instead when the list is long enough to search.
- Use [button](button.md) instead when pressing it runs an action rather than choosing a value.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, outline*, subtle, soft, ghost, bare. bare = no face or edge of its own: Select and Combobox pass it and bring the field look of Input themselves. Field emphasis. outline (default) = the opaque surface fill with a border.default edge (a hue: its border 6); solid = surface.base with the edge; ghost = no fill or edge until hover (neutral.hover). soft = the inspector appearance:neutral.well, no edge, neutral.hover under the pointer, the same well while focused (focus never changes the fill), on the control scale (xs 24 / sm 28 / md 32 / lg 40, ui-sm type, ui at lg) with the size radius (md, md, lg, xl); a hue fills it with its soft 3 (hover soft-hover 4).
- `radius`: none, xs, sm, md, lg, xl, full. Corner radius of the field by radius token. xl (the default) keeps the box radius: xl for the field variants, the size radius for soft; any other value replaces it.
- `size`: xs, sm, md*, lg.

## Props of `PickerTrigger`

- `asChild`: `boolean`, default `false`. Render the child element (a Radix Trigger) with trigger styling.
- `children`: `ReactNode`. The value text.
- `disabled`: `boolean`. Native disabled.
- `invalid`: `boolean`. Danger border-strong edge; also taken from an enclosing Field with an error. Dropped while disabled.
- `leading`: `ReactNode`. Slot before the value: any icon or chip. The box is one text line high and centres its content.
- `open`: `boolean`, default `false`. Mirrors the popup state; sets aria-expanded and data-state="open".
- `placeholder`: `ReactNode`. Shown, in the placeholder color, when there are no children.
- `trailing`: `ReactNode`. Slot after the value: any icon, a quiet detail, or both. There is no built-in chevron; pass <PickerTriggerChevron kind="select | dropdown" /> for the usual chevron.

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: activated by pointer, Enter or Space, and not disabled

## Parts

- `PickerTriggerChevron` (inside `PickerTrigger`), optional. The usual trailing icon: chevrons-up-down for a list choice (select), chevron-down for a dropdown panel (turns over while open). Props: `kind`.

## Keyboard

- `Enter`: activate
- `Space`: activate

## Pointer and motion

- pressing anywhere in the box activates it; the box is a single hit target

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Wrap in Field so the label, hint and error are wired (aria-labelledby / aria-describedby).
- The trailing slot and a leading icon are aria-hidden.
- The focus ring is the standard one (--cs-focus) on the box, as Input and Textarea, with the edge the box rests on.

## Example

Inspector select:

```tsx
<div className="grid w-192 gap-8">
  <PickerTrigger
    variant="soft"
    trailing={<PickerTriggerChevron kind="dropdown" />}
    aria-label="Horizontal constraint, Left and right"
    leading={<MoveHorizontal />}
  >
    Left & right
  </PickerTrigger>
  <PickerTrigger
    variant="soft"
    trailing={<PickerTriggerChevron kind="dropdown" />}
    aria-label="Vertical constraint, Top"
    leading={<MoveVertical />}
  >
    Top
  </PickerTrigger>
  <PickerTrigger
    variant="soft"
    trailing={<PickerTriggerChevron kind="dropdown" />}
    aria-label="Distribution, Packed"
  >
    Packed
  </PickerTrigger>
</div>
```

## Related

Used by [auto-layout](auto-layout.md), [combobox](combobox.md), [constraints-control](constraints-control.md), [date-picker](date-picker.md), [select](select.md), [text-properties](text-properties.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `PickerTriggerChevron` in `PickerTrigger`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
