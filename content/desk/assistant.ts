// What the assistant says. Replies are scripted for the demo, so it works offline
// and always looks the same.
import type { Dictionary } from '@/lib/i18n';

export const aiCopy = {
  hello: [
    'Good morning, Lina. I watch your orders, stock and pages, and prepare the work. Nothing changes until you approve it.',
    'Bonjour Lina. Je surveille vos commandes, votre stock et vos pages, et je prépare le travail. Rien ne change sans votre accord.',
    'صباح الخير يا لينا. أتابع طلباتك ومخزونك وصفحاتك وأجهّز العمل. لا يتغيّر شيء دون موافقتك.',
  ],
  rShip: [
    '{n} parcels are confirmed and packed. Here is what I will send to Yalidine:',
    '{n} colis sont confirmés et emballés. Voici ce que j’envoie à Yalidine :',
    '{n} طرود مؤكدة ومغلّفة. هذا ما سأرسله إلى ياليدين:',
  ],
  rShipNone: [
    'No parcel is ready yet. Confirm orders first, then mark them ready.',
    'Aucun colis n’est prêt. Confirmez d’abord les commandes, puis marquez-les prêtes.',
    'لا يوجد طرد جاهز بعد. أكّد الطلبات أولًا ثم علّمها كجاهزة.',
  ],
  rConfirm: [
    '{n} orders wait for confirmation. WhatsApp already asked each customer; {r} have read the message. The fastest way is one by one:',
    '{n} commandes attendent une confirmation. WhatsApp a écrit à chaque client ; {r} ont lu le message. Le plus rapide, c’est une par une :',
    '{n} طلبات بانتظار التأكيد. راسل واتساب كل زبون، و{r} قرأوا الرسالة. الأسرع أن تؤكدها واحدًا تلو الآخر:',
  ],
  rLanding: [
    'The leather tote sells well but has no landing page. I wrote one. Check it before it goes live:',
    'Le cabas en cuir se vend bien mais n’a pas de page de vente. J’en ai écrit une. Vérifiez-la avant la mise en ligne :',
    'حقيبة الكتف الجلدية تُباع جيدًا لكن ليست لها صفحة بيع. كتبت واحدة، راجعها قبل نشرها:',
  ],
  rLandingAny: ['I wrote a landing page for the {p}. Check it before it goes live:', 'J’ai écrit une page de vente pour {p}. Vérifiez-la avant la mise en ligne :', 'كتبت صفحة بيع لـ {p}. راجعها قبل نشرها:'],
  rLandingNone: ['Your best sellers already have a landing page.', 'Vos meilleures ventes ont déjà une page de vente.', 'منتجاتك الأكثر مبيعًا لها صفحات بيع بالفعل.'],
  rCoupon: [
    'The velvet karakou is your slowest product. A small coupon for the people who looked at it could move the 5 in stock:',
    'Le karakou en velours est votre produit le plus lent. Un petit code pour celles qui l’ont regardé pourrait écouler les 5 en stock :',
    'الكاراكو المخملي هو الأبطأ مبيعًا. كوبون صغير لمن شاهدنه قد يصرّف القطع الخمس في المخزون:',
  ],
  rSales: [
    'Last 7 days: {o} orders, {s} in sales and {p} profit. That is {d} more orders than the week before. Most visits came from TikTok.',
    '7 derniers jours : {o} commandes, {s} de ventes et {p} de bénéfice. C’est {d} commandes de plus que la semaine d’avant. La plupart des visites viennent de TikTok.',
    'آخر 7 أيام: {o} طلبًا و{s} مبيعات و{p} ربحًا، أي {d} طلبات أكثر من الأسبوع السابق. معظم الزيارات جاءت من تيك توك.',
  ],
  rStock: [
    'The caftan will run out in about 2 days: 3 left, and it sells about 1.5 a day. The embroidered belt is already out of stock.',
    'Le caftan sera épuisé dans 2 jours environ : il en reste 3 et il s’en vend 1,5 par jour. La ceinture brodée est déjà en rupture.',
    'سينفد القفطان خلال يومين تقريبًا: بقيت 3 قطع ويُباع منه نحو 1.5 يوميًا. والحزام المطرّز نفد بالفعل.',
  ],
  rReply: [
    '{name} ordered yesterday and again today from the same phone. Here is a message to check before you confirm:',
    '{name} a commandé hier et encore aujourd’hui avec le même numéro. Voici un message pour vérifier avant de confirmer :',
    'طلبت {name} أمس واليوم من الرقم نفسه. هذه رسالة للتحقق قبل التأكيد:',
  ],
  rPhotos: [
    '{n} products have no photo yet. Take one with your phone or upload it, and I turn it into a clean studio photo.',
    '{n} produits n’ont pas encore de photo. Prenez-en une avec votre téléphone ou importez-la, j’en fais une photo studio propre.',
    '{n} منتجات بلا صور بعد. التقط صورة بهاتفك أو ارفعها وسأحوّلها إلى صورة استوديو نظيفة.',
  ],
  rHelp: [
    'I can confirm and ship orders, build pages, write product text, make coupons and answer questions about your numbers. Try one of these:',
    'Je peux confirmer et expédier des commandes, créer des pages, écrire vos fiches produits, créer des codes promo et répondre sur vos chiffres. Essayez :',
    'أستطيع تأكيد الطلبات وشحنها وبناء الصفحات وكتابة نصوص المنتجات وإنشاء الكوبونات والإجابة عن أرقامك. جرّب:',
  ],
  rCapped: [
    'You have used all 600 assistant requests this month. I am back on the 1st, or right away with the Pro plan.',
    'Vous avez utilisé les 600 demandes du mois. Je reviens le 1er, ou tout de suite avec la formule Pro.',
    'استهلكت كل طلبات المساعد الـ600 هذا الشهر. أعود في أول الشهر، أو فورًا مع باقة الاحترافية.',
  ],
  openFocus: ['Confirm one by one', 'Confirmer une par une', 'التأكيد واحدًا تلو الآخر'],
  openAnalytics: ['Open analytics', 'Ouvrir les statistiques', 'فتح الإحصائيات'],
  openStock: ['Open stock', 'Voir le stock', 'فتح المخزون'],
  openPhoto: ['Add from photo', 'Ajouter depuis une photo', 'إضافة من صورة'],
  seePlans: ['See plans', 'Voir les formules', 'عرض الباقات'],

  // suggestions
  sShip: ['Send ready parcels to Yalidine', 'Envoie les colis prêts à Yalidine', 'أرسل الطرود الجاهزة إلى ياليدين'],
  sSales: ['How were sales this week?', 'Comment étaient les ventes cette semaine ?', 'كيف كانت المبيعات هذا الأسبوع؟'],
  sStock: ['What will run out soon?', 'Qu’est-ce qui va bientôt manquer ?', 'ما الذي سينفد قريبًا؟'],
  sConfirm: ['Which orders still need confirming?', 'Quelles commandes restent à confirmer ?', 'ما الطلبات التي تحتاج تأكيدًا؟'],
  sRisky: ['Is any order a duplicate?', 'Y a-t-il une commande en double ?', 'هل يوجد طلب مكرر؟'],
  sLanding: ['Make a landing page for the leather tote', 'Fais une page de vente pour le cabas en cuir', 'أنشئ صفحة بيع لحقيبة الكتف الجلدية'],
  sCoupon: ['Suggest a coupon for slow products', 'Propose un code promo pour les produits lents', 'اقترح كوبونًا للمنتجات البطيئة'],
  sPhotos: ['Which products need photos?', 'Quels produits n’ont pas de photo ?', 'ما المنتجات التي تحتاج صورًا؟'],

  // assistant page
  pageTitle: ['Assistant', 'Assistant', 'المساعد'],
  pageLede: [
    'Everything MARSA prepared, waiting for you or already done. Each change can be undone where possible.',
    'Tout ce que MARSA a préparé, en attente ou déjà fait. Chaque changement peut être annulé quand c’est possible.',
    'كل ما جهّزه مرسى، بانتظارك أو منجز. يمكن التراجع عن كل تغيير متى أمكن.',
  ],
  tabChat: ['Chat', 'Conversation', 'المحادثة'],
  tabApprovals: ['Approvals', 'Validations', 'الموافقات'],
  tabActivity: ['Activity log', 'Journal', 'سجل النشاط'],
  noApprovals: ['Nothing waits for you', 'Rien en attente', 'لا شيء بانتظارك'],
  noApprovalsP: ['When MARSA prepares a change, it appears here first.', 'Quand MARSA prépare un changement, il apparaît d’abord ici.', 'عندما يجهّز مرسى تغييرًا يظهر هنا أولًا.'],
  approvedBy: ['approved by you', 'approuvé par vous', 'بموافقتك'],

  // activity entries
  act_shipped: ['Sent {n} parcels to Yalidine', '{n} colis envoyés à Yalidine', 'أُرسلت {n} طرود إلى ياليدين'],
  act_confirmed: ['Confirmed {x}', 'Confirmé {x}', 'تأكيد {x}'],
  act_confirmedN: ['{n} customers confirmed on WhatsApp', '{n} clients ont confirmé sur WhatsApp', 'أكّد {n} زبائن على واتساب'],
  act_cancelled: ['Cancelled {x}', 'Annulé {x}', 'إلغاء {x}'],
  act_noAnswer: ['No answer from {x}', 'Pas de réponse pour {x}', 'لا رد على {x}'],
  act_waResent: ['Sent {n} WhatsApp confirmations', '{n} confirmations WhatsApp envoyées', 'أُرسلت {n} رسائل تأكيد على واتساب'],
  act_landingLive: ['Landing page for {x} is live', 'Page de vente {x} en ligne', 'صفحة بيع {x} منشورة'],
  act_couponMade: ['Created coupon {x}', 'Code {x} créé', 'إنشاء الكوبون {x}'],
  act_stockN: ['Updated the stock of {n} products', 'Stock de {n} produits mis à jour', 'تحديث مخزون {n} منتجات'],
  act_stock: ['Stock of {x} set to {n}', 'Stock de {x} réglé à {n}', 'تعديل مخزون {x} إلى {n}'],
  act_published: ['Published the store', 'Boutique publiée', 'نشر المتجر'],
  act_blocked: ['Blocked {x}', 'Bloqué {x}', 'حظر {x}'],
  act_pixel: ['Connected the {x} pixel', 'Pixel {x} connecté', 'ربط بكسل {x}'],
  act_payout: ['Marked payout {x} as received', 'Versement {x} marqué reçu', 'تعليم الدفعة {x} كمستلمة'],
  act_replySent: ['Sent a WhatsApp message about {x}', 'Message WhatsApp envoyé pour {x}', 'أُرسلت رسالة واتساب بخصوص {x}'],
  act_productAdded: ['Added the product {x}', 'Produit ajouté : {x}', 'أُضيف المنتج {x}'],
} as const satisfies Dictionary;
