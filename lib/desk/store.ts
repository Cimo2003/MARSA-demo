// What the merchant changes in the dashboard demo (orders confirmed, parcels sent,
// approvals, the assistant chat…). Each store has its own copy in localStorage:
// "marsa.desk" for the sample store, on top of the sample data in ./data, and
// "marsa.desk.<slug>" for a store the visitor created, which starts empty. The dashboard
// follows the current store of lib/demo-store. A reload keeps everything, /reset clears it.
import { useSyncExternalStore } from 'react';
import type { ByLang } from '@/lib/i18n';
import { PLAN_LIMITS } from '@/content/common';
import { deskStore, getDemo, isSampleStore, subscribeDemo, type PlanId } from '@/lib/demo-store';
import { digitsOf } from '@/lib/validation';
import { BLANK_SITE, buildSite, DEFAULT_SITE, landingSections, tradeProducts, type PageId, type Section, type Site } from './site';
import { WILAYAS, ZONE_PRICES, type Zone } from './wilayas';
import {
  addedToProduct,
  COUPONS,
  COURIERS,
  CUSTOMERS,
  LANDING_PAGES,
  ORDERS,
  PIXELS,
  PRODUCTS,
  QTY_OFFERS,
  TEAM,
  TRAFFIC,
  USAGE,
  VISITS,
  costOf,
  customerById,
  priceFor,
  productById,
  setLiveRecords,
  subtotalOf,
  type AddedProduct,
  type MissingInfo,
  type Coupon,
  type Customer,
  type LandingPage,
  type Order,
  type Product,
  type QtyOffer,
  type OrderStatus,
  type WaStatus,
} from './data';

export type ApprovalKind = 'ship' | 'landing' | 'coupon' | 'reply' | 'store' | 'price';

export interface Approval {
  id: string;
  kind: ApprovalKind;
  /**
   * Order ids for "ship", product id for "landing", order id for "reply", product id and new
   * price for "price", trade and wilaya for "store", and for "coupon" either the slow product's
   * id or a code and its percentage.
   */
  target: readonly string[];
  /** What "store" and "price" replaced, for Undo. */
  before?: { site?: Site; siteDraft?: boolean; added?: string[]; removed?: AddedProduct[]; price?: number; old?: number };
  state: 'waiting' | 'approved' | 'rejected' | 'undone';
}

export type ActivityKind =
  | 'shipped'
  | 'confirmed'
  | 'cancelled'
  | 'noAnswer'
  | 'waResent'
  | 'landingLive'
  | 'couponMade'
  | 'stock'
  | 'published'
  | 'blocked'
  | 'pixel'
  | 'payout'
  | 'replySent'
  | 'productAdded'
  | 'newOrder'
  | 'storeBuilt'
  | 'priceSet'
  | 'courier';

export interface Activity {
  id: string;
  kind: ActivityKind;
  /** Timestamp, or a negative number of minutes for the sample entries ("-90" = 90 minutes before the visit). */
  at: number;
  by: 'you' | 'assistant' | 'customer';
  /** Number or name shown in the entry. */
  arg?: string;
  n?: number;
  approval?: string;
}

export type Intent =
  | 'ship'
  | 'noCourier'
  | 'confirm'
  | 'landing'
  | 'pagesCapped'
  | 'coupon'
  | 'sales'
  | 'stock'
  | 'reply'
  | 'photos'
  | 'store'
  | 'askTrade'
  | 'look'
  | 'price'
  | 'returns'
  | 'bestCustomer'
  | 'bestProduct'
  | 'describe'
  | 'help'
  | 'capped';

export interface ChatMessage {
  id: string;
  from: 'you' | 'ai';
  text?: string;
  intent?: Intent;
  approval?: string;
  /** What the answer is about: a product id, the city in a store brief. */
  about?: readonly string[];
}

interface OrderPatch {
  status?: OrderStatus;
  wa?: WaStatus;
  attempts?: number;
  tracking?: string;
  note?: string;
}

/** An order placed in the demo storefront. Its day and time come from `at`. */
export type PlacedOrder = Omit<Order, 'daysAgo' | 'time'> & { at: number; page?: string; coupon?: string };

export type DeliveryPrice = [home: number, desk: number];

export interface DeskState {
  // ----- which store this is, set when it loads -----
  slug: string;
  plan: PlanId;
  /** The sample store starts with two weeks of data; every other store starts empty. */
  sample: boolean;

  // ----- what the visitor did -----
  placed: PlacedOrder[];
  buyers: Customer[];
  prices: Record<string, number>;
  /** Quantity offers switched on or off. */
  offers: Record<string, QtyOffer['status']>;
  /** Storefront visits per day ("2026-12-22") and per landing page. */
  visits: Record<string, number>;
  pageVisits: Record<string, number>;
  zoneFees: Partial<Record<Zone, DeliveryPrice>>;
  wilayaFees: Record<number, DeliveryPrice>;
  couriers: string[];
  /** The store's WhatsApp number is connected, and how orders get confirmed. */
  waOn: boolean;
  waMode?: 'auto' | 'manual';
  orders: Record<string, OrderPatch>;
  stock: Record<string, number>;
  added: AddedProduct[];
  /** Product info the merchant filled in with AI: description text, a fixed photo (small JPEG data URL), translations. */
  fixed: Record<string, MissingInfo[]>;
  photos: Record<string, string>;
  descriptions: Record<string, ByLang>;
  hidden: string[];
  landing: Record<string, 'live' | 'draft'>;
  newLanding: string[];
  coupons: Coupon[];
  pixels: Record<string, boolean>;
  blocked: string[];
  payouts: string[];
  approvals: Approval[];
  activity: Activity[];
  chat: ChatMessage[];
  used: { assistant: number; aiImages: number; whatsapp: number; landingPages: number };
  storePublishedAt?: number;
  /** The site customers see. */
  live?: Site;
  /** The store builder: saved draft and whether it differs from what is live. */
  site?: Site;
  siteDraft?: boolean;
  /** Extra WhatsApp packs bought this month. */
  packs?: number;
  dismissed: string[];
}

const EMPTY: DeskState = {
  slug: 'atelier-lina',
  plan: 'Starter',
  sample: false,
  placed: [],
  buyers: [],
  prices: {},
  offers: {},
  visits: {},
  pageVisits: {},
  zoneFees: {},
  wilayaFees: {},
  couriers: [],
  waOn: false,
  orders: {},
  stock: {},
  added: [],
  fixed: {},
  photos: {},
  descriptions: {},
  hidden: [],
  landing: {},
  newLanding: [],
  coupons: [],
  pixels: {},
  blocked: [],
  payouts: [],
  approvals: [],
  activity: [],
  chat: [],
  used: { assistant: 0, aiImages: 0, whatsapp: 0, landingPages: 0 },
  dismissed: [],
};

const SAMPLE: DeskState = {
  ...EMPTY,
  plan: 'Growth',
  sample: true,
  couriers: ['yalidine'],
  waOn: true,
  waMode: 'auto',
  blocked: ['c30'],
  activity: [
    { id: 'a1', kind: 'confirmed', at: -35, by: 'assistant', n: 2 },
    { id: 'a2', kind: 'waResent', at: -80, by: 'assistant', n: 6 },
    { id: 'a3', kind: 'shipped', at: -1260, by: 'you', n: 5 },
    { id: 'a4', kind: 'payout', at: -1440, by: 'you', arg: 'YP-2264' },
    { id: 'a5', kind: 'landingLive', at: -2900, by: 'assistant', arg: 'p4' },
  ],
};

// ---------- external store ----------

let snapshot: DeskState | null = null;
/** The store and plan the snapshot was read for. */
let loadedFor = '';
const listeners = new Set<() => void>();

const keyOf = (slug: string, sample: boolean) => (sample ? 'marsa.desk' : `marsa.desk.${slug}`);

function read(): DeskState {
  const store = deskStore(getDemo());
  const sample = isSampleStore(store);
  const base = sample ? SAMPLE : EMPTY;
  let saved: Partial<DeskState> = {};
  try {
    saved = JSON.parse(window.localStorage.getItem(keyOf(store.slug, sample)) ?? '{}') as Partial<DeskState>;
  } catch {
    // Storage blocked or unreadable: start from the beginning.
  }
  return { ...base, ...saved, slug: store.slug, plan: store.plan || 'Starter', sample };
}

function getSnapshot(): DeskState {
  const store = deskStore(getDemo());
  const id = `${store.slug}|${store.plan}|${store.fresh ?? ''}`;
  if (!snapshot || loadedFor !== id) {
    loadedFor = id;
    use(read());
  }
  return snapshot!;
}

/** Makes `next` the current data, and lets productById and customerById see this store's records. */
function use(next: DeskState) {
  snapshot = next;
  setLiveRecords({ products: productsOf(next), customers: next.buyers });
}

const emit = () => listeners.forEach((l) => l());

function onStorage(e: StorageEvent) {
  if (e.key === null || e.key.startsWith('marsa.desk')) {
    snapshot = null;
    emit();
  }
}

function subscribe(l: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage);
  listeners.add(l);
  const offDemo = subscribeDemo(l);
  return () => {
    offDemo();
    listeners.delete(l);
    if (listeners.size === 0) window.removeEventListener('storage', onStorage);
  };
}

const getServerSnapshot = () => SAMPLE;

function set(fn: (s: DeskState) => Partial<DeskState>) {
  const cur = getSnapshot();
  const next = { ...cur, ...fn(cur) };
  try {
    window.localStorage.setItem(keyOf(next.slug, next.sample), JSON.stringify(next));
  } catch {
    // Storage full or blocked: the change still shows until the page reloads.
  }
  use(next);
  emit();
}

export function useDesk(): DeskState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** The code and percentage a coupon approval creates. The sample one is for the slow karakou. */
export const couponIn = (ap: Approval): [code: string, off: number] => (ap.target.length > 1 ? [ap.target[0]!, Number(ap.target[1])] : ['KARAKOU15', 15]);

const withBefore = (list: Approval[], id: string, before: Approval['before']) => list.map((a) => (a.id === id ? { ...a, before } : a));

let seq = 0;
const uid = (p: string) => `${p}${Date.now().toString(36)}${(seq++).toString(36)}`;

const log = (s: DeskState, a: Omit<Activity, 'id' | 'at'>): Activity[] => [
  { id: uid('a'), at: Date.now(), ...a },
  ...s.activity,
];

const patchOrders = (s: DeskState, ids: readonly string[], patch: (id: string) => OrderPatch) => {
  const orders = { ...s.orders };
  for (const id of ids) orders[id] = { ...orders[id], ...patch(id) };
  return orders;
};

const trackingFor = (id: string, s: DeskState) => `${s.couriers[0] === 'zr' ? 'ZR' : s.couriers[0] === 'ecotrack' ? 'ECO' : 'YAL'}-${(Number(id.replace(/\D/g, '')) * 7919) % 90000000 + 10000000}`;

// ---------- selectors ----------

export type LiveOrder = Order & { note?: string };

const dayStart = (t: number) => new Date(t).setHours(0, 0, 0, 0);
const dayKey = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Every order of the store, newest first: those from the demo storefront, then the sample ones. */
export function ordersOf(s: DeskState): LiveOrder[] {
  const today = dayStart(Date.now());
  const placed = s.placed.map(({ at, ...o }): Order => {
    const d = new Date(at);
    return {
      ...o,
      daysAgo: Math.max(0, Math.round((today - dayStart(at)) / 864e5)),
      time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`,
    };
  });
  return [...placed, ...(s.sample ? ORDERS : [])].map((o) => ({ ...o, ...s.orders[o.id] }));
}

export const customersOf = (s: DeskState): Customer[] => [...s.buyers, ...(s.sample ? CUSTOMERS : [])];
export const limitsOf = (s: DeskState) => PLAN_LIMITS[s.plan];
export const offersOf = (s: DeskState): QtyOffer[] => (s.sample ? QTY_OFFERS : []).map((o) => ({ ...o, status: s.offers[o.product] ?? o.status }));
/** How many people work in the store: the sample one has a team, a new one its owner. */
export const teamSize = (s: DeskState) => (s.sample ? TEAM.length : 1);

/** Visits per day over the last 14 days, oldest first. */
export function visitsOf(s: DeskState): number[] {
  const now = Date.now();
  return VISITS.map((v, i) => (s.sample ? v : 0) + (s.visits[dayKey(now - (13 - i) * 864e5)] ?? 0));
}

/** Where visitors came from. Visits to the demo storefront count as direct. */
export function trafficOf(s: DeskState) {
  const direct = Object.values(s.visits).reduce((a, b) => a + b, 0);
  return TRAFFIC.map((t) => ({ id: t.id, visits: (s.sample ? t.visits : 0) + (t.id === 'direct' ? direct : 0) }))
    .filter((t) => t.visits > 0)
    .sort((a, b) => b.visits - a.visits);
}

/** The courier parcels go to: the first one connected. */
export const courierOf = (s: DeskState) => COURIERS.find((c) => c.id === s.couriers[0]);

/** What the customer pays for delivery to a wilaya: its own price, its zone's, or the default. */
export function feesOf(s: DeskState, wilaya: number): DeliveryPrice {
  const zone = WILAYAS[wilaya - 1]?.zone ?? 'north';
  return s.wilayaFees[wilaya] ?? s.zoneFees[zone] ?? [...ZONE_PRICES[zone]];
}

// ----- the storefront -----

/** What the builder edits. */
export const siteOf = (s: DeskState): Site => s.site ?? (s.sample ? DEFAULT_SITE : BLANK_SITE);
/** What customers see, or null when the store was never published. */
export const liveSiteOf = (s: DeskState): Site | null => s.live ?? (s.sample ? (s.siteDraft ? DEFAULT_SITE : siteOf(s)) : null);
/** The sections of a page. Landing pages start from the text MARSA wrote for their product. */
export function sectionsOf(s: DeskState, site: Site, page: PageId): Section[] {
  const saved = site.pages[page];
  if (saved) return saved;
  const lp = landingPagesOf(s).find((p) => p.id === page);
  return lp ? landingSections(lp, productById(lp.product)) : site.pages.home;
}

/** The catalogue as the merchant sees it: what they added in the demo first. */
export function productsOf(s: DeskState): Product[] {
  return [...s.added.map(addedToProduct), ...(s.sample ? PRODUCTS : [])].map((p) => ({
    ...p,
    price: s.prices[p.id] ?? p.price,
    stock: s.stock[p.id] ?? p.stock,
    image: s.photos[p.id] ?? p.image,
    position: s.photos[p.id] ? '50% 50%' : p.position,
    status: s.hidden.includes(p.id) ? ('draft' as const) : p.status,
    missing: p.missing.filter((m) => !s.fixed[p.id]?.includes(m)),
  }));
}

export function stockOf(s: DeskState, id: string): number {
  return productsOf(s).find((p) => p.id === id)?.stock ?? 0;
}

/** Products that run out within `days` at last week's pace, soonest first. */
export function runningOut(s: DeskState, days = 7) {
  const sold = soldBy(ordersOf(s), 7);
  return productsOf(s)
    .filter((p) => p.stock > 0 && (sold[p.id] ?? 0) > 0)
    .map((p) => ({ p, sold: sold[p.id]!, days: p.stock / (sold[p.id]! / 7) }))
    .filter((x) => x.days <= days)
    .sort((a, b) => a.days - b.days);
}

/** Units sold per product over the last `days` days, cancelled and returned orders left out. */
export function soldBy(orders: readonly LiveOrder[], days = 7): Record<string, number> {
  const out: Record<string, number> = {};
  for (const o of orders) {
    if (o.daysAgo >= days || o.status === 'cancelled' || o.status === 'returned') continue;
    for (const it of o.items) out[it.product] = (out[it.product] ?? 0) + it.qty;
  }
  return out;
}

export function landingPagesOf(s: DeskState): (Omit<LandingPage, 'title'> & { title: ByLang | null })[] {
  const base = (s.sample ? LANDING_PAGES : []).map((p) => ({ ...p, status: s.landing[p.id] ?? p.status }));
  const made = s.newLanding.map((product) => ({
    id: `ai-${product}`,
    product,
    title: null,
    status: s.landing[`ai-${product}`] ?? ('live' as const),
    visits: 0,
    orders: 0,
  }));
  return [...made, ...base].map((p) => ({
    ...p,
    visits: p.visits + (s.pageVisits[p.id] ?? 0),
    orders: p.orders + s.placed.filter((o) => o.page === p.id).length,
  }));
}

/** Coupons with how often each was used, demo orders included. */
export const couponsOf = (s: DeskState): Coupon[] =>
  [...s.coupons, ...(s.sample ? COUPONS : [])].map((c) => ({ ...c, uses: c.uses + s.placed.filter((o) => o.coupon === c.code).length }));
/** The active coupon a shopper typed, if it exists. */
export const couponFor = (s: DeskState, code?: string) => couponsOf(s).find((c) => c.status === 'active' && c.code === code?.trim().toUpperCase());
/** What the pieces cost, with the quantity offer and the coupon. */
export function checkoutPrice(s: DeskState, p: Product, qty: number, code?: string): number {
  const full = priceFor(p, qty, offersOf(s));
  const k = couponFor(s, code);
  return k ? Math.max(0, Math.round(k.kind === 'percent' ? full * (1 - k.off / 100) : full - k.off)) : full;
}
export const pixelOn = (s: DeskState, id: string) => s.pixels[id] ?? (s.sample && PIXELS.find((p) => p.id === id)!.connected);

/** This month's WhatsApp allowance: the plan's, plus packs. */
export const waLimit = (s: DeskState, base: number) => base + (s.packs ?? 0) * 500;

export function usageOf(s: DeskState) {
  const base = s.sample ? USAGE : { orders: 0, assistant: 0, aiImages: 0, whatsapp: 0, landingPages: 0 };
  return {
    orders: base.orders + s.placed.length,
    assistant: base.assistant + s.used.assistant,
    aiImages: base.aiImages + s.used.aiImages,
    whatsapp: base.whatsapp + s.used.whatsapp,
    landingPages: base.landingPages + s.used.landingPages,
  };
}

export function countByStatus(orders: readonly LiveOrder[]) {
  const c: Record<OrderStatus | 'all', number> = {
    all: orders.length,
    toConfirm: 0,
    confirmed: 0,
    ready: 0,
    shipped: 0,
    delivered: 0,
    returned: 0,
    cancelled: 0,
  };
  for (const o of orders) c[o.status]++;
  return c;
}

/** Orders, sales and profit for one day (0 = today). Cancelled orders don't count. */
export function dayTotals(orders: readonly LiveOrder[], daysAgo: number) {
  const list = orders.filter((o) => o.daysAgo === daysAgo && o.status !== 'cancelled');
  const sales = list.reduce((s, o) => s + subtotalOf(o), 0);
  const profit = list.reduce((s, o) => s + subtotalOf(o) - costOf(o), 0);
  return { orders: list.length, sales, profit };
}

/** The confirmation queue, most likely to confirm first. */
export const confirmQueue = (orders: readonly LiveOrder[]) =>
  orders.filter((o) => o.status === 'toConfirm').sort((a, b) => b.likely - a.likely);

// ---------- actions ----------

export const desk = {
  confirm(id: string, by: 'you' | 'assistant' = 'you') {
    set((s) => ({
      orders: patchOrders(s, [id], () => ({ status: 'confirmed', wa: s.orders[id]?.wa === 'confirmed' ? 'confirmed' : 'manual' })),
      activity: log(s, { kind: 'confirmed', by, arg: id }),
    }));
  },
  noAnswer(id: string) {
    set((s) => {
      const o = ordersOf(s).find((x) => x.id === id)!;
      return {
        orders: patchOrders(s, [id], () => ({ wa: 'noReply', attempts: o.attempts + 1 })),
        activity: log(s, { kind: 'noAnswer', by: 'you', arg: id }),
      };
    });
  },
  cancel(id: string) {
    set((s) => ({
      orders: patchOrders(s, [id], () => ({ status: 'cancelled' })),
      activity: log(s, { kind: 'cancelled', by: 'you', arg: id }),
    }));
  },
  resendWhatsApp(id: string) {
    set((s) => {
      const o = ordersOf(s).find((x) => x.id === id)!;
      return {
        orders: patchOrders(s, [id], () => ({ wa: 'sent', attempts: o.attempts + 1 })),
        used: { ...s.used, whatsapp: s.used.whatsapp + 1 },
        activity: log(s, { kind: 'waResent', by: 'you', n: 1, arg: id }),
      };
    });
  },
  setStatus(ids: readonly string[], status: OrderStatus) {
    set((s) => ({
      orders: patchOrders(s, ids, (id) => ({
        status,
        tracking: status === 'shipped' ? trackingFor(id, s) : s.orders[id]?.tracking,
      })),
      activity: log(s, {
        kind: status === 'shipped' ? 'shipped' : status === 'cancelled' ? 'cancelled' : 'confirmed',
        by: 'you',
        n: ids.length,
      }),
    }));
  },
  note(id: string, note: string) {
    set((s) => ({ orders: patchOrders(s, [id], () => ({ note })) }));
  },
  setStock(id: string, stock: number) {
    set((s) => ({ stock: { ...s.stock, [id]: Math.max(0, stock) }, activity: log(s, { kind: 'stock', by: 'you', arg: id, n: stock }) }));
  },
  /** Uses one AI image: the cleaned-up photo. Returns the new product's id. */
  addProductFromPhoto(p: { name: ByLang; price: number; stock: number; description: ByLang; photo?: string }) {
    const id = uid('np');
    set((s) => ({
      added: [{ id, name: p.name, price: p.price, stock: p.stock, fromPhoto: true }, ...s.added],
      photos: p.photo ? { ...s.photos, [id]: p.photo } : s.photos,
      descriptions: { ...s.descriptions, [id]: p.description },
      used: { ...s.used, aiImages: s.used.aiImages + 1, assistant: s.used.assistant + 1 },
      activity: log(s, { kind: 'productAdded', by: 'assistant', arg: p.name.en }),
    }));
    return id;
  },
  /** Saves several stock counts at once (the Stock tab's save bar). */
  setStocks(next: Record<string, number>) {
    const ids = Object.keys(next);
    if (!ids.length) return;
    const one = ids.length === 1 ? { arg: ids[0], n: next[ids[0]!] } : { n: ids.length };
    set((s) => ({ stock: { ...s.stock, ...next }, activity: log(s, { kind: 'stock', by: 'you', ...one }) }));
  },
  fix(id: string, what: MissingInfo, extra?: { photo?: string; description?: ByLang }) {
    set((s) => ({
      fixed: { ...s.fixed, [id]: [...new Set([...(s.fixed[id] ?? []), what])] },
      photos: extra?.photo ? { ...s.photos, [id]: extra.photo } : s.photos,
      descriptions: extra?.description ? { ...s.descriptions, [id]: extra.description } : s.descriptions,
      used: what === 'photo' ? { ...s.used, aiImages: s.used.aiImages + 1 } : { ...s.used, assistant: s.used.assistant + 1 },
    }));
  },
  setHidden(id: string, hide: boolean) {
    set((s) => ({ hidden: hide ? [...new Set([...s.hidden, id])] : s.hidden.filter((x) => x !== id) }));
  },
  addProduct(name: string, price: number, stock: number) {
    const id = uid('np');
    set((s) => ({
      added: [{ id, name: { en: name, fr: name, ar: name }, price, stock, fromPhoto: false }, ...s.added],
      activity: log(s, { kind: 'productAdded', by: 'you', arg: name }),
    }));
    return id;
  },
  block(customerId: string, on = true) {
    set((s) => ({
      blocked: on ? [...new Set([...s.blocked, customerId])] : s.blocked.filter((x) => x !== customerId),
      activity: on ? log(s, { kind: 'blocked', by: 'you', arg: customerId }) : s.activity,
    }));
  },
  addPack() {
    set((s) => ({ packs: (s.packs ?? 0) + 1 }));
  },
  addCoupon(code: string, off: number) {
    set((s) => ({
      coupons: [{ code, off, kind: 'percent', uses: 0, status: 'active' }, ...s.coupons],
      activity: log(s, { kind: 'couponMade', by: 'you', arg: code }),
    }));
  },
  setPixel(id: string, on: boolean) {
    set((s) => ({ pixels: { ...s.pixels, [id]: on }, activity: on ? log(s, { kind: 'pixel', by: 'you', arg: id }) : s.activity }));
  },
  payoutReceived(id: string) {
    set((s) => ({ payouts: [...s.payouts, id], activity: log(s, { kind: 'payout', by: 'you', arg: id }) }));
  },
  setLanding(id: string, status: 'live' | 'draft') {
    set((s) => ({
      landing: { ...s.landing, [id]: status },
      activity: status === 'live' ? log(s, { kind: 'landingLive', by: 'you', arg: id }) : s.activity,
    }));
  },
  /** One assistant turn used outside the chat (the store builder's prompt bar). */
  spendTurn() {
    set((s) => ({ used: { ...s.used, assistant: s.used.assistant + 1 } }));
  },
  saveSite(site: Site) {
    set(() => ({ site, siteDraft: true }));
  },
  publishStore(site?: Site) {
    set((s) => ({ site: site ?? s.site, live: site ?? siteOf(s), siteDraft: false, storePublishedAt: Date.now(), activity: log(s, { kind: 'published', by: 'you' }) }));
  },
  saveFees(zones: DeskState['zoneFees'], wilayas: DeskState['wilayaFees']) {
    set(() => ({ zoneFees: zones, wilayaFees: wilayas }));
  },
  connectCourier(id: string, name: string) {
    set((s) => ({ couriers: [...new Set([...s.couriers, id])], activity: log(s, { kind: 'courier', by: 'you', arg: name }) }));
  },
  setOffer(product: string, on: boolean) {
    set((s) => ({ offers: { ...s.offers, [product]: on ? 'active' : 'paused' } }));
  },
  setWaMode(mode: 'auto' | 'manual') {
    set(() => ({ waMode: mode }));
  },
  connectWhatsApp() {
    set((s) => ({ waOn: true, waMode: s.waMode ?? 'auto' }));
  },

  // ----- the demo storefront: what a shopper does -----

  /** Counts one visit, and one for the landing page when there is one. */
  visit(page?: string) {
    set((s) => {
      const day = dayKey(Date.now());
      return {
        visits: { ...s.visits, [day]: (s.visits[day] ?? 0) + 1 },
        pageVisits: page ? { ...s.pageVisits, [page]: (s.pageVisits[page] ?? 0) + 1 } : s.pageVisits,
      };
    });
  },
  /** Places a cash-on-delivery order. Returns its number, or null when the phone is blocked. */
  placeOrder(o: { name: string; phone: string; wilaya: number; commune: string; product: string; qty: number; size?: string; delivery: 'home' | 'desk'; page?: string; coupon?: string }): string | null {
    let id: string | null = null;
    set((s) => {
      const digits = digitsOf(o.phone);
      const known = customersOf(s).find((c) => digitsOf(c.phone) === digits);
      if (known && s.blocked.includes(known.id)) return {};
      const customer = known?.id ?? uid('b');
      const all = ordersOf(s);
      const p = productById(o.product);
      const auto = s.waOn && s.waMode !== 'manual' && usageOf(s).whatsapp < waLimit(s, limitsOf(s).whatsapp);
      const earlier = all.find((x) => x.customer === customer && x.daysAgo <= 2 && x.status !== 'cancelled');
      id = `MR-${1001 + all.length}`;
      const order: PlacedOrder = {
        id,
        customer,
        items: [{ product: o.product, qty: o.qty, size: o.size, price: checkoutPrice(s, p, o.qty, o.coupon) / o.qty, cost: p.cost }],
        delivery: o.delivery,
        fee: feesOf(s, o.wilaya)[o.delivery === 'home' ? 0 : 1],
        at: Date.now(),
        status: 'toConfirm',
        wa: auto ? 'sent' : 'toCall',
        attempts: auto ? 1 : 0,
        source: o.page ? 'landing' : 'store',
        likely: earlier ? 0.4 : 0.8,
        duplicateOf: earlier?.id,
        page: o.page,
        coupon: couponFor(s, o.coupon)?.code,
      };
      const phone = digits.replace(/^(\d{4})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
      return {
        placed: [order, ...s.placed],
        buyers: known ? s.buyers : [{ id: customer, name: o.name.trim(), phone, wilaya: o.wilaya, commune: o.commune.trim() }, ...s.buyers],
        stock: { ...s.stock, [o.product]: Math.max(0, p.stock - o.qty) },
        used: auto ? { ...s.used, whatsapp: s.used.whatsapp + 1 } : s.used,
        activity: log(s, { kind: 'newOrder', by: 'customer', arg: id }),
      };
    });
    return id;
  },
  /** The shopper taps a button in the WhatsApp message. */
  answerWhatsApp(id: string, yes: boolean) {
    set((s) => ({
      orders: patchOrders(s, [id], () => (yes ? { status: 'confirmed', wa: 'confirmed' } : { status: 'cancelled', wa: 'cancelled' })),
      activity: log(s, { kind: yes ? 'confirmed' : 'cancelled', by: 'customer', arg: id }),
    }));
  },
  dismiss(key: string) {
    set((s) => ({ dismissed: [...s.dismissed, key] }));
  },

  // ----- assistant -----

  /** The merchant writes to the assistant. Returns the id of the approval it prepared, if any. */
  ask(text: string, intent: Intent, target: readonly string[] = [], about?: readonly string[]): string | undefined {
    let approvalId: string | undefined;
    set((s) => {
      const capped = usageOf(s).assistant >= limitsOf(s).assistant;
      const kind: Intent = capped ? 'capped' : intent;
      const needsApproval = (['ship', 'landing', 'coupon', 'reply', 'store', 'price'] as Intent[]).includes(kind);
      const approval: Approval | undefined =
        needsApproval && target.length > 0
          ? { id: uid('ap'), kind: kind as ApprovalKind, target, state: 'waiting' }
          : undefined;
      approvalId = approval?.id;
      return {
        chat: [
          ...s.chat,
          { id: uid('m'), from: 'you', text },
          { id: uid('m'), from: 'ai', intent: kind, approval: approval?.id, about },
        ],
        approvals: approval ? [approval, ...s.approvals] : s.approvals,
        used: capped ? s.used : { ...s.used, assistant: s.used.assistant + 1 },
      };
    });
    return approvalId;
  },
  clearChat() {
    set(() => ({ chat: [] }));
  },
  approve(id: string) {
    set((s) => {
      const ap = s.approvals.find((a) => a.id === id);
      if (!ap || ap.state !== 'waiting') return {};
      const approvals = s.approvals.map((a) => (a.id === id ? { ...a, state: 'approved' as const } : a));
      if (ap.kind === 'ship')
        return {
          approvals,
          orders: patchOrders(s, ap.target, (oid) => ({ status: 'shipped', tracking: trackingFor(oid, s) })),
          activity: log(s, { kind: 'shipped', by: 'assistant', n: ap.target.length, approval: id }),
        };
      if (ap.kind === 'landing')
        return {
          approvals,
          newLanding: [...new Set([...s.newLanding, ap.target[0]!])],
          used: { ...s.used, landingPages: s.used.landingPages + 1 },
          activity: log(s, { kind: 'landingLive', by: 'assistant', arg: `ai-${ap.target[0]}`, approval: id }),
        };
      if (ap.kind === 'coupon') {
        const [code, off] = couponIn(ap);
        return {
          approvals,
          coupons: [{ code, off, kind: 'percent', uses: 0, status: 'active' }, ...s.coupons],
          activity: log(s, { kind: 'couponMade', by: 'assistant', arg: code, approval: id }),
        };
      }
      if (ap.kind === 'price') {
        const [pid, price] = ap.target as [string, string];
        return {
          approvals: withBefore(approvals, id, { price: s.prices[pid], old: productById(pid).price }),
          prices: { ...s.prices, [pid]: Number(price) },
          activity: log(s, { kind: 'priceSet', by: 'assistant', arg: pid, n: Number(price), approval: id }),
        };
      }
      if (ap.kind === 'store') {
        const trade = Number(ap.target[0]);
        // Examples from an earlier build make room for the new ones; the merchant's own products stay.
        const added = tradeProducts(trade);
        const removed = s.added.filter((a) => /^t\d-/.test(a.id));
        return {
          approvals: withBefore(approvals, id, { site: s.site, siteDraft: s.siteDraft, added: added.map((p) => p.id), removed }),
          added: [...added, ...s.added.filter((a) => !removed.includes(a))],
          site: buildSite(trade, Number(ap.target[1]) || undefined),
          siteDraft: true,
          activity: log(s, { kind: 'storeBuilt', by: 'assistant', approval: id }),
        };
      }
      return {
        approvals,
        used: { ...s.used, whatsapp: s.used.whatsapp + 1 },
        activity: log(s, { kind: 'replySent', by: 'assistant', arg: ap.target[0], approval: id }),
      };
    });
  },
  reject(id: string) {
    set((s) => ({ approvals: s.approvals.map((a) => (a.id === id ? { ...a, state: 'rejected' as const } : a)) }));
  },
  undo(id: string) {
    set((s) => {
      const ap = s.approvals.find((a) => a.id === id);
      if (!ap || ap.state !== 'approved') return {};
      const approvals = s.approvals.map((a) => (a.id === id ? { ...a, state: 'undone' as const } : a));
      const activity = s.activity.filter((a) => a.approval !== id);
      if (ap.kind === 'ship')
        return { approvals, activity, orders: patchOrders(s, ap.target, () => ({ status: 'ready', tracking: undefined })) };
      if (ap.kind === 'landing')
        return {
          approvals,
          activity,
          newLanding: s.newLanding.filter((p) => p !== ap.target[0]),
          used: { ...s.used, landingPages: s.used.landingPages - 1 },
        };
      if (ap.kind === 'coupon') return { approvals, activity, coupons: s.coupons.filter((c) => c.code !== couponIn(ap)[0]) };
      if (ap.kind === 'price') {
        const prices = { ...s.prices };
        if (ap.before?.price === undefined) delete prices[ap.target[0]!];
        else prices[ap.target[0]!] = ap.before.price;
        return { approvals, activity, prices };
      }
      if (ap.kind === 'store')
        return {
          approvals,
          activity,
          site: ap.before?.site,
          siteDraft: ap.before?.siteDraft,
          added: [...(ap.before?.removed ?? []), ...s.added.filter((p) => !ap.before?.added?.includes(p.id))],
        };
      return { approvals, activity };
    });
  },
};
