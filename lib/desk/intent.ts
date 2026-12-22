// Reads what the merchant wrote, in English, French or Arabic, and picks one of the
// scripted assistant replies together with what it acts on: the ready parcels, the
// product named in the message, the kind of store to build.
import { STORE_TRADES } from '@/components/landing/data/store-demo';
import { couponsOf, landingPagesOf, limitsOf, ordersOf, productsOf, soldBy, usageOf, type DeskState, type Intent } from './store';
import type { Product } from './data';
import { WILAYAS } from './wilayas';

export interface Understood {
  intent: Intent;
  /** What an approval would act on. Empty when there is nothing to approve. */
  target: string[];
  /** What the reply talks about, when there is no approval. */
  about?: string[];
}

/** Lower case, no accents, one spelling for Arabic letters that people write in several ways. */
const plain = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u0655\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[’`]/g, "'");

const wordsOf = (t: string) => plain(t).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** A word and its simpler forms: no plural, no Arabic article or attached preposition. */
function forms(w: string): string[] {
  const out = [w];
  if (/^[a-z]{4,}s$/.test(w)) out.push(w.slice(0, -1));
  if (/^[a-z]{5,}(ches|shes|sses|xes)$/.test(w)) out.push(w.slice(0, -2));
  const ar = w.replace(/^(وال|بال|كال|فال|ال|لل)/, '');
  if (ar !== w && ar.length > 2) out.push(ar);
  const one = w.replace(/^[لبو]/, '');
  if (/^[\u0600-\u06ff]/.test(w) && one !== w && one.length > 2) out.push(one);
  return out;
}

const SYNONYMS: Record<string, string[]> = {
  bag: ['tote', 'clutch'],
  handbag: ['tote', 'clutch'],
  sac: ['cabas', 'pochette'],
  kaftan: ['caftan'],
  qaftan: ['caftan'],
  foulard: ['scarf'],
  shoe: ['sandal', 'slipper'],
  chaussure: ['sandale', 'babouche'],
  قفاطين: ['قفطان'],
  فساتين: ['فستان'],
};

/** The product a message is about: its noun counts most (last word in English, first in French and Arabic). */
export function productIn(text: string, products: readonly Product[]): Product | undefined {
  const said = new Set(wordsOf(text).flatMap(forms).flatMap((w) => [w, ...(SYNONYMS[w] ?? [])]));
  let best: { p: Product; score: number } | undefined;
  let tie = false;
  for (const p of products) {
    let score = 0;
    for (const lang of ['en', 'fr', 'ar'] as const) {
      const words = wordsOf(p.name[lang]).filter((w) => w.length > 2);
      const noun = lang === 'en' ? words.length - 1 : 0;
      score = Math.max(
        score,
        words.reduce((a, w, i) => a + (forms(w).some((f) => said.has(f)) ? (i === noun ? 3 : 1) : 0), 0),
      );
    }
    if (!score) continue;
    if (!best || score > best.score) {
      best = { p, score };
      tie = false;
    } else if (score === best.score) tie = true;
  }
  // An adjective alone ("leather") only counts when it points to one product.
  return best && (best.score >= 3 || !tie) ? best.p : undefined;
}

const TRADES: readonly RegExp[] = [
  /dress|caftan|kaftan|cloth|fashion|robe|vetement|\bmode\b|hijab|abaya|shoes|chaussure|ملابس|فساتين|ازياء|قفطان|قفاطين|حجاب|عباي|احذيه/,
  /cosmet|beauty|makeup|skincare|perfume|beaute|maquillage|parfum|\bsoins?\b|تجميل|مكياج|عطور|عنايه/,
  /phone|telephon|coque|chargeur|charger|earbud|headphone|ecouteur|electroni|هاتف|هواتف|سماعات|شواحن|الكترون/,
  /\bhome\b|decor|furniture|kitchen|\bmaison\b|meuble|cuisine|candle|bougie|ديكور|اثاث|منزل|مطبخ|شموع/,
];
/** What the store sells, as an index into STORE_TRADES, or -1. */
export function tradeIn(text: string): number {
  const t = plain(text).replace(/home ?page|page d'accueil/g, '');
  return TRADES.findIndex((re, i) => i < STORE_TRADES.length && re.test(t));
}

const BY_LENGTH = [...WILAYAS].sort((a, b) => b.fr.length - a.fr.length);
/** The wilaya named in a message, or 0. "الجزائر" alone usually means the country, so it needs "العاصمة". */
export function wilayaIn(text: string): number {
  const t = ` ${wordsOf(text).join(' ')} `;
  if (/ (algiers|alger) |العاصمه/.test(t)) return 16;
  for (const w of BY_LENGTH) {
    if (w.code === 16) continue;
    const fr = wordsOf(w.fr).join(' ');
    const ar = wordsOf(w.ar).join(' ');
    if (t.includes(` ${fr} `) || t.includes(` ${ar} `) || t.includes(` ب${ar} `) || t.includes(` من${ar} `)) return w.code;
  }
  return 0;
}

const MAKE = /\b(build|creat\w*|make|set ?up|open|start|launch|generat\w*|design|cree\w*|fai[st]|faire|construi\w*|mont\w*|lanc\w*|ouvr\w*)\b|(^|\s)(ابن|ابني|انشي|انشاء|اصنع|صمم|افتح|اريد)/;
const STORE = /\b(store|shop|boutique|magasin|site|website)\b|متجر|موقع/;
const I_SELL = /\b(i|we)( want to| will|'ll)? sell\b|\b(je|j'ai|on|nous) (veux |voudrais )?(vend|vends|vendre|vendons)\b|(^|\s)(ابيع|نبيع|لبيع)/;

/** "15,000", "15 000", "15k" -> 15000. */
function numberIn(text: string): number | undefined {
  const t = plain(text).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660));
  const m = t.match(/(\d[\d\s.,\u00a0\u202f]*)(k\b)?/);
  if (!m) return undefined;
  const v = Number(m[1]!.replace(/\D/g, '')) * (m[2] ? 1000 : 1);
  return v > 0 ? v : undefined;
}
const percentIn = (text: string) => {
  const m = text.match(/(\d{1,2})\s*(%|٪|percent|pour ?cent|بالمئة|في المئة|بالمائة)/i);
  return m ? Number(m[1]) : undefined;
};

export function understand(text: string, s: DeskState): Understood {
  const t = plain(text);
  const products = productsOf(s);
  const orders = ordersOf(s);
  const named = productIn(text, products);
  const trade = tradeIn(text);
  const last = [...s.chat].reverse().find((m) => m.from === 'ai');
  const build = (): Understood => ({ intent: 'store', target: [String(trade), String(wilayaIn(text))] });

  // ----- building the store -----
  if (last?.intent === 'askTrade' && trade >= 0) return build();
  const page = /landing|\bpages?\b|صفح/.test(t);
  if (!page && MAKE.test(t) && STORE.test(t)) return trade >= 0 ? build() : { intent: 'askTrade', target: [] };
  if (I_SELL.test(t) && trade >= 0) return build();

  // ----- pages, coupons, prices -----
  if (page && !/home ?page|accueil|الرييسيه|الرئيسيه/.test(t)) {
    if (!products.length) return { intent: 'landing', target: [], about: ['empty'] };
    const pages = landingPagesOf(s);
    const sold = soldBy(orders, 14);
    const free = products.filter((p) => p.status === 'active' && !pages.some((lp) => lp.product === p.id));
    const p = named ?? (free.find((x) => x.id === 'p5') || [...free].sort((a, b) => (sold[b.id] ?? 0) - (sold[a.id] ?? 0))[0]);
    if (!p) return { intent: 'landing', target: [] };
    const has = pages.find((lp) => lp.product === p.id);
    if (has) return { intent: 'landing', target: [], about: [has.id] };
    const max = limitsOf(s).landingPages;
    if (max !== null && usageOf(s).landingPages >= max) return { intent: 'pagesCapped', target: [] };
    return { intent: 'landing', target: [p.id] };
  }
  if (/duplic|doublon|\bdouble\b|risk|risqu|مكرر|مشبوه/.test(t)) {
    const dup = orders.find((o) => o.duplicateOf && o.status === 'toConfirm');
    return { intent: 'reply', target: dup ? [dup.id] : [] };
  }
  if (/coupon|discount|promo|\bcode\b|\bremise|كوبون|تخفيض|خصم/.test(t)) {
    const has = (code: string) => couponsOf(s).some((c) => c.code === code);
    const off = percentIn(text);
    if (s.sample && !off && !has('KARAKOU15')) return { intent: 'coupon', target: ['p6'] };
    const code = `PROMO${off ?? 10}`;
    return has(code) ? { intent: 'coupon', target: [], about: [code] } : { intent: 'coupon', target: [code, String(off ?? 10)] };
  }
  if (/\bprices?\b|\bprix\b|\btarif|سعر|ثمن/.test(t) || (named && /\bda\b|\bdzd\b|دج|دينار/.test(t))) {
    if (/deliver|shipping|livraison|توصيل/.test(t)) return { intent: 'price', target: [], about: ['delivery'] };
    if (!named) return { intent: 'price', target: [] };
    const off = percentIn(text);
    const down = !/\b(raise|increase|augment\w*|hausse|monte\w*)\b|ارفع|زد|زيد/.test(t);
    const next = off ? Math.round((named.price * (1 + (down ? -off : off) / 100)) / 50) * 50 : numberIn(text.replace(new RegExp(named.name.en, 'i'), ''));
    return next && next !== named.price ? { intent: 'price', target: [named.id, String(next)] } : { intent: 'price', target: [], about: [named.id] };
  }

  // ----- questions and orders -----
  if (/\breturn|\bretour|refus|مرتجع|ارجاع|المرجع/.test(t)) return { intent: 'returns', target: [] };
  if (/customer|client|buyer|acheteu|زبون|زباين|زبائن|عميل|عملاء/.test(t) && /\bbest|\btop\b|loyal|most|meilleur|fidele|\bplus\b|افضل|احسن|الاكثر|اوفي/.test(t)) return { intent: 'bestCustomer', target: [] };
  if (/\bbest|\btop\b|\bmost\b|meilleur|\bplus vendu|marche le mieux|افضل|الاكثر|احسن/.test(t) && /product|sell|sold|item|vend|vente|produit|منتج|مبيع|يباع/.test(t)) return { intent: 'bestProduct', target: [] };
  if (/photo|\bimage|studio|صور/.test(t)) return { intent: 'photos', target: [] };
  if (/describ|description|\bfiche|\bdecri|وصف/.test(t)) return { intent: 'describe', target: [], about: [(named ?? products[0])?.id ?? 'empty'] };
  if (/\bship|\bsend\b.*(parcel|order|ready|courier|yalidine)|yalidine|courier|parcel|envo\w*.*(colis|command|pret)|expedi|\bcolis|livreur|ارسل|شحن|ياليدين|طرود|طرد/.test(t)) {
    const ready = orders.filter((o) => o.status === 'ready').map((o) => o.id);
    return ready.length && !s.couriers.length ? { intent: 'noCourier', target: [] } : { intent: 'ship', target: ready };
  }
  if (/stock|run(s|ning)? out|rupture|manquer|epuis|مخزون|نفاد|نفد|ينفد/.test(t)) return { intent: 'stock', target: [] };
  if (/confirm|pending|waiting|en attente|تاكيد|اكد|تاكد|تنتظر/.test(t)) return { intent: 'confirm', target: [] };
  if (/colou?r|couleur|banner|banniere|theme|\blook\b|design|homepage|home page|accueil|الوان|واجهه|تصميم|الرييسيه|الرئيسيه/.test(t)) return { intent: 'look', target: [] };
  if (/\bsales?\b|\bsold\b|revenue|turnover|earn|profit|money|\bhow\b.*(week|today|month|business|doing)|\bvente|chiffre|benef|gagn|combien|مبيعات|ربح|ارباح|بعت|كيف.*(اسبوع|اليوم|شهر)/.test(t)) return { intent: 'sales', target: [] };
  return { intent: 'help', target: [] };
}
