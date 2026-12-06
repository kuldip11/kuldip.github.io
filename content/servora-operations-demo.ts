export const waiterCopy = {
  restaurant: 'Mumbai 1',
  service: 'Kabir’s service',
  initials: 'KM',
  greeting: 'Good evening',
  home: 'Home',
  orders: 'Orders',
  newOrder: 'New order',
  start: 'Start new order',
  ready: 'Ready now',
  requests: 'Requests',
  tables: 'Active tables',
  attention: 'Needs attention',
  viewAll: 'View all',
  open: 'Open',
  serve: 'Mark served',
  queue: 'Service queue',
  filters: ['Ready', 'Active', 'All'],
  noOrders: 'No orders in this view.',
  served: 'Served',
  void: 'No items added yet.',
  changeTable: 'Change table',
  table: (table: number) => `Table T${table}`,
  tableNote: 'Dine in',
  search: 'Search dishes',
  categories: ['Popular', 'Starters', 'Mains', 'Sides'],
  noDishes: 'No dishes match your search.',
  add: 'Add',
  remove: 'Remove',
  review: 'Review order',
  back: 'Back to menu',
  submit: 'Send to kitchen',
  sent: (table: number) => `Demo order for T${table} sent to the kitchen.`,
  servedNotice: (table: string) => `Order for ${table} marked served.`,
  tableNotice: (table: string, status: string) => `${table} · ${status}`,
  clearNotice: 'Dismiss message',
} as const;

type WaiterStatus = 'Ready to serve' | 'Preparing' | 'New order' | 'Payment required' | 'Served';
export type WaiterOrder = Readonly<{ table: string; status: WaiterStatus; ref: string }>;
export const waiterOrders: readonly WaiterOrder[] = [
  { table: 'T12', status: 'Ready to serve', ref: '#1048 · 18 min' },
  { table: 'T03', status: 'Preparing', ref: '#1046 · 12 min' },
  { table: 'T09', status: 'New order', ref: '#1049 · 3 min' },
  { table: 'TA', status: 'Payment required', ref: '#1041 · ₹920' },
];

export const waiterRequests = [
  { table: 'T07', status: 'Water requested', ref: '2 guests' },
  { table: 'T04', status: 'Bill requested', ref: '₹1,840 · 6 guests' },
] as const;

type WaiterCategory = Exclude<(typeof waiterCopy.categories)[number], 'Popular'>;
export const waiterMenu: readonly { name: string; price: number; category: WaiterCategory }[] = [
  { name: 'Butter Chicken', price: 420, category: 'Mains' },
  { name: 'Paneer Tikka', price: 310, category: 'Starters' },
  { name: 'Dal Makhani', price: 280, category: 'Mains' },
  { name: 'Garlic Naan', price: 90, category: 'Sides' },
];

export const posCopy = {
  title: 'POS System',
  restaurant: 'Servora Demo',
  branch: 'Branch',
  allBranches: 'All branches',
  branches: ['Mumbai 1', 'Mumbai 2'],
  tabs: [
    { key: 'overview', label: 'Overview', icon: 'apps' },
    { key: 'business', label: 'Business', icon: 'architecture' },
    { key: 'orders', label: 'Orders', icon: 'summary' },
    { key: 'menu', label: 'Menu', icon: 'article' },
  ],
  orderSearch: 'Search order ID or table',
  orderCount: (count: number) => `${count} ${count === 1 ? 'order' : 'orders'}`,
  orderColumns: ['Order', 'Status', 'Total', 'Action'],
  statuses: ['Preparing', 'Ready', 'Served', 'Payment required'],
  allStatuses: 'All statuses',
  noOrders: 'No orders match these filters.',
  markReady: 'Mark ready',
  markServed: 'Mark served',
  view: 'View',
  updated: (id: string, status: string) => `${id} moved to ${status}.`,
  orderDetails: (id: string, table: string, status: string) => `${id} · ${table} · ${status}`,
  dismiss: 'Dismiss message',
  overviewTitle: 'Today at a glance',
  metrics: [
    ['Open orders', '18'],
    ['Ready now', '6'],
    ['Net sales', '₹42.8k'],
  ],
  chart: 'Order activity',
  chartHeights: [35, 52, 42, 74, 60, 88, 70, 95, 78, 64],
  businessTitle: 'Business structure',
  business: 'Bean & Brew Cafe',
  franchise: 'Mumbai Franchise',
  newFranchise: 'North Region Franchise',
  createFranchise: 'Create franchise',
  franchiseCreated: 'North Region Franchise created.',
  branchDetails: (branch: string) => `Branch selected · ${branch}`,
  businessDetails: '2 branches · Mumbai 1 and Mumbai 2',
  menuTitle: 'Menu management',
  menuCaption: 'Select an item to view its details.',
  menuStatusLabel: 'Availability',
  menuStatus: (name: string, status: string) => `${name} · ${status}`,
} as const;

export type PosStatus = (typeof posCopy.statuses)[number];
export type PosOrder = {
  id: string;
  table: string;
  branch: (typeof posCopy.branches)[number];
  total: number;
  status: PosStatus;
};

export const posOrders: readonly PosOrder[] = [
  { id: '#1048', table: 'Table T3', branch: 'Mumbai 1', total: 526, status: 'Preparing' },
  { id: '#1047', table: 'Table T7', branch: 'Mumbai 1', total: 1290, status: 'Ready' },
  { id: '#1046', table: 'Takeaway', branch: 'Mumbai 2', total: 79, status: 'Payment required' },
  { id: '#1045', table: 'Table T8', branch: 'Mumbai 2', total: 192, status: 'Served' },
];

export const posMenu = [
  { name: 'Cappuccino', group: 'Coffee', price: 89, status: 'Available' },
  { name: 'Cold Brew', group: 'Coffee', price: 119, status: 'Available' },
  { name: 'Truffle mushroom pizza', group: 'Mains', price: 560, status: 'Available' },
  { name: 'Banana Bread', group: 'Bakery', price: 79, status: 'Low stock' },
] as const;
