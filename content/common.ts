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
