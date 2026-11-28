# LayerTree

> The layers panel: a keyboard tree of canvas objects with selection, visibility, lock and drag to reorder.

- Import: `import { LayerTree, LayerTreeItem } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add layer-tree`
- Id: `layer-tree`, category canvas
- Roles: `collection.tree`, also fits `navigation.local`, `choice.multi`
- Placement: start, end
- Also known as: outline, scene graph, layers panel, hierarchy, file tree, outliner, navigator, tree view

## When to use

- Render only rows whose ancestors are expanded; filtering is yours, the tree shows what it is given.
- The tree reports moves, hides and locks through events; apply them to your data.
- Often placed with [input](input.md), [section-header](section-header.md), [side-panel](side-panel.md), [canvas-selection](canvas-selection.md).

## When not to use

- Use [list](list.md) instead when the items are flat with no nesting.
- Use [activity-tree](activity-tree.md) instead when the hierarchy is an agent run, not objects people edit.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `indent`: sm, md*, lg. Container prop: the depth step of the nested rows, sm 10px, md 14px (the tree-indent token, default), lg 18px.
- `radius`: none, xs, sm*, md, lg, xl. Corner radius token. The tree is frameless, so the rows take it (hover, selection and drop shapes). Unset keeps md.
- `variant`: solid, subtle, soft*, outline, ghost. Emphasis of the drop-inside row. soft = soft 3 fill with a 1px dashed border-strong outline (default); solid = solid 9 fill with the on text; outline = the 1.5px solid edge alone; ghost = tint 2 fill.
- `size`: xs, sm, md*, lg.

## Props of `LayerTree`

- `announce`: `(event: LayerTreeAnnouncement) => string`, required. Builds the text of the polite live region from a structured event, so it can be translated and pluralized. LayerTreeAnnouncement = { type: "selected" | "expanded" | "collapsed" | "hid" | "showed" | "locked" | "unlocked"; names: string[] } | { type: "moved"; names: string[]; position: "before" | "after" | "inside"; target: string } | { type: "cancelled" }. names are the layer names (the id when a label is not a string) in tree order; names.length is the count, so your code chooses between "Selected Cards" and "3 layers selected". No built-in default.
- `aria-label`: `string`, required. Accessible name of the tree.
- `children`: `ReactNode`. The LayerTreeItem rows that are visible (ancestors expanded).
- `defaultExpanded`: `string[]`. Uncontrolled initial expanded ids. Defaults to the rows that have open set.
- `defaultValue`: `string[]`, default `[]`. Uncontrolled initial selection.
- `dragIcon`: `ReactNode`. Glyph in the ghost for a dragLabel set from outside.
- `dragLabel`: `string`. Name of the layer being dragged; renders the ghost. Normally set internally during a drag. Tests can set it to draw the ghost.
- `expanded`: `string[]`. Controlled set of expanded row ids.
- `lockLabel`: `((name: string, locked: boolean) => string)`. Builds the aria-label of the lock toggle from the layer name and its current state (locked = the layer is currently locked, so the action is "Unlock"). Required whenever onLockChange is given; no built-in default.
- `stateLabels`: `LayerTreeStateLabels`. Words of the visually hidden description that follows the layer name, joined with ", " (e.g. "hidden", "locked", "edited by the agent"). Required whenever a row can be invisible, locked or agent-marked; no built-in default.
- `value`: `string[]`. Controlled selection: the ids of the selected layers. Every selected row shows the check; the last id is the primary selection (it reads text.primary; the others text.secondary).
- `visibilityLabel`: `((name: string, hidden: boolean) => string)`. Builds the aria-label of the visibility toggle from the layer name and its current state (hidden = the layer is currently hidden, so the action is "Show"). Required whenever onVisibilityChange is given; no built-in default.

## Events

- `onExpandedChange(string[])`: a row is expanded or collapsed (twisty, ArrowLeft / ArrowRight, asterisk). Payload is the full expanded set.
- `onLockChange({ id: string; locked: boolean; })`: the lock toggle or its shortcut is used.
- `onMove(LayerTreeMoveEvent)`: selected layers are dropped (pointer) or moved (Alt + arrows). Your app applies the move. Not called for a drop in place or a cancel.
- `onValueChange(string[])`: the selection changes by click, Space / Enter, Shift / Ctrl / Cmd selection or select all. The array is in selection order; the last id is the primary.
- `onVisibilityChange({ id: string; hidden: boolean; })`: the visibility toggle or its shortcut is used.

## Keyboard

- `Tab`: enters the tree on the selected row (or the first row) and leaves it; the tree is one tab stop (roving tabindex)
- `ArrowDown / ArrowUp`: move focus to the next / previous visible row; selection follows focus when it is a single selection
- `ArrowRight`: on a collapsed expandable row: expand it; on an expanded row: move to its first child; on a leaf: nothing
- `ArrowLeft`: on an expanded row: collapse it; on a collapsed row or a leaf: move to its parent
- `Home / End`: move focus to the first / last visible row
- `Enter / Space`: select the focused row only (replacing the selection)
- `Shift + ArrowDown / ArrowUp`: extend the selection by one visible row from the anchor
- `Shift + Home / End`: select from the anchor to the first / last visible row
- `Ctrl or Cmd + ArrowDown / ArrowUp, then Space`: move focus without changing selection, then toggle the focused row in or out of the selection
- `Ctrl or Cmd + A`: select every visible row
- `* (asterisk)`: expand all siblings of the focused row
- `Mod + Shift + H`: toggle visibility of the selected layers (the keyboard route of the visibility toggle)
- `Mod + Shift + L`: toggle lock of the selected layers (the keyboard route of the lock toggle)
- `Alt + ArrowUp / ArrowDown`: move the selected layers one position up or down among their siblings
- `Alt + ArrowRight / ArrowLeft`: nest the selected layers into the previous sibling / move them out to the parent level (the onMove event reports it)
- `Escape`: cancels a drag in progress; otherwise clears a multi-selection down to the primary row
- `Printable characters`: type-ahead: move focus to the next visible row whose name starts with the typed text

## Pointer and motion

- click selects the row only; Ctrl or Cmd + click toggles the row in the selection; Shift + click selects the range from the anchor
- clicking the twisty toggles expansion and does not change the selection; double-clicking a row does nothing here (renaming is up to your app)
- pressing a selected row and moving starts a drag of all selected layers: the ghost follows the pointer; the top, middle and bottom thirds of the row under the pointer mean before, inside (only on expandable rows) and after
- releasing over a row reports onMove; releasing outside the tree or on a descendant of a dragged layer cancels
- hovering a branch row while dragging expands it after a short delay
- the visibility and lock toggles act on that row only and do not change the selection

## Accessibility

- Needs an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- No default text: your app supplies the live-region text (announce), the toggle names (visibilityLabel, lockLabel) and the row description words (stateLabels). The examples pass an announce that produces sentences such as ("Selected Cards", "3 layers selected", "Expanded Cards", "Hid Cards", "Locked Cards", "Moved Cards into Frame", "Moved 2 layers before Frame", "Move cancelled"), visibilityLabel (n, h) => `${h ? "Show" : "Hide"} ${n}`, lockLabel (n, l) => `${l ? "Unlock" : "Lock"} ${n}` and stateLabels { hidden: "hidden", locked: "locked", agent: "edited by the agent" }.
- WAI-ARIA tree pattern with a flat row structure: role="tree" > role="treeitem" with aria-level, aria-setsize and aria-posinset instead of nested groups. aria-expanded is present only on expandable rows; leaves have none.
- Multi-select tree: aria-multiselectable="true" and aria-selected on every row (true or false). Selection is never only a color: aria-selected carries it, every selected row shows the check, and the primary row reads full-strength text.
- Hidden and locked are conveyed in the row accessible name or description ("Background photo, hidden, locked"), not only by the disabled color and the glyphs; the toggles have aria-label "Hide <name>" / "Show <name>" and "Lock <name>" / "Unlock <name>" with aria-pressed.
- The toggles are tabIndex -1 inside a treeitem; Mod + Shift + H and Mod + Shift + L are the keyboard equivalents, so nothing is pointer-only. Their hit area is 24px.
- Drag and drop is never the only way to move a layer: Alt + arrow keys move and re-parent the selection; the live region announces the result.
- The agent mark is decorative; the layer description says the agent edited it.
- Focus ring on the focused row is the standard inset focus ring; roving tabindex keeps the tree to one tab stop.

## Examples

Layer tree:

```tsx
const noun = (names: string[]) => {
  const [only] = names;
  return names.length === 1 && only !== undefined ? only : `${names.length} layers`;
};

const announce = (e: LayerTreeAnnouncement) => {
  switch (e.type) {
    case 'selected': return e.names.length === 1 ? `Selected ${e.names[0]}` : `${noun(e.names)} selected`;
    case 'expanded': return `Expanded ${noun(e.names)}`;
    case 'collapsed': return `Collapsed ${noun(e.names)}`;
    case 'hid': return `Hid ${noun(e.names)}`;
    case 'showed': return `Showed ${noun(e.names)}`;
    case 'locked': return `Locked ${noun(e.names)}`;
    case 'unlocked': return `Unlocked ${noun(e.names)}`;
    case 'moved': return e.position === 'inside' ? `Moved ${noun(e.names)} into ${e.target}` : `Moved ${noun(e.names)} ${e.position} ${e.target}`;
    case 'cancelled': return 'Move cancelled';
    default: throw new Error(`Unhandled layer announcement: ${JSON.stringify(e)}`);
  }
};

const labels = {
  announce,
  visibilityLabel: (name: string, hidden: boolean) => `${hidden ? 'Show' : 'Hide'} ${name}`,
  lockLabel: (name: string, locked: boolean) => `${locked ? 'Unlock' : 'Lock'} ${name}`,
  stateLabels: { hidden: 'hidden', locked: 'locked', agent: 'edited by the agent' },
};

const ghostAt = cssVars({ '--ghost-x': '150px', '--ghost-y': '44px' });

<>
  <Input variant="soft" size="xs" prefix={<Search aria-hidden className="size-icon-sm" />} placeholder="Filter layers" aria-label="Filter layers" />
  <LayerTree {...labels} aria-label="Layers" dragLabel="Badge" dragIcon={<Component />} style={ghostAt}>
    <LayerTreeItem itemId="frame" depth={0} icon={<Frame />} label="Pricing / Desktop" expandable open />
    <LayerTreeItem itemId="cards" depth={1} icon={<Rows3 />} label="Cards" expandable open caption="auto, 12" />
    <LayerTreeItem itemId="starter" depth={2} icon={<Square />} label="Starter" expandable drop="before" />
    <LayerTreeItem itemId="pro" depth={2} icon={<Square />} label="Pro" expandable open drop="inside" />
    <LayerTreeItem itemId="button-primary" depth={3} icon={<Component />} label="Button / Primary" tag="Instance" selected />
    <LayerTreeItem itemId="price" depth={3} icon={<Type />} label="Price" selected secondary />
    <LayerTreeItem itemId="team" depth={2} icon={<Square />} label="Team" expandable agent />
    <LayerTreeItem itemId="background" depth={1} icon={<Image />} label="Background photo" invisible locked end={<><EyeOff /><Lock /></>} />
  </LayerTree>
</>
```

Layers:

```tsx
const noun = (names: string[]) => {
  const [only] = names;
  return names.length === 1 && only !== undefined ? only : `${names.length} layers`;
};

const announce = (e: LayerTreeAnnouncement) => {
  switch (e.type) {
    case 'selected': return e.names.length === 1 ? `Selected ${e.names[0]}` : `${noun(e.names)} selected`;
    case 'expanded': return `Expanded ${noun(e.names)}`;
    case 'collapsed': return `Collapsed ${noun(e.names)}`;
    case 'hid': return `Hid ${noun(e.names)}`;
    case 'showed': return `Showed ${noun(e.names)}`;
    case 'locked': return `Locked ${noun(e.names)}`;
    case 'unlocked': return `Unlocked ${noun(e.names)}`;
    case 'moved': return e.position === 'inside' ? `Moved ${noun(e.names)} into ${e.target}` : `Moved ${noun(e.names)} ${e.position} ${e.target}`;
    case 'cancelled': return 'Move cancelled';
    default: throw new Error(`Unhandled layer announcement: ${JSON.stringify(e)}`);
  }
};

const labels = {
  announce,
  visibilityLabel: (name: string, hidden: boolean) => `${hidden ? 'Show' : 'Hide'} ${name}`,
  lockLabel: (name: string, locked: boolean) => `${locked ? 'Unlock' : 'Lock'} ${name}`,
  stateLabels: { hidden: 'hidden', locked: 'locked', agent: 'edited by the agent' },
};

<LayerTree {...labels} aria-label="Layers">
  <LayerTreeItem itemId="frame" depth={0} icon={<Frame />} label="Pricing / Desktop" expandable open />
  <LayerTreeItem itemId="cards" depth={1} icon={<LayoutGrid />} label="Cards" expandable open caption="auto, 12" />
  <LayerTreeItem itemId="starter" depth={2} icon={<Square />} label="Starter" expandable />
  <LayerTreeItem itemId="pro" depth={2} icon={<Square />} label="Pro" expandable open />
  <LayerTreeItem itemId="button-primary" depth={3} icon={<Component />} label="Button / Primary" selected end={<Eye />} />
  <LayerTreeItem itemId="team" depth={2} icon={<Square />} label="Team" expandable agent />
  <LayerTreeItem itemId="header" depth={1} icon={<Component />} label="Header" component end={<Lock className="text-text-disabled" />} />
</LayerTree>
```

## What to check

- Give it an accessible name: a visible label, `aria-label` or `aria-labelledby`.
- Place each part inside its parent: `LayerTreeItem` in `LayerTree`.
- Keyboard handling is built in. Do not add the same key handling again.
- It floats: use one elevation shadow and no extra edge line.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
