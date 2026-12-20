// Scripted conversations for the landing page assistant demo.
import type { ByLang } from '@/lib/i18n';
import type { WilayaId } from './wilayas';

interface TaskBase {
  label: ByLang;
  ask: ByLang;
  reply: ByLang;
  approve: ByLang;
  done: ByLang;
  /** Title of the "what changes in your store" card. */
  title: ByLang;
}

/** Orders become parcels: [order number, wilaya, amount to collect]. */
export interface ShipTask extends TaskBase {
  kind: 'ship';
  rows: ReadonlyArray<readonly [order: string, wilaya: WilayaId, amount: number]>;
  before: ByLang;
  after: ByLang;
}

/** Products running low: [product, units left]. */
export interface StockTask extends TaskBase {
  kind: 'stock';
  rows: ReadonlyArray<readonly [product: string, left: number]>;
  before: ByLang;
  after: ByLang;
}

/** A price cut: [product, regular price, sale price]. */
export interface SaleTask extends TaskBase {
  kind: 'sale';
  rows: ReadonlyArray<readonly [product: string, regular: number, sale: number]>;
}

export type AssistantTask = ShipTask | StockTask | SaleTask;

export const ASSISTANT_TASKS: readonly AssistantTask[] = [
  {
    kind: 'ship',
    label: { en: 'Ship confirmed orders', fr: 'Expédier les commandes confirmées', ar: 'شحن الطلبات المؤكدة' },
    ask: {
      en: 'Send today’s confirmed orders to Yalidine.',
      fr: 'Envoie les commandes confirmées d’aujourd’hui à Yalidine.',
      ar: 'أرسل طلبات اليوم المؤكدة إلى ياليدين.',
    },
    reply: {
      en: '4 orders are confirmed. I prepared 4 parcels for your Yalidine account, 26,300 DZD to collect in total.',
      fr: '4 commandes sont confirmées. J’ai préparé 4 colis pour votre compte Yalidine, 26 300 DA à encaisser au total.',
      ar: 'تم تأكيد 4 طلبات. جهّزت 4 طرود لحسابك في ياليدين، والمبلغ الإجمالي للتحصيل 26 300 دج.',
    },
    approve: { en: 'Create 4 parcels', fr: 'Créer 4 colis', ar: 'إنشاء 4 طرود' },
    done: {
      en: 'Done. The 4 parcels are in your Yalidine account, and each order shows its tracking number.',
      fr: 'C’est fait. Les 4 colis sont dans votre compte Yalidine et chaque commande affiche son numéro de suivi.',
      ar: 'تم. أصبحت الطرود الأربعة في حسابك على ياليدين، ورقم التتبع ظاهر في كل طلب.',
    },
    title: { en: 'Today’s orders', fr: 'Commandes du jour', ar: 'طلبات اليوم' },
    rows: [
      ['MR-1039', 'alg', 5200],
      ['MR-1040', 'ora', 4100],
      ['MR-1041', 'set', 9600],
      ['MR-1042', 'tiz', 7400],
    ],
    before: { en: 'Confirmed', fr: 'Confirmée', ar: 'مؤكَّد' },
    after: { en: 'Parcel created', fr: 'Colis créé', ar: 'تم إنشاء الطرد' },
  },
  {
    kind: 'stock',
    label: { en: 'Check low stock', fr: 'Vérifier le stock bas', ar: 'فحص المخزون المنخفض' },
    ask: {
      en: 'Which products will run out this week?',
      fr: 'Quels produits seront en rupture cette semaine ?',
      ar: 'ما المنتجات التي ستنفد هذا الأسبوع؟',
    },
    reply: {
      en: 'At this week’s pace, 2 products will run out. I drafted a restock list for your supplier.',
      fr: 'Au rythme de cette semaine, 2 produits seront épuisés. J’ai préparé une liste de réassort pour votre fournisseur.',
      ar: 'بوتيرة هذا الأسبوع سينفد منتجان. أعددت قائمة لإعادة التموين لإرسالها إلى المورّد.',
    },
    approve: { en: 'Save restock list', fr: 'Enregistrer la liste', ar: 'حفظ القائمة' },
    done: {
      en: 'Saved. The list is in Stock, ready to send to your supplier.',
      fr: 'Enregistrée. La liste est dans Stock, prête à envoyer à votre fournisseur.',
      ar: 'تم الحفظ. القائمة في قسم المخزون، جاهزة للإرسال إلى المورّد.',
    },
    title: { en: 'Stock', fr: 'Stock', ar: 'المخزون' },
    rows: [
      ['Robe kabyle brodée · M', 3],
      ['Foulard en soie · violet', 5],
    ],
    before: { en: 'Running low', fr: 'Stock bas', ar: 'على وشك النفاد' },
    after: { en: 'On restock list', fr: 'Sur la liste de réassort', ar: 'في قائمة التموين' },
  },
  {
    kind: 'sale',
    label: { en: 'Summer sale, 15% off', fr: 'Soldes d’été, −15 %', ar: 'تخفيضات الصيف 15%' },
    ask: {
      en: 'Put the summer collection at 15% off until Sunday.',
      fr: 'Mets la collection été à −15 % jusqu’à dimanche.',
      ar: 'خفّض أسعار تشكيلة الصيف بنسبة 15% حتى يوم الأحد.',
    },
    reply: {
      en: 'The summer collection has 3 products. Here are the new prices. They go back to normal on Monday at 00:00.',
      fr: 'La collection été compte 3 produits. Voici les nouveaux prix. Ils reviennent à la normale lundi à 00:00.',
      ar: 'تضم تشكيلة الصيف 3 منتجات. هذه هي الأسعار الجديدة، وتعود الأسعار الأصلية يوم الاثنين على الساعة 00:00.',
    },
    approve: { en: 'Apply new prices', fr: 'Appliquer les nouveaux prix', ar: 'تطبيق الأسعار الجديدة' },
    done: {
      en: 'Prices updated on your store. They return to normal on Monday.',
      fr: 'Prix mis à jour sur votre boutique. Retour aux prix normaux lundi.',
      ar: 'تم تحديث الأسعار في متجرك، وتعود إلى طبيعتها يوم الاثنين.',
    },
    title: { en: 'Summer collection', fr: 'Collection été', ar: 'تشكيلة الصيف' },
    rows: [
      ['Robe d’été en lin', 4800, 4080],
      ['Sandales en cuir', 3200, 2720],
      ['Chapeau de paille', 1900, 1615],
    ],
  },
];

/** Fixed text around the conversation. */
export const ASSISTANT_UI = {
  assistant: { en: 'Assistant', fr: 'Assistant', ar: 'المساعد' },
  waiting: { en: 'Waiting for your approval', fr: 'En attente de votre accord', ar: 'بانتظار موافقتك' },
  decline: { en: 'Not now', fr: 'Pas maintenant', ar: 'ليس الآن' },
  declined: { en: 'OK. Nothing was changed.', fr: 'D’accord. Rien n’a été modifié.', ar: 'حسنًا. لم يتغيّر شيء.' },
  startOver: { en: 'Start over', fr: 'Recommencer', ar: 'البدء من جديد' },
  noteApproved: {
    en: 'Changed by the assistant, approved by you.',
    fr: 'Modifié par l’assistant, validé par vous.',
    ar: 'عدّله المساعد بموافقتك.',
  },
  noteDeclined: { en: 'Nothing changed.', fr: 'Rien n’a changé.', ar: 'لم يتغيّر شيء.' },
  notePending: {
    en: 'Nothing changes until you approve.',
    fr: 'Rien ne change sans votre accord.',
    ar: 'لا يتغيّر شيء قبل موافقتك.',
  },
  saleOn: { en: '15% off until Sunday', fr: '−15 % jusqu’à dimanche', ar: 'خصم 15% حتى الأحد' },
  saleOff: { en: 'Regular price', fr: 'Prix normal', ar: 'السعر العادي' },
} satisfies Record<string, ByLang>;

/** "3 left · about 3 days" */
export const stockLeft = (n: number): ByLang => ({
  en: `${n} left · about ${n} days`,
  fr: `Reste ${n} · environ ${n} jours`,
  ar: `بقي ${n} · حوالي ${n} أيام`,
});
