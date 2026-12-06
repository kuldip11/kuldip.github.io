import { waiterCopy as copy } from '@/content/servora-operations-demo';

type Entry = { table: string; status: string; ref: string };

export const WaiterQueue = ({
  items,
  onOpen,
  onServe,
}: {
  items: readonly Entry[];
  onOpen: (item: Entry) => void;
  onServe?: (item: Entry) => void;
}) => (
  <ul className="mt-2 grid gap-2">
    {items.map((entry) => {
      const canServe = onServe && entry.status === 'Ready to serve';
      return (
        <li
          key={entry.table}
          className="flex flex-wrap items-center gap-2 rounded-xl border border-demo-line bg-demo-card p-2.5 sm:gap-3"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-demo-muted-surface text-xs font-bold text-demo-brand">
            {entry.table}
          </span>
          <div className="min-w-0 flex-1">
            <strong className="block text-sm">{entry.status}</strong>
            <span className="block text-xs text-demo-muted">{entry.ref}</span>
          </div>
          <button
            type="button"
            onClick={() => (canServe ? onServe(entry) : onOpen(entry))}
            className="min-h-9 rounded-full bg-demo-muted-surface px-2.5 text-xs font-semibold text-demo-brand"
          >
            {canServe ? copy.serve : copy.open}
          </button>
        </li>
      );
    })}
    {items.length === 0 ? <li className="py-4 text-sm text-demo-muted">{copy.noOrders}</li> : null}
  </ul>
);
