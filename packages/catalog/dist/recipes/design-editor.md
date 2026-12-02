# Design editor

> A canvas design tool: titlebar, pages and layers, the canvas with its marks and floating tools, and an inspector.

Recipe id: `design-editor`. Get a prompt for it with `npx @caustic-ui/cli prompt design-editor`.

## Regions

### titlebar

File name and sync state, undo and redo, the editor mode switch, collaborators and Share.

- Roles: `navigation.global`, `choice.single`, `display.identity`, `action.primary`, `overlay.hint`
- Usually filled by: [badge](../components/badge.md), [tooltip](../components/tooltip.md), [icon-button](../components/icon-button.md), [segmented-control](../components/segmented-control.md), [avatar](../components/avatar.md), [button](../components/button.md)

### start

Pages and the layer tree, with a filter field, in a tabbed side panel.

- Roles: `navigation.local`, `collection.tree`, `input.text`
- Usually filled by: [side-panel](../components/side-panel.md), [tabs](../components/tabs.md), [nav-list](../components/nav-list.md), [input](../components/input.md), [layer-tree](../components/layer-tree.md), [section-header](../components/section-header.md)

### canvas

Rulers, frame labels, the selection, guides and comments.

- Roles: `canvas.surface`, `canvas.annotation`
- Usually filled by: [canvas-ruler](../components/canvas-ruler.md), [frame-label](../components/frame-label.md), [canvas-selection](../components/canvas-selection.md), [canvas-guide](../components/canvas-guide.md), [canvas-comment](../components/canvas-comment.md)

### overlay

Floating tools over the canvas: the tool bar, selection actions, key hints and zoom.

- Roles: `canvas.control`, `action.group`
- Usually filled by: [floating-bar](../components/floating-bar.md), [button](../components/button.md), [kbd](../components/kbd.md), [number-stepper](../components/number-stepper.md)

### inspector

Properties of the selection in sections: frame, auto layout, fill, radius, effects, layer and export.

- Roles: `property.panel`, `property.editor`, `action.group`
- Usually filled by: [side-panel](../components/side-panel.md), [button-group](../components/button-group.md), [position-size](../components/position-size.md), [auto-layout](../components/auto-layout.md), [property-stack](../components/property-stack.md), [corner-radius](../components/corner-radius.md), [slider](../components/slider.md), [number-field](../components/number-field.md)

## Notes

- The app owns the frame: a titlebar band, SidePanel for the start and end regions, a stage and an overlay layer, laid out with plain grid or flex.
- Canvas marks take canvas coordinates through rect; floating bars and hints go in the overlay layer above the stage.
- The human selection is ink with square handles.
- One primary action in the titlebar (Share); the rest of the chrome stays neutral.
- Spatial profile (Compact/Inspector): T5 sections 24px, T3 panel padding 12-16px, T2 row gap 8px, T1 bezel 4px, T0 lockup 2px via data-density="compact".

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
