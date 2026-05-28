export type ItemCategory =
  | 'Monitor/Tech'
  | 'Premium Chair'
  | 'Bike'
  | 'Clothing/Gear'
  | 'Other';

export interface Booking {
  id: string;
  createdAt: string;

  // Step 1
  name: string;
  phone: string;
  dorm: string;
  room: string;

  // Step 2
  items: ItemCategory[];
  notes: string;

  // Step 3
  pickupDate: string; // "2025-06-XX"
  pickupSlot: string; // e.g. "9AM–11AM"

  // Admin
  completed: boolean;
}

export interface FormData {
  name: string;
  phone: string;
  dorm: string;
  room: string;
  items: ItemCategory[];
  notes: string;
  pickupDate: string;
  pickupSlot: string;
}

export const DORM_OPTIONS = [
  'EVGR',
  'Munger',
  'Mirrielees',
  'Toyon',
  'Wilbur',
  'Branner',
  'Stern',
  'FloMo',
  'Roble',
  "Gov's Corner",
  'Escondido',
  'Other',
] as const;

export const ITEM_CATEGORIES: { label: ItemCategory; icon: string }[] = [
  { label: 'Monitor/Tech', icon: 'Monitor' },
  { label: 'Premium Chair', icon: 'Armchair' },
  { label: 'Bike', icon: 'Bike' },
  { label: 'Clothing/Gear', icon: 'Shirt' },
  { label: 'Other', icon: 'Package' },
];

export const TIME_SLOTS = [
  '9AM–11AM',
  '11AM–1PM',
  '1PM–3PM',
  '3PM–5PM',
  '5PM–7PM',
  '7PM–9PM',
] as const;

export const PRIORITY_PICKUP_DATES = [
  {
    iso: '2026-06-11',
    day: 'Thu',
    num: 11,
    monthLabel: 'Jun',
    note: 'Night before move-out',
  },
  {
    iso: '2026-06-12',
    day: 'Fri',
    num: 12,
    monthLabel: 'Jun',
    note: 'Undergrad move-out morning',
  },
  {
    iso: '2026-06-14',
    day: 'Sun',
    num: 14,
    monthLabel: 'Jun',
    note: 'Graduate move-out weekend',
  },
] as const;
