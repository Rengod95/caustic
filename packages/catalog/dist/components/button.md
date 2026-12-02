# Button

> Run one action with a text label, from the main submit of a form to quiet commands in a row.

- Import: `import { Button } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add button`
- Id: `button`, category primitive
- Roles: `action.primary`, `action.secondary`, also fits `agent.request`, `action.group`
- Placement: form, overlay, toolbar, card, page
- Also known as: CTA, call to action, submit, primary button, command, save, confirm

## When to use

- The main action is a neutral solid button (ink); keep to one per view.
- An agent action is an ordinary button; the agent shows its presence with its own light.
- Often placed with [icon-button](icon-button.md), [button-group](button-group.md), [dialog](dialog.md), [field](field.md), [tooltip](tooltip.md), [kbd](kbd.md).

## When not to use

- Use [icon-button](icon-button.md) instead when the action is clear from an icon alone.
- Use [button-group](button-group.md) instead when several related actions sit together in a row.
- Use [chip](chip.md) instead when it is a quick option or filter rather than a command.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info. Status colour only. neutral solid = ink (surface-inverse, text-inverse), the primary action; danger solid = the confirming action of a destructive decision; danger soft or ghost = a quiet destructive option. There is no accent or agent tone: emphasis is the ink button.
- `variant`: solid*, soft, ghost. solid = the tone solid face with its on text (neutral = ink with crisp hover opacity); soft = matte surface-muted / tone wash secondary button; ghost = transparent quiet action with fill-hover.
- `fieldHeight`: true, false*.
- `radius`: none, xs, sm, md, lg, xl, full*. Corner radius token. Defaults to full (pill); pass md or sm for a squircle override.
- `size`: xs, sm, md*, lg.

## Props of `Button`

- `asChild`: `boolean`, default `false`. Render the child element (e.g. a link) with button styling.
- `children`: `ReactNode`. Label, optionally with icons.
- `disabled`: `boolean`, default `false`. Native disabled.
- `iconEnd`: `ReactNode`.
- `iconStart`: `ReactNode`.
- `loading`: `boolean`, default `false`. Shows a spinner, sets aria-busy and blocks activation.

## Events

- `onClick(MouseEvent<HTMLButtonElement, MouseEvent>)`: activated by pointer, Enter or Space, and not disabled or loading

## Keyboard

- `Enter`: activate
- `Space`: activate

## Pointer and motion

- press scales the button for quick feedback
- hover and press draw the fill-hover and fill-pressed overlays over the face in every variant

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Icon-only buttons need aria-label (use IconButton).
- Loading keeps the label and adds aria-busy.

## Examples

Variants:

```tsx
<div className="flex flex-wrap items-center gap-8">
  <Button>Publish</Button>
  <Button variant="soft">Duplicate</Button>
  <Button variant="ghost">Cancel</Button>
  <Button tone="danger" iconStart={<Trash2 />}>
    Delete
  </Button>
  <Button tone="danger" variant="soft" iconStart={<Trash2 />}>
    Delete
  </Button>
</div>
```

Sizes:

```tsx
<>
  <div className="flex flex-wrap items-center gap-8">
    <Button size="xs">Run</Button>
    <Button size="sm">Run</Button>
    <Button>Run</Button>
    <Button size="lg">Run agent</Button>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Button loading>Exporting</Button>
    <Button variant="soft" disabled>
      Disabled
    </Button>
    <Button iconStart={<Share />}>Share</Button>
    <Button variant="soft" radius="md" iconEnd={<ChevronDown />}>
      Squircle soft
    </Button>
  </div>
</>
```

## Related

Used by [agent-request](agent-request.md), [alert](alert.md), [auto-layout](auto-layout.md), [button-group](button-group.md), [code-diff](code-diff.md), [composer](composer.md), [empty-state](empty-state.md), [file-upload](file-upload.md), [overflow-cluster](overflow-cluster.md), [property-stack](property-stack.md), [system-row](system-row.md), [text-properties](text-properties.md), [toast](toast.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
