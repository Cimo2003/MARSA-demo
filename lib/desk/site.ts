// The storefront the merchant edits in the store builder: a theme and, per page, an
// ordered list of sections. Kept in the dashboard demo state; "Publish" makes it live.
import type { ByLang } from '@/lib/i18n';

export type PageId = 'home' | 'product';
export type SectionType =
  | 'announce'
  | 'hero'
  | 'products'
  | 'trust'
  | 'banner'
  | 'faq'
  | 'reviews'
  | 'whatsapp'
  | 'buy'
  | 'details'
  | 'related';

export interface Section {
  id: string;
  type: SectionType;
  hidden?: boolean;
  /** Texts per language, plus a product id for sections that show one. */
  text: Partial<Record<'kicker' | 'title' | 'body' | 'button', ByLang>>;
  product?: string;
}

export interface Site {
  theme: number;
  radius: 'sharp' | 'soft' | 'round';
  pages: Record<PageId, Section[]>;
}

const L = (en: string, fr: string, ar: string): ByLang => ({ en, fr, ar });

export const DEFAULT_SITE: Site = {
  theme: 0,
  radius: 'soft',
  pages: {
    home: [
      { id: 'h1', type: 'announce', text: { title: L('Pay on delivery in all 58 wilayas', 'Paiement à la livraison dans les 58 wilayas', 'الدفع عند الاستلام في 58 ولاية') } },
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
      { id: 'q1', type: 'announce', text: { title: L('Pay on delivery in all 58 wilayas', 'Paiement à la livraison dans les 58 wilayas', 'الدفع عند الاستلام في 58 ولاية') } },
      { id: 'q2', type: 'buy', product: 'p2', text: { button: L('Order, pay on delivery', 'Commander, payer à la livraison', 'اطلبي وادفعي عند الاستلام') } },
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

/** The FAQ answers the demo writes. */
export const FAQ: ReadonlyArray<{ q: ByLang; a: ByLang }> = [
  {
    q: L('How long does delivery take?', 'Combien de temps pour la livraison ?', 'كم تستغرق مدة التوصيل؟'),
    a: L('2 to 4 days in the north, up to 7 days in the south.', '2 à 4 jours au nord, jusqu’à 7 jours au sud.', 'من يومين إلى 4 أيام في الشمال، وحتى 7 أيام في الجنوب.'),
  },
  {
    q: L('Do I pay before delivery?', 'Je paie avant la livraison ?', 'هل أدفع قبل التوصيل؟'),
    a: L('No. You pay the courier in cash when the parcel arrives.', 'Non. Vous payez le livreur en espèces à l’arrivée du colis.', 'لا. تدفعين نقدًا لعامل التوصيل عند وصول الطرد.'),
  },
  {
    q: L('Can I exchange a size?', 'Puis-je échanger une taille ?', 'هل يمكنني تبديل المقاس؟'),
    a: L('Yes, within 7 days. Message us on WhatsApp.', 'Oui, sous 7 jours. Écrivez-nous sur WhatsApp.', 'نعم، خلال 7 أيام. راسلينا على واتساب.'),
  },
];

export const REVIEWS: ReadonlyArray<{ name: string; wilaya: ByLang; text: ByLang }> = [
  { name: 'Amel B.', wilaya: L('Oran', 'Oran', 'وهران'), text: L('The embroidery is even nicer than in the photos.', 'Les broderies sont encore plus belles qu’en photo.', 'التطريز أجمل من الصور.') },
  { name: 'Sara K.', wilaya: L('Sétif', 'Sétif', 'سطيف'), text: L('Arrived in 3 days, the size was right.', 'Arrivé en 3 jours, la taille était parfaite.', 'وصل خلال 3 أيام والمقاس مضبوط.') },
  { name: 'Lydia M.', wilaya: L('Tizi Ouzou', 'Tizi Ouzou', 'تيزي وزو'), text: L('They called to confirm and were very kind.', 'On m’a appelée pour confirmer, très gentils.', 'اتصلوا للتأكيد وكانوا لطفاء جدًا.') },
];

export type EditIntent = 'hero' | 'faq' | 'warm' | 'reviews' | 'none';

/** What the assistant does in the builder demo, from the merchant's words in any of the 3 languages. */
export function detectEdit(text: string): EditIntent {
  const t = text.toLowerCase();
  if (/caftan|qaftan|قفطان|hero|bannière|banner|الواجهة/.test(t)) return 'hero';
  if (/faq|question|livraison|delivery|أسئلة|التوصيل/.test(t)) return 'faq';
  if (/warm|chaud|colou?r|couleur|ألوان|دافئ|theme|thème/.test(t)) return 'warm';
  if (/review|avis|témoignage|آراء|تقييم/.test(t)) return 'reviews';
  return 'none';
}

let n = 0;
export const newSectionId = () => `s${Date.now().toString(36)}${(n++).toString(36)}`;

/** Applies a scripted edit. Returns the new site and the ids of the sections it touched. */
export function applyEdit(site: Site, page: PageId, intent: EditIntent): { site: Site; touched: string[] } | null {
  const list = site.pages[page];
  if (intent === 'warm') return { site: { ...site, theme: 1 }, touched: [] };
  if (page !== 'home') return null;
  if (intent === 'hero') {
    const hero = list.find((s) => s.type === 'hero');
    if (!hero) return null;
    const next: Section = {
      ...hero,
      hidden: false,
      product: 'p2',
      text: {
        kicker: L('Just in: the caftan collection', 'Nouveau : la collection caftans', 'وصلت: تشكيلة القفاطين'),
        title: L('Caftans for your big day, embroidered by hand', 'Des caftans brodés main pour votre grand jour', 'قفاطين مطرّزة يدويًا ليومك الكبير'),
        button: L('See the caftans', 'Voir les caftans', 'شاهدي القفاطين'),
      },
    };
    return { site: { ...site, pages: { ...site.pages, home: list.map((s) => (s.id === hero.id ? next : s)) } }, touched: [hero.id] };
  }
  const type = intent === 'faq' ? 'faq' : intent === 'reviews' ? 'reviews' : null;
  if (!type) return null;
  const existing = list.find((s) => s.type === type);
  if (existing) return { site: { ...site, pages: { ...site.pages, home: list.map((s) => (s.id === existing.id ? { ...s, hidden: false } : s)) } }, touched: [existing.id] };
  const add: Section = { ...LIBRARY.find((l) => l.type === type)!, id: newSectionId() };
  const at = Math.max(1, list.findIndex((s) => s.type === 'whatsapp'));
  const home = [...list.slice(0, at), add, ...list.slice(at)];
  return { site: { ...site, pages: { ...site.pages, home } }, touched: [add.id] };
}
