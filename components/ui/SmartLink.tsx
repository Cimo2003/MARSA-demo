'use client';
import Link from 'next/link';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { localizeHref, useLang } from '@/lib/lang-context';

export type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');

/**
 * A link that uses client-side navigation for routes in the app (kept in the current
 * page language: "/signin" opens "/fr/signin" on a French page), a plain <a> for
 * anchors and outside addresses, and does nothing for '#' placeholders.
 */
export function SmartLink({ href, onClick, ...rest }: SmartLinkProps) {
  const lang = useLang();
  if (isInternal(href)) return <Link href={localizeHref(href, lang)} onClick={onClick} {...rest} />;
  const handleClick = href === '#' && !onClick ? (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault() : onClick;
  return <a href={href} onClick={handleClick} {...rest} />;
}
