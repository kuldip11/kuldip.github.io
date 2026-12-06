import { useState } from 'react';

import { AppIcon } from '@/components/portfolio/AppIcon';
import { guestMenu } from '@/content/servora-demo';
import { waiterCopy as copy, waiterMenu } from '@/content/servora-operations-demo';

import { rupees } from '../customer/cart';
import { DemoGlyph } from '../DemoGlyph';

export const WaiterOrderScreen = ({ onSend }: { onSend: (table: number) => void }) => {
  const [table, setTable] = useState(8);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof copy.categories)[number]>('Popular');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [review, setReview] = useState(false);
  const lines = waiterMenu.filter(({ name }) => (cart[name] ?? 0) > 0);
  const total = lines.reduce((sum, { name, price }) => sum + price * cart[name], 0);
  const count = lines.reduce((sum, { name }) => sum + cart[name], 0);
  const items = waiterMenu.filter(
    ({ name, category: itemCategory }) =>
      (category === 'Popular' || itemCategory === category) && name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const change = (name: string, diff: number) =>
    setCart((current) => ({ ...current, [name]: (current[name] ?? 0) + diff }));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-demo-muted-surface p-3">
        <div>
          <strong className="block text-sm">{copy.table(table)}</strong>
          <span className="text-xs text-demo-muted">{copy.tableNote}</span>
        </div>
        <button
          type="button"
          onClick={() => setTable((current) => (current === 8 ? 10 : 8))}
          className="min-h-9 text-xs font-semibold text-demo-brand underline"
        >
          {copy.changeTable}
        </button>
      </div>
      {review ? (
        <>
          <h4 className="font-bold">{copy.review}</h4>
          <ul className="divide-y divide-demo-line rounded-xl border border-demo-line bg-demo-card px-3">
            {lines.map(({ name, price }) => (
              <li key={name} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                <span>
                  {cart[name]} × {name}
                </span>
                <span className="flex items-center gap-2">
                  {rupees(price * cart[name])}
                  <button
                    type="button"
                    className="min-h-9 text-xs font-semibold text-demo-brand underline"
                    onClick={() => change(name, -1)}
                  >
                    {copy.remove}
                  </button>
                </span>
              </li>
            ))}
            {count === 0 ? <li className="py-3 text-sm text-demo-muted">{copy.void}</li> : null}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setReview(false)}
              className="min-h-11 text-xs font-semibold text-demo-brand underline"
            >
              {copy.back}
            </button>
            <button
              type="button"
              disabled={count === 0}
              onClick={() => onSend(table)}
              className="min-h-11 rounded-lg bg-demo-brand px-3 text-xs font-semibold text-white disabled:opacity-40"
            >
              {copy.submit} · {rupees(total)}
            </button>
          </div>
        </>
      ) : (
        <>
          <label className="flex min-h-11 items-center gap-2 rounded-lg border border-demo-line bg-demo-card px-3 text-demo-muted">
            <DemoGlyph icon="search" />
            <input
              type="search"
              aria-label={copy.search}
              placeholder={copy.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 py-2 text-sm text-demo-ink"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {copy.categories.map((label) => (
              <button
                type="button"
                key={label}
                aria-pressed={category === label}
                onClick={() => setCategory(label)}
                className="min-h-9 rounded-full border border-demo-line bg-demo-card px-2.5 text-xs font-semibold aria-pressed:bg-demo-brand aria-pressed:text-white"
              >
                {label}
              </button>
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {items.map(({ name, price }) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => change(name, 1)}
                  className="h-full w-full rounded-xl border border-demo-line bg-demo-card p-2.5 text-left"
                >
                  <span className="mb-2 grid h-12 place-items-center rounded-lg bg-demo-muted-surface text-demo-brand">
                    <AppIcon name="apps" />
                  </span>
                  <strong className="block text-sm">{name}</strong>
                  <span className="mt-1 flex flex-wrap justify-between gap-1 text-xs text-demo-muted">
                    {rupees(price)}
                    <span className="font-semibold text-demo-brand">{cart[name] ? `+${cart[name]}` : copy.add}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {items.length === 0 ? <p className="py-2 text-sm text-demo-muted">{copy.noDishes}</p> : null}
          {count > 0 ? (
            <button
              type="button"
              onClick={() => setReview(true)}
              className="flex min-h-11 w-full flex-wrap items-center justify-between gap-1 rounded-lg bg-demo-brand px-3 py-2 text-xs font-semibold text-white"
            >
              <span>
                {guestMenu.itemCount(count)} · {rupees(total)}
              </span>
              <span>{copy.review}</span>
            </button>
          ) : null}
        </>
      )}
    </div>
  );
};
