# CommandPalette

> Let the person run any command or jump anywhere by typing, from a global shortcut, with commands in groups and their shortcuts shown.

- Import: `import { CommandPalette } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add command-palette`
- Id: `command-palette`, category overlay
- Roles: `overlay.modal`, also fits `input.pick`, `navigation.global`
- Placement: overlay, page
- Also known as: command menu, command k, quick open, spotlight, action search, palette

## When to use

- Pass shortcut="mod+k" to bind the global key; the shortcut on each command is only displayed, bind its key yourself.
- Group commands under short headings; the search filters across groups.
- Often placed with [kbd](kbd.md), [dialog](dialog.md), [combobox](combobox.md).

## When not to use

- Use [combobox](combobox.md) instead when the person picks one value for a field rather than running a command.
- Use [menu](menu.md) instead when the commands are few and belong to one trigger or one object.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Props of `CommandPalette`

- `defaultOpen`: `boolean`. Initial open state when uncontrolled.
- `emptyMessage`: `ReactNode`. Shown when nothing matches.
- `groups`: `CommandPaletteGroup[]`, required. { label, items } sections; an item is { value, label, description?, icon?, shortcut?, disabled? }. shortcut is shown in a Kbd and does not bind the key.
- `inline`: `boolean`, default `false`. Render in place, open, without portal and overlay (docs, previews, tests).
- `label`: `string`, required. Accessible name of the dialog, the search field and the list. Supplied by the app so it can be translated.
- `open`: `boolean`. Controlled open state.
- `placeholder`: `string`. Hint in the empty search field.
- `resultsLabel`: `(count: number) => string`. Polite announcement of the result count.
- `shortcut`: `string`. Global chord that toggles the palette, such as "mod+k" (mod is Command on Mac, Control elsewhere; shift and alt are modifiers). Unset binds nothing.
- `trigger`: `ReactNode`. Element that opens the palette (rendered with asChild).

## Events

- `onOpenChange(boolean)`: The palette opens or closes: the shortcut, Escape, the outside press or a choice.
- `onSelect(string)`: A command is chosen with Enter or a click.

## Keyboard

- `ArrowDown`: highlights the next command, wrapping at the end
- `ArrowUp`: highlights the previous command
- `Enter`: runs the highlighted command and closes the palette
- `Escape`: closes the palette

## Pointer and motion

- pressing a command runs it and closes the palette
- pressing outside closes the palette

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The dialog is modal: focus is trapped and returns to the trigger on close. The search field is role=combobox with an aria-activedescendant on the listbox.
- A shortcut shown on a row is also text in a Kbd, never an icon only.

## Related

Built from [combobox](combobox.md), [dialog](dialog.md), [kbd](kbd.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
