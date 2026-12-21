'use client';
import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'framer-motion';
import { cn } from '@/lib/cn';
import { dirOf, tr, type Lang } from '@/lib/i18n';
import { LogoMark } from '@/components/brand/Logo';
import { MarsaLogo } from '@/components/brand/MarsaLogo';
import { EASE } from '@/components/motion/Reveal';
import { PHASE_NAMES, SCENE, SCENE_CODE, SCENE_PHOTOS, type Phase } from '../data/assistant-scene';
import type { Scene } from './useScene';

type CopyKey = keyof typeof SCENE;

const TYPED: Partial<Record<Phase, CopyKey>> = { type1: 'ask1', type2: 'ask2', type3: 'ask3' };

/** The text typed so far into the composer. */
function useTyped(text: string | null) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(0);
    if (!text) return;
    const id = setInterval(() => setCount((n) => Math.min(n + 1, text.length)), 20);
    return () => clearInterval(id);
  }, [text]);
  return text ? text.slice(0, count) : '';
}

function Enter({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <Enter className="max-w-[88%] self-end rounded-xl bg-night-edge px-3.5 py-2.5 text-[13.5px] leading-[1.45] text-white">
      {children}
    </Enter>
  );
}

/** "Creating photos…": the logo's dot bobs like a buoy while the assistant works (the logo's loop motion). */
function Working({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-2.5 text-[13px] text-night-muted"
    >
      <MarsaLogo
        variant="mark"
        motion="loop"
        tone="dark"
        small
        decorative
        className="h-[18px] w-auto flex-none [--mx-dot:#6F8BFF]"
      />
      {children}
    </m.div>
  );
}

const CARD = 'flex items-center gap-3 rounded-[10px] border border-night-edge bg-night-raised p-2.5';

/** The assistant's chat panel: messages appear as the scene plays and the composer types the requests. */
export function SceneChat({ scene, lang }: { scene: Scene; lang: Lang }) {
  const { phase, reached } = scene;
  const t = (k: CopyKey) => tr(SCENE[k], lang);
  const typingKey = TYPED[phase];
  const typed = useTyped(typingKey ? t(typingKey) : null);
  const approved = reached('approved');
  const building = PHASE_NAMES.indexOf(phase) >= PHASE_NAMES.indexOf('sent2') && !reached('live') && reached('sent2');

  return (
    <div
      dir={dirOf(lang)}
      lang={lang}
      className="flex h-[420px] flex-col overflow-hidden rounded-2xl border border-night-edge bg-night-panel md:h-[500px] ar:leading-[1.75]"
    >
      <div className="flex items-center justify-between border-b border-night-edge px-4 py-3 text-[13px] font-medium text-white">
        <span className="flex items-center gap-1.5">
          {t('chatTitle')}
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M2 3.5l3 3 3-3" />
          </svg>
        </span>
        <span className="flex gap-3 text-night-muted" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor">
            <path d="M6 2.5H3.5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V8M8 2.5h3.5V6M11.5 2.5L6.5 7.5" />
          </svg>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <circle cx="3" cy="7" r="1" />
            <circle cx="7" cy="7" r="1" />
            <circle cx="11" cy="7" r="1" />
          </svg>
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-3.5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_22%)] px-4 pb-3">
        <AnimatePresence>
          {reached('sent1') && <UserBubble key="u1">{t('ask1')}</UserBubble>}
          {phase === 'sent1' && <Working key="w1">{t('working1')}</Working>}
          {reached('photos') && (
            <Enter key="r1" className="flex flex-col gap-2 text-[13px] text-night-text">
              {t('reply1')}
              <span className="flex gap-1.5">
                {SCENE_PHOTOS.generated.map((p, i) => (
                  <span key={i} className="relative size-9 overflow-hidden rounded-md bg-night-edge">
                    <Image
                      src={p.src}
                      alt=""
                      fill
                      sizes="36px"
                      className={cn('object-cover', p.zoom && 'scale-[1.8]')}
                      style={{ objectPosition: p.position }}
                    />
                  </span>
                ))}
              </span>
            </Enter>
          )}
          {reached('sent2') && <UserBubble key="u2">{t('ask2')}</UserBubble>}
          {building && <Working key="w2">{t('working2')}</Working>}
          {reached('live') && (
            <Enter key="r2" className="flex flex-col gap-2 text-[13px] text-night-text">
              {t('reply2')}
              <span className={CARD}>
                <span className="relative size-9 flex-none overflow-hidden rounded-md">
                  <Image
                    src={SCENE_PHOTOS.generated[1].src}
                    alt=""
                    fill
                    sizes="36px"
                    className="object-cover"
                    style={{ objectPosition: '50% 24%' }}
                  />
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[12.5px] font-medium text-white">
                    {tr(['Embroidered caftan', 'Caftan brodé', 'قفطان مطرّز'], lang)}
                  </span>
                  <span className="block truncate text-[11px] text-night-muted">atelierlina.dz</span>
                </span>
                <span className="flex items-center gap-1 rounded-full bg-[#0f2e1d] px-2 py-0.5 text-[10.5px] font-medium text-[#6fe0a0]">
                  <span className="size-1.5 rounded-full bg-[#6fe0a0]" />
                  {t('live')}
                </span>
              </span>
            </Enter>
          )}
          {reached('sent3') && <UserBubble key="u3">{t('ask3')}</UserBubble>}
          {phase === 'sent3' && <Working key="w3">{t('working3')}</Working>}
          {reached('codeWaiting') && (
            <Enter key="r3" className="flex flex-col gap-2 text-[13px] text-night-text">
              {t('reply3')}
              <span className={CARD}>
                <span className="min-w-0 flex-1 leading-tight">
                  <span dir="ltr" className="block font-mono text-[14px] font-bold text-white">
                    {SCENE_CODE}
                  </span>
                  <span className="block text-[11.5px] text-night-soft">{t('codeOff')}</span>
                  <span className="block text-[10.5px] text-night-muted">{t('codeEnds')}</span>
                </span>
                {approved ? (
                  <m.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-1 rounded-full bg-[#0f2e1d] px-2 py-0.5 text-[10.5px] font-medium text-[#6fe0a0]"
                  >
                    <span className="size-1.5 rounded-full bg-[#6fe0a0]" />
                    {t('active')}
                  </m.span>
                ) : (
                  <span className="flex flex-col items-end gap-1.5">
                    <span className="text-[10.5px] text-[#F2C46D]">{t('waiting')}</span>
                    <m.span
                      animate={{ scale: [1, 1, 0.92, 1] }}
                      transition={{ duration: 1.8, times: [0, 0.6, 0.75, 1] }}
                      className="rounded-md bg-brand-soft px-3 py-1 text-[11.5px] font-medium text-navy"
                    >
                      {t('approve')}
                    </m.span>
                  </span>
                )}
              </span>
            </Enter>
          )}
        </AnimatePresence>
      </div>

      <div className="m-3 mt-0 flex items-center gap-2.5 rounded-xl border border-night-edge bg-navy/60 px-2.5 py-2.5">
        <span className="grid size-6 flex-none place-items-center rounded-full bg-brand">
          <LogoMark tone="dark" width={13} />
        </span>
        <span className={cn('min-w-0 flex-1 truncate text-[13px]', typed ? 'text-white' : 'text-night-muted')}>
          {typed || t('placeholder')}
          {typed && <span className="ms-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-white" />}
        </span>
        <span
          className={cn(
            'grid size-7 flex-none place-items-center rounded-full transition-colors duration-200',
            typed ? 'bg-brand-soft text-navy' : 'bg-night-edge text-night-muted',
          )}
          aria-hidden="true"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M7 11.5v-9M3.5 6L7 2.5 10.5 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
