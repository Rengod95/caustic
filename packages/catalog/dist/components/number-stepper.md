# NumberStepper

> A numeric field with − and + buttons around a centred value, such as a form quantity or a zoom level. step sets what each press changes.

- Import: `import { NumberStepper } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add number-stepper`
- Id: `number-stepper`, category inspector
- Roles: `input.number`, `canvas.control`, also fits `action.group`
- Placement: form, toolbar, canvas, titlebar, inline
- Also known as: stepper, quantity, plus minus, increment, spinner, zoom, zoom level, magnification, scale

## When to use

- Pass min and max so the button at the limit disables. Pass step for the amount of each press (5, 0.1, 0.25); decimals stay exact.
- For zoom, pass parsePercent and formatPercent as parse and formatValue, name the buttons with decrementLabel and incrementLabel, and use ghost in a FloatingBar.
- For a selection whose values differ pass value null and a placeholder; for a write in flight pass readOnly.
- Often placed with [field](field.md), [floating-bar](floating-bar.md), [menu](menu.md), [button](button.md).

## When not to use

- Use [number-field](number-field.md) instead when the value is scrubbed or typed in an inspector and buttons are not needed (a percent there is suffix="%").
- Use [slider](slider.md) instead when the scale is set by dragging across a range.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, subtle, soft, solid, ghost. Field emphasis. outline (default) = surface face with a 1px edge, the form field. subtle = the tone fill plus a 1px tone edge. soft = the tone fill, no edge. solid = raised face with an edge. ghost = no face or edge until focus, for use inside a FloatingBar.
- `size`: xs, sm, md*, lg.

## Props of `NumberStepper`

- `commitMode`: `'live' | 'release'`, default `live`. live: a typed value is clamped on Enter or blur. release: typed text is a draft that is reported and never clamped or dropped.
- `containerClassName`: `string`. Class names for the outer group.
- `containerProps`: `| (HTMLAttributes<HTMLElement> & {
        [key: `data-${string}`]: string | number | boolean | undefined;
      })`. Attributes for the outer group.
- `decrementLabel`: `string`, default `Decrease`. aria-label of the minus button. Pass a translated or specific text (for example "Zoom out").
- `defaultValue`: `number | null`, default `null`. Uncontrolled initial value. An empty stepper starts stepping from min.
- `disabled`: `boolean`, default `false`. Disables the input and the buttons: disabled fill, edge and text.
- `formatValue`: `((value: number) => string)`. Value to text. formatPercent writes 64 as "64%".
- `incrementLabel`: `string`, default `Increase`. aria-label of the plus button.
- `invalid`: `boolean`, default `false`. Danger edge; dropped while disabled.
- `max`: `number`. Upper clamp; disables the increment button at the limit.
- `min`: `number`. Lower clamp; disables the decrement button at the limit.
- `parse`: `((text: string) => number | null)`. Text to value (null = syntax error). parsePercent reads "64%" as 64.
- `step`: `number`, default `1`. What each − and + press (and each arrow key) adds or takes away: 1 by default, any positive number (5, 0.1, 0.25). A decimal step keeps exact decimals (0.1 + 0.2 reads 0.3) and the result stays inside min and max; the button at a limit is disabled. Shift ×10, Alt ×0.1 on the arrow keys.
- `value`: `number | null`. Controlled value.

## Events

- `onDraftChange(CommittedValueDraft<number>)`: the text changes by typing, paste or Escape, and when a commit clears it (as NumberField).
- `onValueChange(number)`: a button or arrow step, or a committed edit changes the value

## Keyboard

- `ArrowUp`: +step
- `ArrowDown`: −step
- `Shift+Arrow`: ×10
- `Enter`: commit
- `Escape`: revert

## Pointer and motion

- click a button: one step

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The input is a spinbutton named by Field (or aria-label). The buttons are named by decrementLabel and incrementLabel (default Decrease and Increase) and stay out of the tab order: the arrow keys step.
- aria-invalid is always written: "true" while the text is an invalid draft or invalid is set, "false" otherwise.
- readOnly keeps the input focusable with readOnly and aria-readonly="true" and disables the step buttons; disabled uses the native disabled attribute.

## Examples

Sizes and states:

```tsx
<div className="grid gap-16">
  <div className="flex flex-wrap items-end gap-16">
    <Field label="Seats">
      <NumberStepper defaultValue={8} />
    </Field>
    <Field label="Guests">
      <NumberStepper size="sm" min={1} max={12} defaultValue={1} />
    </Field>
    <Field label="Rows">
      <NumberStepper size="lg" defaultValue={24} />
    </Field>
  </div>
  <div className="flex flex-wrap items-end gap-16">
    <Field label="Retries" error="Use 5 or fewer.">
      <NumberStepper defaultValue={9} />
    </Field>
    <Field label="Rooms">
      <NumberStepper value={null} placeholder="Mixed" />
    </Field>
    <Field label="Locked">
      <NumberStepper readOnly defaultValue={3} />
    </Field>
    <Field label="Licenses">
      <NumberStepper disabled defaultValue={4} />
    </Field>
  </div>
</div>
```

Step:

```tsx
<div className="flex flex-wrap items-end gap-16">
  <Field label="Pages (step 5)">
    <NumberStepper defaultValue={10} step={5} min={0} max={50} />
  </Field>
  <Field label="Scale (step 0.1)">
    <NumberStepper defaultValue={1} step={0.1} min={0.1} max={3} />
  </Field>
  <Field label="Ratio (step 0.25)">
    <NumberStepper defaultValue={1.5} step={0.25} min={0} max={4} />
  </Field>
</div>
```

More examples: Percent. Read them with `npx @caustic-ui/cli show number-stepper --depth full`.

## Related

Built from [field](field.md), [input](input.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It owns its focus look: do not add a focus ring around it.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
