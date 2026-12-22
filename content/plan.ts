// Plan and payment screen (step 2 of 2): copy in English, French and Arabic.
import type { Dictionary } from '@/lib/i18n';

export const planCopy = {
  stepOf: ['Step 2 of 2', 'Étape 2 sur 2', 'الخطوة 2 من 2'],
  stepName: ['Plan and payment', 'Formule et paiement', 'الباقة والدفع'],
  h1Plan: ['Pick a plan for Atelier Lina', 'Choisissez une formule pour Atelier Lina', 'اختر باقة لـ Atelier Lina'],
  ledePlan: [
    'Each store has its own plan. Pilot prices, paid from the first month. You can change plans later.',
    'Chaque boutique a sa propre formule. Prix du pilote, payés dès le premier mois. Vous pourrez changer de formule plus tard.',
    'لكل متجر باقته الخاصة. أسعار التجربة، تُدفع من الشهر الأول. يمكنك تغيير الباقة لاحقًا.',
  ],
  perStore: ['per store / month', 'par boutique / mois', 'لكل متجر / الشهر'],
  pl1d: ['For new merchants', 'Pour les nouveaux commerçants', 'للتجّار الجدد'],
  pl2d: ['For active small businesses', 'Pour les petites entreprises actives', 'للمشاريع الصغيرة النشطة'],
  pl3d: ['For growing merchants', 'Pour les commerçants en croissance', 'للتجّار في طور النمو'],
  waNote: [
    'When a store runs out of WhatsApp confirmations, add 500 more for 750 DZD with your next payment, or confirm by hand.',
    'Si une boutique n’a plus de confirmations WhatsApp, ajoutez-en 500 pour 750 DA avec votre prochain paiement, ou confirmez à la main.',
    'إذا نفدت تأكيدات واتساب لمتجر، أضف 500 تأكيد مقابل 750 دج مع دفعتك القادمة، أو أكّد الطلبات يدويًا.',
  ],
  limOrders: ['orders a month', 'commandes par mois', 'طلب في الشهر'],
  unlOrders: ['Unlimited orders', 'Commandes illimitées', 'طلبات غير محدودة'],
  limTeam: ['team members', 'membres d’équipe', 'أعضاء في الفريق'],
  limAi: ['assistant requests', 'demandes à l’assistant', 'طلب للمساعد'],
  limImg: ['AI images', 'images IA', 'صورة بالذكاء الاصطناعي'],
  limWa: ['WhatsApp confirmations', 'confirmations WhatsApp', 'تأكيد عبر واتساب'],
  toPay: ['Continue to payment', 'Passer au paiement', 'المتابعة إلى الدفع'],
  h1Pay: ['Pay for your first month', 'Payez votre premier mois', 'ادفع شهرك الأول'],
  ledePay: [
    'Send the transfer from your phone or the post office, then upload a screenshot of the receipt. Our team checks it and turns on your plan.',
    'Faites le virement depuis votre téléphone ou à la poste, puis envoyez une capture du reçu. Notre équipe le vérifie et active votre formule.',
    'أرسل التحويل من هاتفك أو من مكتب البريد، ثم ارفع صورة الوصل. يتحقق فريقنا منه ويفعّل باقتك.',
  ],
  howPay: ['How will you pay?', 'Comment allez-vous payer ?', 'كيف ستدفع؟'],
  pickMethod: ['Choose a payment method', 'Choisissez un moyen de paiement', 'اختر طريقة الدفع'],
  mBaridi: ['BaridiMob', 'BaridiMob', 'بريدي موب'],
  mCcp: ['CCP transfer', 'Virement CCP', 'تحويل CCP'],
  mBank: ['Bank transfer', 'Virement bancaire', 'تحويل بنكي'],
  sendTo: ['Send exactly', 'Envoyez exactement', 'أرسل بالضبط'],
  toAcc: ['to this account', 'sur ce compte', 'إلى هذا الحساب'],
  accName: ['Account name', 'Titulaire', 'اسم الحساب'],
  rip: ['RIP', 'RIP', 'RIP'],
  ccp: ['CCP number', 'Numéro CCP', 'رقم CCP'],
  key: ['Key', 'Clé', 'المفتاح'],
  rib: ['RIB', 'RIB', 'RIB'],
  bank: ['Bank', 'Banque', 'البنك'],
  ref: ['Reference to write', 'Référence à indiquer', 'المرجع الذي تكتبه'],
  refHint: [
    'Write it in the transfer note so we can match your payment.',
    'Indiquez-la dans le motif du virement pour que nous retrouvions votre paiement.',
    'اكتبه في خانة سبب التحويل حتى نتعرّف على دفعتك.',
  ],
  sample: [
    'Sample details. The real account goes here.',
    'Coordonnées d’exemple. Le vrai compte ira ici.',
    'بيانات تجريبية. يوضع الحساب الحقيقي هنا.',
  ],
  copy: ['Copy', 'Copier', 'نسخ'],
  copied: ['Copied', 'Copié', 'تم النسخ'],
  receipt: ['Receipt screenshot', 'Capture du reçu', 'صورة الوصل'],
  drop: ['Choose a photo or screenshot', 'Choisir une photo ou une capture', 'اختر صورة أو لقطة شاشة'],
  dropS: ['JPG, PNG or PDF, up to 5 MB', 'JPG, PNG ou PDF, 5 Mo maximum', 'JPG أو PNG أو PDF، حتى 5 ميغابايت'],
  change: ['Change', 'Changer', 'تغيير'],
  errFile: [
    'Add a screenshot of your receipt first.',
    'Ajoutez d’abord une capture de votre reçu.',
    'أضف صورة الوصل أولًا.',
  ],
  errBig: [
    'This file is over 5 MB. Try a screenshot instead.',
    'Ce fichier dépasse 5 Mo. Essayez plutôt une capture d’écran.',
    'هذا الملف أكبر من 5 ميغابايت. جرّب لقطة شاشة بدلًا منه.',
  ],
  noCash: ['We don’t take cash payments.', 'Nous n’acceptons pas les paiements en espèces.', 'لا نقبل الدفع نقدًا.'],
  sendReceipt: ['Send receipt', 'Envoyer le reçu', 'أرسل الوصل'],
  back: ['Change plan', 'Changer de formule', 'تغيير الباقة'],
  h1Done: ['Receipt sent', 'Reçu envoyé', 'تم إرسال الوصل'],
  doneP: [
    'Our team will check your transfer and confirm it. You’ll get a message when your plan is on. Meanwhile, you can look around your dashboard.',
    'Notre équipe va vérifier votre virement et le confirmer. Vous recevrez un message quand votre formule sera active. En attendant, vous pouvez découvrir votre tableau de bord.',
    'سيتحقق فريقنا من تحويلك ويؤكّده، وستصلك رسالة عند تفعيل باقتك. في الأثناء يمكنك التعرّف على لوحة التحكم.',
  ],
  stSent: ['Receipt sent', 'Reçu envoyé', 'أُرسل الوصل'],
  stCheck: ['Our team checks the transfer', 'Notre équipe vérifie le virement', 'يتحقق فريقنا من التحويل'],
  stOn: ['Plan turned on', 'Formule activée', 'تفعيل الباقة'],
  waiting: ['Waiting', 'En attente', 'قيد الانتظار'],
  done: ['Done', 'Fait', 'تم'],
  toDash: ['Go to my dashboard', 'Aller au tableau de bord', 'إلى لوحة التحكم'],
  wrongFile: ['Send another receipt', 'Envoyer un autre reçu', 'أرسل وصلًا آخر'],
  billH: ['Billing details', 'Informations de facturation', 'بيانات الفوترة'],
  billP: [
    'Your invoices show these details. You can change them later in settings.',
    'Vos factures portent ces informations. Vous pourrez les modifier plus tard dans les réglages.',
    'تظهر هذه البيانات على فواتيرك. يمكنك تغييرها لاحقًا من الإعدادات.',
  ],
  tPerson: ['Individual', 'Particulier', 'شخص'],
  tCompany: ['Company', 'Entreprise', 'شركة'],
  bName: ['Full name', 'Nom complet', 'الاسم الكامل'],
  bCo: ['Company name', 'Raison sociale', 'اسم الشركة'],
  bNif: ['NIF', 'NIF', 'رقم التعريف الجبائي (NIF)'],
  bRc: ['RC number', 'Numéro de RC', 'رقم السجل التجاري'],
  bWil: ['Wilaya', 'Wilaya', 'الولاية'],
  bWilPh: ['Alger', 'Alger', 'الجزائر'],
  bAddr: ['Address', 'Adresse', 'العنوان'],
  bAddrPh: ['Street, commune', 'Rue, commune', 'الشارع، البلدية'],
  bNifHint: ['As on your tax card.', 'Comme sur votre carte fiscale.', 'كما في بطاقتك الجبائية.'],
  bankCo: [
    'Bank transfers are for companies, so we switched billing to Company.',
    'Le virement bancaire est réservé aux entreprises : nous avons donc choisi Entreprise pour la facturation.',
    'التحويل البنكي مخصّص للشركات، لذلك حوّلنا الفوترة إلى شركة.',
  ],
  errBill: ['Fill in your billing details:', 'Complétez vos informations de facturation :', 'أكمل بيانات الفوترة:'],
  sumInv: ['Invoice to', 'Facturé à', 'الفاتورة باسم'],
  sumTitle: ['Summary', 'Récapitulatif', 'الملخص'],
  sumStore: ['Store', 'Boutique', 'المتجر'],
  sumPlan: ['Plan', 'Formule', 'الباقة'],
  sumPeriod: ['Period', 'Période', 'المدة'],
  oneMonth: ['1 month', '1 mois', 'شهر واحد'],
  sumTotal: ['To pay now', 'À payer maintenant', 'المبلغ المطلوب الآن'],
  renew: [
    'Each month after this, you pay the same way.',
    'Les mois suivants, vous payez de la même façon.',
    'في الأشهر التالية تدفع بالطريقة نفسها.',
  ],
  multi: [
    'This plan covers this store only. Your account can have up to 5 stores, each with its own plan.',
    'Cette formule couvre uniquement cette boutique. Votre compte peut avoir jusqu’à 5 boutiques, chacune avec sa formule.',
    'تغطي هذه الباقة هذا المتجر فقط. يمكن أن يضم حسابك حتى 5 متاجر، لكلٍّ منها باقته.',
  ],
  help: [
    'Questions about paying? Call or WhatsApp our team.',
    'Une question sur le paiement ? Appelez notre équipe ou écrivez-lui sur WhatsApp.',
    'سؤال عن الدفع؟ اتصل بفريقنا أو راسله على واتساب.',
  ],
} as const satisfies Dictionary;

export type PaymentMethod = 'baridimob' | 'ccp' | 'bank';

/** Payment methods in the order they are offered, with their copy keys. */
export const PAYMENT_METHODS: ReadonlyArray<{ id: PaymentMethod; name: keyof typeof planCopy }> = [
  { id: 'baridimob', name: 'mBaridi' },
  { id: 'ccp', name: 'mCcp' },
  { id: 'bank', name: 'mBank' },
];

/**
 * PLACEHOLDER PAYMENT ACCOUNTS: sample details, marked on screen as samples.
 * Put MARSA's real BaridiMob RIP, CCP and bank RIB here.
 */
export const PAYMENT_ACCOUNTS: Record<
  PaymentMethod,
  ReadonlyArray<readonly [label: keyof typeof planCopy, value: string]>
> = {
  baridimob: [
    ['accName', 'MARSA'],
    ['rip', '00799999 0000000000 00'],
  ],
  ccp: [
    ['accName', 'MARSA'],
    ['ccp', '0000000000'],
    ['key', '00'],
  ],
  bank: [
    ['accName', 'MARSA'],
    ['bank', 'Banque d’exemple'],
    ['rib', '000 00000 0000000000 00'],
  ],
};
