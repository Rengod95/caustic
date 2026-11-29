# Badge

> A small read-only label for a status, a count, a design token name or a contrast result.

- Import: `import { Badge } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add badge`
- Id: `badge`, category primitive
- Roles: `display.status`, also fits `display.data`, `display.metric`
- Placement: inline, card, inspector, toolbar, transcript
- Also known as: tag, pill, lozenge, status label, counter, token chip, contrast chip, new label

## When to use

- Keep the label to a word or a count.
- Say in the label when an agent made or did something; a badge takes no agent colour.
- It is not interactive; wrap it in a button when it must be clickable.
- Often placed with [list](list.md), [table](table.md), [tabs](tabs.md), [card](card.md), [menu](menu.md).

## When not to use

- Use [chip](chip.md) instead when the token can be clicked, toggled or removed.
- Use [kbd](kbd.md) instead when it shows a key or shortcut.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `tone`: neutral*, success, warning, danger, info, category. Colour family. neutral is ink (its solid is surface-inverse); the status tones carry their own wash, solid, edge and text. category is one of the nine category hues, chosen with category, for a plugin kind or group, never for a status.
- `variant`: solid, subtle, soft*, outline, ghost. soft = the tone wash and text (neutral = fill-pressed with text-secondary); subtle = the soft face plus a 1px inside tone edge (neutral = border); solid = tone solid with on text (neutral = ink: surface-inverse with text-inverse); outline = no fill, a 1px tone edge (neutral = border); ghost = the tone text alone.
- `radius`: none, xs, sm, md, lg, xl, full*. Corner radius; default full (pill). xs is the square tag. Mono and lead default to sm.
- `lead`: false*, true.
- `token`: false*, true.
- `size`: xs*, sm, md, lg.

## Props of `Badge`

- `category`: `CategoryIndex | CategoryKind`. Hue of tone category: 1 green, 2 yellow, 3 coral, 4 blue, 5 purple, 6 cobalt, 7 teal, 8 orange, 9 pink, or a kind: inject cobalt, hook yellow, drive purple, tool green, block neutral. Unset is blue. Ignored unless tone is category.
- `children`: `ReactNode`. Label.
- `dot`: `boolean`, default `false`. Leading status mark: a 1.5px ring in the tone colour (the on colour on a solid badge).
- `icon`: `ReactNode`. Leading icon.
- `swatch`: `ReactNode`. Leading colour square: a CSS colour string (set as --swatch) or a node rendered inside it.

## Accessibility

- Status is carried by the text, never by colour alone.
- A tinted fill with its matching text token keeps 4.5:1 in both themes.
- The swatch is decorative (aria-hidden): the token name is the text. A swatch-only badge must sit next to text that names the token.
- A graded result is in the text: "5.1 : 1" for a pass, "3.4 : 1, large text" for a large-only pass, "2.9 : 1, fails" for a failure; the tint is redundant. The lead pairs the tone solid with its on colour.

## Examples

Badges chips keys:

```tsx
const noop = () => {};

<>
  <div className="flex flex-wrap items-center gap-8">
    <Badge>Draft</Badge>
    <Badge variant="solid" dot>
      Live
    </Badge>
    <Badge tone="success" icon={<Check />}>
      Passed
    </Badge>
    <Badge tone="warning">3 warnings</Badge>
    <Badge tone="danger">Failed</Badge>
    <Badge tone="info">In review</Badge>
    <Badge variant="solid">v2.4</Badge>
    <Badge variant="outline" radius="xs">
      Instance
    </Badge>
    <Badge variant="ghost">Agent edit</Badge>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Chip radius="sm" variant="surface" icon={<Frame />} onRemove={noop}>
      Pricing / Desktop
    </Chip>
    <Chip radius="sm" variant="surface" icon={<FileCode />} onRemove={noop}>
      Button.tsx
    </Chip>
  </div>
  <div className="flex flex-wrap items-center gap-8">
    <Kbd>⌘</Kbd>
    <Kbd>⇧</Kbd>
    <Kbd>P</Kbd>
    <span className="text-small text-text-tertiary">Command palette</span>
  </div>
</>
```

Token chip long path:

```tsx
<div className="flex flex-col items-start gap-8">
  <Badge token size="md" swatch="oklch(0.62 0.16 250)">
    color.semantic.accent.interactive.solid
  </Badge>
  <Badge token size="md" swatch="oklch(1 0 0)">
    color.surface.paper
  </Badge>
  <Badge token swatch="oklch(0.98 0.01 90)">
    color.semantic.surface.paper.raised
  </Badge>
</div>
```

More examples: Contrast chip results. Read them with `npx @caustic-ui/cli show badge --depth full`.

## Related

Used by [agent-request](agent-request.md), [alias-chain](alias-chain.md), [inspector-bindings](inspector-bindings.md), [paint-well](paint-well.md), [reading-order](reading-order.md).

## What to check

- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
