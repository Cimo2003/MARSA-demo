// The scripted conversation of the assistant demo on the landing page.
// A merchant (Atelier Lina) asks for photos, a landing page and a discount code.
import type { Tri } from '@/lib/i18n';

/** Copy of the scene. Each entry is [English, French, Arabic]. */
export const SCENE = {
  chatTitle: ['Caftan launch', 'Lancement du caftan', 'إطلاق القفطان'],
  placeholder: ['Ask the assistant anything', 'Demandez ce que vous voulez à l’assistant', 'اسأل المساعد أي شيء'],
  sceneAria: [
    'Example: the assistant makes product photos, builds a store page and creates a 15% discount code for Atelier Lina.',
    'Exemple : l’assistant crée des photos de produit, une page de vente et un code de réduction de 15 % pour Atelier Lina.',
    'مثال: ينشئ المساعد صور المنتج وصفحة بيع وكود خصم 15% لأتولييه لينا.',
  ],
  exampleLabel: ['Example conversation', 'Exemple de conversation', 'مثال على محادثة'],

  ask1: [
    'Make bright photos of my caftan for Instagram',
    'Crée des photos lumineuses de mon caftan pour Instagram',
    'اصنع صورًا مشرقة لقفطاني لإنستغرام',
  ],
  working1: ['Creating your photos…', 'Création de vos photos…', 'جارٍ إنشاء صورك…'],
  reply1: [
    'Here are 4 photos, already added to your product.',
    'Voici 4 photos, déjà ajoutées à votre produit.',
    'هذه 4 صور، أُضيفت إلى منتجك.',
  ],
  generated: ['Generated', 'Généré', 'مُنشأ'],

  ask2: ['Build a store page for it', 'Crée une page de vente pour ce produit', 'أنشئ له صفحة بيع'],
  working2: ['Building your page…', 'Création de votre page…', 'جارٍ إنشاء صفحتك…'],
  reply2: [
    'Your page is live. Share it anywhere.',
    'Votre page est en ligne. Partagez-la partout.',
    'صفحتك منشورة. شاركها في أي مكان.',
  ],
  live: ['Live', 'En ligne', 'منشورة'],

  ask3: [
    'Create a 15% code for the weekend sale',
    'Crée un code de 15 % pour les soldes du week-end',
    'أنشئ كود خصم 15% لتخفيضات نهاية الأسبوع',
  ],
  working3: ['Setting up your code…', 'Création de votre code…', 'جارٍ إعداد الكود…'],
  reply3: [
    'Your code is ready. Approve it and the sale price goes live.',
    'Votre code est prêt. Validez-le et le prix promo s’affiche.',
    'الكود جاهز. وافق عليه ليظهر سعر التخفيض.',
  ],
  codeOff: ['15% off everything', '15 % de réduction sur tout', 'خصم 15% على كل شيء'],
  codeEnds: ['Ends Sunday at midnight', 'Fin dimanche à minuit', 'ينتهي الأحد عند منتصف الليل'],
  waiting: ['Waiting for your OK', 'En attente de votre accord', 'بانتظار موافقتك'],
  approve: ['Approve', 'Valider', 'موافقة'],
  active: ['Active', 'Actif', 'مفعّل'],

  // The store page being built
  isNew: ['New', 'Nouveau', 'جديد'],
  headline: ['Embroidered by hand, made for you', 'Brodé à la main, fait pour vous', 'مطرّز يدويًا، صُنع لأجلك'],
  fName: ['Full name', 'Nom complet', 'الاسم الكامل'],
  fPhone: ['Phone', 'Téléphone', 'الهاتف'],
  fWilaya: ['Wilaya', 'Wilaya', 'الولاية'],
  orderNow: ['Order now', 'Commander', 'اطلب الآن'],
  payOnDelivery: ['Pay on delivery', 'Paiement à la livraison', 'الدفع عند الاستلام'],
  rating: ['4.9 · 312 reviews', '4,9 · 312 avis', '4.9 · 312 تقييمًا'],
  quote: [
    '“Beautiful work, and it arrived in two days.”',
    '« Un travail magnifique, reçu en deux jours. »',
    '«عمل جميل ووصلني خلال يومين.»',
  ],
  reviewer: ['Amel · Tizi Ouzou', 'Amel · Tizi Ouzou', 'أمل · تيزي وزو'],
  tagProduct: ['Product info', 'Infos produit', 'معلومات المنتج'],
  tagForm: ['Order form', 'Formulaire de commande', 'نموذج الطلب'],
  tagReviews: ['Reviews', 'Avis', 'التقييمات'],

  // Faint dashboard behind the stage
  bgOrder: ['Order confirmed', 'Commande confirmée', 'تم تأكيد الطلب'],
  bgOrders: ['12 new orders', '12 nouvelles commandes', '12 طلبًا جديدًا'],
} as const satisfies Record<string, Tri>;

export const SCENE_PRICE = 16500;
/** 15% off. */
export const SCENE_SALE_PRICE = 14025;
export const SCENE_CODE = 'LINA15';
export const SCENE_DOMAIN = 'atelierlina.dz';

/** The four "generated" photos, plus the plain product shot they start from. */
export const SCENE_PHOTOS = {
  product: { src: '/img/ecee71a3c3459961235a17572ea9a528.jpg', position: '50% 30%', zoom: false },
  generated: [
    { src: '/img/ecee71a3c3459961235a17572ea9a528.jpg', position: '50% 30%', zoom: false },
    { src: '/img/8eb762a789fb8dd931329ec8abc6a7f2.jpg', position: '50% 24%', zoom: false },
    { src: '/img/ecee71a3c3459961235a17572ea9a528.jpg', position: '50% 72%', zoom: true },
    { src: '/img/a033437c4ca378305784ee551ea4f613.jpg', position: '50% 50%', zoom: false },
  ],
} as const;

/** The steps of the scene, in order, and how long each one lasts in milliseconds. */
export const PHASES = [
  ['idle', 700],
  ['type1', 2400],
  ['sent1', 2000],
  ['photos', 2400],
  ['type2', 1700],
  ['sent2', 1100],
  ['blockProduct', 1300],
  ['blockForm', 1300],
  ['blockReviews', 1300],
  ['live', 1900],
  ['type3', 2300],
  ['sent3', 1800],
  ['codeWaiting', 2000],
  ['approved', 4500],
  ['clear', 800],
] as const;

export type Phase = (typeof PHASES)[number][0];
export const PHASE_NAMES = PHASES.map(([name]) => name) as readonly Phase[];
