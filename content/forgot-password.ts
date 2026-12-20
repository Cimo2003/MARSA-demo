// Forgot password flow: copy in English, French and Arabic.
import type { Dictionary } from '@/lib/i18n';

export const forgotPasswordCopy = {
  back: ['Back to log in', 'Retour à la connexion', 'العودة إلى تسجيل الدخول'],
  h1: ['Let’s get you back in', 'Retrouvez l’accès à votre compte', 'لنُعِدك إلى حسابك'],
  lede: [
    'We send a code to the phone or email on your account. Then you choose a new password.',
    'Nous envoyons un code au téléphone ou à l’e-mail de votre compte. Ensuite, vous choisissez un nouveau mot de passe.',
    'نرسل رمزًا إلى الهاتف أو البريد الإلكتروني المرتبط بحسابك، ثم تختار كلمة مرور جديدة.',
  ],
  h2Id: ['Reset your password', 'Réinitialiser le mot de passe', 'إعادة تعيين كلمة المرور'],
  pId: [
    'Enter the email or phone number of your account.',
    'Saisissez l’e-mail ou le numéro de téléphone de votre compte.',
    'أدخل البريد الإلكتروني أو رقم الهاتف الخاص بحسابك.',
  ],
  fId: ['Email or phone', 'E-mail ou téléphone', 'البريد الإلكتروني أو الهاتف'],
  fIdPh: ['you@example.com or 05XX XX XX XX', 'vous@exemple.com ou 05XX XX XX XX', 'you@example.com'],
  sendCode: ['Send me a code', 'M’envoyer un code', 'أرسل لي رمزًا'],
  remembered: ['Remembered it?', 'Vous vous en souvenez ?', 'تذكّرتها؟'],
  logIn: ['Log in', 'Se connecter', 'تسجيل الدخول'],
  h2Code: ['Enter the code', 'Saisissez le code', 'أدخل الرمز'],
  bySms: [
    'We sent a 6-digit code by SMS to',
    'Nous avons envoyé un code à 6 chiffres par SMS au',
    'أرسلنا رمزًا من 6 أرقام عبر SMS إلى',
  ],
  byMail: [
    'We sent a 6-digit code by email to',
    'Nous avons envoyé un code à 6 chiffres par e-mail à',
    'أرسلنا رمزًا من 6 أرقام عبر البريد الإلكتروني إلى',
  ],
  fCode: ['Code', 'Code', 'الرمز'],
  cont: ['Continue', 'Continuer', 'متابعة'],
  noCode: ['Nothing came?', 'Rien reçu ?', 'لم يصلك شيء؟'],
  resend: ['Send it again', 'Le renvoyer', 'أعد الإرسال'],
  resentMsg: ['We sent a new code.', 'Nous avons envoyé un nouveau code.', 'أرسلنا رمزًا جديدًا.'],
  other: ['Use another email or phone', 'Utiliser un autre e-mail ou téléphone', 'استعمل بريدًا أو هاتفًا آخر'],
  demo: [
    'Demo: nothing is sent. Any 6 digits work.',
    'Démo : rien n’est envoyé. Tout code à 6 chiffres fonctionne.',
    'عرض تجريبي: لا يُرسل شيء. تعمل أي 6 أرقام.',
  ],
  h2Pw: ['Choose a new password', 'Choisissez un nouveau mot de passe', 'اختر كلمة مرور جديدة'],
  pPw: [
    'You will use it the next time you log in.',
    'Vous l’utiliserez à votre prochaine connexion.',
    'ستستعملها في المرة القادمة التي تسجّل فيها الدخول.',
  ],
  fPw: ['New password', 'Nouveau mot de passe', 'كلمة المرور الجديدة'],
  fPwPh: ['At least 8 characters', 'Au moins 8 caractères', '8 أحرف على الأقل'],
  savePw: ['Save my new password', 'Enregistrer le mot de passe', 'احفظ كلمة المرور الجديدة'],
  errId: [
    'Enter a valid email or phone number.',
    'Saisissez un e-mail ou un numéro valide.',
    'أدخل بريدًا إلكترونيًا أو رقم هاتف صحيحًا.',
  ],
  errCode: ['Enter the 6 digits you received.', 'Saisissez les 6 chiffres reçus.', 'أدخل الأرقام الستة التي وصلتك.'],
  errPw: ['Use at least 8 characters.', 'Utilisez au moins 8 caractères.', 'استعمل 8 أحرف على الأقل.'],
  doneH: ['Password changed', 'Mot de passe modifié', 'تم تغيير كلمة المرور'],
  doneP: [
    'You can log in with your new password now.',
    'Vous pouvez maintenant vous connecter avec votre nouveau mot de passe.',
    'يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.',
  ],
} as const satisfies Dictionary;
