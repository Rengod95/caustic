# StrokeEditor

> Edit a stroke: its paint, weight and position, dash pattern and line cap, and independent widths per side.

- Import: `import { StrokeEditor } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add stroke-editor`
- Id: `stroke-editor`, category inspector
- Roles: `property.editor`, also fits `property.panel`
- Placement: inspector
- Also known as: border, outline, stroke width, dashed line, line cap, border width

## When to use

- Stroke opacity and colour alpha are separate numbers; keep both apart in your model.
- Often placed with [property-stack](property-stack.md), [paint-well](paint-well.md), [side-panel](side-panel.md), [corner-radius](corner-radius.md).

## When not to use

- Use [property-stack](property-stack.md) instead when a layer carries several stroke paints in a list.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: ghost*, soft, outline, solid. Section container: ghost = none (the default; the inspector panel draws the surface); soft = neutral.well fill; outline = 1px border.subtle hairline; solid = surface.raised fill. The three containers pad 12px.
- `radius`: none*, xs, sm, md, lg, xl. Container corner. none (the default) gives square corners.
- `size`: xs, sm, md*, lg.

## Props of `StrokeEditor`

- `children`: `ReactNode`. Extra rows your code adds after the independent widths block, for example stroke geometry rows. They are spaced by the same gap, are not covered by the field events, and render nothing by default.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): values commit as they change. release: every numeric field uses the NumberField value model, and each continuous gesture commits once. The weight, dash, gap, and side fields and the color paint well follow the same release rules.
- `defaultValue`: `StrokeValue`, default `{"color":{"hex":"2B1D14","alpha":100},"weight":1.5,"position":"center","dash":8,"gap":4,"cap":"round","independent":true,"sides":{"top":2,"right":1,"bottom":4,"left":2}}`. Uncontrolled initial stroke.
- `describedBy`: `Partial<Record<StrokeEditorField, string>>`. The id of your error or hint text for each field. Sets aria-describedby on the field input.
- `disabled`: `boolean | StrokeEditorFlags`, default `false`. true disables every control; a record disables the named fields.
- `invalid`: `StrokeEditorFlags`. Fields your code marks as invalid, for example after it rejects a commit, or a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. The draft and value stay. This is separate from the rejection the part tracks itself when onFieldCommit returns false.
- `labels`: `StrokeEditorLabels`, required. Every text and accessible name of the part and of the PaintWell it composes (color); no English default. The example values: "Stroke color", "Stroke hex", "Opacity", Weight, In, Center, Out, "Stroke details", Dash, Gap, Butt cap, Round cap, Arrow cap, "Independent stroke widths", "Independent widths", Top, Left, Right, Bottom and the letters T, L, R, B.
- `limits`: `| Partial<
        Record<
          'weight' | 'dash' | 'gap' | 'miterLimit' | 'opacity' | keyof StrokeSides,
          StrokeEditorLimit
        >
      >`. Per-field range and step from your code. A typed value outside the range is a range error in release mode and is clamped on commit in live mode.
- `mixed`: `StrokeEditorFlags`. Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value.
- `readOnly`: `StrokeEditorFlags`. Fields being written or held elsewhere: read-only, aria-busy, no event.
- `value`: `StrokeValue`. Controlled stroke.

## Events

- `onDetailsClick()`: The details button is pressed.
- `onDraftChange(StrokeEditorDraft)`: The text of a numeric field changes. error is empty, syntax, or range. dirty is true while the text differs from the committed value. field names the field. The color paint well drafts are forwarded with field color and the PaintWell payload under draft. For dashPattern, the text is the comma list, value is number[] or null, and error is empty, syntax, or range (a negative length, or no length above 0).
- `onFieldBlur({ field: StrokeEditorField; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so your code keeps the reservation and the selection guard.
- `onFieldCommit(StrokeChange)`: Exactly one field commits: a valid Enter or blur, the release of a scrub, an arrow step, or a discrete choice. Raised before onValueChange. The handler may return false to reject. The part then keeps the draft, marks that field invalid until the next edit, Escape, or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: StrokeEditorField; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). Your code takes the reservation for that field here. Not raised while the field is reserved or disabled.
- `onPreviewChange(StrokeValue | null)`: Only with commitMode "release": a scrub or drag is in progress, and the value previews without a commit. The payload is null when the gesture ends or Escape cancels it. onValueChange follows once on release.
- `onValueChange(StrokeValue)`: any control commits; with independent off, weight is the single width

## Keyboard

- `Tab`: color, hex, opacity, weight, position, details, dash, gap, caps, join, layer opacity, miter limit, independent, side fields

## Pointer and motion

- the dash and gap fields redraw the preview line live
- turning independent widths on shows the four side fields (values start from the weight); turning it off hides them

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The cap and position segments are radio groups; icon-only cap items need aria-labels (Butt cap, Round cap, Arrow cap).
- The side fields are labelled Top / Left / Right / Bottom; the box is decorative (aria-hidden).

## Example

Stroke:

```tsx
const labels: StrokeEditorLabels = {
  color: {
    well: 'Stroke color',
    hex: 'Stroke hex',
    alpha: 'Opacity',
    detach: 'Detach',
    mixed: 'Mixed',
  },
  weight: 'Weight',
  positionGroup: 'Stroke position',
  position: { inside: 'In', center: 'Center', outside: 'Out' },
  details: 'Stroke details',
  dash: 'Dash',
  gap: 'Gap',
  capsGroup: 'Line cap',
  caps: { butt: 'Butt cap', round: 'Round cap', arrow: 'Arrow cap' },
  independent: 'Independent stroke widths',
  independentSwitch: 'Independent widths',
  sidesGroup: 'Side widths',
  sides: { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' },
  sidesShort: { top: 'T', right: 'R', bottom: 'B', left: 'L' },
  mixed: 'Mixed',
};

<StrokeEditor labels={labels} />
```

## Related

Built from [icon-button](icon-button.md), [input](input.md), [number-field](number-field.md), [paint-well](paint-well.md), [segmented-control](segmented-control.md), [switch](switch.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
