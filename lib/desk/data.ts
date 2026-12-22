// Sample data for the merchant dashboard: the store "Atelier Lina" with 12 products,
// two weeks of orders and everything around them. It is built the same way on the
// server and in the browser (seeded random numbers), so pages hydrate without changes.
import type { ByLang } from '@/lib/i18n';
import { WILAYAS, ZONE_PRICES } from './wilayas';

// ---------- products ----------

export type ProductCategory = 'dresses' | 'accessories' | 'shoes' | 'bags' | 'beauty' | 'phone' | 'home' | 'other';
export type MissingInfo = 'photo' | 'description' | 'translation';

export interface Product {
  id: string;
  name: ByLang;
  price: number;
  /** What one unit costs the merchant, in dinars. */
  cost: number;
  stock: number;
  image?: string;
  position?: string;
  /** Background of the tile when there is no photo. */
  tint: string;
  category: ProductCategory;
  status: 'active' | 'draft';
  sizes?: readonly string[];
  missing: readonly MissingInfo[];
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'p1',
    name: { en: 'Embroidered Kabyle dress', fr: 'Robe kabyle brodée', ar: 'فستان قبائلي مطرّز' },
    price: 12800,
    cost: 6900,
    stock: 14,
    image: '/img/8eb762a789fb8dd931329ec8abc6a7f2.jpg',
    position: '50% 22%',
    tint: '#F3EEE6',
    category: 'dresses',
    status: 'active',
    sizes: ['S', 'M', 'L', 'XL'],
    missing: [],
  },
  {
    id: 'p2',
    name: { en: 'Embroidered caftan', fr: 'Caftan brodé', ar: 'قفطان مطرّز' },
    price: 16500,
    cost: 8800,
    stock: 3,
    image: '/img/ecee71a3c3459961235a17572ea9a528.jpg',
    position: '50% 30%',
    tint: '#EEF1FA',
    category: 'dresses',
    status: 'active',
    sizes: ['S', 'M', 'L'],
    missing: [],
  },
  {
    id: 'p3',
    name: { en: 'Silk scarf', fr: 'Foulard en soie', ar: 'وشاح حريري' },
    price: 2400,
    cost: 900,
    stock: 42,
    image: '/img/a033437c4ca378305784ee551ea4f613.jpg',
    position: '50% 50%',
    tint: '#F1F1EC',
    category: 'accessories',
    status: 'active',
    missing: [],
  },
  {
    id: 'p4',
    name: { en: 'Leather sandals', fr: 'Sandales en cuir', ar: 'صندل جلدي' },
    price: 3200,
    cost: 1500,
    stock: 18,
    image: '/img/8d3bb64fc5894253a10202cffd923b5c.jpg',
    position: '50% 60%',
    tint: '#F4EEF0',
    category: 'shoes',
    status: 'active',
    sizes: ['37', '38', '39', '40', '41'],
    missing: [],
  },
  {
    id: 'p5',
    name: { en: 'Leather tote', fr: 'Cabas en cuir', ar: 'حقيبة كتف جلدية' },
    price: 5900,
    cost: 2700,
    stock: 9,
    image: '/img/479268d3dea14f309c1d7afcd3d14107.jpg',
    position: '50% 45%',
    tint: '#F3EEE6',
    category: 'bags',
    status: 'active',
    missing: [],
  },
  {
    id: 'p6',
    name: { en: 'Velvet karakou', fr: 'Karakou en velours', ar: 'كاراكو مخملي' },
    price: 19900,
    cost: 11200,
    stock: 5,
    tint: '#EDE7F1',
    category: 'dresses',
    status: 'active',
    sizes: ['M', 'L'],
    missing: ['photo'],
  },
  {
    id: 'p7',
    name: { en: 'Wool shawl', fr: 'Châle en laine', ar: 'شال صوفي' },
    price: 3800,
    cost: 1600,
    stock: 26,
    tint: '#ECEFE8',
    category: 'accessories',
    status: 'active',
    missing: ['photo'],
  },
  {
    id: 'p8',
    name: { en: 'Summer gandoura', fr: 'Gandoura d’été', ar: 'قندورة صيفية' },
    price: 6500,
    cost: 3100,
    stock: 21,
    tint: '#E8EEF3',
    category: 'dresses',
    status: 'active',
    sizes: ['S', 'M', 'L', 'XL'],
    missing: ['photo', 'description'],
  },
  {
    id: 'p9',
    name: { en: 'Beaded clutch', fr: 'Pochette perlée', ar: 'حقيبة يد مطرّزة بالخرز' },
    price: 2200,
    cost: 900,
    stock: 11,
    tint: '#F3ECE8',
    category: 'bags',
    status: 'active',
    missing: ['photo'],
  },
  {
    id: 'p10',
    name: { en: 'Embroidered slippers', fr: 'Babouches brodées', ar: 'بلغة مطرّزة' },
    price: 1800,
    cost: 750,
    stock: 7,
    tint: '#EFEBE3',
    category: 'shoes',
    status: 'active',
    sizes: ['37', '38', '39', '40'],
    missing: ['photo', 'translation'],
  },
  {
    id: 'p11',
    name: { en: 'Embroidered belt', fr: 'Ceinture brodée', ar: 'حزام مطرّز' },
    price: 2900,
    cost: 1200,
    stock: 0,
    tint: '#EAE9F2',
    category: 'accessories',
    status: 'active',
    missing: ['photo'],
  },
  {
    id: 'p12',
    name: { en: 'Kabyle silver necklace', fr: 'Collier kabyle en argent', ar: 'قلادة قبائلية فضية' },
    price: 4500,
    cost: 2100,
    stock: 6,
    tint: '#EEF0F3',
    category: 'accessories',
    status: 'draft',
    missing: ['photo', 'description'],
  },
];

/** What "Add from a photo" makes in the demo from the merchant's phone picture of a bag. */
export const PHOTO_DRAFT = {
  name: { en: 'Leather bucket bag', fr: 'Sac seau en cuir', ar: 'حقيبة دلو جلدية' },
  description: {
    en: 'Soft leather bucket bag with a drawstring top and an adjustable shoulder strap. Room for a phone, a wallet and keys.',
    fr: 'Sac seau en cuir souple, fermeture à cordon et bandoulière réglable. Assez grand pour un téléphone, un portefeuille et des clés.',
    ar: 'حقيبة دلو من الجلد الناعم بإغلاق برباط وحزام كتف قابل للتعديل. تتّسع للهاتف والمحفظة والمفاتيح.',
  },
  price: 6400,
  /** Prices of the store's other bags, which the suggestion comes from. */
  range: [5900, 6900] as const,
  image: '/img/479268d3dea14f309c1d7afcd3d14107.jpg',
  position: '50% 38%',
} as const;

/** A product the merchant added in the demo. */
export interface AddedProduct {
  id: string;
  name: ByLang;
  price: number;
  stock: number;
  fromPhoto: boolean;
  /** Set on the products MARSA adds when it builds a store. */
  image?: string;
  position?: string;
  category?: ProductCategory;
}

export function addedToProduct(a: AddedProduct): Product {
  return {
    id: a.id,
    name: a.name,
    price: a.price,
    cost: Math.round(a.price * 0.48),
    stock: a.stock,
    image: a.image ?? (a.fromPhoto ? PHOTO_DRAFT.image : undefined),
    position: a.position ?? (a.fromPhoto ? PHOTO_DRAFT.position : undefined),
    tint: '#EEF1FA',
    category: a.category ?? (a.fromPhoto ? 'bags' : 'other'),
    status: 'active',
    missing: a.fromPhoto || a.image ? [] : ['photo', 'description'],
  };
}

/**
 * The current store's own products and buyers, set by the dashboard store (lib/desk/store.ts)
 * whenever its data changes, so lookups by id work for every store and not only the sample.
 */
let live: { products: readonly Product[]; customers: readonly Customer[] } = { products: [], customers: [] };
export function setLiveRecords(next: typeof live) {
  live = next;
}

/** Shown for a product that was removed after someone ordered it. */
const REMOVED: Product = {
  id: 'removed',
  name: { en: 'Removed product', fr: 'Produit supprimé', ar: 'منتج محذوف' },
  price: 0,
  cost: 0,
  stock: 0,
  tint: '#EEF1FA',
  category: 'other',
  status: 'draft',
  missing: [],
};

export const productById = (id: string): Product =>
  live.products.find((p) => p.id === id) ?? PRODUCTS.find((p) => p.id === id) ?? REMOVED;

// ---------- seeded random ----------

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- customers ----------

export interface Customer {
  id: string;
  name: string;
  phone: string;
  wilaya: number;
  commune: string;
  blocked?: boolean;
  note?: string;
}

const NAMES = [
  'Amina Benali',
  'Yasmine Khelifi',
  'Sara Boudiaf',
  'Meriem Haddad',
  'Nadia Ouali',
  'Lilia Mansouri',
  'Rania Cherif',
  'Imane Saadi',
  'Kenza Belkacem',
  'Samira Djebbar',
  'Houda Rahmani',
  'Asma Ziani',
  'Nesrine Bouzid',
  'Fatima Zohra Amrani',
  'Selma Kaci',
  'Dounia Hamidi',
  'Ines Mebarki',
  'Wafa Toumi',
  'Hanane Lounis',
  'Chahinez Brahimi',
  'Khadidja Benyahia',
  'Sabrina Aouadi',
  'Malika Ferhat',
  'Lamia Guendouz',
  'Sihem Bensaid',
  'Rym Tahri',
  'Zineb Mokrani',
  'Mounia Slimani',
  'Djamila Bouaziz',
  'Karim Saidi',
  'Yacine Hamdi',
  'Nour Bensalem',
];

/** Big cities come up more often, like in real order books. */
const WILAYA_POOL = [16, 16, 16, 16, 31, 31, 31, 25, 25, 19, 19, 9, 9, 15, 15, 6, 23, 35, 42, 5, 13, 21, 26, 47, 30, 7, 34, 2, 17, 39];
const COMMUNES: Record<number, string[]> = {
  16: ['Bab Ezzouar', 'Hydra', 'Kouba', 'Chéraga', 'Bir Mourad Raïs'],
  31: ['Bir El Djir', 'Es Sénia', 'Oran'],
  25: ['Constantine', 'El Khroub', 'Ali Mendjeli'],
  19: ['Sétif', 'El Eulma'],
  9: ['Blida', 'Boufarik'],
  15: ['Tizi Ouzou', 'Azazga'],
  6: ['Béjaïa', 'Akbou'],
  23: ['Annaba', 'El Bouni'],
};
const communeOf = (w: number, r: number) => {
  const list = COMMUNES[w] ?? [WILAYAS[w - 1]!.fr];
  return list[Math.floor(r * list.length)]!;
};

const rnd = mulberry32(2112);

export const CUSTOMERS: Customer[] = NAMES.map((name, i) => {
  const wilaya = WILAYA_POOL[Math.floor(rnd() * WILAYA_POOL.length)]!;
  const op = ['05', '06', '07'][i % 3]!;
  const num = String(Math.floor(rnd() * 1e8)).padStart(8, '0');
  return {
    id: `c${i + 1}`,
    name,
    phone: `${op}${num.slice(0, 2)} ${num.slice(2, 4)} ${num.slice(4, 6)} ${num.slice(6, 8)}`,
    wilaya,
    commune: communeOf(wilaya, rnd()),
  };
});
// One customer refused two parcels in a row: the merchant blocked her.
CUSTOMERS[29]!.blocked = true;
CUSTOMERS[29]!.note = 'Refused 2 parcels';

export const customerById = (id: string): Customer =>
  CUSTOMERS.find((c) => c.id === id) ?? live.customers.find((c) => c.id === id) ?? { id, name: '', phone: '', wilaya: 16, commune: '' };

// ---------- orders ----------

export type OrderStatus = 'toConfirm' | 'confirmed' | 'ready' | 'shipped' | 'delivered' | 'returned' | 'cancelled';
export type WaStatus = 'toCall' | 'sent' | 'read' | 'noReply' | 'confirmed' | 'cancelled' | 'manual';
export type OrderSource = 'store' | 'landing' | 'tiktok' | 'facebook' | 'instagram';

export interface OrderItem {
  product: string;
  qty: number;
  size?: string;
  /** Price and cost of one piece when it was ordered. */
  price?: number;
  cost?: number;
}

export interface Order {
  id: string;
  customer: string;
  items: readonly OrderItem[];
  delivery: 'home' | 'desk';
  fee: number;
  /** Days before today, and the time of day. */
  daysAgo: number;
  time: string;
  status: OrderStatus;
  wa: WaStatus;
  attempts: number;
  source: OrderSource;
  /** Same phone ordered in the last 3 days. */
  duplicateOf?: string;
  tracking?: string;
  /** How sure MARSA is that the customer will confirm, 0 to 1. */
  likely: number;
}

export const subtotalOf = (o: Pick<Order, 'items'>) =>
  Math.round(o.items.reduce((s, it) => s + (it.price ?? productById(it.product).price) * it.qty, 0));
export const costOf = (o: Pick<Order, 'items'>) =>
  o.items.reduce((s, it) => s + (it.cost ?? productById(it.product).cost) * it.qty, 0);
export const totalOf = (o: Pick<Order, 'items' | 'fee'>) => subtotalOf(o) + o.fee;

const feeFor = (wilaya: number, delivery: 'home' | 'desk') =>
  ZONE_PRICES[WILAYAS[wilaya - 1]!.zone][delivery === 'home' ? 0 : 1];

const SOURCES: OrderSource[] = ['landing', 'landing', 'landing', 'tiktok', 'store', 'store', 'facebook', 'instagram'];
const WEIGHTED = ['p1', 'p1', 'p2', 'p2', 'p3', 'p3', 'p3', 'p4', 'p4', 'p5', 'p5', 'p6', 'p7', 'p8', 'p8', 'p9', 'p10', 'p11'];

function hhmm(r: number, from = 8, to = 23) {
  const m = Math.floor(from * 60 + r * (to - from) * 60);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

function build(): Order[] {
  const r = mulberry32(4242);
  const out: Order[] = [];
  let n = 1001;
  const make = (o: Omit<Order, 'id' | 'fee' | 'source' | 'likely'> & Partial<Pick<Order, 'source' | 'likely'>>) => {
    const c = customerById(o.customer);
    const order: Order = {
      id: `MR-${n++}`,
      fee: feeFor(c.wilaya, o.delivery),
      source: o.source ?? SOURCES[Math.floor(r() * SOURCES.length)]!,
      likely: o.likely ?? 0.6 + r() * 0.35,
      ...o,
      // Kept on the order, so changing a price later doesn't rewrite past sales.
      items: o.items.map((it) => ({ price: productById(it.product).price, cost: productById(it.product).cost, ...it })),
    };
    out.push(order);
    return order;
  };

  // Two weeks of history, oldest first.
  for (let d = 13; d >= 2; d--) {
    const count = 3 + Math.floor(r() * 3);
    for (let k = 0; k < count; k++) {
      const p = WEIGHTED[Math.floor(r() * WEIGHTED.length)]!;
      const prod = productById(p);
      const roll = r();
      const status: OrderStatus =
        d <= 3
          ? roll < 0.85
            ? 'shipped'
            : roll < 0.93
              ? 'delivered'
              : 'cancelled'
          : roll < 0.78
            ? 'delivered'
            : roll < 0.88
              ? 'returned'
              : 'cancelled';
      make({
        customer: `c${1 + Math.floor(r() * 29)}`,
        items: [
          {
            product: p,
            qty: r() < 0.12 ? 2 : 1,
            size: prod.sizes ? prod.sizes[Math.floor(r() * prod.sizes.length)] : undefined,
          },
        ],
        delivery: r() < 0.62 ? 'home' : 'desk',
        daysAgo: d,
        time: hhmm(r()),
        status,
        wa: status === 'cancelled' ? (r() < 0.5 ? 'cancelled' : 'noReply') : r() < 0.82 ? 'confirmed' : 'manual',
        attempts: 1,
        tracking: status === 'cancelled' ? undefined : `YAL-${Math.floor(1e7 + r() * 9e7)}`,
      });
    }
  }

  // The blocked customer: two parcels refused at the door.
  for (const o of out.filter((x) => x.status === 'returned').slice(0, 2)) {
    o.customer = 'c30';
    o.fee = feeFor(customerById('c30').wilaya, o.delivery);
  }

  // Yesterday: four confirmed parcels are packed and ready for Yalidine; one customer never answered.
  make({ customer: 'c3', items: [{ product: 'p1', qty: 1, size: 'M' }], delivery: 'home', daysAgo: 1, time: '10:14', status: 'ready', wa: 'confirmed', attempts: 1 });
  make({ customer: 'c8', items: [{ product: 'p5', qty: 1 }], delivery: 'desk', daysAgo: 1, time: '12:40', status: 'ready', wa: 'confirmed', attempts: 1 });
  make({ customer: 'c12', items: [{ product: 'p3', qty: 2 }], delivery: 'home', daysAgo: 1, time: '15:02', status: 'ready', wa: 'manual', attempts: 2 });
  make({ customer: 'c17', items: [{ product: 'p4', qty: 1, size: '39' }], delivery: 'home', daysAgo: 1, time: '18:26', status: 'ready', wa: 'confirmed', attempts: 1 });
  make({ customer: 'c21', items: [{ product: 'p8', qty: 1, size: 'L' }], delivery: 'desk', daysAgo: 1, time: '21:47', status: 'toConfirm', wa: 'noReply', attempts: 2, likely: 0.34 });

  // Today: 48,600 DZD of products so far.
  make({ customer: 'c5', items: [{ product: 'p2', qty: 1, size: 'M' }], delivery: 'home', daysAgo: 0, time: '08:12', status: 'confirmed', wa: 'confirmed', attempts: 1, source: 'landing' });
  make({ customer: 'c23', items: [{ product: 'p3', qty: 1 }], delivery: 'desk', daysAgo: 0, time: '08:55', status: 'confirmed', wa: 'confirmed', attempts: 1, source: 'tiktok' });
  make({ customer: 'c14', items: [{ product: 'p1', qty: 1, size: 'L' }], delivery: 'home', daysAgo: 0, time: '09:31', status: 'toConfirm', wa: 'read', attempts: 1, source: 'landing', likely: 0.91 });
  make({ customer: 'c26', items: [{ product: 'p4', qty: 1, size: '38' }], delivery: 'home', daysAgo: 0, time: '09:58', status: 'toConfirm', wa: 'sent', attempts: 1, source: 'store', likely: 0.82 });
  make({ customer: 'c31', items: [{ product: 'p5', qty: 1 }], delivery: 'desk', daysAgo: 0, time: '10:20', status: 'toConfirm', wa: 'read', attempts: 1, source: 'instagram', likely: 0.77 });
  make({ customer: 'c27', items: [{ product: 'p7', qty: 1 }], delivery: 'home', daysAgo: 0, time: '10:41', status: 'toConfirm', wa: 'noReply', attempts: 2, source: 'tiktok', likely: 0.46 });
  make({ customer: 'c32', items: [{ product: 'p10', qty: 1, size: '38' }], delivery: 'home', daysAgo: 0, time: '11:05', status: 'toConfirm', wa: 'sent', attempts: 1, source: 'facebook', likely: 0.69 });
  // Same phone as yesterday's order: MARSA flags it as a possible duplicate.
  const earlier = out.find((o) => o.customer === 'c12' && o.daysAgo === 1)!;
  make({
    customer: 'c12',
    items: [{ product: 'p9', qty: 1 }],
    delivery: 'home',
    daysAgo: 0,
    time: '11:22',
    status: 'toConfirm',
    wa: 'sent',
    attempts: 1,
    source: 'landing',
    likely: 0.28,
    duplicateOf: earlier.id,
  });
  return out.reverse();
}

/** Newest first. */
export const ORDERS: readonly Order[] = build();

// ---------- store pages, marketing, delivery ----------

export interface LandingPage {
  id: string;
  product: string;
  title: ByLang;
  status: 'live' | 'draft';
  visits: number;
  orders: number;
}

export const LANDING_PAGES: readonly LandingPage[] = [
  { id: 'lp1', product: 'p2', title: { en: 'The caftan for your big day', fr: 'Le caftan de votre grand jour', ar: 'قفطان يومك الكبير' }, status: 'live', visits: 3120, orders: 118 },
  { id: 'lp2', product: 'p1', title: { en: 'Kabyle dress, hand-embroidered', fr: 'Robe kabyle brodée main', ar: 'فستان قبائلي مطرّز يدويًا' }, status: 'live', visits: 2480, orders: 87 },
  { id: 'lp3', product: 'p3', title: { en: 'Silk scarves, 2 for 4,200 DZD', fr: 'Foulards en soie, 2 pour 4 200 DA', ar: 'وشاحان حريريان بـ 4200 دج' }, status: 'live', visits: 1890, orders: 64 },
  { id: 'lp4', product: 'p4', title: { en: 'Leather sandals for summer', fr: 'Sandales en cuir pour l’été', ar: 'صندل جلدي للصيف' }, status: 'live', visits: 940, orders: 21 },
  { id: 'lp6', product: 'p6', title: { en: 'Velvet karakou', fr: 'Karakou en velours', ar: 'كاراكو مخملي' }, status: 'draft', visits: 0, orders: 0 },
];

export interface Coupon {
  code: string;
  off: number;
  kind: 'percent' | 'amount';
  uses: number;
  status: 'active' | 'ended';
}
export const COUPONS: readonly Coupon[] = [
  { code: 'LINA10', off: 10, kind: 'percent', uses: 38, status: 'active' },
  { code: 'AID2026', off: 1000, kind: 'amount', uses: 112, status: 'ended' },
];

export interface QtyOffer {
  product: string;
  /** [quantity, total price] */
  tiers: readonly (readonly [number, number])[];
  status: 'active' | 'paused';
}
export const QTY_OFFERS: readonly QtyOffer[] = [
  { product: 'p3', tiers: [[2, 4200], [3, 5900]], status: 'active' },
  { product: 'p10', tiers: [[2, 3200]], status: 'paused' },
];

/** What `qty` pieces cost, with the store's quantity offer when there is one. */
export function priceFor(p: Product, qty: number, offers: readonly QtyOffer[]): number {
  const tier = offers.find((o) => o.product === p.id && o.status === 'active')?.tiers.find(([q]) => q === qty);
  return tier ? tier[1] : p.price * qty;
}

export const PIXELS = [
  { id: 'meta', name: 'Meta', connected: true, events: 1284 },
  { id: 'tiktok', name: 'TikTok', connected: true, events: 2210 },
  { id: 'snapchat', name: 'Snapchat', connected: false, events: 0 },
  { id: 'google', name: 'Google', connected: false, events: 0 },
] as const;

export const COURIERS = [
  { id: 'yalidine', name: 'Yalidine', connected: true, success: 0.86, avgDays: 2.4 },
  { id: 'zr', name: 'ZR Express', connected: false, success: 0.81, avgDays: 2.9 },
  { id: 'ecotrack', name: 'Ecotrack (DHD, Noest…)', connected: false, success: 0, avgDays: 0 },
] as const;

export interface Payout {
  id: string;
  daysAgo: number;
  parcels: number;
  expected: number;
  received: boolean;
}
export const PAYOUTS: readonly Payout[] = [
  { id: 'YP-2291', daysAgo: 1, parcels: 14, expected: 98400, received: false },
  { id: 'YP-2264', daysAgo: 8, parcels: 19, expected: 131700, received: true },
  { id: 'YP-2230', daysAgo: 15, parcels: 22, expected: 152300, received: true },
];

export type Role = 'owner' | 'manager' | 'staff' | 'editor';
export const TEAM: ReadonlyArray<{ name: string; contact: string; role: Role; you?: boolean }> = [
  { name: 'Lina Haddad', contact: 'lina@atelierlina.dz', role: 'owner', you: true },
  { name: 'Sofiane Haddad', contact: '0661 24 18 90', role: 'manager' },
  { name: 'Imène Rahal', contact: '0770 51 33 08', role: 'staff' },
];

/** This month's use, for the usage meters. */
export const USAGE = { orders: 412, assistant: 488, aiImages: 9, whatsapp: 431, landingPages: 5 } as const;

/** Visits per day over the last 14 days, oldest first. */
export const VISITS = [310, 280, 352, 330, 295, 410, 455, 380, 351, 344, 422, 506, 470, 488];

export const TRAFFIC = [
  { id: 'tiktok', visits: 2300 },
  { id: 'facebook', visits: 1290 },
  { id: 'instagram', visits: 945 },
  { id: 'direct', visits: 548 },
  { id: 'google', visits: 310 },
] as const;
