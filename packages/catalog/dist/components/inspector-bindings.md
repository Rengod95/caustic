# InspectorBindings

> Show and edit which design tokens the selected properties are bound to, with unbind, a mixed state and a bind row.

- Import: `import { InspectorBindings, InspectorBindingsRow } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add inspector-bindings`
- Id: `inspector-bindings`, category inspector
- Roles: `property.editor`, `collection.list`, also fits `display.data`
- Placement: inspector, end
- Also known as: token binding, variables, design tokens, linked styles, detach, styles

## When to use

- The selector calls onPick to open the token picker. Pass options instead to get a combobox per property.
- Often placed with [alias-chain](alias-chain.md), [badge](badge.md), [side-panel](side-panel.md).

## When not to use

- Use [badge](badge.md) instead when a read-only token chip in a list or alias chain is enough.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `radius`: none, xs, sm, md*, lg, xl. Corner radius token of the cards. The stack has no frame, so every row and the add row take it. Unset keeps lg.
- `variant`: solid, subtle, soft*, outline, ghost. Emphasis of the bound selectors. soft: soft 3 fill (default). solid: solid 9 fill, with the on text and glyphs (neutral uses ink). outline: border 6 edge, no fill. ghost: no fill or edge, tone glyphs only.
- `size`: xs, sm, md*, lg.

On `InspectorBindingsRow`:
- `binding`: bound*, mixed. mixed: the selection uses several values. The selector gets a warning tint, and a count badge replaces Unbind.

## Props of `InspectorBindings`

- `addDisabled`: `boolean`, default `false`. Disables the add row.
- `addLabel`: `ReactNode`, required. Label of the add row, for example "Bind a property". Required, with no built-in default.
- `property`: `string`. InspectorBindingsRow prop. The property label, for example "Fill".

## Events

- `onAdd(MouseEvent<HTMLButtonElement, MouseEvent>)`: Fires when the add row is activated.

On `InspectorBindingsRow`:
- `onPick(MouseEvent<HTMLButtonElement, MouseEvent>)`: InspectorBindingsRow prop. Fires when the selector is activated, so your code can open the token picker.
- `onUnbind(MouseEvent<HTMLButtonElement, MouseEvent>)`: InspectorBindingsRow prop. Fires when Unbind is activated.
- `onValueChange(string)`: InspectorBindingsRow event. Fires when an option of the options selector is chosen. It does not fire while the row is disabled or read-only.

## Keyboard

- `Tab`: moves through Unbind and the selector of every row, then the add row
- `Enter / Space (selector)`: opens the token picker (onPick)
- `Enter / Space (Unbind, add)`: unbinds / adds

## Pointer and motion

- the selector opens the token picker; Unbind removes the binding; the add row opens the property chooser
- Unbind appears while the pointer is over its card (or focus is inside it)

## Accessibility

- Each row is a labelled group ("Fill"). The selector's accessible name is the property plus the token ("Fill, color/accent/solid"), set through aria-label or aria-labelledby. The swatch alone never names a token.
- A mixed row says so in text ("Mixed tokens", "3 / 5") and in the context line ("3 of 5 layers use label/md, and 2 use literals"). The warning color is not the only signal.
- Unbind is an xs IconButton and needs an aria-label. Use "Unbind", or "Unbind Fill" when several rows are shown.

## Example

Foundation bindings:

```tsx
const rows = (first: Partial<InspectorBindingsRowProps> = {}) => (
  <>
    <InspectorBindingsRow
      property="Fill"
      selectorLabel="Fill, color/accent/solid"
      unbindLabel="Unbind Fill"
      mixedLabel="Mixed tokens"
      icon={<PaintBucket />}
      token="color/accent/solid"
      swatch="var(--cs-color-surface-inverse)"
      context={['color', 'alias depth 2', 'light, dark']}
      count={first.binding === 'mixed' ? '3 / 5' : undefined}
      {...first}
    />
    <InspectorBindingsRow
      property="Corner radius"
      selectorLabel="Corner radius, radius/card 20"
      unbindLabel="Unbind Corner radius"
      icon={<Scan />}
      token="radius/card 20"
      context={['dimension', 'direct']}
    />
    <InspectorBindingsRow
      property="Text style"
      selectorLabel="Text style, Mixed tokens"
      unbindLabel="Unbind Text style"
      mixedLabel="Mixed tokens"
      icon={<Type />}
      binding="mixed"
      count="3 / 5"
      token="Mixed tokens"
      context={['3 of 5 layers use label/md, 2 use literals']}
    />
  </>
);

<InspectorBindings addLabel="Bind a property">{rows()}</InspectorBindings>
```

## Related

Built from [badge](badge.md), [icon-button](icon-button.md), [select](select.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
