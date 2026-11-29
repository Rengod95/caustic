# Field

> Wrap a form control with its label, hint, error or success message, required mark and character count.

- Import: `import { Field } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add field`
- Id: `field`, category form
- Roles: `layout.form`, also fits `feedback.inline`, `property.editor`
- Placement: form, overlay, inspector, card
- Also known as: form field, form item, label, helper text, validation message, error text, fieldset, form control

## When to use

- Mark only the less common case: necessity="required" (danger asterisk) or necessity="optional" ("Optional" text). Do not combine the two.
- Errors say what to fix; a success message confirms in one short line.
- Use multiControl to label a set of controls such as OTP cells or radios.
- Often placed with [input](input.md), [textarea](textarea.md), [select](select.md), [combobox](combobox.md), [date-picker](date-picker.md), [otp-input](otp-input.md).

## When not to use

- No closer alternative is listed.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `size`: xs, sm, md*, lg.

## Props of `Field`

- `children`: `ReactNode`.
- `controlId`: `string`. Control id; generated when omitted.
- `count`: `ReactNode`. Character count or other label-row meta.
- `disabled`: `boolean`, default `false`. Disables the control.
- `error`: `ReactNode`. Error message with a circle-alert icon; sets invalid on the control.
- `hint`: `ReactNode`. Help text.
- `hintIcon`: `ReactNode`. Icon before the hint text. Success and error add their own icon.
- `label`: `ReactNode`. Visible label.
- `multiControl`: `boolean`, default `false`. The field labels a set of controls (OTP cells, radios, a pair of inputs) instead of one: the root gets role="group" and aria-labelledby, the label is a span, and the single-control id wiring is skipped.
- `necessity`: `'required' | 'optional'`. One choice, never both. required: a danger-coloured * after the label and aria-required on the control. optional: the optionalLabel mark after the label. Unset: no mark.
- `optionalLabel`: `string`. Text of the optional mark (e.g. "Optional"). Required, and only allowed, when necessity is optional (a discriminated union); no built-in default.
- `optionalPlacement`: `'label' | 'row'`, default `label`. Where the optional mark sits. label (default): inside the label element, read as part of the label. row: a sibling after the label in the label row, outside the label element, so the control name stays the label alone.
- `overLimit`: `boolean`, default `false`. Colours the count danger.text when the limit is exceeded.
- `success`: `ReactNode`. Success message with a check icon (success.text). Ignored when error or warning is set.
- `variant`: `'solid' | 'subtle' | 'soft' | 'outline' | 'ghost'`. Face of the control inside the field: solid, subtle, soft, outline or ghost. An Input, Textarea, Select or NumberField that sets no variant of its own takes it; one that does keeps its own. The hint and the messages do not change with it. Unset = each control keeps its default face (outline).
- `warning`: `ReactNode`. Warning message with a triangle-alert icon (warning.text). Does not set invalid; ignored when error is set.

## Accessibility

- The error message has role="alert", so a screen reader announces it when it appears. The success message and the hint stay silent; they are read through aria-describedby when the control is focused.
- The optional mark text is the optionalLabel prop (only with necessity="optional"); there is no built-in text. The example passes "Optional".
- The control receives id, aria-describedby (hint, success or error), aria-invalid and aria-required from context.
- multiControl: the label is not a label element; the group is named through aria-labelledby.
- Colour is never the only signal: success and error carry an icon and text.

## Examples

Anatomy:

```tsx
const col = 'grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--spacing-control-xl))] gap-16';

<div className={col}>
  <Field
    label="Project name"
    necessity="required"
    count="9 / 40"
    hint="Shown in the share link and the browser tab."
  >
    <Input defaultValue="Quarterly plan" maxLength={40} />
  </Field>
  <Field label="Website" necessity="optional" optionalLabel="Optional">
    <Input prefix={<Globe className="size-icon-sm" />} placeholder="https://" />
  </Field>
  <Field label="Workspace URL" error="Use lowercase letters, numbers and dashes.">
    <Input defaultValue="quarterly plan" />
  </Field>
  <Field label="Workspace URL" warning="Uppercase letters are lowered in the link.">
    <Input defaultValue="Quarterly-Plan" />
  </Field>
  <Field label="Workspace URL" success="quarterly-plan is available.">
    <Input
      defaultValue="quarterly-plan"
      suffix={<CircleCheck className="size-icon-sm text-success-text" />}
    />
  </Field>
</div>
```

Variants:

```tsx
const col = 'grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--spacing-control-xl))] gap-16';

<div className={col}>
  {(['solid', 'subtle', 'soft', 'outline', 'ghost'] as const).map((v) => (
    <Field key={v} variant={v} label={v} hint="The hint stays the same in every variant.">
      <Input defaultValue="Quarterly plan" />
    </Field>
  ))}
  <Field variant="soft" label="Description" hint="Textarea takes the Field variant too.">
    <Textarea defaultValue="A payments dashboard." rows={2} />
  </Field>
  <Field variant="soft" label="Plan" hint="So does Select.">
    <Select defaultValue="team">
      <SelectOption value="team">Team</SelectOption>
      <SelectOption value="free">Free</SelectOption>
    </Select>
  </Field>
</div>
```

More examples: Sizes. Read them with `npx @caustic-ui/cli show field --depth full`.

## Related

Used by [combobox](combobox.md), [date-picker](date-picker.md), [input](input.md), [number-field](number-field.md), [number-stepper](number-stepper.md), [otp-input](otp-input.md), [select](select.md), [tag-input](tag-input.md), [textarea](textarea.md).

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
