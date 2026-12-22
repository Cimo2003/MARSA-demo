// Copy shared by several screens.
import type { Dictionary } from '@/lib/i18n';

export const commonCopy = {
  langAria: ['Page language', 'Langue de la page', 'لغة الصفحة'],
  home: ['MARSA home', 'Accueil MARSA', 'الصفحة الرئيسية لمرسى'],
  show: ['Show', 'Afficher', 'إظهار'],
  hide: ['Hide', 'Masquer', 'إخفاء'],
  errIntro: ['Please check:', 'Merci de vérifier :', 'يرجى التحقق من:'],
  optional: ['(optional)', '(facultatif)', '(اختياري)'],
  accountMenu: ['Account menu', 'Menu du compte', 'قائمة الحساب'],
  myStores: ['My stores', 'Mes boutiques', 'متاجري'],
  addStore: ['Add a store', 'Ajouter une boutique', 'إضافة متجر'],
  language: ['Language', 'Langue', 'اللغة'],
  logOut: ['Log out', 'Se déconnecter', 'تسجيل الخروج'],
} as const satisfies Dictionary;

/** Labels under the password strength bars, by score (see passwordScore). */
export const passwordStrengthCopy = {
  pw0: ['At least 8 characters', 'Au moins 8 caractères', '8 أحرف على الأقل'],
  pw1: ['Weak', 'Faible', 'ضعيفة'],
  pw2: ['Good', 'Moyen', 'جيدة'],
  pw3: ['Strong', 'Fort', 'قوية'],
} as const satisfies Dictionary;

export const planNames = {
  Starter: ['Starter', 'Starter', 'البداية'],
  Growth: ['Growth', 'Growth', 'النمو'],
  Pro: ['Pro', 'Pro', 'الاحترافية'],
} as const satisfies Dictionary;

/** Monthly price of each plan, per store, in dinars. */
export const PLAN_PRICES = { Starter: 1500, Growth: 3500, Pro: 6000 } as const;
export const PLAN_IDS = ['Starter', 'Growth', 'Pro'] as const;

/**
 * What each plan includes every month (updated 2026-12-22). `null` means unlimited.
 * Orders and couriers are unlimited on every plan.
 * Extra WhatsApp confirmations: packs of 500 for 750 DZD, paid with the plan.
 */
export const PLAN_LIMITS = {
  Starter: { orders: null, team: 2, landingPages: 5, domains: 1, assistant: 300, aiImages: 8, whatsapp: 100 },
  Growth: { orders: null, team: 5, landingPages: 30, domains: 2, assistant: 600, aiImages: 22, whatsapp: 500 },
  Pro: { orders: null, team: 10, landingPages: null, domains: 5, assistant: 1000, aiImages: 40, whatsapp: 1000 },
} as const satisfies Record<(typeof PLAN_IDS)[number], Record<string, number | null>>;
export const WHATSAPP_PACK = { size: 500, price: 750 } as const;
