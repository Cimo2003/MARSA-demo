// Sample stores for the landing page store builder: what you sell, and the look.
// Photos from Unsplash (credits listed per trade and shown under the preview).
import type { ByLang, Tri } from '@/lib/i18n';

export interface StoreLook {
  label: Tri;
  bg: string;
  ink: string;
  button: string;
  buttonInk: string;
  announce: string;
  announceInk: string;
  hero: string;
  accent: string;
  /** Background behind each of the 4 product photos. */
  tiles: readonly [string, string, string, string];
}

export interface StoreProduct {
  image: string;
  /** CSS object-position for the crop. */
  position: string;
  name: ByLang;
  /** Price in dinars. */
  price: number;
}

export interface StoreTrade {
  label: Tri;
  name: ByLang;
  domain: string;
  hero: string;
  heroPosition: string;
  kicker: ByLang;
  title: ByLang;
  heroAlt: ByLang;
  /** Photographers, as [first names..., last]. */
  credits: readonly [string, string];
  products: readonly StoreProduct[];
}

export const STORE_LOOKS: readonly StoreLook[] = [
  {
    label: ['Classic', 'Classique', 'كلاسيكي'],
    bg: '#FFFFFF',
    ink: '#0B1533',
    button: '#0B1533',
    buttonInk: '#FFFFFF',
    announce: '#0B1533',
    announceInk: '#FFFFFF',
    hero: '#EEF1FA',
    accent: '#2F5BFF',
    tiles: ['#F3EEE6', '#EEF1FA', '#F1F1EC', '#F4EEF0'],
  },
  {
    label: ['Sand', 'Sable', 'رملي'],
    bg: '#FBF7F1',
    ink: '#3B2A1E',
    button: '#8A5530',
    buttonInk: '#FFFFFF',
    announce: '#EFE3D3',
    announceInk: '#3B2A1E',
    hero: '#F1E6D7',
    accent: '#B5733F',
    tiles: ['#F3E9DC', '#EFE6DA', '#F5EEE4', '#EDE2D4'],
  },
  {
    label: ['Olive', 'Olive', 'زيتوني'],
    bg: '#F5F7F2',
    ink: '#1F2E24',
    button: '#2F4A3A',
    buttonInk: '#FFFFFF',
    announce: '#2F4A3A',
    announceInk: '#EAF0E6',
    hero: '#E4EBDF',
    accent: '#6B8F5B',
    tiles: ['#E8EEE3', '#EDF1E8', '#E3EADD', '#EEF2EA'],
  },
];

export const STORE_TRADES: readonly StoreTrade[] = [
  {
    label: ['Fashion', 'Mode', 'الأزياء'],
    name: { fr: 'Atelier Lina', ar: 'أتولييه لينا', en: 'Atelier Lina' },
    domain: 'atelierlina.dz',
    hero: '/img/8eb762a789fb8dd931329ec8abc6a7f2.jpg',
    heroPosition: '50% 24%',
    kicker: { fr: 'Collection d’hiver', ar: 'تشكيلة الشتاء', en: 'Winter collection' },
    title: {
      fr: 'Brodée à la main, livrée chez vous',
      ar: 'مطرّزة يدويًا وتصلك إلى بيتك',
      en: 'Hand-embroidered, delivered to your door',
    },
    heroAlt: {
      fr: 'Robe kabyle brodée de la collection d’hiver',
      ar: 'فستان قبائلي مطرّز من تشكيلة الشتاء',
      en: 'Embroidered Kabyle dress from the winter collection',
    },
    credits: ['Ali Aziz, Mezidi Zineb, Siora Photography, Irene Kredenets', 'Ugluk Potroshitel'],
    products: [
      {
        image: '/img/ecee71a3c3459961235a17572ea9a528.jpg',
        position: '50% 30%',
        name: { fr: 'Caftan brodé', ar: 'قفطان مطرّز', en: 'Embroidered caftan' },
        price: 16500,
      },
      {
        image: '/img/a033437c4ca378305784ee551ea4f613.jpg',
        position: '50% 50%',
        name: { fr: 'Foulard en soie', ar: 'وشاح حريري', en: 'Silk scarf' },
        price: 2400,
      },
      {
        image: '/img/8d3bb64fc5894253a10202cffd923b5c.jpg',
        position: '50% 60%',
        name: { fr: 'Sandales en cuir', ar: 'صندل جلدي', en: 'Leather sandals' },
        price: 3200,
      },
      {
        image: '/img/479268d3dea14f309c1d7afcd3d14107.jpg',
        position: '50% 45%',
        name: { fr: 'Cabas en cuir', ar: 'حقيبة كتف جلدية', en: 'Leather tote' },
        price: 5900,
      },
    ],
  },
  {
    label: ['Cosmetics', 'Cosmétiques', 'مستحضرات التجميل'],
    name: { fr: 'Nour Beauté', ar: 'نور بيوتي', en: 'Nour Beauté' },
    domain: 'nourbeaute.dz',
    hero: '/img/85968d6bbb0d3728469996c683e7722c.jpg',
    heroPosition: '50% 40%',
    kicker: { fr: 'Soins naturels', ar: 'عناية طبيعية', en: 'Natural care' },
    title: { fr: 'Des soins simples pour chaque jour', ar: 'عناية بسيطة لكل يوم', en: 'Simple care for every day' },
    heroAlt: {
      fr: 'Pots de soin et poudres sur fond orange',
      ar: 'مستحضرات عناية ومساحيق على خلفية برتقالية',
      en: 'Skincare jars and powders on an orange background',
    },
    credits: ['Mailchimp, Kadarius Seegars, Kelsey Curtis, Birgith Roosipuu', 'Qasim Malick'],
    products: [
      {
        image: '/img/f52fd781160683763fe0981ebbd94c1f.jpg',
        position: '50% 50%',
        name: { fr: 'Huile d’argan', ar: 'زيت الأركان', en: 'Argan oil' },
        price: 1800,
      },
      {
        image: '/img/effbb36efab297e3ae251a32b26d14fe.jpg',
        position: '50% 50%',
        name: { fr: 'Crème hydratante', ar: 'كريم مرطّب', en: 'Moisturising cream' },
        price: 2200,
      },
      {
        image: '/img/664a35848f04069280d9e29060511c71.jpg',
        position: '50% 50%',
        name: { fr: 'Eau de parfum', ar: 'عطر', en: 'Eau de parfum' },
        price: 4500,
      },
      {
        image: '/img/625315f2fee67eb10189a792539c5c51.jpg',
        position: '50% 40%',
        name: { fr: 'Rouge à lèvres', ar: 'أحمر شفاه', en: 'Lipstick' },
        price: 1200,
      },
    ],
  },
  {
    label: ['Phone accessories', 'Accessoires téléphone', 'إكسسوارات الهاتف'],
    name: { fr: 'Sami Mobile', ar: 'سامي موبايل', en: 'Sami Mobile' },
    domain: 'samimobile.dz',
    hero: '/img/09d2f053a3705b1a9aa43a15ea942f7f.jpg',
    heroPosition: '50% 45%',
    kicker: { fr: 'Nouveautés', ar: 'وصل حديثًا', en: 'Just in' },
    title: {
      fr: 'Coques, écouteurs et batteries pour votre téléphone',
      ar: 'أغطية وسماعات وبطاريات لهاتفك',
      en: 'Cases, earbuds and power banks for your phone',
    },
    heroAlt: { fr: 'Coques de téléphone colorées', ar: 'أغطية هواتف ملوّنة', en: 'Colourful phone cases' },
    credits: ['Grysell Alvarez, Cristina Ong, John M. Smit, gomi', 'Infino Photography'],
    products: [
      {
        image: '/img/840009469255dddd72114319e740fd27.jpg',
        position: '40% 50%',
        name: { fr: 'Coque magnétique', ar: 'غطاء مغناطيسي', en: 'Magnetic case' },
        price: 1500,
      },
      {
        image: '/img/2f60368e9c1c5c2e9726e36184068ed0.jpg',
        position: '50% 50%',
        name: { fr: 'Écouteurs sans fil', ar: 'سماعات لاسلكية', en: 'Wireless earbuds' },
        price: 4900,
      },
      {
        image: '/img/1bdb378ca338648122933839a92a9992.jpg',
        position: '50% 50%',
        name: { fr: 'Batterie externe 10 000 mAh', ar: 'بطارية خارجية 10000 mAh', en: 'Power bank, 10,000 mAh' },
        price: 3800,
      },
      {
        image: '/img/5c534e036501caa43a5e123a9ff31214.jpg',
        position: '50% 50%',
        name: { fr: 'Montre connectée', ar: 'ساعة ذكية', en: 'Smartwatch' },
        price: 7500,
      },
    ],
  },
  {
    label: ['Home', 'Maison', 'المنزل'],
    name: { fr: 'Dar Yasmine', ar: 'دار ياسمين', en: 'Dar Yasmine' },
    domain: 'daryasmine.dz',
    hero: '/img/83671e516f94bb229db0d9062b0b0834.jpg',
    heroPosition: '50% 55%',
    kicker: { fr: 'Fait main', ar: 'صنع يدوي', en: 'Handmade' },
    title: {
      fr: 'Des pièces faites main pour votre maison',
      ar: 'قطع مصنوعة يدويًا لبيتك',
      en: 'Handmade pieces for your home',
    },
    heroAlt: {
      fr: 'Tapis berbère posé sur une mobylette',
      ar: 'زربية أمازيغية على دراجة نارية',
      en: 'Berber rug draped over a moped',
    },
    credits: ['Lysann Weber, Karolina Kołodziejczak, Maja Vujic, Lucas de Moura', 'No Revisions'],
    products: [
      {
        image: '/img/ccbe3bb6fad0965fc0534e775961b0c4.jpg',
        position: '50% 50%',
        name: { fr: 'Assiettes en céramique', ar: 'صحون خزفية', en: 'Ceramic plates' },
        price: 3600,
      },
      {
        image: '/img/04d59d0ad297f312b0a6f54fc7b54187.jpg',
        position: '50% 60%',
        name: { fr: 'Théière émaillée', ar: 'إبريق شاي مطلي بالمينا', en: 'Enamel teapot' },
        price: 2800,
      },
      {
        image: '/img/153bec550d2b3fa83f520a8ada8fc7b2.jpg',
        position: '50% 50%',
        name: { fr: 'Coussin tricoté', ar: 'وسادة محبوكة', en: 'Knitted cushion' },
        price: 2200,
      },
      {
        image: '/img/bd9508e8443e120eec6a7615cd06a41f.jpg',
        position: '50% 50%',
        name: { fr: 'Bougie parfumée', ar: 'شمعة معطّرة', en: 'Scented candle' },
        price: 1600,
      },
    ],
  },
];

/** Text inside the store preview, in the store's own language. */
export const STORE_UI = {
  announce: {
    en: 'Pay on delivery anywhere in Algeria',
    fr: 'Paiement à la livraison partout en Algérie',
    ar: 'الدفع عند الاستلام في كل أنحاء الجزائر',
  },
  nav: [
    { en: 'Shop', fr: 'Boutique', ar: 'المتجر' },
    { en: 'New in', fr: 'Nouveautés', ar: 'الجديد' },
    { en: 'Contact', fr: 'Contact', ar: 'اتصل بنا' },
  ],
  shopNow: { en: 'Shop now', fr: 'Découvrir', ar: 'اكتشف التشكيلة' },
  bestSellers: { en: 'Best sellers', fr: 'Meilleures ventes', ar: 'الأكثر مبيعًا' },
  viewAll: { en: 'View all', fr: 'Tout voir', ar: 'عرض الكل' },
} satisfies Record<string, ByLang | ByLang[]>;
