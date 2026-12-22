// The storefront the merchant edits in the store builder: a theme and, per page, an
// ordered list of sections. Kept in the dashboard demo state; "Publish" makes it live.
import type { ByLang } from '@/lib/i18n';
import { STORE_TRADES } from '@/components/landing/data/store-demo';
import type { AddedProduct, LandingPage, Product, ProductCategory } from './data';
import { WILAYAS } from './wilayas';

/** "home", "product", or the id of a landing page ("lp1", "ai-p5"). */
export type PageId = string;
export type SectionType =
  | 'announce'
  | 'hero'
  | 'products'
  | 'trust'
  | 'banner'
  | 'faq'
  | 'reviews'
  | 'whatsapp'
  | 'reasons'
  | 'buy'
  | 'details'
  | 'related';

export interface Section {
  id: string;
  type: SectionType;
  hidden?: boolean;
  /** Texts per language, plus a product id for sections that show one. */
  text: Partial<Record<'kicker' | 'title' | 'body' | 'button' | 'r1' | 'r2' | 'r3', ByLang>>;
  product?: string;
  /** A photo of its own, instead of the product's. */
  image?: string;
  position?: string;
}

export interface Site {
  theme: number;
  radius: 'sharp' | 'soft' | 'round';
  pages: { home: Section[]; product: Section[] } & Record<PageId, Section[] | undefined>;
}

const L = (en: string, fr: string, ar: string): ByLang => ({ en, fr, ar });

export const DEFAULT_SITE: Site = {
  theme: 0,
  radius: 'soft',
  pages: {
    home: [
      { id: 'h1', type: 'announce', text: { title: L('Pay on delivery in all 69 wilayas', 'Paiement à la livraison dans les 69 wilayas', 'الدفع عند الاستلام في 69 ولاية') } },
      {
        id: 'h2',
        type: 'hero',
        product: 'p1',
        text: {
          kicker: L('New collection', 'Nouvelle collection', 'تشكيلة جديدة'),
          title: L('Dresses embroidered by hand, made to last', 'Des robes brodées main, faites pour durer', 'فساتين مطرّزة يدويًا تدوم طويلًا'),
          button: L('Shop the collection', 'Voir la collection', 'تسوّقي التشكيلة'),
        },
      },
      { id: 'h3', type: 'products', text: { title: L('Best sellers', 'Meilleures ventes', 'الأكثر مبيعًا') } },
      { id: 'h4', type: 'trust', text: {} },
      {
        id: 'h5',
        type: 'banner',
        product: 'p3',
        text: {
          title: L('Silk scarves, 2 for 4,200 DZD', 'Foulards en soie, 2 pour 4 200 DA', 'وشاحان حريريان بـ 4200 دج'),
          button: L('See the offer', 'Voir l’offre', 'شاهدي العرض'),
        },
      },
      { id: 'h6', type: 'whatsapp', text: { title: L('Questions? We answer on WhatsApp', 'Une question ? On répond sur WhatsApp', 'لديكِ سؤال؟ نجيب على واتساب') } },
    ],
    product: [
      { id: 'q1', type: 'announce', text: { title: L('Pay on delivery in all 69 wilayas', 'Paiement à la livraison dans les 69 wilayas', 'الدفع عند الاستلام في 69 ولاية') } },
      { id: 'q2', type: 'buy', product: 'p2', text: { button: L('Order, pay on delivery', 'Commander, payer à la livraison', 'اطلب وادفع عند الاستلام') } },
      { id: 'q3', type: 'details', product: 'p2', text: {} },
      { id: 'q4', type: 'reviews', text: { title: L('What customers say', 'Ce que disent les clientes', 'آراء الزبونات') } },
      { id: 'q5', type: 'related', text: { title: L('You may also like', 'Vous aimerez aussi', 'قد يعجبك أيضًا') } },
    ],
  },
};

/** Sections the merchant can add from the library, with their starting text. */
export const LIBRARY: ReadonlyArray<Omit<Section, 'id'>> = [
  { type: 'banner', product: 'p2', text: { title: L('The caftan for your big day', 'Le caftan de votre grand jour', 'قفطان يومك الكبير'), button: L('Discover', 'Découvrir', 'اكتشفي') } },
  { type: 'products', text: { title: L('New in', 'Nouveautés', 'وصل حديثًا') } },
  { type: 'reviews', text: { title: L('What customers say', 'Ce que disent les clientes', 'آراء الزبونات') } },
  { type: 'faq', text: { title: L('Questions', 'Questions', 'أسئلة شائعة') } },
  { type: 'trust', text: {} },
  { type: 'whatsapp', text: { title: L('Questions? We answer on WhatsApp', 'Une question ? On répond sur WhatsApp', 'لديكِ سؤال؟ نجيب على واتساب') } },
];

// ---------- stores and pages MARSA writes ----------

const COD_BAR = L('Pay on delivery in all 69 wilayas', 'Paiement à la livraison dans les 69 wilayas', 'الدفع عند الاستلام في 69 ولاية');
const ORDER_BTN = L('Order, pay on delivery', 'Commander, payer à la livraison', 'اطلب وادفع عند الاستلام');
const ASK_WA = L('Questions? We answer on WhatsApp', 'Une question ? On répond sur WhatsApp', 'لديك سؤال؟ نجيب على واتساب');

const productPage = (bar: ByLang): Section[] => [
  { id: 'q1', type: 'announce', text: { title: bar } },
  { id: 'q2', type: 'buy', text: { button: ORDER_BTN } },
  { id: 'q3', type: 'details', text: {} },
  { id: 'q5', type: 'related', text: { title: L('You may also like', 'Vous aimerez aussi', 'قد يعجبك أيضًا') } },
];

/** A store nobody has worked on yet. {store} becomes its name. */
export const BLANK_SITE: Site = {
  theme: 0,
  radius: 'soft',
  pages: {
    home: [
      { id: 'h1', type: 'announce', text: { title: COD_BAR } },
      { id: 'h2', type: 'hero', text: { title: L('Welcome to {store}', 'Bienvenue chez {store}', 'مرحبًا بكم في {store}'), button: L('Shop now', 'Découvrir', 'تسوّق الآن') } },
      { id: 'h3', type: 'products', text: { title: L('Our products', 'Nos produits', 'منتجاتنا') } },
      { id: 'h4', type: 'trust', text: {} },
      { id: 'h6', type: 'whatsapp', text: { title: ASK_WA } },
    ],
    product: productPage(COD_BAR),
  },
};

const TRADE_CATEGORY: readonly (readonly ProductCategory[])[] = [
  ['dresses', 'accessories', 'shoes', 'bags'],
  ['beauty', 'beauty', 'beauty', 'beauty'],
  ['phone', 'phone', 'phone', 'phone'],
  ['home', 'home', 'home', 'home'],
];
/** The look that suits each trade, as an index into STORE_LOOKS. */
const TRADE_LOOK = [0, 1, 0, 2] as const;

/** The 4 example products of a trade. */
export const tradeProducts = (trade: number): AddedProduct[] =>
  STORE_TRADES[trade]!.products.map((p, i) => ({
    id: `t${trade}-${i}`,
    name: p.name,
    price: p.price,
    stock: 10,
    fromPhoto: false,
    image: p.image,
    position: p.position,
    category: TRADE_CATEGORY[trade]![i],
  }));

/** Writes a whole store from what the merchant sells and, if they said it, where they ship from. */
export function buildSite(trade: number, wilaya?: number): Site {
  const t = STORE_TRADES[trade]!;
  const w = wilaya ? WILAYAS[wilaya - 1] : undefined;
  const bar = w
    ? L(`Shipped from ${w.fr} to all 69 wilayas, pay on delivery`, `Expédié de ${w.fr} vers les 69 wilayas, paiement à la livraison`, `شحن من ${w.ar} إلى 69 ولاية والدفع عند الاستلام`)
    : COD_BAR;
  const [first] = t.products;
  return {
    theme: TRADE_LOOK[trade] ?? 0,
    radius: 'soft',
    pages: {
      home: [
        { id: 'h1', type: 'announce', text: { title: bar } },
        { id: 'h2', type: 'hero', image: t.hero, position: t.heroPosition, text: { kicker: t.kicker, title: t.title, button: L('Shop now', 'Découvrir', 'تسوّق الآن') } },
        { id: 'h3', type: 'products', text: { title: L('Our products', 'Nos produits', 'منتجاتنا') } },
        { id: 'h4', type: 'trust', text: {} },
        { id: 'h5', type: 'banner', product: `t${trade}-0`, text: { title: first!.name, button: L('See it', 'Voir', 'شاهده') } },
        { id: 'h7', type: 'faq', text: { title: L('Questions', 'Questions', 'أسئلة شائعة') } },
        { id: 'h6', type: 'whatsapp', text: { title: ASK_WA } },
      ],
      product: productPage(bar),
    },
  };
}

/** A one-product landing page: headline, order form, reasons to buy, questions. */
export function landingSections(page: Pick<LandingPage, 'product'> & { title: ByLang | null }, p: Product): Section[] {
  const title =
    page.title ??
    (p.id === 'p5'
      ? L('The leather tote that goes everywhere with you', 'Le cabas en cuir qui vous suit partout', 'حقيبة الكتف الجلدية التي ترافقك أينما ذهبت')
      : L(`${p.name.en}, delivered to your door`, `${p.name.fr}, livré chez vous`, `${p.name.ar} تصلك إلى باب بيتك`));
  return [
    { id: 'l1', type: 'announce', text: { title: COD_BAR } },
    { id: 'l2', type: 'hero', product: p.id, text: { title, button: L('Order now', 'Commander', 'اطلب الآن') } },
    {
      id: 'l3',
      type: 'reasons',
      text: {
        r1: L('You pay the courier when it arrives, not before', 'Vous payez le livreur à l’arrivée, pas avant', 'تدفع لعامل التوصيل عند الوصول لا قبله'),
        r2: L('Delivered at home or to a stop desk', 'Livré à domicile ou en point relais', 'توصيل إلى المنزل أو إلى المكتب'),
        r3: L('Exchange within 7 days', 'Échange sous 7 jours', 'تبديل خلال 7 أيام'),
      },
    },
    { id: 'l4', type: 'buy', product: p.id, text: { button: ORDER_BTN } },
    { id: 'l5', type: 'details', product: p.id, text: {} },
    { id: 'l6', type: 'faq', text: { title: L('Questions', 'Questions', 'أسئلة شائعة') } },
  ];
}

/** The FAQ answers the demo writes. */
export const FAQ: ReadonlyArray<{ q: ByLang; a: ByLang }> = [
  {
    q: L('How long does delivery take?', 'Combien de temps pour la livraison ?', 'كم تستغرق مدة التوصيل؟'),
    a: L('2 to 4 days in the north, up to 7 days in the south.', '2 à 4 jours au nord, jusqu’à 7 jours au sud.', 'من يومين إلى 4 أيام في الشمال، وحتى 7 أيام في الجنوب.'),
  },
  {
    q: L('Do I pay before delivery?', 'Je paie avant la livraison ?', 'هل أدفع قبل التوصيل؟'),
    a: L('No. You pay the courier in cash when the parcel arrives.', 'Non. Vous payez le livreur en espèces à l’arrivée du colis.', 'لا. تدفع نقدًا لعامل التوصيل عند وصول الطرد.'),
  },
  {
    q: L('Can I exchange it?', 'Puis-je l’échanger ?', 'هل يمكنني تبديل المنتج؟'),
    a: L('Yes, within 7 days. Message us on WhatsApp.', 'Oui, sous 7 jours. Écrivez-nous sur WhatsApp.', 'نعم، خلال 7 أيام. راسلنا على واتساب.'),
  },
];

export const REVIEWS: ReadonlyArray<{ name: string; wilaya: ByLang; text: ByLang }> = [
  { name: 'Amel B.', wilaya: L('Oran', 'Oran', 'وهران'), text: L('The embroidery is even nicer than in the photos.', 'Les broderies sont encore plus belles qu’en photo.', 'التطريز أجمل من الصور.') },
  { name: 'Sara K.', wilaya: L('Sétif', 'Sétif', 'سطيف'), text: L('Arrived in 3 days, the size was right.', 'Arrivé en 3 jours, la taille était parfaite.', 'وصل خلال 3 أيام والمقاس مضبوط.') },
  { name: 'Lydia M.', wilaya: L('Tizi Ouzou', 'Tizi Ouzou', 'تيزي وزو'), text: L('They called to confirm and were very kind.', 'On m’a appelée pour confirmer, très gentils.', 'اتصلوا للتأكيد وكانوا لطفاء جدًا.') },
];

export type EditIntent = 'hero' | 'heroAny' | 'headline' | 'faq' | 'warm' | 'reviews' | 'none';

/** What the assistant does in the builder demo, from the merchant's words in any of the 3 languages. */
export function detectEdit(text: string): EditIntent {
  const t = text.toLowerCase();
  if (/caftan|qaftan|قفطان|قفاطين|hero|bannière|banner|الواجهة/.test(t)) return 'hero';
  if (/faq|question|livraison|delivery|أسئلة|التوصيل/.test(t)) return 'faq';
  if (/warm|chaud|colou?r|couleur|ألوان|دافئ|theme|thème/.test(t)) return 'warm';
  if (/review|avis|témoignage|آراء|تقييم/.test(t)) return 'reviews';
  return 'none';
}

/** The new words in "Change the headline to …", or null when the message is not about the headline. */
export function headlineIn(text: string): string | null {
  const m = text.match(/(?:\b(?:headline|title|titre|accroche)\b|العنوان).*?(?:\s(?:to|en|par|to say|إلى|الى|بـ)\s|:)\s*(.+)$/iu);
  const words = m?.[1]?.trim().replace(/^["“”«»'\s]+|["“”«»'\s]+$/g, '');
  return words ? words.slice(0, 90) : null;
}

let n = 0;
export const newSectionId = () => `s${Date.now().toString(36)}${(n++).toString(36)}`;

/** Applies a scripted edit. Returns the new site and the ids of the sections it touched. */
export function applyEdit(site: Site, page: PageId, list: Section[], intent: EditIntent, product?: Product): { site: Site; touched: string[] } | null {
  const put = (next: Section[]): Site => ({ ...site, pages: { ...site.pages, [page]: next } });
  if (intent === 'warm') return { site: { ...site, theme: 1 }, touched: [] };
  if (intent === 'hero' || intent === 'heroAny') {
    const hero = list.find((s) => s.type === 'hero');
    if (!hero || (intent === 'heroAny' && !product)) return null;
    const next: Section =
      intent === 'hero'
        ? {
            ...hero,
            hidden: false,
            product: 'p2',
            image: undefined,
            text: {
              kicker: L('Just in: the caftan collection', 'Nouveau : la collection caftans', 'وصلت: تشكيلة القفاطين'),
              title: L('Caftans for your big day, embroidered by hand', 'Des caftans brodés main pour votre grand jour', 'قفاطين مطرّزة يدويًا ليومك الكبير'),
              button: L('See the caftans', 'Voir les caftans', 'شاهدي القفاطين'),
            },
          }
        : {
            ...hero,
            hidden: false,
            product: product!.id,
            image: undefined,
            text: {
              kicker: L('In the spotlight', 'À la une', 'تحت الضوء'),
              title: L(`${product!.name.en}, delivered to your door`, `${product!.name.fr}, livré chez vous`, `${product!.name.ar} تصلك إلى باب بيتك`),
              button: L('Order now', 'Commander', 'اطلب الآن'),
            },
          };
    return { site: put(list.map((s) => (s.id === hero.id ? next : s))), touched: [hero.id] };
  }
  const type = intent === 'faq' ? 'faq' : intent === 'reviews' ? 'reviews' : null;
  if (!type) return null;
  const existing = list.find((s) => s.type === type);
  if (existing) return { site: put(list.map((s) => (s.id === existing.id ? { ...s, hidden: false } : s))), touched: [existing.id] };
  const add: Section = { ...LIBRARY.find((l) => l.type === type)!, id: newSectionId() };
  const wa = list.findIndex((s) => s.type === 'whatsapp');
  const at = wa > 0 ? wa : list.length;
  return { site: put([...list.slice(0, at), add, ...list.slice(at)]), touched: [add.id] };
}
