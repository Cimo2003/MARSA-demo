// Demo data layer. There is no backend: the account, stores, plans
// a visitor creates live in their browser's localStorage and survive a reload.
// Open /reset to start a demo from scratch.
//
// Components read the data with `useDemo()`, which is built on useSyncExternalStore:
// the server render (and the hydration pass) use the sample data below, then React
// switches to what is stored in the browser, so there is never a hydration mismatch.
import { useSyncExternalStore } from 'react';

export type PlanId = 'Starter' | 'Growth' | 'Pro';
export type StoreStatus = 'open' | 'checking' | 'noplan';

export interface Account {
  name: string;
  phone: string;
  email: string;
  createdAt: number;
}

export interface Store {
  name: string;
  slug: string;
  plan: PlanId | '';
  status: StoreStatus;
  /** Created by the visitor: its dashboard starts empty instead of with the sample data. */
  fresh?: boolean;
}

export interface DemoState {
  account: Account | null;
  stores: readonly Store[];
  currentSlug: string | null;
}

const KEYS = {
  account: 'marsa.account',
  stores: 'marsa.stores',
  current: 'marsa.current',
  session: 'marsa.session',
} as const;

/** The sample merchant shown before anyone signs up (same as the design). */
const SAMPLE_STORES: readonly Store[] = [
  { name: 'Atelier Lina', slug: 'atelier-lina', plan: 'Growth', status: 'open' },
  { name: 'Lina Beauté', slug: 'lina-beaute', plan: 'Starter', status: 'checking' },
  { name: 'Maison Lina', slug: 'maison-lina', plan: '', status: 'noplan' },
];
const SAMPLE_NAME = 'Lina Haddad';

const SERVER_STATE: DemoState = { account: null, stores: SAMPLE_STORES, currentSlug: null };

// ---------- storage ----------

function readKey<T>(key: string): T | undefined {
  try {
    const raw = window.localStorage.getItem(key);
    return raw == null ? undefined : (JSON.parse(raw) as T);
  } catch {
    return undefined;
  }
}

function writeKey(key: string, value: unknown): void {
  try {
    if (value === undefined) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the demo keeps working for this page view.
  }
}

function load(): DemoState {
  return {
    account: readKey<Account>(KEYS.account) ?? null,
    stores: readKey<Store[]>(KEYS.stores) ?? SAMPLE_STORES,
    currentSlug: readKey<string>(KEYS.current) ?? null,
  };
}

// ---------- external store ----------

let snapshot: DemoState | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  snapshot = null;
  listeners.forEach((l) => l());
}

// Another tab changed the demo data: redraw with its account and stores.
function onStorage(e: StorageEvent): void {
  if (e.key === null || e.key.startsWith('marsa.')) emit();
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = (): DemoState => (snapshot ??= load());
/** For the dashboard's own store, which follows the current store. */
export const getDemo = getSnapshot;
export const subscribeDemo = subscribe;
const getServerSnapshot = (): DemoState => SERVER_STATE;

function write(entries: Partial<Record<keyof typeof KEYS, unknown>>): void {
  for (const [k, v] of Object.entries(entries)) writeKey(KEYS[k as keyof typeof KEYS], v);
  emit();
}

/** The demo data, kept in sync with localStorage and other tabs. */
export function useDemo(): DemoState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// ---------- actions ----------

/** Dashboard data is kept per store under "marsa.desk.<slug>" ("marsa.desk" for the sample store). */
function forgetDesks(slug?: string) {
  try {
    for (const k of Object.keys(window.localStorage)) if (slug ? k === `marsa.desk.${slug}` : k.startsWith('marsa.desk')) window.localStorage.removeItem(k);
  } catch {
    // Storage blocked: nothing to forget.
  }
}

export const demo = {
  createAccount(v: { name: string; phone: string; email: string }) {
    forgetDesks();
    write({
      account: { name: v.name.trim(), phone: v.phone.trim(), email: v.email.trim(), createdAt: Date.now() },
      stores: [],
      current: undefined,
      session: true,
    });
  },
  signIn(id: string) {
    write({ session: { id, at: Date.now() } });
  },
  signOut() {
    write({ session: undefined });
  },
  addStore(name: string, slug: string) {
    const stores = getSnapshot().stores.filter((s) => s.slug !== slug);
    forgetDesks(slug);
    write({ stores: [...stores, { name, slug, plan: '', status: 'noplan', fresh: true }], current: slug });
  },
  setPlan(slug: string, plan: PlanId, status: StoreStatus) {
    const stores = getSnapshot().stores.map((s) => (s.slug === slug ? { ...s, plan, status } : s));
    write({ stores, current: slug });
  },
  renameStore(slug: string, name: string) {
    write({ stores: getSnapshot().stores.map((s) => (s.slug === slug ? { ...s, name } : s)) });
  },
  /** Opens a store's dashboard: it becomes the current store. */
  openStore(slug: string) {
    write({ current: slug });
  },
  reset() {
    forgetDesks();
    write({ account: undefined, stores: undefined, current: undefined, session: undefined });
  },
};

// ---------- selectors ----------

export const fullName = (s: DemoState) => s.account?.name.trim() || SAMPLE_NAME;
export const firstName = (s: DemoState) => fullName(s).split(/\s+/)[0] ?? '';

/** "Lina Haddad" -> "LH", "Atelier" -> "AT". */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0] ?? '?';
  const second = words[1]?.[0] ?? first[1] ?? '';
  return (first[0] + second).toUpperCase();
}

export const takenSlugs = (s: DemoState) => s.stores.map((x) => x.slug);

/** The store a screen is about: `?store=` first, then the last one opened, then the newest. */
export function currentStore(s: DemoState, slugFromUrl?: string | null): Store {
  const slug = slugFromUrl || s.currentSlug;
  return s.stores.find((x) => x.slug === slug) ?? s.stores[s.stores.length - 1] ?? SAMPLE_STORES[0]!;
}

/** The store a dashboard shows: the current one if it is open, else the first open store. */
export function deskStore(s: DemoState): Store {
  const cur = s.stores.find((x) => x.slug === s.currentSlug);
  if (cur && cur.status !== 'noplan') return cur;
  return s.stores.find((x) => x.status !== 'noplan') ?? cur ?? s.stores[0] ?? SAMPLE_STORES[0]!;
}

/** The sample store with two weeks of orders. Every other store starts empty. */
export const isSampleStore = (s: Store) => s.slug === 'atelier-lina' && !s.fresh;

/** The store marked "Last opened" in the store switcher. */
export function lastOpenedSlug(s: DemoState): string | undefined {
  const cur = s.currentSlug;
  return cur && s.stores.some((x) => x.slug === cur) ? cur : s.stores[0]?.slug;
}

/**
 * Swaps the sample merchant in a piece of copy for the person who signed up:
 * "Lina" becomes their first name, and "Atelier Lina" becomes `storeName` when given.
 */
export function personalize(text: string, s: DemoState, storeName?: string): string {
  const swapName = (t: string) => {
    if (!s.account) return t;
    const first = firstName(s);
    return t.replace(/\bLina\b/g, first).replace(/لينا/g, first);
  };
  // The store name is put in last, so a store called "Lina Shop" keeps its name.
  return text
    .replace(/أتولييه لينا|أتيليه لينا/g, (m) => (storeName && s.account ? 'Atelier Lina' : m))
    .split('Atelier Lina')
    .map(swapName)
    .join(storeName ?? swapName('Atelier Lina'));
}
