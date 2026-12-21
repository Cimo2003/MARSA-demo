import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { Alexandria, Noto_Kufi_Arabic } from 'next/font/google';
import { dirOf, isLang, LANGS } from '@/lib/i18n';
import { LangProvider } from '@/lib/lang-context';
import { INTRO_SCRIPT } from '@/lib/intro';
import { InlineScript } from '@/components/layout/InlineScript';
import '../globals.css';

// Self-hosted by next/font: no render-blocking request to Google, and a size-matched
// fallback keeps the layout from shifting while the fonts load. Tailwind's `font-sans`
// reads them through these two CSS variables (see globals.css).
const alexandria = Alexandria({ subsets: ['latin', 'arabic'], display: 'swap', variable: '--font-alexandria' });
const kufi = Noto_Kufi_Arabic({ subsets: ['arabic'], display: 'swap', variable: '--font-kufi', preload: false });

export const metadata: Metadata = {
  title: 'MARSA: sell online to all of Algeria',
  description:
    'MARSA builds your online store, runs it with an AI assistant, and handles cash on delivery across all 58 wilayas.',
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0A1029' };

// Every page is built once per language: /en/..., /fr/..., /ar/...
export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((l) => ({ lang: l.code }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    // suppressHydrationWarning: the intro script below may add data-intro to <html> before React loads.
    <html lang={lang} dir={dirOf(lang)} className={`${alexandria.variable} ${kufi.variable}`} suppressHydrationWarning>
      <head>
        {/* Decides before the first paint whether the first-visit logo intro plays (lib/intro.ts). */}
        <InlineScript html={INTRO_SCRIPT} />
      </head>
      <body className="font-sans">
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
