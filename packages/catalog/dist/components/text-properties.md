# TextProperties

> The text section of an inspector: weight and size, line height, letter spacing, alignment, resizing and case.

- Import: `import { TextProperties } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add text-properties`
- Id: `text-properties`, category inspector
- Roles: `property.editor`, `property.panel`
- Placement: inspector
- Also known as: typography, font size, line height, letter spacing, text align, text style, type settings

## When to use

- Pass the style run count; with several runs a notice says the controls apply to the whole layer.
- Often placed with [font-options](font-options.md), [combobox](combobox.md), [side-panel](side-panel.md).

## When not to use

- Use [font-options](font-options.md) instead when editing variable axes and OpenType features.
- Use [combobox](combobox.md) instead when picking the font family, which sits above this section.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: ghost*, soft, outline, solid. Section container: ghost = none (the default; the inspector panel draws the surface); soft = neutral.well fill; outline = 1px border.subtle hairline; solid = surface.raised fill. The three containers pad 12px.
- `radius`: none*, xs, sm, md, lg, xl. Container corner. none (the default) gives square corners.
- `size`: xs, sm, md*, lg.

## Props of `TextProperties`

- `children`: `ReactNode`. Extra rows your code adds after the case row, for example a typography details popover, variable font, or OpenType controls. They are spaced by the same gap, are not covered by the field events, and render nothing by default.
- `clearable`: `Partial<Record<'lineHeight' | 'letterSpacing', boolean>>`. Applies to line height and letter spacing. A blank draft commits null (the automatic value) instead of an empty error. A null value shows labels.auto as the placeholder, not Mixed. Other numeric fields keep a blank as an empty draft.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): values commit as they change. release: every numeric field uses the NumberField value model, and each continuous gesture commits once.
- `defaultValue`: `TextPropertiesValue`, default `{"weight":"Semibold","size":28,"lineHeight":120,"letterSpacing":-2,"align":"left","valign":"middle","resize":"fixed","case":"none"}`. Uncontrolled initial properties.
- `describedBy`: `Partial<Record<TextPropertiesField, string>>`. The id of your error or hint text for each field. Sets aria-describedby on the field input.
- `disabled`: `| boolean
    | Partial<
        Record<
          | 'weight'
          | 'size'
          | 'lineHeight'
          | 'letterSpacing'
          | 'italic'
          | 'align'
          | 'valign'
          | 'resize'
          | 'case',
          boolean
        >
      >`, default `false`. true disables every control; a record disables the named fields. The Details button is disabled only when disabled is true.
- `invalid`: `TextPropertiesFieldFlags`. Fields your code marks as invalid, for example after it rejects a commit, or a bound value that needs an explicit local edit. Sets aria-invalid="true", data-invalid and the danger edge on that field only. The draft and value stay. This is separate from the rejection the part tracks itself when onFieldCommit returns false.
- `labels`: `TextPropertiesLabels`, required. Every text and accessible name; no English default. The example values: "Font weight", Size, "Line height", "Letter spacing", Align left, Align center, Align right, Justify, Top, Middle, Bottom, Fixed, Auto H, Auto W, Truncate, As typed, Uppercase, Lowercase, Title case with the samples Aa, AA, aa, Ab, Details, the notice "This text has N style runs. Changes apply to the whole layer." and Mixed.
- `limits`: `Partial<Record<TextPropertiesDraftField, TextPropertiesLimit>>`. Per-field range and step from your code (for example, a size is 0 or more, and letter spacing steps 0.1). A typed value outside the range is a range error in release mode and is clamped on commit in live mode.
- `mixed`: `| Partial<
        Record<
          | 'weight'
          | 'size'
          | 'lineHeight'
          | 'letterSpacing'
          | 'italic'
          | 'align'
          | 'valign'
          | 'resize'
          | 'case',
          boolean
        >
      >`. Fields whose selection values differ; each shows labels.mixed in place of a value (text fields as placeholder, toggles with aria-pressed "mixed", selects as the select value) and never a substituted first value. A mixed weight shows the mixed text in the weight select; a mixed segment group has none selected (aria-checked false on every item).
- `noticeStatus`: `'warning' | 'neutral'`, default `warning`. Look of the style-runs notice: warning (default) or neutral.
- `readOnly`: `| Partial<
        Record<
          | 'weight'
          | 'size'
          | 'lineHeight'
          | 'letterSpacing'
          | 'italic'
          | 'align'
          | 'valign'
          | 'resize'
          | 'case',
          boolean
        >
      >`. Fields being written or held by another window.
- `showDetails`: `boolean`, default `true`. true (default) shows the Details button. false hides it, so supply your own typography details trigger through children.
- `styleRuns`: `number`, default `1`. Number of style runs in the layer; the notice is shown when it is greater than 1.
- `units`: `| { lineHeight?: 'percent' | 'px' | undefined; letterSpacing?: 'percent' | 'px' | undefined }`. The unit of line height and letter spacing: the number is in that unit, and the suffix reads % or px. The host app stores pixels.
- `value`: `TextPropertiesValue`. Controlled text properties. lineHeight and letterSpacing are percentages.
- `weightOptions`: `{ value: string; label: string }[]`. Renders the weight as a Select over these options (role combobox, aria-label labels.weight). Choosing one raises onFieldCommit and onValueChange with the option value. Without it, the weight is a button that raises onWeightClick.

## Events

- `onDetailsClick()`: The Details button is pressed. Your code opens the full typography details (FontOptions).
- `onDraftChange(TextPropertiesDraft)`: The text of a numeric field changes. error is empty, syntax, or range. dirty is true while the text differs from the committed value. field names the field.
- `onFieldBlur({ field: TextPropertiesField; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in it, so your code keeps the reservation and the selection guard.
- `onFieldCommit(TextPropertiesChange)`: Exactly one field commits: a valid Enter or blur, the release of a scrub, an arrow step, or a discrete choice. Raised before onValueChange. The handler may return false to reject. The part then keeps the draft, marks that field invalid until the next edit, Escape, or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: TextPropertiesField; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). Your code takes the reservation for that field here. Not raised while the field is reserved or disabled.
- `onPreviewChange(TextPropertiesValue | null)`: Only with commitMode "release": a scrub or drag is in progress, and the value previews without a commit. The payload is null when the gesture ends or Escape cancels it. onValueChange follows once on release. Only size, line height, and letter spacing scrub.
- `onValueChange(TextPropertiesValue)`: any control commits
- `onWeightClick()`: The weight select is pressed. Your code opens the weight menu.

## Keyboard

- `Tab`: weight, size, line height, letter spacing, alignment groups, resize, case, Details in reading order

## Pointer and motion

- scrub a field label to change its value
- the segmented groups behave as radio groups: one active item each

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Icon-only segments need aria-labels (Align left, Align center, Align right, Justify; Top, Middle, Bottom); the case items use "As typed", "Uppercase", "Lowercase", "Title case" because Aa / AA / aa / Ab are not words.
- The notice has role="note"; it is informative, not an alert.

## Examples

Text properties:

```tsx
const labels: TextPropertiesLabels = {
  weight: 'Font weight',
  size: 'Size',
  lineHeight: 'Line height',
  letterSpacing: 'Letter spacing',
  align: { left: 'Align left', center: 'Align center', right: 'Align right', justify: 'Justify' },
  alignGroup: 'Text alignment',
  valign: { top: 'Top', middle: 'Middle', bottom: 'Bottom' },
  valignGroup: 'Vertical alignment',
  resize: { fixed: 'Fixed', 'auto-h': 'Auto H', 'auto-w': 'Auto W', truncate: 'Truncate' },
  resizeGroup: 'Text resizing',
  case: { none: 'As typed', upper: 'Uppercase', lower: 'Lowercase', title: 'Title case' },
  caseSamples: { none: 'Aa', upper: 'AA', lower: 'aa', title: 'Ab' },
  caseGroup: 'Letter case',
  details: 'Details',
  notice: (styleRuns) => `This text has ${styleRuns} style runs. Changes apply to the whole layer.`,
  mixed: 'Mixed',
};

<TextProperties styleRuns={3} labels={labels} />
```

Notice neutral:

```tsx
const labels: TextPropertiesLabels = {
  weight: 'Font weight',
  size: 'Size',
  lineHeight: 'Line height',
  letterSpacing: 'Letter spacing',
  align: { left: 'Align left', center: 'Align center', right: 'Align right', justify: 'Justify' },
  alignGroup: 'Text alignment',
  valign: { top: 'Top', middle: 'Middle', bottom: 'Bottom' },
  valignGroup: 'Vertical alignment',
  resize: { fixed: 'Fixed', 'auto-h': 'Auto H', 'auto-w': 'Auto W', truncate: 'Truncate' },
  resizeGroup: 'Text resizing',
  case: { none: 'As typed', upper: 'Uppercase', lower: 'Lowercase', title: 'Title case' },
  caseSamples: { none: 'Aa', upper: 'AA', lower: 'aa', title: 'Ab' },
  caseGroup: 'Letter case',
  details: 'Details',
  notice: (styleRuns) => `This text has ${styleRuns} style runs. Changes apply to the whole layer.`,
  mixed: 'Mixed',
};

<TextProperties styleRuns={3} noticeStatus="neutral" labels={labels} />
```

## Related

Built from [button](button.md), [number-field](number-field.md), [picker-trigger](picker-trigger.md), [segmented-control](segmented-control.md), [select](select.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
