import { NextResponse, type NextRequest } from 'next/server';

const LANGS = ['en', 'fr', 'ar'] as const;
const DEFAULT = 'en';

/** The first language from the browser's Accept-Language that the site offers. */
function preferredLang(header: string | null): string {
  if (!header) return DEFAULT;
  const ranked = header
    .split(',')
    .map((part, i) => {
      const [tag = '', ...params] = part.trim().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { base: tag.trim().toLowerCase().split('-')[0], q: q ? Number(q.split('=')[1]) : 1, i };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  return ranked.find((x) => (LANGS as readonly string[]).includes(x.base ?? ''))?.base ?? DEFAULT;
}

/** A URL without /en, /fr or /ar goes to the same page in the browser's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LANGS.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLang(request.headers.get('accept-language'))}${pathname === '/' ? '' : pathname}`;
  const res = NextResponse.redirect(url);
  res.headers.set('Vary', 'Accept-Language');
  return res;
}

export const config = {
  // Skip Next.js internals and files with an extension (images, favicon).
  matcher: ['/((?!_next|.*\\..*).*)'],
};
