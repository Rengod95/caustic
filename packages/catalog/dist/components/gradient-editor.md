# GradientEditor

> Edit a gradient on its preview: drag handles and stops, switch linear, radial or angular, set the angle, tune each stop.

- Import: `import { GradientEditor, GradientEditorStrip } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add gradient-editor`
- Id: `gradient-editor`, category inspector
- Roles: `input.color`, `property.editor`
- Placement: inspector, overlay, end
- Also known as: color stops, linear gradient, radial gradient, conic gradient, angular, gradient picker

## When to use

- Use commitMode "release" so a drag on the preview, strip or dial is one undo step.
- Often placed with [color-picker](color-picker.md), [paint-well](paint-well.md), [property-stack](property-stack.md), [angle-dial](angle-dial.md).

## When not to use

- Use [color-picker](color-picker.md) instead when the paint is a single flat colour.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `mixed`: true, false*.
- `size`: xs, sm, md*, lg.

## Props of `GradientEditor`

- `children`: `ReactNode`. Extra rows your code adds at the end of the stops column, after Start & end, spaced by the same gap. Examples: a details popover trigger, size limits, points, arcs, or a transform matrix. They are not covered by the field events, and they render nothing by default.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): each step commits at once, including each step of a drag. release: every numeric field uses the NumberField value model, and each continuous gesture commits once. A handle, dot, strip handle, or dial drag previews while it runs and commits on release. In release mode, keyboard moves commit on each key press.
- `defaultSelected`: `number`, default `1`. Uncontrolled selected stop index. Defaults to 1, the middle stop of the default gradient.
- `defaultValue`: `GradientEditorValue`, default `{"type":"linear","start":{"x":15,"y":50},"end":{"x":85,"y":50},"stops":[{"position":0,"color":"#E2763F"},{"position":52,"color":"#F4C26B"},{"position":100,"color":"#5F4994"}]}`. Uncontrolled initial gradient. The default is a linear gradient with three stops.
- `describedBy`: `| Partial<
        Record<GradientEditorField | `stopPosition:${number}` | `stopColor:${number}`, string>
      >`. The id of your error or hint text for each field. Sets aria-describedby on the field input.
- `disabled`: `| boolean
    | Partial<
        Record<
          | 'type'
          | 'start'
          | 'end'
          | 'angle'
          | 'stopPosition'
          | 'stopColor'
          | 'stops'
          | 'startX'
          | 'startY'
          | 'endX'
          | 'endY',
          boolean
        >
      >`, default `false`. true disables every control; a record disables the named fields (stops covers add and remove).
- `invalid`: `| Partial<
        Record<GradientEditorField | `stopPosition:${number}` | `stopColor:${number}`, boolean>
      >`. Fields your code marks as invalid, for example after it rejects a commit, or a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. The draft and value stay. This is separate from the rejection the part tracks itself when onFieldCommit returns false.
- `labels`: `GradientEditorLabels`, required. Every text and accessible name of the part and of the parts it composes (GradientEditor.Strip stop names, AngleDial name and value text, the stop row paint wells and hex fields); no English default. The example values: "Gradient start, drag to move", "Gradient end, drag to set angle and length", Linear, Radial, Angular, Angle, "Rotate 90°", Flip, Stops, "Add stop", Stop N, Position, Color, "Remove stop", "Start & end", Start X, Start Y, End X, End Y, X1, Y1, X2, Y2, and radiusReadout "r 281px". The angle readout is a number followed by the degree sign.
- `limits`: `| Partial<
        Record<
          'angle' | 'stopPosition' | 'startX' | 'startY' | 'endX' | 'endY',
          GradientEditorLimit
        >
      >`. Per-field range and step from your code. A typed value outside the range is a range error in release mode and is clamped on commit in live mode.
- `readOnly`: `| Partial<
        Record<
          | 'type'
          | 'start'
          | 'end'
          | 'angle'
          | 'stopPosition'
          | 'stopColor'
          | 'stops'
          | 'startX'
          | 'startY'
          | 'endX'
          | 'endY',
          boolean
        >
      >`. Fields being written or held by another window.
- `reorderStops`: `boolean`, default `true`. true (default) re-sorts the stops by position after an edit. false keeps their order and clamps a stop position between its neighbors, so a stop index keeps identifying the same stop.
- `selected`: `number`. Controlled index of the selected stop.
- `showTypeSwitch`: `boolean`, default `true`. true (default) shows the Linear / Radial / Angular switch. false hides it. Pick the paint type in a select above the editor instead; that select can also offer Diamond.
- `value`: `GradientEditorValue`. Controlled gradient. start and end are percentages of the preview box; stops are position 0–100 and a CSS color.
- `variant`: `'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'`, default `outline`. Style of every inner field (see variants). The same styles apply to NumberField and Input.

## Events

- `onSelectedChange(number)`: A stop is selected by its dot, strip handle, or row, or after an add.
- `onDraftChange(GradientEditorDraft)`: The text of a numeric field changes. error is empty, syntax, or range. dirty is true while the text differs from the committed value. field names the field. For a stop row, the payload also carries index. The hex draft of a stop uses field stopColor, and value is the uppercase digits (a string).
- `onFieldBlur({ field: GradientEditorField; index?: number | undefined; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so your code keeps the reservation and the selection guard.
- `onFieldCommit(GradientChange)`: Exactly one field commits: a valid Enter or blur, the release of a scrub, an arrow step, or a discrete choice. Raised before onValueChange. The handler may return false to reject. The part then keeps the draft, marks that field invalid until the next edit, Escape, or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: GradientEditorField; index?: number | undefined; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). Your code takes the reservation for that field here. Not raised while the field is reserved or disabled.
- `onPreviewChange(GradientEditorValue | null)`: Only with commitMode "release": a scrub or drag is in progress, and the value previews without a commit. The payload is null when the gesture ends or Escape cancels it. onValueChange follows once on release. Applies to handle, dot, strip, and dial drags.
- `onValueChange(GradientEditorValue)`: A handle, a dot, the strip, the type switch, the angle controls, a stop row, or a Start & end field changes the gradient.

On `GradientEditorStrip`:
- `onStopsChange(GradientStop[])`: 

## Keyboard

- `Arrow keys`: on a handle: move it 1 % (Shift: 10 %); on a strip stop: move it 1 % along the strip (Shift, PageUp / PageDown: 10 %; Home / End: 0 / 100 %)
- `Tab`: handles, strip stops, type, dial, angle field, rotate, flip, add, rows, Start & end fields
- `Enter`: on the summary: toggle the Start & end section

## Pointer and motion

- drag the start or end handle; Shift snaps the axis angle to 15° steps (the other handle stays fixed)
- drag a diamond along the axis to move its stop; the position is rounded to whole percent and clamped to 0–100
- press the strip to add a white stop; stops can never be reduced below two (the remove buttons are disabled)
- the angle field, the dial and rotate rotate the end handle around the axis midpoint keeping its length; flip swaps start and end
- type: Linear = linear-gradient along the axis; Radial = circle with the axis length as radius at the start; Angular = conic from the axis angle at the start
- editing a row position or hex re-sorts and repaints; pressing a row selects its stop (also selected on the preview and the strip)

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Handles are sliders with arrow-key movement and a clear aria-label; their aria-valuetext reads the coordinates ("15 %, 50 %").
- The preview is illustrative: every value is also available as a labelled field (angle, positions, hex, start and end), so the pointer is never the only way to edit.
- The readout is aria-hidden; the angle field carries the value.
- The stop dots are 14px, below the 24px target; the rows and the strip handles are the larger targets.
- Each strip handle is role="slider" with aria-label "Stop 1", "Stop 2"…, aria-valuenow = position and aria-valuetext "52 %, #F4C26B". Handles are 18 × 22px, below 24px; the stop rows repeat every stop with fields.

## Examples

Gradient editor:

```tsx
const labels: GradientEditorLabels = {
  handleStart: 'Gradient start, drag to move',
  handleEnd: 'Gradient end, drag to set angle and length',
  handleValueText: (x, y) => `${x} %, ${y} %`,
  typesGroup: 'Gradient type',
  types: { linear: 'Linear', radial: 'Radial', angular: 'Angular' },
  dial: 'Angle',
  dialValueText: (degrees) => `${degrees} degrees`,
  angle: 'Angle',
  rotate: 'Rotate 90°',
  flip: 'Flip',
  stops: 'Stops',
  add: 'Add stop',
  stop: (n) => `Stop ${n}`,
  position: 'Position',
  color: 'Color',
  remove: 'Remove stop',
  details: 'Start & end',
  startX: 'Start X',
  startY: 'Start Y',
  endX: 'End X',
  endY: 'End Y',
  startXShort: 'X1',
  startYShort: 'Y1',
  endXShort: 'X2',
  endYShort: 'Y2',
  radiusReadout: (px) => `r ${px}px`,
  mixed: 'Mixed',
};

<GradientEditor defaultSelected={1} labels={labels} />
```

Gradient strip part:

```tsx
const labels: GradientEditorLabels = {
  handleStart: 'Gradient start, drag to move',
  handleEnd: 'Gradient end, drag to set angle and length',
  handleValueText: (x, y) => `${x} %, ${y} %`,
  typesGroup: 'Gradient type',
  types: { linear: 'Linear', radial: 'Radial', angular: 'Angular' },
  dial: 'Angle',
  dialValueText: (degrees) => `${degrees} degrees`,
  angle: 'Angle',
  rotate: 'Rotate 90°',
  flip: 'Flip',
  stops: 'Stops',
  add: 'Add stop',
  stop: (n) => `Stop ${n}`,
  position: 'Position',
  color: 'Color',
  remove: 'Remove stop',
  details: 'Start & end',
  startX: 'Start X',
  startY: 'Start Y',
  endX: 'End X',
  endY: 'End Y',
  startXShort: 'X1',
  startYShort: 'Y1',
  endXShort: 'X2',
  endYShort: 'Y2',
  radiusReadout: (px) => `r ${px}px`,
  mixed: 'Mixed',
};

<div className="w-392">
  <GradientEditor.Strip
    stopLabel={labels.stop}
    stops={[
      { position: 0, color: '#E2763F' },
      { position: 52, color: '#F4C26B' },
      { position: 100, color: '#5F4994' },
    ]}
    selected={1}
  />
</div>
```

## Related

Built from [angle-dial](angle-dial.md), [color-well](color-well.md), [icon-button](icon-button.md), [input](input.md), [number-field](number-field.md), [segmented-control](segmented-control.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
