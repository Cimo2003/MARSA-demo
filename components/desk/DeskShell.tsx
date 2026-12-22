'use client';
// The frame around every dashboard screen: menu, top bar, ask bar, assistant panel,
// and on phones a bottom tab bar like the MARSA app.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/cn';
import { tr } from '@/lib/i18n';
import { localizeHref } from '@/lib/lang-context';
import { demo, deskStore, initialsOf, useDemo } from '@/lib/demo-store';
import { ROUTES, STORE_DOMAIN } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { planNames } from '@/content/common';
import { orderStatusCopy } from '@/content/desk/orders';
import { shellCopy } from '@/content/desk/shell';
import { customerById } from '@/lib/desk/data';
import { customersOf, landingPagesOf, limitsOf, ordersOf, productsOf, usageOf, useDesk, waLimit } from '@/lib/desk/store';
import { wilayaName } from '@/lib/desk/wilayas';
import { Logo } from '@/components/brand/Logo';
import { AccountMenu } from '@/components/layout/AccountMenu';
import { SmartLink } from '@/components/ui/SmartLink';
import { activityText } from './ActivityList';
import { AssistantPanel, chipsFor, screenOf } from './AssistantPanel';
import { DeskProvider, useDeskUi, type ScreenId } from './DeskProvider';
import { BASE, NAV, NAV_FOOT } from './nav';
import { Popover } from './Popover';
import { IcArrowNext, IcBag, IcBell, IcBox, IcChevronDown, IcExternal, IcHome, IcMore, IcPlus, IcSearch, IcSparkle, IcUsers } from './icons-extra';
import { ago, Kbd, Meter, money, num, StatusTag, Thumb, useHydrated, useNow } from './ui';

const TINTS = ['#0B1533', '#2F5BFF', '#5B6787', '#1F7A4D', '#8A5A00'];

function StoreSwitcher({ compact }: { compact?: boolean }) {
  const { c, lang, demo: state } = useCopy(shellCopy);
  const store = deskStore(state);
  const i = Math.max(
    0,
    state.stores.findIndex((s) => s.slug === store.slug),
  );
  return (
    <Popover
      label={c.switchStore}
      align="start"
      className={compact ? undefined : 'w-full'}
      panelClassName="w-[268px] p-1.5"
      button={() => (
        <span className={cn('flex items-center gap-2.5 rounded-lg text-start hover:bg-mist', compact ? 'p-1' : 'w-full p-2')}>
          <span className="grid size-8 flex-none place-items-center rounded-lg text-[12px] font-semibold text-white" style={{ background: TINTS[i % TINTS.length] }}>
            {initialsOf(store.name)}
          </span>
          <span className={cn('min-w-0 flex-1', compact && 'max-sm:hidden')}>
            <span className="block truncate text-[14.5px] leading-tight font-semibold">{store.name}</span>
            {!compact && store.plan && <span className="block text-[12px] text-muted">{tr(planNames[store.plan], lang)}</span>}
          </span>
          <IcChevronDown size={15} className="text-muted" />
        </span>
      )}
    >
      {(close) => (
        <div className="flex flex-col">
          <p className="px-2.5 pt-1.5 pb-1 text-[12px] text-muted">{c.yourStores}</p>
          {state.stores.map((s, k) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => {
                if (s.status !== 'noplan') demo.openStore(s.slug);
                close();
              }}
              className={cn('flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-start hover:bg-mist', s.slug === store.slug && 'bg-mist')}
            >
              <span className="grid size-7 flex-none place-items-center rounded-md text-[11px] font-semibold text-white" style={{ background: TINTS[k % TINTS.length] }}>
                {initialsOf(s.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px]">{s.name}</span>
                <span className="block truncate text-[12px] text-muted" dir="ltr">
                  {s.slug + STORE_DOMAIN}
                </span>
              </span>
            </button>
          ))}
          <div className="my-1 h-px bg-line" />
          <SmartLink href={ROUTES.storeSetup} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px] text-ink no-underline hover:bg-mist">
            <IcPlus size={16} className="text-brand" />
            {c.addStore}
          </SmartLink>
          <SmartLink href={ROUTES.stores} className="rounded-lg px-2.5 py-2 text-[14px] text-muted no-underline hover:bg-mist hover:text-ink">
            {c.allStores}
          </SmartLink>
        </div>
      )}
    </Popover>
  );
}

function NavLink({ id, href, Icon, active, extra }: { id: ScreenId; href: string; Icon: typeof IcHome; active: boolean; extra?: ReactNode }) {
  const { c } = useCopy(shellCopy);
  return (
    <SmartLink
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex items-center gap-3 rounded-lg px-2.5 py-[7px] text-[14.5px] no-underline transition-colors',
        active ? 'bg-white font-medium text-ink shadow-[0_1px_2px_rgb(11_21_51/0.08),0_0_0_1px_rgb(11_21_51/0.05)]' : 'text-slate hover:bg-white/70 hover:text-ink',
      )}
    >
      <Icon size={18} className={active ? 'text-ink' : 'text-muted'} />
      <span className="flex-1">{c[id]}</span>
      {extra}
    </SmartLink>
  );
}

function Sidebar() {
  const pathname = usePathname();
  const screen = screenOf(pathname);
  const s = useDesk();
  const toConfirm = ordersOf(s).filter((o) => o.status === 'toConfirm').length;
  const waiting = s.approvals.filter((a) => a.state === 'waiting').length;
  const { c } = useCopy(shellCopy);
  return (
    <nav aria-label={c.mainMenu} className="sticky top-0 hidden h-svh w-[240px] flex-none flex-col gap-4 border-e border-line px-3 pt-3 pb-4 md:flex">
      <StoreSwitcher />
      <ul className="flex flex-col gap-0.5">
        {NAV.map((n) => (
          <li key={n.id}>
            <NavLink
              {...n}
              active={screen === n.id}
              extra={
                n.id === 'orders' && toConfirm > 0 ? (
                  <span className="text-[12.5px] text-[#8A5A00] tabular-nums">{toConfirm}</span>
                ) : n.id === 'assistant' && waiting > 0 ? (
                  <span className="size-2 rounded-full bg-brand" />
                ) : undefined
              }
            />
          </li>
        ))}
      </ul>
      <ul className="mt-auto flex flex-col gap-0.5">
        {NAV_FOOT.map((n) => (
          <li key={n.id}>
            <NavLink {...n} active={screen === n.id} />
          </li>
        ))}
      </ul>
      <SmartLink href="/" aria-label="MARSA" className="px-2.5 pt-2 text-ink/70 no-underline hover:text-ink">
        <Logo height={15} />
      </SmartLink>
    </nav>
  );
}

// ---------- usage and notifications ----------

function UsageButton() {
  const { c, lang } = useCopy(shellCopy);
  const s = useDesk();
  const u = usageOf(s);
  const L = limitsOf(s);
  const rows = [
    ['uOrders', u.orders, L.orders],
    ['uAssistant', u.assistant, L.assistant],
    ['uImages', u.aiImages, L.aiImages],
    ['uWhatsapp', u.whatsapp, waLimit(s, L.whatsapp)],
    ['uPages', u.landingPages, L.landingPages],
  ] as const;
  const top = Math.max(...rows.map(([, v, m]) => (m ? v / m : 0)));
  const R = 8;
  const C = 2 * Math.PI * R;
  return (
    <Popover
      label={c.usageAria}
      panelClassName="w-[300px] p-4"
      button={() => (
        <span className="grid size-9 place-items-center rounded-lg hover:bg-white">
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="-rotate-90">
            <circle cx="11" cy="11" r={R} fill="none" stroke="var(--color-track)" strokeWidth="3" />
            <circle cx="11" cy="11" r={R} fill="none" stroke={top >= 0.8 ? '#E59A1A' : 'var(--color-brand)'} strokeWidth="3" strokeLinecap="round" strokeDasharray={`${C * top} ${C}`} />
          </svg>
        </span>
      )}
    >
      {() => (
        <div className="flex flex-col gap-3.5">
          <div className="flex items-baseline justify-between">
            <p className="text-[15px] font-semibold">{c.usage}</p>
            <p className="text-[12px] text-muted">{c.resets}</p>
          </div>
          {rows.map(([k, v, m]) => (
            <div key={k} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2 text-[13.5px]">
                <span>{c[k]}</span>
                <span className="text-muted tabular-nums">
                  {num(v, lang)} {m ? `${c.of} ${num(m, lang)}` : `· ${c.unlimited}`}
                </span>
              </div>
              <Meter value={v} max={m} />
              {k === 'uWhatsapp' && m && v / m >= 0.8 && (
                <SmartLink href={`${BASE}/billing`} className="self-start text-[13px] font-medium text-brand no-underline hover:underline">
                  {c.buyPack}
                </SmartLink>
              )}
            </div>
          ))}
          <SmartLink href={`${BASE}/billing`} className="text-[13.5px] text-muted no-underline hover:text-ink">
            {c.seePlans}
          </SmartLink>
        </div>
      )}
    </Popover>
  );
}

function Bell() {
  const { c, lang } = useCopy(shellCopy);
  const s = useDesk();
  const now = useNow();
  const [readAt, setReadAt] = useState(0);
  const pages = landingPagesOf(s);
  // What customers did in the demo store, then the sample store's own notifications.
  const items = [
    ...s.activity
      .filter((a) => a.by === 'customer')
      .slice(0, 6)
      .map((a) => ({
        id: a.id,
        text: activityText(a, lang, pages),
        t: ago(a.at, lang, now),
        unread: a.at > readAt,
      })),
    ...(s.sample
      ? (
          [
            ['n1', 't1'],
            ['n2', 't2'],
            ['n3', 't3'],
            ['n4', 't4'],
            ['n5', 't5'],
          ] as const
        ).map(([n, t], i) => ({ id: n as string, text: c[n], t: c[t], unread: !readAt && i < 3 }))
      : []),
  ];
  const read = !items.some((x) => x.unread);
  return (
    <Popover
      label={c.notifications}
      panelClassName="w-[340px] max-w-[calc(100vw-24px)] p-1.5"
      button={() => (
        <span className="relative grid size-9 place-items-center rounded-lg text-slate hover:bg-white hover:text-ink">
          <IcBell size={19} />
          {!read && <span className="absolute top-2 end-2 size-2 rounded-full bg-brand ring-2 ring-canvas" />}
        </span>
      )}
    >
      {() => (
        <div className="flex flex-col">
          <div className="flex items-center justify-between px-2.5 pt-1.5 pb-2">
            <p className="text-[15px] font-semibold">{c.notifications}</p>
            <button type="button" onClick={() => setReadAt(Date.now())} className="text-[12.5px] text-brand hover:underline">
              {c.markRead}
            </button>
          </div>
          {!items.length && <p className="px-2.5 pb-3 text-[13.5px] text-muted">{c.noNotif}</p>}
          {items.map((x) => (
            <div key={x.id} className="flex gap-2.5 rounded-lg px-2.5 py-2 hover:bg-mist">
              <span className={cn('mt-2 size-1.5 flex-none rounded-full', x.unread ? 'bg-brand' : 'bg-transparent')} />
              <span className="min-w-0 flex-1 text-[13.5px] leading-snug">{x.text}</span>
              <span className="text-[12px] whitespace-nowrap text-faint">{x.t}</span>
            </div>
          ))}
        </div>
      )}
    </Popover>
  );
}

// ---------- ask bar ----------

type Row = { key: string; label: ReactNode; hint?: ReactNode; icon: ReactNode; run: () => void };

function AskBar() {
  const { c, lang } = useCopy(shellCopy);
  const { askOpen, setAskOpen, ask } = useDeskUi();
  const router = useRouter();
  const s = useDesk();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (askOpen) {
      setQ('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [askOpen]);

  const go = (href: string) => {
    setAskOpen(false);
    router.push(localizeHref(href, lang));
  };

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    const out: { title: string; rows: Row[] }[] = [];
    if (term) {
      out.push({
        title: c.askRow,
        rows: [
          {
            key: 'ask',
            icon: <IcSparkle size={17} className="text-brand" />,
            label: (
              <span>
                {c.askRow}: <span className="font-medium">“{q.trim()}”</span>
              </span>
            ),
            run: () => {
              setAskOpen(false);
              ask(q.trim());
            },
          },
        ],
      });
    }
    const pages: Row[] = [...NAV, ...NAV_FOOT]
      .map((n): Row => ({
        key: n.id,
        icon: <n.Icon size={17} className="text-muted" />,
        label: c[n.id],
        run: () => go(n.href),
      }))
      .concat([
        {
          key: 'confirm',
          icon: <IcBag size={17} className="text-muted" />,
          label: tr(orderStatusCopy.toConfirm, lang),
          run: () => go(`${BASE}/orders/confirm`),
        },
        {
          key: 'editor',
          icon: <IcHome size={17} className="text-muted" />,
          label: lang === 'ar' ? 'محرّر المتجر' : lang === 'fr' ? 'Éditeur de boutique' : 'Store editor',
          run: () => go('/editor'),
        },
      ])
      .filter((r) => !term || String(r.label).toLowerCase().includes(term));
    if (pages.length) out.push({ title: c.goTo, rows: term ? pages.slice(0, 4) : pages.slice(0, 6) });
    if (term) {
      const found: Row[] = [];
      for (const o of ordersOf(s)) {
        const cu = customerById(o.customer);
        const hay = `${o.id} ${cu.name} ${cu.phone.replace(/\s/g, '')} ${wilayaName(cu.wilaya, 'fr')} ${wilayaName(cu.wilaya, 'ar')}`.toLowerCase();
        if (hay.includes(term.replace(/\s/g, '')) || hay.includes(term)) {
          found.push({
            key: o.id,
            icon: <IcBag size={17} className="text-muted" />,
            label: (
              <span>
                {o.id} · {cu.name}
              </span>
            ),
            hint: <StatusTag status={o.status} />,
            run: () => go(`${BASE}/orders?order=${o.id}`),
          });
        }
        if (found.length >= 4) break;
      }
      for (const p of productsOf(s)) {
        if (found.length >= 7) break;
        if (`${p.name.en} ${p.name.fr} ${p.name.ar}`.toLowerCase().includes(term))
          found.push({
            key: p.id,
            icon: <Thumb product={p} size={22} />,
            label: p.name[lang],
            hint: money(p.price, lang),
            run: () => go(`${BASE}/products?product=${p.id}`),
          });
      }
      for (const cu of customersOf(s)) {
        if (found.length >= 9) break;
        if (cu.name.toLowerCase().includes(term) && !found.some((f) => String(f.key).startsWith('MR')))
          found.push({
            key: cu.id,
            icon: <IcUsers size={17} className="text-muted" />,
            label: cu.name,
            hint: wilayaName(cu.wilaya, lang),
            run: () => go(`${BASE}/customers?customer=${cu.id}`),
          });
      }
      if (found.length) out.push({ title: c.found, rows: found });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, s, lang]);

  const flat = rows.flatMap((g) => g.rows);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAskOpen(!askOpen);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [askOpen, setAskOpen]);

  if (!askOpen) return null;
  let idx = -1;
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-navy/30 px-3 pt-[10vh] animate-[fade-in_.12s_ease-out_both]" onClick={() => setAskOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label={c.askPh} className="w-full max-w-[620px] overflow-hidden rounded-2xl bg-white shadow-float" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4">
          <IcSearch size={19} className="text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setAskOpen(false);
              else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActive((a) => Math.min(flat.length - 1, a + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive((a) => Math.max(0, a - 1));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                if (flat[active]) flat[active]!.run();
                else if (q.trim()) {
                  setAskOpen(false);
                  ask(q.trim());
                }
              }
            }}
            placeholder={c.askLong}
            role="combobox"
            aria-expanded="true"
            className="h-14 flex-1 bg-transparent text-[16px] outline-none"
          />
          <Kbd>Esc</Kbd>
        </div>
        <div className="max-h-[56vh] overflow-y-auto p-2">
          {!q.trim() && (
            <div className="px-2.5 pt-2 pb-3">
              <p className="pb-2 text-[12px] text-muted">{c.tryAsk}</p>
              <div className="flex flex-wrap gap-2">
                {chipsFor('home', s, lang).map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => {
                      setAskOpen(false);
                      ask(x);
                    }}
                    className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[13.5px] hover:border-brand/40 hover:bg-brand-wash"
                  >
                    <IcSparkle size={14} className="text-brand" />
                    {x}
                  </button>
                ))}
              </div>
            </div>
          )}
          {rows.map((g) => (
            <div key={g.title} className="pb-1">
              <p className="px-2.5 pt-2 pb-1 text-[12px] text-muted">{g.title}</p>
              {g.rows.map((r) => {
                idx++;
                const i = idx;
                return (
                  <button
                    key={r.key}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={r.run}
                    className={cn('flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-start text-[14.5px]', i === active && 'bg-mist')}
                  >
                    {r.icon}
                    <span className="min-w-0 flex-1 truncate">{r.label}</span>
                    {r.hint && <span className="text-[13px] text-muted">{r.hint}</span>}
                    {i === active && <IcArrowNext size={15} className="text-muted" />}
                  </button>
                );
              })}
            </div>
          ))}
          {q.trim() && flat.length <= 1 && <p className="px-2.5 py-3 text-[13.5px] text-muted">{c.noMatch}</p>}
        </div>
        <div className="flex items-center gap-2 border-t border-line px-4 py-2.5 text-[12px] text-muted">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          {c.kbdHint}
        </div>
      </div>
    </div>
  );
}

// ---------- top bar and phone tab bar ----------

function TopBar() {
  const { c, lang, demo: state } = useCopy(shellCopy);
  const { setAskOpen, panelOpen, setPanelOpen } = useDeskUi();
  const store = deskStore(state);
  return (
    <header className="sticky top-0 z-30 flex h-16 flex-none items-center gap-2 border-b border-line bg-canvas/85 px-[clamp(12px,3vw,40px)] backdrop-blur-md">
      <div className="md:hidden">
        <StoreSwitcher compact />
      </div>
      <button
        type="button"
        onClick={() => setAskOpen(true)}
        className="flex h-10 min-w-0 flex-1 items-center gap-2.5 rounded-lg bg-white px-3 text-start text-[14.5px] text-muted shadow-[0_0_0_1px_var(--color-line)] hover:shadow-[0_0_0_1px_var(--color-edge)] md:max-w-[520px]"
      >
        <IcSearch size={17} />
        <span className="flex-1 truncate">{c.askPh}</span>
        <span className="hidden items-center gap-1 sm:flex">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>
      <div className="ms-auto flex items-center gap-1">
        <a
          href={`/${lang}/shop?store=${store.slug}`}
          target="_blank"
          rel="noreferrer"
          className="hidden h-9 items-center gap-1.5 rounded-lg px-2.5 text-[14px] text-slate no-underline hover:bg-white hover:text-ink lg:flex"
        >
          {c.viewStore}
          <IcExternal size={15} />
        </a>
        <UsageButton />
        <Bell />
        <button
          type="button"
          onClick={() => setPanelOpen(!panelOpen)}
          aria-pressed={panelOpen}
          aria-label={panelOpen ? c.closeAssistant : c.openAssistant}
          className={cn('hidden h-9 items-center gap-1.5 rounded-lg px-2.5 text-[14px] md:flex', panelOpen ? 'bg-brand-wash text-brand' : 'text-slate hover:bg-white hover:text-ink')}
        >
          <IcSparkle size={17} />
          <span className="hidden lg:inline">{c.assistant}</span>
        </button>
        <div className="ms-1">
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}

function PhoneTabs() {
  const { c } = useCopy(shellCopy);
  const pathname = usePathname();
  const screen = screenOf(pathname);
  const { panelOpen, setPanelOpen } = useDeskUi();
  const [more, setMore] = useState(false);
  const s = useDesk();
  const toConfirm = ordersOf(s).filter((o) => o.status === 'toConfirm').length;
  const tab = 'flex flex-1 flex-col items-center gap-0.5 pt-2 pb-1 text-[10.5px] no-underline';
  const on = (id: ScreenId) => (screen === id && !panelOpen && !more ? 'text-brand font-medium' : 'text-muted');
  const rest = [...NAV.filter((n) => !['home', 'orders', 'products', 'assistant'].includes(n.id)), ...NAV_FOOT];
  return (
    <>
      {more && (
        <div className="fixed inset-0 z-40 bg-navy/25 md:hidden" onClick={() => setMore(false)}>
          <div className="absolute inset-x-0 bottom-[64px] rounded-t-2xl bg-white p-3 pb-4 animate-[fade-in_.15s_ease-out_both]" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-3 gap-1">
              {rest.map((n) => (
                <SmartLink
                  key={n.id}
                  href={n.href}
                  onClick={() => setMore(false)}
                  className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-center text-[13px] text-ink no-underline hover:bg-mist"
                >
                  <n.Icon size={21} className="text-slate" />
                  {c[n.id]}
                </SmartLink>
              ))}
            </div>
          </div>
        </div>
      )}
      <nav aria-label={c.mainMenu} className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white/95 px-1 pb-[max(6px,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <SmartLink href={BASE} className={cn(tab, on('home'))}>
          <IcHome size={21} />
          {c.home}
        </SmartLink>
        <SmartLink href={`${BASE}/orders`} className={cn(tab, on('orders'), 'relative')}>
          <IcBag size={21} />
          {c.orders}
          {toConfirm > 0 && (
            <span className="absolute top-1 start-[calc(50%+6px)] grid h-4 min-w-4 place-items-center rounded-full bg-[#C0262D] px-1 text-[10px] font-semibold text-white">{toConfirm}</span>
          )}
        </SmartLink>
        <SmartLink href={`${BASE}/products`} className={cn(tab, on('products'))}>
          <IcBox size={21} />
          {c.products}
        </SmartLink>
        <button type="button" onClick={() => setPanelOpen(!panelOpen)} className={cn(tab, panelOpen ? 'font-medium text-brand' : 'text-muted')}>
          <IcSparkle size={21} />
          {c.assistant}
        </button>
        <button type="button" onClick={() => setMore(!more)} className={cn(tab, more ? 'font-medium text-brand' : 'text-muted')}>
          <IcMore size={21} />
          {c.more}
        </button>
      </nav>
    </>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const { panelOpen } = useDeskUi();
  return (
    <div className="flex min-h-svh bg-canvas">
      <Sidebar />
      <div className={cn('flex min-w-0 flex-1 flex-col transition-[margin] duration-200', panelOpen && 'xl:me-[400px]')}>
        <TopBar />
        <main className="flex-1">{children}</main>
      </div>
      <AssistantPanel />
      <AskBar />
      <PhoneTabs />
    </div>
  );
}

export function DeskShell({ children }: { children: ReactNode }) {
  // Every number here comes from the browser's own data, so nothing is drawn before it is read.
  const ready = useHydrated();
  const { slug } = deskStore(useDemo());
  if (!ready) return <div className="min-h-svh bg-canvas" />;
  return (
    <DeskProvider key={slug}>
      <Frame>{children}</Frame>
    </DeskProvider>
  );
}
