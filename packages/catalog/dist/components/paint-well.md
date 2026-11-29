# PaintWell

> One solid paint in a row: a color swatch, its hex digits and alpha, with token-bound, mixed and invalid looks.

- Import: `import { PaintWell } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add paint-well`
- Id: `paint-well`, category inspector
- Roles: `input.color`, `property.editor`
- Placement: inspector
- Also known as: fill, fill color, color row, solid paint, color field, opacity

## When to use

- Alpha here is the color alpha. Layer or paint opacity belongs to PropertyStack or StrokeEditor.
- Pressing the well asks your code to open the color picker. The component does not open one itself.
- Often placed with [color-picker](color-picker.md), [property-stack](property-stack.md), [stroke-editor](stroke-editor.md).

## When not to use

- Use [property-stack](property-stack.md) instead when a layer has several paints with order and visibility.
- Use [color-well](color-well.md) instead when only the swatch is needed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft, outline, ghost*. ghost (default) is the bare row. solid is a raised surface panel with a subtle hairline. soft is a muted surface panel with no edge. outline has no fill and a border edge. Every panel insets the row by 6px.
- `radius`: none*, xs, sm, md, lg, xl. Corner radius of the row panel, by radius token. Default none (a bare row).
- `size`: xs, sm, md*, lg.

## Props of `PaintWell`

- `anchor`: `'row' | 'well'`, default `row`. Where the Popover trigger props go when this part is the Popover anchor (through Radix Slot): aria-expanded, aria-haspopup, aria-controls, data-state, onClick, onKeyDown and ref. row (default) puts them on the root. well puts them on the well button only, so the hex and alpha fields stay outside the trigger. Your code keeps its own popover, close guard and read-only state.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): typed values are clamped on commit, and a scrub commits at every step. release: a typed value stays a reported draft and is never clamped or dropped, and a scrub commits once, on release. The hex field keeps an invalid draft and reports it. The alpha field follows NumberField.
- `defaultValue`: `PaintValue`, default `{"hex":"E2763F","alpha":100}`. Initial paint, when uncontrolled.
- `describedBy`: `Partial<Record<'hex' | 'alpha', string>>`. Id of the error or hint text for each field, set by your code (aria-describedby on the field input).
- `detachable`: `boolean`, default `true`. false hides Detach on a bound row. The bound chip and the resolved color stay, and the paint stays read-only until your code turns on local editing.
- `disabled`: `boolean | Partial<Record<PaintWellField, boolean>>`, default `false`. true disables the row. A record disables only the named parts. Disabled changes the color, not the opacity. The well keeps the paint and takes the disabled.border edge (ColorWell aria-disabled). The hex and alpha fields take disabled.fill and disabled.text.
- `invalid`: `boolean | Partial<Record<'hex' | 'alpha', boolean>>`, default `false`. true marks the hex field. A valid hex has 3, 4, 6 or 8 digits. A record marks only the named field, with aria-invalid, data-invalid and the danger edge on that field.
- `invalidMessage`: `ReactNode`. Message shown under the row while the hex draft is invalid in commitMode release. It appears in danger.text and is linked to the hex input with aria-describedby. message is the error text shown when your code sets invalid. invalidMessage follows the draft state itself, so your code does not need to track it.
- `labels`: `PaintWellLabels`, required. All accessible names and the mixed text of the row. The library ships no English defaults. well, hex and alpha are the aria-labels, for example "Fill color", "Fill hex" and "Fill opacity". Your code adds the property name to them. detach is the Detach button name. mixed is the placeholder of the hex and alpha fields while the value is mixed.
- `limits`: `{ alpha?: PaintWellLimit | undefined }`. Range and step of the alpha field.
- `message`: `ReactNode`. Error text for an invalid row.
- `mixed`: `boolean | Partial<Record<'hex' | 'alpha' | 'well', boolean>>`, default `false`. Differing paints in the selection. true marks the well, hex and alpha. A record marks only the named parts, for example a differing hex with the same alpha.
- `readOnly`: `Partial<Record<PaintWellField, boolean>>`. Fields that are being written or held by another window: read-only, aria-busy, no event.
- `token`: `string`. Token path the paint is bound to. Shows the bound chip and Detach.
- `tokenColor`: `string`. CSS color of the bound token, for example "var(--cs-color-surface-inverse)", painted in the well while bound.
- `tokenLabel`: `ReactNode`. Text of the bound chip. Defaults to the token path. Pass the resolved hex so that a bound paint reads like a literal one.
- `value`: `PaintValue`. Controlled paint: hex digits without #, and alpha from 0 to 100.

## Events

- `onDetach()`: Detach is pressed on a bound row.
- `onDraftChange(PaintWellDraft)`: Fires when the hex or alpha text changes. value is the uppercase digits for hex, and the number for alpha. Block a selection change while any draft is invalid or dirty.
- `onFieldBlur({ field: PaintWellField; dirty: boolean; })`: Focus leaves a field after its commit decision. dirty is true while an invalid or uncommitted draft stays in the field. Keep the field read-only, and block a selection change, while dirty is true.
- `onFieldCommit(PaintWellChange)`: Exactly one field commits: a valid Enter or blur, the release of a scrub, an arrow step, or a discrete choice. It is raised before onValueChange. The handler may return false to reject. The part then keeps the draft, marks that field invalid until the next edit, Escape or a new value prop, shows the value prop again for a discrete control, and does not raise onValueChange.
- `onFieldFocus({ field: PaintWellField; })`: Focus enters a field, or a scrub or drag starts on its label (NumberField onScrubStart). Your code should mark that field readOnly here, so outside writes wait. Not raised while the field is read-only or disabled.
- `onPreviewChange(PaintValue | null)`: commitMode release only: a scrub or drag is in progress, with the value being previewed. It is not a commit. The value is null when the gesture ends or Escape cancels it. onValueChange follows once on release. Only the alpha scrub previews.
- `onValueChange(PaintValue)`: Hex or alpha commits a valid value.
- `onWellClick()`: The well is pressed. Your code opens the color picker.

## Keyboard

- `Tab`: well, hex, alpha. When bound, the token chip is not a field, so the order is well, then Detach.
- `Enter`: commits the focused field, or opens the picker from the well

## Pointer and motion

- pressing the well asks your code to open the color picker
- bound: press Detach to turn the token paint into the literal color it resolves to

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Hex and alpha need aria-labels: "Hex" and "Alpha", or the property name, such as "Stroke color", "Shadow color" or "Shadow opacity". The well takes its own label, such as "Fill color".
- The invalid message is linked to the hex input with aria-describedby.

## Example

Paint well control:

```tsx
const labels: PaintWellLabels = {
  well: 'Fill color',
  hex: 'Fill hex',
  alpha: 'Fill opacity',
  detach: 'Detach',
  mixed: 'Mixed',
};

const hint = 'Use 3, 4, 6 or 8 hex digits.';

<div className="flex flex-col gap-8">
  <PaintWell labels={labels} defaultValue={{ hex: 'E2763F', alpha: 100 }} />
  <PaintWell labels={labels} defaultValue={{ hex: '5F4994', alpha: 40 }} />
  <PaintWell
    labels={labels}
    token="accent/solid"
    tokenColor="var(--cs-color-surface-inverse)"
  />
  <PaintWell labels={labels} mixed />
  <PaintWell
    labels={labels}
    invalid
    defaultValue={{ hex: 'E2763', alpha: 100 }}
    message={hint}
  />
</div>
```

## Related

Built from [badge](badge.md), [color-well](color-well.md), [icon-button](icon-button.md), [input](input.md), [number-field](number-field.md).
Used by [stroke-editor](stroke-editor.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
