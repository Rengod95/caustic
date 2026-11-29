# OtpInput

> Enter a short verification code one character per cell; pasting fills every cell.

- Import: `import { OtpInput } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add otp-input`
- Id: `otp-input`, category form
- Roles: `input.text`
- Placement: form, overlay, page
- Also known as: one-time password, verification code, 2FA, MFA, pin code, pin input, auth code, sign-in code

## When to use

- Six cells split 3–3 is the usual pattern.
- Put where the code was sent and when it can be resent in the Field hint under the group.
- Mark every cell invalid together and keep the message in the Field, not inside a cell.
- Often placed with [field](field.md), [button](button.md), [dialog](dialog.md).

## When not to use

- Use [input](input.md) instead when the code is long, free form or pasted from elsewhere as one string.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, soft, solid, ghost. Cell face (OtpInput passes it to every cell). outline (default) = the surface fill with a 1px border edge; soft = surface.muted, no edge; solid = the surface fill with a 1.5px border-strong edge; ghost = no fill, a 1px bottom rule. Invalid keeps the face of the variant and swaps only the edge to danger (outline and soft 1px, solid 1.5px, ghost a 2px bottom rule); focus adds the ring on top.
- `radius`: none, xs, sm, md*, lg, xl, full. Corner radius of every cell by radius token. Default md. The root is a bare row.
- `size`: xs, sm, md*, lg.

## Props of `OtpInput`

- `autoFocus`: `boolean`, default `false`. Focuses the first empty cell on mount.
- `cellLabel`: `(index: number, length: number) => string`. aria-label of each cell from its 0-based index and the length, so it can be translated. Default `Digit ${index + 1}`.
- `defaultValue`: `string`, default ``. Uncontrolled initial code.
- `disabled`: `boolean`, default `false`. Disables every cell; disabled fill, edge and text.
- `inputMode`: `'numeric' | 'text'`, default `numeric`. numeric accepts digits only; text accepts letters and digits.
- `invalid`: `boolean`, default `false`. Danger border-strong edge on every cell; also taken from an enclosing Field with an error. Dropped while disabled.
- `length`: `number`, default `6`. Number of cells.
- `separatorAfter`: `number`. Insert the dash after this many cells (3 for a 3–3 split). No dash when omitted.
- `value`: `string`. Controlled code (characters, no separators).

## Events

- `onComplete(string)`: every cell is filled
- `onValueChange(string)`: the code changes

## Keyboard

- `0–9`: write the character and move to the next cell
- `Backspace`: clear the cell; on an empty cell move to the previous one and clear it
- `ArrowLeft`: previous cell
- `ArrowRight`: next cell
- `Home`: first cell
- `End`: last cell

## Pointer and motion

- pressing a cell focuses it and selects its character
- pasting a code fills the cells from the focused one and focuses the next empty cell

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The group is labelled (aria-label or aria-labelledby); each cell is "Digit n".
- The first cell has autocomplete="one-time-code" so the platform can fill the whole code.
- Filled cells are not colour alone: they hold the character, and the inversion is a luminance swap visible in both themes. The caret mark is decorative (the cells keep their "Digit n" names); keyboard focus lands on the same cell.
- Group a visible Field label with the group via aria-labelledby; Field with multiControl renders a span label and role="group"; without it Field renders a label element, which targets a single control.

## Example

Otp input:

```tsx
<div className="grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--spacing-control-xl))] justify-items-start gap-16">
  <Field
    multiControl
    label="Verification code"
    hint={
      <>
        Sent to name@example.com.{' '}
        <a href="#" className="text-text">
          Resend in 0:42
        </a>
      </>
    }
  >
    <OtpInput defaultValue="42" separatorAfter={3} />
  </Field>
</div>
```

## Related

Built from [field](field.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
