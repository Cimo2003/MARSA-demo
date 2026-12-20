'use client';
import { m } from 'framer-motion';
import { EASE } from '@/components/motion/Reveal';
import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { tr, type Lang } from '@/lib/i18n';
import { ToggleChip } from '@/components/ui/ToggleChip';
import { STORE_LOOKS, STORE_TRADES } from './data/store-demo';
import { StorePreview } from './StorePreview';
import { CELL_DIVIDER, Container, GRID, SectionIntro, type LandingCopy } from './primitives';

const LANG_OPTIONS: ReadonlyArray<{ code: Lang; label: string; rtl: boolean }> = [
  { code: 'en', label: 'English', rtl: false },
  { code: 'ar', label: 'العربية', rtl: true },
  { code: 'fr', label: 'Français', rtl: false },
];

function ControlGroup({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col gap-3">
      <span id={id} className="font-medium">
        {label}
      </span>
      {children}
    </div>
  );
}

interface StoreBuilderProps {
  c: LandingCopy;
  lang: Lang;
  /** Language of the sample store. Follows the page language until changed here. */
  storeLang: Lang;
  onStoreLang: (l: Lang) => void;
}

/** "A store your customers can read": pick a trade, a language and a look, see the store. */
export function StoreBuilder({ c, lang, storeLang, onStoreLang }: StoreBuilderProps) {
  const [tradeIndex, setTradeIndex] = useState(0);
  const [lookIndex, setLookIndex] = useState(0);
  const trade = STORE_TRADES[tradeIndex]!;
  const [creditA, creditB] = trade.credits;

  return (
    <section id="store" aria-labelledby="store-h" className="border-b border-line">
      <Container>
        <SectionIntro id="store-h" title={c.storeH} lede={c.storeP} />
        <div className={GRID}>
          <div className="flex flex-col gap-[30px] px-[clamp(20px,3.4vw,48px)] py-[clamp(28px,3.4vw,48px)] md:col-span-4">
            <ControlGroup id="trade-lbl" label={c.lblTrade}>
              <div className="grid grid-cols-2 gap-2">
                {STORE_TRADES.map((t, i) => (
                  <ToggleChip
                    key={t.domain}
                    pressed={i === tradeIndex}
                    onClick={() => setTradeIndex(i)}
                    className="flex min-h-[54px] items-center gap-2.5 p-1.5 pe-2.5 text-start"
                  >
                    <Image
                      src={t.hero}
                      alt=""
                      width={42}
                      height={42}
                      className="size-[42px] flex-none rounded-[7px] object-cover"
                    />
                    <span className="text-[14.5px] leading-[1.25]">{tr(t.label, lang)}</span>
                  </ToggleChip>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup id="lang-lbl" label={c.lblLang}>
              <div className="flex flex-col gap-2">
                {LANG_OPTIONS.map((l) => (
                  <ToggleChip
                    key={l.code}
                    pressed={l.code === storeLang}
                    onClick={() => onStoreLang(l.code)}
                    className="flex min-h-[50px] items-center justify-between px-4 text-start"
                  >
                    <span lang={l.code} className="text-base">
                      {l.label}
                    </span>
                    <span className="text-[13.5px] text-muted">{l.rtl ? c.rtl : c.ltr}</span>
                  </ToggleChip>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup id="look-lbl" label={c.lblLook}>
              <div className="grid grid-cols-3 gap-2">
                {STORE_LOOKS.map((k, i) => (
                  <ToggleChip
                    key={k.bg}
                    pressed={i === lookIndex}
                    onClick={() => setLookIndex(i)}
                    className="flex flex-col gap-2.5 bg-white p-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="relative block h-[46px] w-full overflow-hidden rounded-md"
                      style={{ background: k.hero }}
                    >
                      <span
                        className="absolute inset-x-2 bottom-2 h-2.5 rounded-[3px]"
                        style={{ background: k.button }}
                      />
                      <span
                        className="absolute top-2 left-2 h-1.5 w-2/5 rounded-[3px] opacity-35"
                        style={{ background: k.button }}
                      />
                    </span>
                    <span className="text-sm text-ink">{tr(k.label, lang)}</span>
                  </ToggleChip>
                ))}
              </div>
            </ControlGroup>
          </div>

          <div className={cn(CELL_DIVIDER, 'bg-dots p-[clamp(20px,3vw,44px)] md:col-span-8')}>
            <m.div
              key={trade.domain}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <StorePreview trade={trade} look={STORE_LOOKS[lookIndex]!} lang={storeLang} />
            </m.div>
            <p className="mt-3 text-[12.5px] text-muted">
              {c.storeCap.replace('{a}', creditA).replace('{b}', creditB)}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
