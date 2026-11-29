# DatePicker

> Choose a date or a date range in a form, from a field that opens a calendar panel.

- Import: `import { DatePicker } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add date-picker`
- Id: `date-picker`, category form
- Roles: `input.date`, also fits `property.editor`
- Placement: form, inspector, toolbar
- Also known as: datepicker, date field, date range, date input, publish date, schedule

## When to use

- Values are ISO date strings; the trigger formats them in English, as in Oct 8 – Oct 14, 2026.
- In range mode the panel stays open between the start and the end; a shortcut sets both at once.
- Often placed with [field](field.md), [button](button.md).

## When not to use

- Use [calendar](calendar.md) instead when the month grid should stay open on the page or in a panel.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `size`: xs, sm, md*, lg.

## Props of `DatePicker`

- `defaultOpen`: `boolean`, default `false`. Uncontrolled initial panel visibility.
- `defaultValue`: `DateValue`. Uncontrolled initial value.
- `disabled`: `boolean`. Disables the trigger.
- `formatRangeLength`: `((days: number) => ReactNode) | false`. Formats the range length shown at the right end of the trigger after a complete range (“7 days”). Receives the day count, both ends included. Default “N days” (“1 day”); false hides it.
- `inline`: `boolean`, default `false`. Render the Calendar in place under the trigger, open, without portal or positioning. For docs and examples.
- `invalid`: `boolean`. Danger trigger edge; also taken from an enclosing Field with an error.
- `mode`: `'single' | 'range'`, default `range`. One date or a start–end range.
- `name`: `string`. Form field name (ISO value; range as from/to pair of hidden inputs name-from / name-to).
- `open`: `boolean`. Controlled panel visibility.
- `placeholder`: `ReactNode`, default `Select a date`. Shown in the trigger until a value exists.
- `radius`: `'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`. Common prop. Forwarded to the PickerTrigger: corner radius of the trigger. Unset = xl.
- `shadow`: `'none' | 'sm' | 'md' | 'lg'`. Elevation of the calendar panel, the floating popup (elevation token). Unset keeps the Calendar own elevation (4).
- `shortcuts`: `boolean | CalendarShortcut[]`. Passed to the Calendar footer.
- `today`: `string`. Override of today (ISO date).
- `value`: `DateValue`. Controlled value: ISO date (single) or { from, to } (range).
- `variant`: `'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'`. Common prop. Forwarded to the PickerTrigger. outline = the field look (translucent fill, border.default hairline). solid, soft and ghost as PickerTrigger defines them.

## Events

- `onOpenChange(boolean)`: the trigger opens it; Escape, a completed choice or an outside press closes it
- `onValueChange(DateValue)`: the selection changes (range: after each of the two presses; the panel closes after the end is chosen)

## Keyboard

- `Enter`: on the trigger: open the panel and focus the selected day (else today)
- `Space`: on the trigger: open the panel
- `ArrowDown`: on the trigger: open the panel
- `Escape`: close the panel and return focus to the trigger
- `Tab`: moves out of the panel and closes it (the panel is not a focus trap)

## Pointer and motion

- pressing the trigger toggles the panel
- choosing a single date, or the end of a range, closes the panel
- pressing a shortcut sets the value and closes the panel
- pressing outside closes it

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Trigger aria-haspopup="dialog"; the panel is role="dialog" aria-label “Choose dates” (“Choose a date” in single mode) and returns focus to the trigger on close.
- Wrap in Field for the visible label. The trigger’s accessible name is label + current value.
- The calendar icon is aria-hidden.
- Typing a date into the trigger is not supported; a keyboard user uses the calendar grid.

## Example

Range calendar:

```tsx
const range = { from: '2026-10-08', to: '2026-10-14' };

<div className="grid w-full max-w-300 gap-16">
  <Field label="Publish window">
    <DatePicker inline defaultOpen today="2026-10-01" defaultValue={range} />
  </Field>
</div>
```

## Related

Built from [calendar](calendar.md), [field](field.md), [picker-trigger](picker-trigger.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
