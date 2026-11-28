# Input

> Enter or edit one line of text, optionally with a prefix, a suffix or attached add-on segments.

- Import: `import { Input } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add input`
- Id: `input`, category form
- Roles: `input.text`, also fits `property.editor`
- Placement: form, toolbar, inspector, overlay, inline
- Also known as: text field, text box, textfield, search field, url field, input group, email field, hex code, color code, hex color

## When to use

- Put the label, hint and error in a Field around it; the input itself shows one danger edge only.
- For a hex colour use prefix="#" (or a swatch) with uppercase digits; the useHexInput hook holds the draft and commit.
- Often placed with [field](field.md), [button](button.md), [icon-button](icon-button.md), [kbd](kbd.md).

## When not to use

- Use [textarea](textarea.md) instead when the text may run longer than one line.
- Use [number-field](number-field.md) instead when the value is a number with a unit, steps or scrubbing.
- Use [combobox](combobox.md) instead when the text should be matched against a list of suggestions.
- Use [paint-well](paint-well.md) instead when the hex sits with a swatch and alpha in a fill row.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, subtle, soft, outline*, ghost. Emphasis (default = outline). outline = surface fill and a 1px border hairline (the form field); subtle = the soft fill plus a 1px tone edge (border when neutral), for a soft field that needs a boundary; soft = muted grey fill, no edge (the field that reads on a grey panel, which outline cannot do; xs makes it the 32px inspector field).
- `addons`: true, false*.
- `size`: xs, sm, md*, lg.

## Props of `Input`

- `containerClassName`: `string`. Class names for the outer field container.
- `defaultValue`: `string | number | readonly string[]`. Uncontrolled initial value (native).
- `disabled`: `boolean`, default `false`. Disables the control.
- `invalid`: `boolean`, default `false`. Danger edge; also taken from an enclosing Field with an error. Dropped while disabled.
- `prefix`: `ReactNode`. Leading content.
- `readOnly`: `boolean`. Inset fill, secondary text.
- `suffix`: `ReactNode`. Trailing content.
- `value`: `string | number | readonly string[] | null`, default ``. Controlled value (native).

## Events

- `onValueChange(string)`: the text changes

## Pointer and motion

- pressing anywhere in the container focuses the control

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Wrap in Field for the label, hint and error wiring (htmlFor, aria-describedby).
- Add-ons are decorative context for the label; repeat their meaning in the Field label or hint when it matters (“Custom domain”).

## Examples

Text fields:

```tsx
<div className="grid gap-10">
  <Field label="Project name"><Input defaultValue="Quarterly plan" /></Field>
  <Field label="Search"><Input prefix={<Search />} placeholder="Tokens, layers, components" suffix={<Kbd>⌘K</Kbd>} /></Field>
  <Field label="Token name" error="Use lowercase and slashes, like accent/solid."><Input defaultValue="Accent Solid" /></Field>
</div>
```

Input variants:

```tsx
const col = 'grid w-full max-w-[calc(var(--cs-size-dialog-md)-var(--spacing-control-xl))] gap-16';

<div className={col}>
  <Field label="Email"><Input type="email" defaultValue="mina@example.com" prefix={<Mail className="size-icon-sm" />} /></Field>
  <Field label="Custom domain"><Input addons prefix="https://" suffix=".co" defaultValue="design-team" /></Field>
  <Field label="Password" success="Strong, 10 characters">
    <Input type="password" defaultValue="lagoon-205" prefix={<Lock className="size-icon-sm" />} suffix={<IconButton label="Show password" size="xs"><Eye /></IconButton>} />
  </Field>
  <Field label="Search">
    <Input defaultValue="button" prefix={<Search className="size-icon-sm" />} suffix={<><IconButton label="Clear" size="xs"><CircleX /></IconButton><Kbd>⌘K</Kbd></>} />
  </Field>
  <div className="grid grid-cols-[auto_1fr] items-end gap-16">
    <Field label="Seats"><NumberStepper defaultValue={8} /></Field>
    <Field label="Budget"><Input defaultValue="2,400" prefix="$" suffix="/ month" /></Field>
  </div>
  <div className="grid gap-16">
    <Field label="Read-only"><Input readOnly defaultValue="ws_8f2a91" aria-label="Workspace ID" suffix={<IconButton label="Copy" size="xs"><Copy /></IconButton>} /></Field>
    <Field label="Disabled"><Input disabled defaultValue="Locked by admin" aria-label="Disabled field" /></Field>
  </div>
</div>
```

More examples: Hex fields; Inspector fields; Input group addons. Read them with `npx @caustic/cli show input --depth full`.

## Related

Built from [field](field.md).
Used by [channel-slider](channel-slider.md), [color-picker](color-picker.md), [combobox](combobox.md), [gradient-editor](gradient-editor.md), [number-field](number-field.md), [number-stepper](number-stepper.md), [paint-well](paint-well.md), [stroke-editor](stroke-editor.md), [textarea](textarea.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- It owns its focus look: do not add a focus ring around it.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
