export const servoraDemo = {
  id: 'interactive-demo',
  title: 'Try Servora',
  action: 'Try interactive demo',
  description: 'Explore the workflows a guest, waiter, kitchen team, or manager uses during service.',
  sampleData: 'Demo data',
  tabsLabel: 'Servora applications',
  start: 'Start demo',
  loading: 'Loading demo…',
  reset: 'Reset demo',
  roles: [
    {
      key: 'customer',
      label: 'Customer Ordering',
      icon: 'apps',
      hint: 'Browse the menu, customize a dish, and send a demo order to the kitchen.',
    },
    {
      key: 'waiter',
      label: 'Waiter',
      icon: 'briefcase',
      hint: 'Check the service queue or take a new order for a table.',
    },
    { key: 'kitchen', label: 'Kitchen Display', icon: 'testing', hint: 'Start a ticket and mark it ready for pickup.' },
    {
      key: 'web',
      label: 'Management & POS',
      icon: 'summary',
      hint: 'Move an order through service or explore the menu and business screens.',
    },
  ],
} as const;

export const guestMenu = {
  welcome: 'Welcome to',
  restaurant: 'Mumbai 1',
  welcomeNote: 'Good to have you here. Order whenever you’re ready.',
  table: 'Table T1',
  tableContext: 'Table T1 · Dine in',
  search: 'Search dishes, drinks or ingredients',
  menu: 'Menu',
  featured: 'Popular tonight',
  categories: ['Popular', 'Coffee', 'Bakery', 'Mains', 'Sides'],
  noMatches: 'No dishes match your search.',
  viewOrder: 'View order',
  order: 'Your order',
  emptyCart: 'Your order is empty. Pick something from the menu to get started.',
  add: 'Add to order',
  save: 'Save choices',
  size: 'Choose your size',
  options: 'Add something extra',
  edit: 'Edit choices',
  remove: 'Remove',
  decrease: 'Decrease quantity',
  increase: 'Increase quantity',
  subtotal: 'Subtotal',
  taxes: 'Taxes',
  total: 'Total',
  reward: 'Reward',
  applyReward: 'Apply WELCOME10 reward',
  removeReward: 'Remove WELCOME10 reward',
  submit: 'Send order to kitchen',
  status: 'It’s cooking',
  statusNote: 'Your demo order is moving through the kitchen.',
  estimated: 'Estimated ready',
  time: '12–18 min',
  steps: ['Received', 'Confirmed', 'Cooking', 'Ready'],
  currentRound: 'Current round',
  service: 'Need anything?',
  requests: ['Call waiter', 'Water', 'Request bill'],
  itemCount: (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`,
  requested: (request: string) => `${request} request sent`,
} as const;

export type MenuChoice = Readonly<{ label: string; price: number }>;
export type MenuItem = Readonly<{
  id: string;
  name: string;
  description: string;
  category: (typeof guestMenu.categories)[number];
  price: number;
  sizes: readonly MenuChoice[];
  extras: readonly MenuChoice[];
}>;

const coffeeSizes = [
  { label: 'Regular', price: 0 },
  { label: 'Large', price: 40 },
] as const;
const coffeeExtras = [
  { label: 'Extra espresso shot', price: 30 },
  { label: 'Oat milk', price: 40 },
] as const;
const regularSize = [{ label: 'Regular', price: 0 }] as const;

export const menuItems: readonly MenuItem[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and a smooth layer of foam.',
    category: 'Coffee',
    price: 89,
    sizes: coffeeSizes,
    extras: coffeeExtras,
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    description: 'Slow-steeped coffee served over ice.',
    category: 'Coffee',
    price: 119,
    sizes: coffeeSizes,
    extras: coffeeExtras,
  },
  {
    id: 'banana-bread',
    name: 'Banana Bread',
    description: 'A slice of freshly baked banana bread.',
    category: 'Bakery',
    price: 79,
    sizes: regularSize,
    extras: [],
  },
  {
    id: 'pizza',
    name: 'Truffle mushroom pizza',
    description: 'Stone-baked crust, roasted mushrooms, mozzarella and thyme.',
    category: 'Mains',
    price: 560,
    sizes: [
      { label: 'Regular · 10 inch', price: 0 },
      { label: 'Large · 13 inch', price: 170 },
    ],
    extras: [
      { label: 'Extra mushrooms', price: 60 },
      { label: 'Chilli oil', price: 30 },
      { label: 'Gluten-free crust', price: 90 },
    ],
  },
  {
    id: 'mezze',
    name: 'Garden mezze',
    description: 'Hummus, labneh and warm pita.',
    category: 'Sides',
    price: 380,
    sizes: regularSize,
    extras: [],
  },
];

export const kitchenCopy = {
  title: 'Kitchen Display',
  station: 'All stations',
  active: (count: number) => `${count} active`,
  noTickets: 'No tickets',
  columns: [
    { status: 'HELD', label: 'Held', action: 'Fire course' },
    { status: 'NEW', label: 'New', action: 'Start cooking' },
    { status: 'PREPARING', label: 'In Prep', action: 'Mark ready' },
    { status: 'READY', label: 'Ready', action: null },
  ],
} as const;

export type TicketStatus = (typeof kitchenCopy.columns)[number]['status'];
export type DemoTicket = Readonly<{
  id: string;
  table: string;
  time: string;
  status: TicketStatus;
  items: readonly string[];
  note?: string;
}>;

export const demoTickets: readonly DemoTicket[] = [
  {
    id: '1049',
    table: 'Table T2',
    time: '02:41',
    status: 'HELD',
    items: ['1 × Cafe Latte'],
    note: 'Hold until the first course is served',
  },
  { id: '1048', table: 'Table T3', time: '04:18', status: 'NEW', items: ['1 × Cappuccino'], note: 'Regular' },
  {
    id: '1047',
    table: 'Table T2',
    time: '08:42',
    status: 'PREPARING',
    items: ['2 × Cappuccino'],
    note: 'Large · Extra espresso shot',
  },
];
