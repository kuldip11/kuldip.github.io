import { guestMenu as copy } from '@/content/servora-demo';

import { DemoGlyph } from '../DemoGlyph';

import type { CartLine } from './cart';

export const CustomerStatusScreen = ({
  cart,
  request,
  onRequest,
}: {
  cart: readonly CartLine[];
  request: string | null;
  onRequest: (label: string) => void;
}) => (
  <>
    <header className="bg-demo-brand p-4 text-white sm:p-5">
      <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">{copy.tableContext}</p>
      <h3 tabIndex={-1} data-demo-heading className="mt-1 font-serif text-2xl font-bold">
        {copy.status}
      </h3>
      <p className="mt-2 text-sm text-white/85">{copy.statusNote}</p>
    </header>
    <div className="space-y-4 p-4 sm:p-5">
      <div className="rounded-xl border border-demo-line bg-demo-card p-3">
        <p className="text-xs text-demo-muted">{copy.estimated}</p>
        <strong className="font-serif text-xl">{copy.time}</strong>
        <ol className="mt-4 grid grid-cols-4 gap-1 text-center text-[0.6875rem] font-semibold text-demo-muted">
          {copy.steps.map((step, index) => (
            <li key={step} aria-current={index === 2 ? 'step' : undefined}>
              <span
                className={
                  index < 3
                    ? 'mx-auto mb-1 grid size-6 place-items-center rounded-full bg-demo-brand text-white'
                    : 'mx-auto mb-1 block size-6 rounded-full bg-demo-muted-surface'
                }
              >
                {index < 2 ? <DemoGlyph icon="check" className="size-3.5" /> : null}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-xl border border-demo-line bg-demo-card p-3 text-sm">
        <h4 className="font-semibold">{copy.currentRound}</h4>
        <ul className="mt-1 text-demo-muted">
          {cart.map((line) => (
            <li key={line.id}>
              {line.quantity} × {line.item.name}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-serif text-xl font-bold">{copy.service}</h4>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {copy.requests.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => onRequest(label)}
              className="min-h-11 rounded-lg border border-demo-line bg-demo-card px-1 text-xs font-semibold text-demo-brand"
            >
              {label}
            </button>
          ))}
        </div>
        {request ? (
          <p
            role="status"
            className="mt-2 rounded-lg bg-demo-muted-surface p-2 text-center text-xs font-semibold text-demo-brand"
          >
            {copy.requested(request)}
          </p>
        ) : null}
      </div>
    </div>
  </>
);
