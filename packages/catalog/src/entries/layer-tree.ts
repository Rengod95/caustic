import { defineEntry, type CatalogEntryInput } from '../schema.ts';

export const entry: CatalogEntryInput = defineEntry({
  id: 'layer-tree',
  intent:
    'The layers panel: a keyboard tree of canvas objects with selection, visibility, lock and drag to reorder.',
  roles: ['collection.tree'],
  alsoFits: ['navigation.local', 'choice.multi'],
  placement: ['start', 'end'],
  keywords: [
    'outline',
    'scene graph',
    'layers panel',
    'hierarchy',
    'file tree',
    'outliner',
    'navigator',
    'tree view',
  ],
  pairs: ['input', 'section-header', 'side-panel', 'canvas-selection'],
  consider: [
    { id: 'list', when: 'the items are flat with no nesting' },
    { id: 'activity-tree', when: 'the hierarchy is an agent run, not objects people edit' },
  ],
  guidance: [
    'Render only rows whose ancestors are expanded; filtering is yours, the tree shows what it is given.',
    'The tree reports moves, hides and locks through events; apply them to your data.',
  ],
  category: 'canvas',
  keyboard: {
    Tab: 'enters the tree on the selected row (or the first row) and leaves it; the tree is one tab stop (roving tabindex)',
    'ArrowDown / ArrowUp':
      'move focus to the next / previous visible row; selection follows focus when it is a single selection',
    ArrowRight:
      'on a collapsed expandable row: expand it; on an expanded row: move to its first child; on a leaf: nothing',
    ArrowLeft: 'on an expanded row: collapse it; on a collapsed row or a leaf: move to its parent',
    'Home / End': 'move focus to the first / last visible row',
    'Enter / Space': 'select the focused row only (replacing the selection)',
    'Shift + ArrowDown / ArrowUp': 'extend the selection by one visible row from the anchor',
    'Shift + Home / End': 'select from the anchor to the first / last visible row',
    'Ctrl or Cmd + ArrowDown / ArrowUp, then Space':
      'move focus without changing selection, then toggle the focused row in or out of the selection',
    'Ctrl or Cmd + A': 'select every visible row',
    '* (asterisk)': 'expand all siblings of the focused row',
    'Mod + Shift + H':
      'toggle visibility of the selected layers (the keyboard route of the visibility toggle)',
    'Mod + Shift + L': 'toggle lock of the selected layers (the keyboard route of the lock toggle)',
    'Alt + ArrowUp / ArrowDown':
      'move the selected layers one position up or down among their siblings',
    'Alt + ArrowRight / ArrowLeft':
      'nest the selected layers into the previous sibling / move them out to the parent level (the onMove event reports it)',
    Escape:
      'cancels a drag in progress; otherwise clears a multi-selection down to the primary row',
    'Printable characters':
      'type-ahead: move focus to the next visible row whose name starts with the typed text',
  },
  pointer: [
    'click selects the row only; Ctrl or Cmd + click toggles the row in the selection; Shift + click selects the range from the anchor',
    'clicking the twisty toggles expansion and does not change the selection; double-clicking a row does nothing here (renaming is up to your app)',
    'pressing a selected row and moving starts a drag of all selected layers: the ghost follows the pointer; the top, middle and bottom thirds of the row under the pointer mean before, inside (only on expandable rows) and after',
    'releasing over a row reports onMove; releasing outside the tree or on a descendant of a dragged layer cancels',
    'hovering a branch row while dragging expands it after a short delay',
    'the visibility and lock toggles act on that row only and do not change the selection',
  ],
  a11y: {
    labelRequired: true,
    notes: [
      'No default text: your app supplies the live-region text (announce), the toggle names (visibilityLabel, lockLabel) and the row description words (stateLabels). The examples pass an announce that produces sentences such as ("Selected Cards", "3 layers selected", "Expanded Cards", "Hid Cards", "Locked Cards", "Moved Cards into Frame", "Moved 2 layers before Frame", "Move cancelled"), visibilityLabel (n, h) => `${h ? "Show" : "Hide"} ${n}`, lockLabel (n, l) => `${l ? "Unlock" : "Lock"} ${n}` and stateLabels { hidden: "hidden", locked: "locked", agent: "edited by the agent" }.',
      'WAI-ARIA tree pattern with a flat row structure: role="tree" > role="treeitem" with aria-level, aria-setsize and aria-posinset instead of nested groups. aria-expanded is present only on expandable rows; leaves have none.',
      'Multi-select tree: aria-multiselectable="true" and aria-selected on every row (true or false). Selection is never only a color: aria-selected carries it, every selected row shows the check, and the primary row reads full-strength text.',
      'Hidden and locked are conveyed in the row accessible name or description ("Background photo, hidden, locked"), not only by the disabled color and the glyphs; the toggles have aria-label "Hide <name>" / "Show <name>" and "Lock <name>" / "Unlock <name>" with aria-pressed.',
      'The toggles are tabIndex -1 inside a treeitem; Mod + Shift + H and Mod + Shift + L are the keyboard equivalents, so nothing is pointer-only. Their hit area is 24px.',
      'Drag and drop is never the only way to move a layer: Alt + arrow keys move and re-parent the selection; the live region announces the result.',
      'The agent mark is decorative; the layer description says the agent edited it.',
      'Focus ring on the focused row is the standard inset focus ring; roving tabindex keeps the tree to one tab stop.',
    ],
  },
  props: {
    'aria-label': 'Accessible name of the tree.',
    indent: 'Container prop: depth step of the nested rows (10, 14, 18 px).',
    variant: 'Emphasis of the drop-inside row.',
    radius: 'Row radius (radius token); unset keeps md.',
    size: 'Row and ghost height and type: xs 24 / ui-xs, sm 26 / ui-sm, md 28 / ui-dense (default), lg 32 / ui. Glyphs stay 14px.',
    announce:
      'Builds the text of the polite live region from a structured event, so it can be translated and pluralized. LayerTreeAnnouncement = { type: "selected" | "expanded" | "collapsed" | "hid" | "showed" | "locked" | "unlocked"; names: string[] } | { type: "moved"; names: string[]; position: "before" | "after" | "inside"; target: string } | { type: "cancelled" }. names are the layer names (the id when a label is not a string) in tree order; names.length is the count, so your code chooses between "Selected Cards" and "3 layers selected". No built-in default.',
    visibilityLabel:
      'Builds the aria-label of the visibility toggle from the layer name and its current state (hidden = the layer is currently hidden, so the action is "Show"). Required whenever onVisibilityChange is given; no built-in default.',
    lockLabel:
      'Builds the aria-label of the lock toggle from the layer name and its current state (locked = the layer is currently locked, so the action is "Unlock"). Required whenever onLockChange is given; no built-in default.',
    stateLabels:
      'Words of the visually hidden description that follows the layer name, joined with ", " (e.g. "hidden", "locked", "edited by the agent"). Required whenever a row can be invisible, locked or agent-marked; no built-in default.',
    value:
      'Controlled selection: the ids of the selected layers. Every selected row shows the check; the last id is the primary selection (it reads text.primary; the others text.secondary).',
    defaultValue: 'Uncontrolled initial selection.',
    expanded: 'Controlled set of expanded row ids.',
    defaultExpanded: 'Uncontrolled initial expanded ids. Defaults to the rows that have open set.',
    dragLabel:
      'Name of the layer being dragged; renders the ghost. Normally set internally during a drag. Tests can set it to draw the ghost.',
    itemId:
      'LayerTreeItem prop. Stable identity (selection, expansion, moves); rendered as data-item-id.',
    depth: 'LayerTreeItem prop. Zero-based nesting depth; aria-level is depth + 1.',
    label: 'LayerTreeItem prop. The layer name.',
    icon: 'LayerTreeItem prop. Kind glyph.',
    expandable:
      'LayerTreeItem prop. The layer has children (rendered or not): shows a twisty and aria-expanded.',
    open: 'LayerTreeItem prop. For tests and demos; normally derived from the tree-level expanded set. Rendered as aria-expanded.',
    selected:
      'LayerTreeItem prop. For tests and demos; normally derived from the tree-level selection. Rendered as aria-selected and the selected look (neutral.pressed and the check).',
    secondary:
      'LayerTreeItem prop. The row is selected but is not the primary selection (neutral.pressed with the check; text.secondary instead of text.primary).',
    invisible:
      'LayerTreeItem prop. The layer is hidden on the canvas: name and glyphs go disabled and the EyeOff toggle is always shown.',
    locked: 'LayerTreeItem prop. The layer is locked: the Lock toggle is always shown.',
    component:
      'LayerTreeItem prop. A main component: name, glyph and tag use one category hue (info).',
    agent: 'LayerTreeItem prop. Shows the agent mark.',
    tag: 'LayerTreeItem prop. Type tag, for example "Instance".',
    caption: 'LayerTreeItem prop. Layout summary in the end cluster, for example "auto, 12".',
    end: 'LayerTreeItem prop. Extra trailing content before the built-in toggles.',
    drop: 'LayerTreeItem prop. Drop target hook: the dragged layers would land before, after or inside this row. Normally set internally while dragging.',
  },
  events: {
    onValueChange:
      'the selection changes by click, Space / Enter, Shift / Ctrl / Cmd selection or select all. The array is in selection order; the last id is the primary.',
    onExpandedChange:
      'a row is expanded or collapsed (twisty, ArrowLeft / ArrowRight, asterisk). Payload is the full expanded set.',
    onMove:
      'selected layers are dropped (pointer) or moved (Alt + arrows). Your app applies the move. Not called for a drop in place or a cancel.',
    onVisibilityChange: 'the visibility toggle or its shortcut is used.',
    onLockChange: 'the lock toggle or its shortcut is used.',
  },
  variants: {
    indent:
      'Container prop: the depth step of the nested rows, sm 10px, md 14px (the tree-indent token, default), lg 18px.',
    variant:
      'Emphasis of the drop-inside row. soft = soft 3 fill with a 1px dashed border-strong outline (default); solid = solid 9 fill with the on text; outline = the 1.5px solid edge alone; ghost = tint 2 fill.',
    radius:
      'Corner radius token. The tree is frameless, so the rows take it (hover, selection and drop shapes). Unset keeps md.',
  },
});
