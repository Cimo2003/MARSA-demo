// Reads what the merchant wrote and picks one of the scripted assistant replies.
import type { DeskState, Intent } from './store';
import { ordersOf } from './store';

const RULES: ReadonlyArray<[Intent, RegExp]> = [
  ['reply', /duplic|doublon|double|risk|risqu|مكرر|مشبوه/i],
  ['landing', /landing|page de vente|page|صفحة/i],
  ['coupon', /coupon|discount|promo|code|réduc|reduc|كوبون|تخفيض|خصم/i],
  ['photos', /photo|image|studio|صور|صورة/i],
  ['ship', /ship|send|yalidine|courier|parcel|envo|expédi|expedi|colis|livreur|أرسل|شحن|ياليدين|طرود|طرد/i],
  ['stock', /stock|run out|restock|rupture|manquer|مخزون|نفاد|ينفد|سينفد/i],
  ['confirm', /confirm|تأكيد|أكد|تأكد/i],
  ['sales', /sale|sell|week|how|vente|chiffre|semaine|bénéf|profit|مبيعات|أسبوع|ربح|كيف/i],
];

export function detectIntent(text: string): Intent {
  for (const [intent, re] of RULES) if (re.test(text)) return intent;
  return 'help';
}

/** What an intent acts on: the ready parcels, the product, the duplicate order. */
export function targetsFor(intent: Intent, s: DeskState): string[] {
  const orders = ordersOf(s);
  if (intent === 'ship') return orders.filter((o) => o.status === 'ready').map((o) => o.id);
  if (intent === 'landing') return s.newLanding.includes('p5') ? [] : ['p5'];
  if (intent === 'coupon') return s.coupons.some((c) => c.code === 'KARAKOU15') ? [] : ['p6'];
  if (intent === 'reply') {
    const dup = orders.find((o) => o.duplicateOf && o.status === 'toConfirm');
    return dup ? [dup.id] : [];
  }
  return [];
}
