import { useState } from 'react';

import { posCopy as copy, type PosOrder, type PosStatus } from '@/content/servora-operations-demo';

import { rupees } from '../customer/cart';
import { DemoGlyph } from '../DemoGlyph';

const statuses: Record<PosStatus, string> = {
  Preparing: 'bg-amber-100 text-amber-900',
  Ready: 'bg-blue-100 text-blue-900',
  Served: 'bg-emerald-100 text-emerald-900',
  'Payment required': 'bg-violet-100 text-violet-900',
};

export const WebOrdersScreen = ({
  orders,
  onAdvance,
}: {
  orders: readonly PosOrder[];
  onAdvance: (order: PosOrder) => void;
}) => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<string>(copy.allStatuses);
  const filtered = orders.filter(
    (order) =>
      (status === copy.allStatuses || order.status === status) &&
      `${order.id} ${order.table}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="rounded-xl border border-demo-line bg-demo-card p-3">
      <h4 className="text-lg font-bold">{copy.tabs[2].label}</h4>
      <p className="text-xs text-demo-muted">{copy.orderCount(filtered.length)}</p>
      <div className="my-3 flex flex-wrap gap-2">
        <label className="flex min-h-10 min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-demo-line px-2 text-demo-muted">
          <DemoGlyph icon="search" className="size-4 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={copy.orderSearch}
            placeholder={copy.orderSearch}
            className="min-w-0 flex-1 py-2 text-xs text-demo-ink"
          />
        </label>
        <select
          aria-label={copy.orderColumns[1]}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="min-h-10 rounded-lg border border-demo-line bg-demo-card px-2 text-xs text-demo-muted"
        >
          {[copy.allStatuses, ...copy.statuses].map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
      </div>
      {filtered.length > 0 ? (
        <>
          <div
            aria-hidden="true"
            className="hidden grid-cols-[1fr_1fr_.6fr_1fr] gap-2 border-y border-demo-line bg-demo-base p-2 text-xs font-semibold text-demo-muted md:grid"
          >
            {copy.orderColumns.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
          <ul className="divide-y divide-demo-line">
            {filtered.map((order) => (
              <li
                key={order.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2.5 text-xs md:grid-cols-[1fr_1fr_.6fr_1fr] md:px-2"
              >
                <div>
                  <strong className="block">{order.table}</strong>
                  <span className="text-demo-muted">{order.id}</span>
                </div>
                <span className={`w-fit rounded-full px-1.5 py-0.5 font-semibold ${statuses[order.status]}`}>
                  {order.status}
                </span>
                <span className="font-semibold">{rupees(order.total)}</span>
                <button
                  type="button"
                  onClick={() => onAdvance(order)}
                  className="min-h-9 w-fit rounded-lg bg-demo-muted-surface px-2 text-xs font-semibold text-demo-brand"
                >
                  {order.status === 'Preparing'
                    ? copy.markReady
                    : order.status === 'Ready'
                      ? copy.markServed
                      : copy.view}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="py-3 text-sm text-demo-muted">{copy.noOrders}</p>
      )}
    </div>
  );
};
