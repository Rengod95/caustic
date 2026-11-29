# CornerRadius

> Edit the corner radius of a shape: one value, corner smoothing, and four independent corners behind a toggle.

- Import: `import { CornerRadius } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add corner-radius`
- Id: `corner-radius`, category inspector
- Roles: `property.editor`, `input.number`
- Placement: inspector
- Also known as: border radius, rounded corners, squircle, smoothing, corner shape

## When to use

- Typing in the radius field sets all four corners. While the corners differ, set mixed.radius to true.
- Often placed with [position-size](position-size.md), [side-panel](side-panel.md), [stroke-editor](stroke-editor.md).

## When not to use

- Use [number-field](number-field.md) instead when a single radius value is all that is needed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `smoothing`: true*, false.
- `size`: xs, sm, md*, lg.

## Props of `CornerRadius`

- `children`: `ReactNode`. Extra rows from the host app, appended after the corner grid and spaced by the same gap. Examples: polygon points, star inner radius, arcs, a details popover trigger, size limits, a transform matrix. They sit outside every field contract and render nothing by default.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): every step and scrub commits at once, and a typed value is clamped to its range on Enter or blur. release: every numeric field uses NumberField release mode, and each continuous gesture commits once.
- `defaultIndependent`: `boolean`, default `false`. Uncontrolled initial state. Defaults to false.
- `defaultValue`: `CornerRadiusValue`, default `{"radius":16,"smoothing":60,"corners":{"tl":16,"tr":16,"bl":4,"br":16}}`. Uncontrolled initial value. Defaults to radius 16, smoothing 60, and corners tl 16, tr 16, bl 4, br 16.
- `describedBy`: `Partial<Record<CornerRadiusField, string>>`. The id of the error or hint text the host app sets for each field. Sets aria-describedby on the field input.
- `disabled`: `| boolean
    | Partial<Record<'radius' | 'smoothing' | 'independent' | 'tl' | 'tr' | 'bl' | 'br', boolean>>`, default `false`. true disables every control; a record disables the named fields.
- `independent`: `boolean`. Controlled independent-corners state.
- `invalid`: `CornerRadiusFieldFlags`. Fields the host app marks invalid, for example after a rejected commit or for a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. Its draft and value stay. Separate from a rejection the component tracks itself when onFieldCommit returns false.
- `labels`: `CornerRadiusLabels`, required. Every accessible name and the mixed text. Required, with no built-in English text. Keys: radius, smoothing, topLeft, topRight, bottomLeft and bottomRight label the fields. independent labels the toggle. mixed is the placeholder for mixed values.
- `limits`: `Partial<Record<CornerRadiusDraftField, CornerRadiusLimit>>`. Min, max and step for each field, keyed by field name: radius, smoothing, tl, tr, bl, br. Radius and corner fields default to a minimum of 0. Smoothing defaults to 0 to 100. A typed value outside the range reports a range error in release mode and is clamped in live mode.
- `mixed`: `| Partial<Record<'radius' | 'smoothing' | 'independent' | 'tl' | 'tr' | 'bl' | 'br', boolean>>`. Fields whose selection values differ; each shows labels.mixed instead of a value. Text fields show it as the placeholder, and the toggle sets aria-pressed to "mixed". It never shows the first value instead.
- `preview`: `boolean`, default `false`. Shows the preview stage above the fields.
- `readOnly`: `| Partial<Record<'radius' | 'smoothing' | 'independent' | 'tl' | 'tr' | 'bl' | 'br', boolean>>`. Fields being written or held by another window.
- `unit`: `string | null`, default `px`. Suffix of the radius and corner fields. Defaults to "px". Pass null for none.
- `value`: `CornerRadiusValue`. Controlled value. radius is the all-corners value; corners holds the four individual values.

## Events

- `onDraftChange(CornerRadiusDraft)`: a numeric field text changes. The payload follows NumberField: error is empty, syntax or range, and dirty is true while the text differs from the committed value. field names the field.
- `onFieldBlur({ field: CornerRadiusField; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so the host app keeps the reservation and the selection guard.
- `onFieldCommit(CornerRadiusChange)`: Exactly one field commits (valid Enter or blur, release of a scrub, an arrow step, a discrete choice). Raised before onValueChange. The handler may return false to reject: the component keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: CornerRadiusField; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). The host app takes the field reservation here. Not raised while the field is reserved or disabled.
- `onIndependentChange(boolean)`: the toggle is pressed
- `onPreviewChange(CornerRadiusValue | null)`: commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release. The preview stage follows it, so the shape updates while scrubbing.
- `onValueChange(CornerRadiusValue)`: any field commits; changing radius sets all four corners to the same value

## Keyboard

- `Tab`: radius, smoothing, independent, then the four corner fields in DOM order
- `ArrowUp / ArrowDown`: step the focused field (Shift ×10)

## Pointer and motion

- scrub any label horizontally
- pressing the independent toggle shows or hides the corner grid; the preview switches between one radius and four

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Each field has an aria-label; the glyphs are aria-hidden.
- The corner grid is added to the tab order only while shown.

## Example

Corner radius:

```tsx
const labels: CornerRadiusLabels = {
  radius: 'Corner radius',
  smoothing: 'Corner smoothing',
  independent: 'Independent corners',
  topLeft: 'Top left',
  topRight: 'Top right',
  bottomLeft: 'Bottom left',
  bottomRight: 'Bottom right',
  mixed: 'Mixed',
};

<CornerRadius preview defaultIndependent labels={labels} />
```

## Related

Built from [icon-button](icon-button.md), [number-field](number-field.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
