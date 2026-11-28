# property.editor

> Edit one property of a selected object (inspector controls).

## Components

- [AlignmentPad](../components/alignment-pad.md): Pick where children sit inside an auto-layout frame on a 3×3 grid; the chosen cell also shows the flow direction.
- [AngleDial](../components/angle-dial.md): Set a direction or rotation by dragging a needle around a small dial, next to an angle field.
- [AutoLayout](../components/auto-layout.md): The auto-layout section of an inspector: flow, alignment, gap, distribution, wrap, padding, clip and grid tracks of a frame.
- [ChannelSlider](../components/channel-slider.md): Edit a colour channel by channel in OKLCH, HSL or hex, each track painting the real range of its channel.
- [ConstraintsControl](../components/constraints-control.md): Pin a frame to its parent with a box of pins and two matching selects, plus a note on what resizing will do.
- [CornerRadius](../components/corner-radius.md): Edit the corner radius of a shape: one value, corner smoothing, and four independent corners behind a toggle.
- [EasingCurve](../components/easing-curve.md): Edit a cubic-bezier easing by dragging handles on a graph, with the four cubic-bezier control point fields and the duration below it.
- [FontOptions](../components/font-options.md): Tune a font's variable axes, with a live sample set in the current face.
- [GradientEditor](../components/gradient-editor.md): Edit a gradient on its preview: drag handles and stops, switch linear, radial or angular, set the angle, tune each stop.
- [GridTracks](../components/grid-tracks.md): Edit the columns or rows of a grid layout: one row per track with a size and unit (fr, px, Auto), plus remove and a footer slot for an add Button.
- [InspectorBindings](../components/inspector-bindings.md): Show and edit which design tokens the selected properties are bound to, with unbind, a mixed state and a bind row.
- [NumberField](../components/number-field.md): The value field for numbers: scrub the label, step with arrows, commit on Enter, with empty, locked, read-only and invalid states.
- [PaintWell](../components/paint-well.md): One solid paint in a row: a color swatch, its hex digits and alpha, with token-bound, mixed and invalid looks.
- [PositionSize](../components/position-size.md): The geometry block of an inspector: X and Y, width and height with Fixed, Hug or Fill, ratio lock, rotation and flips.
- [Slider](../components/slider.md): Set a number on a range by dragging, or step through a few named levels.
- [StackRow](../components/stack-row.md): One line of a paint or effect stack: a swatch or icon, a name and detail, an optional opacity field, show and remove.
- [StrokeEditor](../components/stroke-editor.md): Edit a stroke: its paint, weight and position, dash pattern and line cap, and independent widths per side.
- [TextProperties](../components/text-properties.md): The text section of an inspector: weight and size, line height, letter spacing, alignment, resizing and case.

## Also fits

- [ButtonGroup](../components/button-group.md): Keep a row of related plain actions together on a small inset track, like the align bar of an inspector.
- [Checkbox](../components/checkbox.md): Mark options on or off in a form that is saved, with a mixed state for a partly checked set.
- [ColorPicker](../components/color-picker.md): Pick one paint in a popover: a saturation and brightness plane, hue and alpha, eyedropper, hex fields and page swatches.
- [Combobox](../components/combobox.md): Choose from a long list by typing to filter it, inline in a form or from a compact trigger.
- [DatePicker](../components/date-picker.md): Choose a date or a date range in a form, from a field that opens a calendar panel.
- [Field](../components/field.md): Wrap a form control with its label, hint, error or success message, required mark and character count.
- [Input](../components/input.md): Enter or edit one line of text, optionally with a prefix, a suffix or attached add-on segments.
- [PickerTrigger](../components/picker-trigger.md): A field-looking button that shows the current value and opens a picker, menu or popover.
- [Popover](../components/popover.md): A floating panel anchored to an element, with an optional title and close button: compact controls on press.
- [RadioGroup](../components/radio-group.md): Pick exactly one option from a short list that stays visible, as plain form radios.
- [ReadingOrder](../components/reading-order.md): Show and reorder the order a screen reader reads the elements of a frame, flagging items read out of visual order.
- [Select](../components/select.md): Choose one value from a short list, about seven options or fewer, from a field that opens a listbox.
- [Switch](../components/switch.md): Turn a setting on or off with an effect that applies at once, with no save step.
- [ToggleGroup](../components/toggle-group.md): A row of icon toggles that keep state: several on at once, like formatting, or one of a few, like alignment.

## Used in recipes

- [Design editor](../recipes/design-editor.md)
- [Theme and token editor](../recipes/theme-editor.md)

Compare the components before you pick one: read the "When not to use" list of each.
