import { useMemo, useState } from 'react';
import {
  Badge,
  Input,
  Select,
  SelectOption,
  Table,
  type TableColumn,
  type TableRow,
  type TableSort,
} from '@caustic-ui/react';
import { Search } from '@caustic-ui/react/icons';

const PAGE_SIZE = 2;

const columns: TableColumn[] = [
  { key: 'order', header: 'Order', sortable: true },
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'status', header: 'Status' },
  { key: 'total', header: 'Total', align: 'end', sortable: true },
];

const orders: TableRow[] = [
  { id: 'ord-1042', order: '#1042', customer: 'Mina Kang', status: 'paid', total: '$128.00' },
  { id: 'ord-1043', order: '#1043', customer: 'Jun Seo', status: 'pending', total: '$64.50' },
  { id: 'ord-1044', order: '#1044', customer: 'Dahee Han', status: 'refunded', total: '$210.00' },
  { id: 'ord-1045', order: '#1045', customer: 'Caustic Agent', status: 'failed', total: '$18.00' },
  { id: 'ord-1046', order: '#1046', customer: 'Sora Lim', status: 'paid', total: '$342.10' },
];

function statusBadge(value: string) {
  switch (value) {
    case 'paid':
      return (
        <Badge tone="success" dot>
          Paid
        </Badge>
      );
    case 'pending':
      return (
        <Badge tone="warning" dot>
          Pending
        </Badge>
      );
    case 'refunded':
      return (
        <Badge tone="neutral" dot>
          Refunded
        </Badge>
      );
    default:
      return (
        <Badge tone="danger" dot>
          Failed
        </Badge>
      );
  }
}

export function DataTableFilters() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState<TableSort | null>(null);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = orders.filter((row) => {
      if (status !== 'all' && row.status !== status) return false;
      if (needle === '') return true;
      return (
        String(row.order).toLowerCase().includes(needle) ||
        String(row.customer).toLowerCase().includes(needle)
      );
    });
    if (sort === null) return filtered;
    const direction = sort.direction === 'ascending' ? 1 : -1;
    return filtered.toSorted(
      (a, b) =>
        direction * String(a[sort.key]).localeCompare(String(b[sort.key]), 'en', { numeric: true }),
    );
  }, [query, status, sort]);

  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const pageRows = visible.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const toolbar = (
    <div className="flex items-center gap-8">
      <Input
        aria-label="Search orders"
        placeholder="Search orders"
        prefix={<Search />}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setPage(1);
        }}
      />
      <Select
        aria-label="Status filter"
        value={status}
        onValueChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
      >
        <SelectOption value="all">All statuses</SelectOption>
        <SelectOption value="paid">Paid</SelectOption>
        <SelectOption value="pending">Pending</SelectOption>
        <SelectOption value="refunded">Refunded</SelectOption>
        <SelectOption value="failed">Failed</SelectOption>
      </Select>
      <span className="w-[37px] text-small tabular-nums text-text-secondary">{visible.length}</span>
    </div>
  );

  return (
    <div className="grid gap-16 p-16">
      <Table
        columns={columns}
        rows={pageRows}
        renderCell={(row, column) =>
          column.key === 'status' ? statusBadge(String(row.status)) : String(row[column.key])
        }
        toolbar={toolbar}
        selectable
        selectedKeys={selectedKeys}
        onSelectedKeysChange={setSelectedKeys}
        sort={sort}
        onSortChange={setSort}
        page={current}
        pageCount={pageCount}
        onPageChange={setPage}
        pagerLabel="Orders pages"
      />
    </div>
  );
}
