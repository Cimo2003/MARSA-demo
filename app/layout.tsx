import type { Metadata, Viewport } from 'next';
import { Alexandria, Noto_Kufi_Arabic } from 'next/font/google';
import { DocumentLanguage } from '@/components/layout/DocumentLanguage';
import './globals.css';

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${alexandria.variable} ${kufi.variable}`}>
      <body className="font-sans">
        <DocumentLanguage />
        {children}
      </body>
    </html>
  );
}
