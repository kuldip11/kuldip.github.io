'use client';

import { useState } from 'react';

import { AppIcon } from '@/components/portfolio/AppIcon';
import { demoTickets, kitchenCopy as copy, type TicketStatus } from '@/content/servora-demo';

const statusColor: Record<TicketStatus, string> = {
  HELD: 'text-amber-300',
  NEW: 'text-blue-300',
  PREPARING: 'text-orange-300',
  READY: 'text-emerald-300',
};

const actionColor: Record<TicketStatus, string> = {
  HELD: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
  NEW: 'bg-blue-500 text-slate-950 hover:bg-blue-400',
  PREPARING: 'bg-amber-400 text-slate-950 hover:bg-amber-300',
  READY: '',
};

export const KitchenDemo = () => {
  const [tickets, setTickets] = useState(demoTickets);
  const advance = (id: string, status: TicketStatus) =>
    setTickets((current) => current.map((ticket) => (ticket.id === id ? { ...ticket, status } : ticket)));
  const activeCount = tickets.filter((ticket) => ticket.status !== 'READY').length;

  return (
    <div className="servora-kitchen overflow-hidden rounded-2xl border">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-demo-line bg-demo-muted-surface p-3 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full bg-amber-400 text-slate-950">
            <AppIcon name="testing" />
          </span>
          <h3 className="text-sm font-bold">{copy.title}</h3>
        </div>
        <p className="rounded-full bg-demo-card px-2.5 py-1 text-xs text-demo-muted">
          {copy.station} · {copy.active(activeCount)}
        </p>
      </header>
      <div className="grid grid-cols-1 gap-px bg-demo-line sm:grid-cols-2 lg:grid-cols-4">
        {copy.columns.map(({ status, label, action }, index) => {
          const inColumn = tickets.filter((ticket) => ticket.status === status);
          const next = copy.columns[index + 1]?.status;
          return (
            <section
              key={status}
              aria-labelledby={`demo-kitchen-${status}`}
              className="min-w-0 bg-demo-base sm:min-h-52"
            >
              <header className="flex items-center justify-between border-b border-demo-line bg-demo-muted-surface px-3 py-2 text-sm">
                <h4 id={`demo-kitchen-${status}`} className={`font-semibold ${statusColor[status]}`}>
                  {label}
                </h4>
                <span className="rounded-full bg-demo-card px-2 py-0.5 text-xs text-demo-muted">{inColumn.length}</span>
              </header>
              <div className="grid content-start gap-2 p-2.5">
                {inColumn.map((ticket) => (
                  <article key={ticket.id} className="rounded-xl border border-demo-line bg-demo-card p-3">
                    <div className="flex flex-wrap justify-between gap-1 text-xs">
                      <strong>{ticket.table}</strong>
                      <span className="text-demo-muted">
                        #{ticket.id} · {ticket.time}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 border-t border-demo-line pt-2 text-sm">
                      {ticket.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {ticket.note ? <p className="mt-1 text-xs text-demo-muted">{ticket.note}</p> : null}
                    {action && next ? (
                      <button
                        type="button"
                        onClick={() => advance(ticket.id, next)}
                        className={`mt-3 min-h-10 w-full rounded-lg px-2 text-xs font-bold ${actionColor[status]}`}
                      >
                        {action}
                      </button>
                    ) : null}
                  </article>
                ))}
                {inColumn.length === 0 ? (
                  <p className="py-3 text-center text-xs text-demo-muted">{copy.noTickets}</p>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
