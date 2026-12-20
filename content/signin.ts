// Sign-in screen: copy in English, French and Arabic.
import type { Dictionary } from '@/lib/i18n';

export const signInCopy = {
  back: ['Back to the site', 'Retour au site', 'العودة إلى الموقع'],
  h1: ['Welcome back', 'Content de vous revoir', 'مرحبًا بعودتك'],
  lede: [
    'Your orders, stock and assistant are where you left them.',
    'Vos commandes, votre stock et votre assistant vous attendent.',
    'طلباتك ومخزونك ومساعدك في انتظارك.',
  ],
  formH: ['Log in to MARSA', 'Connexion à MARSA', 'تسجيل الدخول إلى مرسى'],
  formP: [
    'Use the email or phone number of your account.',
    'Utilisez l’e-mail ou le téléphone de votre compte.',
    'استعمل البريد الإلكتروني أو رقم الهاتف الخاص بحسابك.',
  ],
  orEmail: ['or', 'ou', 'أو'],
  oauthNoteG: [
    'Google would open here to confirm it’s you.',
    'Google s’ouvrirait ici pour confirmer que c’est vous.',
    'ستفتح Google هنا للتأكد من هويتك.',
  ],
  oauthNoteF: [
    'Facebook would open here to confirm it’s you.',
    'Facebook s’ouvrirait ici pour confirmer que c’est vous.',
    'ستفتح Facebook هنا للتأكد من هويتك.',
  ],
  oauthNoteA: [
    'Apple would open here to confirm it’s you.',
    'Apple s’ouvrirait ici pour confirmer que c’est vous.',
    'ستفتح Apple هنا للتأكد من هويتك.',
  ],
  fId: ['Email or phone', 'E-mail ou téléphone', 'البريد الإلكتروني أو الهاتف'],
  fIdPh: ['you@example.com or 05XX XX XX XX', 'vous@exemple.com ou 05XX XX XX XX', 'you@example.com'],
  fPw: ['Password', 'Mot de passe', 'كلمة المرور'],
  forgot: ['Forgot it?', 'Oublié ?', 'نسيتها؟'],
  remember: ['Keep me logged in on this device', 'Rester connecté sur cet appareil', 'إبقائي متصلًا على هذا الجهاز'],
  send: ['Log in', 'Se connecter', 'تسجيل الدخول'],
  noAcc: ['New to MARSA?', 'Nouveau sur MARSA ?', 'جديد على مرسى؟'],
  create: ['Create an account', 'Créer un compte', 'أنشئ حسابًا'],
  doneH: ['Welcome back, Lina', 'Content de vous revoir, Lina', 'مرحبًا بعودتك يا لينا'],
  doneP: [
    'Choose the store you want to work on.',
    'Choisissez la boutique sur laquelle travailler.',
    'اختر المتجر الذي تريد العمل عليه.',
  ],
  toDash: ['Choose my store', 'Choisir ma boutique', 'اختر متجري'],
  back2: ['Back', 'Retour', 'رجوع'],
} as const satisfies Dictionary;
