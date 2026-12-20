// Store setup screen (step 1 of 2): copy in English, French and Arabic.
import type { Dictionary } from '@/lib/i18n';

export const storeSetupCopy = {
  stepOf: ['Step 1 of 2', 'Étape 1 sur 2', 'الخطوة 1 من 2'],
  stepName: ['Your store', 'Votre boutique', 'متجرك'],
  h1: [
    'Welcome, Lina. Let’s name your store',
    'Bienvenue, Lina. Donnons un nom à votre boutique',
    'مرحبًا لينا. لنسمِّ متجرك',
  ],
  lede: [
    'Two things: the name your customers see, and the address they visit. You can change both later.',
    'Deux choses : le nom que voient vos clients et l’adresse qu’ils visitent. Vous pourrez changer les deux plus tard.',
    'أمران: الاسم الذي يراه زبائنك، والعنوان الذي يزورونه. يمكنك تغييرهما لاحقًا.',
  ],
  fName: ['Store name', 'Nom de la boutique', 'اسم المتجر'],
  fNamePh: ['Atelier Lina', 'Atelier Lina', 'أتولييه لينا'],
  fNameHint: [
    'Shown at the top of your store and on order messages.',
    'Affiché en haut de votre boutique et dans les messages de commande.',
    'يظهر في أعلى متجرك وفي رسائل الطلبات.',
  ],
  fAddr: ['Store address', 'Adresse de la boutique', 'عنوان المتجر'],
  st0: [
    'Letters, numbers and hyphens, 3 to 30 characters.',
    'Lettres, chiffres et tirets, de 3 à 30 caractères.',
    'حروف لاتينية وأرقام وشرطات، من 3 إلى 30 حرفًا.',
  ],
  stOk: ['This address is free.', 'Cette adresse est libre.', 'هذا العنوان متاح.'],
  stTaken: [
    'This address is taken. Try another.',
    'Cette adresse est prise. Essayez-en une autre.',
    'هذا العنوان مستخدم. جرّب عنوانًا آخر.',
  ],
  stBad: [
    'Use only a to z, 0 to 9 and hyphens, 3 to 30 characters.',
    'Utilisez uniquement les lettres a à z, les chiffres 0 à 9 et des tirets, de 3 à 30 caractères.',
    'استعمل الحروف a إلى z والأرقام والشرطات فقط، من 3 إلى 30 حرفًا.',
  ],
  stArabic: [
    'Arabic names need a Latin address. Type one here.',
    'Les noms en arabe ont besoin d’une adresse en lettres latines. Saisissez-la ici.',
    'الأسماء العربية تحتاج عنوانًا بحروف لاتينية. اكتبه هنا.',
  ],
  ownDomain: [
    'Have your own domain, like atelierlina.dz? You can connect it later from your settings.',
    'Vous avez votre propre domaine, comme atelierlina.dz ? Vous pourrez le connecter plus tard dans les réglages.',
    'لديك نطاقك الخاص مثل atelierlina.dz؟ يمكنك ربطه لاحقًا من الإعدادات.',
  ],
  send: ['Create my store', 'Créer ma boutique', 'أنشئ متجري'],
  later: ['Next: pick your plan.', 'Ensuite : choisissez votre formule.', 'التالي: اختر باقتك.'],
  prevLbl: ['Live preview', 'Aperçu en direct', 'معاينة مباشرة'],
  codBar: [
    'Cash on delivery across Algeria',
    'Paiement à la livraison partout en Algérie',
    'الدفع عند الاستلام في كل أنحاء الجزائر',
  ],
  nav1: ['Shop', 'Boutique', 'المتجر'],
  nav2: ['Contact', 'Contact', 'اتصل بنا'],
  welcome: ['Welcome to', 'Bienvenue chez', 'مرحبًا بكم في'],
  shopNow: ['Shop now', 'Découvrir', 'تسوّق الآن'],
  prodLater: ['Your products go here next.', 'Vos produits arriveront ici ensuite.', 'ستظهر منتجاتك هنا لاحقًا.'],
  yourStore: ['Your store', 'Votre boutique', 'متجرك'],
  doneH: ['{n} is created', '{n} est créée', 'تم إنشاء {n}'],
  doneP: [
    'Your store exists but is not open to customers yet. Pick a plan, then add your products with our team.',
    'Votre boutique existe mais n’est pas encore ouverte aux clients. Choisissez une formule, puis ajoutez vos produits avec notre équipe.',
    'متجرك موجود لكنه غير مفتوح للزبائن بعد. اختر باقة، ثم أضف منتجاتك مع فريقنا.',
  ],
  nextPlan: ['Pick my plan', 'Choisir ma formule', 'اختر باقتي'],
  edit: ['Edit name or address', 'Modifier le nom ou l’adresse', 'تعديل الاسم أو العنوان'],
} as const satisfies Dictionary;
