'use client';
import { useState } from 'react';
import { useCopy } from '@/lib/use-copy';
import type { Lang } from '@/lib/i18n';
import { commonCopy } from '@/content/common';
import { landingCopy } from '@/content/landing';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { AssistantDemo } from './AssistantDemo';
import { CashOnDelivery } from './CashOnDelivery';
import { Faq } from './Faq';
import { Footer } from './Footer';
import { Glance } from './Glance';
import { Hero } from './Hero';
import { LandingNav } from './LandingNav';
import { MidCta } from './MidCta';
import { MobileSection } from './MobileSection';
import { Pilot } from './Pilot';
import { Pricing } from './Pricing';
import { Setup } from './Setup';
import { StoreBuilder } from './StoreBuilder';
import { WorksWith } from './WorksWith';
import { Container } from './primitives';

export function LandingPage() {
  const { c, lang } = useCopy(landingCopy);
  const { c: common } = useCopy(commonCopy);

  // The store preview and the assistant chat have their own language switches.
  // Changing the page language resets both to it.
  const [storeLang, setStoreLang] = useState<Lang | null>(null);
  const [chatLang, setChatLang] = useState<Lang | null>(null);
  const onPageLang = () => {
    setStoreLang(null);
    setChatLang(null);
  };

  return (
    <MotionProvider>
      <div className="bg-canvas text-ink antialiased">
        <LandingNav c={c} langLabel={common.langAria} onLang={onPageLang} />
        <Hero c={c} lang={lang} />
        <main>
          <WorksWith c={c} />
          <StoreBuilder c={c} lang={lang} storeLang={storeLang ?? lang} onStoreLang={setStoreLang} />
          <AssistantDemo c={c} chatLang={chatLang ?? lang} onChatLang={setChatLang} />
          <CashOnDelivery c={c} lang={lang} />
          <MobileSection c={c} lang={lang} />
          <Glance c={c} lang={lang} />
          <MidCta c={c} lang={lang} />
          <Pricing c={c} lang={lang} />
          <Setup c={c} />
          <Faq c={c} />
        </main>
        <section id="pilot" aria-labelledby="pilot-h" className="bg-navy text-white">
          <Container tone="dark">
            <Pilot c={c} />
            <Footer c={c} langLabel={common.langAria} onLang={onPageLang} />
          </Container>
        </section>
      </div>
    </MotionProvider>
  );
}
