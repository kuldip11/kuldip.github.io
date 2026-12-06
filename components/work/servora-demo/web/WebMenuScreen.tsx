import { posCopy as copy, posMenu } from '@/content/servora-operations-demo';

import { rupees } from '../customer/cart';

export const WebMenuScreen = ({
  selectedItem,
  onSelect,
}: {
  selectedItem: string | null;
  onSelect: (name: string) => void;
}) => {
  const details = posMenu.find(({ name }) => selectedItem === name);
  return (
    <div>
      <h4 className="text-lg font-bold">{copy.menuTitle}</h4>
      <p className="mt-1 text-xs text-demo-muted">{copy.menuCaption}</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {posMenu.map(({ name, group, price }) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={selectedItem === name}
              onClick={() => onSelect(name)}
              className="h-full w-full rounded-xl border border-demo-line bg-demo-card p-3 text-left aria-pressed:border-demo-brand aria-pressed:bg-demo-muted-surface"
            >
              <strong className="block text-sm">{name}</strong>
              <span className="mt-1 block text-xs text-demo-muted">
                {group} · {rupees(price)}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {details ? (
        <p role="status" className="mt-3 rounded-lg bg-demo-muted-surface p-3 text-xs font-semibold text-demo-brand">
          {copy.menuStatus(details.name, details.status)}
        </p>
      ) : null}
    </div>
  );
};
