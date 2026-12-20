// Demo data layer: everything lives in the browser's localStorage, there is no backend.
// Account, stores and plans created during a demo survive a page reload.
// To start a demo from scratch, open /reset.

const K = { lang: 'marsa.lang', account: 'marsa.account', stores: 'marsa.stores', current: 'marsa.current', session: 'marsa.session' };

const PLAN_NAMES = { Starter: ['Starter', 'Starter', 'البداية'], Growth: ['Growth', 'Growth', 'النمو'], Pro: ['Pro', 'Pro', 'الاحترافية'] };
const TINTS = ['#0B1533', '#2F5BFF', '#5B6787', '#1F7A4D', '#8A5A00'];

// The sample merchant shown before anyone signs up (same as the design).
const SEED = [
  { name: 'Atelier Lina', slug: 'atelier-lina', plan: 'Growth', status: 'open' },
  { name: 'Lina Beauté', slug: 'lina-beaute', plan: 'Starter', status: 'checking' },
  { name: 'Maison Lina', slug: 'maison-lina', plan: '', status: 'noplan' },
];

let ready = false;

function read(key, fallback) {
  if (!ready || typeof window === 'undefined') return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v == null ? fallback : JSON.parse(v);
  } catch {
    return fallback;
  }
}
function write(key, value) {
  if (typeof window === 'undefined') return;
  try {
    if (value === undefined) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function initials(name) {
  const w = name.trim().split(/\s+/).filter(Boolean);
  return ((w[0] || '?')[0] + (w[1] ? w[1][0] : (w[0] || '')[1] || '')).toUpperCase();
}

export const Demo = {
  markReady() {
    ready = true;
  },

  lang() {
    const l = read(K.lang, 'en');
    return ['en', 'fr', 'ar'].includes(l) ? l : 'en';
  },
  setLang(l) {
    if (!ready) return;
    write(K.lang, l);
  },

  account() {
    return read(K.account, null);
  },
  firstName() {
    const a = this.account();
    return a && a.name ? a.name.trim().split(/\s+/)[0] : 'Lina';
  },
  fullName() {
    const a = this.account();
    return a && a.name ? a.name.trim() : 'Lina Haddad';
  },
  // Swap the sample merchant's name in the copy for the person who signed up.
  // storeName (optional) replaces the sample store "Atelier Lina".
  personalize(c, storeName) {
    const a = this.account();
    const first = a && a.name ? this.firstName() : null;
    for (const k in c) {
      if (typeof c[k] !== 'string' || /Ph$/.test(k)) continue;
      if (storeName) c[k] = c[k].split('Atelier Lina').join(storeName);
      if (first) c[k] = c[k].replace(/\bLina\b/g, first).replace(/لينا/g, first);
    }
    return c;
  },
  initials() {
    return initials(this.fullName());
  },

  createAccount(v) {
    write(K.account, { name: v.name.trim(), phone: v.phone.trim(), email: v.email.trim(), createdAt: Date.now() });
    write(K.stores, []);
    write(K.current, undefined);
    write(K.session, true);
  },
  signIn(id) {
    write(K.session, { id, at: Date.now() });
  },
  signOut() {
    write(K.session, undefined);
  },

  storeList() {
    return read(K.stores, SEED);
  },
  takenSlugs() {
    return this.storeList().map((s) => s.slug);
  },
  addStore(name, slug) {
    const list = this.storeList().filter((s) => s.slug !== slug);
    list.push({ name, slug, plan: '', status: 'noplan' });
    write(K.stores, list);
    write(K.current, slug);
  },
  currentStore() {
    const list = this.storeList();
    let slug = null;
    if (ready && typeof window !== 'undefined') slug = new URLSearchParams(window.location.search).get('store');
    slug = slug || read(K.current, null);
    return list.find((s) => s.slug === slug) || list[list.length - 1] || SEED[0];
  },
  setPlan(slug, plan, status) {
    const list = this.storeList().map((s) => (s.slug === slug ? { ...s, plan, status } : s));
    write(K.stores, list);
    write(K.current, slug);
  },

  // Rows for the store switcher, in the shape the design expects.
  stores(_plan, PI) {
    const list = this.storeList();
    const cur = read(K.current, null);
    const lastSlug = cur && list.some((s) => s.slug === cur) ? cur : list[0] && list[0].slug;
    return list.map((s, i) => ({
      name: s.name,
      slug: s.slug,
      ini: initials(s.name),
      tint: TINTS[i % TINTS.length],
      plan: s.plan ? (PLAN_NAMES[s.plan] || [s.plan, s.plan, s.plan])[PI] : '',
      status: s.status,
      last: s.slug === lastSlug,
    }));
  },

  reset() {
    Object.values(K).forEach((k) => write(k, undefined));
  },
};
