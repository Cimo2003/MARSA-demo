'use client';
import { useEffect } from 'react';
import { demo } from '@/lib/demo-store';
import { INTRO_KEY } from '@/lib/intro';
import { useLang } from '@/lib/lang-context';

/**
 * Clears the demo data (account, stores) and goes back to the landing page.
 * It also forgets the logo intro and loads the page fresh, so the demo starts the way a
 * first-time visitor sees it.
 */
export default function ResetPage() {
  const lang = useLang();
  useEffect(() => {
    demo.reset();
    try {
      window.localStorage.removeItem(INTRO_KEY);
    } catch {
      // Storage blocked: nothing to forget.
    }
    window.location.replace(`/${lang}`);
  }, [lang]);
  return null;
}
