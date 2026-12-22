'use client';
// The assistant's page: what waits for approval, what it did, and what it is allowed
// to do on its own. The chat itself is the side panel, available on every screen.
import { useState } from 'react';
import { cn } from '@/lib/cn';
import { useCopy } from '@/lib/use-copy';
import { PLAN_LIMITS } from '@/content/common';
import { assistantPageCopy } from '@/content/desk/more';
import { usageOf, useDesk } from '@/lib/desk/store';
import { ActivityList } from '../ActivityList';
import { ApprovalCard } from '../ApprovalCard';
import { useDeskUi } from '../DeskProvider';
import { IcSparkle } from '../icons-extra';
import { btn, Empty, fill, Meter, PageHead, Screen, useTab } from '../ui';

const TABS = ['waiting', 'activity', 'rules'] as const;
type Level = 'auto' | 'ask' | 'never';
const RULES: ReadonlyArray<[key: 'r1' | 'r2' | 'r3' | 'r4' | 'r5' | 'r6' | 'r7' | 'r8', Level, boolean?]> = [
  ['r1', 'auto'],
  ['r2', 'auto'],
  ['r3', 'ask'],
  ['r4', 'ask'],
  ['r5', 'ask'],
  ['r6', 'ask'],
  ['r7', 'never'],
  ['r8', 'never', true],
];

export function AssistantScreen() {
  const { c } = useCopy(assistantPageCopy);
  const { setPanelOpen } = useDeskUi();
  const s = useDesk();
  const [tab, setTab] = useTab(TABS, 'waiting');
  const [levels, setLevels] = useState<Record<string, Level>>(() => Object.fromEntries(RULES.map(([k, l]) => [k, l])));
  const waiting = s.approvals.filter((a) => a.state === 'waiting');
  const recent = s.approvals.filter((a) => a.state !== 'waiting').slice(0, 4);
  const used = usageOf(s).assistant;
  const cap = PLAN_LIMITS.Growth.assistant;

  return (
    <Screen>
      <PageHead
        title={c.title}
        actions={
          <button type="button" className={btn('primary')} onClick={() => setPanelOpen(true)}>
            <IcSparkle size={16} />
            {c.openChat}
          </button>
        }
        tabs={[
          { id: 'waiting', label: c.tWaiting, count: waiting.length },
          { id: 'activity', label: c.tActivity },
          { id: 'rules', label: c.tRules },
        ]}
        tab={tab}
        onTab={(t) => setTab(t as (typeof TABS)[number])}
      />
      <div className="mt-5 flex max-w-[520px] items-center gap-3">
        <Meter value={used} max={cap} className="flex-1" />
        <span className="text-[13px] text-muted tabular-nums">{fill(c.turns, { n: used, m: cap })}</span>
      </div>

      {tab === 'waiting' && (
        <div className="mt-6 grid max-w-[1000px] gap-4 md:grid-cols-2">
          {waiting.length === 0 && recent.length === 0 ? (
            <div className="md:col-span-2">
              <Empty title={c.noWaiting} text={c.noWaitingP} />
            </div>
          ) : (
            [...waiting, ...recent].map((a) => <ApprovalCard key={a.id} approval={a} />)
          )}
        </div>
      )}

      {tab === 'activity' && (
        <div className="mt-6 max-w-[640px]">
          <ActivityList />
        </div>
      )}

      {tab === 'rules' && (
        <div className="mt-6 max-w-[760px]">
          <p className="text-[14.5px] text-muted">{c.rulesLede}</p>
          <ul className="mt-4 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_var(--color-line)]">
            {RULES.map(([k, , fixed]) => (
              <li key={k} className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-0">
                <span className="text-[15px]">{c[k]}</span>
                {fixed ? (
                  <span className="text-[13.5px] text-muted">{c.fixed}</span>
                ) : (
                  <div role="radiogroup" aria-label={c[k]} className="flex rounded-lg bg-mist p-0.5">
                    {(['auto', 'ask', 'never'] as const).map((l) => (
                      <button
                        key={l}
                        type="button"
                        role="radio"
                        aria-checked={levels[k] === l}
                        onClick={() => setLevels((x) => ({ ...x, [k]: l }))}
                        className={cn('h-8 rounded-md px-2.5 text-[13px]', levels[k] === l ? 'bg-white font-medium text-ink shadow-sm' : 'text-slate hover:text-ink')}
                      >
                        {{ auto: c.auto, ask: c.askFirst, never: c.never }[l]}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Screen>
  );
}
