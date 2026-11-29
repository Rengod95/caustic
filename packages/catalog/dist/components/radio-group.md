# RadioGroup

> Pick exactly one option from a short list that stays visible, as plain form radios.

- Import: `import { RadioGroup, RadioGroupItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add radio-group`
- Id: `radio-group`, category form
- Roles: `choice.single`, also fits `property.editor`, `agent.request`
- Placement: form, overlay, inspector, card
- Also known as: radio buttons, option buttons, single choice, radio list, exclusive options

## When to use

- Label the set with a Field with multiControl so the question reads above the radios.
- Often placed with [field](field.md), [button](button.md).

## When not to use

- Use [choice-group](choice-group.md) instead when each option needs a description, a price or a larger target.
- Use [segmented-control](segmented-control.md) instead when it switches between a few short modes in a compact space.
- Use [select](select.md) instead when there are many options or little room.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `orientation`: horizontal, vertical*.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between items. auto keeps the gap of the size and orientation (vertical 4, 6, 8, 10; horizontal 8, 10, 12, 16 for xs, sm, md, lg); a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `tone`: neutral*, success, warning, danger, info. Colour of the checked circle. neutral (default) is ink; a status tone takes its solid fill (solid), wash and edge (soft), or edge and dot (outline). Set on the group; every item reads it.
- `variant`: solid*, subtle, soft, outline, ghost. Emphasis of the checked circle: solid = ink (neutral) or the tone solid fill, with the dot in text-inverse or the tone on colour (default); subtle = soft plus a 1px tone edge (neutral: border), tone text dot; soft = tone wash, tone edge, tone text dot; outline = surface fill, 1.5px tone solid edge, tone solid dot; ghost = the control edge stays, tone solid dot only.
- `size`: xs, sm, md*, lg.

## Props of `RadioGroup`

- `defaultValue`: `string`, default ``. Uncontrolled initial value.
- `disabled`: `boolean`, default `false`. Disables every item.
- `value`: `string`. Controlled value.

## Events

- `onValueChange(string)`: an item is selected by click or arrow key

## Parts

- `RadioGroupItem` (inside `RadioGroup`). One radio option, keyed by its value. Props: `children`, `description`, `value`.

## Keyboard

- `Tab`: enters the group once: on the checked item, or on the first enabled item while nothing is checked (one Tab stop, WAI-ARIA radio group); Tab again leaves the group
- `ArrowDown`: select next
- `ArrowUp`: select previous
- `ArrowRight`: select next
- `ArrowLeft`: select previous

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Roving tabindex with one Tab stop. Only the checked enabled item, or the first enabled item while nothing is checked, has tabindex 0. Arrow keys move focus and the selection.

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `RadioGroupItem` in `RadioGroup`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
