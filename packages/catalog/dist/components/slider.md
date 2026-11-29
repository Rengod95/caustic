# Slider

> Set a number on a range by dragging, or step through a few named levels.

- Import: `import { Slider } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add slider`
- Id: `slider`, category form
- Roles: `input.number`, `property.editor`, also fits `input.color`, `choice.single`
- Placement: inspector, form, toolbar, overlay
- Also known as: range slider, range input, fader, scrubber, opacity slider, hue slider, step slider, level picker, effort

## When to use

- Pass label and field for an inspector row with a synced number field. Without them, the slider is the control alone.
- Gradient and alpha tracks show the sampled colour in the thumb; pass thumbColor for the current value.
- Often placed with [number-field](number-field.md), [property-stack](property-stack.md), [section-header](section-header.md), [color-picker](color-picker.md).

## When not to use

- Use [number-field](number-field.md) instead when the exact value matters more than the feel of dragging.
- Use [segmented-control](segmented-control.md) instead when a few levels should all be readable as labels at once.
- Use [channel-slider](channel-slider.md) instead when it edits one channel of a colour inside a colour picker.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid*, soft, outline, ghost, gradient, alpha, ruler, dots, bars. Track. solid = neutral.track bar with the tone solid range (default); soft = the tone soft bar; outline = a 1px tone border edge, no bar fill; ghost = the range alone. Continuous tracks: gradient = any colour ramp (hue, channel), alpha = gradient over a checkerboard, ruler = tick marks with a line thumb. Discrete forms: dots = a radio row of dots, bars = a compact trigger with a three-bar glyph and the level name. Levels use the solid, soft, outline or ghost bar; the continuous tracks always draw solid.
- `tone`: neutral*, success, warning, danger, info. Colour of the range, the ruler line and knob, the filled and current marks, the current dot and the lit bars (neutral, the ink, by default). The thumb stays the control thumb.
- `radius`: none, xs, sm, md, lg, xl. Track corner (the bars button corner for bars). xs (the default) keeps the built-in corner of each track (xs bar, sm gradient / alpha, lg at lg, none ruler, md bars); another value sets it.
- `size`: xs, sm, md*, lg.

## Props of `Slider`

- `commitMode`: `'live' | 'release'`, default `live`. live (default): every slider move raises onValueChange. release: a drag raises onPreviewChange while it moves and onValueChange once on release (a keyboard step or a click on the track commits at once); the field follows the NumberField release contract (invalid text stays a draft).
- `defaultValue`: `number`. Uncontrolled initial value; min by default (with levels: 0).
- `dir`: `'ltr' | 'rtl'`.
- `disabled`: `boolean`, default `false`. Disables the slider (and the field).
- `endLabels`: `[ReactNode, ReactNode]`. Levels: captions under the track ends, e.g. ["Faster","Deeper"].
- `field`: `boolean | SliderFieldOptions`. Adds a NumberField after the slider, synced to the value. An object passes NumberField props (className, size, invalid…) through; value, bounds and the value model come from the Slider.
- `fieldScale`: `number`, default `1`. The field shows value / fieldScale (e.g. 100 shows 17 as 0.17 for OKLCH chroma).
- `form`: `string`.
- `gradient`: `string`. CSS gradient painted on the track for gradient and alpha, e.g. "linear-gradient(90deg, …)".
- `label`: `ReactNode`. Row label in the left column; with levels the caption in the header. A string label also names the slider and the field (aria-label wins for abbreviations such as L, C, H).
- `levels`: `string[]`. Discrete mode: names of the levels, e.g. ["Low","Medium","High","Max"]. The value is the level index; the track snaps to it, draws one mark per level and the header shows the current name. Dots and bars use the names too; without levels they step min..max by step.
- `max`: `number`, default `100`. Upper bound.
- `min`: `number`, default `0`. Lower bound.
- `mixedLabel`: `string`. Placeholder of the field and aria-valuetext of the thumb while mixed. Required whenever mixed can be true; no built-in default.
- `name`: `string`.
- `readOnly`: `boolean`, default `false`. A write is in flight or another window holds the value: the slider is inert and the field readOnly.
- `step`: `number`, default `1`. Keyboard and drag step. Shift+Arrow and PageUp/PageDown move ten steps.
- `thumbColor`: `string`. CSS color shown inside the thumb for gradient and alpha; the color at the current value.
- `unit`: `ReactNode`. Unit suffix in the field (%, °, px).
- `value`: `number | null`. Controlled value (with levels: the level index).

## Events

- `onClick(MouseEvent<HTMLElement, MouseEvent>)`: bars: the button is activated. Your code opens its menu; the value does not change.
- `onDraftChange(NumberFieldDraft)`: the field text changes (NumberField contract); value is in slider units after fieldScale is applied
- `onPreviewChange(number | null)`: commitMode release only: the slider is being dragged; the value in slider units, null when the drag ends
- `onValueChange(number)`: the value changes by drag, click on the track or keyboard
- `onValueCommit(number)`: the user releases the thumb or finishes a keyboard step; a discrete level is chosen

## Keyboard

- `ArrowRight`: +step (levels, dots: next level)
- `ArrowUp`: +step (levels, dots: next level)
- `ArrowLeft`: −step (levels, dots: previous level)
- `ArrowDown`: −step (levels, dots: previous level)
- `Shift+Arrow`: ±10 steps
- `PageUp`: +10 steps (levels: next level)
- `PageDown`: −10 steps (levels: previous level)
- `Home`: min (levels: first level)
- `End`: max (levels: last level)

## Pointer and motion

- drag the thumb or press anywhere on the track to jump and drag
- the thumb face stays put on hover and scales to 1.5 while pressed (soft overshoot, 280ms in, 120ms out); a value bubble rises above it while pressed or keyboard-focused
- row: dragging the slider updates the field live; committing the field (Enter or blur) moves the slider and clamps to min and max
- levels: click or drag on the strip jumps to the nearest level and the fill follows with a spring
- dots: click a dot to choose it; bars: click calls onClick so your code can open its menu. The value does not change.

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The thumb has role=slider; give it aria-label (or aria-labelledby the row label). A string label names the slider and the field.
- The 12px sm thumb sits in a 16px root; extend the hit area with a transparent pseudo-element so the pointer target is at least 24px.
- Color alone must not be the only cue for the value: pair gradient sliders with a numeric field.
- Levels: the strip (control) has role=slider with aria-valuenow = level index, aria-valuetext = level name and a single tab stop.
- Dots: the root has role=radiogroup; each dot is role=radio with aria-label (its level name); the 10px dots extend their hit area to at least 24px.
- Bars: a button with aria-haspopup="menu"; its text names the level, the glyph is aria-hidden.

## Examples

Slider field variants:

```tsx
const rgbHue = 'linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)';

<div className="grid gap-12">
  <Slider label="Opacity" field defaultValue={72} unit="%" />
  <Slider
    label="Hue"
    field
    defaultValue={28}
    max={360}
    unit="°"
    variant="gradient"
    gradient={rgbHue}
    thumbColor="hsl(28 100% 50%)"
  />
  <Slider
    label="Alpha"
    field
    defaultValue={85}
    unit="%"
    variant="alpha"
    gradient="linear-gradient(90deg,transparent,#e2763f)"
  />
  <Slider label="Blur" field defaultValue={24} unit="px" variant="ruler" />
  <div className="text-caption font-semibold leading-18 text-text-tertiary">Sizes</div>
  <div className="flex">
    <Slider aria-label="Small" size="sm" defaultValue={30} />
  </div>
  <div className="flex">
    <Slider aria-label="Medium" defaultValue={50} />
  </div>
  <div className="flex">
    <Slider
      aria-label="Large hue"
      size="lg"
      variant="gradient"
      max={360}
      defaultValue={205}
      gradient={rgbHue}
      thumbColor="hsl(205 100% 50%)"
    />
  </div>
</div>
```

Step slider variants:

```tsx
const levels = ['Low', 'Medium', 'High', 'Max'];

<>
  <Slider
    label="Reasoning effort"
    levels={levels}
    endLabels={['Faster', 'Deeper']}
    defaultValue={2}
  />
  <div className="flex">
    <SegmentedControl aria-label="Quality" defaultValue="3">
      {['1', '2', '3', '4', '5'].map((q) => (
        <SegmentedControlItem key={q} value={q}>
          {q}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </div>
  <div className="flex items-center justify-between">
    <Slider variant="dots" min={1} max={4} defaultValue={2} aria-label="Density" />
    <Slider variant="bars" levels={levels} defaultValue={1} aria-label="Reasoning effort" />
  </div>
</>
```

## Related

Built from [number-field](number-field.md).
Used by [channel-slider](channel-slider.md), [color-picker](color-picker.md), [font-options](font-options.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
