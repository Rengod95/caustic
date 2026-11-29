# Calendar

> Pick a date or a date range on a month grid that is shown open, with quick-pick shortcuts.

- Import: `import { Calendar } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add calendar`
- Id: `calendar`, category form
- Roles: `input.date`, also fits `overlay.anchored`
- Placement: overlay, form, inspector
- Also known as: month view, day picker, date grid, range picker, datepicker panel, schedule

## When to use

- Dates and months are ISO strings (YYYY-MM-DD, YYYY-MM); convert Date objects before passing them in.
- The panel floats: it reads best over the stage or inside a popover, not flat on a page.
- Often placed with [date-picker](date-picker.md), [popover](popover.md), [chip](chip.md).

## When not to use

- Use [date-picker](date-picker.md) instead when the date belongs in a form field that opens the calendar on demand.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, soft, outline, ghost. The panel: solid = thick glass with elevation 4; soft = the tint (neutral.tint or the tone tint); outline = no fill and a 1px tone border; ghost = no panel and no elevation (inline in a host surface).
- `radius`: none, xs, sm, md*, lg, xl. Panel radius; default 2xl.
- `shadow`: none, sm, md, lg*. Panel elevation; default 4 (the floating glass).
- `size`: xs, sm, md*, lg.

## Props of `Calendar`

- `defaultMonth`: `string`. Initial shown month; defaults to the month of the selection, else of today.
- `defaultMonthPickerOpen`: `boolean`, default `false`. Open the month/year picker on mount, for docs and tests.
- `defaultValue`: `DateValue`. Uncontrolled initial selection.
- `inline`: `boolean`. Render in place, without portal or positioning (the calendar is itself the panel, so this only matters inside DatePicker).
- `mode`: `'single' | 'range'`, default `range`. One date or a start–end range.
- `month`: `string`. Controlled shown month, YYYY-MM.
- `shortcuts`: `boolean | CalendarShortcut[]`, default `true`. true = Today, Next 7 days (today through today + 6), This month (first to last day). false hides the footer.
- `today`: `string`. Override of “today” (ISO date). Defaults to the current date.
- `value`: `DateValue`. Controlled selection: an ISO date in single mode, { from, to } in range mode (to is missing while the end is not yet chosen).
- `yearRange`: `[number, number]`. First and last year in the month/year picker. Default: today’s year − 100 to today’s year + 20; the shown year is always included.

## Events

- `onMonthChange(string)`: previous, next, a month key or the month/year picker changes the shown month (YYYY-MM)
- `onValueChange(DateValue)`: a day or shortcut changes the selection (range mode: after each of the two presses)

## Keyboard

- `ArrowLeft`: focus the previous day
- `ArrowRight`: focus the next day
- `ArrowUp`: focus the same weekday in the previous week
- `ArrowDown`: focus the same weekday in the next week
- `Home`: focus the first day of the week
- `End`: focus the last day of the week
- `PageUp`: previous month (same day, clamped)
- `PageDown`: next month (same day, clamped)
- `Shift+PageUp`: previous year
- `Shift+PageDown`: next year
- `Enter`: select the focused day
- `Space`: select the focused day
- `Enter / Space on the title`: open the month/year picker with focus on the shown month
- `ArrowUp / ArrowDown in the picker`: previous / next month or year, applied at once (the grid follows)
- `Home / End in the picker`: first / last month or year
- `PageUp / PageDown in the picker`: five months or years back / forward
- `Tab in the picker`: move between the month and year columns
- `Enter / Space / Escape in the picker`: close it and return focus to the title

## Pointer and motion

- pressing a day selects it (range: first press = start, second = end, swapped if earlier)
- pressing a day after a complete range starts a new range at that day
- hovering a day with only a start chosen previews the range (in-range fill up to the hovered day)
- pressing a shortcut sets the selection and the shown month
- pressing previous or next changes the month; the grid redraws without moving the panel
- pressing the title opens the month/year picker; scrolling a column and pressing a year changes the year, pressing a month changes the month and closes the picker

## Accessibility

- role="grid" labelled by the title; one tab stop (roving tabindex) on the selected day, else today, else the first day. Arrow keys move focus; the grid scrolls nothing.
- The title is aria-live="polite" so month changes are announced. It sits in a button that opens the month/year picker (Popover: role="dialog", aria-label “Choose month and year”); the two columns are listboxes with roving tabindex and aria-selected options.
- Each day has an accessible name with the full date (“Thursday, October 8, 2026”) and aria-selected; today also has aria-current="date". The visible number alone is not the name.
- Selected endpoints use accent.on on accent.solid; in-range days are selection.on on selection.fill (the inverted selection); the state is also in aria-selected. Today is the grey fill and aria-current="date".
- Inside a DatePicker the panel is role="dialog" with aria-label “Choose dates”; the calendar itself adds no role to its root.

## Example

Month year picker:

```tsx
<Calendar
  today="2026-10-01"
  defaultMonth="2026-10"
  defaultValue={{ from: '2026-10-08', to: '2026-10-14' }}
  defaultMonthPickerOpen
/>
```

## Related

Built from [chip](chip.md), [icon-button](icon-button.md), [popover](popover.md).
Used by [date-picker](date-picker.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
