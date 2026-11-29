# IconButton

> Run one action, or flip one option on and off, from an icon alone in toolbars, headers and rows.

- Import: `import { IconButton } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add icon-button`
- Id: `icon-button`, category primitive
- Roles: `action.icon`, also fits `choice.toggle`, `canvas.control`, `action.secondary`
- Placement: toolbar, card, inspector, titlebar, overlay
- Also known as: icon only button, tool button, toggle button, icon toggle, send button, close button, more button

## When to use

- Always give it a label, and wrap it in a Tooltip so the name and any shortcut can be found.
- variant="solid" radius="full" size="sm" is the send button of a text area or composer.
- Often placed with [tooltip](tooltip.md), [button-group](button-group.md), [section-header](section-header.md), [menu](menu.md), [kbd](kbd.md).

## When not to use

- Use [button](button.md) instead when a text label makes the action clearer.
- Use [toggle-group](toggle-group.md) instead when several related toggles sit together.
- Use [button-group](button-group.md) instead when a row of related actions belongs on one track.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info. Status colour of the emphasis. neutral is ink / text. There is no accent or agent tone.
- `variant`: solid, subtle, soft, outline, ghost*. Emphasis. ghost = quiet, fill-hover on hover; subtle = the soft face with a 1px tone edge (neutral border); soft = the kind-tile face: the category face of the tone with its ink (success green, warning yellow, danger coral, info blue; neutral surface-muted with text-secondary); outline = a 1px tone edge (neutral border-strong); solid = the category fill with its on colour (neutral = ink, the send button). Hover and pressed are the fill-hover and fill-pressed overlays. A toggle that is on inverts in every variant.
- `radius`: none, xs, sm, md, lg, xl, full. Corner radius token. Unset keeps the size radius (xs sm, the others md); full is the circle.
- `size`: xs, sm, md*, lg.

## Props of `IconButton`

- `children`: `ReactNode`, required. The icon.
- `defaultPressed`: `boolean`, default `false`. Uncontrolled initial on state. Also makes the button a toggle.
- `disabled`: `boolean`, default `false`. Native disabled.
- `label`: `string`, required. Accessible name; rendered as aria-label.
- `pressed`: `boolean`. Controlled on state. Setting it (or defaultPressed) makes the button a toggle: aria-pressed and data-state="on" | "off".

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: activated by pointer, Enter or Space, and not disabled
- `onPressedChange(boolean)`: a toggle button is activated; the argument is the new on state

## Keyboard

- `Enter`: activate
- `Space`: activate

## Pointer and motion

- hover and press draw the fill-hover and fill-pressed overlays in every variant (120ms)
- no variant scales on hover

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Always gives aria-label; a tooltip is an addition, not the name.
- xs (24px) extends its pointer target 2px on every side with a transparent ::after (28px hit area, layout unchanged); neighbours closer than 4px share the overlap, the later one on top.
- The on state is exposed with aria-pressed, not only the fill.

## Examples

Toolbar:

```tsx
<div className="grid place-items-center gap-12 rounded-md bg-bg-sunken p-16 pt-40">
  <Tooltip content="Undo" shortcut="⌘Z" inline defaultOpen>
    <div className="relative mt-4 flex gap-2">
      <IconButton label="Undo">
        <Undo2 />
      </IconButton>
      <IconButton label="Redo">
        <Redo2 />
      </IconButton>
      <IconButton label="Grid" size="md" defaultPressed>
        <Grid3x3 />
      </IconButton>
      <IconButton label="Visibility">
        <Eye />
      </IconButton>
      <IconButton label="Lock">
        <Lock />
      </IconButton>
      <IconButton label="More">
        <Ellipsis />
      </IconButton>
    </div>
  </Tooltip>
</div>
```

Icon toggle states:

```tsx
<div className="flex items-center gap-12">
  <IconButton label="Lock aspect ratio" pressed={false}>
    <Link />
  </IconButton>
  <IconButton label="Lock aspect ratio" pressed>
    <Link />
  </IconButton>
  <IconButton label="Independent corners" pressed={false}>
    <Scan />
  </IconButton>
  <IconButton label="Independent corners" pressed>
    <Scan />
  </IconButton>
  <IconButton label="Lock aspect ratio" pressed={false} disabled>
    <Link />
  </IconButton>
  <IconButton label="Lock aspect ratio" pressed disabled>
    <Link />
  </IconButton>
</div>
```

More examples: Info help; Kind glyph buttons. Read them with `npx @caustic-ui/cli show icon-button --depth full`.

## Related

Used by [alert](alert.md), [breadcrumb](breadcrumb.md), [button-group](button-group.md), [calendar](calendar.md), [color-picker](color-picker.md), [composer](composer.md), [copy-line](copy-line.md), [corner-radius](corner-radius.md), [dialog](dialog.md), [file-upload](file-upload.md), [gradient-editor](gradient-editor.md), [grid-tracks](grid-tracks.md), [inspector-bindings](inspector-bindings.md), [list](list.md), [list-description](list-description.md), [message](message.md), [nav-list](nav-list.md), [paint-well](paint-well.md), [popover](popover.md), [position-size](position-size.md), [property-stack](property-stack.md), [side-panel](side-panel.md), [stack-row](stack-row.md), [stroke-editor](stroke-editor.md), [toast](toast.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
