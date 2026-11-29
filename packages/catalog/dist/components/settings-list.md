# SettingsList

> A settings section: a title over a surface of rows, each pairing a label with its control.

- Import: `import { SettingsList, SettingsRow, SettingsNote } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add settings-list`
- Id: `settings-list`, category list
- Roles: `layout.form`, `layout.container`, also fits `property.panel`, `collection.list`
- Placement: form, page, card, end
- Also known as: preferences, preference row, config panel, options group, control row, form rows, switch row, toggle row, prefs, grouped rows

## When to use

- Set size once on the list; rows take it and may override it, so keep one size per section.
- Use layout stacked for paths, lists, tables and code that need the full width under the label.
- Give the section a title, or a label when it has none. Pass labelId to each row so its control has a name.
- Often placed with [switch](switch.md), [select](select.md), [number-field](number-field.md), [segmented-control](segmented-control.md), [button](button.md), [alert](alert.md).

## When not to use

- Use [list-row-button](list-row-button.md) instead when the rows open a view or select an item rather than set a value.
- Use [field](field.md) instead when one form field with its own label, help text and error, such as in a dialog.
- Use [accordion](accordion.md) instead when the sections should collapse to save room on a long page.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft, outline*, ghost. Surface emphasis, strongest first. outline (default): the surface fill with a 1px border-subtle hairline (hued: the tone edge). subtle: the soft face with a 1px inside edge (neutral: border). soft: the soft face (neutral: surface-muted), no edge. solid: the surface, no edge (hued: the tone edge). ghost: no face and no edge; the row dividers stay.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of the surface (a container takes no full corner). Unset keeps md, the List corner.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between the rows. auto keeps them flush with a 1px border-subtle divider between them. A token adds that space and drops the dividers: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `size`: xs, sm, md*, lg.

On `SettingsRow`:
- `layout`: inline*, stacked. Row layout. inline (default): label block on the left, control on the right, for short controls such as a switch, select or number field. stacked: control full width under the label, for paths, lists, tables and code.

On `SettingsNote`:
- `status`: neutral, success, warning*, danger, info.

## Props of `SettingsList`

- `children`: `ReactNode`. SettingsList: SettingsRow, SettingsNote or any node (a list, an empty state). SettingsRow: the control. SettingsNote: the note text.
- `description`: `ReactNode`. SettingsList: one line under the title (body, text-tertiary). SettingsRow: one line under the label (body, text-tertiary; small at xs).
- `end`: `ReactNode`. Right end of the title row: a ghost Button sm or a link.
- `headingLevel`: `2 | 3 | 4`, default `2`. Heading level of the title: 2 (default), 3 or 4.
- `label`: `string`. SettingsList: aria-label of the section when it has no title. SettingsRow: the label, required on a row.
- `title`: `ReactNode`. The section title (title-sm, text). It names the section.

## Parts

- `SettingsRow` (inside `SettingsList`). One setting: a label with its description, and the control. The hover and focus-within band covers the whole row. Props: `badges`, `children`, `description`, `disabled`, `group`, `info`, `label`, `labelId`, `layout`, `lead`, `notes`, `size`.
- `SettingsNote` (inside `SettingsRow`). A status note under a row, for a warning or an error about that row. Its size follows the row's type; it has no size or variant axis, so it does not shift off the row text. Props: `actions`, `children`, `status`.

## Pointer and motion

- hovering a row fills its whole width with the fill-hover band (quick duration); a disabled row takes no band

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The section is named by its title (aria-labelledby) or, when it has no title, by label (aria-label). Give it one of them.
- SettingsRow takes its label as a required prop. The control names itself with labelId (aria-labelledby). group makes the row a role="group" named by labelId.
- A disabled row sets aria-disabled and greys its text; the control inside must be disabled too, so the keyboard skips it.
- SettingsNote is role="note", which is not announced on its own. Use Alert for a notice that must be announced.
- The note icon is aria-hidden, so the note text itself must say what the status is.

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `SettingsRow` in `SettingsList`, `SettingsNote` in `SettingsRow`.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
