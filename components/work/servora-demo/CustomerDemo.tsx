'use client';

import { useEffect, useRef, useState } from 'react';

import { guestMenu as copy, type MenuItem } from '@/content/servora-demo';

import { rupees, unitPrice, type CartLine } from './customer/cart';
import { CustomerCartScreen } from './customer/CustomerCartScreen';
import { CustomerCustomizeScreen } from './customer/CustomerCustomizeScreen';
import { CustomerMenuScreen } from './customer/CustomerMenuScreen';
import { CustomerStatusScreen } from './customer/CustomerStatusScreen';

type Screen = 'menu' | 'customize' | 'cart' | 'status';

export const CustomerDemo = () => {
  const [screen, setScreen] = useState<Screen>('menu');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof copy.categories)[number]>('Popular');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [reward, setReward] = useState(false);
  const [request, setRequest] = useState<string | null>(null);
  const [draft, setDraft] = useState<CartLine | null>(null);
  const id = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (screen !== 'menu') root.current?.querySelector<HTMLElement>('[data-demo-heading]')?.focus();
  }, [screen]);

  const openDish = (item: MenuItem) => {
    setDraft({ id: ++id.current, item, size: item.sizes[0], extras: [], quantity: 1 });
    setScreen('customize');
  };

  const editDish = (line: CartLine) => {
    setDraft(line);
    setScreen('customize');
  };

  const editing = draft !== null && cart.some((line) => line.id === draft.id);
  const quantity = cart.reduce((total, line) => total + line.quantity, 0);
  const subtotal = cart.reduce((total, line) => total + unitPrice(line) * line.quantity, 0);

  const saveDish = (line: CartLine) => {
    setCart((current) => (editing ? current.map((item) => (item.id === line.id ? line : item)) : [...current, line]));
    setScreen('cart');
  };

  const changeQuantity = (lineId: number, next: number) => {
    setCart((current) =>
      next === 0
        ? current.filter((line) => line.id !== lineId)
        : current.map((line) => (line.id === lineId ? { ...line, quantity: next } : line)),
    );
  };

  return (
    <div
      ref={root}
      className="servora-phone servora-customer mx-auto max-w-[430px] overflow-hidden rounded-2xl border text-demo-ink"
    >
      {screen === 'menu' ? (
        <CustomerMenuScreen
          query={query}
          category={category}
          onSearch={setQuery}
          onCategory={setCategory}
          onCustomize={openDish}
        />
      ) : null}
      {screen === 'menu' && cart.length > 0 ? (
        <div className="border-t border-demo-line bg-demo-card p-3">
          <button
            type="button"
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-demo-brand px-4 text-sm font-semibold text-white"
            onClick={() => setScreen('cart')}
          >
            <span>{copy.itemCount(quantity)}</span>
            <span>
              {copy.viewOrder} · {rupees(subtotal)}
            </span>
          </button>
        </div>
      ) : null}
      {screen === 'customize' && draft ? (
        <CustomerCustomizeScreen
          key={draft.id}
          line={draft}
          editing={editing}
          onBack={() => setScreen(editing ? 'cart' : 'menu')}
          onSave={saveDish}
        />
      ) : null}
      {screen === 'cart' ? (
        <CustomerCartScreen
          cart={cart}
          subtotal={subtotal}
          reward={reward}
          onToggleReward={() => setReward((current) => !current)}
          onBack={() => setScreen('menu')}
          onEdit={editDish}
          onQuantityChange={changeQuantity}
          onSubmit={() => setScreen('status')}
        />
      ) : null}
      {screen === 'status' ? <CustomerStatusScreen cart={cart} request={request} onRequest={setRequest} /> : null}
    </div>
  );
};
