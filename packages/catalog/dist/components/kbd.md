# Kbd

> Show a keyboard key or shortcut chord inline with text, menus or tooltips.

- Import: `import { Kbd } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add kbd`
- Id: `kbd`, category primitive
- Roles: `display.status`
- Placement: inline, overlay, toolbar
- Also known as: keyboard shortcut, hotkey, keycap, key binding, accelerator, key

## When to use

- Use one Kbd per chord, as in <Kbd>⌘K</Kbd>, rather than one per key.
- Often placed with [tooltip](tooltip.md), [menu](menu.md), [button](button.md), [input](input.md).

## When not to use

- Use [badge](badge.md) instead when it shows a status, a count or a token name.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info. Colour of the cap. neutral is ink (solid) or the resting key (outline); a status tone colours the face, text and edge per variant.
- `variant`: solid, subtle, soft, outline*, ghost. Emphasis, strongest first. solid = ink (neutral: surface-inverse with text-inverse) or the tone solid face with its on text; subtle = the soft face plus a 1px inside edge in the tone (neutral: border); soft = surface-muted (neutral) or the tone wash with its text; outline (default) = the resting key: surface-muted face, a border hairline and a 1px bottom lip in border (a tone: no face, a 1px tone edge and lip, tone text); ghost = text only.
- `radius`: none, xs, sm*, md, lg, xl, full. Corner radius token of the cap. Default sm. full is allowed because a key is one piece.
- `size`: xs*, sm, md, lg.

## Props of `Kbd`

- `children`: `ReactNode`. Key label, e.g. ⌘K.

## Example

Icon and text:

```tsx
const sizes = ['xs', 'sm', 'md', 'lg'] as const;

<div className="grid gap-12">
  {sizes.map((size) => (
    <div key={size} className="flex flex-wrap items-center gap-8">
      <Kbd size={size}>
        <Command />K
      </Kbd>
      <Kbd size={size}>
        <ArrowUp />
        Shift
      </Kbd>
      <Kbd size={size}>⌘K</Kbd>
      <Kbd size={size}>⇧⌥P</Kbd>
      <Kbd size={size}>Esc</Kbd>
    </div>
  ))}
</div>
```

## Related

Used by [command-palette](command-palette.md), [tooltip](tooltip.md).

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
