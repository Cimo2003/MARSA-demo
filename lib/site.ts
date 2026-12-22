// Values that are placeholders in the demo. Change them here and every screen follows.

/** The store address domain is not decided yet. */
export const STORE_DOMAIN = '.marsa.dz';

/** Accounts can have at most this many stores during the pilot. */
export const MAX_STORES = 5;

/** None of these are real yet. Replace '#' with the real addresses. */
export const LINKS = {
  facebook: '#',
  instagram: '#',
  tiktok: '#',
  whatsapp: '#',
  phone: '#',
  email: '#',
  terms: '#',
  privacy: '#',
} as const;

export const ROUTES = {
  home: '/',
  signUp: '/signup',
  signIn: '/signin',
  forgotPassword: '/forgot-password',
  storeSetup: '/store-setup',
  plan: '/plan',
  stores: '/stores',
  dashboard: '/dashboard',
} as const;
