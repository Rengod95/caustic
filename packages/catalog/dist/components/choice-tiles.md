# ChoiceTiles

> Pick one or several options from a short set shown at once as a grid of equal tiles, such as an export format or an import source.

- Import: `import { ChoiceTiles, ChoiceTilesItem } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add choice-tiles`
- Id: `choice-tiles`, category form
- Roles: `choice.single`, `choice.multi`, also fits `input.pick`
- Placement: form, overlay, inspector
- Also known as: option tiles, format picker, export format, import source, tile picker, selectable tiles

## When to use

- Tiles fit a few short options; give them three columns or fewer in narrow columns.
- Keep every tile of one grid the same kind: all with an icon or all with a caption.
- Often placed with [field](field.md), [button](button.md), [dialog](dialog.md).

## When not to use

- Use [choice-group](choice-group.md) instead when the options need a sentence, a price or an agent question.
- Use [segmented-control](segmented-control.md) instead when it is a compact switch between a few short modes.
- Use [select](select.md) instead when there are many options and space is tight.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `columns`: 1, 2, 3, 4*, 5.
- `gap`: auto*, none, xs, sm, md, lg, xl. Space between tiles. auto is 6; a token sets it: none 0, xs 4, sm 8, md 12, lg 16, xl 24.
- `variant`: solid, subtle, soft, outline*, ghost. The tile face. outline (default): no face, a 1px border edge. subtle: the soft face plus a 1px inside edge (border). soft: the surface-muted face, no edge. solid: the raised face. ghost: no face and no edge until hover. Every variant inverts when chosen. Hover is the fill-hover overlay.
- `radius`: none, xs, sm, md*, lg, xl. Corner radius of every tile by radius token (composite: no full).
- `shadow`: none*, sm, md, lg. Elevation of every tile. Default none: one depth cue, the edge; an elevation replaces the edge.
- `selection`: invert*, tint. How the chosen tile is marked. invert (default): an ink face with paper text. tint: no inversion; the chosen tile takes the fill-selected wash with its text unchanged and a 1px inside edge one step stronger than the resting edge (border-strong). Disabled tiles drop the marking under both values.
- `size`: xs, sm, md*, lg.

## Props of `ChoiceTiles`

- `check`: `boolean`, default `false`. Corner check on the chosen tile. false: the inversion alone marks the choice. A chosen disabled tile shows it either way.
- `children`: `ReactNode`. ChoiceTilesItem tiles.
- `defaultValue`: `string | string[]`. Uncontrolled initial value(s).
- `disabled`: `boolean`, default `false`. Disables every tile (on ChoiceTilesItem: that tile). Disabled is a colour, not opacity.
- `title`: `string`. ChoiceTilesItem prop. The tile name.
- `type`: `'single' | 'multiple'`, default `single`. single = a radiogroup (one value); multiple = a group of checkboxes (a list of values).
- `value`: `string | string[]`. Controlled value: a string (single) or a list (multiple). On ChoiceTilesItem: the identity of the option.

## Events

- `onValueChange(string | string[])`: a tile is selected (single: click, Space, Enter or an arrow key) or toggled (multiple: click or Space)

## Parts

- `ChoiceTilesItem` (inside `ChoiceTiles`). One tile with a title, an optional description and an optional glyph. A radio in single selection, a checkbox in multiple. Props: `description`, `icon`, `title`, `value`.

## Keyboard

- `Tab`: single: enters the group on the chosen tile (or any tile while none is chosen) and leaves it; multiple: every tile is a tab stop
- `ArrowRight / ArrowDown`: single: choose the next tile (wraps) and move focus to it
- `ArrowLeft / ArrowUp`: single: choose the previous tile (wraps) and move focus to it
- `Space / Enter`: choose (single) or toggle (multiple) the focused tile

## Pointer and motion

- pressing a tile chooses or toggles it
- tiles take the fill-hover overlay on hover and do not move

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- The group needs a name: aria-label ("Export format"). A tile is named by its title plus description ("PNG 2×").
- The tile is the radio or checkbox; the icon and check are decorative (aria-hidden). Selection is aria-checked plus the inverted face (ink and paper swap, a luminance change, not hue alone); a chosen disabled tile keeps a check because it loses the inversion. Focus is the ring, never the selection.
- Under selection tint the chosen face is a wash with a 1px edge, not an inversion: aria-checked carries the state. A tint tile has no check unless check is on, so its wash and edge are the only mark.

## Example

Choice tiles fill:

```tsx
const formats: [string, string, string][] = [
  ['svg', 'SVG', 'vector'],
  ['png', 'PNG', '2×'],
  ['jpg', 'JPG', 'quality'],
  ['webp', 'WebP', 'quality'],
  ['pdf', 'PDF', 'print'],
  ['fig', 'FIG', 'selection'],
  ['jsx', 'JSX', 'React'],
  ['tokens', 'Tokens', 'DTCG'],
];

const sources = [
  { id: 'url', label: 'URL', icon: <Link /> },
  { id: 'file', label: 'File', icon: <FileUp /> },
  { id: 'html', label: 'HTML', icon: <CodeXml /> },
  { id: 'jsx', label: 'JSX', icon: <FileCode /> },
  { id: 'workspace', label: 'Workspace', icon: <Braces /> },
];

const FormatTiles = (props: P) => (
  <ChoiceTiles aria-label="Export format" defaultValue="png" {...props}>
    {formats.map(([id, label, caption]) => (
      <ChoiceTilesItem key={id} value={id} title={label} description={caption} />
    ))}
  </ChoiceTiles>
);

const SourceTiles = (props: P) => (
  <ChoiceTiles aria-label="Import source" defaultValue="file" columns="5" {...props}>
    {sources.map((s) => (
      <ChoiceTilesItem key={s.id} value={s.id} title={s.label} icon={s.icon} />
    ))}
  </ChoiceTiles>
);

<div className="grid w-400 max-w-full gap-16">
  <FormatTiles />
  <FormatTiles variant="soft" />
  <SourceTiles variant="soft" />
  <FormatTiles check />
</div>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `ChoiceTilesItem` in `ChoiceTiles`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
