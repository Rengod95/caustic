# Switch

> Turn a setting on or off with an effect that applies at once, with no save step.

- Import: `import { Switch } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add switch`
- Id: `switch`, category form
- Roles: `choice.toggle`, also fits `property.editor`
- Placement: form, inspector, card, overlay, end
- Also known as: toggle, toggle switch, on/off, light switch, preference, enable

## When to use

- Turn a setting on or off with an effect that applies at once, with no save step.
- Often placed with [field](field.md), [list](list.md), [card](card.md), [section-header](section-header.md).

## When not to use

- Use [checkbox](checkbox.md) instead when the change waits for the form to be saved.
- Use [icon-button](icon-button.md) instead when the toggle lives in a toolbar or row as an icon.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info. Colour family of the on state (track and thumb). neutral is ink, the default; the status tones colour the on state only.
- `variant`: solid*, subtle, outline. solid = tone solid track when on; the thumb is the same light control thumb on every status tone (neutral: surface-inverse track, text-inverse thumb, so the ink track inverts in both themes); subtle = off: a darker track with a border-strong edge, on: tone wash track with a tone solid thumb and no edge; outline = transparent track with a border-strong edge, tone edge when on, tone solid thumb.
- `size`: xs, sm, md*, lg.

## Props of `Switch`

- `checked`: `boolean`. Controlled state.
- `defaultChecked`: `boolean`, default `false`. Uncontrolled initial state.
- `disabled`: `boolean`. Disables the switch.

## Events

- `onCheckedChange(boolean)`: the user toggles it

## Keyboard

- `Space`: toggle
- `Enter`: toggle

## Pointer and motion

- the capsule thumb widens to the press width (48 / 32px) while held

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Label it with aria-label or a visible label element.

## Example

Toggles:

```tsx
const Row = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-28 items-center gap-10">{children}</div>
);

<div className="grid gap-10">
  <Row>
    <span className="min-w-0 flex-1">Snap to pixel grid</span>
    <Switch defaultChecked aria-label="Snap to pixel grid" />
  </Row>
  <Row>
    <span className="min-w-0 flex-1">Let agent edit shared components</span>
    <Switch aria-label="Let agent edit shared components" />
  </Row>
  <Row>
    <Checkbox defaultChecked aria-label="Light" />
    <span className="min-w-0 flex-1">Light theme</span>
  </Row>
  <Row>
    <Checkbox defaultChecked="indeterminate" aria-label="All themes" />
    <span className="min-w-0 flex-1">
      All themes <span className="text-text-tertiary">2 of 3</span>
    </span>
  </Row>
  <Row>
    <Checkbox aria-label="High contrast" />
    <span className="min-w-0 flex-1">High contrast</span>
  </Row>
  <RadioGroup defaultValue="hug" orientation="horizontal" className="min-h-28 gap-[22px]">
    <RadioGroupItem value="hug" aria-label="Hug">
      Hug
    </RadioGroupItem>
    <RadioGroupItem value="fill" aria-label="Fill">
      Fill
    </RadioGroupItem>
    <RadioGroupItem value="fixed" aria-label="Fixed">
      Fixed
    </RadioGroupItem>
  </RadioGroup>
</div>
```

## Related

Used by [auto-layout](auto-layout.md), [stroke-editor](stroke-editor.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
