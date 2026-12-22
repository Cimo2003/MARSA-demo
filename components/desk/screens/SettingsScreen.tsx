'use client';
// Settings: store details and languages, team and roles, the order form, WhatsApp
// confirmation, and notifications.
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { settingsCopy } from '@/content/desk/more';
import { demo as account, deskStore, fullName } from '@/lib/demo-store';
import { formatPhone } from '@/lib/validation';
import { tr } from '@/lib/i18n';
import { productById, TEAM, type Role } from '@/lib/desk/data';
import { desk, limitsOf, productsOf, usageOf, useDesk, waLimit } from '@/lib/desk/store';
import { IcCheck, IcPlus, IcWhatsApp } from '../icons-extra';
import { btn, fill, Meter, money, PageHead, Screen, Sheet, useTab, useToast } from '../ui';

const TABS = ['store', 'team', 'checkout', 'whatsapp', 'notifications'] as const;
const ROLES: Role[] = ['owner', 'manager', 'staff', 'editor'];
const MATRIX: Record<'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6', Role[]> = {
  p1: ['owner', 'manager', 'staff'],
  p2: ['owner', 'manager', 'editor'],
  p3: ['owner', 'manager', 'editor'],
  p4: ['owner', 'manager'],
  p5: ['owner', 'manager', 'staff', 'editor'],
  p6: ['owner'],
};

export function SettingsScreen() {
  const { c } = useCopy(settingsCopy);
  const [tab, setTab] = useTab(TABS, 'store');
  const [toast, toastNode] = useToast();
  return (
    <Screen>
      <PageHead
        title={c.title}
        tabs={[
          { id: 'store', label: c.tStore },
          { id: 'team', label: c.tTeam },
          { id: 'checkout', label: c.tCheckout },
          { id: 'whatsapp', label: c.tWhatsApp },
          { id: 'notifications', label: c.tNotif },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />
      <div className="mt-6 max-w-[760px] pb-16">
        {tab === 'store' && <StoreTab onSaved={() => toast(c.saved)} />}
        {tab === 'team' && <TeamTab onInvited={() => toast(c.invited)} />}
        {tab === 'checkout' && <CheckoutTab />}
        {tab === 'whatsapp' && <WhatsAppTab />}
        {tab === 'notifications' && <NotifTab />}
      </div>
      {toastNode}
    </Screen>
  );
}

const input = 'h-11 w-full rounded-lg border border-edge bg-white px-3 text-[15px] outline-none focus:border-brand';

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[14px] font-medium">{label}</span>
      {hint && <span className="-mt-1 text-[13px] text-muted">{hint}</span>}
      {children}
    </label>
  );
}

export function Toggle({ on, onChange, label, disabled }: { on: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <label className={cn('inline-flex items-center', disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer')}>
      <input type="checkbox" role="switch" aria-label={label} checked={on} disabled={disabled} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="relative h-5 w-9 rounded-full bg-track transition-colors peer-checked:bg-success peer-focus-visible:outline-2 peer-focus-visible:outline-brand after:absolute after:start-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4" />
    </label>
  );
}

function StoreTab({ onSaved }: { onSaved: () => void }) {
  const { c, demo } = useCopy(settingsCopy);
  const store = deskStore(demo);
  const s = useDesk();
  const [name, setName] = useState(store.name);
  const [langs, setLangs] = useState<string[]>(['ar', 'fr', 'en']);
  const names: Record<string, string> = { ar: 'العربية', fr: 'Français', en: 'English' };
  return (
    <div className="flex flex-col gap-6">
      <Field label={c.storeName}>
        <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={c.contactPhone}>
          <input dir="ltr" defaultValue={s.sample || !demo.account ? '0661 24 18 90' : demo.account.phone} className={input} />
        </Field>
        <Field label={c.contactEmail}>
          <input dir="ltr" defaultValue={s.sample || !demo.account ? 'contact@atelierlina.dz' : demo.account.email} className={input} />
        </Field>
      </div>
      <div>
        <p className="text-[14px] font-medium">{c.languages}</p>
        <p className="mt-0.5 text-[13px] text-muted">{c.languagesP}</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {['ar', 'fr', 'en'].map((l) => {
            const on = langs.includes(l);
            return (
              <button
                key={l}
                type="button"
                aria-pressed={on}
                onClick={() => setLangs((x) => (on ? (x.length > 1 ? x.filter((y) => y !== l) : x) : [...x, l]))}
                className={cn('flex h-10 items-center gap-2 rounded-lg px-3.5 text-[14.5px]', on ? 'bg-ink text-white' : 'shadow-[inset_0_0_0_1px_var(--color-edge)] text-slate')}
              >
                {on && <IcCheck size={14} />}
                {names[l]}
                {langs[0] === l && <span className="text-[12px] opacity-70">1</span>}
              </button>
            );
          })}
        </div>
      </div>
      <Field label={c.currency}>
        <p className="text-[15px] text-slate">{c.dzd}</p>
      </Field>
      <button type="button" disabled={name.trim().length < 2} className={cn(btn('primary'), 'self-start')} onClick={() => (account.renameStore(store.slug, name.trim()), onSaved())}>
        {c.save}
      </button>
    </div>
  );
}

function TeamTab({ onInvited }: { onInvited: () => void }) {
  const { c, demo } = useCopy(settingsCopy);
  const s = useDesk();
  const max = limitsOf(s).team;
  const [open, setOpen] = useState(false);
  const [who, setWho] = useState('');
  const [role, setRole] = useState<Role>('staff');
  const [extra, setExtra] = useState<{ name: string; role: Role }[]>([]);
  // The sample store has a team; any other starts with its owner.
  const base = s.sample ? TEAM : [{ ...TEAM[0]!, name: fullName(demo), contact: demo.account?.email ?? TEAM[0]!.contact }];
  const members = [...base, ...extra.map((e) => ({ ...e, contact: e.name, you: false }))];
  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-[13.5px] text-muted">{fill(c.seats, { n: members.length, m: max })}</p>
          <button type="button" className={btn('ghost', 'sm')} onClick={() => (setWho(''), setRole('staff'), setOpen(true))} disabled={members.length >= max}>
            <IcPlus size={15} />
            {c.invite}
          </button>
        </div>
        <ul className="mt-3 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
          {members.map((m) => (
            <li key={m.contact} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-0">
              <span className="grid size-9 place-items-center rounded-full bg-mist text-[12.5px] font-semibold">
                {m.name
                  .split(/\s+/)
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium">
                  {m.name} {m.you && <span className="font-normal text-muted">({c.you})</span>}
                </span>
                <span dir="ltr" className="block text-[13px] text-muted">
                  {m.contact}
                </span>
              </span>
              <span className="text-[14px] text-slate">{c[m.role]}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-[16px] font-semibold">{c.whoCan}</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] text-[14px]">
            <thead>
              <tr className="border-b border-line text-[13px] text-muted">
                <th className="py-2 text-start font-normal" />
                {ROLES.map((r) => (
                  <th key={r} className="px-2 py-2 text-center font-normal">
                    {c[r]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(Object.keys(MATRIX) as (keyof typeof MATRIX)[]).map((p) => (
                <tr key={p} className="border-b border-line last:border-0">
                  <td className="py-2.5">{c[p]}</td>
                  {ROLES.map((r) => (
                    <td key={r} className="px-2 py-2.5 text-center">
                      {MATRIX[p].includes(r) ? <IcCheck size={16} className="mx-auto text-success" /> : <span className="text-faint">–</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={c.invite}
        footer={
          <button
            type="button"
            disabled={who.trim().length < 5}
            className={cn(btn('primary'), 'ms-auto disabled:opacity-40')}
            onClick={() => {
              setExtra((x) => [...x, { name: who.trim(), role }]);
              setOpen(false);
              onInvited();
            }}
          >
            {c.send}
          </button>
        }
      >
        <div className="flex flex-col gap-4">
          <Field label={c.invitePh}>
            <input dir="ltr" autoFocus value={who} onChange={(e) => setWho(e.target.value)} className={input} />
          </Field>
          <Field label={c.role}>
            <select value={role} onChange={(e) => setRole(e.target.value as Role)} className={input}>
              {ROLES.filter((r) => r !== 'owner').map((r) => (
                <option key={r} value={r}>
                  {c[r]}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Sheet>
    </div>
  );
}

function CheckoutTab() {
  const { c } = useCopy(settingsCopy);
  const [on, setOn] = useState<Record<string, boolean>>({
    fAddress: false,
    fNote: true,
    fEmail: false,
    fPhone2: false,
    refuse: true,
  });
  const fixed = ['fName', 'fPhone', 'fWilaya'] as const;
  const optional = ['fAddress', 'fNote', 'fEmail', 'fPhone2'] as const;
  return (
    <div>
      <p className="text-[14.5px] text-muted">{c.fieldsP}</p>
      <ul className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
        {fixed.map((f) => (
          <li key={f} className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="text-[15px]">{c[f]}</span>
            <span className="text-[13px] text-muted">{c.required}</span>
          </li>
        ))}
        {optional.map((f) => (
          <li key={f} className="flex items-center justify-between border-b border-line px-4 py-3 last:border-0">
            <span className="text-[15px]">{c[f]}</span>
            <Toggle label={c[f]} on={!!on[f]} onChange={(v) => setOn((x) => ({ ...x, [f]: v }))} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-[0_0_0_1px_var(--color-line)]">
        <span className="text-[15px]">{c.refuseBlocked}</span>
        <Toggle label={c.refuseBlocked} on={!!on.refuse} onChange={(v) => setOn((x) => ({ ...x, refuse: v }))} />
      </div>
    </div>
  );
}

function WhatsAppTab() {
  const { c, lang, demo } = useCopy(settingsCopy);
  const s = useDesk();
  const store = deskStore(demo);
  const mode = s.waMode;
  const p = productsOf(s)[0] ?? productById('p1');
  const text = fill(tr(settingsCopy.waText, lang).replace(/Atelier Lina|أتيليه لينا/, store.name), {
    name: lang === 'ar' ? 'فاطمة' : 'Fatima',
    order: 'MR-1055',
    items: `1 × ${p.name[lang]}`,
    total: money(p.price + 600, lang),
  });
  const limit = waLimit(s, limitsOf(s).whatsapp);
  return (
    <div className="flex flex-col gap-7">
      <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_0_0_1px_var(--color-line)]">
        <span className="grid size-9 place-items-center rounded-full bg-[#E7F6EC] text-[#1FA855]">
          <IcWhatsApp size={18} brand />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-medium">{s.waOn ? c.waConnected : c.waOff}</span>
          <span dir="ltr" className="block text-[13px] text-muted rtl:text-end">
            {s.sample || !demo.account ? '+213 661 24 18 90' : formatPhone(demo.account.phone)} · {store.name}
          </span>
        </span>
        {!s.waOn && (
          <button type="button" className={btn('primary', 'sm')} onClick={() => desk.connectWhatsApp()}>
            {c.waConnect}
          </button>
        )}
      </div>
      <fieldset>
        <legend className="text-[15px] font-semibold">{c.waHow}</legend>
        <div className="mt-3 flex flex-col gap-2">
          {(['auto', 'manual'] as const).map((m) => (
            <label
              key={m}
              className={cn(
                'flex items-center',
                m === 'auto' && !s.waOn ? 'opacity-50' : 'cursor-pointer',
                ' gap-3 rounded-xl px-4 py-3',
                mode === m ? 'shadow-[0_0_0_2px_var(--color-ink)]' : 'shadow-[0_0_0_1px_var(--color-line)]',
              )}
            >
              <input type="radio" name="wa" disabled={m === 'auto' && !s.waOn} checked={mode === m} onChange={() => desk.setWaMode(m)} className="size-4 accent-ink" />
              <span className="text-[15px]">{m === 'auto' ? c.waAuto : c.waManual}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {mode === 'auto' && (
        <>
          <div>
            <h3 className="text-[15px] font-semibold">{c.waMessage}</h3>
            <div className="mt-3 rounded-xl bg-[#EFE7DD] p-4">
              <div className="max-w-[420px] rounded-lg rounded-ss-none bg-white p-3 text-[14.5px] leading-relaxed shadow-sm">
                {text}
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-line pt-2 text-center text-[14px] font-medium text-[#1C7EC5]">
                  <span>{c.waConfirm}</span>
                  <span>{c.waCancel}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[15px] font-medium">{c.waRemind}</span>
            <span className="text-[14px] text-slate">{c.waRemindV}</span>
          </div>
          <div className="flex items-center gap-3">
            <Meter value={usageOf(s).whatsapp} max={limit} className="flex-1" />
            <span className="text-[13px] text-muted tabular-nums">{fill(c.waLeft, { n: usageOf(s).whatsapp, m: limit })}</span>
          </div>
        </>
      )}
    </div>
  );
}

function NotifTab() {
  const { c } = useCopy(settingsCopy);
  const rows = ['nNew', 'nLow', 'nPay', 'nReturn', 'nBrief'] as const;
  const [on, setOn] = useState<Record<string, boolean>>({
    'nNew.push': true,
    'nLow.push': true,
    'nLow.email': true,
    'nPay.push': true,
    'nReturn.push': true,
    'nBrief.push': true,
    'nBrief.email': true,
  });
  return (
    <table className="w-full text-[15px]">
      <thead>
        <tr className="border-b border-line text-[13px] text-muted">
          <th className="py-2 text-start font-normal" />
          <th className="w-20 py-2 text-center font-normal">{c.push}</th>
          <th className="w-20 py-2 text-center font-normal">{c.email}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r} className="border-b border-line last:border-0">
            <td className="py-3">{c[r]}</td>
            {(['push', 'email'] as const).map((k) => (
              <td key={k} className="py-3 text-center">
                <Toggle label={`${c[r]}: ${c[k]}`} on={!!on[`${r}.${k}`]} onChange={(v) => setOn((x) => ({ ...x, [`${r}.${k}`]: v }))} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
