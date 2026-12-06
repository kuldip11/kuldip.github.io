'use client';

import { useState } from 'react';

import { AppIcon } from '@/components/portfolio/AppIcon';
import { waiterCopy as copy, waiterOrders, waiterRequests } from '@/content/servora-operations-demo';

import { WaiterOrderScreen } from './waiter/WaiterOrderScreen';
import { WaiterQueue } from './waiter/WaiterQueue';

const screens = [
  { key: 'home', label: copy.home, icon: 'apps' },
  { key: 'orders', label: copy.orders, icon: 'summary' },
  { key: 'new-order', label: copy.newOrder, icon: 'plus' },
] as const;

export const WaiterDemo = () => {
  const [screen, setScreen] = useState<(typeof screens)[number]['key']>('home');
  const [orders, setOrders] = useState(waiterOrders);
  const [filter, setFilter] = useState<(typeof copy.filters)[number]>('Ready');
  const [notice, setNotice] = useState<string | null>(null);
  const ready = orders.filter(({ status }) => status === 'Ready to serve');
  const queue = filter === 'Ready' ? ready : orders.filter(({ status }) => filter === 'All' || status !== 'Served');
  const open = ({ table, status }: { table: string; status: string }) => setNotice(copy.tableNotice(table, status));
  const serve = ({ table }: { table: string }) => {
    setOrders((current) => current.map((item) => (item.table === table ? { ...item, status: 'Served' } : item)));
    setNotice(copy.servedNotice(table));
  };

  return (
    <div className="servora-phone mx-auto max-w-[430px] overflow-hidden rounded-2xl border">
      <header className="flex items-center justify-between gap-2 border-b border-demo-line bg-demo-card p-3 sm:p-4">
        <div>
          <p className="text-xs text-demo-muted">{copy.restaurant}</p>
          <h3 className="text-sm font-semibold">{copy.service}</h3>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-demo-muted-surface text-xs font-bold text-demo-brand">
          {copy.initials}
        </span>
      </header>
      <div className="p-3 sm:p-4">
        {notice ? (
          <div
            role="status"
            className="mb-3 flex items-center justify-between gap-2 rounded-lg bg-demo-muted-surface px-3 py-1 text-xs font-semibold text-demo-brand"
          >
            {notice}
            <button
              type="button"
              aria-label={copy.clearNotice}
              onClick={() => setNotice(null)}
              className="grid size-9 shrink-0 place-items-center"
            >
              <AppIcon name="x" />
            </button>
          </div>
        ) : null}
        {screen === 'home' ? (
          <>
            <h4 className="mb-3 text-xl font-semibold">{copy.greeting}</h4>
            <dl className="grid grid-cols-3 divide-x divide-white/20 overflow-hidden rounded-xl bg-demo-brand py-3 text-center text-white">
              {[
                [copy.ready, ready.length],
                [copy.requests, waiterRequests.length],
                [copy.tables, 10],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse gap-0.5 px-1">
                  <dt className="text-xs text-white/85">{label}</dt>
                  <dd className="text-lg font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => setScreen('new-order')}
              className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-demo-brand text-sm font-semibold text-white"
            >
              <AppIcon name="briefcase" /> {copy.start}
            </button>
            <div className="mt-4 flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold">{copy.attention}</h4>
              <button
                type="button"
                onClick={() => {
                  setFilter('All');
                  setScreen('orders');
                }}
                className="min-h-9 text-xs font-semibold text-demo-brand"
              >
                {copy.viewAll}
              </button>
            </div>
            <WaiterQueue items={[...ready, ...waiterRequests]} onOpen={open} />
          </>
        ) : null}
        {screen === 'orders' ? (
          <>
            <h4 className="text-lg font-semibold">{copy.queue}</h4>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg bg-demo-muted-surface p-1">
              {copy.filters.map((label) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={filter === label}
                  onClick={() => setFilter(label)}
                  className="min-h-9 rounded-md text-xs font-semibold text-demo-muted aria-pressed:bg-demo-card aria-pressed:text-demo-brand"
                >
                  {label}
                </button>
              ))}
            </div>
            <WaiterQueue items={queue} onOpen={open} onServe={serve} />
          </>
        ) : null}
        {screen === 'new-order' ? (
          <WaiterOrderScreen
            onSend={(table) => {
              setNotice(copy.sent(table));
              setScreen('home');
            }}
          />
        ) : null}
      </div>
      <div className="grid grid-cols-3 border-t border-demo-line bg-demo-card p-2">
        {screens.map(({ key, label, icon }) => (
          <button
            key={key}
            type="button"
            aria-current={screen === key ? 'step' : undefined}
            onClick={() => setScreen(key)}
            className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg text-xs font-semibold text-demo-muted aria-[current=step]:bg-demo-muted-surface aria-[current=step]:text-demo-brand"
          >
            <AppIcon name={icon} className="size-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
