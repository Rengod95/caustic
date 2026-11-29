# Checkbox

> Mark options on or off in a form that is saved, with a mixed state for a partly checked set.

- Import: `import { Checkbox } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add checkbox`
- Id: `checkbox`, category form
- Roles: `choice.multi`, `choice.toggle`, also fits `collection.list`, `property.editor`
- Placement: form, card, inspector, overlay, inline
- Also known as: tick box, check mark, select all, indeterminate, tri-state, opt in

## When to use

- Use the mixed state on a parent checkbox when only some of its children are checked.
- Often placed with [field](field.md), [button](button.md), [table](table.md), [list](list.md).

## When not to use

- Use [switch](switch.md) instead when the setting takes effect at once, with no save step.
- Use [choice-group](choice-group.md) instead when each option needs a description, a price or a larger target.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info. Colour of the checked and mixed box. neutral is ink, the default; the status tones colour the box only. The unchecked box is the same in every tone.
- `variant`: solid*, subtle, soft, outline, ghost. Checked / mixed emphasis: solid = tone solid fill with the tone on mark (default; neutral is surface-inverse with a text-inverse mark); subtle = soft plus a 1px tone edge (neutral: border); soft = tone wash fill, tone text mark; outline = 1.5px tone edge (border-strong for neutral), tone text mark; ghost = the mark alone in tone text.
- `size`: xs, sm, md, lg*.

## Props of `Checkbox`

- `checked`: `CheckedState`. Controlled state.
- `defaultChecked`: `CheckedState`, default `false`. Uncontrolled initial state.
- `disabled`: `boolean`. Disables the box.
- `invalid`: `boolean`, default `false`. Danger edge, shown together with the focus ring; sets aria-invalid.

## Events

- `onCheckedChange(CheckedState)`: the user toggles it; mixed becomes checked

## Keyboard

- `Space`: toggle

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Boundary is 3:1 against the surface (border-strong).

## Examples

States:

```tsx
<div className="flex flex-wrap items-center gap-16">
  <Checkbox aria-label="Unchecked" />
  <Checkbox aria-label="Checked" defaultChecked />
  <Checkbox aria-label="Mixed" defaultChecked="indeterminate" />
  <Checkbox aria-label="Invalid" invalid />
  <Checkbox aria-label="Checked and invalid" defaultChecked invalid />
  <Checkbox aria-label="Disabled" disabled />
  <Checkbox aria-label="Checked and disabled" defaultChecked disabled />
</div>
```

Variants:

```tsx
const tones = ['neutral', 'success', 'warning', 'danger', 'info'] as const;

const variants = ['solid', 'subtle', 'soft', 'outline', 'ghost'] as const;

<div className="grid w-fit grid-cols-[auto_repeat(5,auto)] items-center gap-x-24 gap-y-12">
  <span />
  {tones.map((t) => (
    <span key={t} className="text-caption text-text-tertiary">
      {t}
    </span>
  ))}
  {variants.map((v) => (
    <div key={v} className="contents">
      <span className="text-caption text-text-tertiary">{v}</span>
      {tones.map((t) => (
        <Checkbox key={t} variant={v} tone={t} defaultChecked aria-label={`${v} ${t}`} />
      ))}
    </div>
  ))}
</div>
```

More examples: Sizes; Labelled. Read them with `npx @caustic-ui/cli show checkbox --depth full`.

## Related

Used by [table](table.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
