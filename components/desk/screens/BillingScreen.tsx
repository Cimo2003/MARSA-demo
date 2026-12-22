'use client';
// Plan and billing: the store's plan, what this month used against each limit, the
// WhatsApp pack, and past payments (BaridiMob, CCP or transfer, checked by MARSA).
import { useCopy } from '@/lib/use-copy';
import { planNames, PLAN_PRICES, WHATSAPP_PACK } from '@/content/common';
import { billingCopy } from '@/content/desk/more';
import { SmartLink } from '@/components/ui/SmartLink';
import { ROUTES } from '@/lib/site';
import { tr } from '@/lib/i18n';
import { deskStore } from '@/lib/demo-store';
import { desk, limitsOf, teamSize, usageOf, useDesk, waLimit } from '@/lib/desk/store';
import { IcCheck, IcPlus } from '../icons-extra';
import { btn, fill, Meter, money, num, PageHead, Screen, useToast } from '../ui';

export function BillingScreen() {
  const { c, lang, demo } = useCopy(billingCopy);
  const store = deskStore(demo);
  const checking = store.status === 'checking';
  const s = useDesk();
  const price = PLAN_PRICES[s.plan];
  const [toast, toastNode] = useToast();
  const u = usageOf(s);
  const L = limitsOf(s);
  const wa = waLimit(s, L.whatsapp);
  const rows: [string, number, number | null][] = [
    [c.uOrders, u.orders, L.orders],
    [c.uWhatsapp, u.whatsapp, wa],
    [c.uAssistant, u.assistant, L.assistant],
    [c.uImages, u.aiImages, L.aiImages],
    [c.uLanding, u.landingPages, L.landingPages],
    [c.uTeam, teamSize(s), L.team],
  ];
  const payments = [
    {
      month: lang === 'ar' ? 'ديسمبر 2026' : lang === 'fr' ? 'Décembre 2026' : 'December 2026',
      by: 'BaridiMob',
    },
    {
      month: lang === 'ar' ? 'نوفمبر 2026' : lang === 'fr' ? 'Novembre 2026' : 'November 2026',
      by: 'BaridiMob',
    },
    {
      month: lang === 'ar' ? 'أكتوبر 2026' : lang === 'fr' ? 'Octobre 2026' : 'October 2026',
      by: 'CCP',
    },
  ];
  return (
    <Screen>
      <PageHead title={c.title} />
      <div className="mt-6 grid max-w-[1000px] gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5 shadow-[0_0_0_1px_var(--color-line)]">
            <div>
              <h2 className="text-[20px] font-semibold">{fill(c.plan, { p: tr(planNames[s.plan], lang) })}</h2>
              <p className="mt-1 text-[14.5px] text-slate">{fill(c.perMonth, { m: money(price, lang) })}</p>
              {(s.sample || checking) && <p className="text-[13.5px] text-muted">{checking ? c.checking : c.renews}</p>}
            </div>
            <SmartLink href={`${ROUTES.plan}?store=${store.slug}`} className={btn('ghost')}>
              {c.change}
            </SmartLink>
          </section>
          <section>
            <h2 className="text-[16px] font-semibold">{c.usage}</h2>
            <ul className="mt-3 flex flex-col gap-4">
              {rows.map(([label, v, max]) => (
                <li key={label}>
                  <span className="flex justify-between text-[14.5px]">
                    {label}
                    <span className="text-muted tabular-nums">
                      {num(v, lang)} / {max === null ? c.unlimited : num(max, lang)}
                    </span>
                  </span>
                  <Meter value={v} max={max} className="mt-1.5" />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-muted">{c.capNote}</p>
          </section>
        </div>
        <div className="flex flex-col gap-8">
          <section className="rounded-xl bg-white p-5 shadow-[0_0_0_1px_var(--color-line)]">
            <h2 className="text-[16px] font-semibold">{c.pack}</h2>
            <p className="mt-1 text-[14.5px] text-slate">{fill(c.packP, { p: money(WHATSAPP_PACK.price, lang) })}</p>
            <button
              type="button"
              className={`${btn('ghost')} mt-4`}
              onClick={() => {
                desk.addPack();
                toast(fill(c.packAdded, { n: num(wa + WHATSAPP_PACK.size, lang) }));
              }}
            >
              <IcPlus size={16} />
              {c.addPack}
            </button>
          </section>
          <section>
            <h2 className="text-[16px] font-semibold">{c.invoices}</h2>
            <ul className="mt-2">
              {!s.sample && (
                <li className="flex items-center justify-between py-3">
                  <span className="text-[15px]">{c.firstPay}</span>
                  <span className="flex items-center gap-3">
                    <span className="text-[14.5px] tabular-nums">{money(price, lang)}</span>
                    <span className={checking ? 'text-[13px] text-[#8A5A00]' : 'text-[13px] text-success'}>{checking ? c.inCheck : c.checked}</span>
                  </span>
                </li>
              )}
              {(s.sample ? payments : []).map((p) => (
                <li key={p.month} className="flex items-center justify-between border-b border-line py-3 last:border-0">
                  <span>
                    <span className="block text-[15px]">{p.month}</span>
                    <span className="block text-[13px] text-muted">{fill(c.paidBy, { m: p.by })}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-[14.5px] tabular-nums">{money(price, lang)}</span>
                    <span className="flex items-center gap-1 text-[13px] text-success">
                      <IcCheck size={14} />
                      {c.checked}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      {toastNode}
    </Screen>
  );
}
