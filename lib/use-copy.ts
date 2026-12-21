import { useMemo } from 'react';
import { localize, type Copy, type Dictionary, type Lang } from './i18n';
import { personalize, useDemo, type DemoState } from './demo-store';
import { useLang } from './lang-context';

interface Options {
  /** Swap the sample merchant "Lina" for the signed-up person's first name. */
  personalized?: boolean;
  /** Also swap the sample store "Atelier Lina" for this name. */
  storeName?: string;
}

/**
 * The copy of a screen in the visitor's language.
 * Keys ending in `Ph` are input placeholders and are never personalized.
 */
export function useCopy<D extends Dictionary>(
  dict: D,
  { personalized = false, storeName }: Options = {},
): { c: Copy<D>; lang: Lang; demo: DemoState } {
  const state = useDemo();
  const lang = useLang();
  const c = useMemo(() => {
    const base = localize(dict, lang);
    if (!personalized) return base;
    const out: Record<string, string> = { ...base };
    for (const k in out) if (!k.endsWith('Ph')) out[k] = personalize(out[k]!, state, storeName);
    return out as Copy<D>;
  }, [dict, lang, personalized, state, storeName]);
  return { c, lang, demo: state };
}
