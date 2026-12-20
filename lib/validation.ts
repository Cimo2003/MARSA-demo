// Small, pure helpers shared by the forms.

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const digitsOf = (v: string) => v.replace(/\D/g, '');

/** Algerian numbers have 9 digits after the leading 0. */
export const isPhone = (v: string) => digitsOf(v).length >= 9;

/** "0551234567" -> "+213 551 23 45 67". */
export function formatPhone(v: string): string {
  const d = digitsOf(v).replace(/^0/, '');
  return '+213 ' + d.replace(/^(\d{3})(\d{2})(\d{2})(\d{2})$/, '$1 $2 $3 $4');
}

/** Keeps the digits of a one-time code, at most 6. */
export const cleanCode = (v: string) => digitsOf(v).slice(0, 6);

export type PasswordScore = 0 | 1 | 2 | 3;

/** 0 = too short, 1 = weak, 2 = good, 3 = strong. */
export function passwordScore(pw: string): PasswordScore {
  if (pw.length < 8) return 0;
  const mixed = /[0-9]/.test(pw) && /[A-Za-z]/.test(pw) ? 1 : 0;
  const long = pw.length >= 12 || /[^A-Za-z0-9]/.test(pw) ? 1 : 0;
  return (1 + mixed + long) as PasswordScore;
}

/** "Atelier Lina Bijoux!" -> "atelier-lina-bijoux". Arabic-only names give "". */
export function slugify(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30)
    .replace(/-+$/, '');
}

export const isValidSlug = (s: string) => /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(s);
