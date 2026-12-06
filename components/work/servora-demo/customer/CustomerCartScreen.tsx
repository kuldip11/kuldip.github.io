import { guestMenu as copy } from '@/content/servora-demo';

import { rupees, unitPrice, type CartLine } from './cart';
import { QuantityControl } from './QuantityControl';

type Props = {
  cart: readonly CartLine[];
  subtotal: number;
  reward: boolean;
  onToggleReward: () => void;
  onBack: () => void;
  onEdit: (line: CartLine) => void;
  onQuantityChange: (id: number, quantity: number) => void;
  onSubmit: () => void;
};

export const CustomerCartScreen = ({
  cart,
  subtotal,
  reward,
  onToggleReward,
  onBack,
  onEdit,
  onQuantityChange,
  onSubmit,
}: Props) => {
  const tax = subtotal * 0.05;
  const discount = reward ? subtotal * 0.1 : 0;
  return (
    <div className="p-4 sm:p-5">
      <button
        type="button"
        onClick={onBack}
        className="min-h-9 text-sm font-semibold text-demo-brand underline underline-offset-4"
      >
        {copy.menu}
      </button>
      <h3 tabIndex={-1} data-demo-heading className="mt-1 font-serif text-2xl font-bold">
        {copy.order}
      </h3>
      <p className="mt-1 text-sm text-demo-muted">{copy.tableContext}</p>
      {cart.length === 0 ? <p className="mt-4 text-sm text-demo-muted">{copy.emptyCart}</p> : null}
      {cart.length > 0 ? (
        <>
          <ul className="mt-3 divide-y divide-demo-line">
            {cart.map((line) => {
              const options = [line.size.label, ...line.extras.map(({ label }) => label)].join(' · ');
              const updateQuantity = (value: number) => onQuantityChange(line.id, value);
              return (
                <li key={line.id} className="flex flex-wrap items-start justify-between gap-2 py-3">
                  <div className="min-w-0 flex-1">
                    <strong className="text-sm">{line.item.name}</strong>
                    <p className="text-xs leading-relaxed text-demo-muted">{options}</p>
                    <div className="flex flex-wrap gap-x-3">
                      <button
                        type="button"
                        onClick={() => onEdit(line)}
                        className="min-h-9 text-xs font-semibold text-demo-brand underline"
                      >
                        {copy.edit}
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuantityChange(line.id, 0)}
                        className="min-h-9 text-xs text-demo-muted underline"
                      >
                        {copy.remove}
                      </button>
                    </div>
                  </div>
                  <div className="grid justify-items-end gap-1">
                    <strong className="text-sm">{rupees(unitPrice(line) * line.quantity)}</strong>
                    <QuantityControl value={line.quantity} onChange={updateQuantity} />
                  </div>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            aria-pressed={reward}
            onClick={onToggleReward}
            className="my-3 min-h-11 w-full rounded-lg border border-dashed border-demo-line px-3 text-left text-xs font-semibold text-demo-brand aria-pressed:bg-demo-muted-surface"
          >
            {reward ? copy.removeReward : copy.applyReward}
          </button>
          <dl className="grid grid-cols-[1fr_auto] gap-1 text-sm">
            <dt>{copy.subtotal}</dt>
            <dd>{rupees(subtotal)}</dd>
            <dt>{copy.taxes}</dt>
            <dd>{rupees(tax)}</dd>
            {reward ? (
              <>
                <dt>{copy.reward}</dt>
                <dd>−{rupees(discount)}</dd>
              </>
            ) : null}
            <dt className="font-bold">{copy.total}</dt>
            <dd className="font-bold">{rupees(subtotal + tax - discount)}</dd>
          </dl>
          <button
            type="button"
            onClick={onSubmit}
            className="mt-4 min-h-11 w-full rounded-xl bg-demo-brand px-3 text-sm font-semibold text-white"
          >
            {copy.submit}
          </button>
        </>
      ) : null}
    </div>
  );
};
