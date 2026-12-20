'use client';
import { useEffect } from 'react';
import { useLang } from '@/lib/demo-store';
import { dirOf } from '@/lib/i18n';

/** Keeps <html lang dir> in step with the language the visitor picked. */
export function DocumentLanguage() {
  const lang = useLang();
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dirOf(lang);
  }, [lang]);
  return null;
}
