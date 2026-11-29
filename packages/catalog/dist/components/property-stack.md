# PropertyStack

> A stack of fills or effects on a layer: paints with opacity and visibility, or effects to pick for editing.

- Import: `import { PropertyStack } from '@caustic-ui/react';`
- Copy the source instead: `npx @caustic-ui/cli add property-stack`
- Id: `property-stack`, category inspector
- Roles: `property.panel`, `collection.list`
- Placement: inspector
- Also known as: fills, multiple fills, effects list, shadows, appearance, paint layers, styles

## When to use

- For a multi-selection with differing paints, show the mixed summary with Replace all instead of rows.
- Pressing a swatch or effect row asks your code to open its editor. The editor can open inline under the row.
- Often placed with [stack-row](stack-row.md), [color-picker](color-picker.md), [paint-well](paint-well.md), [side-panel](side-panel.md).

## When not to use

- Use [stroke-editor](stroke-editor.md) instead when the stroke weight, dash and caps are edited too.
- Use [paint-well](paint-well.md) instead when there is only one solid paint to edit.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: solid, soft, outline, ghost*. Titled: ghost (default) is the bare section. solid sits on surface.raised, soft on surface.muted, and outline has a 1px border edge. Untitled: passed to every StackRow. ghost has no fill until hover, soft is the muted row, outline has a 1px border edge, and solid is a raised control row.
- `radius`: none*, xs, sm, md, lg, xl. Corner radius of the root, by radius token: the section, or the bare list root. Rows keep their own md radius. Default none.
- `shadow`: none*, sm, md, lg. Elevation of the root. Default none.
- `kind`: paint*, effect.
- `size`: xs, sm, md*, lg.

## Props of `PropertyStack`

- `addDisabled`: `boolean`, default `false`. Disables the add button, for example when the layer limit is reached or the selection is locked.
- `commitMode`: `'live' | 'release'`, default `live`. live (default): typed values are clamped on commit, and a scrub commits at every step. release: a typed value stays a reported draft and is never clamped or dropped, and a scrub commits once, on release. The opacity field of a paint layer is the only numeric field, and its commit is onItemChange.
- `defaultOpenItem`: `string | null`, default `null`. Initial open item, when uncontrolled.
- `describedBy`: `Record<string, string>`. A record keyed by item id, giving the id of the error text for the opacity input of that item (aria-describedby on that input).
- `detail`: `((item: PropertyItem) => ReactNode)`. The editor for each item that has no items[].detail, for example item => a grid of NumberFields. Returning null leaves that item without a detail.
- `detailMode`: `'popover' | 'inline'`, default `popover`. How a paint detail opens. popover opens the editor from the layer well (a Popover on the left side, an aria-labelled dialog with a close button). inline expands it under the row, inside the stack. For example, use popover for fills and inline for strokes. An effect always opens inline, because its icon tile is not a control.
- `disabled`: `boolean | Record<string, boolean>`, default `false`. true disables every control. A record keyed by item id disables the actions of those items.
- `invalid`: `Record<string, boolean>`. A record keyed by item id. Set an item to true to mark its opacity field invalid (aria-invalid, data-invalid, danger edge). Your code sets it.
- `items`: `PropertyItem[]`, default `[]`. The items, top first. name is the plain text used in the action labels when label is not a string. effect: icon is the tile glyph. paint: color is any CSS color or gradient, mono draws the label as a token or hex name, checker draws a checkerboard under translucent colors, and opacity (0 to 100, null means mixed) draws the opacity field. In paint rows, icon replaces the swatch content, for example an upload glyph for an image fill. detail is the editor shown in the popover or inline panel. detailLabel is its accessible name, and it is required with detail.
- `labels`: `PropertyStackLabels`, required. All accessible names and text come from here. The library ships no English defaults. list names the row list ("Fill layers", "Effects"). The row action labels are a stem that the row name is appended to ("Hide" gives "Hide Linear"), or a builder (n => "Hide " + n). styles and add name the header buttons ("Styles", "Add fill"), and add is drawn only while it is set. mixedPaints is the mixed summary text, and replaceAll names its Replace all button. opacity is the aria-label of the paint opacity field, and mixed is its placeholder while the value is mixed. detailClose names the popover close button.
- `limits`: `| {
        opacity?:
          | { min?: number | undefined; max?: number | undefined; step?: number | undefined }
          | undefined;
      }`. Range and step of the opacity field. Default 0 to 100, step 1.
- `mixed`: `boolean`, default `false`. Show the mixed summary instead of the rows (multi-selection with differing paints).
- `openItem`: `string | null`. Controlled id of the item whose detail is open. null closes all. Your code can block a close by not updating this value, for example while the editor holds an invalid draft.
- `readOnly`: `boolean | Record<string, boolean>`. true makes the whole stack read-only. A record keyed by item id makes those rows read-only.
- `selected`: `string`. Id of the item being edited, shown in an editor below the list. That row gets aria-current="true" and the selected style: an ink fill with paper text, and its name, meta and actions invert with it. Unset: no row is marked, except that an open effect detail marks its row.
- `summaryNote`: `ReactNode`. Explanatory text under the mixed summary, for example what Replace all will do.
- `title`: `ReactNode`. Section title, for example "Fill", "Fill (3 selected)" or "Effects". There is no default. Omit it for a bare list with no section, header or add button.

## Events

- `onAdd()`: The add button is pressed.
- `onDraftChange(PropertyStackDraft)`: Fires when the text of a numeric field changes. The payload has error (empty, syntax or range) and dirty (true while the text differs from the committed value). field names the field, and the payload also carries the item id as { id }.
- `onFieldBlur({ field: "opacity"; id: string; dirty: boolean; })`: Focus leaves the field. dirty is true while an invalid or uncommitted draft stays in it. Keep the item read-only, and block a selection change, while dirty is true.
- `onFieldCommit(PropertyStackChange)`: One item field commits, before onItemChange. Returning false rejects the commit: the draft stays, the opacity field is marked invalid, and onItemChange does not run.
- `onFieldFocus({ field: "opacity"; id: string; })`: Focus enters the opacity field of a layer, or a scrub starts on it. Your code should mark that item readOnly here, so outside writes wait.
- `onItemChange({ id: string; opacity?: number | undefined; hidden?: boolean | undefined; })`: An item opacity is committed (a valid Enter or blur, the release of a scrub, or an arrow step), or its visibility is toggled. This is the commit event of this part. onItemOpen and onSelect do not commit.
- `onItemOpen(string)`: A paint swatch is pressed, to open the picker.
- `onMove({ id: string; direction: "up" | "down"; })`: A row move-up or move-down action is pressed. The move actions appear only when onMove is passed. The first row cannot move up, and the last row cannot move down. Those actions are disabled, not removed.
- `onOpenItemChange(string | null)`: Fires with the item id when a paint layer well, or an effect row with a detail, is pressed. Fires with null when the detail popover is dismissed or its close button is pressed. With openItem set, your code decides whether the detail opens or closes.
- `onPreviewChange({ id: string; opacity: number; } | null)`: commitMode release only: a scrub or drag is in progress, with the value being previewed. It is not a commit. The value is null when the gesture ends or Escape cancels it. onItemChange follows once on release.
- `onRemove(string)`: An item remove button is pressed. The payload is its id.
- `onReplaceAll()`: Replace all is pressed on the mixed summary.
- `onSelect(string)`: A row is pressed outside its controls, or Enter or Space is pressed on a focused row. Your code shows that item in the editor.
- `onStylesClick()`: The styles button is pressed.

## Keyboard

- `Tab`: paint: styles, add, then each row (swatch, opacity, visibility, remove). effect: each row (a tab stop while onSelect is set or it has a detail), then its visibility and remove actions
- `Enter / Space`: on a focused row: select it for editing (onSelect) and, for an effect with a detail, open or close it

## Pointer and motion

- paint: hovering a row reveals its actions; pressing a swatch asks your code to open the picker for that layer
- effect: pressing a row selects that effect for editing
- the visibility action gives the row the disabled color

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- A titled stack is a group labelled by its title; the rows are a list (role list, named by labels.list) so the count is announced.
- Each row exposes its value as text (name and detail), not only through the swatch or icon; the action labels carry the row name ("Hide drop shadow").
- With onSelect (or an effect detail) the row itself is focusable (tabIndex 0, focus ring) and Enter or Space selects it, so choosing the item to edit does not need a pointer.

## Examples

Fill stack:

```tsx
const items: PropertyItem[] = [
  {
    id: 'linear',
    color: 'linear-gradient(90deg, #e2763f, #5f4994)',
    label: 'Linear',
    meta: '2 stops',
    opacity: 100,
  },
  {
    id: 'token',
    color: 'var(--cs-color-surface-inverse)',
    label: 'accent/solid',
    meta: 'token',
    opacity: 100,
  },
  { id: 'hidden', color: '#2b1d1480', label: '2B1D14', meta: 'hidden', opacity: 50, hidden: true },
];

const labels: PropertyStackLabels = {
  list: 'Fill layers',
  styles: 'Styles',
  add: 'Add fill',
  mixedPaints: 'Mixed paints',
  replaceAll: 'Replace all',
  hide: 'Hide',
  show: 'Show',
  remove: 'Remove',
  moveUp: 'Move up',
  moveDown: 'Move down',
  opacity: 'Opacity',
  mixed: 'Mixed',
};

const panel = (children: ReactNode) => (
  <div
    role="region"
    aria-label="Inspector"
    className="w-full overflow-clip rounded-md bg-surface text-text shadow-md"
  >
    {children}
  </div>
);

panel(
  <>
    <PropertyStack title="Fill" labels={labels} items={items} onStylesClick={() => {}} />
    <PropertyStack title="Fill (3 selected)" labels={labels} mixed />
  </>,
)
```

Row sizes:

```tsx
const items: PropertyItem[] = [
  {
    id: 'linear',
    color: 'linear-gradient(90deg, #e2763f, #5f4994)',
    label: 'Linear',
    meta: '2 stops',
    opacity: 100,
  },
  {
    id: 'token',
    color: 'var(--cs-color-surface-inverse)',
    label: 'accent/solid',
    meta: 'token',
    opacity: 100,
  },
  { id: 'hidden', color: '#2b1d1480', label: '2B1D14', meta: 'hidden', opacity: 50, hidden: true },
];

const labels: PropertyStackLabels = {
  list: 'Fill layers',
  styles: 'Styles',
  add: 'Add fill',
  mixedPaints: 'Mixed paints',
  replaceAll: 'Replace all',
  hide: 'Hide',
  show: 'Show',
  remove: 'Remove',
  moveUp: 'Move up',
  moveDown: 'Move down',
  opacity: 'Opacity',
  mixed: 'Mixed',
};

<div className="grid gap-12">
  {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
    <PropertyStack key={size} size={size} labels={labels} items={items.slice(0, 2)} />
  ))}
</div>
```

More examples: Effects stack editing effect; Effect section. Read them with `npx @caustic-ui/cli show property-stack --depth full`.

## Related

Built from [button](button.md), [color-well](color-well.md), [icon-button](icon-button.md), [number-field](number-field.md), [popover](popover.md), [stack-row](stack-row.md).

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic-ui/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
