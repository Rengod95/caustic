# NumberField

> The value field for numbers: scrub the label, step with arrows, commit on Enter, with empty, locked, read-only and invalid states.

- Import: `import { NumberField } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add number-field`
- Id: `number-field`, category inspector
- Roles: `input.number`, `property.editor`, also fits `input.text`
- Placement: inspector, form, toolbar, inline
- Also known as: numeric input, scrubber, spinner, dimension, spin button

## When to use

- Use commitMode "release" in editors so one scrub or drag commits once and makes one undo step.
- Nothing shows around the number by default. Use suffix for a unit or symbol ("px", "%", "°", an icon) and prefix for leading content.
- When the values in a selection differ, pass value null and a placeholder. While a write is in flight, pass readOnly.
- Often placed with [side-panel](side-panel.md), [position-size](position-size.md), [slider](slider.md), [field](field.md).

## When not to use

- Use [slider](slider.md) instead when a bounded range is easier to judge by position than by number.
- Use [number-stepper](number-stepper.md) instead when a small quantity is changed with − and + buttons, as in a form.
- Use [input](input.md) instead when the digits are free text such as a phone number or an ID.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft*, outline, ghost. Field emphasis, the same family as Input. soft (default): muted background (surface-muted, as Input soft). A status tone tints the background. No edge. subtle: soft background with a 1px inside edge in the tone (neutral uses the border color), for a soft background that needs a boundary, such as on a grey or tinted surface or beside other soft fields. solid: raised surface with a border edge (with a tone, the edge takes that tone). outline: surface background with a 1px edge. ghost: no background or edge until hover. A tone has no effect.
- `size`: xs, sm, md*, lg.

## Props of `NumberField`

- `commitMode`: `'live' | 'release'`, default `live`. live (default): every arrow step and scrub step raises onValueChange, a typed value is clamped to min and max on Enter or blur, and unreadable text is dropped on blur. release: typed text is a draft; it commits only when it is valid (a number inside min and max) on Enter or blur, and an unreadable or out-of-range draft stays in the field, marks it invalid and is reported, never clamped or dropped. A scrub drag raises onPreviewChange while it moves and onValueChange once on release. An arrow step is a discrete commit in both modes.
- `containerClassName`: `string`. Class names for the outer container.
- `containerProps`: `NumberFieldContainerProps`. Attributes for the outer container.
- `defaultValue`: `number | null`, default `null`. Uncontrolled initial value.
- `disabled`: `boolean`, default `false`. Disables the input and the scrub label: not focusable, disabled fill and text, no event. Differs from readOnly, which keeps focus and the text.
- `formatValue`: `((value: number) => string)`. Replaces the format formatter (value to text).
- `invalid`: `boolean`, default `false`. Shows a danger edge. Not shown while disabled.
- `label`: `ReactNode`. Optional scrub handle: a short label ("X", "W") or an icon.
- `locked`: `boolean`, default `false`. The value is being edited elsewhere. Shows an inset fill and a dashed edge, and the input is not focusable.
- `max`: `number`. Highest allowed value. See commitMode for how out-of-range values are handled.
- `min`: `number`. Lowest allowed value. See commitMode for how out-of-range values are handled.
- `parse`: `((text: string) => number | null)`. Replaces the format parser (text to value; null = syntax error). Blank text is handled before it (empty).
- `placeholder`: `string`. Text shown while the field is empty (for example the text of a mixed selection). No built-in default.
- `prefix`: `ReactNode`. Leading content after the scrub label: an icon or short text such as "$". Nothing by default.
- `readOnly`: `boolean`, default `false`. The input stays focusable and keeps its text and any draft, but no key, scrub or edit raises an event (data-readonly on the root, aria-readonly on the input). Differs from locked, which is not focusable.
- `step`: `number`, default `1`. Step for arrows and scrub (Shift ×10, Alt ×0.1).
- `suffix`: `ReactNode`. Trailing content: a unit or symbol ("px", "%", "°"), an icon or a clear button. Nothing by default; a percent field is suffix="%".
- `value`: `number | null`. Controlled value. null is no value: the field is empty and shows the placeholder (a selection whose values differ passes null and its own placeholder text).

## Events

- `onDraftChange(NumberFieldDraft)`: the text of the field changes by typing, paste or Escape, and when a commit clears it. value is the parsed number or null; error is empty (blank text on a field that has a value), syntax (not a finite number) or range (outside min and max; only in release mode, live clamps instead); dirty is true while the text differs from the committed value. A commit or Escape reports dirty false and error null. Blank text on an empty field (value null) is not an error: nothing is committed, and the report is error null with dirty false (the field keeps showing its placeholder).
- `onPreviewChange(number | null)`: commitMode release only: a scrub drag moves the value (one step per 2px) without committing; null when the drag ends or Escape cancels it. onValueChange follows once, on release, when the value changed.
- `onScrubStart()`: A pointer press on the scrub label starts, before any movement and also when the pointer never moves. Lets the host app take the field reservation on pointer down, as it does on focus. Not raised while the field is read-only, locked or disabled.
- `onValueChange(number)`: a step, scrub or committed edit changes the value

## Keyboard

- `ArrowUp`: +step
- `ArrowDown`: −step
- `Shift+Arrow`: ×10
- `Enter`: commit
- `Escape`: revert

## Pointer and motion

- drag the label horizontally: one step per 2px

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The scrub label is aria-hidden; give the input an aria-label. Inside a Field the input takes its id, description and name from the Field.
- aria-invalid is always written: "true" while the text is an invalid draft or invalid is set, "false" otherwise (the attribute is not removed), so a script can read the state either way.
- readOnly sets data-readonly on the root and keeps the input focusable (aria-readonly="true"); disabled uses the native disabled attribute.
- An invalid draft is not shown by color alone. The host app shows the reason as text next to the field (Field error, role=alert), using the onDraftChange payload.

## Examples

Prefix and suffix:

```tsx
<div className="grid w-240 gap-6">
  <NumberField variant="solid" aria-label="Width" defaultValue={320} suffix="px" />
  <NumberField
    variant="solid"
    aria-label="Opacity"
    defaultValue={64}
    min={0}
    max={100}
    suffix="%"
  />
  <NumberField variant="solid" aria-label="Price" defaultValue={12} prefix="$" />
  <NumberField
    variant="solid"
    aria-label="Fill"
    defaultValue={80}
    prefix={<Droplet />}
    suffix="%"
  />
  <NumberField
    variant="solid"
    aria-label="Rotation"
    label={<RotateCw />}
    defaultValue={0}
    suffix="°"
  />
  <NumberField
    variant="solid"
    aria-label="Gap"
    label={<SquareDashed />}
    defaultValue={12}
    suffix="px"
  />
</div>
```

States:

```tsx
<>
  <div className="grid grid-cols-2 gap-6">
    <NumberField label="X" defaultValue={360} aria-label="X" />
    <NumberField label="Y" defaultValue={96} aria-label="Y" />
    <NumberField label="W" value={null} placeholder="Mixed" aria-label="Width" />
    <NumberField label="H" defaultValue={-8} invalid aria-label="Height" />
    <NumberField label="R" defaultValue={12} locked suffix={<Lock />} aria-label="Radius" />
    <NumberField label="LH" defaultValue={1.5} suffix={<X />} aria-label="Line height" />
  </div>
  <div className="flex items-center gap-6 text-caption text-text-secondary">
    <Avatar name="Mina Kang" size="xs" />
    Radius is being edited by Mina in another window.
    <Button variant="ghost" size="xs" className="ml-auto">
      Retry
    </Button>
  </div>
  <span className="text-caption text-danger-text">Height can’t be negative.</span>
</>
```

## Related

Built from [field](field.md), [input](input.md).
Used by [auto-layout](auto-layout.md), [color-picker](color-picker.md), [corner-radius](corner-radius.md), [easing-curve](easing-curve.md), [font-options](font-options.md), [gradient-editor](gradient-editor.md), [grid-tracks](grid-tracks.md), [paint-well](paint-well.md), [position-size](position-size.md), [property-stack](property-stack.md), [slider](slider.md), [stroke-editor](stroke-editor.md), [text-properties](text-properties.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It owns its focus look: do not add a focus ring around it.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
