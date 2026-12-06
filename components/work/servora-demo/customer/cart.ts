import type { MenuChoice, MenuItem } from '@/content/servora-demo';

export type CartLine = Readonly<{
  id: number;
  item: MenuItem;
  size: MenuChoice;
  extras: readonly MenuChoice[];
  quantity: number;
}>;

export const unitPrice = ({ item, size, extras }: CartLine) =>
  item.price + size.price + extras.reduce((sum, extra) => sum + extra.price, 0);

export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
