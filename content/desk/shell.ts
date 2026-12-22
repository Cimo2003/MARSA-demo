// Copy for the dashboard frame: menu, top bar, ask bar, usage and notifications.
import type { Dictionary } from '@/lib/i18n';

export const shellCopy = {
  // menu
  home: ['Home', 'Accueil', 'الرئيسية'],
  store: ['Store', 'Boutique', 'المتجر'],
  products: ['Products', 'Produits', 'المنتجات'],
  orders: ['Orders', 'Commandes', 'الطلبات'],
  customers: ['Customers', 'Clients', 'الزبائن'],
  delivery: ['Delivery', 'Livraison', 'التوصيل'],
  marketing: ['Marketing', 'Marketing', 'التسويق'],
  analytics: ['Analytics', 'Statistiques', 'الإحصائيات'],
  assistant: ['Assistant', 'Assistant', 'المساعد'],
  settings: ['Settings', 'Réglages', 'الإعدادات'],
  billing: ['Plan and billing', 'Formule et paiement', 'الباقة والدفع'],
  more: ['More', 'Plus', 'المزيد'],
  menu: ['Menu', 'Menu', 'القائمة'],
  mainMenu: ['Main menu', 'Menu principal', 'القائمة الرئيسية'],
  close: ['Close', 'Fermer', 'إغلاق'],

  // store switcher
  switchStore: ['Switch store', 'Changer de boutique', 'تبديل المتجر'],
  yourStores: ['Your stores', 'Vos boutiques', 'متاجرك'],
  addStore: ['Add a store', 'Ajouter une boutique', 'إضافة متجر'],
  allStores: ['All my stores', 'Toutes mes boutiques', 'كل متاجري'],
  viewStore: ['View store', 'Voir la boutique', 'عرض المتجر'],

  // ask bar
  askPh: ['Search or ask MARSA', 'Chercher ou demander à MARSA', 'ابحث أو اسأل مرسى'],
  askLong: [
    'Search orders, products, customers, or ask MARSA to do something',
    'Cherchez une commande, un produit, un client, ou demandez à MARSA',
    'ابحث عن طلب أو منتج أو زبون، أو اطلب من مرسى القيام بشيء',
  ],
  askRow: ['Ask MARSA', 'Demander à MARSA', 'اسأل مرسى'],
  goTo: ['Go to', 'Aller à', 'انتقل إلى'],
  found: ['Found', 'Résultats', 'النتائج'],
  noMatch: ['Nothing matches. Press Enter to ask MARSA.', 'Aucun résultat. Appuyez sur Entrée pour demander à MARSA.', 'لا نتائج. اضغط Enter لتسأل مرسى.'],
  tryAsk: ['Try asking', 'Essayez', 'جرّب أن تسأل'],
  kbdHint: ['to move, Enter to open, Esc to close', 'pour naviguer, Entrée pour ouvrir, Échap pour fermer', 'للتنقل، Enter للفتح، Esc للإغلاق'],

  // usage
  usage: ['This month', 'Ce mois-ci', 'هذا الشهر'],
  usageAria: ['Plan usage this month', 'Consommation du mois', 'استهلاك الباقة هذا الشهر'],
  uOrders: ['Orders', 'Commandes', 'الطلبات'],
  uAssistant: ['Assistant requests', 'Demandes à l’assistant', 'طلبات المساعد'],
  uImages: ['AI images', 'Images IA', 'صور الذكاء الاصطناعي'],
  uWhatsapp: ['WhatsApp confirmations', 'Confirmations WhatsApp', 'تأكيدات واتساب'],
  uPages: ['Landing pages', 'Pages de vente', 'صفحات البيع'],
  of: ['of', 'sur', 'من'],
  unlimited: ['unlimited', 'illimité', 'غير محدود'],
  nearCap: ['Almost used up', 'Presque épuisé', 'قارب على النفاد'],
  buyPack: ['Add 500 for 750 DZD', 'Ajouter 500 pour 750 DA', 'أضف 500 مقابل 750 دج'],
  seePlans: ['See plans', 'Voir les formules', 'عرض الباقات'],
  resets: ['Resets on the 1st', 'Remise à zéro le 1er', 'يتجدد في أول الشهر'],

  // notifications
  notifications: ['Notifications', 'Notifications', 'الإشعارات'],
  noNotif: ['Nothing new', 'Rien de nouveau', 'لا جديد'],
  markRead: ['Mark all as read', 'Tout marquer comme lu', 'تعليم الكل كمقروء'],
  n1: ['Asma Ziani confirmed her order on WhatsApp', 'Asma Ziani a confirmé sa commande sur WhatsApp', 'أكّدت أسماء زياني طلبها على واتساب'],
  n2: ['New order from Bab Ezzouar, 2,200 DZD', 'Nouvelle commande de Bab Ezzouar, 2 200 DA', 'طلب جديد من باب الزوار، 2200 دج'],
  n3: ['Caftan: 3 left in stock', 'Caftan : plus que 3 en stock', 'القفطان: بقيت 3 قطع فقط'],
  n4: ['WhatsApp confirmations at 86% of your plan', 'Confirmations WhatsApp à 86 % de la formule', 'تأكيدات واتساب عند 86% من الباقة'],
  n5: ['Yalidine payout of 98,400 DZD is on its way', 'Versement Yalidine de 98 400 DA en route', 'دفعة ياليدين بقيمة 98400 دج في الطريق'],
  t1: ['2 min', '2 min', 'منذ دقيقتين'],
  t2: ['14 min', '14 min', 'منذ 14 دقيقة'],
  t3: ['1 h', '1 h', 'منذ ساعة'],
  t4: ['3 h', '3 h', 'منذ 3 ساعات'],
  t5: ['Yesterday', 'Hier', 'أمس'],

  // assistant panel
  panelTitle: ['MARSA assistant', 'Assistant MARSA', 'مساعد مرسى'],
  openAssistant: ['Open the assistant', 'Ouvrir l’assistant', 'فتح المساعد'],
  closeAssistant: ['Close the assistant', 'Fermer l’assistant', 'إغلاق المساعد'],
  onScreen: ['Looking at', 'Sur', 'على'],
  selected: ['{n} selected', '{n} sélectionnées', '{n} محددة'],
  writePh: ['Ask or tell MARSA what to do', 'Demandez à MARSA ce qu’il faut faire', 'اطلب من مرسى ما تريد'],
  send: ['Send', 'Envoyer', 'إرسال'],
  voice: ['Speak', 'Parler', 'تحدّث'],
  turnsLeft: ['{n} requests left this month', '{n} demandes restantes ce mois-ci', 'بقي {n} طلبًا هذا الشهر'],
  newChat: ['New chat', 'Nouvelle conversation', 'محادثة جديدة'],
  thinking: ['Working on it', 'Je m’en occupe', 'أعمل على ذلك'],

  // common words
  today: ['Today', 'Aujourd’hui', 'اليوم'],
  yesterday: ['Yesterday', 'Hier', 'أمس'],
  daysAgo: ['{n} days ago', 'Il y a {n} jours', 'منذ {n} أيام'],
  justNow: ['Just now', 'À l’instant', 'الآن'],
  minAgo: ['{n} min ago', 'Il y a {n} min', 'منذ {n} د'],
  hAgo: ['{n} h ago', 'Il y a {n} h', 'منذ {n} س'],
  you: ['You', 'Vous', 'أنت'],
  customer: ['Customer', 'Client', 'الزبون'],
  marsa: ['MARSA', 'MARSA', 'مرسى'],
  save: ['Save', 'Enregistrer', 'حفظ'],
  cancel: ['Cancel', 'Annuler', 'إلغاء'],
  edit: ['Edit', 'Modifier', 'تعديل'],
  back: ['Back', 'Retour', 'رجوع'],
  search: ['Search', 'Chercher', 'بحث'],
  all: ['All', 'Toutes', 'الكل'],
  export: ['Export', 'Exporter', 'تصدير'],
  copied: ['Copied', 'Copié', 'تم النسخ'],
  copyLink: ['Copy link', 'Copier le lien', 'نسخ الرابط'],
  sample: ['Sample data', 'Données d’exemple', 'بيانات تجريبية'],
} as const satisfies Dictionary;

/** Approval cards, shared by the panel, the Assistant page and Home. */
export const approvalCopy = {
  waiting: ['Waiting for you', 'En attente', 'بانتظارك'],
  approve: ['Approve', 'Approuver', 'موافقة'],
  reject: ['Reject', 'Refuser', 'رفض'],
  undo: ['Undo', 'Annuler', 'تراجع'],
  done: ['Done', 'Fait', 'تم'],
  rejected: ['Rejected. Nothing changed.', 'Refusé. Rien n’a changé.', 'مرفوض. لم يتغير شيء.'],
  undone: ['Undone. Back as it was.', 'Annulé. Tout est revenu comme avant.', 'تم التراجع. عاد كل شيء كما كان.'],
  noCost: ['Uses none of your plan', 'Ne consomme rien de la formule', 'لا يستهلك شيئًا من باقتك'],
  costPage: ['Uses 1 landing page ({n} left)', 'Utilise 1 page de vente (reste {n})', 'يستخدم صفحة بيع واحدة (بقي {n})'],
  costWa: ['Uses 1 WhatsApp message ({n} left)', 'Utilise 1 message WhatsApp (reste {n})', 'يستخدم رسالة واتساب واحدة (بقي {n})'],

  shipT: ['Send {n} parcels to {co}', 'Envoyer {n} colis à {co}', 'إرسال {n} طرود إلى {co}'],
  shipP: [
    'Confirmed and packed. {co} picks them up tomorrow morning and each customer gets the tracking number on WhatsApp.',
    'Confirmés et emballés. {co} les récupère demain matin et chaque client reçoit son numéro de suivi sur WhatsApp.',
    'مؤكدة ومغلّفة. تستلمها {co} صباح الغد ويصل رقم التتبع لكل زبون على واتساب.',
  ],
  shipDone: ['{n} parcels sent to {co}', '{n} colis envoyés à {co}', 'أُرسلت {n} طرود إلى {co}'],

  pageT: ['Landing page for “{p}”', 'Page de vente pour « {p} »', 'صفحة بيع لـ «{p}»'],
  pageP: [
    'Headline, photos, 3 reasons to buy, delivery to 69 wilayas and the order form with quantity offers. Written in English, Arabic and French.',
    'Titre, photos, 3 raisons d’acheter, livraison dans les 69 wilayas et formulaire de commande avec offres par quantité. En anglais, arabe et français.',
    'عنوان وصور و3 أسباب للشراء والتوصيل إلى 69 ولاية واستمارة الطلب مع عروض الكمية. بالعربية والفرنسية والإنجليزية.',
  ],
  pageDone: ['Landing page is live', 'La page de vente est en ligne', 'صفحة البيع منشورة'],
  pageHead: ['The leather tote that goes everywhere with you', 'Le cabas en cuir qui vous suit partout', 'حقيبة الكتف الجلدية التي ترافقك أينما ذهبت'],

  couponT: ['Coupon KARAKOU15: 15% off the velvet karakou', 'Code KARAKOU15 : 15 % sur le karakou en velours', 'كوبون KARAKOU15: خصم 15% على الكاراكو المخملي'],
  couponP: [
    'It sold 1 in two weeks while 5 are in stock. Valid 10 days, for the 46 customers who viewed it.',
    'Vendu 1 fois en deux semaines alors que 5 sont en stock. Valable 10 jours, pour les 46 clientes qui l’ont consulté.',
    'بيعت قطعة واحدة في أسبوعين وفي المخزون 5. صالح 10 أيام لـ 46 زبونة شاهدنه.',
  ],
  couponDone: ['Coupon KARAKOU15 is active', 'Le code KARAKOU15 est actif', 'الكوبون KARAKOU15 مفعّل'],

  couponNewT: ['Coupon {x}: {n}% off the whole store', 'Code {x} : {n} % sur toute la boutique', 'كوبون {x}: خصم {n}% على كل المتجر'],
  couponNewP: ['Customers type it when they order. You can stop it in Marketing.', 'Les clients le saisissent à la commande. Vous pouvez l’arrêter dans Marketing.', 'يكتبه الزبائن عند الطلب. يمكنك إيقافه من التسويق.'],
  couponNewDone: ['Coupon {x} is active', 'Le code {x} est actif', 'الكوبون {x} مفعّل'],

  priceT: ['New price for “{p}”', 'Nouveau prix pour « {p} »', 'سعر جديد لـ «{p}»'],
  priceP: ['{m} profit on each sale.', '{m} de bénéfice par vente.', 'ربح {m} في كل عملية بيع.'],
  priceLoss: ['Below what it costs you: {m} lost on each sale.', 'Sous votre coût d’achat : {m} de perte par vente.', 'أقل من تكلفتك: خسارة {m} في كل عملية بيع.'],
  priceDone: ['The new price is in your store', 'Le nouveau prix est dans la boutique', 'السعر الجديد في متجرك'],

  storeT: ['Your store: {t}', 'Votre boutique : {t}', 'متجرك: {t}'],
  storeDone: ['Ready to check and publish', 'Prête à vérifier et publier', 'جاهز للمراجعة والنشر'],
  storeOpen: ['Open it in the builder', 'Ouvrir dans l’éditeur', 'فتحه في المحرّر'],
  pageOpen: ['Edit the page', 'Modifier la page', 'تعديل الصفحة'],

  replyT: ['Reply to {name} on WhatsApp', 'Répondre à {name} sur WhatsApp', 'الرد على {name} في واتساب'],
  replyMsg: [
    'Hello! We noticed you already placed an order this week. Is this a second order, or should we keep only one? Thank you, Atelier Lina',
    'Bonjour ! Vous avez déjà passé une commande cette semaine. S’agit-il d’une deuxième commande, ou faut-il n’en garder qu’une ? Merci, Atelier Lina',
    'مرحبًا! لاحظنا أن لديك طلبًا آخر هذا الأسبوع. هل هذا طلب ثانٍ أم نحتفظ بطلب واحد فقط؟ شكرًا، أتولييه لينا',
  ],
  replyDone: ['Message sent on WhatsApp', 'Message envoyé sur WhatsApp', 'أُرسلت الرسالة على واتساب'],
} as const satisfies Dictionary;
