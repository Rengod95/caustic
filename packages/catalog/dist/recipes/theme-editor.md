# Theme and token editor

> Pick a theme, inspect how tokens resolve, edit colours and bindings, and review the change.

Recipe id: `theme-editor`. Get a prompt for it with `npx @caustic-ui/cli prompt theme-editor`.

## Regions

### start

The themes to start from, as selectable preview cards.

- Roles: `choice.single`
- Usually filled by: [side-panel](../components/side-panel.md), [theme-gallery](../components/theme-gallery.md)

### stage

The token map: ramps as colour tiles and the chain of one selected token.

- Roles: `display.token`
- Usually filled by: [color-tile](../components/color-tile.md), [alias-chain](../components/alias-chain.md), [tabs](../components/tabs.md)

### inspector

Edit the selected token: its colour and its binding.

- Roles: `input.color`, `property.editor`, `property.panel`
- Usually filled by: [side-panel](../components/side-panel.md), [color-well](../components/color-well.md), [color-picker](../components/color-picker.md), [input](../components/input.md), [inspector-bindings](../components/inspector-bindings.md)

### overlay

Review the token changes in a dialog.

- Roles: `overlay.modal`, `display.change`, `action.primary`
- Usually filled by: [dialog](../components/dialog.md), [token-diff](../components/token-diff.md), [button](../components/button.md)

## Notes

- Swatch colours are data, set through a CSS custom property; the chrome around them still uses tokens.
- ColorPicker is the popover a ColorWell opens; reach for the well first, not an inline picker.
- Spatial profile (Product): T5 ramps 48px, T4 swatch groups 24px, T3 panels 24px / inner 16px, T1 Bento trays 4px bezel/gap, T0 token/hex lockup 4px.

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
