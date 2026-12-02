# Analytics dashboard

> An admin analytics page: filters, headline metrics, charts, a sortable account table and an activity feed.

Recipe id: `analytics-dashboard`. Get a prompt for it with `npx @caustic-ui/cli prompt analytics-dashboard`.

## Regions

### page

Page header with the title, the data freshness line and the page-level actions.

- Roles: `layout.structure`, `action.primary`, `action.secondary`
- Usually filled by: [section-header](../components/section-header.md), [button](../components/button.md)

### page

A dismissible page alert when the data is incomplete or stale, with a recovery action.

- Roles: `feedback.inline`
- Usually filled by: [alert](../components/alert.md), [button](../components/button.md)

### page

One filter bar for the whole page: search, pickers, a date range, plan and status toggles, tags.

- Roles: `input.text`, `input.pick`, `input.date`, `choice.single`, `choice.multi`
- Usually filled by: [input](../components/input.md), [select](../components/select.md), [combobox](../components/combobox.md), [date-picker](../components/date-picker.md), [segmented-control](../components/segmented-control.md), [chip](../components/chip.md), [tag-input](../components/tag-input.md), [button](../components/button.md)

### page

A row of headline metrics, each with its change and a short trend.

- Roles: `display.metric`
- Usually filled by: [card](../components/card.md)

### card

Charts inside cards, with a small switch for the measure shown and a short summary under the chart.

- Roles: `layout.container`, `display.data`, `choice.single`
- Usually filled by: [card](../components/card.md), [segmented-control](../components/segmented-control.md), [alert](../components/alert.md)

### page

The account table: sort, select, page, row menus, status badges and an empty state when filters match nothing.

- Roles: `collection.list`, `display.data`, `display.status`, `feedback.empty`
- Usually filled by: [section-header](../components/section-header.md), [table](../components/table.md), [badge](../components/badge.md), [progress](../components/progress.md), [menu](../components/menu.md), [icon-button](../components/icon-button.md), [empty-state](../components/empty-state.md)

### card

Recent activity by people and the agent, paged, beside a card that is still loading.

- Roles: `collection.list`, `display.identity`, `feedback.progress`
- Usually filled by: [card](../components/card.md), [timeline](../components/timeline.md), [avatar](../components/avatar.md), [pagination](../components/pagination.md), [skeleton](../components/skeleton.md), [badge](../components/badge.md)

## Notes

- There is no chart component: draw charts with the category-* colour tokens, one hue per series, inside a Card.
- One primary action in the page header; the other header and toolbar actions stay outline or ghost.
- Filters reset the table to page one and offer a way to clear them all.
- Show loading with Skeleton in the final layout, not a spinner over the page.
- Spatial profile (Product): T5 sections 48px, T4 card grids 24px, T3 cards 24px / inner 16px, T0 lockup 4px; Bento KPI trays keep 4px bezel and 4px gap.

Start from this layout and change it to fit the brief. Do not keep a region that the screen does not need.
