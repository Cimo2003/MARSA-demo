'use client';
import { createContext, useContext, type ReactNode } from 'react';
import type { Lang } from './i18n';

// The page language comes from the URL (/en, /fr, /ar). The [lang] layout
// provides it here so every client component can read it.
const LangContext = createContext<Lang>('en');

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** The language of the current page, taken from its URL. */
export function useLang(): Lang {
  return useContext(LangContext);
}

/** "/signin" -> "/fr/signin". Leaves outside links, anchors and already-prefixed paths alone. */
export function localizeHref(href: string, lang: Lang): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  if (/^\/(en|fr|ar)(\/|$|\?|#)/.test(href)) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href}`;
}

/** The same page in another language: "/fr/signin?x=1" -> "/ar/signin?x=1". */
export function switchLangPath(pathname: string, lang: Lang): string {
  const rest = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, '');
  return `/${lang}${rest}`;
}
