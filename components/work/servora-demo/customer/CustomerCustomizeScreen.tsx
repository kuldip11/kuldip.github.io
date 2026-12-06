import { useState } from 'react';

import { guestMenu as copy, type MenuChoice } from '@/content/servora-demo';

import { rupees, unitPrice, type CartLine } from './cart';
import { QuantityControl } from './QuantityControl';

export const CustomerCustomizeScreen = ({
  line,
  editing,
  onBack,
  onSave,
}: {
  line: CartLine;
  editing: boolean;
  onBack: () => void;
  onSave: (line: CartLine) => void;
}) => {
  const [draft, setDraft] = useState(line);
  const toggleExtra = (extra: MenuChoice) => {
    setDraft((current) => ({
      ...current,
      extras: current.extras.includes(extra)
        ? current.extras.filter((item) => item !== extra)
        : [...current.extras, extra],
    }));
  };

  return (
    <>
      <header className="bg-demo-brand p-4 text-white sm:p-5">
        <button type="button" onClick={onBack} className="min-h-9 text-sm font-semibold underline underline-offset-4">
          {editing ? copy.order : copy.menu}
        </button>
        <h3 tabIndex={-1} data-demo-heading className="mt-1 font-serif text-2xl font-bold">
          {draft.item.name}
        </h3>
        <p className="mt-2 text-sm text-white/85">{draft.item.description}</p>
      </header>
      <div className="space-y-5 p-4 sm:p-5">
        <fieldset>
          <legend className="text-sm font-bold">{copy.size}</legend>
          {draft.item.sizes.map((size) => (
            <label key={size.label} className="flex min-h-11 items-center gap-2 border-b border-demo-line text-sm">
              <input
                type="radio"
                name="servora-dish-size"
                className="size-4 accent-demo-brand"
                checked={draft.size === size}
                onChange={() => setDraft((current) => ({ ...current, size }))}
              />
              <span>{size.label}</span>
              <span className="ml-auto text-demo-muted">{rupees(draft.item.price + size.price)}</span>
            </label>
          ))}
        </fieldset>
        {draft.item.extras.length > 0 ? (
          <fieldset>
            <legend className="text-sm font-bold">{copy.options}</legend>
            {draft.item.extras.map((extra) => (
              <label key={extra.label} className="flex min-h-11 items-center gap-2 border-b border-demo-line text-sm">
                <input
                  type="checkbox"
                  className="size-4 accent-demo-brand"
                  checked={draft.extras.includes(extra)}
                  onChange={() => toggleExtra(extra)}
                />
                <span>{extra.label}</span>
                <span className="ml-auto text-demo-muted">+ {rupees(extra.price)}</span>
              </label>
            ))}
          </fieldset>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-demo-line bg-demo-card p-3">
        <QuantityControl
          value={draft.quantity}
          onChange={(quantity) => setDraft((current) => ({ ...current, quantity }))}
        />
        <button
          type="button"
          onClick={() => onSave(draft)}
          className="min-h-11 flex-1 rounded-lg bg-demo-brand px-2 text-sm font-semibold text-white"
        >
          {editing ? copy.save : copy.add} · {rupees(unitPrice(draft) * draft.quantity)}
        </button>
      </div>
    </>
  );
};
