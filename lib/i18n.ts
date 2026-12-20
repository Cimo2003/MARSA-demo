// Languages, copy dictionaries and number formatting.
// Every piece of copy is written as a tuple [English, French, Arabic].

export type Lang = 'en' | 'fr' | 'ar';

export const LANGS: ReadonlyArray<{ code: Lang; short: string; name: string }> = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'ar', short: 'ع', name: 'العربية' },
  { code: 'fr', short: 'FR', name: 'Français' },
];

export const isLang = (v: unknown): v is Lang => v === 'en' || v === 'fr' || v === 'ar';

/** Copy in the three languages, in the order English, French, Arabic. */
export type Tri = readonly [en: string, fr: string, ar: string];
export type Dictionary = Readonly<Record<string, Tri>>;
export type Copy<D extends Dictionary> = { readonly [K in keyof D]: string };
/** Copy keyed by language code, for demo content written that way. */
export type ByLang = Readonly<Record<Lang, string>>;

const INDEX: Record<Lang, 0 | 1 | 2> = { en: 0, fr: 1, ar: 2 };

export const dirOf = (lang: Lang): 'rtl' | 'ltr' => (lang === 'ar' ? 'rtl' : 'ltr');

/** French typography: a narrow no-break space before ? ! : ; » and after «. */
function frenchSpacing(s: string): string {
  return s.replace(/ ([?!:;»])/g, '\u202f$1').replace(/« /g, '«\u202f');
}

/** Picks one language out of a tuple. */
export function tr(t: Tri, lang: Lang): string {
  const s = t[INDEX[lang]];
  return lang === 'fr' ? frenchSpacing(s) : s;
}

/** Picks one language out of every entry of a dictionary. */
export function localize<D extends Dictionary>(dict: D, lang: Lang): Copy<D> {
  const out: Record<string, string> = {};
  for (const key in dict) out[key] = tr(dict[key] as Tri, lang);
  return out as Copy<D>;
}

/** Joins a list the way each language writes it ("a, b" or "a، b"). */
export const joinList = (items: string[], lang: Lang) => items.join(lang === 'ar' ? '، ' : ', ');

/** 357000 -> "357,000" in English, "357 000" (narrow space) in French and Arabic. */
export function formatNumber(n: number, lang: Lang): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '\u202f');
}

const CURRENCY: Record<Lang, string> = { en: 'DZD', fr: 'DA', ar: 'دج' };

export const currencyOf = (lang: Lang) => CURRENCY[lang];

/** 1500 -> "1,500 DZD", "1 500 DA" or "1 500 دج". */
export const formatMoney = (n: number, lang: Lang) => `${formatNumber(n, lang)} ${CURRENCY[lang]}`;

/** "Please check: email, password." Field names are lower-cased except in Arabic. */
export function errorSummary(intro: string, fieldNames: string[], lang: Lang, lowercase = true): string {
  const names = lang === 'ar' || !lowercase ? fieldNames : fieldNames.map((n) => n.toLowerCase());
  return `${intro} ${joinList(names, lang)}.`;
}
