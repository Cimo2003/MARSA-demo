import Link from 'next/link';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';

export type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');

/**
 * A link that uses client-side navigation for routes in the app, a plain <a> for
 * anchors and outside addresses, and does nothing for '#' placeholders.
 */
export function SmartLink({ href, onClick, ...rest }: SmartLinkProps) {
  if (isInternal(href)) return <Link href={href} onClick={onClick} {...rest} />;
  const handleClick = href === '#' && !onClick ? (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault() : onClick;
  return <a href={href} onClick={handleClick} {...rest} />;
}
