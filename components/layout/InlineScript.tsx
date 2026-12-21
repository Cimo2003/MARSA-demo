'use client';

/**
 * A script that runs while the browser parses the server HTML, before the first paint.
 * On the client React would warn about rendering a <script> (it never runs there anyway), so
 * the client copy is inert text/plain; suppressHydrationWarning covers the type difference.
 * This is the pattern from Next's "Preventing flash before hydration" guide.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
