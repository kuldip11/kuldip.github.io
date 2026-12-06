'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

import { AppIcon } from '@/components/portfolio/AppIcon';
import { servoraDemo as copy } from '@/content/servora-demo';

const Loading = () => (
  <div className="grid min-h-72 place-items-center text-sm text-foreground-secondary" role="status">
    {copy.loading}
  </div>
);

const demos = {
  customer: dynamic(() => import('./CustomerDemo').then((module) => module.CustomerDemo), {
    ssr: false,
    loading: Loading,
  }),
  waiter: dynamic(() => import('./WaiterDemo').then((module) => module.WaiterDemo), { ssr: false, loading: Loading }),
  kitchen: dynamic(() => import('./KitchenDemo').then((module) => module.KitchenDemo), {
    ssr: false,
    loading: Loading,
  }),
  web: dynamic(() => import('./WebDemo').then((module) => module.WebDemo), { ssr: false, loading: Loading }),
};

type Role = keyof typeof demos;
const tabId = (role: Role) => `servora-tab-${role}`;
const panelId = (role: Role) => `servora-panel-${role}`;

export const ServoraDemo = () => {
  const root = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState<Role>('customer');
  const [sessions, setSessions] = useState<Partial<Record<Role, number>>>({ customer: 0 });

  useEffect(() => {
    const element = root.current;
    if (started || !element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { rootMargin: '160px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [started]);

  const select = (role: Role) => {
    setActive(role);
    setSessions((current) => (current[role] === undefined ? { ...current, [role]: 0 } : current));
  };

  const navigate = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = copy.roles.length - 1;
    const destinations = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const destination = destinations[event.key as keyof typeof destinations];
    if (destination === undefined) return;
    event.preventDefault();
    const { key } = copy.roles[destination];
    select(key);
    document.getElementById(tabId(key))?.focus();
  };

  return (
    <div ref={root} className="servora-demo mt-5 overflow-hidden rounded-2xl border border-border-strong bg-surface">
      {started ? (
        <>
          <div
            role="tablist"
            aria-label={copy.tabsLabel}
            className="grid grid-cols-2 gap-1 border-b border-border bg-surface-muted p-2 sm:grid-cols-4"
          >
            {copy.roles.map(({ key, label, icon }, index) => (
              <button
                key={key}
                id={tabId(key)}
                role="tab"
                type="button"
                aria-selected={active === key}
                aria-controls={panelId(key)}
                tabIndex={active === key ? 0 : -1}
                className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-foreground-secondary hover:bg-surface aria-selected:bg-surface aria-selected:text-primary aria-selected:shadow-sm sm:text-sm"
                onClick={() => select(key)}
                onKeyDown={(event) => navigate(event, index)}
              >
                <AppIcon name={icon} className="size-4 shrink-0" />
                {label}
              </button>
            ))}
          </div>
          {copy.roles.map(({ key, hint }) => {
            const Demo = demos[key];
            const session = sessions[key];
            return (
              <div
                key={key}
                id={panelId(key)}
                role="tabpanel"
                aria-labelledby={tabId(key)}
                hidden={active !== key}
                className="p-3 sm:p-5"
              >
                {session === undefined ? null : (
                  <>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="text-sm leading-relaxed text-foreground-secondary">{hint}</p>
                      <button
                        type="button"
                        className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                        onClick={() => setSessions((current) => ({ ...current, [key]: session + 1 }))}
                      >
                        <AppIcon name="refresh" className="size-3.5" />
                        {copy.reset}
                      </button>
                    </div>
                    <Demo key={session} />
                  </>
                )}
              </div>
            );
          })}
        </>
      ) : (
        <div className="grid min-h-48 place-items-center bg-surface-muted p-4">
          <button type="button" onClick={() => setStarted(true)} className="pitch-button">
            {copy.start}
          </button>
        </div>
      )}
    </div>
  );
};
