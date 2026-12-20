'use client';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { AnimatePresence, m } from 'framer-motion';
import { cn } from '@/lib/cn';
import { dirOf, formatMoney, tr, type Lang } from '@/lib/i18n';
import { EASE } from '@/components/motion/Reveal';
import {
  SCENE,
  SCENE_CODE,
  SCENE_DOMAIN,
  SCENE_PHOTOS,
  SCENE_PRICE,
  SCENE_SALE_PRICE,
  type Phase,
} from '../data/assistant-scene';
import type { Scene } from './useScene';

type CopyKey = keyof typeof SCENE;

function Photo({ photo, className }: { photo: { src: string; position: string; zoom: boolean }; className?: string }) {
  return (
    <span className={cn('relative block overflow-hidden', className)}>
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="(min-width: 960px) 160px, 25vw"
        className={cn('object-cover', photo.zoom && 'scale-[1.8]')}
        style={{ objectPosition: photo.position }}
      />
    </span>
  );
}

/** Outlines a part of the page while the assistant is working on it. */
function Annotated({
  on,
  label,
  className,
  children,
}: {
  on: boolean;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('relative', className)}>
      {children}
      <AnimatePresence>
        {on && (
          <>
            <m.span
              key="outline"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute -inset-1.5 rounded-lg border-2 border-brand bg-brand/10"
            />
            <m.span
              key="label"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute start-1 -top-3.5 rounded-[4px] bg-brand px-1.5 py-px text-[9px] font-semibold text-white"
            >
              {label}
            </m.span>
            <m.span
              key="cursor"
              initial={{ opacity: 0, x: -24, y: -14 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="pointer-events-none absolute end-2 -bottom-3.5 flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[9px] font-semibold text-white shadow-cta"
            >
              <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                <path d="M1 1l8 3.2-3.4 1.2L4.4 9z" />
              </svg>
              MARSA
            </m.span>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

const fade = (show: boolean) => ({
  animate: { opacity: show ? 1 : 0, y: show ? 0 : 8 },
  transition: { duration: 0.45, ease: EASE },
});

/** The left side: the product photo, the four generated photos, then the store page being built. */
export function SceneStage({ scene, lang }: { scene: Scene; lang: Lang }) {
  const { phase, reached } = scene;
  const t = (k: CopyKey) => tr(SCENE[k], lang);
  const is = (...p: Phase[]) => p.includes(phase);
  const showBrowser = reached('sent2');
  const sale = reached('approved');

  return (
    <div className="relative h-[420px] overflow-hidden rounded-2xl border border-night-edge bg-navy md:h-[500px]">
      {/* Soft glow and a faint dashboard behind everything */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_55%_at_20%_30%,rgb(47_91_255/0.22),transparent),radial-gradient(50%_50%_at_85%_85%,rgb(111_139_255/0.12),transparent)]"
      />
      <div
        aria-hidden="true"
        dir={dirOf(lang)}
        className="absolute inset-0 text-[10px] text-night-muted opacity-40 blur-[1.5px]"
      >
        <span className="absolute start-4 top-4 rounded-md bg-night-raised px-2 py-1 text-[#6fe0a0]">
          ✓ {t('bgOrder')}
        </span>
        <span className="absolute end-[40%] top-4 rounded-md bg-night-raised px-2 py-1">Amel B. · 7,400</span>
        <span className="absolute start-[42%] bottom-4">{t('bgOrders')}</span>
        <svg
          className="absolute start-4 bottom-3 opacity-70"
          width="70"
          height="24"
          viewBox="0 0 70 24"
          fill="none"
          stroke="#6F8BFF"
        >
          <path d="M1 20l12-6 10 3 14-10 12 5 12-9 8 4" />
        </svg>
      </div>

      <div dir="ltr" className="absolute inset-0 grid place-items-center">
        <AnimatePresence>
          {is('sent1') && (
            <m.div
              key="product"
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="w-[30%] max-w-[170px] rounded-xl bg-white p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]"
            >
              <Photo photo={SCENE_PHOTOS.product} className="aspect-[3/4] rounded-lg" />
            </m.div>
          )}

          {is('photos', 'type2') && (
            <m.div
              key="fan"
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative h-full w-full"
            >
              {SCENE_PHOTOS.generated.map((p, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.6, x: '0%', y: 30, rotate: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: `${(i - 1.5) * 108}%`,
                    y: [0, -6, 0, 6, 0][i] ?? 0,
                    rotate: [-7, -2, 2, 7][i],
                  }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
                  className="absolute top-1/2 left-[calc(50%-11.5%)] w-[23%] -translate-y-1/2 rounded-xl bg-white p-1 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.7)]"
                >
                  <Photo photo={p} className="aspect-[3/4] rounded-lg" />
                  {i > 0 && (
                    <span className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-night-edge/90 px-1.5 py-0.5 text-[8.5px] font-medium text-white">
                      <span className="text-brand-pale">✦</span>
                      {t('generated')}
                    </span>
                  )}
                </m.div>
              ))}
            </m.div>
          )}

          {showBrowser && (
            <m.div
              key="browser"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: EASE }}
              dir={dirOf(lang)}
              lang={lang}
              className="w-[90%] max-w-[560px] overflow-hidden rounded-xl bg-white text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ar:leading-[1.6]"
            >
              <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3 py-2" dir="ltr">
                <span className="size-1.5 rounded-full bg-chip" />
                <span className="size-1.5 rounded-full bg-chip" />
                <span className="size-1.5 rounded-full bg-chip" />
                <span className="mx-auto rounded-md bg-white px-6 py-0.5 text-[9px] text-muted">{SCENE_DOMAIN}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 p-4 sm:gap-5 sm:p-5">
                <div className="flex flex-col gap-3">
                  <m.div {...fade(reached('blockProduct'))}>
                    <Annotated on={is('blockProduct')} label={t('tagProduct')}>
                      <span className="flex items-center gap-1.5 text-[9.5px] text-muted">
                        <span className="rounded-sm bg-brand-wash px-1.5 py-px font-semibold text-brand">
                          {t('isNew')}
                        </span>
                        {tr(['Embroidered caftan', 'Caftan brodé', 'قفطان مطرّز'], lang)}
                      </span>
                      <span className="mt-1.5 block text-[clamp(14px,1.9vw,19px)] leading-[1.15] font-semibold tracking-[-0.02em]">
                        {t('headline')}
                      </span>
                      <span className="mt-2 flex items-baseline gap-1.5 text-[13px] font-semibold">
                        <span className={cn('transition-colors', sale && 'text-brand')}>
                          {formatMoney(sale ? SCENE_SALE_PRICE : SCENE_PRICE, lang)}
                        </span>
                        {sale && (
                          <m.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[10px] font-normal text-faint line-through"
                          >
                            {formatMoney(SCENE_PRICE, lang)}
                          </m.span>
                        )}
                      </span>
                    </Annotated>
                  </m.div>

                  <m.div {...fade(reached('blockForm'))}>
                    <Annotated on={is('blockForm')} label={t('tagForm')} className="flex flex-col gap-1.5">
                      {(['fName', 'fPhone', 'fWilaya'] as const).map((k) => (
                        <span
                          key={k}
                          className="flex h-6 items-center rounded-md border border-line px-2 text-[9px] text-faint"
                        >
                          {t(k)}
                        </span>
                      ))}
                      <span className="relative mt-0.5 flex h-7 items-center justify-center rounded-md bg-ink text-[10px] font-medium text-white">
                        {t('orderNow')}
                        {sale && (
                          <m.span
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute end-1.5 -top-2 rounded-full bg-brand px-1.5 py-px text-[8px] font-bold text-white"
                          >
                            <span dir="ltr">{SCENE_CODE} −15%</span>
                          </m.span>
                        )}
                      </span>
                      <span className="text-center text-[9px] text-muted">{t('payOnDelivery')}</span>
                    </Annotated>
                  </m.div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <m.div {...fade(true)} className="flex flex-col gap-1.5">
                    <Photo photo={SCENE_PHOTOS.generated[1]} className="aspect-[5/4] rounded-lg bg-mist" />
                    <span className="grid grid-cols-3 gap-1.5">
                      {[SCENE_PHOTOS.generated[0], SCENE_PHOTOS.generated[2], SCENE_PHOTOS.generated[3]].map((p, i) => (
                        <Photo key={i} photo={p} className="aspect-square rounded-md bg-mist" />
                      ))}
                    </span>
                  </m.div>
                  <m.div {...fade(reached('blockReviews'))} className="mt-2">
                    <Annotated on={is('blockReviews')} label={t('tagReviews')}>
                      <span className="block rounded-md border border-line p-2 text-[9px] leading-[1.4]">
                        <span className="flex items-center gap-1 text-muted">
                          <span className="text-[#F5A524]">★★★★★</span>
                          {t('rating')}
                        </span>
                        <span className="mt-1 block text-[9.5px]">{t('quote')}</span>
                        <span className="mt-1 block text-faint">{t('reviewer')}</span>
                      </span>
                    </Annotated>
                  </m.div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
