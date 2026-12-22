'use client';
import { SmartLink as Link } from '@/components/ui/SmartLink';
import { demo, initialsOf, lastOpenedSlug, type StoreStatus } from '@/lib/demo-store';
import { tr } from '@/lib/i18n';
import { MAX_STORES, ROUTES, STORE_DOMAIN } from '@/lib/site';
import { useCopy } from '@/lib/use-copy';
import { planNames } from '@/content/common';
import { storePickerCopy } from '@/content/stores';
import { PlusIcon } from '@/components/icons';
import { AppShell } from '@/components/layout/AppShell';
import { FitToHeight } from '@/components/layout/FitToHeight';
import type { PillTone } from '@/components/ui/StatusPill';
import { TitleBlock } from '@/components/ui/TitleBlock';
import { StoreCard } from './StoreCard';

const TINTS = ['#0B1533', '#2F5BFF', '#5B6787', '#1F7A4D', '#8A5A00'];
const STATUS_TONE: Record<StoreStatus, PillTone> = { open: 'success', checking: 'warning', noplan: 'neutral' };

/** "Which store?": every store of the account, with its status and plan. */
export function StorePickerScreen() {
  const { c, lang, demo: state } = useCopy(storePickerCopy, { personalized: true });
  const statusText: Record<StoreStatus, string> = { open: c.open, checking: c.checking, noplan: c.noPlan };
  const last = lastOpenedSlug(state);
  const canAdd = state.stores.length < MAX_STORES;

  return (
    <AppShell fit className="bg-dots">
      <FitToHeight className="flex-1">
        <main className="flex justify-center px-5 py-[clamp(36px,7vw,96px)]">
          <div className="flex w-full max-w-[620px] flex-col gap-7">
            <TitleBlock as="h1" size="lg" title={c.h1} lede={c.lede} />
            <div className="flex flex-col gap-2.5">
              <span className="text-sm text-muted">{c.count.replace('{n}', String(state.stores.length))}</span>
              {state.stores.map((s, i) => (
                <StoreCard
                  key={s.slug}
                  name={s.name}
                  initials={initialsOf(s.name)}
                  tint={TINTS[i % TINTS.length]!}
                  address={s.slug + STORE_DOMAIN}
                  href={s.status === 'noplan' ? `${ROUTES.plan}?store=${s.slug}` : ROUTES.dashboard}
                  onOpen={() => demo.openStore(s.slug)}
                  statusText={statusText[s.status]}
                  statusTone={STATUS_TONE[s.status]}
                  planName={s.plan ? tr(planNames[s.plan], lang) : undefined}
                  pickPlanLabel={s.status === 'noplan' ? c.pickPlan : undefined}
                  lastOpenedLabel={s.slug === last ? c.lastOpened : undefined}
                />
              ))}
              {canAdd ? (
                <Link
                  href={ROUTES.storeSetup}
                  className="flex items-center gap-4 rounded-[14px] border-[1.5px] border-dashed border-dash px-5 py-[18px] text-ink no-underline hover:border-brand hover:bg-brand-wash"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-12 flex-none place-items-center rounded-xl bg-mist text-brand"
                  >
                    <PlusIcon size={20} />
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="text-lg font-semibold text-brand">{c.add}</span>
                    <span className="text-sm text-muted">{c.addS}</span>
                  </span>
                </Link>
              ) : (
                <p className="rounded-xl bg-mist px-4 py-3.5 text-[14.5px] text-slate">{c.full}</p>
              )}
            </div>
            <div className="flex justify-center">
              <Link
                href={ROUTES.signIn}
                onClick={() => demo.signOut()}
                className="px-3 py-2 text-[15px] text-muted no-underline hover:text-ink"
              >
                {c.logout}
              </Link>
            </div>
          </div>
        </main>
      </FitToHeight>
    </AppShell>
  );
}
