# Select

> Choose one value from a short list, about seven options or fewer, from a field that opens a listbox.

- Import: `import { Select, SelectOption, SelectGroup, SelectHeading, SelectSeparator } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add select`
- Id: `select`, category form
- Roles: `input.pick`, also fits `property.editor`, `choice.single`
- Placement: form, inspector, toolbar, overlay
- Also known as: dropdown, drop-down, picklist, listbox, select box, option list, choose one

## When to use

- Choose one value from a short list, about seven options or fewer, from a field that opens a listbox.
- Often placed with [field](field.md), [picker-trigger](picker-trigger.md).

## When not to use

- Use [combobox](combobox.md) instead when there are more than about seven options or the user knows part of the name.
- Use [radio-group](radio-group.md) instead when the options should stay visible for comparison.
- Use [segmented-control](segmented-control.md) instead when two to five short modes switch in place.
- Use [menu](menu.md) instead when the entries are commands rather than a value to keep.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, solid, subtle, soft, ghost. Field emphasis, as Input (solid = raised face with the edge; ghost = no face until hover; inside a Field the Field variant is the default): outline (default) is a white field with a 1px edge; subtle is soft with a 1px tone edge (border when neutral); soft is a grey well with no edge at all, the same fill as Input soft, for a select on a grey panel. The faces match Input state for state: the same fill and edge for the same variant. The listbox is the same Menu surface in every variant.
- `size`: xs, sm, md*, lg.

## Props of `Select`

- `children`: `ReactNode`.
- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial open state.
- `defaultValue`: `string`, default ``. Uncontrolled initial value.
- `disabled`: `boolean`. Disables the trigger.
- `inline`: `boolean`, default `false`. Render the listbox in place, directly after the trigger, without portal or positioning.
- `invalid`: `boolean`. Danger trigger edge; also taken from an enclosing Field with an error.
- `listboxClassName`: `string`. Class names for the listbox surface (props and className otherwise go to the trigger).
- `name`: `string`. Form field name for the hidden native select.
- `open`: `boolean`. Controlled open state.
- `placeholder`: `ReactNode`. Shown in the trigger while there is no value (e.g. Select a country).
- `selected`: `boolean`. SelectOption prop used by fixtures: the first option is the chosen one.
- `value`: `string | null`. Controlled value.

## Events

- `onOpenChange(boolean)`: the trigger opens it, or Escape, a choice or an outside press closes it
- `onValueChange(string)`: an option is chosen

## Parts

- `SelectOption` (inside `SelectGroup`). One choice (menu item anatomy, role option). Props: `children`, `disabled`, `selected`, `value`.
- `SelectGroup`, optional. Optional group of options under a heading.
- `SelectHeading` (inside `SelectGroup`). Heading of an option group.
- `SelectSeparator`. Thin line between groups of options.

## Keyboard

- `Enter`: on the trigger: open; on an option: choose it
- `Space`: on the trigger: open; on an option: choose it
- `ArrowDown`: on the trigger: open; in the list: highlight the next option
- `ArrowUp`: in the list: highlight the previous option
- `Home`: highlight the first option
- `End`: highlight the last option
- `a–z`: typeahead: highlight the next option starting with the typed text (also on the closed trigger, which changes the value)
- `Escape`: close without changing the value and return focus to the trigger

## Pointer and motion

- the list opens from the trigger side with a short fade and a 4% scale; its transform origin follows the placement. Closing is a shorter fade. With reduced motion, only the opacity changes
- pressing the trigger toggles the list
- hovering an option highlights it
- pressing an option chooses it and closes the list
- pressing outside closes it

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Trigger role="combobox" aria-haspopup="listbox"; wrap in Field for the label (Radix wires aria-labelledby).
- The hidden native select keeps form posts and autofill working.
- The chosen option is marked by aria-selected, the selected fill and the trailing check together.

## Example

Chosen value:

```tsx
const options = (selected: boolean) => (
  <>
    <SelectGroup>
      <SelectHeading>Roles</SelectHeading>
      <SelectOption value="editor" selected={selected}>
        Editor
      </SelectOption>
      <SelectOption value="viewer">Viewer</SelectOption>
    </SelectGroup>
    <SelectSeparator />
    <SelectOption value="admin">Admin</SelectOption>
  </>
);

<div className="grid w-400 grid-cols-2 gap-12">
  {(['solid', 'subtle', 'soft', 'outline', 'ghost'] as const).map((v) => (
    <Select key={v} variant={v} aria-label={v} defaultValue="editor">
      {options(false)}
    </Select>
  ))}
  <Field label="Role" variant="soft">
    <Select defaultValue="admin">{options(false)}</Select>
  </Field>
  <Field label="Role" variant="subtle" size="sm">
    <Select defaultValue="admin">{options(false)}</Select>
  </Field>
</div>
```

## Related

Built from [field](field.md), [menu](menu.md), [picker-trigger](picker-trigger.md).
Used by [combobox](combobox.md), [inspector-bindings](inspector-bindings.md), [position-size](position-size.md), [text-properties](text-properties.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `SelectOption` in `SelectGroup`, `SelectHeading` in `SelectGroup`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
