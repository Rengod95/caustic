# EasingCurve

> Edit a cubic-bezier easing by dragging handles on a graph, with the four cubic-bezier control point fields and the duration below it.

- Import: `import { EasingCurve } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add easing-curve`
- Id: `easing-curve`, category inspector
- Roles: `property.editor`, also fits `display.data`, `input.number`
- Placement: inspector, overlay, end
- Also known as: bezier, timing function, transition, animation curve, ease in out, cubic-bezier, motion

## When to use

- About 360px tall (a 280px graph and one field); it never scrolls itself.
- Often placed with [number-field](number-field.md), [dialog](dialog.md).

## When not to use

- No closer alternative is listed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `size`: xs, sm, md*, lg.

## Props of `EasingCurve`

- `commitMode`: `'live' | 'release'`, default `live`. live (default): every move is a commit. release: the duration field uses NumberField release mode, and each continuous gesture commits once. A handle drag previews while it moves and commits on release. Keyboard nudges commit per key press.
- `defaultBezier`: `Bezier`, default `[0.4,0,1,1]`. Initial control points as (x1, y1, x2, y2). Takes precedence over defaultValue.bezier. The example uses (0.2, 0.8, 0.2, 1).
- `defaultValue`: `EasingValue`. Uncontrolled initial value.
- `describedBy`: `Partial<Record<EasingCurveField, string>>`. The id of the error or hint text the host app sets for each field. Sets aria-describedby on the field input.
- `disabled`: `boolean | EasingCurveFieldFlags`, default `false`. true disables the handles and the field; a record disables the named parts.
- `invalid`: `EasingCurveFieldFlags`. Fields the host app marks invalid, for example after a rejected commit or for a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. Its draft and value stay. Separate from a rejection the component tracks itself when onFieldCommit returns false.
- `labels`: `EasingCurveLabels`, required. Every accessible name and the mixed text. Required, with no built-in English text. Example values: "Easing curve", "Easing handle 1", "Easing handle 2", "Duration", "Mixed". handleValueText(x, y) gives text such as "x 0.2, y 0.8".
- `limits`: `| {
        duration?:
          | { min?: number | undefined; max?: number | undefined; step?: number | undefined }
          | undefined;
      }`. Min, max and step for the duration field, passed to its NumberField. A min replaces the built-in minimum of 0. A typed value outside the range reports a range error in release mode and is clamped in live mode.
- `mixed`: `EasingCurveFieldFlags`. Fields whose selection values differ. Each shows labels.mixed in place of a value and never shows the first value instead. A mixed bezier draws no handles and no curve. Dragging on the graph creates one curve for the whole selection.
- `readOnly`: `EasingCurveFieldFlags`. Parts being written or held by another window.
- `value`: `EasingValue`. Controlled easing and duration in ms.

## Events

- `onDraftChange(EasingCurveDraft)`: the duration text changes. Same contract as NumberField onDraftChange.
- `onFieldBlur({ field: EasingCurveField; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it.
- `onFieldCommit(EasingCurveChange)`: Exactly one field commits (valid Enter or blur, release of a scrub, an arrow step). Raised before onValueChange. The handler may return false to reject: the component keeps the draft, marks that field invalid until the next edit, and does not raise onValueChange.
- `onFieldFocus({ field: EasingCurveField; })`: Focus enters a field, or a scrub or drag starts on its label. The host app takes the field reservation here. Not raised while the field is reserved or disabled.
- `onPreviewChange(EasingValue | null)`: commitMode release only: a scrub or drag gesture is in progress, with the value being previewed (not a commit); null when it ends or Escape cancels it. onValueChange follows once on release.
- `onValueChange(EasingValue)`: a handle is dragged or nudged, or the duration commits

## Keyboard

- `Tab`: handle 1, handle 2, x1, y1, x2, y2, duration
- `Arrow keys`: on a handle: move 0.01 (Shift: 0.1); y may reach −0.4 and 1.4
- `Home`: on a handle: x 0
- `End`: on a handle: x 1

## Pointer and motion

- drag a handle; x stays within 0–1, y within −0.4 to 1.4

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Handles are focusable with role="slider" and aria-valuetext "x 0.2, y 0.8".

## Example

Easing curve:

```tsx
const labels: EasingCurveLabels = {
  graph: 'Easing curve',
  handle1: 'Easing handle 1',
  handle2: 'Easing handle 2',
  handleValueText: (x, y) => `x ${x}, y ${y}`,
  bezierFields: [
    'Control point 1 x',
    'Control point 1 y',
    'Control point 2 x',
    'Control point 2 y',
  ],
  duration: 'Duration',
  mixed: 'Mixed',
};

<EasingCurve defaultBezier={[0.2, 0.8, 0.2, 1]} labels={labels} />
```

## Related

Built from [number-field](number-field.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
