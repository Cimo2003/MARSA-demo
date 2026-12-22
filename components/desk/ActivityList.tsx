'use client';
// What happened in the store, newest first: who did it (you or MARSA) and when.
import { tr } from '@/lib/i18n';
import { useLang } from '@/lib/lang-context';
import { aiCopy } from '@/content/desk/assistant';
import { shellCopy } from '@/content/desk/shell';
import { customerById, productById } from '@/lib/desk/data';
import { fullName, initialsOf, useDemo } from '@/lib/demo-store';
import { landingPagesOf, useDesk, type Activity } from '@/lib/desk/store';
import { IcBag, IcSparkle } from './icons-extra';
import { ago, fill, money, useNow } from './ui';

export function activityText(a: Activity, lang: 'en' | 'fr' | 'ar', pages: ReturnType<typeof landingPagesOf>) {
  let x = a.arg ?? '';
  if (a.kind === 'blocked') x = customerById(x).name || x;
  else if (a.kind === 'landingLive') {
    const page = pages.find((p) => p.id === x);
    x = productById(page?.product ?? x).name[lang];
  } else if (a.kind === 'priceSet')
    return fill(tr(aiCopy.act_priceSet, lang), {
      x: productById(x).name[lang],
      n: money(a.n ?? 0, lang),
    });
  else if (a.kind === 'stock' && a.arg) x = productById(x).name[lang];
  else if (x === 'meta' || x === 'tiktok' || x === 'snapchat' || x === 'google') x = x[0]!.toUpperCase() + x.slice(1);
  const key = a.kind === 'confirmed' && a.n ? 'act_confirmedN' : a.kind === 'stock' && !a.arg ? 'act_stockN' : (`act_${a.kind}` as keyof typeof aiCopy);
  return fill(tr(aiCopy[key], lang), { n: a.n ?? '', x });
}

export function ActivityList({ limit }: { limit?: number }) {
  const lang = useLang();
  const s = useDesk();
  const now = useNow();
  const pages = landingPagesOf(s);
  const me = initialsOf(fullName(useDemo()));
  const items = limit ? s.activity.slice(0, limit) : s.activity;
  return (
    <ol className="flex flex-col">
      {items.map((a) => (
        <li key={a.id} className="flex gap-3 py-2.5">
          <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-mist text-[10px] font-semibold text-slate">
            {a.by === 'assistant' ? <IcSparkle size={13} className="text-brand" /> : a.by === 'customer' ? <IcBag size={13} /> : me}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] leading-snug">{activityText(a, lang, pages)}</span>
            <span className="block text-[12.5px] text-muted">
              {tr(a.by === 'assistant' ? shellCopy.marsa : a.by === 'customer' ? shellCopy.customer : shellCopy.you, lang)} · {ago(a.at, lang, now)}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
