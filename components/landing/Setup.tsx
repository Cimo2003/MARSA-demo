import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { LINKS } from '@/lib/site';
import { CheckIcon, MailIcon, PhoneCallIcon, WhatsAppIcon } from '@/components/icons';
import { Grow, Reveal } from '@/components/motion/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { CELL_DIVIDER, Container, Lede, SectionTitle, type LandingCopy } from './primitives';

type StepState = 'done' | 'now' | 'next';

/** Example progress shown in the setup card. */
const STEPS: ReadonlyArray<{ key: 'suS1' | 'suS2' | 'suS3' | 'suS4' | 'suS5' | 'suS6'; state: StepState }> = [
  { key: 'suS1', state: 'done' },
  { key: 'suS2', state: 'done' },
  { key: 'suS3', state: 'done' },
  { key: 'suS4', state: 'done' },
  { key: 'suS5', state: 'now' },
  { key: 'suS6', state: 'next' },
];
const DONE = STEPS.filter((s) => s.state === 'done').length;

function ContactChip({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex">
      <SmartLink
        href={href}
        className="flex min-h-[42px] items-center gap-2 rounded-[10px] px-3.5 text-inherit no-underline inset-ring inset-ring-chip transition-shadow duration-150 hover:inset-ring-[1.5px] hover:inset-ring-ink"
      >
        {icon}
        <span>{children}</span>
      </SmartLink>
    </li>
  );
}

function StepMarker({ state }: { state: StepState }) {
  if (state === 'done')
    return (
      <span className="grid size-6 flex-none place-items-center rounded-full bg-ink text-white">
        <CheckIcon size={12} strokeWidth={3} />
      </span>
    );
  return (
    <span
      className={cn(
        'grid size-6 flex-none place-items-center rounded-full',
        state === 'now' ? 'inset-ring-2 inset-ring-ink' : 'inset-ring-[1.5px] inset-ring-[#C9D2EC]',
      )}
    >
      {state === 'now' && <span className="size-2 rounded-full bg-ink" />}
    </span>
  );
}

/** "We set up your store with you": contact options and an example setup checklist. */
export function Setup({ c }: { c: LandingCopy }) {
  const label: Record<StepState, string> = { done: c.suDone, now: c.suNow, next: c.suNext };
  return (
    <section id="setup" aria-labelledby="setup-h" className="border-b border-line bg-white">
      <Container grid>
        <div className="flex flex-col gap-[18px] px-[clamp(20px,3.4vw,48px)] pt-[clamp(72px,9vw,120px)] pb-[clamp(40px,5vw,72px)] md:col-span-5">
          <SectionTitle id="setup-h">{c.suH}</SectionTitle>
          <Lede className="max-w-[28em]">{c.suP}</Lede>
          <div className="mt-3.5 flex flex-col gap-3">
            <span className="font-medium">{c.suReach}</span>
            <ul className="flex flex-wrap gap-2 text-[15px]">
              <ContactChip href={LINKS.whatsapp} icon={<WhatsAppIcon mono size={18} />}>
                WhatsApp
              </ContactChip>
              <ContactChip href={LINKS.phone} icon={<PhoneCallIcon size={18} strokeWidth={1.7} />}>
                {c.suPhone}
              </ContactChip>
              <ContactChip href={LINKS.email} icon={<MailIcon size={18} strokeWidth={1.7} />}>
                {c.suEmail}
              </ContactChip>
            </ul>
            <span className="text-[14.5px] text-muted">{c.suLangs}</span>
          </div>
        </div>

        <div
          className={cn(
            CELL_DIVIDER,
            'flex flex-col justify-center gap-3.5 bg-dots px-[clamp(20px,3.4vw,48px)] py-[clamp(28px,4vw,64px)] md:col-span-7',
          )}
        >
          <Reveal className="w-full overflow-hidden rounded-2xl border border-chip bg-white shadow-[0_30px_70px_-44px_rgb(11_21_51/0.45)]">
            <div className="flex items-center justify-between gap-3 px-[22px] pt-[18px] pb-3.5">
              <span>
                <span className="block text-[17px] font-semibold">{c.suCardH}</span>
                <span className="text-[13px] text-muted">Atelier Lina · {c.suWith}</span>
              </span>
              <span className="text-[13px] font-medium whitespace-nowrap">
                {DONE} / {STEPS.length}
              </span>
            </div>
            <div className="mx-[22px] mb-4 h-1.5 rounded-[3px] bg-mist">
              <Grow
                delay={0.3}
                duration={1.2}
                className="block h-full rounded-[3px] bg-ink"
                style={{ width: `${(DONE / STEPS.length) * 100}%` }}
              />
            </div>
            <ol>
              {STEPS.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.key}
                  delay={0.35 + i * 0.1}
                  y={10}
                  className="flex items-center gap-3.5 border-t border-mist px-[22px] py-3.5"
                >
                  <StepMarker state={s.state} />
                  <span className="flex-1 text-[15px]">{c[s.key]}</span>
                  <span
                    className={cn(
                      'text-[12.5px] whitespace-nowrap',
                      { done: 'text-muted', now: 'text-ink', next: 'text-[#8A94B0]' }[s.state],
                    )}
                  >
                    {label[s.state]}
                  </span>
                </Reveal>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
