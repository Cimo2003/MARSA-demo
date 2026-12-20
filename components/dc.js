'use client';
// A tiny runtime that runs the design canvas "DCLogic" classes inside React.
// Each screen's class keeps its own state and returns the values the markup reads.
import { useEffect, useReducer, useRef } from 'react';
import Link from 'next/link';
import { Demo } from '@/lib/demo';

export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
  }
  setState(patch) {
    const p = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    if (!p) return;
    this.state = { ...this.state, ...p };
    if ('pl' in p) Demo.setLang(p.pl);
    if (this._update) this._update();
  }
}

export function useDC(Cls, title) {
  const [, force] = useReducer((x) => x + 1, 0);
  const ref = useRef(null);
  if (!ref.current) ref.current = new Cls({});
  const inst = ref.current;
  inst._update = force;

  useEffect(() => {
    // Browser-only data (language, account, stores) is read after the first paint,
    // so the server render and the first client render match.
    Demo.markReady();
    const lang = Demo.lang();
    if (lang !== inst.state.pl) inst.setState({ pl: lang });
    else force();
    const onLang = (e) => { if (e.detail !== inst.state.pl) inst.setState({ pl: e.detail }); };
    window.addEventListener('marsa-lang', onLang);
    return () => window.removeEventListener('marsa-lang', onLang);
  }, [inst]);

  useEffect(() => {
    const pl = inst.state.pl;
    document.documentElement.lang = pl || 'en';
    document.documentElement.dir = pl === 'ar' ? 'rtl' : 'ltr';
    if (title) document.title = title;
  });

  return inst.renderVals();
}

// Links: internal routes go through Next.js client navigation, everything else is a plain <a>.
export function A({ href, children, ...rest }) {
  if (typeof href === 'string' && href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  const onClick = href === '#' && !rest.onClick ? (e) => e.preventDefault() : rest.onClick;
  return (
    <a href={href} {...rest} onClick={onClick}>
      {children}
    </a>
  );
}
