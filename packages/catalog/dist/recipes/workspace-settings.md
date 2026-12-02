# Workspace settings

> A settings page for a team: section navigation, forms, members, plan and billing, notifications and a danger zone.

Recipe id: `workspace-settings`. Get a prompt for it with `npx @caustic-ui/cli prompt workspace-settings`.

## Regions

### page

Section navigation down the side, sticky on wide screens and on top on narrow ones.

- Roles: `navigation.local`
- Usually filled by: [nav-list](../components/nav-list.md)

### form

Profile forms in titled sections: upload, labelled fields with hints and errors, and one save footer.

- Roles: `layout.form`, `input.text`, `input.file`
- Usually filled by: [field](../components/field.md), [input](../components/input.md), [file-upload](../components/file-upload.md), [alert](../components/alert.md)

### form

Invite people: a list of addresses, a role picker, the send action and the confirmation.

- Roles: `input.text`, `input.pick`, `action.primary`, `feedback.transient`
- Usually filled by: [section-header](../components/section-header.md), [field](../components/field.md), [tag-input](../components/tag-input.md), [select](../components/select.md), [button](../components/button.md), [toast](../components/toast.md)

### page

Members and invoices as tables with identity, inline role pickers, status and row menus.

- Roles: `collection.list`, `display.identity`, `display.status`
- Usually filled by: [section-header](../components/section-header.md), [table](../components/table.md), [avatar](../components/avatar.md), [select](../components/select.md), [badge](../components/badge.md), [menu](../components/menu.md), [icon-button](../components/icon-button.md)

### card

The current plan and seat use, and read-only billing details that can be copied.

- Roles: `layout.container`, `display.data`, `feedback.progress`
- Usually filled by: [card](../components/card.md), [badge](../components/badge.md), [progress](../components/progress.md), [button](../components/button.md), [list-description](../components/list-description.md)

### form

Notification preferences: switches with descriptions, checkbox and radio groups, a small option toggle.

- Roles: `choice.toggle`, `choice.multi`, `choice.single`, `layout.form`
- Usually filled by: [switch](../components/switch.md), [checkbox](../components/checkbox.md), [radio-group](../components/radio-group.md), [toggle-group](../components/toggle-group.md), [field](../components/field.md)

### overlay

A danger zone whose destructive action asks for typed confirmation in a dialog.

- Roles: `overlay.modal`, `action.primary`
- Usually filled by: [dialog](../components/dialog.md), [field](../components/field.md), [input](../components/input.md), [button](../components/button.md)

## Notes

- Each section has a SectionHeader; sections are resting surfaces with a hairline, never a shadow.
- A switch applies at once; fields in the form save with the form footer.
- Keep one primary action on the page (the upgrade); other actions are outline or ghost.
- Destructive actions use the danger tone and confirm in a Dialog; nothing else needs a modal.
- Spatial profile (Product): T5 sections 48px with 1:1 dividers, T4 form blocks 24px, T3 cards 24px / inner 16px, T0 lockup 4px; cap copy at measure-body.

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
