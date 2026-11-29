# Textarea

> Enter free text longer than one line in a form, such as a description or a note.

- Import: `import { Textarea } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add textarea`
- Id: `textarea`, category form
- Roles: `input.text`
- Placement: form, overlay, end, card
- Also known as: multiline, text area, comment box, notes, description field, reply field

## When to use

- Put the character count in the Field so it sits in the label row.
- Use Composer, not Textarea, for a chat prompt with send, attach or mode controls.
- Often placed with [field](field.md).

## When not to use

- Use [input](input.md) instead when the value fits on one line.
- Use [composer](composer.md) instead when it is the prompt box of an agent conversation with send, attachments and a model.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft, outline*, ghost. outline = surface fill + 1px tone edge (border when neutral; hover steps a neutral edge to border-strong); subtle = the soft fill plus a 1px tone edge (border when neutral), for a soft field that needs a boundary; soft = tone wash fill (surface-muted when neutral), no edge;; ghost = no face until hover. Focus never changes the fill and never draws a grey edge: it keeps the resting edge and adds the focus ring.
- `size`: xs, sm, md*, lg.

## Props of `Textarea`

- `containerClassName`: `string`. Class names for the outer container.
- `defaultValue`: `string`. Uncontrolled initial value.
- `disabled`: `boolean`, default `false`. Disables the control; disabled fill, edge and text.
- `invalid`: `boolean`, default `false`. Danger edge; also taken from an enclosing Field with an error. Dropped while disabled.
- `maxLength`: `number`. Native limit. Show the count through Field.count.
- `placeholder`: `string`. Placeholder text (text-tertiary).
- `readOnly`: `boolean`. Inset fill, secondary text.
- `rows`: `number`, default `3`. Native rows; the 92px minimum height wins when rows is small.
- `value`: `string`. Controlled value.

## Events

- `onValueChange(string)`: the text changes

## Keyboard

- `Enter`: insert a line break (never submits)
- `Tab`: moves focus out

## Pointer and motion

- the control fills the container, so pressing anywhere in the text area focuses it
- the resize handle drags vertically only

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Wrap in Field for the label, hint, count and error wiring (htmlFor, aria-describedby).
- A character count is not live-announced on every keystroke; announce only on reaching the limit.
- Forced colours (Windows high contrast): the field gets a CanvasText border and, on focus, a Highlight outline, since the browser drops the box-shadow edges there.

## Example

Textarea:

```tsx
<div className="grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--spacing-control-xl))] gap-16">
  <Field
    label="Description"
    count="58 / 200"
    hint="Shown to the agent as guidance when it edits this component."
  >
    <Textarea
      maxLength={200}
      rows={3}
      defaultValue="Primary call to action. Use once per view, never stacked."
    />
  </Field>
</div>
```

## Related

Built from [field](field.md), [input](input.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- It owns its focus look: do not add a focus ring around it.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
