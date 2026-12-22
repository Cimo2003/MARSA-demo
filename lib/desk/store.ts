// What the merchant changes in the dashboard demo (orders confirmed, parcels sent,
// approvals, the assistant chat…). Kept in localStorage under "marsa.desk" on top of
// the sample data in ./data, so a reload keeps it and /reset clears it.
import { useSyncExternalStore } from 'react';
import type { ByLang } from '@/lib/i18n';
import type { Site } from './site';
import {
  addedToProduct,
  COUPONS,
  LANDING_PAGES,
  ORDERS,
  PIXELS,
  PRODUCTS,
  USAGE,
  costOf,
  subtotalOf,
  type AddedProduct,
  type MissingInfo,
  type Coupon,
  type Order,
  type Product,
  type OrderStatus,
  type WaStatus,
} from './data';

export type ApprovalKind = 'ship' | 'landing' | 'coupon' | 'reply';

export interface Approval {
  id: string;
  kind: ApprovalKind;
  /** Order ids for "ship", product id for "landing" and "coupon", order id for "reply". */
  target: readonly string[];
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
  | 'productAdded';

export interface Activity {
  id: string;
  kind: ActivityKind;
  /** Timestamp, or a negative number of minutes for the sample entries ("-90" = 90 minutes before the visit). */
  at: number;
  by: 'you' | 'assistant';
  /** Number or name shown in the entry. */
  arg?: string;
  n?: number;
  approval?: string;
}

export type Intent = 'ship' | 'confirm' | 'landing' | 'coupon' | 'sales' | 'stock' | 'reply' | 'photos' | 'help' | 'capped';

export interface ChatMessage {
  id: string;
  from: 'you' | 'ai';
  text?: string;
  intent?: Intent;
  approval?: string;
}

interface OrderPatch {
  status?: OrderStatus;
  wa?: WaStatus;
  attempts?: number;
  tracking?: string;
  note?: string;
}

export interface DeskState {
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
  /** The store builder: saved draft and whether it differs from what is live. */
  site?: Site;
  siteDraft?: boolean;
  /** Extra WhatsApp packs bought this month. */
  packs?: number;
  dismissed: string[];
}

const KEY = 'marsa.desk';

const INITIAL: DeskState = {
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
  blocked: ['c30'],
  payouts: [],
  approvals: [],
  activity: [
    { id: 'a1', kind: 'confirmed', at: -35, by: 'assistant', n: 2 },
    { id: 'a2', kind: 'waResent', at: -80, by: 'assistant', n: 6 },
    { id: 'a3', kind: 'shipped', at: -1260, by: 'you', n: 5 },
    { id: 'a4', kind: 'payout', at: -1440, by: 'you', arg: 'YP-2264' },
    { id: 'a5', kind: 'landingLive', at: -2900, by: 'assistant', arg: 'p4' },
  ],
  chat: [],
  used: { assistant: 0, aiImages: 0, whatsapp: 0, landingPages: 0 },
  dismissed: [],
};

// ---------- external store ----------

let snapshot: DeskState | null = null;
const listeners = new Set<() => void>();

function load(): DeskState {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...INITIAL, ...(JSON.parse(raw) as Partial<DeskState>) } : INITIAL;
  } catch {
    return INITIAL;
  }
}

function subscribe(l: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === KEY) {
      snapshot = null;
      l();
    }
  };
  listeners.add(l);
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = () => (snapshot ??= load());
const getServerSnapshot = () => INITIAL;

function set(fn: (s: DeskState) => Partial<DeskState>) {
  const cur = getSnapshot();
  const next = { ...cur, ...fn(cur) };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: the change still shows until the page reloads.
  }
  snapshot = next;
  listeners.forEach((l) => l());
}

export function useDesk(): DeskState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function clearDesk() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  snapshot = null;
  listeners.forEach((l) => l());
}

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

const trackingFor = (id: string) => `YAL-${(Number(id.replace(/\D/g, '')) * 7919) % 90000000 + 10000000}`;

// ---------- selectors ----------

export type LiveOrder = Order & { note?: string };

export function ordersOf(s: DeskState): LiveOrder[] {
  return ORDERS.map((o) => ({ ...o, ...s.orders[o.id] }));
}

/** The catalogue as the merchant sees it: what they added in the demo first. */
export function productsOf(s: DeskState): Product[] {
  return [...s.added.map(addedToProduct), ...PRODUCTS].map((p) => ({
    ...p,
    stock: s.stock[p.id] ?? p.stock,
    image: s.photos[p.id] ?? p.image,
    position: s.photos[p.id] ? '50% 50%' : p.position,
    status: s.hidden.includes(p.id) ? ('draft' as const) : p.status,
    missing: p.missing.filter((m) => !s.fixed[p.id]?.includes(m)),
  }));
}

export function stockOf(s: DeskState, id: string): number {
  return s.stock[id] ?? PRODUCTS.find((p) => p.id === id)?.stock ?? s.added.find((a) => a.id === id)?.stock ?? 0;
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

export function landingPagesOf(s: DeskState) {
  const base = LANDING_PAGES.map((p) => ({ ...p, status: s.landing[p.id] ?? p.status }));
  const made = s.newLanding.map((product) => ({
    id: `ai-${product}`,
    product,
    title: null,
    status: s.landing[`ai-${product}`] ?? ('live' as const),
    visits: 0,
    orders: 0,
  }));
  return [...made, ...base];
}

export const couponsOf = (s: DeskState) => [...s.coupons, ...COUPONS];
export const pixelOn = (s: DeskState, id: string) => s.pixels[id] ?? PIXELS.find((p) => p.id === id)!.connected;

/** This month's WhatsApp allowance: the plan's, plus packs. */
export const waLimit = (s: DeskState, base: number) => base + (s.packs ?? 0) * 500;

export function usageOf(s: DeskState) {
  return {
    orders: USAGE.orders,
    assistant: USAGE.assistant + s.used.assistant,
    aiImages: USAGE.aiImages + s.used.aiImages,
    whatsapp: USAGE.whatsapp + s.used.whatsapp,
    landingPages: USAGE.landingPages + s.used.landingPages,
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
        tracking: status === 'shipped' ? trackingFor(id) : s.orders[id]?.tracking,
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
    set((s) => ({ site: site ?? s.site, siteDraft: false, storePublishedAt: Date.now(), activity: log(s, { kind: 'published', by: 'you' }) }));
  },
  dismiss(key: string) {
    set((s) => ({ dismissed: [...s.dismissed, key] }));
  },

  // ----- assistant -----

  /** The merchant writes to the assistant. Returns the id of the approval it prepared, if any. */
  ask(text: string, intent: Intent, target: readonly string[] = []): string | undefined {
    let approvalId: string | undefined;
    set((s) => {
      const capped = usageOf(s).assistant >= 600;
      const kind: Intent = capped ? 'capped' : intent;
      const needsApproval = kind === 'ship' || kind === 'landing' || kind === 'coupon' || kind === 'reply';
      const approval: Approval | undefined =
        needsApproval && target.length > 0
          ? { id: uid('ap'), kind: kind as ApprovalKind, target, state: 'waiting' }
          : undefined;
      approvalId = approval?.id;
      return {
        chat: [
          ...s.chat,
          { id: uid('m'), from: 'you', text },
          { id: uid('m'), from: 'ai', intent: kind, approval: approval?.id },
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
          orders: patchOrders(s, ap.target, (oid) => ({ status: 'shipped', tracking: trackingFor(oid) })),
          activity: log(s, { kind: 'shipped', by: 'assistant', n: ap.target.length, approval: id }),
        };
      if (ap.kind === 'landing')
        return {
          approvals,
          newLanding: [...new Set([...s.newLanding, ap.target[0]!])],
          used: { ...s.used, landingPages: s.used.landingPages + 1 },
          activity: log(s, { kind: 'landingLive', by: 'assistant', arg: `ai-${ap.target[0]}`, approval: id }),
        };
      if (ap.kind === 'coupon')
        return {
          approvals,
          coupons: [{ code: 'KARAKOU15', off: 15, kind: 'percent', uses: 0, status: 'active' }, ...s.coupons],
          activity: log(s, { kind: 'couponMade', by: 'assistant', arg: 'KARAKOU15', approval: id }),
        };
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
      if (ap.kind === 'coupon') return { approvals, activity, coupons: s.coupons.filter((c) => c.code !== 'KARAKOU15') };
      return { approvals, activity };
    });
  },
};
