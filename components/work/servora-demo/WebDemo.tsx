'use client';

import { useState } from 'react';

import { AppIcon } from '@/components/portfolio/AppIcon';
import { posCopy as copy, posOrders, type PosOrder } from '@/content/servora-operations-demo';

import { WebBusinessScreen } from './web/WebBusinessScreen';
import { WebMenuScreen } from './web/WebMenuScreen';
import { WebOrdersScreen } from './web/WebOrdersScreen';
import { WebOverviewScreen } from './web/WebOverviewScreen';

type Screen = (typeof copy.tabs)[number]['key'];

export const WebDemo = () => {
  const [screen, setScreen] = useState<Screen>('orders');
  const [notice, setNotice] = useState<string | null>(null);
  const [franchiseCreated, setFranchiseCreated] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState<string | null>(null);
  const [branch, setBranch] = useState<string>(copy.allBranches);
  const [orders, setOrders] = useState(posOrders);

  const advance = (order: PosOrder) => {
    const next = order.status === 'Preparing' ? 'Ready' : order.status === 'Ready' ? 'Served' : null;
    if (next) {
      setOrders((current) => current.map((item) => (item.id === order.id ? { ...item, status: next } : item)));
      setNotice(copy.updated(order.id, next));
    } else {
      setNotice(copy.orderDetails(order.id, order.table, order.status));
    }
  };

  return (
    <div className="servora-pos overflow-hidden rounded-2xl border">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-demo-line bg-demo-card px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-demo-brand text-white">
            <AppIcon name="apps" />
          </span>
          <div>
            <h3 className="text-sm font-bold">{copy.title}</h3>
            <p className="text-xs text-demo-muted">{copy.restaurant}</p>
          </div>
        </div>
        <label className="flex items-center gap-1.5 rounded-full border border-demo-line px-2.5 text-xs">
          <span className="font-semibold text-demo-muted">{copy.branch}</span>
          <select
            className="min-h-9 max-w-full bg-demo-card text-sm font-semibold"
            value={branch}
            onChange={(event) => setBranch(event.target.value)}
          >
            {[copy.allBranches, ...copy.branches].map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </header>
      <div className="grid sm:grid-cols-[8.5rem_minmax(0,1fr)]">
        <div className="grid grid-cols-2 content-start gap-1 border-b border-demo-line bg-demo-card p-2 min-[420px]:grid-cols-4 sm:grid-cols-1 sm:border-r sm:border-b-0">
          {copy.tabs.map(({ key, label, icon }) => (
            <button
              key={key}
              type="button"
              aria-current={key === screen ? 'step' : undefined}
              onClick={() => {
                setScreen(key);
                setNotice(null);
              }}
              className="flex min-h-10 min-w-0 items-center gap-1.5 rounded-lg px-1.5 text-left text-xs font-semibold text-demo-muted hover:bg-demo-muted-surface aria-[current=step]:bg-demo-muted-surface aria-[current=step]:text-demo-brand sm:px-2"
            >
              <AppIcon name={icon} className="size-4 shrink-0" />
              {label}
            </button>
          ))}
        </div>
        <div className="min-w-0 p-3 sm:p-4">
          {notice ? (
            <div
              role="status"
              className="mb-3 flex items-center justify-between gap-2 rounded-lg bg-demo-muted-surface px-3 py-1 text-xs font-semibold text-demo-brand"
            >
              {notice}
              <button
                type="button"
                aria-label={copy.dismiss}
                onClick={() => setNotice(null)}
                className="grid size-9 shrink-0 place-items-center"
              >
                <AppIcon name="x" />
              </button>
            </div>
          ) : null}
          {screen === 'orders' ? (
            <WebOrdersScreen
              orders={orders.filter((order) => branch === copy.allBranches || branch === order.branch)}
              onAdvance={advance}
            />
          ) : null}
          {screen === 'overview' ? <WebOverviewScreen /> : null}
          {screen === 'business' ? (
            <WebBusinessScreen
              franchiseCreated={franchiseCreated}
              onFranchiseCreate={() => {
                setFranchiseCreated(true);
                setNotice(copy.franchiseCreated);
              }}
              onBranch={(label) => {
                setBranch(label);
                setNotice(copy.branchDetails(label));
              }}
            />
          ) : null}
          {screen === 'menu' ? <WebMenuScreen selectedItem={selectedMenuItem} onSelect={setSelectedMenuItem} /> : null}
        </div>
      </div>
    </div>
  );
};
