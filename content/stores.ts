// Store switcher: copy in English, French and Arabic.
import type { Dictionary } from '@/lib/i18n';

export const storePickerCopy = {
  h1: [
    'Welcome back, Lina. Which store?',
    'Content de vous revoir, Lina. Quelle boutique ?',
    'مرحبًا بعودتك يا لينا. أيّ متجر؟',
  ],
  lede: [
    'Each store has its own products, orders, customers and plan.',
    'Chaque boutique a ses propres produits, commandes, clients et formule.',
    'لكل متجر منتجاته وطلباته وزبائنه وباقته.',
  ],
  count: ['{n} of 5 stores', '{n} boutiques sur 5', '{n} من 5 متاجر'],
  open: ['Open', 'Ouverte', 'مفتوح'],
  checking: ['Payment being checked', 'Paiement en vérification', 'الدفع قيد التحقق'],
  noPlan: ['No plan yet', 'Pas encore de formule', 'بدون باقة بعد'],
  pickPlan: ['Pick a plan', 'Choisir une formule', 'اختر باقة'],
  lastOpened: ['Last opened', 'Dernière utilisée', 'آخر متجر فتحته'],
  add: ['Add a store', 'Ajouter une boutique', 'أضف متجرًا'],
  addS: [
    'Set up a new store with its own plan.',
    'Créez une nouvelle boutique avec sa propre formule.',
    'أنشئ متجرًا جديدًا بباقته الخاصة.',
  ],
  full: [
    'You have 5 stores, the most one account can have.',
    'Vous avez 5 boutiques, le maximum pour un compte.',
    'لديك 5 متاجر، وهو الحد الأقصى للحساب الواحد.',
  ],
  logout: ['Log out', 'Se déconnecter', 'تسجيل الخروج'],
  remember: [
    'Next time, open my last store directly',
    'La prochaine fois, ouvrir directement ma dernière boutique',
    'في المرة القادمة افتح آخر متجر مباشرة',
  ],
} as const satisfies Dictionary;
