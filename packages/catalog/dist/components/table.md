# Table

> A data table with sortable columns, row selection, row actions, a toolbar and a pager.

- Import: `import { Table } from '@caustic/react';`
- Copy the source instead: `npx @caustic/cli add table`
- Id: `table`, category data
- Roles: `display.data`, `collection.list`
- Placement: page, stage
- Also known as: data grid, datatable, grid, spreadsheet, rows and columns, records

## When to use

- Numeric columns align to the end with tabular numerals.
- Often placed with [input](input.md), [button](button.md), [badge](badge.md), [avatar](avatar.md), [section-header](section-header.md), [empty-state](empty-state.md).

## When not to use

- Use [list](list.md) instead when the items read better as rows without columns.
- Use [list-description](list-description.md) instead when the facts all describe one object.
- If nothing here fits your situation, see [When no component fits](../guide.md#when-no-component-fits) and do not force this component in.

## Variants

The default value is marked with *.

- `variant`: outline*, subtle, soft, ghost. Container face and matching header. outline = surface fill + 1px inset edge (border-subtle), raised header set off by a line (the default). subtle = bg-sunken fill + 1px inset edge, muted header with a line. soft = bg-sunken fill, no edge, header a darker tint of the fill, no line. ghost = no fill, no edge, header with no fill and a hairline only, so the grid sits on the page. A table is a layout component and has no tone.
- `radius`: none, xs, sm, md*, lg, xl. Container corner by radius token. md is the card corner.
- `dividers`: true*, false.
- `size`: sm, md*, lg, xl.

## Props of `Table`

- `columns`: `TableColumn[]`, required. { key: string; header: ReactNode; align?: "start" | "end"; sortable?: boolean; width?: number }. align "end" is for numeric columns (tabular numerals).
- `defaultSelectedKeys`: `string[]`, default `[]`. Uncontrolled initial selection.
- `maxHeight`: `number`. Caps the scroll area height in px; the body scrolls under the sticky header. Unset, the table grows with its rows (the header is sticky either way).
- `page`: `number`. Current page (1-based); enables the pager together with pageCount.
- `pageCount`: `number`. Total pages.
- `pagerLabel`: `string`, default `Pagination`. Accessible name of the pager nav. Distinguish it when several tables share a page.
- `renderCell`: `(row: TableRow, column: TableColumn) => ReactNode`. Custom cell content (member cell with avatar, status badge). Defaults to String(row[column.key]).
- `rowActions`: `(row: TableRow) => ReactNode`. Adds a trailing 40px column with an empty header; render an IconButton xs with aria-label "Row actions".
- `rowLabel`: `(row: TableRow) => string`. Accessible name for the row checkbox ("Select Mina"). Defaults to the first column value.
- `rows`: `TableRow[]`, required. Records keyed by column key; each has an `id: string` used as the row key.
- `selectable`: `boolean`, default `false`. Adds the checkbox column and aria-selected on rows.
- `selectedKeys`: `string[]`. Controlled selection.
- `selectionMode`: `'none' | 'single'`, default `none`. single: one row is chosen by click, Enter or Space; no checkbox column. The chosen row (aria-selected) takes the same fill.selected overlay as a multi-select row, with its first and last cells rounded. Uses selectedKeys / defaultSelectedKeys / onSelectedKeysChange with at most one key.
- `sort`: `{ key: string; direction: 'ascending' | 'descending' } | null`. Controlled sort; the table never reorders rows itself.
- `summary`: `ReactNode`. Footer summary; defaults to "<n> of <total> selected" when selectable.
- `toolbar`: `ReactNode`. Content of the toolbar row (search field, filter and primary buttons; use a flexible spacer to push actions to the end).

## Events

- `onPageChange(number)`: a page button, previous or next is activated
- `onRowActivate(TableRow)`: a row is clicked or activated from the keyboard
- `onSelectedKeysChange(string[])`: a row checkbox or select-all is toggled; select-all from mixed selects every row
- `onSortChange({ key: string; direction: "ascending" | "descending"; })`: a sort button is activated; an unsorted or descending column becomes ascending, an ascending one descending

## Keyboard

- `Tab`: moves through sort buttons, checkboxes, row actions and page buttons in DOM order
- `Space`: toggles a focused checkbox
- `Enter`: activates a focused sort or page button

## Pointer and motion

- clicking a sort button cycles ascending and descending
- hovering a body row fills it with fill-hover

## Accessibility

- Native table: th scope="col" in thead; the actions column header is empty but present.
- A sorted heading sets aria-sort="ascending" or "descending"; the sort control is a real button and its glyph is aria-hidden.
- Row checkboxes are named "Select <name>"; the header one "Select all", with the mixed state.
- With selectionMode single or onRowActivate the rows are focusable (roving tabindex, arrow keys); the chosen row is also marked by aria-selected, not by its fill alone.
- Selected rows set aria-selected; selection is also shown by the checkbox, not by tint alone.
- The pager is a nav labelled "Pagination"; the current page has aria-current="page".
- Status badges in cells carry text, never color alone.

## Examples

Table:

```tsx
<Table
  columns={columns} rows={rows} renderCell={renderCell} rowActions={rowActions} toolbar={toolbar}
  selectable defaultSelectedKeys={['mina']} sort={{ key: 'member', direction: 'descending' }} page={1} pageCount={2}
  rowLabel={row => String(row.member).split(' ')[0] ?? ''}
/>
```

Sticky header:

```tsx
const columns: TableColumn[] = [
  { key: 'member', header: 'Member', sortable: true },
  { key: 'role', header: 'Role' },
  { key: 'status', header: 'Status' },
  { key: 'edits', header: 'Edits', align: 'end', sortable: true },
];

const rows: TableRow[] = [
  { id: 'mina', member: 'Mina Kang', email: 'mina@orbit.co', role: 'Admin', status: 'Active', edits: '1,284' },
  { id: 'jun', member: 'Jun Seo', email: 'jun@orbit.co', role: 'Editor', status: 'Invited', edits: '0' },
  { id: 'caustic', member: 'Caustic', email: 'agent@example.com', role: 'Agent', status: 'Working', edits: '3,912' },
  { id: 'dahee', member: 'Dahee Han', email: 'dahee@orbit.co', role: 'Viewer', status: 'Suspended', edits: '56' },
];

const longRows: TableRow[] = Array.from({ length: 3 }, (_, i) => rows.map(r => ({ ...r, id: `${r.id}-${i}` }))).flat();

const avatarOf = (id: string): ReactNode => {
  id = id.replace(/-\d+$/, '');
  const name = String(rows.find(r => r.id === id)?.member);
  if (id === 'caustic') return <Avatar name={name} kind="agent" />;
  return <Avatar name={name} color={id === 'mina' ? 'coral' : id === 'jun' ? 'iris' : 'mint'} />;
};

const status = (value: string): ReactNode => {
  if (value === 'Active') return <Badge tone="success" dot>Active</Badge>;
  if (value === 'Invited') return <Badge tone="info" dot>Invited</Badge>;
  if (value === 'Working') return <Badge tone="neutral" dot>Working</Badge>;
  return <Badge tone="neutral" dot>Suspended</Badge>;
};

const renderCell = (row: TableRow, column: TableColumn): ReactNode => {
  if (column.key === 'member') {
    return (
      <div className="flex items-center gap-10">
        {avatarOf(row.id)}
        <div>
          <b className="block font-medium">{String(row.member)}</b>
          <span className="text-small font-normal text-text-tertiary [[aria-selected=true]_&]:text-text-secondary">{String(row.email)}</span>
        </div>
      </div>
    );
  }
  if (column.key === 'status') return status(String(row.status));
  return String(row[column.key]);
};

const rowActions = () => <IconButton label="Row actions" size="xs"><Ellipsis /></IconButton>;

<Table
  columns={columns} rows={longRows} renderCell={renderCell} rowActions={rowActions} maxHeight={280}
  summary={`${longRows.length} members`}
/>
```

## Related

Built from [checkbox](checkbox.md).

## What to check

- Keyboard handling is built in. Do not add the same key handling again.
- Run `npx @caustic/cli check <file>` after you write the code and fix every error.
- Then check alignment, spacing, states and both themes by eye: [Checking](../guide.md#checking).
